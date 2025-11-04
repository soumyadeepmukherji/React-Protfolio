export const Home = () =>{
    return(
        <section id="home" className="min-h-screen flex items-center justify-center relative">
            <div className="text-center z-10 px-4">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent leading-right">
                    Hi, I'm Soumyadeep
                </h1>

                <p className="tex-gray-400 text-lg mb-8 max-w-lg mx-auto">
                    Motivated and detail-oriented <strong>React Developer</strong> with a solid understanding of JavaScript, React.js, and front-end development. Eager to contribute to a dynamic team and grow through hands-on experience in building responsive and user-friendly web applications.
                </p>

                <div className="flex justify-center">
                    <a href="#project" className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.4)]">
                        View projects
                    </a>
                </div>
            </div>
        </section>
    )
}