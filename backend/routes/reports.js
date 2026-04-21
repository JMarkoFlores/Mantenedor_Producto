const express = require('express');
const router = express.Router();
const reportService = require('../services/reportService');
const { htmlToPdf } = require('../utils/pdfGenerator');

/**
 * POST /api/reports/operational
 * Genera el reporte operacional "Listado del Inventario Actual" en PDF.
 * Body: { category: string } - 'all' para todas las categorías
 */
router.post('/operational', async (req, res) => {
  try {
    const { category = 'all' } = req.body;

    // Genera el HTML del reporte
    const htmlContent = await reportService.generateOperationalReport(category);

    // Convierte HTML a PDF
    const pdfBuffer = await htmlToPdf(htmlContent);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=reporte_operacional_${Date.now()}.pdf`);
    res.send(pdfBuffer);
  } catch (error) {
    console.error('Error generating operational report:', error);
    res.status(500).json({ success: false, message: 'Error generating report', error: error.message });
  }
});

/**
 * POST /api/reports/management
 * Genera el reporte de gestión "Análisis de Inventario y Bajo Stock" en PDF.
 */
router.post('/management', async (req, res) => {
  try {
    // Genera el HTML del reporte
    const htmlContent = await reportService.generateManagementReport();

    // Convierte HTML a PDF
    const pdfBuffer = await htmlToPdf(htmlContent);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=reporte_gestion_${Date.now()}.pdf`);
    res.send(pdfBuffer);
  } catch (error) {
    console.error('Error generating management report:', error);
    res.status(500).json({ success: false, message: 'Error generating report', error: error.message });
  }
});

module.exports = router;
