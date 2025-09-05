const { Cancion } = require('../models/index.model');


const listarCanciones = async (req, res) => {
  try {
    const canciones = await Cancion.findAll();
    res.json(canciones);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error obteniendo las canciones' });
  }
};

const obtenerCancionPorId = async (req, res) => {
  const { id } = req.params;
  try {
    const cancion = await Cancion.findByPk(id);
    if (!cancion) {
      return res.status(404).json({ mensaje: 'Canción no encontrada' });
    }
    res.json(cancion);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error obteniendo la canción' });
  }
};


const buscarCancionPorNombre = async (req, res) => {
  const { nombre } = req.query;
  if (!nombre) {
    return res.status(400).json({ error: 'Por favor, escribe el nombre de la canción' });
  }
  try {
    const canciones = await Cancion.findAll();
    const resultado = canciones.filter(cancion =>
      cancion.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
    if (resultado.length === 0) {
      return res.status(404).json({ mensaje: 'No se encontraron canciones con ese nombre' });
    }
    res.json(resultado);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error buscando canciones' });
  }
};


const crearCancion = async (req, res) => {
  console.log('Body recibido:', req.body); // Verifica qué llega
  try {
    const nuevaCancion = await Cancion.create(req.body);
    res.status(201).json(nuevaCancion);
  } catch (error) {
    console.error('Error en crearCancion:', error);
    if (error.errors) {
      error.errors.forEach(e => console.error('Validation error:', e.message));
    }
    res.status(500).json({ error: error.message || 'Error creando la canción' });
  }
};



const actualizarCancion = async (req, res) => {
  const { id } = req.params;
  try {
    const cancion = await Cancion.findByPk(id);
    if (!cancion) {
      return res.status(404).json({ mensaje: 'Canción no encontrada' });
    }
    await cancion.update(req.body);
    res.json(cancion);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error actualizando la canción' });
  }
};


const eliminarCancion = async (req, res) => {
  const { id } = req.params;
  try {
    const cancion = await Cancion.findByPk(id);
    if (!cancion) {
      return res.status(404).json({ mensaje: 'Canción no encontrada' });
    }
    await cancion.destroy();
    res.json({ mensaje: 'Canción eliminada correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error eliminando la canción' });
  }
};

module.exports = {
  listarCanciones,
  obtenerCancionPorId,
  buscarCancionPorNombre,
  crearCancion,
  actualizarCancion,
  eliminarCancion,
};
