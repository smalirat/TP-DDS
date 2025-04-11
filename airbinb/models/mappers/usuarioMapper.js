import { Usuario } from "../entities/Usuario.js";

export const mapDocumentoAUsuario = (doc) => {
  if (!doc) return null;

  return new Usuario(
    doc._id.toString(),
    doc.nombre,
    doc.email,
    doc.tipo,
    doc.reservas || [],
    doc.notificaciones || []
  );
};
