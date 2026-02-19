import React, { useState, useEffect } from 'react';
import axios from '../api/tmdb';
import { requests } from '../api/tmdb';
import { Play, Info } from 'lucide-react';

const Hero = () => {
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        async function fetchData() {
            try {
                const request = await axios.get(requests.fetchNetflixOriginals);
                setMovie(
                    request.data.results[
                    Math.floor(Math.random() * request.data.results.length - 1)
                    ]
                );
                return request;
            } catch (error) {
                console.error("Error fetching Hero movie:", error);
            }
        }
        fetchData();
    }, []);

    const truncate = (str, n) => {
        return str?.length > n ? str.substr(0, n - 1) + "..." : str;
    };

    if (!movie) return <div className="h-[550px] bg-netflix-black animate-pulse"></div>;

    return (
        <header
            className="relative h-[550px] text-white object-contain"
            style={{
                backgroundSize: "cover",
                backgroundImage: `url(
          "https://image.tmdb.org/t/p/original/${movie?.backdrop_path}"
        )`,
                backgroundPosition: "center center",
            }}
        >
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/30 via-transparent to-netflix-black" />

            <div className="relative pt-[140px] px-8 md:px-12 h-full flex flex-col justify-center pb-24">
                <h1 className="text-3xl md:text-5xl font-bold pb-4 max-w-2xl">
                    {movie?.title || movie?.name || movie?.original_name}
                </h1>

                <div className="flex space-x-3 pb-6">
                    <button className="flex items-center bg-white text-black px-6 py-2 rounded font-bold hover:bg-opacity-80 transition">
                        <Play className="w-5 h-5 mr-2 fill-black" /> Play
                    </button>
                    <button className="flex items-center bg-gray-500/70 text-white px-6 py-2 rounded font-bold hover:bg-gray-500/50 transition">
                        <Info className="w-5 h-5 mr-2" /> More Info
                    </button>
                </div>

                <h1 className="w-full md:max-w-xl text-sm md:text-lg font-medium shadow-md drop-shadow-md">
                    {truncate(movie?.overview, 150)}
                </h1>
            </div>

            <div className="absolute bottom-0 w-full h-[7.4rem] bg-gradient-to-t from-netflix-black to-transparent" />
        </header>
    );
};

export default Hero;
