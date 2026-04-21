import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaBox, FaTachometerAlt, FaFileAlt, FaChartBar } from 'react-icons/fa';

const Sidebar = () => {
  const menuItems = [
    { path: '/dashboard', name: 'Dashboard', icon: FaTachometerAlt },
    { path: '/products', name: 'Productos', icon: FaBox },
    { path: '/reports', name: 'Reportes', icon: FaFileAlt },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0 shadow-sm">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <FaChartBar className="text-blue-600 text-2xl" />
          <h1 className="text-xl font-bold text-gray-800">GestiónPro</h1>
        </div>
        <p className="text-xs text-gray-500 mt-1">Sistema de Gestión de Productos</p>
      </div>

      <nav className="mt-6">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors ${
                isActive ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600 font-medium' : ''
              }`
            }
          >
            <item.icon className="text-lg" />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
        <p className="text-xs text-gray-400 text-center">© 2024 GestiónPro PYMES</p>
      </div>
    </div>
  );
};

export default Sidebar;
