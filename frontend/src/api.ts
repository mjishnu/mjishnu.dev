import axios, { AxiosInstance } from 'axios'
import { Profile, Project, Blog, Experience } from './types'

const API_BASE_URL: string = import.meta.env.VITE_API_URL || '/api'

const api: AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Profile
export const getProfile = async (): Promise<Profile> => {
    const response = await api.get<Profile>('/profile/')
    return response.data
}

// Projects
export const getProjects = async (): Promise<Project[]> => {
    const response = await api.get<{ results?: Project[] } | Project[]>('/projects/')
    const data = response.data
    if (Array.isArray(data)) {
        return data
    }
    return data.results || []
}

export const getFeaturedProjects = async (): Promise<Project[]> => {
    const response = await api.get<Project[]>('/projects/featured/')
    return response.data
}

// Blogs
export const getBlogs = async (): Promise<Blog[]> => {
    const response = await api.get<{ results?: Blog[] } | Blog[]>('/blogs/')
    const data = response.data
    if (Array.isArray(data)) {
        return data
    }
    return data.results || []
}

export const getRecentBlogs = async (): Promise<Blog[]> => {
    const response = await api.get<Blog[]>('/blogs/recent/')
    return response.data
}

export const getBlogBySlug = async (slug: string): Promise<Blog> => {
    const response = await api.get<Blog>(`/blogs/${slug}/`)
    return response.data
}

// Experiences
export const getExperiences = async (): Promise<Experience[]> => {
    const response = await api.get<{ results?: Experience[] } | Experience[]>('/experiences/')
    const data = response.data
    if (Array.isArray(data)) {
        return data
    }
    return data.results || []
}

export default api
