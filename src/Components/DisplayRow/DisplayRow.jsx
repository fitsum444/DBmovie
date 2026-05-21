import styles from "./DisplayRow.module.css";
import SlideShow from "../SlideShow/SlideShow";
import { movies } from "../../Data/Data";
import { movieInstance } from "../../Utility/MovieInstance";
import requests from "../../Utility/requestUrls";
import { useEffect, useState } from "react";
function DisplayRow() {
  const [movies, setmovies] = useState({
    trending: [],
    netflixOriginals: [],
    topRatedMovies: [],
    actionMovies: [],
    comedyMovies: [],
    horrorMovies: [],
    romanceMovies: [],
    documentaries: [],
  });
  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const [
        trendingRes,
        netflixRes,
        topRatedRes,
        actionRes,
        comedyRes,
        horrorRes,
        romanceRes,
        docRes,
      ] = await Promise.all([
        movieInstance.get(requests.fetchTrending),
        movieInstance.get(requests.fetchNetflixOriginals),
        movieInstance.get(requests.fetchTopRatedMovies),
        movieInstance.get(requests.fetchActionMovies),
        movieInstance.get(requests.fetchComedyMovies),
        movieInstance.get(requests.fetchHorrorMovies),
        movieInstance.get(requests.fetchRomanceMovies),
        movieInstance.get(requests.fetchDocumentaries),
      ]);
      setmovies({
        trending: trendingRes.data.results,
        netflixOriginals: netflixRes.data.results,
        topRatedMovies: topRatedRes.data.results,
        actionMovies: actionRes.data.results,
        comedyMovies: comedyRes.data.results,
        horrorMovies: horrorRes.data.results,
        romanceMovies: romanceRes.data.results,
        documentaries: docRes.data.results,
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className={styles.mainWrapper}>
      <SlideShow title="Trending movies" movies={movies.trending} />
      <SlideShow title="Netflix original" movies={movies.netflixOriginals} />
      <SlideShow title="Action" movies={movies.actionMovies} />
      <SlideShow title="Comedy" movies={movies.comedyMovies} />
      <SlideShow title="Horror" movies={movies.horrorMovies} />
      <SlideShow title="Romance" movies={movies.romanceMovies} />
      <SlideShow title="Documentaries" movies={movies.documentaries} />
    </div>
  );
}

export default DisplayRow;
