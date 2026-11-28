export default function CharacterCard({ character, i}) {


    return (
        <article
            key={i}
            className="flex relative bg-cream flex-col sm:w-50 w-40 justify-center items-center gap-5 p-5 border overflow-hidden border-current hover:scale-105 duration-200"
        >
            <div className="z-10">
                <img src={character.image.original} alt={character.name} className="sm:w-30 sm:h-30 w-15 h-15 object-cover rounded-full object-top" />
            </div>
            <div className="flex text-center z-10 flex-col gap-3">
                <div className="flex flex-col gap-1">
                    <h3 className="text-l font-bold">{character.name}</h3>
                    <p className="lg:text-base text-sm">Appears in Gravity Falls.</p>
                    {/* J'aurais mis une description ici, mais l'API est incomplète : https://www.tvmaze.com/characters/72429/gravity-falls-dipper-pines */}
                </div>
            </div>
        </article>
    )
}