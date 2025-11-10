import React from 'react';
import Button from './Button';

export default function Card({ post, onDelete }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '10px',
      padding: '15px',
      margin: '10px',
      boxShadow: '2px 2px 10px #eee'
    }}>
      <h3>{post.title}</h3>
      <p>{post.content}</p>
      <Button text="Delete" color="#dc3545" onClick={() => onDelete(post.id)} />
    </div>
  );
}
