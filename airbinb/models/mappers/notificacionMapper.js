import { Notificacion } from "../entities/Notificacion.js";

export const mapDocumentoANotificacion = (doc) => {
  const notificacion = new Notificacion(doc.mensaje, doc.usuario, doc.reserva);

  notificacion.id = doc._id.toString();
  notificacion.fechaCreacion = doc.fechaCreacion;
  notificacion.leida = doc.leida;
  notificacion.fechaLeida = doc.fechaLeida;

  return notificacion;
};
