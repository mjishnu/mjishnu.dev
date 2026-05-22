import { User, MapPin, Briefcase } from 'lucide-react'
import { Profile } from '../types'

interface AboutProps {
    profile?: Profile | null;
}

const About = ({ profile }: AboutProps) => {
    return (
        <section id="about" className="py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-violet-500 font-medium mb-4 block">ABOUT ME</span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text">
                        Get To Know Me
                    </h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Image/Avatar Side */}
                    <div className="relative">
                        <div className="aspect-square max-w-md mx-auto rounded-2xl overflow-hidden glass-card gradient-border">
                            {profile?.avatar ? (
                                <img
                                    src={profile.avatar}
                                    alt={profile.name}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full bg-gradient-to-br from-violet-500/20 to-cyan-500/20 flex items-center justify-center">
                                    <User className="w-32 h-32 text-zinc-600" />
                                </div>
                            )}
                        </div>
                        {/* Decorative elements */}
                        <div className="absolute -top-4 -right-4 w-24 h-24 bg-violet-500/20 rounded-full blur-2xl" />
                        <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-cyan-500/20 rounded-full blur-2xl" />
                    </div>

                    {/* Content Side */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-white">
                            {profile?.name || 'Developer Name'}
                        </h3>

                        <div className="flex flex-wrap gap-4 text-zinc-400">
                            <div className="flex items-center gap-2">
                                <Briefcase className="w-4 h-4 text-violet-500" />
                                <span>{profile?.title || 'Full Stack Developer'}</span>
                            </div>
                            {profile?.location && (
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-cyan-500" />
                                    <span>{profile.location}</span>
                                </div>
                            )}
                        </div>

                        <p className="text-zinc-400 text-lg leading-relaxed">
                            {profile?.bio ||
                                "A passionate developer with expertise in building modern web applications. I love creating elegant solutions to complex problems and constantly learning new technologies to stay at the forefront of web development."}
                        </p>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
                            <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                                <p className="text-2xl font-bold gradient-text">3+</p>
                                <p className="text-sm text-zinc-500">Years Experience</p>
                            </div>
                            <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                                <p className="text-2xl font-bold gradient-text">20+</p>
                                <p className="text-sm text-zinc-500">Projects Done</p>
                            </div>
                            <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                                <p className="text-2xl font-bold gradient-text">10+</p>
                                <p className="text-sm text-zinc-500">Technologies</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
