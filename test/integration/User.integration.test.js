import request from "supertest"
import { buildTestServer } from "./utils/server.js"
import { UsuarioService } from "../../airbinb/services/usuarioService.js"
import { UsuarioController } from "../../airbinb/controllers/usuarioController.js"
import usuarioRoutes  from "../../airbinb/routes/usuarioRoutes.js"
import { describe, expect, jest, test } from "@jest/globals"
import { Usuario } from "../../airbinb/models/entities/Usuario.js"

const server = buildTestServer()
server.addRoute(usuarioRoutes)
server.configureRoutes()

const usuarioRepository = {
  findAll: jest.fn().mockResolvedValue([
    new Usuario("Ana", "ana@example.com", "HUESPED"),
    new Usuario("Luis", "luis@example.com", "ANFITRION")
  ]),
  findById: jest.fn().mockResolvedValue(new Usuario("Ana", "ana@example.com", "HUESPED")),
  save: jest.fn(),
  update: jest.fn(),
  delete: jest.fn().mockResolvedValue(true)
}

const usuarioService = new UsuarioService(usuarioRepository)
const usuarioController = new UsuarioController(usuarioService)

server.setController(UsuarioController, usuarioController)

describe("GET /usuarios", () => {
  test("debe retornar un estado 200 y la lista de usuarios", async () => {
    const response = await request(server.app).get("/usuarios")

    expect(response.status).toBe(200)
    expect(Array.isArray(response.body)).toBe(true)
    expect(response.body.length).toBe(2)
    expect(response.body[0].nombre).toBe("Ana")
  })
})

describe("GET /usuarios/:id", () => {
  test("debe retornar un estado 200 y un usuario", async () => {
    const response = await request(server.app).get("/usuarios/ana@example.com")
    expect(response.status).toBe(200)
    expect(response.body.nombre).toBe("Ana")
  })
})

describe("POST /usuarios", () => {
  test("debe retornar un estado 201 y el usuario creado", async () => {
    const nuevoUsuario = {
      nombre: "Carlos",
      email: "carlos@example.com",
      tipo: "HUESPED"
    }

    usuarioRepository.findById = jest.fn().mockResolvedValue(null)

    usuarioRepository.save = jest.fn().mockResolvedValue(new Usuario(
      nuevoUsuario.nombre,
      nuevoUsuario.email,
      nuevoUsuario.tipo
    ))

    const usuarioService = new UsuarioService(usuarioRepository)
    const usuarioController = new UsuarioController(usuarioService)
    server.setController(UsuarioController, usuarioController)

    const response = await request(server.app)
      .post("/usuarios")
      .send(nuevoUsuario)

    expect(response.status).toBe(201)
    expect(usuarioRepository.save).toHaveBeenCalled()
    expect(response.body.nombre).toBe("Carlos")
  })

  test("debe retornar 400 si falta el nombre", async () => {
    const usuarioInvalido = {
      email: "carlos@example.com",
      tipo: "HUESPED"
    }

    const response = await request(server.app)
      .post("/usuarios")
      .send(usuarioInvalido)

    expect(response.status).toBe(400)
    expect(response.body.message).toMatch(/faltan campos obligatorios/i)
  })
})

/*describe("DELETE /usuarios/:id", () => {
  test("debe retornar un estado 204 si se elimina correctamente", async () => {
    const response = await request(server.app).delete("/usuarios/ana@example.com")

    expect(response.status).toBe(204)
    expect(usuarioRepository.delete).toHaveBeenCalled()
  })
}) */
