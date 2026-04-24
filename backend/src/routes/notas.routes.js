const router = require('express').Router();
const c = require('../controllers/notas.controller');

/**
 * @swagger
 * tags: { name: Notas }
 */

/**
 * @swagger
 * /api/notas:
 *   post:
 *     summary: Registrar o actualizar notas
 *     tags: [Notas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [cedula, materia, nota1, nota2, nota3, nota4]
 *             properties:
 *               cedula: { type: string }
 *               materia: { type: string }
 *               nota1: { type: number }
 *               nota2: { type: number }
 *               nota3: { type: number }
 *               nota4: { type: number }
 *     responses:
 *       201: { description: Guardado }
 */
router.post('/', c.guardar);

/**
 * @swagger
 * /api/notas/{cedula}:
 *   get:
 *     summary: Consultar notas por cédula
 *     tags: [Notas]
 *     parameters:
 *       - in: path
 *         name: cedula
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: OK }
 *       404: { description: Sin notas }
 */
router.get('/:cedula', c.consultar);

module.exports = router;