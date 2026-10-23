import useFetch from "./hooks/useFetch";
import Card from "./components/Card"
import { motion } from "motion/react";

function App() {

  return (
    <>
      <div className="flex justify-center flex-col gap-10 items-center font-roboto text-white bg-dark">
        <img src="src\assets\Rick_and_Morty_logo.png" alt="Rick&MortyLogo"></img>
        <ul className="flex justify-center flex-wrap gap-5">

        </ul>

      </div>

    </>
  );
}

export default App;