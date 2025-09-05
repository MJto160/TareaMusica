
const express = require('express');
const router = express.Router();
const cancionController = require('../controllers/cancion.controller');

router.get('/', cancionController.listarCanciones);              
router.get('/buscar', cancionController.buscarCancionPorNombre); 
router.get('/:id', cancionController.obtenerCancionPorId);      
router.post('/', cancionController.crearCancion);                
router.put('/:id', cancionController.actualizarCancion);         
router.delete('/:id', cancionController.eliminarCancion);

module.exports = router;
