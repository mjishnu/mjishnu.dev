import { Link } from 'react-router-dom'
import { Github, Linkedin, Twitter, Heart, Code2 } from 'lucide-react'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="border-t border-white/5 bg-[#080808]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                    {/* Brand */}
                    <div>
                        <Link to="/" className="flex items-center gap-2 text-xl font-bold group">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
                                <Code2 className="w-5 h-5 text-white" />
                            </div>
                            <span className="gradient-text">Portfolio</span>
                        </Link>
                        <p className="text-zinc-500 mt-4 text-sm max-w-xs">
                            Building digital experiences that make a difference. Let&apos;s create something amazing together.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            {['About', 'Skills', 'Projects', 'Blog', 'Contact'].map((link) => (
                                <li key={link}>
                                    <Link
                                        to={link === 'Blog' ? '/blog' : `/#${link.toLowerCase()}`}
                                        className="text-zinc-400 hover:text-white text-sm transition-colors"
                                    >
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Connect</h3>
                        <div className="flex gap-3">
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                            >
                                <Github className="w-5 h-5" />
                            </a>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                            >
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                            >
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="pt-8 border-t border-white/5 text-center">
                    <p className="text-zinc-500 text-sm flex items-center justify-center gap-1">
                        &copy; {currentYear} Made with <Heart className="w-4 h-4 text-rose-500 inline" /> by Developer
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
