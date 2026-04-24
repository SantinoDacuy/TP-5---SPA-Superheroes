/**
 * Rutas de Superhéroes
 * Endpoints CRUD para la gestión de superhéroes
 */

const express = require('express');
const router = express.Router();
const Superhero = require('../models/Superhero');

/**
 * GET /api/superheroes
 * Obtener todos los superhéroes
 * Query params opcional: page, limit, sort
 */
router.get('/', async (req, res) => {
  try {
    const superheroes = await Superhero.find()
      .sort({ nombre: 1 });

    res.json({
      success: true,
      message: `Se encontraron ${superheroes.length} superhéroes`,
      count: superheroes.length,
      data: superheroes,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener los superhéroes',
      error: err.message,
    });
  }
});

/**
 * GET /api/superheroes/casa/marvel
 * Obtener todos los superhéroes de Marvel
 */
router.get('/casa/marvel', async (req, res) => {
  try {
    const superheroes = await Superhero.porCasa('Marvel');

    res.json({
      success: true,
      message: `Se encontraron ${superheroes.length} superhéroes de Marvel`,
      count: superheroes.length,
      casa: 'Marvel',
      data: superheroes,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener superhéroes de Marvel',
      error: err.message,
    });
  }
});

/**
 * GET /api/superheroes/casa/dc
 * Obtener todos los superhéroes de DC
 */
router.get('/casa/dc', async (req, res) => {
  try {
    const superheroes = await Superhero.porCasa('DC');

    res.json({
      success: true,
      message: `Se encontraron ${superheroes.length} superhéroes de DC`,
      count: superheroes.length,
      casa: 'DC',
      data: superheroes,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener superhéroes de DC',
      error: err.message,
    });
  }
});

/**
 * POST /api/superheroes
 * Crear un nuevo superhéroe
 * Body: { nombre, nombreReal?, anioAparicion, casa, biografia, equipamiento[], imagenes[] }
 */
router.post('/', async (req, res) => {
  try {
    // Validar que los campos requeridos estén presentes
    const { nombre, casa, biografia, imagenes } = req.body;

    if (!nombre || !casa || !biografia || !imagenes) {
      return res.status(400).json({
        success: false,
        message: 'Faltan campos requeridos',
        required: ['nombre', 'casa', 'biografia', 'imagenes'],
        received: Object.keys(req.body),
      });
    }

    const newSuperhero = new Superhero(req.body);
    const saved = await newSuperhero.save();

    res.status(201).json({
      success: true,
      message: `Superhéroe "${saved.nombre}" creado exitosamente`,
      id: saved._id,
      data: saved,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: 'Error al crear el superhéroe',
      error: err.message,
      details: err.errors ? Object.keys(err.errors) : [],
    });
  }
});

/**
 * GET /api/superheroes/:id
 * Obtener un superhéroe específico por ID
 */
router.get('/:id', async (req, res) => {
  try {
    // Validar que el ID es un ObjectId válido
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'ID de superhéroe inválido',
        received: req.params.id,
      });
    }

    const superhero = await Superhero.findById(req.params.id);

    if (!superhero) {
      return res.status(404).json({
        success: false,
        message: 'Superhéroe no encontrado',
        id: req.params.id,
      });
    }

    res.json({
      success: true,
      message: 'Superhéroe obtenido exitosamente',
      data: superhero,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener el superhéroe',
      error: err.message,
    });
  }
});

/**
 * PUT /api/superheroes/:id
 * Actualizar un superhéroe existente
 * Body: { campos a actualizar }
 */
router.put('/:id', async (req, res) => {
  try {
    // Validar que el ID es un ObjectId válido
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'ID de superhéroe inválido',
        received: req.params.id,
      });
    }

    // No permitir actualizar el _id
    const updateData = { ...req.body };
    delete updateData._id;

    const updated = await Superhero.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Superhéroe no encontrado',
        id: req.params.id,
      });
    }

    res.json({
      success: true,
      message: `Superhéroe "${updated.nombre}" actualizado exitosamente`,
      id: updated._id,
      data: updated,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: 'Error al actualizar el superhéroe',
      error: err.message,
      details: err.errors ? Object.keys(err.errors) : [],
    });
  }
});

/**
 * DELETE /api/superheroes/:id
 * Eliminar un superhéroe existente
 */
router.delete('/:id', async (req, res) => {
  try {
    // Validar que el ID es un ObjectId válido
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'ID de superhéroe inválido',
        received: req.params.id,
      });
    }

    const deleted = await Superhero.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Superhéroe no encontrado',
        id: req.params.id,
      });
    }

    res.json({
      success: true,
      message: `Superhéroe "${deleted.nombre}" eliminado exitosamente`,
      deletedId: deleted._id,
      data: deleted,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error al eliminar el superhéroe',
      error: err.message,
    });
  }
});

module.exports = router;
