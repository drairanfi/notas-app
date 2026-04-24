const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./docs/swagger');

const estudiantesRoutes = require('./routes/estudiantes.routes');
const notasRoutes = require('./routes/notas.routes');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ ok: true, service: 'notas-api' }));
app.use('/api/estudiantes', estudiantesRoutes);
app.use('/api/notas', notasRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

module.exports = app;