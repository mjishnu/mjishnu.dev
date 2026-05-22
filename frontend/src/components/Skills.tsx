import { Profile } from '../types'

interface SkillItem {
    name: string;
    level: number;
    category: string;
}

interface SkillsProps {
    profile?: Profile | null;
}

const defaultSkills: SkillItem[] = [
    { name: 'JavaScript', level: 90, category: 'Frontend' },
    { name: 'TypeScript', level: 85, category: 'Frontend' },
    { name: 'React', level: 90, category: 'Frontend' },
    { name: 'Next.js', level: 80, category: 'Frontend' },
    { name: 'Python', level: 85, category: 'Backend' },
    { name: 'Django', level: 80, category: 'Backend' },
    { name: 'Node.js', level: 75, category: 'Backend' },
    { name: 'PostgreSQL', level: 80, category: 'Database' },
    { name: 'Docker', level: 75, category: 'DevOps' },
    { name: 'Git', level: 90, category: 'Tools' },
    { name: 'Tailwind CSS', level: 90, category: 'Frontend' },
    { name: 'REST API', level: 85, category: 'Backend' },
]

const Skills = ({ profile }: SkillsProps) => {
    const skills: SkillItem[] = profile?.skills && profile.skills.length > 0
        ? profile.skills.map((skill, idx) => ({
            name: skill.name,
            level: skill.proficiency ?? (85 - (idx * 2)),
            category: skill.category || 'Skill'
        }))
        : defaultSkills

    const categories = [...new Set(skills.map(s => s.category))]

    return (
        <section id="skills" className="py-24 relative bg-[#080808]">
            {/* Background pattern */}
            <div className="absolute inset-0 bg-dots opacity-50" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-cyan-500 font-medium mb-4 block">MY EXPERTISE</span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text">
                        Skills & Technologies
                    </h2>
                </div>

                {/* Skills Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((category, catIdx) => (
                        <div
                            key={category}
                            className="glass-card p-6 gradient-border"
                            style={{ animationDelay: `${catIdx * 100}ms` }}
                        >
                            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${catIdx === 0 ? 'bg-violet-500' :
                                    catIdx === 1 ? 'bg-cyan-500' :
                                        catIdx === 2 ? 'bg-rose-500' :
                                            catIdx === 3 ? 'bg-amber-500' : 'bg-emerald-500'
                                    }`} />
                                {category}
                            </h3>
                            <div className="space-y-4">
                                {skills
                                    .filter(s => s.category === category)
                                    .map((skill, idx) => (
                                        <div key={skill.name}>
                                            <div className="flex justify-between mb-1">
                                                <span className="text-sm text-zinc-300">{skill.name}</span>
                                                <span className="text-sm text-zinc-500">{skill.level}%</span>
                                            </div>
                                            <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                                                <div
                                                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 transition-all duration-1000"
                                                    style={{
                                                        width: `${skill.level}%`,
                                                        animationDelay: `${idx * 100}ms`
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Tech Stack Icons */}
                <div className="mt-16 text-center">
                    <p className="text-zinc-500 mb-8">Technologies I work with</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        {['React', 'Python', 'Django', 'Node.js', 'PostgreSQL', 'Docker', 'TypeScript', 'Git'].map((tech) => (
                            <div
                                key={tech}
                                className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-zinc-400 text-sm hover:bg-white/10 hover:text-white hover:border-violet-500/50 transition-all duration-300 cursor-default"
                            >
                                {tech}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Skills
