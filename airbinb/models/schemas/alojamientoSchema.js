import mongoose from "mongoose";

const direccionSchema = new mongoose.Schema({
  calle: { type: String, required: true },
  numero: { type: String, required: true },
  ciudad: { type: String, required: true },
  pais: { type: String, required: true },
  codigoPostal: { type: Number, required: true },
  coordenadas: {
    latitud: { type: Number },
    longitud: { type: Number },
  },
},{ _id: false });


const alojamientoSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true },
    precioPorNoche: { type: Number, required: true },
    moneda: { type: String, required: true },
    horarioCheckIn: { type: Number, required: true },
    horarioCheckOut: { type: Number, required: true },
    direccion: { type: direccionSchema, required: true },
    cantHuespedesMax: { type: Number, required: true },
    anfitrion: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true,
    },
    caracteristicas: { type: [String], default: [] },
    fotos: { type: [String], default: [] },
  },
  {
    timestamps: true,
    collection: "Alojamientos",
  }
);

export const ModeloAlojamiento = mongoose.model(
  "Alojamiento",
  alojamientoSchema
);
