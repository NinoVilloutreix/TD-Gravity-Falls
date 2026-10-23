import useFetch from "./hooks/useFetch";
import Header from "./components/Header"
import { motion } from "motion/react";

import Logo from "./assets/GravityFalls.jpg"


function App() {
  const { data, error, isLoading } = useFetch("https://api.tvmaze.com/shows/396?embed[]=cast&embed[]=episodes");

  if (isLoading) return <p>isloading</p>
  if (error) return <p>error</p>

  console.log(data);

  const cast = data._embedded.cast;
  const episodes = data._embedded.episodes;

  console.log("a", characters);
  

  return (
    <div className="flex flex-col bg-cream text-primary">
      <header className="flex bg-dark justify-center p-5">
        <h1 className="text-white font-bold text-3xl">{data.name}</h1>
      </header>
      <div className="flex justify-center flex-col gap-10 items-center font-roboto text-white bg-dark">
        <img src={Logo} alt="Logo"></img>
        <ul className="flex justify-center flex-wrap gap-5">
          <Card/>
        </ul>
      </div>
      <ul>
      </ul>

    </div>
  );
}

export default App;