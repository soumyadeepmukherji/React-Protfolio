export const Projects = () => {
    const projectlist =[
        {
            name:"React Protfolio",
            description:"Created a protfolio using React js and Tailwindcss"
        },
        {
            name:" Scanlon Contracting",
            description:" Developed the website for Scanlon Contracting using WordPress and HTML design. "
        },
        {
            name:"DD Resources",
            description:" Created an HTML design for DD Resources website. "
        },
        {
            name:"GitHub",
            description:"  Contributed to various projects showcased on GitHub.  "
        },
    ];
    return(
        <section id="projects" className="min-h-screen flex items-center justify-center py-20">
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-300 bg-clip-text text-transparent text-center">Feature Projects</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projectlist.map((items, key) => (

                    <div 
                    key={key}
                    className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition">
                    <h3>{items.name}</h3>
                    <p>
                        {items.description} 
                    </p>
                    </div>
                    ))}
                </div>
            </div>
        </section>
    )
}