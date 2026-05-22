import { ExternalLink, Github, Folder } from 'lucide-react'
import { Project } from '../types'

interface ProjectsProps {
    projects?: Project[];
}

const defaultProjects: Project[] = [
    {
        id: 1,
        name: 'E-Commerce Platform',
        description: 'A full-stack e-commerce platform with payment integration, user authentication, and admin dashboard.',
        tech_stack: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
        github_url: 'https://github.com',
        live_url: 'https://example.com',
        featured: true,
    },
    {
        id: 2,
        name: 'Task Management App',
        description: 'A collaborative task management application with real-time updates and team collaboration features.',
        tech_stack: ['Next.js', 'TypeScript', 'Prisma', 'WebSocket'],
        github_url: 'https://github.com',
        live_url: 'https://example.com',
        featured: true,
    },
    {
        id: 3,
        name: 'AI Chat Assistant',
        description: 'An intelligent chatbot powered by modern AI APIs with context awareness and memory.',
        tech_stack: ['Python', 'FastAPI', 'OpenAI', 'Redis'],
        github_url: 'https://github.com',
        live_url: '',
        featured: true,
    },
    {
        id: 4,
        name: 'Portfolio Website',
        description: 'A modern portfolio website built with React and Django REST Framework.',
        tech_stack: ['React', 'Django', 'Tailwind CSS', 'PostgreSQL'],
        github_url: 'https://github.com',
        live_url: 'https://example.com',
        featured: false,
    },
]

const Projects = ({ projects }: ProjectsProps) => {
    const displayProjects = projects && projects.length > 0 ? projects : defaultProjects
    const featuredProjects = displayProjects.filter(p => p.featured)
    const otherProjects = displayProjects.filter(p => !p.featured)

    return (
        <section id="projects" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-rose-500 font-medium mb-4 block">MY WORK</span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text">
                        Featured Projects
                    </h2>
                </div>

                {/* Featured Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {featuredProjects.map((project, idx) => (
                        <div
                            key={project.id}
                            className="group glass-card p-6 gradient-border hover:transform hover:-translate-y-2 transition-all duration-300"
                            style={{ animationDelay: `${idx * 100}ms` }}
                        >
                            {/* Project Header */}
                            <div className="flex items-start justify-between mb-4">
                                <div className="p-3 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20">
                                    <Folder className="w-6 h-6 text-violet-400" />
                                </div>
                                <div className="flex gap-2">
                                    {project.github_url && (
                                        <a
                                            href={project.github_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                                        >
                                            <Github className="w-5 h-5" />
                                        </a>
                                    )}
                                    {project.live_url && (
                                        <a
                                            href={project.live_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                                        >
                                            <ExternalLink className="w-5 h-5" />
                                        </a>
                                    )}
                                </div>
                            </div>

                            {/* Project Info */}
                            <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-violet-400 transition-colors">
                                {project.name}
                            </h3>
                            <p className="text-zinc-400 text-sm mb-4 line-clamp-3">
                                {project.description}
                            </p>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap gap-2">
                                {project.tech_stack?.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-2 py-1 text-xs rounded-md bg-white/5 text-zinc-400"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Other Projects */}
                {otherProjects.length > 0 && (
                    <>
                        <h3 className="text-xl font-semibold text-white text-center mb-8">
                            Other Projects
                        </h3>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {otherProjects.map((project) => (
                                <div
                                    key={project.id}
                                    className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-violet-500/50 transition-all duration-300"
                                >
                                    <h4 className="text-white font-medium mb-2">{project.name}</h4>
                                    <div className="flex gap-2">
                                        {project.github_url && (
                                            <a
                                                href={project.github_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-zinc-400 hover:text-white"
                                            >
                                                <Github className="w-4 h-4" />
                                            </a>
                                        )}
                                        {project.live_url && (
                                            <a
                                                href={project.live_url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-zinc-400 hover:text-white"
                                            >
                                                <ExternalLink className="w-4 h-4" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </section>
    )
}

export default Projects
