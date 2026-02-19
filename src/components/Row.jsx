import React, { useState, useEffect, useRef } from 'react';
import axios from '../api/tmdb';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const base_url = "https://image.tmdb.org/t/p/original/";

const Row = ({ title, fetchUrl, isLargeRow }) => {
    const [movies, setMovies] = useState([]);
    const rowRef = useRef(null);

    useEffect(() => {
        async function fetchData() {
            try {
                const request = await axios.get(fetchUrl);
                setMovies(request.data.results);
                return request;
            } catch (error) {
                console.error("Error fetching data for Row:", title, error);
            }
        }
        fetchData();
    }, [fetchUrl]);

    const slide = (offset) => {
        if (rowRef.current) {
            rowRef.current.scrollLeft += offset;
        }
    };

    return (
        <div className="ml-5 my-4">
            <h2 className="text-xl font-semibold mb-2 text-white/90 hover:text-white transition duration-200 cursor-pointer">{title}</h2>

            <div className="relative group">
                <div
                    className="absolute left-0 top-0 bottom-0 z-40 bg-black/50 hover:bg-black/70 w-10 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition duration-200 h-full"
                    onClick={() => slide(-500)}
                >
                    <ChevronLeft className="w-8 h-8 text-white" />
                </div>

                <div
                    ref={rowRef}
                    className="flex overflow-x-scroll scrollbar-hide space-x-2 p-2 scroll-smooth"
                    style={{ scrollBehavior: 'smooth' }} // Inline style fallback
                >
                    {movies.map((movie) => (
                        ((isLargeRow && movie.poster_path) || (!isLargeRow && movie.backdrop_path)) && (
                            <img
                                key={movie.id}
                                className={`object-cover transition-transform duration-450 hover:scale-105 cursor-pointer rounded-sm ${isLargeRow ? "h-[250px] min-w-[170px]" : "h-[100px] min-w-[170px]"}`}
                                src={`${base_url}${isLargeRow ? movie.poster_path : movie.backdrop_path}`}
                                alt={movie.name}
                            />
                        )
                    ))}
                </div>

                <div
                    className="absolute right-0 top-0 bottom-0 z-40 bg-black/50 hover:bg-black/70 w-10 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition duration-200 h-full"
                    onClick={() => slide(500)}
                >
                    <ChevronRight className="w-8 h-8 text-white" />
                </div>
            </div>
        </div>
    );
};

export default Row;
