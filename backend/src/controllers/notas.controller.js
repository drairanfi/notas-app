const pool = require('../config/db');

exports.guardar = async (req, res) => {
  try {
    const { cedula, materia, nota1, nota2, nota3, nota4 } = req.body;
    const est = await pool.query('SELECT id FROM estudiantes WHERE cedula = $1', [cedula]);
    if (!est.rows.length) return res.status(404).json({ error: 'Estudiante no existe' });

    const estudiante_id = est.rows[0].id;
    const existe = await pool.query(
      'SELECT id FROM notas WHERE estudiante_id = $1 AND materia = $2',
      [estudiante_id, materia]
    );

    let result;
    if (existe.rows.length) {
      result = await pool.query(
        `UPDATE notas SET nota1=$1, nota2=$2, nota3=$3, nota4=$4
         WHERE id=$5 RETURNING *`,
        [nota1, nota2, nota3, nota4, existe.rows[0].id]
      );
    } else {
      result = await pool.query(
        `INSERT INTO notas (estudiante_id, materia, nota1, nota2, nota3, nota4)
         VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
        [estudiante_id, materia, nota1, nota2, nota3, nota4]
      );
    }
    res.status(201).json(result.rows[0]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

exports.consultar = async (req, res) => {
  try {
    const { cedula } = req.params;
    const { rows } = await pool.query(
      `SELECT e.cedula, e.nombre, n.materia, n.nota1, n.nota2, n.nota3, n.nota4, n.definitiva
       FROM estudiantes e
       JOIN notas n ON n.estudiante_id = e.id
       WHERE e.cedula = $1`,
      [cedula]
    );
    if (!rows.length) return res.status(404).json({ error: 'Sin notas para esa cédula' });
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};