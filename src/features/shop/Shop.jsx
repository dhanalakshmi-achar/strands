import React, { useState, useEffect } from 'react';
import { supabase } from '../../store/supabaseClient'; // Adjusted path to your supabaseClient
import './Shop.css';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  // Tracking localized cart items state count safely
  const [cartCount, setCartCount] = useState(0);

  // Form State for creating/editing a product
  const [formData, setFormData] = useState({ id: null, title: '', description: '', price: '', image_url: '' });
  const [isEditing, setIsEditing] = useState(false);

  // READ: Fetch product lists from Supabase table on mount & sync cart badges
  useEffect(() => {
    fetchProducts();
    updateCartBadgeCount();
    
    // Listen for storage events if updated from other routes like HairScan
    window.addEventListener('strands_cart_updated', updateCartBadgeCount);
    return () => window.removeEventListener('strands_cart_updated', updateCartBadgeCount);
  }, []);

  const updateCartBadgeCount = () => {
    const currentCart = JSON.parse(localStorage.getItem('strands_cart') || '[]');
    const totalQuantity = currentCart.reduce((acc, item) => acc + (item.quantity || 0), 0);
    setCartCount(totalQuantity);
  };

  const fetchProducts = async () => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Fetch Error:', error);
      setErrorMessage(`Failed to load inventory: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // ADD TO CART ENGINE (Utilizes unified localStorage routing to match Scan parameters)
  const handleAddToCart = (product) => {
    const currentCart = JSON.parse(localStorage.getItem('strands_cart') || '[]');
    const existingIndex = currentCart.findIndex(item => item.id === product.id);

    if (existingIndex > -1) {
      currentCart[existingIndex].quantity += 1;
    } else {
      currentCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('strands_cart', JSON.stringify(currentCart));
    
    // Announce state shifts globally to sync tabs/panels
    window.dispatchEvent(new Event('strands_cart_updated'));
    updateCartBadgeCount();
  };

  // CREATE or UPDATE handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.price) return;

    setIsLoading(true);
    setErrorMessage('');
    try {
      if (isEditing) {
        // UPDATE: Modify existing item record matching target ID
        const { error } = await supabase
          .from('products')
          .update({
            title: formData.title,
            description: formData.description,
            price: parseFloat(formData.price),
            image_url: formData.image_url || 'https://placeholder.com'
          })
          .eq('id', formData.id);

        if (error) throw error;
      } else {
        // CREATE: Insert a new product row into table inventory
        const { error } = await supabase
          .from('products')
          .insert([{
            title: formData.title,
            description: formData.description,
            price: parseFloat(formData.price),
            image_url: formData.image_url || 'https://placeholder.com'
          }]);

        if (error) throw error;
      }

      // Reset form variables and reload list state matrix
      resetForm();
      fetchProducts();
    } catch (error) {
      setErrorMessage(`Operation failed: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // DELETE operation
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product item from database?')) return;
    setIsLoading(true);
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

      if (error) throw error;
      fetchProducts();
    } catch (error) {
      setErrorMessage(`Deletion failed: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditClick = (product) => {
    setFormData(product);
    setIsEditing(true);
  };

  const resetForm = () => {
    setFormData({ id: null, title: '', description: '', price: '', image_url: '' });
    setIsEditing(false);
  };

  return (
    <div className="shop-feature-container">
      <div className="shop-header-row">
        <h2 className="shop-title">Cosmetics & Skincare Inventory</h2>
        <div className="shop-cart-indicator-badge">
          🛒 Active Cart: <strong>{cartCount} Items</strong>
        </div>
        {errorMessage && <div className="shop-error-alert">{errorMessage}</div>}
      </div>

      <div className="shop-workspace-grid">
        {/* LEFT COLUMN: Clean Admin CRUD Input Management Form Panel */}
        <div className="product-form-card">
          <h3>{isEditing ? '✏️ Edit Formulation' : '➕ Add New Formulation'}</h3>
          <form onSubmit={handleSubmit} className="crud-form">
            <input 
              type="text" 
              placeholder="Product Name (e.g., Hydrating Serum)" 
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
            <input 
              type="number" 
              step="0.01"
              placeholder="Price ($)" 
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
            />
            <input 
              type="text" 
              placeholder="Image URL Link" 
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
            />
            <textarea 
              placeholder="Formulation specifications and ingredients info..." 
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="3"
            />
            
            <div className="form-action-buttons">
              <button type="submit" className="save-btn" disabled={isLoading}>
                {isEditing ? 'Update Entry' : 'Publish Item'}
              </button>
              {isEditing && (
                <button type="button" className="cancel-btn" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* RIGHT COLUMN: Responsive Flexbox grid listing matching your log description */}
        <div className="product-listing-panel">
          {isLoading && products.length === 0 ? (
            <div className="shop-loading-text">Synchronizing with Supabase warehouse...</div>
          ) : (
            <div className="responsive-flex-grid">
              {products.map((product) => (
                <div key={product.id} className="product-display-card">
                  <div className="product-image-frame">
                    <img src={product.image_url} alt={product.title} onError={(e) => e.target.src = 'https://placeholder.com'} />
                  </div>
                  <div className="product-card-details">
                    <h4 className="item-title">{product.title}</h4>
                    <span className="item-price">${parseFloat(product.price).toFixed(2)}</span>
                    <p className="item-desc">{product.description}</p>
                    
                    <button 
                      onClick={() => handleAddToCart(product)} 
                      className="add-to-cart-btn"
                    >
                      🛒 Add to Cart
                    </button>
                    
                    <div className="item-management-row">
                      <button onClick={() => handleEditClick(product)} className="edit-action-btn">Edit</button>
                      <button onClick={() => handleDelete(product.id)} className="delete-action-btn">Remove</button>
                    </div>
                  </div>
                </div>
              ))}
              {products.length === 0 && <div className="empty-shop-hint">No formulations present inside database.</div>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
