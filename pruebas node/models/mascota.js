
const { Schema, model } = require ('mongoose');

const MascotaSchema = new Schema({
  creador: String, 
  nombre: { type: String, required: true, trim: true },
  tipo: { type: String, required: true, trim: true }, // Perro, gato, ave, etc.
  raza: { type: String, required: true, trim: true },
  edad: { type: Number, required: true, min: 0 },
  fechaCreacion: { type: Date, default: Date.now }
})

module.exports = model('Mascota', MascotaSchema);
