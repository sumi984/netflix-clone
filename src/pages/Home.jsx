import React from 'react';
import Hero from '../components/Hero';
import Row from '../components/Row';
import { requests } from '../api/tmdb';

const Home = () => {
    return (
        <div className="bg-netflix-black min-h-screen">
            <Hero />
            <div className="pb-10 pl-4 md:pl-12 -mt-32 relative z-20 space-y-8">
                <Row title="Trending Now" fetchUrl={requests.fetchTrending} isLargeRow />
                <Row title="Netflix Originals" fetchUrl={requests.fetchNetflixOriginals} />
                <Row title="Top Rated" fetchUrl={requests.fetchTopRated} />
                <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} />
                <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} />
                <Row title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} />
                <Row title="Romance Movies" fetchUrl={requests.fetchRomanceMovies} />
                <Row title="Documentaries" fetchUrl={requests.fetchDocumentaries} />
            </div>
        </div>
    );
};

export default Home;
