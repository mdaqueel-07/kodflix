import React, { useState, useEffect } from 'react';
import axios from '../api';
import './Banner.css';
import { Play, Info } from 'lucide-react';

function Banner({ fetchUrl }) {
    const [movie, setMovie] = useState([]);

    useEffect(() => {
        async function fetchData() {
            const request = await axios.get(fetchUrl);
            const results = request.data.Search;
            if (results && results.length > 0) {
                setMovie(results[Math.floor(Math.random() * results.length - 1)] || results[0]);
            }
            return request;
        }
        fetchData();
    }, [fetchUrl]);

    function truncate(string, n) {
        return string?.length > n ? string.substr(0, n - 1) + '...' : string;
    }

    return (
        <header
            className="banner"
            style={{
                backgroundSize: 'cover',
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(17,17,17,1)), url("${movie?.Poster}")`,
                backgroundPosition: 'center center',
            }}
        >
            <div className="banner__contents">
                <h1 className="banner__title">
                    {movie?.Title || movie?.name || movie?.original_name}
                </h1>
                <div className="banner__buttons">
                    <button className="banner__button primary">
                        <Play className="icon" fill="currentColor" /> Play
                    </button>
                    <button className="banner__button secondary">
                        <Info className="icon" /> More Info
                    </button>
                </div>
                <h1 className="banner__description">
                    {truncate(`Experience the thrill of ${movie?.Title}. Released in ${movie?.Year}, this cinematic journey is a must-watch for all movie lovers. Discover the secrets and drama in this spectacular production.`, 150)}
                </h1>
            </div>
            <div className="banner--fadeBottom" />
        </header>
    );
}

export default Banner;
