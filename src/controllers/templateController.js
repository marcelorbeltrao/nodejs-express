const { MESSAGES } = require('../config/constants');

// Simulação de banco de dados em memória
let templates = [
  {
    id: '1',
    name: 'Template 1',
    description: 'First template example',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Template 2',
    description: 'Second template example',
    createdAt: new Date().toISOString(),
  },
];

const templateController = {
  // GET /api/templates
  getAll: (req, res) => {
    res.status(200).json({
      success: true,
      data: templates,
      timestamp: new Date().toISOString(),
    });
  },

  // GET /api/templates/:id
  getById: (req, res) => {
    const { id } = req.params;
    const template = templates.find((t) => t.id === id);

    if (!template) {
      return res.status(404).json({
        success: false,
        message: `Template with ID ${id} not found`,
        timestamp: new Date().toISOString(),
      });
    }

    res.status(200).json({
      success: true,
      data: template,
      timestamp: new Date().toISOString(),
    });
  },

  // POST /api/templates
  create: (req, res) => {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Name is required',
        timestamp: new Date().toISOString(),
      });
    }

    const newTemplate = {
      id: String(templates.length + 1),
      name,
      description: description || '',
      createdAt: new Date().toISOString(),
    };

    templates.push(newTemplate);

    res.status(201).json({
      success: true,
      message: 'Template created successfully',
      data: newTemplate,
      timestamp: new Date().toISOString(),
    });
  },

  // PUT /api/templates/:id
  update: (req, res) => {
    const { id } = req.params;
    const { name, description } = req.body;

    const templateIndex = templates.findIndex((t) => t.id === id);

    if (templateIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `Template with ID ${id} not found`,
        timestamp: new Date().toISOString(),
      });
    }

    templates[templateIndex] = {
      ...templates[templateIndex],
      name: name || templates[templateIndex].name,
      description: description !== undefined ? description : templates[templateIndex].description,
    };

    res.status(200).json({
      success: true,
      message: 'Template updated successfully',
      data: templates[templateIndex],
      timestamp: new Date().toISOString(),
    });
  },

  // DELETE /api/templates/:id
  delete: (req, res) => {
    const { id } = req.params;
    const templateIndex = templates.findIndex((t) => t.id === id);

    if (templateIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `Template with ID ${id} not found`,
        timestamp: new Date().toISOString(),
      });
    }

    templates.splice(templateIndex, 1);

    res.status(200).json({
      success: true,
      message: 'Template deleted successfully',
      timestamp: new Date().toISOString(),
    });
  },
};

module.exports = templateController;
