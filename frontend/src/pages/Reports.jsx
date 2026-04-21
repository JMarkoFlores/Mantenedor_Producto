import React, { useState, useEffect } from 'react';
import { getCategories, generateOperationalReport, generateManagementReport } from '../services/api';
import toast from 'react-hot-toast';
import { FaFilePdf, FaFilter, FaDownload } from 'react-icons/fa';

// Helper to trigger PDF download from blob
const downloadBlob = (data, filename) => {
  const url = window.URL.createObjectURL(new Blob([data], { type: 'application/pdf' }));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

const Reports = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [generatingOp, setGeneratingOp] = useState(false);
  const [generatingMgmt, setGeneratingMgmt] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await getCategories();
      if (response.data.success) {
        setCategories(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleOperationalReport = async () => {
    setGeneratingOp(true);
    try {
      const response = await generateOperationalReport(selectedCategory);
      downloadBlob(response.data, `reporte_operacional_${Date.now()}.pdf`);
      toast.success('Reporte operacional generado exitosamente');
    } catch (error) {
      console.error('Error generating report:', error);
      toast.error('Error al generar el reporte operacional');
    } finally {
      setGeneratingOp(false);
    }
  };

  const handleManagementReport = async () => {
    setGeneratingMgmt(true);
    try {
      const response = await generateManagementReport();
      downloadBlob(response.data, `reporte_gestion_${Date.now()}.pdf`);
      toast.success('Reporte de gestión generado exitosamente');
    } catch (error) {
      console.error('Error generating report:', error);
      toast.error('Error al generar el reporte de gestión');
    } finally {
      setGeneratingMgmt(false);
    }
  };

  const Spinner = () => (
    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">📄 Reportes</h1>
        <p className="text-gray-500 text-sm mt-1">Genera reportes PDF profesionales para tu negocio</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Reporte Operacional */}
        <div className="bg-white rounded-lg shadow p-6 border-t-4 border-blue-500">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">Reporte Operacional</h2>
              <p className="text-gray-500 text-sm mt-1">
                Listado detallado del inventario actual
              </p>
            </div>
            <FaFilePdf className="text-blue-500 text-3xl flex-shrink-0" />
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FaFilter className="inline mr-2 text-gray-400" />
                Filtrar por categoría
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input-field"
              >
                <option value="all">Todas las categorías</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleOperationalReport}
              disabled={generatingOp}
              className="w-full btn-primary flex items-center justify-center space-x-2"
            >
              {generatingOp ? (
                <><Spinner /><span>Generando PDF...</span></>
              ) : (
                <><FaDownload /><span>Generar Reporte Operacional</span></>
              )}
            </button>
          </div>

          <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
            <p className="text-sm text-blue-800">
              <strong>Contenido:</strong> Tabla con SKU, nombre, stock actual, precio de venta
              y valor total por producto. Filtrable por categoría.
            </p>
          </div>
        </div>

        {/* Reporte de Gestión */}
        <div className="bg-white rounded-lg shadow p-6 border-t-4 border-green-500">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">Reporte de Gestión</h2>
              <p className="text-gray-500 text-sm mt-1">
                Análisis estratégico de inventario y bajo stock
              </p>
            </div>
            <FaFilePdf className="text-green-500 text-3xl flex-shrink-0" />
          </div>

          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <p className="text-sm font-medium text-gray-700 mb-2">📋 Incluye:</p>
              <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                <li>KPIs clave del dashboard</li>
                <li>Top 10 categorías con más productos</li>
                <li>Distribución de valor por categoría</li>
                <li>Lista completa de productos a reordenar</li>
                <li>Indicadores de urgencia de stock</li>
              </ul>
            </div>

            <button
              onClick={handleManagementReport}
              disabled={generatingMgmt}
              className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              {generatingMgmt ? (
                <><Spinner /><span>Generando PDF...</span></>
              ) : (
                <><FaDownload /><span>Generar Reporte de Gestión</span></>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Info panel */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">ℹ️ Información de los Reportes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border-l-4 border-blue-500 pl-4">
            <p className="font-medium text-gray-700">Reporte Operacional</p>
            <p className="text-sm text-gray-500 mt-1">
              Ideal para operaciones diarias y seguimiento detallado del inventario.
              Permite filtrar por categoría para análisis específicos de área o proveedor.
            </p>
          </div>
          <div className="border-l-4 border-green-500 pl-4">
            <p className="font-medium text-gray-700">Reporte de Gestión</p>
            <p className="text-sm text-gray-500 mt-1">
              Diseñado para gerentes y dueños. Proporciona una visión estratégica del
              inventario con alertas de bajo stock para facilitar la toma de decisiones.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
