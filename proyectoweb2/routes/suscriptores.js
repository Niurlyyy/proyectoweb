const express = require('express');
const router = express.Router();
const db = require('../models');
const { Op } = require('sequelize');

// Mostrar formulario de nuevo suscriptor
router.get('/new', async (req, res) => {
  const intereses = await db.Interes.findAll();
  res.render('nuevo_suscriptor', { intereses });
});

// Guardar suscriptor
router.post('/create', async (req, res) => {
  const { nombre, email, intereses } = req.body;
  const fecha = new Date();

  try {
    const suscriptor = await db.Suscriptor.create({
      nombre,
      email,
      fecha_registro: fecha
    });

    if (Array.isArray(intereses)) {
      await suscriptor.setInteres(intereses);
    } else if (intereses) {
      await suscriptor.setInteres([intereses]);
    }

    res.redirect('/suscriptores');
  } catch (error) {
    console.error(error);
    res.send('Error al guardar el suscriptor');
  }
});

// Buscar suscriptor por ID
router.get('/buscar', async (req, res) => {
  const { id } = req.query;
  try {
    const suscriptor = await db.Suscriptor.findByPk(id, {
      include: db.Interes
    });

    if (!suscriptor) {
      return res.send(`No se encontró un suscriptor con ID ${id}`);
    }

    res.render('ver_suscriptor', { suscriptor });
  } catch (error) {
    console.error(error);
    res.send('Error al buscar el suscriptor');
  }
});

// Búsqueda por rango de fechas
router.get('/buscar-fechas', async (req, res) => {
  const { desde, hasta } = req.query;

  try {
    const suscriptores = await db.Suscriptor.findAll({
      where: {
        fecha_registro: {
          [Op.between]: [new Date(desde), new Date(hasta)]
        }
      },
      include: db.Interes
    });

    res.render('lista_suscriptores', { suscriptores }); // ✔️ usa la misma vista principal
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al buscar por fechas');
  }
});

// Listar todos los suscriptores
router.get('/', async (req, res) => {
  const suscriptores = await db.Suscriptor.findAll({
    include: db.Interes
  });
  res.render('lista_suscriptores', { suscriptores });
});

module.exports = router;
