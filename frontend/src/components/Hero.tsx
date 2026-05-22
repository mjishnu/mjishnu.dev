import { ArrowDown, Github, Linkedin, Mail, Twitter } from 'lucide-react'
import { Profile } from '../types'

interface HeroProps {
    profile?: Profile | null;
}

const Hero = ({ profile }: HeroProps) => {
    const scrollToAbout = () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-dots">
            {/* Background gradient orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-float delay-200" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
                <div className="text-center">
                    {/* Greeting */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-zinc-400 mb-8 animate-slide-up">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        Available for opportunities
                    </div>

                    {/* Main heading */}
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 animate-slide-up delay-100">
                        Hi, I&apos;m{' '}
                        <span className="gradient-text">{profile?.name || 'Developer'}</span>
                    </h1>

                    {/* Title */}
                    <p className="text-xl sm:text-2xl md:text-3xl text-zinc-400 mb-8 animate-slide-up delay-200">
                        {profile?.title || 'Full Stack Developer'}
                    </p>

                    {/* Bio */}
                    <p className="text-lg text-zinc-500 max-w-2xl mx-auto mb-12 animate-slide-up delay-300">
                        {profile?.bio || 'Passionate about creating beautiful and functional web experiences that make a difference.'}
                    </p>

                    {/* Social Links */}
                    <div className="flex items-center justify-center gap-4 mb-16 animate-slide-up delay-400">
                        {profile?.github && (
                            <a
                                href={profile.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 hover:border-violet-500/50 transition-all duration-300"
                            >
                                <Github className="w-5 h-5" />
                            </a>
                        )}
                        {profile?.linkedin && (
                            <a
                                href={profile.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300"
                            >
                                <Linkedin className="w-5 h-5" />
                            </a>
                        )}
                        {profile?.twitter && (
                            <a
                                href={profile.twitter}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300"
                            >
                                <Twitter className="w-5 h-5" />
                            </a>
                        )}
                        {profile?.email && (
                            <a
                                href={`mailto:${profile.email}`}
                                className="p-3 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 hover:border-rose-500/50 transition-all duration-300"
                            >
                                <Mail className="w-5 h-5" />
                            </a>
                        )}
                        {/* Default social buttons if no profile */}
                        {!profile && (
                            <>
                                <a href="#" className="p-3 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 hover:border-violet-500/50 transition-all duration-300">
                                    <Github className="w-5 h-5" />
                                </a>
                                <a href="#" className="p-3 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 hover:border-cyan-500/50 transition-all duration-300">
                                    <Linkedin className="w-5 h-5" />
                                </a>
                                <a href="#" className="p-3 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 hover:border-rose-500/50 transition-all duration-300">
                                    <Mail className="w-5 h-5" />
                                </a>
                            </>
                        )}
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up delay-400">
                        <a
                            href="#contact"
                            className="px-8 py-4 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 text-white font-medium hover:opacity-90 transition-opacity animate-pulse-glow"
                        >
                            Get In Touch
                        </a>
                        {profile?.resume && (
                            <a
                                href={profile.resume}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors"
                            >
                                Download Resume
                            </a>
                        )}
                    </div>
                </div>

                {/* Scroll indicator */}
                <button
                    onClick={scrollToAbout}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-500 hover:text-white transition-colors animate-bounce"
                >
                    <ArrowDown className="w-6 h-6" />
                </button>
            </div>
        </section>
    )
}

export default Hero
