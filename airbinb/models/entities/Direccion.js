export class Direccion {
  coordenadas = null; // inicializamos vacio

  constructor(calle, numero, ciudad, pais, codigoPostal) {
    this.calle = calle;
    this.numero = numero;
    this.ciudad = ciudad;
    this.pais = pais;
    this.codigoPostal = codigoPostal;
  }

  // Método asíncrono para calcular las coordenadas desde ciudad y país
  async calcularCoordenadas() {
    const query = encodeURIComponent(`${this.ciudad}, ${this.pais}`);
    // Ejemplo usando API pública de OpenStreetMap Nominatim
    const url = `https://nominatim.openstreetmap.org/search?q=${query}&format=json&limit=1`;

    try {
      const response = await fetch(url, { headers: { 'User-Agent': 'mi-app/1.0' } });
      const data = await response.json();
      if (data.length > 0) {
        this.coordenadas = {
          latitud: parseFloat(data[0].lat),
          longitud: parseFloat(data[0].lon),
        };
      } else {
        this.coordenadas = { latitud: null, longitud: null };
      }
    } catch (error) {
      console.error('Error al obtener coordenadas:', error);
      this.coordenadas = { latitud: null, longitud: null };
    }
  }
}