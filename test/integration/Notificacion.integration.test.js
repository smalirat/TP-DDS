import request from "supertest"
import { buildTestServer } from "./utils/server.js"
import { describe, expect, jest, test} from "@jest/globals"
import { NotificacionController } from "../../airbinb/controllers/notificacionController.js"
import { NotificacionService } from "../../airbinb/services/notificacionService.js"
import { Notificacion } from "../../airbinb/models/entities/Notificacion.js"
import  notificacionRoutes  from "../../airbinb/routes/notificacionRoutes.js"
import { Usuario } from "../../airbinb/models/entities/Usuario.js"

const server = buildTestServer()
server.addRoute(notificacionRoutes)
server.configureRoutes()

const usuario = new Usuario("Ana", "ana@example.com", "HUESPED")
const notiMock = new Notificacion("Bienvenido", usuario, null)
notiMock.id = "123"

const notificacionRepository = {
  findAll: jest.fn().mockResolvedValue([notiMock]),
  findByUsuario: jest.fn().mockResolvedValue([notiMock]),
  findNoLeidas: jest.fn().mockResolvedValue([notiMock]),
  marcarComoLeida: jest.fn().mockResolvedValue({notiMock, leida: true }),
  marcarTodasComoLeidas: jest.fn().mockResolvedValue([{ ...notiMock, leida: true }]),
  findById: jest.fn().mockResolvedValue(notiMock),
  save: jest.fn()
}

const notificacionService = new NotificacionService(notificacionRepository)
const notificacionController = new NotificacionController(notificacionService)

server.setController(NotificacionController, notificacionController)

describe("GET /notificaciones", () => {
  test("debe retornar todas las notificaciones", async () => {
    const response = await request(server.app).get("/notificaciones")

    expect(response.status).toBe(200)
    expect(Array.isArray(response.body)).toBe(true)
    expect(response.body[0].mensaje).toBe("Bienvenido")
  })
})

describe("GET /notificaciones/usuario/:id", () => {
  test("debe retornar notificaciones del usuario", async () => {
    const response = await request(server.app).get("/notificaciones/usuario/ana@example.com")

    expect(response.status).toBe(200)
    expect(response.body[0].usuario.email).toBe("ana@example.com")
  })
})

describe("GET /notificaciones/no-leidas/:id", () => {
  test("debe retornar notificaciones no leídas del usuario", async () => {
    const response = await request(server.app).get("/notificaciones/no-leidas/ana@example.com")

    expect(response.status).toBe(200)
    expect(response.body.length).toBeGreaterThan(0)
    expect(response.body[0].leida).toBe(false)
  })
})

describe("PATCH /notificaciones/:id/leer", () => {
  test("debe marcar una notificación como leída", async () => {
    const response = await request(server.app).patch("/notificaciones/123/leer")

    expect(response.status).toBe(200)
    expect(response.body.leida).toBe(true)
  })
})

describe("PATCH /notificaciones/usuario/:id/leer-todas", () => {
  test("debe marcar todas como leídas", async () => {
    const response = await request(server.app).patch("/notificaciones/usuario/ana@example.com/leer-todas")

    expect(response.status).toBe(200)
    expect(response.body.every(n => n.leida === true)).toBe(true)
  })
})
