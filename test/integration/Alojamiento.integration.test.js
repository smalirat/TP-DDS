import request from "supertest"
import { buildTestServer } from "./utils/server.js"
import alojamientoRoutes from "../../airbinb/routes/alojamientoRoutes.js"
import { AlojamientoService } from "../../airbinb/services/alojamientoService.js"
import { AlojamientoController } from "../../airbinb/controllers/alojamientoController.js"
import { UsuarioService } from "../../airbinb/services/usuarioService.js"
import { UsuarioController } from "../../airbinb/controllers/usuarioController.js"
import { describe, test, expect, jest } from "@jest/globals"
import { Alojamiento } from "../../airbinb/models/entities/Alojamiento.js"
import { Usuario } from "../../airbinb/models/entities/Usuario.js"
import { TipoUsuario } from "../../airbinb/models/entities/TipoUsuario.js"
import { Reserva } from "../../airbinb/models/entities/Reserva.js"
import { Direccion } from "../../airbinb/models/entities/Direccion.js"

const server = buildTestServer()

server.addRoute(alojamientoRoutes)
server.configureRoutes()

const mockUsuario = new Usuario("68506fb109575bba437eb4c2","Ana","ana@host.com",TipoUsuario.ANFITRION);

const mockAlojamientos = [
  new Alojamiento(
    "Cabaña en el bosque",
    "Hermosa cabaña en el bosque",
    100,
    "USD",
    "14:00",
    "10:00",
    new Direccion(
      "Bosque encantado",
      "123",
      "Valle Escondido",
      "Argentina",
      1424
    ),
    4,
    mockUsuario.email,
    ["WiFi", "Chimenea"],
    ["foto1.jpg"]
  ),
];

const alojamientoRepository = {
  findAll: jest.fn().mockResolvedValue(mockAlojamientos),
  save: jest.fn(),
  findById: jest.fn(),
}

const usuarioRepository = {
  findByEmail: jest.fn(),
  findById: jest.fn()
}

const alojamientoService = new AlojamientoService(alojamientoRepository)
const alojamientoController = new AlojamientoController(alojamientoService)
const usuarioService = new UsuarioService(usuarioRepository)
const usuarioController = new UsuarioController(usuarioService)

server.setController(AlojamientoController, alojamientoController)
server.setController(UsuarioController, usuarioController)

describe("GET /alojamientos", () => {
  test("debe retornar 200 con todos los alojamientos paginados", async () => {
    const response = await request(server.app).get("/alojamientos")

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBe(1);
    expect(response.body[0].nombre).toBe("Cabaña en el bosque")
  })
})

describe("POST /alojamientos", () => {
  test("debe retornar 201 si se crea un alojamiento correctamente", async () => {
    console.log("Probando log:");

    const nuevoAlojamiento = {
      nombre: "Casa rural",
      descripcion: "Tranquila casa rural",
      precioPorNoche: 70,
      moneda: "USD",
      horarioCheckIn: 13,
      horarioCheckOut: 11,
      direccion: {
        calle: "Ruta 7",
        numero: "km 22",
        ciudad: "Campo Alegre",
        pais: "Argentina",
        codigoPostal: 1234,
      },
      cantHuespedesMax: 5,
      anfitrion: "68506fb109575bba437eb4c2",
      caracteristicas: ["Parrilla", "Pileta"],
      fotos: ["foto3.jpg"],
    };

    console.log("Error antes desp de crear aloj:");


    usuarioRepository.findById = jest.fn().mockResolvedValue(mockUsuario);
    alojamientoRepository.save = jest.fn().mockImplementation(a => a);

    jest.spyOn(Direccion.prototype, "calcularCoordenadas").mockImplementation(async function () {
      this.coordenadas = { lat: -34.6037, lng: -58.3816 };
    });

    console.log("Payload enviado:", JSON.stringify(nuevoAlojamiento, null, 2));

    const response = await request(server.app)
      .post("/alojamientos")
      .send(nuevoAlojamiento);

    expect(response.status).toBe(201);
    expect(alojamientoRepository.save).toHaveBeenCalled();
  });


  test("debe retornar 400 si falta el nombre", async () => {
    const alojamientoInvalido = {
      descripcion: "Sin nombre",
      precioPorNoche: 50,
      moneda: "USD",
      horarioCheckIn: 13,
      horarioCheckOut: 11,
      direccion: "Calle falsa 123",
      cantHuespedesMax: 3,
      anfitrion: "68506fb109575bba437eb4c2",
      caracteristicas: [],
      fotos: []
    }

    usuarioRepository.findById = jest.fn().mockResolvedValue({ _id: "68506fb109575bba437eb4c2" });

    const response = await request(server.app)
      .post("/alojamientos")
      .send(alojamientoInvalido)

    expect(response.status).toBe(400)
    expect(response.body.error).not.toBeUndefined()
  })

  test("debe retornar 404 si el anfitrión no existe", async () => {
    const nuevoAlojamiento = {
      nombre: "Loft urbano",
      descripcion: "Ideal para escapadas",
      precioPorNoche: 90,
      moneda: "USD",
      horarioCheckIn: 14,
      horarioCheckOut: 10,
      direccion: {
        calle: "Ciudad",
        numero: "456",
        ciudad: "Metrópolis",
        pais: "Argentina",
        codigoPostal: 9012,
      },
      cantHuespedesMax: 2,
      anfitrion: "68506fb109575bba437eb4c2",
      caracteristicas: ["Ascensor"],
      fotos: [],
    };

    usuarioRepository.findById = jest.fn().mockResolvedValue(null);

    const response = await request(server.app)
      .post("/alojamientos")
      .send(nuevoAlojamiento)

    expect(response.status).toBe(404)
    expect(response.body.error).toMatch(/anfitrión no existe/i)
  })
})

