import express from "express";
import { AlojamientoController } from "../controllers/alojamientoController.js";
import { errorHandler } from "../middlewares/errorHandler.js";

export default function AlojamientoRoutes(getController) {
  const router = express.Router();

  router.get("/alojamientos", async (req, res, next) => {
    try {
      await getController(AlojamientoController).findAll(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  router.post("/alojamientos/:id/dias", async (req, res, next) => {
    try {
      console.log("entre");
      await getController(AlojamientoController).diasOcupados(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  router.get("/alojamientos/filtrar", async (req, res, next) => {
    try {
      await getController(AlojamientoController).filtrar(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  router.get("/alojamientos/:id", async (req, res, next) => {
    try {
      console.log("No estas en filtrar");
      await getController(AlojamientoController).findById(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  router.post("/alojamientos", async (req, res, next) => {
    try {
      await getController(AlojamientoController).create(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  // Si tenés delete o update, agregalos igual
  router.delete("/alojamientos/:id", async (req, res, next) => {
    try {
      await getController(AlojamientoController).delete(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  router.put("/alojamientos/:id", async (req, res, next) => {
    try {
      await getController(AlojamientoController).update(req, res, next);
    } catch (err) {
      next(err);
    }
  });

  // Middleware de manejo de errores, si lo tenés
  router.use(errorHandler);

  return router;
}
