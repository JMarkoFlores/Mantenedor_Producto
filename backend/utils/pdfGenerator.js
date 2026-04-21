/**
 * pdfGenerator.js
 * Utilidad para convertir HTML a PDF usando Puppeteer (headless Chrome).
 * Esto reemplaza jsreport para mayor simplicidad y compatibilidad.
 *
 * Instalación requerida:
 *   npm install puppeteer
 */

const puppeteer = require('puppeteer');

/**
 * Convierte un string HTML en un Buffer PDF listo para enviar como descarga.
 * @param {string} htmlContent - Contenido HTML completo a renderizar
 * @param {object} options - Opciones de página PDF (landscape, format, etc.)
 * @returns {Buffer} - Buffer del PDF generado
 */
const htmlToPdf = async (htmlContent, options = {}) => {
  let browser = null;
  try {
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20mm',
        right: '15mm',
        bottom: '20mm',
        left: '15mm'
      },
      ...options
    });

    return pdfBuffer;
  } catch (error) {
    console.error('Error en htmlToPdf:', error);
    throw error;
  } finally {
    if (browser) await browser.close();
  }
};

module.exports = { htmlToPdf };