describe("GET /alojamientos/filtrar", () => {
  test("debe retornar 200 con alojamientos filtrados por ubicación", async () => {
    const response = await request(server.app)
      .get("/alojamientos/filtrar")
      .query({ ubicacion: "Valle Escondido" })

    expect(response.status).toBe(200)
    expect(Array.isArray(response.body)).toBe(true)
  })

  test("debe retornar 200 con alojamientos filtrados por precio", async () => {
    const response = await request(server.app)
      .get("/alojamientos/filtrar")
      .query({ precioMinimo: 50, precioMaximo: 150 })

    expect(response.status).toBe(200)
    expect(Array.isArray(response.body)).toBe(true)
  })

  test("debe retornar 200 con alojamientos filtrados por cantidad de huéspedes", async () => {
    const response = await request(server.app)
      .get("/alojamientos/filtrar")
      .query({ cantHuespedes: 4 })

    expect(response.status).toBe(200)
    expect(Array.isArray(response.body)).toBe(true)
  })

  test("debe retornar 200 con alojamientos filtrados por características", async () => {
    const response = await request(server.app)
      .get("/alojamientos/filtrar")
      .query({ caracteristicas: "WiFi,Chimenea" })

    expect(response.status).toBe(200)
    expect(Array.isArray(response.body)).toBe(true)
  })

  test("debe retornar 200 con paginación", async () => {
    const response = await request(server.app)
      .get("/alojamientos/filtrar")
      .query({ pagina: 1, limite: 5 })

    expect(response.status).toBe(200)
    expect(Array.isArray(response.body)).toBe(true)
  })
})

describe("GET /alojamientos/:id", () => {
  test("debe retornar 200 con un alojamiento específico", async () => {
    const mockAlojamiento = mockAlojamientos[0]
    alojamientoRepository.findById = jest.fn().mockResolvedValue(mockAlojamiento)

    const response = await request(server.app).get("/alojamientos/1")

    expect(response.status).toBe(200)
    expect(response.body.nombre).toBe("Cabaña en el bosque")
    expect(alojamientoRepository.findById).toHaveBeenCalledWith("1")
  })

  test("debe retornar 404 si el alojamiento no existe", async () => {
    alojamientoRepository.findById = jest.fn().mockResolvedValue(null)

    const response = await request(server.app).get("/alojamientos/999")

    expect(response.status).toBe(404)
    expect(alojamientoRepository.findById).toHaveBeenCalledWith("999")
  })
})

describe("DELETE /alojamientos/:id", () => {
  test("debe retornar 204 si se elimina un alojamiento correctamente", async () => {
    alojamientoRepository.delete = jest.fn().mockResolvedValue(true)

    const response = await request(server.app).delete("/alojamientos/1")

    expect(response.status).toBe(204)
    expect(alojamientoRepository.delete).toHaveBeenCalledWith("1")
  })

  test("debe retornar 404 si el alojamiento no existe", async () => {
    alojamientoRepository.delete = jest.fn().mockResolvedValue(false)

    const response = await request(server.app).delete("/alojamientos/999")

    expect(response.status).toBe(404)
    expect(alojamientoRepository.delete).toHaveBeenCalledWith("999")
  })
})

describe("PUT /alojamientos/:id", () => {
  test("debe retornar 200 si se actualiza un alojamiento correctamente", async () => {
    const alojamientoActualizado = {
      ...mockAlojamientos[0],
      nombre: "Cabaña actualizada",
      precioPorNoche: 120
    }

    alojamientoRepository.update = jest.fn().mockResolvedValue(alojamientoActualizado)

    const datosActualizacion = {
      nombre: "Cabaña actualizada",
      precioPorNoche: 120
    }

    const response = await request(server.app)
      .put("/alojamientos/1")
      .send(datosActualizacion)

    expect(response.status).toBe(200)
    expect(response.body.nombre).toBe("Cabaña actualizada")
    expect(response.body.precioPorNoche).toBe(120)
    expect(alojamientoRepository.update).toHaveBeenCalledWith("1", datosActualizacion)
  })

  test("debe retornar 404 si el alojamiento no existe", async () => {
    alojamientoRepository.update = jest.fn().mockResolvedValue(null)

    const datosActualizacion = {
      nombre: "Cabaña inexistente"
    }

    const response = await request(server.app)
      .put("/alojamientos/999")
      .send(datosActualizacion)

    expect(response.status).toBe(404)
    expect(alojamientoRepository.update).toHaveBeenCalledWith("999", datosActualizacion)
  })

  test("debe retornar 400 si los datos de actualización son inválidos", async () => {
    const datosInvalidos = {
      precioPorNoche: -50 // Precio negativo inválido
    }

    const response = await request(server.app)
      .put("/alojamientos/1")
      .send(datosInvalidos)

    expect(response.status).toBe(400)
  })
})
