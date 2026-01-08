
import React, { useState } from 'react';
import { useStore } from '../store';
import { Product, Category } from '../types';

const AdminPage: React.FC = () => {
  const { products, setProducts } = useStore();
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);

  const handleDelete = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleAdd = () => {
    setEditingProduct({
      id: Date.now().toString(),
      name: '',
      price: 0,
      category: Category.BACKPACK,
      description: '',
      images: ['https://picsum.photos/seed/new/600/600'],
      colors: ['Standard'],
      stock: 10,
      material: '',
      durability: '',
    });
  };

  const handleSave = () => {
    if (editingProduct) {
      const existingIndex = products.findIndex(p => p.id === editingProduct.id);
      if (existingIndex > -1) {
        const newProducts = [...products];
        newProducts[existingIndex] = editingProduct as Product;
        setProducts(newProducts);
      } else {
        setProducts([editingProduct as Product, ...products]);
      }
      setEditingProduct(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Seller Dashboard</h1>
        <button 
          onClick={handleAdd}
          className="bg-[#f68b1e] text-white px-6 py-2 rounded font-bold uppercase shadow hover:bg-[#e67a0d]"
        >
          Add New Bag
        </button>
      </div>

      {editingProduct ? (
        <div className="bg-white p-8 rounded-xl shadow-lg border max-w-2xl mx-auto">
          <h2 className="text-xl font-bold mb-6">Product Information</h2>
          <div className="space-y-4">
            <input 
              type="text" placeholder="Bag Name" 
              className="w-full p-3 border rounded" 
              value={editingProduct.name} 
              onChange={e => setEditingProduct({...editingProduct, name: e.target.value})}
            />
            <div className="grid grid-cols-2 gap-4">
               <input 
                type="number" placeholder="Price (₦)" 
                className="p-3 border rounded" 
                value={editingProduct.price}
                onChange={e => setEditingProduct({...editingProduct, price: parseInt(e.target.value) || 0})}
              />
               <input 
                type="number" placeholder="Stock" 
                className="p-3 border rounded" 
                value={editingProduct.stock}
                onChange={e => setEditingProduct({...editingProduct, stock: parseInt(e.target.value) || 0})}
              />
            </div>
            <select 
              className="w-full p-3 border rounded"
              value={editingProduct.category}
              onChange={e => setEditingProduct({...editingProduct, category: e.target.value as Category})}
            >
              {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <textarea 
              placeholder="Description (Materials, sewing details...)" 
              className="w-full p-3 border rounded h-32" 
              value={editingProduct.description}
              onChange={e => setEditingProduct({...editingProduct, description: e.target.value})}
            />
            <div className="flex gap-4">
              <button onClick={handleSave} className="flex-grow bg-[#f68b1e] text-white py-3 rounded font-bold uppercase">Save Product</button>
              <button onClick={() => setEditingProduct(null)} className="px-6 py-3 border rounded font-bold uppercase">Cancel</button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow overflow-hidden border">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b text-xs uppercase font-bold text-gray-400">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {products.map(product => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={product.images[0]} alt="" className="w-10 h-10 rounded object-cover" />
                      <span className="font-medium text-gray-900">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{product.category}</td>
                  <td className="px-6 py-4 font-bold">₦{product.price.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm">{product.stock}</td>
                  <td className="px-6 py-4 text-right space-x-4">
                    <button 
                      onClick={() => setEditingProduct(product)}
                      className="text-blue-600 hover:underline text-sm font-bold"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(product.id)}
                      className="text-red-600 hover:underline text-sm font-bold"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
