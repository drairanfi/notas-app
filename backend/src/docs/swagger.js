const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Notas',
      version: '1.0.0',
      description: 'Microservicio de estudiantes y notas'
    },
    servers: [
      { url: 'http://localhost:3000', description: 'Local' }
    ]
  },
  apis: ['./src/routes/*.js']
};

module.exports = swaggerJsdoc(options);