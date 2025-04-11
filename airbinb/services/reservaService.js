import { NotFoundError, ValidationError } from "../errors/appError.js";
import { Reserva } from "../models/entities/Reserva.js";
import { RangoDeFechas } from "../models/entities/RangoDeFechas.js";
import { Notificacion } from "../models/entities/Notificacion.js";

export class ReservaService {
  constructor(
    reservaRepository,
    alojamientoRepository,
    usuarioRepository,
    notificacionRepository
  ) {
    this.reservaRepository = reservaRepository;
    this.alojamientoRepository = alojamientoRepository;
    this.usuarioRepository = usuarioRepository;
    this.notificacionRepository = notificacionRepository;
  }

  async findAll() {
    const reservas = await this.reservaRepository.findAll();
    return reservas.map(this.toDTO);
  }

  async findByUsuario(usuarioId) {
    const usuario = await this.usuarioRepository.findByEmail(usuarioId);
    if (!usuario) {
      throw new NotFoundError("Usuario no encontrado");
    }
    const reservas = await this.reservaRepository.findByUsuarioId(usuario.id);
    return reservas.map(this.toDTO);
  }

  async findById(id) {
    const reserva = await this.reservaRepository.findById(id);
    if (!reserva) {
      throw new NotFoundError("Reserva no encontrada");
    }
    return this.toDTO(reserva);
  }

  async create(data) {
    const {
      huespedReservador,
      cantHuespedes,
      fechaInicio,
      fechaFin,
      idAlojamiento,
    } = data;

    const alojamiento = await this.alojamientoRepository.findById(
      idAlojamiento
    );
    if (!alojamiento) {
      throw new NotFoundError("Alojamiento no encontrado");
    }

    console.log(huespedReservador);
    const huesped = await this.usuarioRepository.findByEmail(huespedReservador);
    if (!huesped) {
      throw new NotFoundError("Usuario no encontrado");
    }

    if (!alojamiento.puedenAlojarse(cantHuespedes)) {
      throw new ValidationError(
        "La cantidad de huéspedes no es válida para este alojamiento"
      );
    }

    const rangoFechas = new RangoDeFechas(
      new Date(fechaInicio),
      new Date(fechaFin)
    );

    if (!alojamiento.estasDisponibleEn(rangoFechas)) {
      throw new ValidationError(
        "El alojamiento no está disponible en esas fechas"
      );
    }

    const reserva = new Reserva(
      huesped,
      cantHuespedes,
      rangoFechas,
      idAlojamiento
    );

    const reservaGuardada = await this.reservaRepository.create(reserva);

    const notificacion = new Notificacion(
      `Nueva reserva solicitada por ${huesped.nombre} para ${alojamiento.nombre}`,
      alojamiento.anfitrion,
      reservaGuardada
    );

    await this.notificacionRepository.save(notificacion);

    return this.toDTO(reservaGuardada);
  }

  async actualizarEstado(id, nuevoEstado, motivo) {
    const reserva = await this.reservaRepository.findById(id);
    if (!reserva) {
      throw new NotFoundError("Reserva no encontrada");
    }

    // Buscar alojamiento
    const alojamiento = await this.alojamientoRepository.findById(
      reserva.idAlojamiento
    );
    if (!alojamiento) {
      throw new NotFoundError("Alojamiento no encontrado");
    }

    // Buscar usuario huésped
    const huesped = reserva.huespedReservador;
    if (!huesped) {
      throw new NotFoundError("Usuario huésped no encontrado");
    }

    // Actualizar estado en reserva
    const actualizada = await reserva.actualizarEstado(
      nuevoEstado,
      motivo,
      huesped
    );
    await this.reservaRepository.save(reserva);

    // Preparar notificación
    let mensaje = "";
    let destinatario = null;

    if (nuevoEstado === "CANCELADA") {
      mensaje = `La reserva ha sido cancelada${
        motivo ? ` - Motivo: ${motivo}` : ""
      }.`;
      destinatario = alojamiento.anfitrion;
    } else if (nuevoEstado === "RECHAZADA") {
      mensaje = `La reserva ha sido rechazada${
        motivo ? ` - Motivo: ${motivo}` : ""
      }.`;
      destinatario = reserva.huespedReservador;
    } else if (nuevoEstado === "CONFIRMADA") {
      mensaje = "La reserva ha sido aceptada.";
      destinatario = reserva.huespedReservador;
    } else {
      throw new Error("Estado no soportado para notificación");
    }

    const notificacion = {
      mensaje,
      usuario: destinatario,
      reserva: reserva,
    };

    await this.notificacionRepository.save(notificacion);

    return this.toDTO(actualizada);
  }

  async modificar(id, datosParciales) {
    const reservaActual = await this.reservaRepository.findById(id);
    if (!reservaActual) {
      throw new Error("Reserva no encontrada");
    }

    const alojamiento = await this.alojamientoRepository.findById(
      reservaActual.idAlojamiento
    );
    if (!alojamiento) {
      throw new Error("Alojamiento no encontrado");
    }

    if (datosParciales.cantHuespedes !== undefined) {
      if (!alojamiento.puedenAlojarse(datosParciales.cantHuespedes)) {
        throw new Error(
          "La cantidad de huéspedes no es válida para este alojamiento"
        );
      }
      reservaActual.cantHuespedes = datosParciales.cantHuespedes;
    }

    // falta implementar q no incluya la reserva actual
    if (datosParciales.rangoFechas) {
      const nuevoRango = datosParciales.rangoFechas;

      const rangoFechasObj = new RangoDeFechas(
        new Date(nuevoRango.fechaInicio),
        new Date(nuevoRango.fechaFin)
      );

      if (!alojamiento.estasDisponibleEn(rangoFechasObj)) {
        throw new Error(
          "El alojamiento no está disponible en las nuevas fechas"
        );
      }

      reservaActual.rangoFechas = rangoFechasObj;
    }

    const reservaModificada = await this.reservaRepository.save(reservaActual);
    return reservaModificada;
  }

  async eliminar(id) {
    const eliminada = await this.reservaRepository.deleteById(id);
    if (!eliminada) {
      throw new NotFoundError(`No se encontró una reserva con ID ${id}`);
    }
    return { eliminado: true };
  }

  toDTO(reserva) {
    return {
      id: reserva.id,
      huespedReservador: {
        email: reserva.huespedReservador.email,
        nombre: reserva.huespedReservador.nombre,
      },
      alojamientoId: reserva.idAlojamiento,
      cantHuespedes: reserva.cantHuespedes,
      fechaInicio: reserva.rangoFechas.fechaInicio,
      fechaFin: reserva.rangoFechas.fechaFin,
      estado: reserva.estado,
      fechaAlta: reserva.fechaAlta,
      motivoCancelacion: reserva.motivoCancelacion,
      canceladaPor: reserva.canceladaPor
        ? {
            email: reserva.canceladaPor.email,
            nombre: reserva.canceladaPor.nombre,
          }
        : null,
    };
  }
}
