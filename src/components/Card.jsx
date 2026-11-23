export default function Card({ character, i }) {


    return (
        <article
            key={i}
            className="flex relative flex-col w-50 gap-5 p-5 border overflow-hidden border-current hover:cursor-pointer"
        >
            <div className="z-10">
                <img src={character.image.original} alt={character.name} className="w-30 h-30 object-cover rounded-full" />
            </div>
            <div className="flex z-10 flex-col gap-3">
                <div className="flex flex-col gap-1">
                    <h3 className="text-l font-bold">{character.name}</h3>
                    <span className="bg-current h-0.5">
                    </span>
                    <p>Lorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem IpsumLorem Ipsum</p>
                </div>
            </div>
        </article>
    )
}