
export default function Header({name}) {

    return (
        <>
            <header className="flex bg-dark justify-center p-5">
                <h1 className="text-white lg:text-3xl text-2xl font-rubikMonoOne">{name}</h1>
            </header>
        </>
    )
}