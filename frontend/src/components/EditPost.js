import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchPosts, updatePost } from '../services/api';

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    const loadPost = async () => {
      const { data } = await fetchPosts();
      const post = data.find((p) => p._id === id);
      if (post) {
        setTitle(post.title);
        setContent(post.content);
      }
    };
    loadPost();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updatePost(id, { title, content });
    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit Post</h2>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content" required />
      <button type="submit">Update</button>
    </form>
  );
}

export default EditPost;
