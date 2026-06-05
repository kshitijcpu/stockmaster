
import React, { useState, useMemo, useEffect } from 'react';
import { User, InventoryItem, UserRole, StockLog } from '../types';
import { storage } from '../services/storage';
import { ICONS } from '../constants';

interface InventoryProps {
  user: User;
}

const NEW_CATEGORY_VALUE = '__new_category__';

const Inventory: React.FC<InventoryProps> = ({ user }) => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAdjustModalOpen, setIsAdjustModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [adjustingItem, setAdjustingItem] = useState<InventoryItem | null>(null);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // New Product Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'Portable Extinguishers',
    newCategory: '',
    quantity: 500,
    lowStockLevel: 100,
    description: 'Initial stock entry'
  });

  // Adjustment Form State
  const [adjustData, setAdjustData] = useState({
    amount: 1,
    isAddition: true,
    description: ''
  });

  useEffect(() => {
    const loadInventory = async () => {
      const inventory = await storage.getInventory(user.id, user.role);
      setItems(inventory);
      setLoading(false);
    };

    loadInventory();
  }, [user.id, user.role]);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(items.map(i => i.category)));
    return ['All', ...cats.sort()];
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [items, search, selectedCategory]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  const recordLog = async (type: StockLog['type'], item: InventoryItem, delta: number, description?: string) => {
    const existingLogs = await storage.getLogs(user.id, user.role);
    const newLog: StockLog = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      userName: user.name,
      type,
      changeAmount: delta,
      newQuantity: item.quantity,
      timestamp: new Date().toISOString(),
      description: description || ''
    };
    await storage.setLogs([newLog, ...existingLogs]);
  };

  const handleOpenModal = (item?: InventoryItem) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        name: item.name,
        category: item.category,
        newCategory: '',
        quantity: item.quantity,
        lowStockLevel: item.lowStockLevel,
        description: ''
      });
    } else {
      setEditingItem(null);
      setFormData({
        name: '',
        category: categories[1] || 'Portable Extinguishers',
        newCategory: '',
        quantity: 500,
        lowStockLevel: 100,
        description: 'Initial stock entry'
      });
    }
    setIsModalOpen(true);
  };

  const handleOpenAdjustModal = (item: InventoryItem) => {
    setAdjustingItem(item);
    setAdjustData({
      amount: 1,
      isAddition: true,
      description: ''
    });
    setIsAdjustModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString();
    let updatedItems: InventoryItem[] = items;

    const category = formData.category === NEW_CATEGORY_VALUE
      ? formData.newCategory.trim() || 'Uncategorized'
      : formData.category;

    if (editingItem) {
      let logPromise: Promise<void> = Promise.resolve();
      updatedItems = items.map(i => {
        if (i.id === editingItem.id) {
          const updated = { ...i, ...formData, category, updatedAt: now };
          if (updated.quantity !== i.quantity) {
            logPromise = recordLog(
              updated.quantity > i.quantity ? 'increase' : 'decrease',
              updated,
              updated.quantity - i.quantity,
              formData.description || 'Stock level manually updated'
            );
          }
          return updated;
        }
        return i;
      });
      await logPromise;
    } else {
      const newItem: InventoryItem = {
        id: Math.random().toString(36).substr(2, 9),
        ownerId: user.id,
        name: formData.name,
        category,
        quantity: formData.quantity,
        lowStockLevel: formData.lowStockLevel,
        createdAt: now,
        updatedAt: now
      };
      updatedItems = [newItem, ...items];
      await recordLog('creation', newItem, newItem.quantity, formData.description);
    }

    setItems(updatedItems);
    await storage.setInventory(updatedItems);
    setIsModalOpen(false);
  };

  const handleAdjustStock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adjustingItem) return;

    const delta = adjustData.isAddition ? adjustData.amount : -adjustData.amount;
    const now = new Date().toISOString();
    const newQty = Math.max(0, adjustingItem.quantity + delta);
    const updatedItem = { ...adjustingItem, quantity: newQty, updatedAt: now };

    const updatedItems = items.map(i => i.id === adjustingItem.id ? updatedItem : i);

    setItems(updatedItems);
    await recordLog(delta > 0 ? 'increase' : 'decrease', updatedItem, delta, adjustData.description);
    await storage.setInventory(updatedItems);
    setIsAdjustModalOpen(false);
    setAdjustingItem(null);
  };

  const handleDelete = async (id: string) => {
    const itemToDelete = items.find(i => i.id === id);
    if (itemToDelete) {
      const reason = window.prompt('Reason for deletion (optional):');
      if (reason !== null) {
        const updatedItems = items.filter(i => i.id !== id);
        setItems(updatedItems);
        await storage.setInventory(updatedItems);
        await recordLog('deletion', itemToDelete, -itemToDelete.quantity, reason || 'Item deleted from inventory');
      }
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Equipment Inventory</h1>
          <p className="text-slate-500">Manage fire safety products and audit changes.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-indigo-100 transition-all"
        >
          <ICONS.Add className="w-5 h-5" />
          <span>New Product</span>
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <input 
            type="text" 
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-2xl px-4 py-4 pl-12 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition-all"
          />
          <svg className="w-6 h-6 text-slate-400 absolute left-4 top-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <select 
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition-all font-bold text-slate-600 min-w-[200px]"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map(item => (
          <div key={item.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col">
            <div className="p-6 flex-1">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1 overflow-hidden">
                  <span className="inline-block px-2 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-tighter rounded-md mb-2 truncate max-w-full">
                    {item.category}
                  </span>
                  <h3 className="font-extrabold text-lg text-slate-900 leading-tight truncate">{item.name}</h3>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button onClick={() => handleOpenModal(item)} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl mb-4">
                <div className="text-left">
                   <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-0.5">Current Stock</p>
                   <p className={`text-3xl font-black ${item.quantity <= item.lowStockLevel ? 'text-rose-600' : 'text-slate-900'}`}>
                    {item.quantity}
                   </p>
                </div>
                <div className="text-right">
                   <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-0.5">Alert Level</p>
                   <p className="text-sm font-bold text-slate-600">{item.lowStockLevel}</p>
                </div>
              </div>

              <button 
                onClick={() => handleOpenAdjustModal(item)}
                className="w-full py-3 bg-white border-2 border-slate-100 hover:border-indigo-600 hover:text-indigo-600 text-slate-500 font-bold rounded-2xl transition-all shadow-sm"
              >
                Adjust Quantity
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Adjust Stock Modal */}
      {isAdjustModalOpen && adjustingItem && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-8 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black text-slate-900">Adjust Stock</h2>
                <button onClick={() => setIsAdjustModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <p className="text-slate-400 text-sm font-medium mt-1">Adjusting: {adjustingItem.name}</p>
            </div>
            <form onSubmit={handleAdjustStock} className="p-8 space-y-6">
              <div className="flex p-1 bg-slate-100 rounded-2xl">
                <button 
                  type="button"
                  onClick={() => setAdjustData({...adjustData, isAddition: true})}
                  className={`flex-1 py-3 rounded-xl font-black transition-all ${adjustData.isAddition ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400'}`}
                >
                  ADD
                </button>
                <button 
                  type="button"
                  onClick={() => setAdjustData({...adjustData, isAddition: false})}
                  className={`flex-1 py-3 rounded-xl font-black transition-all ${!adjustData.isAddition ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-400'}`}
                >
                  REMOVE
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Quantity Amount</label>
                  <input 
                    type="number" 
                    required
                    min="1"
                    value={adjustData.amount}
                    onChange={e => setAdjustData({...adjustData, amount: parseInt(e.target.value) || 0})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-black text-2xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Reason / Note</label>
                  <textarea 
                    rows={3}
                    required
                    value={adjustData.description}
                    onChange={e => setAdjustData({...adjustData, description: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
                    placeholder="e.g. Received new shipment, Damaged item, Annual refill"
                  />
                </div>
              </div>
              
              <button 
                type="submit"
                className={`w-full py-5 rounded-[1.5rem] font-black shadow-xl transition-all text-white ${adjustData.isAddition ? 'bg-indigo-600 shadow-indigo-100 hover:bg-indigo-700' : 'bg-rose-600 shadow-rose-100 hover:bg-rose-700'}`}
              >
                CONFIRM {adjustData.isAddition ? 'ADDITION' : 'REMOVAL'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* New/Edit Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-2xl font-black text-slate-900">{editingItem ? 'Edit Product' : 'New Product'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={handleSave} className="p-8 space-y-6 max-h-[75vh] overflow-y-auto no-scrollbar">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Product Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-bold"
                  placeholder="Enter equipment name"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Category</label>
                <select 
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value, newCategory: ''})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-bold"
                >
                  {categories.filter(c => c !== 'All').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                  <option value={NEW_CATEGORY_VALUE}>Create new category</option>
                </select>
              </div>

              {formData.category === NEW_CATEGORY_VALUE && (
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">New Category Name</label>
                  <input
                    type="text"
                    required
                    value={formData.newCategory}
                    onChange={e => setFormData({...formData, newCategory: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-bold"
                    placeholder="Enter a new category"
                  />
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Quantity</label>
                  <input 
                    type="number" 
                    required
                    min="0"
                    disabled={!!editingItem} // Quantity adjustment should use the other modal for audit trail
                    value={formData.quantity}
                    onChange={e => setFormData({...formData, quantity: parseInt(e.target.value) || 0})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-bold disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Alert Level</label>
                  <input 
                    type="number" 
                    required
                    min="0"
                    value={formData.lowStockLevel}
                    onChange={e => setFormData({...formData, lowStockLevel: parseInt(e.target.value) || 0})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-bold"
                  />
                </div>
              </div>

              {!editingItem && (
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Creation Note</label>
                  <textarea 
                    rows={2}
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
                    placeholder="Reason for adding this item..."
                  />
                </div>
              )}
              
              <div className="pt-4 flex gap-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 bg-slate-100 hover:bg-slate-200 text-slate-500 font-black rounded-2xl transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 transition-all"
                >
                  {editingItem ? 'Save' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
