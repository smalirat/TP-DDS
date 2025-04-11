import { NotFoundError, ValidationError } from "../errors/appError.js";

export class ReservaController {
  constructor(reservaService) {
    this.reservaService = reservaService;
  }

  async findAll(req, res, next) {
    try {
      const reservas = await this.reservaService.findAll();
      res.json(reservas);
    } catch (error) {
      next(error);
    }
  }

  async findById(req, res, next) {
    try {
      const id = req.params.id;
      const reserva = await this.reservaService.findById(id);
      if (!reserva) throw new NotFoundError("Reserva no encontrada");
      res.json(reserva);
    } catch (error) {
      next(error);
    }
  }

  async historialPorUsuario(req, res, next) {
    try {
      const usuarioId = String(req.params.id);
      const reservas = await this.reservaService.findByUsuario(usuarioId);
      res.json(reservas);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const nueva = await this.reservaService.create(req.body);
      res.status(201).json(nueva);
    } catch (error) {
      next(error);
    }
  }

  async actualizarEstado(req, res, next) {
    try {
      const id = req.params.id;
      const { nuevoEstado, motivo } = req.body;

      if (!nuevoEstado) {
        return res
          .status(400)
          .json({ error: "El nuevoEstado es obligatorio." });
      }

      if (nuevoEstado !== "CONFIRMADA" && (!motivo || motivo.trim() === "")) {
        return res.status(400).json({
          error: "El motivo es obligatorio si el estado no es aceptada.",
        });
      }

      const actualizada = await this.reservaService.actualizarEstado(
        id,
        nuevoEstado,
        motivo
      );

      res.json(actualizada);
    } catch (error) {
      next(error);
    }
  }

  async modificar(req, res, next) {
    try {
      const id = req.params.id;
      const { cantHuespedes, rangoFechas } = req.body;

      if (cantHuespedes !== undefined && cantHuespedes <= 0) {
        return res
          .status(400)
          .json({ error: "La cantidad de huéspedes debe ser mayor a cero." });
      }

      if (rangoFechas) {
        const { fechaInicio, fechaFin } = rangoFechas;
        if (!fechaInicio || !fechaFin) {
          return res
            .status(400)
            .json({ error: "Debe enviar fechaInicio y fechaFin." });
        }
        if (new Date(fechaFin) <= new Date(fechaInicio)) {
          return res.status(400).json({
            error: "La fechaFin debe ser posterior a la fechaInicio.",
          });
        }
      }

      const reservaActualizada = await this.reservaService.modificar(id, {
        cantHuespedes,
        rangoFechas,
      });

      res.json(reservaActualizada);
    } catch (error) {
      next(error);
    }
  }

  async eliminar(req, res, next) {
    try {
      const { id } = req.params;

      const result = await this.reservaService.eliminar(id);

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}
