export const About = () => {

    const frontendskill = [
        "React.js",
        "HTML5",
        "CSS3",
        "Tailwind",
        "JavaScript",
        "Bootstrap",
    ];

    const backendskill = [
        "Python",
        "Django",
        "Wordpress",
        "MySQL",
    ];

    const otherkill = [
        "Git",
        "GitHub",
        "Vs Code",
        "Postman",
        "Chrome DevTools",
        "Figma (Basic)",
    ];

    return(
        <section id="about" className="min-h-screen flex items-center justify-center py-20">
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-300 bg-clip-text text-transparent text-center">About Me</h2>

                <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
                <p className="text-grey-300 mb-6">
                    Enthusiastic and detail-oriented Frontend Developer skilled in building responsive and user-friendly web applications using React.js, JavaScript, and modern UI frameworks. Eager to join a growth-oriented team to contribute creativity and technical expertise to real-world projects.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                        <h3 className="text-xl font-bold mb-4"> Frontend </h3>
                        <div className="flex flex-wrap gap-2">
                            {frontendskill.map((tech, key) => (
                                <span
                                key={key}
                                className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                        <h3 className="text-xl font-bold mb-4"> Backend </h3>
                        <div className="flex flex-wrap gap-2">
                            {backendskill.map((tech, key) => (
                                <span
                                key={key}
                                className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                        <h3 className="text-xl font-bold mb-4"> Others </h3>
                        <div className="flex flex-wrap gap-2">
                            {otherkill.map((tech, key) => (
                                <span
                                key={key}
                                className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition -all">
                        <h3 className="text-xl font-bold md-4">Education</h3>
                        <ul className="list-disc list-inside text-gray-300 space-y-2">
                            <li>
                                <strong>Bachelor of Technology in Electronics and Communication Engineering</strong> - Bankura Unnayani Institute of Engineering
                                (2019-2023)
                            </li>
                            <li>
                                <strong>10+2 in Science</strong> - Durgapur Public School
                                (2019)
                            </li>
                        </ul>
                    </div>
                    <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition -all">
                        <h3 className="text-xl font-bold md-4">Work Exprience</h3>
                        <div className="space-y-4">
                            <h4>Eclick Softwares and Solutions Pvt Ltd (2023 - present)</h4>
                            <p>
                                 Developed responsive and user-friendly web applications using HTML, CSS, and JavaScript Implemented features and enhancements, ensuring compatibility across different browsers and devices
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}