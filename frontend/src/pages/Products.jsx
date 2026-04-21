import React, { useState } from 'react';
import { createProduct, updateProduct } from '../services/api';
import ProductTable from '../components/ProductTable/ProductTable';
import ProductForm from '../components/ProductForm/ProductForm';
import { FaPlus } from 'react-icons/fa';

const Products = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleCreateProduct = async (productData) => {
    const response = await createProduct(productData);
    if (response.data.success) {
      setRefreshKey(prev => prev + 1);
      return response;
    }
    throw new Error(response.data.message);
  };

  const handleUpdateProduct = async (productData) => {
    const response = await updateProduct(editingProduct.id, productData);
    if (response.data.success) {
      setRefreshKey(prev => prev + 1);
      return response;
    }
    throw new Error(response.data.message);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">📦 Gestión de Productos</h1>
          <p className="text-gray-500 text-sm mt-1">Administra tu inventario de productos</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <FaPlus />
          <span>Nuevo Producto</span>
        </button>
      </div>

      <ProductTable
        refreshKey={refreshKey}
        onEdit={handleEdit}
      />

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSave={editingProduct ? handleUpdateProduct : handleCreateProduct}
          onClose={handleCloseForm}
          isEditing={!!editingProduct}
        />
      )}
    </div>
  );
};

export default Products;
