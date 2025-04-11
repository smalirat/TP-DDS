import express from "express";
import { ReservaController } from "../controllers/reservaController.js";
import { errorHandler } from "../middlewares/errorHandler.js";

export default function ReservaRoutes(getController) {
  const router = express.Router();

  router.get("/reservas", async (req, res, next) => {
    try {
      await getController(ReservaController).findAll(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  router.get("/reservas/:id", async (req, res, next) => {
    try {
      await getController(ReservaController).findById(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  router.post("/reservas", async (req, res, next) => {
    try {
      await getController(ReservaController).create(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  router.put("/reservas/:id", async (req, res, next) => {
    try {
      await getController(ReservaController).modificar(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  router.delete("/reservas/:id", async (req, res, next) => {
    try {
      await getController(ReservaController).eliminar(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  router.get("/usuarios/:id/reservas", async (req, res, next) => {
    try {
      await getController(ReservaController).historialPorUsuario(
        req,
        res,
        next
      );
    } catch (err) {
      next(err);
    }
  });

  router.put("/reservas/:id/estado", async (req, res, next) => {
    try {
      await getController(ReservaController).actualizarEstado(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  // Middleware de manejo de errores
  router.use(errorHandler);

  return router;
}
