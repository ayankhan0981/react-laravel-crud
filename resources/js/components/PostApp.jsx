import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
import Button from './Button';
import Card from './Card';

export default function PostApp() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ title: '', content: '' });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const res = await axios.get('/api/posts');
    setPosts(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('/api/posts', form);
    setForm({ title: '', content: '' });
    fetchPosts();
  };

  const handleDelete = async (id) => {
    await axios.delete(`/api/posts/${id}`);
    fetchPosts();
  };

  return (
    <div>
      <Navbar />

      <div style={{ width: '500px', margin: '30px auto', textAlign: 'center' }}>
        <h2>Add a Post</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            style={{ padding: '10px', width: '100%', marginBottom: '10px' }}
          />
          <textarea
            placeholder="Content"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            style={{ padding: '10px', width: '100%', marginBottom: '10px' }}
          />
          <Button text="Add Post" />
        </form>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '15px',
        padding: '20px'
      }}>
        {posts.map((p) => (
          <Card key={p.id} post={p} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}
