import { useState } from "react";
import useFetch from "./hooks/useFetch";

import Header from "./components/Header";
import Footer from "./components/Footer";
import CharacterCard from "./components/CharacterCard";
import EpisodeCard from "./components/EpisodeCard";

import ErrorPage from "./components/ErrorPage";
import LoadingPage from "./components/LoadingPage";

import Logo from "./assets/GravityFalls.jpg";
import Bill from "./assets/bill.png";



function App() {
  const [season, SetSeason] = useState("1");
  const handleChange = (e) => {
    SetSeason(e.target.value);
  }

  const [detailEp, setDetailEp] = useState(null);
  const handleDetailEp = (i) => {
    console.log(i)
    setDetailEp(i);
  }

  const [showID, setShowID] = useState(396);
  const gravityFallsID = 396;
  const onePieceID = 1505;
  const AKotSKID = 53063;
  
  const errorID = "error";

  const { data, error, isLoading } = useFetch(`https://api.tvmaze.com/shows/${showID}?embed[]=cast&embed[]=episodes`);


  if (isLoading) return <LoadingPage/>
  if (error) return <ErrorPage/>
  // Je n'ai pas réussi à afficher une popup qui target une erreur non-bloquante. L'IA, lorsque je l'ai interrogée, m'a proposé de changer des choses dans le hook useFetch, et j'ai préféré ne pas le faire (ça dépasse ma compréhension de l'exercice).

  // console.log(data);
  const episodes = data._embedded.episodes;
  const seasonNumber = parseInt(season, 10);

  const allSeasons = (data._embedded.episodes).map(item => item.season);
  const uniqueSeasons = [... new Set(allSeasons)];
  // L'IA m'a aidé pour le Set, je ne connaissais pas.

  const episodesFiltered = episodes.filter(item => item.season == seasonNumber);

  const selectedEpisode = detailEp !== null
    ? episodesFiltered[detailEp]
    : null;

  const casting = data._embedded.cast;
  const characters = casting.map(item => item.character);

  const episodesPerSeason = episodesFiltered.length;

  console.log(error);





  return (
    <>
      <div className="flex flex-col gap-20 bg-cream text-primary font-rubik">
        <div className="flex flex-col">
          <Header name={data.name} />
          <img src={Logo} tag={data.name} className="object-cover h-150"></img>
        </div>

        <div className="flex px-20 xl:px-50 lg:px-30 md:px-10 flex-col md:flex-row gap-10 justify-between">

          <div className="flex flex-col gap-10">
            <ul className="flex flex-col gap-10">
              <li className="lg:text-5xl text-3xl font-rubikMonoOne">Discover a strange world</li>
              <li className="text-sm" dangerouslySetInnerHTML={{ __html: data.summary }}></li>
            </ul>
            <ul className="flex items-center gap-2 text-center">
              <li className="font-bold">Type: </li>
              <li className="">{data.type}</li>
            </ul>
            <ul className="flex items-center gap-2 text-center">
              <li className="font-bold">Genre: </li>
              <li className="">{(data.genres).join()}</li>
              {/* L'IA m'a conseillé la méthode join() que je ne connaissais pas. */}
            </ul>

          </div>
          <div className="flex">
            <img src={data.image.original} className="object-cover w-100"></img>
          </div>



        </div>
        <div className="flex flex-col text-center items-center gap-20">
          <h2 className="lg:text-5xl text-3xl font-rubikMonoOne">Weird yet touching characters</h2>
          <div className="flex flex-wrap justify-center gap-10">
            {characters.map((character, i, name) => (
              <li key={i}>
                <CharacterCard id={i} character={character} name={data.name} />
              </li>
            ))}
          </div>


        </div>


        <div className="relative flex flex-col text-white text-center bg-dark items-center pt-20">
          <div className="flex flex-col gap-10  px-20 md:px-30">
            <h2 className="lg:text-5xl text-3xl font-rubikMonoOne">Most importantly, meet Bill.</h2>
            <p className="lg:text-base text-sm">Bill Cipher is a two-dimensional interdimensional dream demon from the now destroyed dimension, Euclydia. Formerly existent only in the Mindscape, Bill briefly succeeded in gaining access to the real world and a physical form. He had been running amok in Gravity Falls, Oregon since being summoned by Ford Pines over thirty years ago. Known for his mysterious demeanor and sadistic humor, Bill is the main antagonist of the overall series.</p>
          </div>
          <img className="absolute sm:top-90 md:top-70 top-120 left-1/2 -translate-x-1/2 z-10 w-50" src={Bill} tag="Bill"></img>
          {/* Importation impossible depuis la base de données : données manquantes. Utilisation des conseils de l'IA pour trouver comment centrer l'objet absolute.*/}
          <div className="relative overflow-hidden w-full h-120">
            <svg className="absolute left-1/2 -bottom-60 -translate-x-1/2 w-[1840px] max-w-none h-auto" preserveAspectRatio="xMidYMid slice" width="1440" height="544" viewBox="0 0 1440 544" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M-68.0813 404.12C61.9187 307.62 6.4187 286.12 61.9187 179.62C117.419 73.1202 136.419 71.6202 183.419 86.6202C142.919 91.6202 37.9187 182.62 139.419 221.62C240.919 260.62 161.419 202.12 183.419 161.12C194.919 208.12 278.419 260.62 262.919 179.62C247.419 98.6203 292.919 24.1201 341.919 86.6202C262.919 61.1202 252.419 129.12 301.419 161.12C350.419 193.12 399.419 162.62 341.919 135.62C295.919 114.02 351.085 111.954 384.419 113.62C359.752 112.454 320.819 115.22 362.419 135.62C414.419 161.12 420.919 150.12 341.919 250.12C262.919 350.12 633.419 328.761 508.919 262.12C384.419 195.479 409.919 137.12 465.419 149.12C514.156 159.658 539.373 113.902 510.598 111.737C505.985 111.882 500.934 112.487 495.419 113.62C501.572 111.975 506.605 111.436 510.598 111.737C567.037 109.966 557.992 177.14 534.419 189.62C508.919 203.12 522.919 292.62 578.419 262.12C633.919 231.62 580.419 161.12 617.419 161.12C606.919 209.62 618.919 338.12 681.419 316.12C743.919 294.12 637.419 221.62 681.419 221.62C725.419 221.62 754.419 198.12 733.919 179.62C770.919 179.62 723.919 208.12 733.919 262.12C743.919 316.12 814.919 338.12 802.919 284.12C790.919 230.12 721.919 282.12 762.419 221.62C802.919 161.12 900.419 155.62 831.419 127.12C893.919 135.62 937.919 211.12 870.419 236.62C802.919 262.12 998.919 339.12 1012.42 250.12C1025.92 161.12 841.919 102.12 941.419 71.6203C931.419 113.62 1112.92 216.62 1096.42 127.12C1079.92 37.6203 1055.42 61.1203 1040.42 81.1203C1064.92 34.6203 1089.42 59.1203 1132.42 36.6203C1175.42 14.1203 1124.92 2.62031 1117.92 19.6203C1116.92 -12.3797 1212.42 -22.3796 1186.92 127.12C1161.42 276.62 1271.42 356.62 1281.42 236.62C1291.42 116.62 1159.92 106.62 1239.42 71.6203C1212.42 105.12 1285.42 183.12 1342.92 161.12C1400.42 139.12 1262.92 111.12 1306.42 87.1204C1317.42 105.62 1456.92 83.6205 1420.42 131.62C1383.92 179.62 1432.92 300.62 1432.92 257.12C1432.92 213.62 1389.92 155.12 1447.42 179.62C1504.44 203.915 1505.9 175.11 1507.38 145.861L1507.42 145.12C1508.62 121.52 1507.92 400.62 1507.42 543.12H-68.0813V404.12Z" fill="#4D77FF" />
            </svg>
            <svg className="absolute left-1/2 top-40 -translate-x-1/2 w-[1840px] max-w-none h-auto z-10" width="1528" height="331" viewBox="0 0 1528 331" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M135.5 93C75 100 110 207.5 0 280.5V327H1510.5C1514.67 337 1523.8 331.6 1527 230C1531 103 1401.5 46.5 1354 32.5C1316 21.3 1359.5 6.16667 1386 0C1349.33 8 1293.5 28.5 1363.5 46.5C1451 69 1386 178 1320 189C1254 200 1296 121.5 1251 178C1206 234.5 1093 82 1141 24C1073.5 53.5 1084.5 82 1119.5 158C1154.5 234 938 244 978.5 178C1019 112 943.5 138.5 888.5 111.5C929.5 176.5 892.5 213 873 158C853.5 103 778.5 158 759 158C745 177.5 840.5 158 795.5 230C750.5 302 609.5 158 630.5 121.5C596.5 121.5 640.5 158 639 213C637.5 268 461.5 189 484 158C425 177.5 534.5 224.5 430 255.5C325.5 286.5 426 161 383.5 138.5C418.5 174 316 166.5 293.5 121.5C271 76.5 323 59.5 293.5 46.5C317.5 66 271 63.5 213 82C155 100.5 288 134 228.5 178C169 222 116 135.5 135.5 93Z" fill="#A6BAFF" />
            </svg>
            <svg className="absolute left-1/2 top-80 -translate-x-1/2 w-[1840px] max-w-none h-auto z-20" width="1390" height="160" viewBox="0 0 1390 160" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M105.5 111.5C65.5 133.5 18.5 152 0 159.5H1367C1384.33 132.833 1406.5 67.6 1368.5 0C1385 38.5 1340.5 109 1267 78.5001C1193.5 48.0002 1239 91 1167 121.5C1095 152 1122.5 85.5 1097 38.0001C1116 85.5002 1042 90.5001 933.5 121.5C825 152.5 864 71.5 870 51C879.41 18.8488 775 65.6463 768.5 38.0001C741 61.5001 825 78.5001 811 138C797 197.5 615.5 100.5 591.5 78.5001C608 119 537.5 128.5 479 128.5C432.2 128.5 443.833 95.1668 455.5 78.5001C446.667 81.6668 426 96.1001 414 128.5C399 169 275 121.5 228 120C190.4 118.8 197.333 64.8334 205.5 38.0001C188.833 53.3334 145.5 89.5001 105.5 111.5Z" fill="white" />
            </svg>

          </div>
        </div>



        <div className="flex flex-col gap-20 items-center ">
          <div className="flex gap-10 flex-col px-20 md:px-30">
            <h2 className="lg:text-5xl text-3xl font-rubikMonoOne">Watch a variety of episodes</h2>
            <div className="flex flex-col gap-5">
              <select value={season} onChange={handleChange} className="text-xl font-rubikMonoOne px-5 py-2 bg-dark text-cream text-center">
                {uniqueSeasons.map((season) => (
                  <option key={season} value={season}>
                    Season {season}
                  </option>
                ))}
              </select>
              <div className="flex justify-center gap-5 text-center">
                <ul className="flex gap-2">
                  <li className="font-bold">Episodes:</li>
                  <li>{episodesPerSeason}</li>
                </ul>
              </div>
            </div>

          </div>

          <div className="flex flex-wrap justify-center sm:gap-2 gap-0">

            {episodesFiltered.map((episode, i) => (
              <li key={i} onClick={() => handleDetailEp(i)}>
                <EpisodeCard episode={episode} />
              </li>
            ))}
          </div>
          {detailEp !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => handleDetailEp(null)}>
              <div className="w-200 bg-dark px-20 py-10 text-white flex gap-10 flex-col">

                <h3 className="lg:text-5xl text-3xl font-rubikMonoOne">
                  {selectedEpisode.name}
                </h3>
                <div className="flex flex-col gap-5">
                  <img
                    src={selectedEpisode.image.original}
                    alt={selectedEpisode.name}
                  />
                  <ul class="flex flex-col">
                    <li className="font-bold">Summary: </li>
                    <li dangerouslySetInnerHTML={{ __html: selectedEpisode.summary }}></li>
                  </ul>
                  <ul class="flex flex-col">
                    <li className="font-bold">Runtime: </li>
                    <li>{selectedEpisode.runtime} minutes</li>
                  </ul>
                  <ul className="flex flex-col">
                    <li className="font-bold">Rating: </li>
                    <li>{selectedEpisode.rating.average}/10</li>
                  </ul>

                </div></div>

            </div>
          )}
        </div>
        <Footer name={data.name} />
        <div className="flex justify-center flex-col items-center gap-10 bg-dark py-20">
          <p className="text-white">This is where you can change the series. Beware, the site might not like it.</p>
          <div className="flex  gap-20 flex-col">
            <button onClick={() => setShowID(gravityFallsID)} className="flex px-5 py-2 font-rubikMonoOne text-xl justify-center bg-cream text-primary border-2 border-primary hover:cursor-pointer hover:bg-primary hover:text-cream hover:scale-105 duration-200">
              Gravity Falls : ID {gravityFallsID}
            </button>
            <button onClick={() => setShowID(AKotSKID)} className="flex px-5 py-2 font-rubikMonoOne text-xl justify-center bg-cream text-primary border-2 border-primary hover:cursor-pointer hover:bg-primary hover:text-cream hover:scale-105 duration-200">
              A Knight of the Seven Kingdoms : ID {AKotSKID}
            </button>
            <button onClick={() => setShowID(onePieceID)} className="flex px-5 py-2 font-rubikMonoOne text-xl justify-center bg-cream text-primary border-2 border-primary hover:cursor-pointer hover:bg-primary hover:text-cream hover:scale-105 duration-200">
              One Piece : ID {onePieceID}
            </button>
            <button onClick={() => setShowID(errorID)} className="flex px-5 py-2 font-rubikMonoOne text-xl justify-center bg-cream text-primary border-2 border-primary hover:cursor-pointer hover:bg-primary hover:text-cream hover:scale-105 duration-200">
              Error : ID {errorID}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;