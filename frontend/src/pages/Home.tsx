import { useState, useEffect } from 'react'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
import { getProfile, getProjects } from '../api'
import { Profile, Project } from '../types'

const Home = () => {
    const [profile, setProfile] = useState<Profile | null>(null)
    const [projects, setProjects] = useState<Project[]>([])
    const [loading, setLoading] = useState<boolean>(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [profileData, projectsData] = await Promise.allSettled([
                    getProfile(),
                    getProjects()
                ])

                if (profileData.status === 'fulfilled') {
                    setProfile(profileData.value)
                }
                if (projectsData.status === 'fulfilled') {
                    setProjects(projectsData.value)
                }
            } catch (_error) {
                console.log('API not connected, using fallback data')
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
                <div className="w-12 h-12 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
            </div>
        )
    }

    return (
        <>
            <Hero profile={profile} />
            <About profile={profile} />
            <Skills profile={profile} />
            <Projects projects={projects} />
            <Contact profile={profile} />
        </>
    )
}

export default Home
