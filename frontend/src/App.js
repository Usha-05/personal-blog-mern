import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import AddPost from './components/AddPost';
import EditPost from './components/EditPost';

function App() {
  return (
    <Router>
      <div className="container">
        <h1>Personal Blog</h1>
        <nav>
          <Link to="/">Home</Link> | <Link to="/add">Add Post</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddPost />} />
          <Route path="/edit/:id" element={<EditPost />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
