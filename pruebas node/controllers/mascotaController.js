const Mascota = require('../models/mascota');
const Usuario = require('../models/Usuario');

// Obtener todas las mascotas
exports.getMascotas = async (req, res) => {
  try {
    const mascotas = await Mascota.find()
    const mascotasConUsuario = await Promise.all(
      mascotas.map(async (m) => {
    try {
      console.log(m.creador)
      const usuario = await Usuario.findById(m.creador).select(' nombre correo ');
      console.log(usuario)
      return {
        ...m.toObject(),        // Convertir el documento de Mongoose a objeto plano JS
        creador: usuario || null // Reemplazar el campo 'creador' con los datos del usuario (o null si no se encontró)
      };
    } catch (error) {
     console.log(error)
      return {
        ...m.toObject(),
        creador: null
       };
      }
    })
  );
  res.json(mascotasConUsuario);
  } catch (error){
    res.status(500).json({ error: 'Error del servidor'})
  }
};


// Obtener una mascota por ID
exports.getMascotaById = async (req, res) => {
  try {
    const mascota = await Mascota.findById(req.params.id);
    if (!mascota) return res.status(404).json({ error: 'Mascota no encontrada' });
    res.json(mascota);
  } catch (error) {
    res.status(500).json({ error: 'Error del servidor' });
  }
};

// Crear una nueva mascota
exports.createMascota = async (req, res) => {
  try {


    const nuevaMascota = new Mascota(req.body);
    nuevaMascota.creador = req.usuarioId;
    mascotaGuardada = await nuevaMascota.save();
    res.status(201).json(mascotaGuardada);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: 'Error al crear mascota' });
  }
};

// Actualizar una mascota
exports.updateMascota = async (req, res) => {
  try {
    const mascotaActualizada = await Mascota.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!mascotaActualizada) return res.status(404).json({ error: 'Mascota no encontrada' });
    res.json(mascotaActualizada);
  } catch (error) {
    res.status(400).json({ error: 'Error al actualizar mascota' });
  }
};

// Eliminar una mascota
exports.deleteMascota = async (req, res) => {
  try {
    const mascotaEliminada = await Mascota.findByIdAndDelete(req.params.id);
    if (!mascotaEliminada) return res.status(404).json({ error: 'Mascota no encontrada' });
    res.json({ message: 'Mascota eliminada' });
  } catch (error) {
    res.status(500).json({ error: 'Error del servidor' });
  }
};
