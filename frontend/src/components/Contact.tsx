import { Mail, MapPin, Send } from 'lucide-react'
import { useState, ChangeEvent, FormEvent } from 'react'
import { Profile, ContactFormData } from '../types'

interface ContactProps {
    profile?: Profile | null;
}

const Contact = ({ profile }: ContactProps) => {
    const [formData, setFormData] = useState<ContactFormData>({
        name: '',
        email: '',
        message: ''
    })

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        // Handle form submission - can integrate with email service
        window.location.href = `mailto:${profile?.email || 'contact@example.com'}?subject=Contact from ${formData.name}&body=${formData.message}`
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    return (
        <section id="contact" className="py-24 relative bg-[#080808]">
            {/* Background elements */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-emerald-500 font-medium mb-4 block">GET IN TOUCH</span>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text">
                        Let&apos;s Work Together
                    </h2>
                    <p className="text-zinc-400 mt-4 max-w-2xl mx-auto">
                        I&apos;m currently looking for new opportunities. Whether you have a question or just want to say hi, I&apos;ll do my best to get back to you!
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="glass-card p-6 flex items-start gap-4 gradient-border">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20">
                                <Mail className="w-6 h-6 text-violet-400" />
                            </div>
                            <div>
                                <h3 className="text-white font-semibold mb-1">Email</h3>
                                <a
                                    href={`mailto:${profile?.email || 'contact@example.com'}`}
                                    className="text-zinc-400 hover:text-violet-400 transition-colors"
                                >
                                    {profile?.email || 'contact@example.com'}
                                </a>
                            </div>
                        </div>

                        <div className="glass-card p-6 flex items-start gap-4 gradient-border">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/20">
                                <MapPin className="w-6 h-6 text-cyan-400" />
                            </div>
                            <div>
                                <h3 className="text-white font-semibold mb-1">Location</h3>
                                <p className="text-zinc-400">
                                    {profile?.location || 'Available Worldwide'}
                                </p>
                            </div>
                        </div>

                        {/* Decorative message */}
                        <div className="p-6 rounded-2xl bg-gradient-to-r from-violet-500/10 to-cyan-500/10 border border-white/5">
                            <p className="text-zinc-300 italic">
                                &ldquo;The best way to predict the future is to create it.&rdquo;
                            </p>
                            <p className="text-zinc-500 text-sm mt-2">— Peter Drucker</p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm text-zinc-400 mb-2">
                                Your Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-colors"
                                placeholder="John Doe"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm text-zinc-400 mb-2">
                                Your Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-colors"
                                placeholder="john@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm text-zinc-400 mb-2">
                                Your Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows={5}
                                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-colors resize-none"
                                placeholder="Hello! I'd like to discuss..."
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500 text-white font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 group"
                        >
                            <span>Send Message</span>
                            <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact
