export default function EpisodeCard({ episode, i }) {


    return (
        <article
            key={i}
            className="flex relative w-100 h-50 gap-5 p-5 overflow-hidden hover:cursor-pointer "
        >
            
            <img className="absolute w-full top-0 left-0 h-full object-cover" src={episode.image.original} alt="" />
            <span className="absolute w-full top-0 left-0 h-full object-cover bg-dark opacity-50"></span>
            <div className="flex z-10 flex-col gap-3">
                <div className="flex flex-col gap-1 text-white" >
                    <h3 className="text-l font-bold">{episode.name}</h3>
                    <div dangerouslySetInnerHTML={{__html: episode.summary}}></div>
                    
                </div>
            </div>
        </article>
    )
}