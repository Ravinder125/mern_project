import MainCard from "../other/MainCard"

const Main = () => {
    return (
        <div className="mt-10">
            <div className="max-w-lg mx-auto text-center">
                <h1
                    className="text-4xl font-semibold leading-9 "
                >
                    Beautiful Landing Page Design for You
                </h1>
                <p
                    className="mt-4 max-w-sm"
                >
                    A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem
                </p>
                <button className="primary-btn mt-6">Get Started</button>
                <MainCard />
            </div>
        </div>
    )
}

export default Main