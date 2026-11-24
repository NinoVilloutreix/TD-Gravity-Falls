import useFetch from "./hooks/useFetch";
import Header from "./components/Header"
import CharacterCard from "./components/CharacterCard"
import EpisodeCard from "./components/EpisodeCard"
import Logo from "./assets/GravityFalls.jpg"



function App() {
  const { data, error, isLoading } = useFetch("https://api.tvmaze.com/shows/396?embed[]=cast&embed[]=episodes");

  if (isLoading) return <p>isloading</p>
  if (error) return <p>error</p>

  // console.log(data);
  const episodes = data._embedded.episodes;


  const casting = data._embedded.cast;



  const characters = casting.map(item => item.character);



  console.log("a", episodes);


  return (
    <>
      <div className="flex flex-col bg-cream text-primary font-rubik">
        <header className="flex bg-dark justify-center p-5">
          <h1 className="text-white font-bold text-3xl">{data.name}</h1>
        </header>
        <div className="flex px-50">
          
          <div className="flex flex-col gap-5">
            <h2 className="text-5xl font-rubikMonoOne">Discover a strange world</h2>
            <p>Twin brother and sister Dipper and Mabel Pines are in for an unexpected adventure when they spend the summer with their great Uncle in the mysterious town of Gravity Falls, Oregon.</p>
          </div>
          <div className="flex">
            <img src={data.image.original} className="object-cover w-100"></img>
          </div>
          


        </div>
        <div className="flex flex-col items-center gap-20">
          <h2 className="text-5xl font-rubikMonoOne">Weird yet touching characters</h2>
          <div className="flex flex-wrap justify-center gap-10">
            {characters.map((character, i) => (
              <li key={i}>
                <CharacterCard id={i} character={character} />
              </li>
            ))}
          </div>

        </div>


        <div className="flex flex-wrap">
          {episodes.map((episode, i) => (
            <li key={i}>
              <EpisodeCard id={i} episode={episode} />
            </li>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;