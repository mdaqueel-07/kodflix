import React, { useState, useEffect } from 'react';
import axios from '../api';
import './Row.css';

function Row({ title, fetchUrl, isLargeRow = false }) {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        async function fetchData() {
            const request = await axios.get(fetchUrl);
            setMovies(request.data.Search || []);
            return request;
        }
        fetchData();
    }, [fetchUrl]);

    return (
        <div className="row">
            <h2>{title}</h2>
            <div className="row__posters">
                {movies.map(
                    (movie) =>
                        movie.Poster !== "N/A" && (
                            <div key={movie.imdbID} className="row__posterWrapper">
                                <img
                                    className={`row__poster ${isLargeRow && 'row__posterLarge'}`}
                                    src={movie.Poster}
                                    alt={movie.Title}
                                />
                                <div className="row__posterInfo">
                                    <p className="row__posterTitle">{movie.Title}</p>
                                    <p className="row__posterYear">{movie.Year}</p>
                                </div>
                            </div>
                        )
                )}
            </div>
        </div>
    );
}

export default Row;
