import React, { useState, useEffect } from 'react';
import { getDashboardStats } from '../services/api';
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { FaBox, FaDollarSign, FaExclamationTriangle, FaTrophy } from 'react-icons/fa';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316', '#84cc16', '#ec4899', '#6366f1'];

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await getDashboardStats();
      if (response.data.success) {
        setStats(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-500">Cargando dashboard...</span>
      </div>
    );
  }

  const metrics = [
    {
      title: 'Total Productos',
      value: stats?.kpis?.totalProducts || 0,
      icon: FaBox,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      border: 'border-blue-200'
    },
    {
      title: 'Valor del Inventario',
      value: `$${parseFloat(stats?.kpis?.totalInventoryValue || 0).toFixed(2)}`,
      icon: FaDollarSign,
      color: 'text-green-600',
      bg: 'bg-green-50',
      border: 'border-green-200'
    },
    {
      title: 'Productos Bajo Stock',
      value: stats?.kpis?.lowStockProducts || 0,
      icon: FaExclamationTriangle,
      color: 'text-red-600',
      bg: 'bg-red-50',
      border: 'border-red-200'
    },
    {
      title: 'Producto Más Valioso',
      value: stats?.kpis?.mostValuableProduct?.nombre || 'N/A',
      icon: FaTrophy,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      small: true
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">📊 Dashboard</h1>
        <button
          onClick={fetchStats}
          className="text-sm text-blue-600 hover:text-blue-800 underline"
        >
          Actualizar
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, idx) => (
          <div key={idx} className={`metric-card border ${metric.border}`}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500">{metric.title}</p>
                <p className={`font-bold mt-1 ${metric.small ? 'text-lg' : 'text-2xl'} text-gray-800`}>
                  {metric.value}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${metric.bg}`}>
                <metric.icon className={`text-xl ${metric.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">🏆 Top 10 Categorías</h2>
          {stats?.charts?.topCategories?.length > 0 ? (
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={stats.charts.topCategories} margin={{ top: 5, right: 10, left: 0, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" angle={-35} textAnchor="end" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Productos" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-400">Sin datos disponibles</div>
          )}
        </div>

        {/* Pie chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">🥧 Valor por Categoría</h2>
          {stats?.charts?.categoryDistribution?.length > 0 ? (
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={stats.charts.categoryDistribution}
                  cx="50%"
                  cy="45%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                  outerRadius={110}
                  dataKey="value"
                >
                  {stats.charts.categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`$${parseFloat(value).toFixed(2)}`, 'Valor']} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-64 text-gray-400">Sin datos disponibles</div>
          )}
        </div>
      </div>

      {/* Reorder table */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          ⚠️ Productos por Reordenar
          {stats?.reorderProducts?.length > 0 && (
            <span className="ml-2 px-2 py-0.5 bg-red-100 text-red-700 text-sm rounded-full">
              {stats.reorderProducts.length}
            </span>
          )}
        </h2>

        {stats?.reorderProducts?.length === 0 ? (
          <div className="text-center py-8 text-green-600">
            ✅ ¡Todos los productos tienen stock suficiente!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">SKU</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock Actual</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock Mínimo</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Proveedor</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Urgencia</th>
                </tr>
              </thead>
              <tbody>
                {stats.reorderProducts.map((product, idx) => (
                  <tr key={idx} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-mono">{product.sku}</td>
                    <td className="px-4 py-3 text-sm font-medium">{product.nombre}</td>
                    <td className="px-4 py-3 text-sm text-red-600 font-bold">{product.stock_actual}</td>
                    <td className="px-4 py-3 text-sm">{product.stock_minimo}</td>
                    <td className="px-4 py-3 text-sm">{product.proveedor}</td>
                    <td className="px-4 py-3 text-sm">
                      {product.stock_actual === 0
                        ? <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full font-semibold">CRÍTICO</span>
                        : <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full font-semibold">Bajo stock</span>
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
