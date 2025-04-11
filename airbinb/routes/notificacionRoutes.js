import express from "express";
import { NotificacionController } from "../controllers/notificacionController.js";
import { errorHandler } from "../middlewares/errorHandler.js";

export default function NotificacionRoutes(getController) {
  const router = express.Router();

  router.get("/notificaciones", async (req, res, next) => {
    try {
      await getController(NotificacionController).findAll(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  router.get("/notificaciones/usuario/:id", async (req, res, next) => {
    try {
      await getController(NotificacionController).findByUsuario(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  router.get("/notificaciones/no-leidas/:id", async (req, res, next) => {
    try {
      await getController(NotificacionController).findNoLeidas(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  router.put("/notificaciones/:id/leer", async (req, res, next) => {
    try {
      await getController(NotificacionController).marcarComoLeida(
        req,
        res,
        next
      );
    } catch (err) {
      next(err);
    }
  });

  router.put(
    "/notificaciones/usuario/:id/leer-todas",
    async (req, res, next) => {
      try {
        await getController(NotificacionController).marcarTodasComoLeidas(
          req,
          res,
          next
        );
      } catch (err) {
        next(err);
      }
    }
  );

  // Middleware de manejo de errores
  router.use(errorHandler);

  return router;
}
