import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleChange = (event) => {
    setQuery(event.target.value);
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    if (query.trim()) {
      console.log('Form submitted:', { query });
      onSearch(query);
    } else {
      console.log('Search query is empty');
    }
  };

  return (
    <nav className="navbar navbar-expand-lg shadow p-3 mb-2  rounded" style={{backgroundColor:'#5F5B6C'}}>
      <div className="container-fluid">
        <Link className="navbar-brand text-danger" to="/"><strong>Learning</strong></Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active text-white" aria-current="page" to="/flagQuiz">Flag Quiz</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/movies">Movies Info</Link>
            </li>
          </ul>
          <form className="d-flex" role="search" onSubmit={handleSubmit}>
            <input
              className="form-control me-2"
              type="search"
              value={query}
              placeholder="Search"
              onChange={handleChange}
              aria-label="Search"
            />
            <button className="btn btn-outline-dark" type="submit">Search</button>
          </form>
        </div>
      </div>
    </nav>
  );
}
