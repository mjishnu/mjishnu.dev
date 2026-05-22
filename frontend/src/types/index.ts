// Profile type - represents user profile data from API
export interface Profile {
    id?: number;
    name: string;
    title?: string;
    bio?: string;
    avatar?: string;
    email?: string;
    github?: string;
    linkedin?: string;
    twitter?: string;
    resume?: string;
    location?: string;
    skills?: Skill[];
}

// Skill type for profile skills
export interface Skill {
    id?: number;
    name: string;
    category?: string;
    proficiency?: number;
}

// Project type - represents project data from API
export interface Project {
    id: number;
    name: string;
    description: string;
    tech_stack?: string[];
    github_url?: string;
    live_url?: string;
    image?: string;
    featured: boolean;
}

// Blog type - represents blog post data from API
export interface Blog {
    id: number;
    title: string;
    slug: string;
    excerpt?: string;
    content?: string;
    cover_image?: string | null;
    published_at?: string;
    created_at?: string;
    tags?: string[];
}

// Experience type - represents work experience data from API
export interface Experience {
    id: number;
    company: string;
    position: string;
    start_date: string;
    end_date?: string | null;
    is_current?: boolean;
    description?: string;
}

// Form data for contact form
export interface ContactFormData {
    name: string;
    email: string;
    message: string;
}
