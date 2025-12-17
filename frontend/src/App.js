import React, { useState, useEffect } from 'react';
import { Trash2, Edit2, Plus, CheckCircle, X } from 'lucide-react';
import './App.css';

export default function ItemsApp() {
  const [items, setItems] = useState([]);
  const [newItemName, setNewItemName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const API_URL = '/items';

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setItems(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load items');
      setLoading(false);
    }
  };

  const addItem = async () => {
    if (!newItemName.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newItemName })
      });
      const newItem = await response.json();
      setItems([...items, newItem]);
      setNewItemName('');
    } catch (err) {
      setError('Failed to add item');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addItem();
    }
  };

  const updateItem = async (id) => {
    if (!editingName.trim()) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: editingName })
      });
      const updatedItem = await response.json();
      setItems(items.map(item => item._id === id ? updatedItem : item));
      setEditingId(null);
      setEditingName('');
    } catch (err) {
      setError('Failed to update item');
    }
  };

  const deleteItem = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setItems(items.filter(item => item._id !== id));
    } catch (err) {
      setError('Failed to delete item');
    }
  };

  return (
    <div className="app">
      {/* Hero Section */}
      <div className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Item Manager</h1>
          <p className="hero-subtitle">
            Organize your life with our modern, intuitive item management system
          </p>
          <button 
            onClick={() => document.getElementById('add-form').scrollIntoView({ behavior: 'smooth' })}
            className="hero-button"
          >
            Get Started
          </button>
        </div>
        <div className="hero-fade"></div>
      </div>

      {/* Main Content */}
      <div className="container">
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* Add Item Form */}
        <div id="add-form" className="add-section">
          <h2 className="section-title">
            <Plus className="icon-large" />
            Add New Item
          </h2>
          <div className="input-group">
            <input
              type="text"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter item name..."
              className="input-field"
            />
            <button onClick={addItem} className="btn-primary">
              <Plus className="icon-small" />
              Add
            </button>
          </div>
        </div>

        {/* Items Grid */}
        <div className="items-section">
          <h2 className="section-title-dark">Your Items</h2>
          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
            </div>
          ) : items.length === 0 ? (
            <div className="empty-state">
              <p>No items yet. Add your first item above!</p>
            </div>
          ) : (
            <div className="items-grid">
              {items.map((item, index) => (
                <div key={item._id} className="item-card" style={{ animationDelay: `${index * 0.1}s` }}>
                  {editingId === item._id ? (
                    <div className="edit-mode">
                      <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && updateItem(item._id)}
                        className="edit-input"
                        autoFocus
                      />
                      <div className="button-group">
                        <button onClick={() => updateItem(item._id)} className="btn-save">
                          <CheckCircle className="icon-small" />
                          Save
                        </button>
                        <button
                          onClick={() => {
                            setEditingId(null);
                            setEditingName('');
                          }}
                          className="btn-cancel"
                        >
                          <X className="icon-small" />
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h3 className="item-name">{item.name}</h3>
                      <div className="button-group">
                        <button
                          onClick={() => {
                            setEditingId(item._id);
                            setEditingName(item.name);
                          }}
                          className="btn-edit"
                        >
                          <Edit2 className="icon-small" />
                          Edit
                        </button>
                        <button onClick={() => deleteItem(item._id)} className="btn-delete">
                          <Trash2 className="icon-small" />
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>Built by Safwen Belknani</p>
        </div>
      </footer>
    </div>
  );
}