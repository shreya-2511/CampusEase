import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../assets/servicesStyle/Sell.css';

const defaultImage = 'https://via.placeholder.com/150?text=No+Image';
const API = 'http://localhost:5000/api/sell';

const Sell = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    title: '', description: '', imageFile: null, type: 'sell', price: '', sellerEmail: '', rentUnit: 'per month'
  });
  const [userInfo, setUserInfo] = useState({ name: '', email: '' });
  const [previewUrl, setPreviewUrl] = useState(null);
  const [buyerEmail, setBuyerEmail] = useState('');

  // Set seller and buyer emails from localStorage
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user?.email) {
      setForm(f => ({ ...f, sellerEmail: user.email }));
      setBuyerEmail(user.email);
      setUserInfo({ name: user.name || '', email: user.email });
    }
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const res = await axios.get(API);
    setItems(res.data);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'imageFile') {
      const file = files[0];
      setForm(prev => {
        const user = JSON.parse(localStorage.getItem('user'));
        return { ...prev, imageFile: file, sellerEmail: user?.email || '' };
      });
      if (file) {
        setPreviewUrl(URL.createObjectURL(file));
      } else {
        setPreviewUrl(null);
      }
    } else {
      setForm(prev => {
        const user = JSON.parse(localStorage.getItem('user'));
        return { ...prev, [name]: value, sellerEmail: user?.email || '' };
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('description', form.description);
    formData.append('type', form.type);
    formData.append('price', form.price);
    formData.append('sellerEmail', form.sellerEmail);
    formData.append('sellerName', userInfo.name);
    if (form.type === 'rent') {
      formData.append('rentUnit', form.rentUnit);
    }
    if (form.imageFile) {
      formData.append('image', form.imageFile);
    }
    await axios.post(API, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    setForm({ title: '', description: '', imageFile: null, type: 'sell', price: '', sellerEmail: '', rentUnit: 'per month' });
    setPreviewUrl(null);
    fetchItems();
  };

  const updateStatus = async (id, action, sellerEmail, itemTitle) => {
    try {
      // Toggle between sold/rented and available
      const item = items.find(i => i._id === id);
      const newStatus =
        item.status === 'sold' && action === 'sell' ? 'available' :
        item.status === 'rented' && action === 'rent' ? 'available' :
        action === 'sell' ? 'sold' : 'rented';

      await axios.patch(`${API}/${id}/status`, {
        action: newStatus,
        buyerEmail: buyerEmail,
        buyerName: userInfo.name
      });

      // Prepare a prefilled email redirect
      const subject = encodeURIComponent(`Interested in your item: ${itemTitle}`);
      const body = encodeURIComponent(
        `Hi,\n\nI'm interested in your item "${itemTitle}". Could we discuss this further?\n\nBest regards,\n${buyerEmail}`
      );

      // Open the default mail app with prefilled email
      window.location.href = `mailto:${sellerEmail}?subject=${subject}&body=${body}`;

      fetchItems();
    } catch (err) {
      console.error(err);
    }
    };
    
    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API}/${id}`, { data: { sellerEmail: buyerEmail } });
            fetchItems(); // Refresh list after deletion
        } catch (error) {
            console.error('Delete failed:', error);
            alert(error.response?.data.message || 'Failed to delete');
        }
    };


 return (
    <div>
      <div className="sell-page">
        <h1>📝 Sell or Rent an Item</h1>

        <form className="sell-form" onSubmit={handleSubmit} encType="multipart/form-data">
            <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required />
            <input name="description" value={form.description} onChange={handleChange} placeholder="Description" />
            <input name="imageFile" type="file" accept="image/*" onChange={handleChange} />

            {/* Image preview */}
            <div style={{ marginBottom: '1rem' }}>
            <img
                src={previewUrl || defaultImage}
                alt="Preview"
                className="sell-img-preview"
                style={{ maxWidth: '120px', borderRadius: '8px', border: '1px solid #eee', marginTop: '0.5rem' }}
            />
            </div>

            <select name="type" value={form.type} onChange={handleChange}>
            <option value="sell">Sell</option>
            <option value="rent">Rent</option>
            <option value="buy">Sell or Rent</option>
            </select>

            {/* Rent unit dropdown if type is rent */}
            {form.type === 'rent' && (
            <select name="rentUnit" value={form.rentUnit} onChange={handleChange} style={{ marginBottom: '1rem' }}>
                <option value="per day">Rs/day</option>
                <option value="per week">Rs/week</option>
                <option value="per month">Rs/month</option>
            </select>
            )}

            <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="Price" required />
            <button type="submit">Add Item</button>
        </form>

        <h2>Items for Sell/Rent</h2>
        <div className="sell-item-list">
            {items.map(item => {
                const isOwner = item.sellerEmail === buyerEmail;
                return (
                    <div key={item._id} className="sell-item-card">
                        <img src={item.imageUrl || defaultImage} alt={item.title} className="sell-item-img" />
                        <div className="sell-item-info">
                            <h3>{item.title}</h3>
                            <div>{item.description}</div>
                            <span className={`sell-pill sell-pill-${item.type}`}>{item.type.toUpperCase()}</span>
                            <span className="sell-price">
                                ₹ {item.price} {item.type === 'rent' ? (item.rentUnit || 'per month') : ''}
                            </span>

                            <div style={{ marginTop: 8 }}>
                                {(item.type === 'sell' || item.type === 'buy') && (
                                    <button
                                        onClick={() => updateStatus(item._id, 'sell', item.sellerEmail, item.title)}
                                        className={item.status === 'sold' ? 'disabled' : ''}
                                    >
                                        {item.status === 'sold' ? 'SOLD' : 'Sell'}
                                    </button>
                                )}
                                {(item.type === 'rent' || item.type === 'buy') && (
                                    <button
                                        onClick={() => updateStatus(item._id, 'rent', item.sellerEmail, item.title)}
                                        className={item.status === 'rented' ? 'disabled' : ''}
                                    >
                                        {item.status === 'rented' ? 'RENTED' : 'Rent'}
                                    </button>
                                )}
                            </div>

                            <div style={{ fontSize: 12, color: '#888' }}>
                                Seller: {item.sellerName ? `${item.sellerName} (${item.sellerEmail})` : item.sellerEmail}
                                {((item.status === 'sold' || item.status === 'rented') && item.buyerEmail) && (
                                    <div>
                                        Buyer: {item.buyerName ? `${item.buyerName} (${item.buyerEmail})` : item.buyerEmail}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
      </div>      
    </div>
  );
};

export default Sell;
