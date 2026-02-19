import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
if (!API_KEY) {
    console.error("TMDB API Key is missing! Check .env file.");
} else {
    console.log("TMDB API Key loaded:", API_KEY.substring(0, 5) + "...");
}
const BASE_URL = 'https://api.themoviedb.org/3';

const requests = {
    fetchTrending: `/trending/all/week?api_key=${API_KEY}&language=en-US`,
    fetchNetflixOriginals: `/discover/tv?api_key=${API_KEY}&with_networks=213`,
    fetchTopRated: `/movie/top_rated?api_key=${API_KEY}&language=en-US`,
    fetchActionMovies: `/discover/movie?api_key=${API_KEY}&with_genres=28`,
    fetchComedyMovies: `/discover/movie?api_key=${API_KEY}&with_genres=35`,
    fetchHorrorMovies: `/discover/movie?api_key=${API_KEY}&with_genres=27`,
    fetchRomanceMovies: `/discover/movie?api_key=${API_KEY}&with_genres=10749`,
    fetchDocumentaries: `/discover/movie?api_key=${API_KEY}&with_genres=99`,
};

const instance = axios.create({
    baseURL: BASE_URL,
});

export { requests };
export default instance;
