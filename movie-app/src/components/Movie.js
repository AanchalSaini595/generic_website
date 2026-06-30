import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Movie({ query }) {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState('');
  const [Loading,setLoading]=useState(true);
  const [index,setIndex]=useState(1);
  async function fetchMovieDetails(imdbID) {
    const url = `https://www.omdbapi.com/?i=${imdbID}&apikey=5de17993`;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const json = await response.json();
      return json;
    } catch (error) {
      console.error(error.message);
      return null;
    }
  }
  const nextPage=()=>{
    setIndex(prevIndex=> prevIndex+1);
  }
  const previousPage=()=>{
    setIndex(prevIndex=> Math.max(prevIndex - 1, 0));
  } 
  async function getData(query) {
    const url = `https://www.omdbapi.com/?s=${query}&apikey=5de17993`;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const json = await response.json();
      if (json.Response === 'False') {
        throw new Error(json.Error);
      }
      const detailedMovies = await Promise.all(
        json.Search.map(async (movie) => {
          const details = await fetchMovieDetails(movie.imdbID);
          return details ? { ...movie, ...details } : movie;
        })
        
      );
      setMovies(detailedMovies);
      setLoading(false);
      console.log('Detailed Movies:', detailedMovies);
    } catch (error) {
      setError(error.message);
      console.error(error.message);
      setLoading(false);
    }
  }

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const years = [2020,2021,2022,2023,2024]; 
        let allMovies = [];
        nextPage();
        previousPage();
        for (let year of years) {
          const response = await axios.get(`https://www.omdbapi.com/?s=movie&y=${year}&page=${index}&type=${'movie'}&apikey=5de17993`);
          if (response.data.Search) {
            allMovies = [...allMovies, ...response.data.Search];
          }
        }   
        setMovies(allMovies.slice(0,12));
        setLoading(false);
      } catch (error) {
        console.error('Error fetching the movie data', error);
        setLoading(false);
      }
    };
    fetchMovies();
  }, [index]);

  useEffect(() => {
    setTimeout(() => {
      if (query) {
        getData(query);
      }
    }, 1000);   
  }, [query]);
  if (Loading) {
    return (
      <div className="container mt-5" style={{position: 'relative',left: '700px',top: '200px'}}>
        <div className="spinner-border text-light" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }
  return (
    <>
    <div className="container mt-3 p-3">
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row">
        {movies.length > 0 ? (
          movies.map((movie) => (
            <div key={movie.imdbID} className="col-md-4 mb-3">
              <div className="card shadow p-3 mb-2  rounded" style={{ width: '100%' }}>
                <img src={movie.Poster} className="card-img-top" alt={movie.Title} />
                <div className="card-body">
                  <h5 className="card-title">{movie.Title ? movie.Title.slice(0, 25) : 'Title not Found'}</h5>
                  <p className="card-text">{movie.Year}</p>
                  <p className="card-text">{movie.Plot}</p>
                  <p className="card-text">{movie.Released}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No movies found. Please try a different query.</p>
        )}
      </div>
      <div className='d-flex justify-content-between'>
      <button className="btn btn-success mb-5 " onClick={previousPage} type="button">Previous&larr;</button>
      <button className="btn btn-success mb-5" onClick={nextPage} type="button">Next&rarr;</button>
      </div>
    </div>
    </>
  );
}
