import axios from 'axios';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

const instance = axios.create({
  baseURL: BASE_URL,
});

export const requests = {
  fetchTrending: `?apikey=${API_KEY}&s=marvel&type=movie`,
  fetchNetflixOriginals: `?apikey=${API_KEY}&s=star+wars&type=movie`,
  fetchTopRated: `?apikey=${API_KEY}&s=harry+potter&type=movie`,
  fetchActionMovies: `?apikey=${API_KEY}&s=action&type=movie`,
  fetchComedyMovies: `?apikey=${API_KEY}&s=comedy&type=movie`,
  fetchHorrorMovies: `?apikey=${API_KEY}&s=horror&type=movie`,
  fetchRomanceMovies: `?apikey=${API_KEY}&s=romance&type=movie`,
  fetchDocumentaries: `?apikey=${API_KEY}&s=documentary&type=movie`,
};

export default instance;
