// 60df5229ea7938a6f0326a99d48b79b8
import axios from "axios";

const movieInstance = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});
export { movieInstance };

//  https://api.themoviedb.org/3/trending/all/week?api_key=1922a26f712f9ba51cc0fe766b795a8d&language=en-US