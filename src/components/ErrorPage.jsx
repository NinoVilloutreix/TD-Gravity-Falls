export default function ErrorPage({ }) {


    return (
        <div className="flex fixed inset-0 z-50 font-rubik justify-center text-center items-center flex-col text-primary gap-10 bg-cream border-primary border-2">
            <h2 className="lg:text-5xl text-3xl font-rubikMonoOne text-red-500">ERROR</h2>
            <ul>
                <li className="lg:text-xl text-lg">Something went wrong. We are terribly sorry!</li>
                <li className="">Please reload the page, and let us try again.</li>
            </ul>

        </div>

    )
}