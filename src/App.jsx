import { useState } from "react";
import useFetch from "./hooks/useFetch";
import Header from "./components/Header"
import CharacterCard from "./components/CharacterCard"
import EpisodeCard from "./components/EpisodeCard"
import Logo from "./assets/GravityFalls.jpg"



function App() {
  const [season, SetSeason] = useState("1");
  const handleChange = (e) => {
    SetSeason(e.target.value);
  }
  const { data, error, isLoading } = useFetch("https://api.tvmaze.com/shows/396?embed[]=cast&embed[]=episodes");


  if (isLoading) return <p>isloading</p>
  if (error) return <p>error</p>

  // console.log(data);
  const episodes = data._embedded.episodes;
  const seasonNumber = parseInt(season, 10)
  const episodesFiltered = episodes.filter(item => item.season == seasonNumber)


  const casting = data._embedded.cast;
  const characters = casting.map(item => item.character);




  console.log("a", season);


  return (
    <>
      <div className="flex flex-col gap-20 bg-cream text-primary font-rubik">
        <div className="flex flex-col">
          <header className="flex bg-dark justify-center p-5">
            <h1 className="text-white font-bold text-3xl">{data.name}</h1>
          </header>
          <div className="bg-amber-700 h-150"></div>
        </div>

        <div className="flex px-20 flex-col md:px-50 md:flex-row justify-between">

          <div className="flex flex-col gap-10">
            <h2 className="text-5xl font-rubikMonoOne">Discover a strange world</h2>
            <p className="text-sm">Twin brother and sister Dipper and Mabel Pines are in for an unexpected adventure when they spend the summer with their great Uncle in the mysterious town of Gravity Falls, Oregon.</p>
          </div>
          <div className="flex">
            <img src={data.image.original} className="object-cover w-100"></img>
          </div>



        </div>
        <div className="flex flex-col text-center items-center gap-20">
          <h2 className="text-5xl font-rubikMonoOne">Weird yet touching characters</h2>
          <div className="flex flex-wrap justify-center gap-10">
            {characters.map((character, i) => (
              <li key={i}>
                <CharacterCard id={i} character={character} />
              </li>
            ))}
          </div>

        </div>

        <div className="flex flex-col gap-20 items-center px-20 md:px-30">
          <div className="flex gap-10 flex-col">
            <h2 className="text-5xl font-rubikMonoOne">Watch two colorful seasons</h2>
            <select value={season} onChange={handleChange} className="text-lg px-5 py-2 bg-dark text-cream text-center">
              <option value="1">Season 1</option>
              <option value="2">Season 2</option>

            </select>

          </div>


          <div className="flex flex-wrap justify-center">

            {episodesFiltered.map((episode, i) => (
              <li key={i}>
                <EpisodeCard id={i} episode={episode} />
              </li>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;