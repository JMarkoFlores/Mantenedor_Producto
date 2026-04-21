const Product = require('../models/product');

class ReportService {
  /**
   * Genera el reporte operacional en HTML listo para convertir a PDF.
   * Filtra por categoría si se especifica.
   */
  async generateOperationalReport(category = 'all') {
    try {
      const where = category !== 'all' ? { categoria: category } : {};
      const products = await Product.findAll({ where });

      const reportData = products.map(p => ({
        sku: p.sku,
        nombre: p.nombre,
        stock_actual: p.stock_actual,
        valor_total: p.stock_actual * parseFloat(p.precio_venta),
        precio_venta: p.precio_venta,
        categoria: p.categoria
      }));

      const totalValue = reportData.reduce((sum, p) => sum + p.valor_total, 0);

      const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Reporte Operacional de Inventario</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 40px; color: #1f2937; }
    .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #2563eb; padding-bottom: 20px; }
    .logo { font-size: 24px; color: #2563eb; font-weight: bold; }
    .title { font-size: 20px; margin-top: 10px; color: #374151; }
    .date { color: #6b7280; margin-top: 5px; font-size: 14px; }
    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
    th, td { border: 1px solid #e5e7eb; padding: 10px 12px; text-align: left; font-size: 13px; }
    th { background-color: #2563eb; color: white; font-weight: 600; }
    tr:nth-child(even) { background-color: #f9fafb; }
    tr:hover { background-color: #eff6ff; }
    .footer { margin-top: 30px; text-align: center; color: #9ca3af; font-size: 12px; border-top: 1px solid #e5e7eb; padding-top: 15px; }
    .summary { margin-top: 20px; padding: 15px; background: #eff6ff; border-radius: 8px; border-left: 4px solid #2563eb; }
    .summary strong { color: #1d4ed8; }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">📦 Sistema de Gestión de Productos</div>
    <div class="title">Reporte Operacional - Listado del Inventario Actual</div>
    <div class="date">Fecha: ${new Date().toLocaleDateString('es-PE')}</div>
    <div class="date">Categoría: ${category === 'all' ? 'Todas' : category}</div>
  </div>
  <div class="summary">
    <strong>Resumen del Reporte</strong><br>
    Total de productos: <strong>${reportData.length}</strong><br>
    Valor total del inventario: <strong>$${totalValue.toFixed(2)}</strong>
  </div>
  <table>
    <thead>
      <tr>
        <th>SKU</th>
        <th>Nombre</th>
        <th>Categoría</th>
        <th>Stock Actual</th>
        <th>Precio Venta</th>
        <th>Valor Total</th>
      </tr>
    </thead>
    <tbody>
      ${reportData.map(p => `
      <tr>
        <td>${p.sku}</td>
        <td>${p.nombre}</td>
        <td>${p.categoria}</td>
        <td>${p.stock_actual}</td>
        <td>$${parseFloat(p.precio_venta).toFixed(2)}</td>
        <td>$${p.valor_total.toFixed(2)}</td>
      </tr>`).join('')}
    </tbody>
  </table>
  <div class="footer">
    <p>Reporte generado automáticamente - Sistema de Gestión de Productos</p>
    <p>© ${new Date().getFullYear()} - Todos los derechos reservados</p>
  </div>
</body>
</html>`;

      return html;
    } catch (error) {
      console.error('Error generating operational report:', error);
      throw error;
    }
  }

  /**
   * Genera el reporte de gestión con KPIs, top categorías y productos en bajo stock.
   */
  async generateManagementReport() {
    try {
      const products = await Product.findAll();

      // KPIs
      const totalProducts = products.length;
      const totalInventoryValue = products.reduce((sum, p) =>
        sum + (p.stock_actual * parseFloat(p.precio_compra)), 0);
      const lowStockProducts = products.filter(p => p.stock_actual < p.stock_minimo);

      // Category analysis
      const categoryStats = {};
      products.forEach(p => {
        if (!categoryStats[p.categoria]) {
          categoryStats[p.categoria] = { count: 0, value: 0 };
        }
        categoryStats[p.categoria].count++;
        categoryStats[p.categoria].value += p.stock_actual * parseFloat(p.precio_compra);
      });

      const topCategories = Object.entries(categoryStats)
        .sort((a, b) => b[1].count - a[1].count)
        .slice(0, 10);

      const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Reporte de Gestión - Análisis de Inventario</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 40px; color: #1f2937; }
    .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #2563eb; padding-bottom: 20px; }
    .logo { font-size: 24px; color: #2563eb; font-weight: bold; }
    .title { font-size: 20px; margin-top: 10px; color: #374151; }
    .date { color: #6b7280; margin-top: 5px; font-size: 14px; }
    .kpi-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin: 20px 0; }
    .kpi-card { background: #f3f4f6; padding: 15px; border-radius: 8px; border-left: 4px solid #2563eb; }
    .kpi-card.alert { background: #fee2e2; border-left-color: #dc2626; }
    .kpi-label { font-size: 12px; color: #6b7280; text-transform: uppercase; font-weight: 600; }
    .kpi-value { font-size: 24px; font-weight: bold; margin-top: 5px; color: #1f2937; }
    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
    th, td { border: 1px solid #e5e7eb; padding: 10px 12px; text-align: left; font-size: 13px; }
    th { background-color: #2563eb; color: white; font-weight: 600; }
    tr:nth-child(even) { background-color: #f9fafb; }
    .section-title { font-size: 18px; font-weight: bold; margin-top: 30px; margin-bottom: 15px; color: #2563eb; border-bottom: 1px solid #dbeafe; padding-bottom: 8px; }
    .footer { margin-top: 30px; text-align: center; color: #9ca3af; font-size: 12px; border-top: 1px solid #e5e7eb; padding-top: 15px; }
    .text-red { color: #dc2626; font-weight: bold; }
    .badge-critical { background: #fee2e2; color: #991b1b; padding: 2px 8px; border-radius: 12px; font-size: 11px; font-weight: 600; }
    .badge-low { background: #fef3c7; color: #92400e; padding: 2px 8px; border-radius: 12px; font-size: 11px; font-weight: 600; }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">📊 Sistema de Gestión de Productos</div>
    <div class="title">Reporte de Gestión - Análisis de Inventario y Bajo Stock</div>
    <div class="date">Fecha de generación: ${new Date().toLocaleString('es-PE')}</div>
  </div>

  <div class="section-title">📈 Indicadores Clave de Rendimiento (KPIs)</div>
  <div class="kpi-grid">
    <div class="kpi-card">
      <div class="kpi-label">Total Productos Únicos</div>
      <div class="kpi-value">${totalProducts}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Valor Total del Inventario</div>
      <div class="kpi-value">$${totalInventoryValue.toFixed(2)}</div>
    </div>
    <div class="kpi-card ${lowStockProducts.length > 0 ? 'alert' : ''}">
      <div class="kpi-label">Productos con Bajo Stock</div>
      <div class="kpi-value">${lowStockProducts.length}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Valor Promedio por Producto</div>
      <div class="kpi-value">$${totalProducts > 0 ? (totalInventoryValue / totalProducts).toFixed(2) : '0.00'}</div>
    </div>
  </div>

  <div class="section-title">🏆 Top 10 Categorías con Más Productos</div>
  <table>
    <thead>
      <tr><th>Categoría</th><th>Cantidad de Productos</th><th>Valor en Inventario</th></tr>
    </thead>
    <tbody>
      ${topCategories.map(([cat, stats]) => `
      <tr>
        <td>${cat}</td>
        <td>${stats.count}</td>
        <td>$${stats.value.toFixed(2)}</td>
      </tr>`).join('')}
    </tbody>
  </table>

  <div class="section-title">⚠️ Productos que Necesitan Reordenar (Bajo Stock)</div>
  ${lowStockProducts.length > 0 ? `
  <table>
    <thead>
      <tr><th>SKU</th><th>Nombre</th><th>Stock Actual</th><th>Stock Mínimo</th><th>Proveedor</th><th>Urgencia</th></tr>
    </thead>
    <tbody>
      ${lowStockProducts.map(p => `
      <tr>
        <td>${p.sku}</td>
        <td>${p.nombre}</td>
        <td class="text-red">${p.stock_actual}</td>
        <td>${p.stock_minimo}</td>
        <td>${p.proveedor}</td>
        <td>${p.stock_actual === 0 ? '<span class="badge-critical">CRÍTICO</span>' : '<span class="badge-low">Bajo stock</span>'}</td>
      </tr>`).join('')}
    </tbody>
  </table>` : '<p>✅ No hay productos con bajo stock en este momento.</p>'}

  <div class="footer">
    <p>Este reporte es para toma de decisiones estratégicas.</p>
    <p>Generado por Sistema de Gestión de Productos - ${new Date().getFullYear()}</p>
  </div>
</body>
</html>`;

      return html;
    } catch (error) {
      console.error('Error generating management report:', error);
      throw error;
    }
  }
}

module.exports = new ReportService();
