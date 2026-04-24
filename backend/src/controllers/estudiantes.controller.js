const pool = require('../config/db');

exports.crear = async (req, res) => {
  try {
    const { cedula, nombre, correo, celular, materia } = req.body;
    if (!cedula || !nombre) {
      return res.status(400).json({ error: 'cedula y nombre son obligatorios' });
    }
    const { rows } = await pool.query(
      `INSERT INTO estudiantes (cedula, nombre, correo, celular, materia)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [cedula, nombre, correo, celular, materia]
    );
    res.status(201).json(rows[0]);
  } catch (e) {
    if (e.code === '23505') return res.status(409).json({ error: 'Cédula ya registrada' });
    res.status(500).json({ error: e.message });
  }
};

exports.buscarPorCedula = async (req, res) => {
  try {
    const { cedula } = req.params;
    const { rows } = await pool.query('SELECT * FROM estudiantes WHERE cedula = $1', [cedula]);
    if (!rows.length) return res.status(404).json({ error: 'Estudiante no encontrado' });
    res.json(rows[0]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};