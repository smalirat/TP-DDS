export class Notificacion {
  constructor(mensaje, usuario, reserva) {
    console.log(mensaje, usuario);
    if (!mensaje || !usuario) {
      throw new Error("Mensaje y usuario son campos requeridos");
    }

    this.mensaje = mensaje;
    this.usuario = usuario;
    this.reserva = reserva;
    this.fechaCreacion = new Date();
    this.leida = false;
    this.fechaLeida = null;
  }

  marcarComoLeida() {
    if (!this.leida) {
      this.leida = true;
      this.fechaLeida = new Date();
    }
    return this;
  }

  pertenece(usuario) {
    return this.usuario.email === usuario.email;
  }
}
