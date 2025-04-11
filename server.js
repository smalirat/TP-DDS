import express from "express";
import cors from "cors";

export class Server {
  #controllers = {}
  #routes = []
  #app

  constructor(app, port = 3000) {
    this.#app = app
    this.port = port
    this.#app.use(cors({
      origin: "http://localhost:5173",
      methods: ["GET", "POST", "PUT", "DELETE", "UPDATE"],
      credentials: true
    }));
    this.#app.use(express.json())
  }

  get app() {
    return this.#app
  }

  setController(controllerClass, controller) {
    this.#controllers[controllerClass.name] = controller
  }

  getController(controllerClass) {
    const controller = this.#controllers[controllerClass.name]
    if (!controller) {
      throw new Error("Controller missing for the given route.")
    }
    return controller
  }

  configureRoutes() {
    this.#routes.forEach((r) => {
      this.app.use(r(this.getController.bind(this)))
    })
  }

  launch() {
    this.app.listen(this.port, () => {
      console.log("Server running on port " + this.port)
    })
  }

  addRoute(route) {
    this.#routes.push(route)
  }
}