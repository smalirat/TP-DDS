import { ModeloNotificacion } from "../schemas/notificacionSchema.js"; // asumiendo que lo exportás
import { mapDocumentoANotificacion } from "../mappers/notificacionMapper.js";

export class NotificacionRepository {
  async save(notificacion) {
    if (!notificacion.id) {
      const doc = await ModeloNotificacion.create({
        mensaje: notificacion.mensaje,
        usuario: notificacion.usuario.id,
        reserva: notificacion.reserva.id,
        fechaCreacion: notificacion.fechaCreacion,
        leida: notificacion.leida,
        fechaLeida: notificacion.fechaLeida,
      });
      notificacion.id = doc._id.toString();
      return notificacion;
    } else {
      const updatedDoc = await ModeloNotificacion.findByIdAndUpdate(
        notificacion.id,
        {
          mensaje: notificacion.mensaje,
          usuario: notificacion.usuario.id,
          reserva: notificacion.reserva.id,
          fechaCreacion: notificacion.fechaCreacion,
          leida: notificacion.leida,
          fechaLeida: notificacion.fechaLeida,
        },
        { new: true }
      );
      return updatedDoc ? mapDocumentoANotificacion(updatedDoc) : null;
    }
  }

  async findByUsuario(usuarioId) {
    const docs = await ModeloNotificacion.find({ usuario: usuarioId }).exec();
    return docs.map(mapDocumentoANotificacion);
  }

  async findNoLeidas(usuarioId) {
    const docs = await ModeloNotificacion.find({
      usuario: usuarioId,
      leida: false,
    }).exec();
    return docs.map(mapDocumentoANotificacion);
  }

  async marcarComoLeida(id) {
    const doc = await ModeloNotificacion.findByIdAndUpdate(
      id,
      { leida: true, fechaLeida: new Date() },
      { new: true }
    ).exec();

    return doc ? mapDocumentoANotificacion(doc) : null;
  }

  async marcarTodasComoLeidas(usuarioId) {
    const docs = await ModeloNotificacion.updateMany(
      { usuario: usuarioId, leida: false },
      { leida: true, fechaLeida: new Date() }
    );
    return docs;
  }

  async findAll() {
    const docs = await ModeloNotificacion.find().exec();
    return docs.map(mapDocumentoANotificacion);
  }

  async findById(id) {
    const doc = await ModeloNotificacion.findById(id).exec();
    return doc ? mapDocumentoANotificacion(doc) : null;
  }
}
