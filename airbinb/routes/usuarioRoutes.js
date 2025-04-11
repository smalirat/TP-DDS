import express from "express";
import { UsuarioController } from "../controllers/usuarioController.js";
import { errorHandler } from "../middlewares/errorHandler.js";

export default function UsuarioRoutes(getController) {
  const router = express.Router();

  router.get("/usuarios", async (req, res, next) => {
    try {
      await getController(UsuarioController).findAll(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  router.get("/usuarios/:id", async (req, res, next) => {
    try {
      await getController(UsuarioController).findById(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  router.post("/usuarios", async (req, res, next) => {
    try {
      await getController(UsuarioController).create(req, res, next);
    } catch (err) {
      next(err);
    }
  });


  router.delete("/usuarios/:id", async (req, res, next) => {
    try {
      await getController(UsuarioController).delete(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  // Middleware de manejo de errores
  router.use(errorHandler);

  return router;
}
