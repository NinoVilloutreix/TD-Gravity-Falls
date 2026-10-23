export default function Card({ character, i }) {


    return (
        <article
            key={i}
            className="flex relative w-100 z-100 bg-dark flex-row gap-5 p-5 border overflow-hidden border-current rounded-xl hover:cursor-pointer"
        >
            <div className="z-10">
                <img src={character.image.original} alt={character.name} className="w-30 rounded-full" />
            </div>
            <div className="flex z-10 flex-col gap-3">
                <div className="flex flex-col gap-1">
                    <p className="text-l font-bold">{character.name}</p>
                    <span className="bg-current w-50 h-0.5"></span>
                </div>
            </div>
        </article>
    )
}