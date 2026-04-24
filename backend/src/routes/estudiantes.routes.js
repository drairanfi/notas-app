const router = require('express').Router();
const c = require('../controllers/estudiantes.controller');

/**
 * @swagger
 * tags: { name: Estudiantes }
 */

/**
 * @swagger
 * /api/estudiantes:
 *   post:
 *     summary: Registrar estudiante
 *     tags: [Estudiantes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [cedula, nombre]
 *             properties:
 *               cedula: { type: string }
 *               nombre: { type: string }
 *               correo: { type: string }
 *               celular: { type: string }
 *               materia: { type: string }
 *     responses:
 *       201: { description: Creado }
 *       409: { description: Cédula duplicada }
 */
router.post('/', c.crear);

/**
 * @swagger
 * /api/estudiantes/{cedula}:
 *   get:
 *     summary: Buscar estudiante por cédula
 *     tags: [Estudiantes]
 *     parameters:
 *       - in: path
 *         name: cedula
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: OK }
 *       404: { description: No encontrado }
 */
router.get('/:cedula', c.buscarPorCedula);

module.exports = router;