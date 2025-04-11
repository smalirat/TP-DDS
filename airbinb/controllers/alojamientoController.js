import {
  ValidationError,
  ConflictError,
  NotFoundError,
} from "../errors/appError.js";

export class AlojamientoController {
  constructor(alojamientoService) {
    this.alojamientoService = alojamientoService;
  }

  async findAll(req, res, next) {
    try {
      const alojamientos = await this.alojamientoService.findAll();
      res.json(alojamientos);
    } catch (error) {
      next(error);
    }
  }

  async findById(req, res, next) {
    try {
      console.log(req.params.id);
      const alojamiento = await this.alojamientoService.findById(req.params.id);
      /*if (!alojamiento) {
        throw new NotFoundError("No se encontraron reservas para este usuario");
      }*/
      res.json(alojamiento);
    } catch (error) {
      next(error);
    }
  }

  async filtrar(req, res, next) {
    try {
      const {
        ubicacion,
        latitud,
        longitud,
        radioUbicacionKm,
        precioMinimo,
        precioMaximo,
        cantHuespedes,
        caracteristicas,
        pagina = 1,
        limite = 10,
      } = req.query;

      const filtros = {};

      if (ubicacion) {
        filtros.ubicacion = ubicacion;
      }

      if (latitud && longitud) {
        filtros.ubicacionCoordenadas = {
          latitud: parseFloat(latitud),
          longitud: parseFloat(longitud),
        };
        if (radioUbicacionKm) {
          filtros.radioUbicacionKm = parseFloat(radioUbicacionKm);
        }
      }
      if (precioMinimo !== undefined) {
        filtros.precioMinimo = parseFloat(precioMinimo);
      }

      if (precioMaximo !== undefined) {
        filtros.precioMaximo = parseFloat(precioMaximo);
      }

      if (cantHuespedes !== undefined) {
        filtros.cantHuespedes = parseInt(cantHuespedes);
      }

      if (caracteristicas) {
        filtros.caracteristicas = Array.isArray(caracteristicas)
          ? caracteristicas
          : caracteristicas.split(",");
      }

      const resultado = await this.alojamientoService.listarAlojamientos(
        filtros,
        parseInt(pagina),
        parseInt(limite)
      );

      res.json(resultado);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const nueva = await this.alojamientoService.create(req.body);
      res.status(201).json(nueva);
    } catch (error) {
      next(error);
    }
  }

  async diasOcupados(req, res, next) {
    try {
      const dias = await this.alojamientoService.diasOcupados(
        req.params.id,
        req.body
      );
      res.status(200).json(dias);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const id = req.params.id;
      const eliminado = await this.alojamientoService.delete(id);
      /*if (!eliminado) {
        return res.status(404).json({ error: "Alojamiento no encontrado" });
      }*/
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}
