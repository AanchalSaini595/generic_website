import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Flagquiz from './components/Flagquiz';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Todo from './components/Todo';
import Movie from './components/Movie';

export default function App() {
  const [query, setQuery] = useState('');
  
  const handleSearch = (searchQuery) => {
    setQuery(searchQuery);
  };

  return (
    <>
      <Navbar onSearch={handleSearch} />
      <Routes>
        <Route path="/" element={<Todo />} />
        <Route path="/flagQuiz" element={<Flagquiz />} />
        <Route path="/movies" element={<Movie query={query} />} />
      </Routes>
    </>
  );
}

