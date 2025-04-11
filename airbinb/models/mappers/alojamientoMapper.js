import { Alojamiento } from "../entities/Alojamiento.js";

export const mapDocumentoAAlojamiento = (doc) => {
  const alojamiento = new Alojamiento(
    doc.nombre,
    doc.descripcion,
    doc.precioPorNoche,
    doc.moneda,
    doc.horarioCheckIn,
    doc.horarioCheckOut,
    doc.direccion,
    doc.cantHuespedesMax,
    doc.anfitrion,
    doc.caracteristicas,
    doc.fotos
  );
  alojamiento.id = doc._id.toString();
  return alojamiento;
};
