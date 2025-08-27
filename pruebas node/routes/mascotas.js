const express = require('express');
const router = express.Router();
const mascotaController = require('../controllers/mascotaController');
const { verificarToken } = require('../seguridad/auth');

router.get('/', mascotaController.getMascotas);
router.get('/:id', verificarToken, mascotaController.getMascotaById);
router.post('/', verificarToken, mascotaController.createMascota);
router.put('/:id', verificarToken, mascotaController.updateMascota);
router.delete('/:id', verificarToken, mascotaController.deleteMascota);

module.exports = router;
