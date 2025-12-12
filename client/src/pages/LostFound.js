import React, { useEffect, useState } from 'react';
import axios from 'axios';

const defaultImage = 'https://via.placeholder.com/150?text=No+Image';

const API = 'http://localhost:5000/api/lostfound';

const LostFound = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    placeFound: '',
    finderName: '',
    finderContact: '',
    imageFile: null
  });
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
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
      setForm(prev => ({ ...prev, imageFile: file }));
      setPreviewUrl(file ? URL.createObjectURL(file) : null);
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([key, val]) => {
      if (val !== null) {
        formData.append(key, val);
      }
    });
    await axios.post(API, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    setForm({ title: '', description: '', placeFound: '', finderName: '', finderContact: '', imageFile: null });
    setPreviewUrl(null);
    fetchItems();
  };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '2rem 1rem' }}>
      <h1>Lost & Found</h1>

      <form onSubmit={handleSubmit} encType="multipart/form-data" style={{ marginBottom: '2rem', background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required />
        <input name="description" value={form.description} onChange={handleChange} placeholder="Description" />
        <input name="placeFound" value={form.placeFound} onChange={handleChange} placeholder="Place where found" required />
        <input name="finderName" value={form.finderName} onChange={handleChange} placeholder="Your name" required />
        <input name="finderContact" value={form.finderContact} onChange={handleChange} placeholder="Your contact info" required />
        <input name="imageFile" type="file" accept="image/*" onChange={handleChange} />
        {previewUrl && <img src={previewUrl} alt="Preview" style={{ width: 120, marginTop: 10, borderRadius: 8 }} />}
        <button type="submit" style={{ marginTop: 15 }}>Add Item</button>
      </form>

      <h2>Items Reported</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {items.length === 0 && <p style={{ fontStyle: 'italic', color: '#666' }}>No items found</p>}
        {items.map(item => (
          <div key={item._id} style={{ display: 'flex', gap: 20, background: '#fff', padding: 20, borderRadius: 8, boxShadow: '0 2px 15px rgba(0,0,0,0.07)' }}>
            <img src={item.imageSrc || defaultImage} alt={item.title} style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 8 }} />
            <div>
              <h3>{item.title}</h3>
              <p><b>Description:</b> {item.description || '-'}</p>
              <p><b>Place Found:</b> {item.placeFound}</p>
              <p><b>Found By:</b> {item.finderName} ({item.finderContact})</p>
              <p><small>Reported On: {new Date(item.createdAt).toLocaleDateString()}</small></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LostFound;
