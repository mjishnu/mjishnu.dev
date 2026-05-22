import { useState, useEffect, ChangeEvent } from 'react'
import BlogCard from '../components/BlogCard'
import { getBlogs } from '../api'
import { Search } from 'lucide-react'
import { Blog } from '../types'

const defaultBlogs: Blog[] = [
    {
        id: 1,
        title: 'Getting Started with React and TypeScript',
        slug: 'getting-started-react-typescript',
        excerpt: 'Learn how to set up a new React project with TypeScript for better type safety and developer experience.',
        cover_image: null,
        published_at: '2024-01-15',
        tags: ['React', 'TypeScript', 'Tutorial'],
    },
    {
        id: 2,
        title: 'Building RESTful APIs with Django REST Framework',
        slug: 'building-restful-apis-django',
        excerpt: 'A comprehensive guide to creating robust and scalable APIs using Django REST Framework.',
        cover_image: null,
        published_at: '2024-01-10',
        tags: ['Django', 'Python', 'API'],
    },
    {
        id: 3,
        title: 'Docker for Developers: A Practical Guide',
        slug: 'docker-for-developers',
        excerpt: 'Understanding containerization and how Docker can streamline your development workflow.',
        cover_image: null,
        published_at: '2024-01-05',
        tags: ['Docker', 'DevOps', 'Containers'],
    },
]

const BlogList = () => {
    const [blogs, setBlogs] = useState<Blog[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [searchTerm, setSearchTerm] = useState<string>('')

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const data = await getBlogs()
                setBlogs(data)
            } catch (_error) {
                console.log('API not connected, using fallback data')
                setBlogs(defaultBlogs)
            } finally {
                setLoading(false)
            }
        }

        fetchBlogs()
    }, [])

    const filteredBlogs = blogs.filter(blog =>
        blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (blog.excerpt?.toLowerCase().includes(searchTerm.toLowerCase())) ||
        blog.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    )

    const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value)
    }

    return (
        <div className="min-h-screen pt-24 pb-16 bg-dots">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <span className="text-violet-500 font-medium mb-4 block">BLOG</span>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-4">
                        Thoughts & Insights
                    </h1>
                    <p className="text-zinc-400 max-w-2xl mx-auto">
                        Sharing my knowledge and experiences in web development, technology, and more.
                    </p>
                </div>

                {/* Search */}
                <div className="max-w-md mx-auto mb-12">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={handleSearchChange}
                            placeholder="Search articles..."
                            className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-colors"
                        />
                    </div>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="flex justify-center py-16">
                        <div className="w-12 h-12 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
                    </div>
                )}

                {/* Blog Grid */}
                {!loading && (
                    <>
                        {filteredBlogs.length > 0 ? (
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredBlogs.map((blog) => (
                                    <BlogCard key={blog.id} blog={blog} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                                <p className="text-zinc-400">No articles found matching your search.</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}

export default BlogList
