import useFetch from "./hooks/useFetch";
import Card from "./components/Card"
import { motion } from "motion/react";

function App() {
  const { data, error, isLoading } = useFetch("https://api.tvmaze.com/shows/396/cast");

  if (isLoading) return <p>isloading</p>
  if (error) return <p>error</p>

  console.log(data);

  const users = data.results;
  return (
    <>
      <div className="flex justify-center flex-col gap-10 items-center font-roboto text-white bg-dark">
        <img src="src\assets\Rick_and_Morty_logo.png" alt="Rick&MortyLogo"></img>
        <ul className="flex justify-center flex-wrap gap-5">
          {/* {users.map((user, i) => (
            <li key={i}>
              <Card user={user} i={i} />
            </li>
          ))} */}
        </ul>

      </div>

    </>
  );
}

export default App;