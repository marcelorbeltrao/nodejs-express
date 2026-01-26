const express = require('express');
const router = express.Router();
const templateRoutes = require('./templateRoutes');

/**
 * @swagger
 * /:
 *   get:
 *     summary: API information
 *     tags: [General]
 *     responses:
 *       200:
 *         description: API information and available endpoints
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: API is running!
 *                 version:
 *                   type: string
 *                   example: 1.0.0
 *                 endpoints:
 *                   type: array
 *                   items:
 *                     type: object
 */
router.get('/', (req, res) => {
  res.json({ 
    message: 'API is running!',
    version: '1.0.0',
    endpoints: [
      { method: 'GET', path: '/api', description: 'API information' },
      { method: 'GET', path: '/health', description: 'Health check' },
      { method: 'GET', path: '/api-docs', description: 'Swagger documentation' },
      { method: 'GET', path: '/api/templates', description: 'Get all templates' },
      { method: 'POST', path: '/api/templates', description: 'Create template' },
      { method: 'GET', path: '/api/templates/:id', description: 'Get template by ID' },
      { method: 'PUT', path: '/api/templates/:id', description: 'Update template' },
      { method: 'DELETE', path: '/api/templates/:id', description: 'Delete template' },
    ]
  });
});

// Template routes
router.use('/templates', templateRoutes);

module.exports = router;
