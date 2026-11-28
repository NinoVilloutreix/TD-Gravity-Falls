export default function EpisodeCard({ episode, i, clickEp }) {


    return (
        <article
            onClick={clickEp}
            key={i}
            className="flex relative lg:w-100 lg:h-50 w-50 h-25 gap-5 lg:px-0 px-5 overflow-hidden hover:cursor-pointer hover:scale-105 duration-200"
        >

            <img className="absolute w-full top-0 left-0 h-full object-cover" src={episode.image.original} alt="" />
            <span className="absolute w-full top-0 left-0 h-full object-cover bg-dark opacity-50"></span>
            <div className="flex z-10 flex-col gap-3 p-3">
                <div className="flex flex-col gap-1 text-white" >
                    <h3 className="text-l font-bold">{episode.name}</h3>
                    <div className="text-sm hidden lg:block"
                        style={{
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                        }}
                        dangerouslySetInnerHTML={{ __html: episode.summary }}>

                    </div>
                    {/* L'IA m'a aidé à comprendre qu'à cause du dangerouslySetInnerHTML, le clamp ne passait pas à moins de le mettre directement en style. */}
                </div>
            </div>
        </article>
    )
}