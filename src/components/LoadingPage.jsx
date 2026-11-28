export default function ErrorPage({ }) {


    return (
        <div className="flex fixed inset-0 z-50 font-rubik justify-center text-center items-center flex-col text-primary gap-10 bg-cream border-primary border-2">
            <h2 className="lg:text-5xl text-3xl font-rubikMonoOne ">Loading...</h2>
            <ul>
                <li className="lg:text-xl text-lg">We're almost there!</li>
                <li className="">Just a few more seconds.</li>
            </ul>

        </div>

    )
}