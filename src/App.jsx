import useFetch from "./hooks/useFetch";
import Header from "./components/Header"
import Card from "./components/Card"

import Logo from "./assets/GravityFalls.jpg"



function App() {
  const { data, error, isLoading } = useFetch("https://api.tvmaze.com/shows/396?embed[]=cast&embed[]=episodes");

  if (isLoading) return <p>isloading</p>
  if (error) return <p>error</p>

  // console.log(data);
  const episode = data._embedded.episodes[2].image.original;


  const characters = data._embedded.cast;


  const character = characters[1].character;
  const allCharacters = characters.map(item => item.character);



  console.log("a", allCharacters);


  return (
    <div className="flex flex-col bg-cream text-primary">
      <header className="flex bg-dark justify-center p-5">
        <h1 className="text-white font-bold text-3xl">{data.name}</h1>
      </header>
      <div className="flex flex-wrap justify-center">
        {allCharacters.map((character, i) => (
          <li key={i}>
            <Card id={i} character={character} />
          </li>
        ))}
      </div>
    </div>
  );
}

export default App;