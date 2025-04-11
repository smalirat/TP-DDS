import express from "express";
import { CambioEstadoReservaController } from "../controllers/cambioEstadoReservaController.js";
import { errorHandler } from "../middlewares/errorHandler.js";

export default function CambioEstadoReservaRoutes(getController) {
  const router = express.Router();

  router.get("/cambios-reserva", async (req, res, next) => {
    try {
      await getController(CambioEstadoReservaController).findAll(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  router.get("/cambios-reserva/:idReserva", async (req, res, next) => {
    try {
      await getController(CambioEstadoReservaController).findByReserva(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  // Middleware de manejo de errores
  router.use(errorHandler);

  return router;
}
