import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { FaTimes } from "react-icons/fa";

const INITIAL_FORM = {
  sku: "",
  nombre: "",
  descripcion: "",
  categoria: "",
  precio_compra: "",
  precio_venta: "",
  stock_actual: "",
  stock_minimo: "",
  proveedor: "",
};

const Field = ({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  required = true,
  disabled = false,
  step,
  min,
  placeholder,
}) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      disabled={disabled}
      step={step}
      min={min}
      placeholder={placeholder}
      className={`input-field ${error ? "border-red-500 focus:ring-red-500" : ""} ${disabled ? "bg-gray-100 cursor-not-allowed" : ""}`}
    />
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

const ProductForm = ({ product, onSave, onClose, isEditing }) => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (product && isEditing) {
      setFormData({
        sku: product.sku || "",
        nombre: product.nombre || "",
        descripcion: product.descripcion || "",
        categoria: product.categoria || "",
        precio_compra: product.precio_compra || "",
        precio_venta: product.precio_venta || "",
        stock_actual:
          product.stock_actual !== undefined ? product.stock_actual : "",
        stock_minimo:
          product.stock_minimo !== undefined ? product.stock_minimo : "",
        proveedor: product.proveedor || "",
      });
    }
  }, [product, isEditing]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.sku.trim()) newErrors.sku = "SKU es requerido";
    else if (formData.sku.length < 3)
      newErrors.sku = "SKU debe tener al menos 3 caracteres";

    if (!formData.nombre.trim()) newErrors.nombre = "Nombre es requerido";
    else if (formData.nombre.length < 2)
      newErrors.nombre = "Nombre debe tener al menos 2 caracteres";

    if (!formData.categoria.trim())
      newErrors.categoria = "Categoría es requerida";

    if (formData.precio_compra === "")
      newErrors.precio_compra = "Precio de compra es requerido";
    else if (parseFloat(formData.precio_compra) < 0)
      newErrors.precio_compra = "Precio debe ser >= 0";

    if (formData.precio_venta === "")
      newErrors.precio_venta = "Precio de venta es requerido";
    else if (parseFloat(formData.precio_venta) < 0)
      newErrors.precio_venta = "Precio debe ser >= 0";
    else if (
      parseFloat(formData.precio_venta) < parseFloat(formData.precio_compra)
    ) {
      newErrors.precio_venta =
        "Precio de venta debe ser mayor o igual al de compra";
    }

    if (formData.stock_actual === "")
      newErrors.stock_actual = "Stock actual es requerido";
    else if (parseInt(formData.stock_actual) < 0)
      newErrors.stock_actual = "Stock no puede ser negativo";

    if (formData.stock_minimo === "")
      newErrors.stock_minimo = "Stock mínimo es requerido";
    else if (parseInt(formData.stock_minimo) < 0)
      newErrors.stock_minimo = "Stock mínimo no puede ser negativo";

    if (!formData.proveedor.trim())
      newErrors.proveedor = "Proveedor es requerido";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Por favor corrija los errores del formulario");
      return;
    }

    setLoading(true);
    try {
      const submitData = {
        ...formData,
        precio_compra: parseFloat(formData.precio_compra),
        precio_venta: parseFloat(formData.precio_venta),
        stock_actual: parseInt(formData.stock_actual),
        stock_minimo: parseInt(formData.stock_minimo),
      };
      await onSave(submitData);
      toast.success(
        isEditing
          ? "Producto actualizado exitosamente"
          : "Producto creado exitosamente",
      );
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error al guardar producto");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {isEditing ? "✏️ Editar Producto" : "➕ Nuevo Producto"}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {isEditing
                ? "Modifica los datos del producto"
                : "Completa los datos para registrar un nuevo producto"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100"
          >
            <FaTimes className="text-xl" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field
              label="SKU"
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              error={errors.sku}
              disabled={isEditing}
              placeholder="Ej: ELEC-001"
            />
            <Field
              label="Nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              error={errors.nombre}
              placeholder="Nombre del producto"
            />

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descripción
              </label>
              <textarea
                name="descripcion"
                value={formData.descripcion}
                onChange={handleChange}
                rows="2"
                className="input-field"
                placeholder="Descripción opcional del producto"
              />
            </div>

            <Field
              label="Categoría"
              name="categoria"
              value={formData.categoria}
              onChange={handleChange}
              error={errors.categoria}
              placeholder="Ej: Electrónica, Ropa, Alimentos"
            />
            <Field
              label="Proveedor"
              name="proveedor"
              value={formData.proveedor}
              onChange={handleChange}
              error={errors.proveedor}
              placeholder="Nombre del proveedor"
            />
            <Field
              label="Precio de Compra ($)"
              name="precio_compra"
              value={formData.precio_compra}
              onChange={handleChange}
              error={errors.precio_compra}
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
            />
            <Field
              label="Precio de Venta ($)"
              name="precio_venta"
              value={formData.precio_venta}
              onChange={handleChange}
              error={errors.precio_venta}
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
            />
            <Field
              label="Stock Actual"
              name="stock_actual"
              value={formData.stock_actual}
              onChange={handleChange}
              error={errors.stock_actual}
              type="number"
              min="0"
              placeholder="0"
            />
            <Field
              label="Stock Mínimo"
              name="stock_minimo"
              value={formData.stock_minimo}
              onChange={handleChange}
              error={errors.stock_minimo}
              type="number"
              min="0"
              placeholder="10"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-200">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex items-center space-x-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Guardando...</span>
                </>
              ) : (
                <span>{isEditing ? "💾 Actualizar" : "✅ Crear Producto"}</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
