import { Link } from 'react-router-dom'
import { Calendar, ArrowRight } from 'lucide-react'
import { Blog } from '../types'

interface BlogCardProps {
    blog: Blog;
}

const BlogCard = ({ blog }: BlogCardProps) => {
    const formatDate = (dateString?: string): string => {
        if (!dateString) return ''
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    return (
        <article className="group glass-card overflow-hidden gradient-border hover:transform hover:-translate-y-2 transition-all duration-300">
            {/* Cover Image */}
            {blog.cover_image && (
                <div className="aspect-video overflow-hidden">
                    <img
                        src={blog.cover_image}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                </div>
            )}

            {/* Content */}
            <div className="p-6">
                {/* Tags */}
                {blog.tags && blog.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                        {blog.tags.slice(0, 3).map((tag) => (
                            <span
                                key={tag}
                                className="px-2 py-1 text-xs rounded-md bg-violet-500/20 text-violet-400"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                {/* Title */}
                <h2 className="text-xl font-semibold text-white mb-2 group-hover:text-violet-400 transition-colors line-clamp-2">
                    {blog.title}
                </h2>

                {/* Excerpt */}
                <p className="text-zinc-400 text-sm mb-4 line-clamp-3">
                    {blog.excerpt}
                </p>

                {/* Meta & Link */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-zinc-500 text-sm">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(blog.published_at || blog.created_at)}</span>
                    </div>

                    <Link
                        to={`/blog/${blog.slug}`}
                        className="flex items-center gap-1 text-violet-400 text-sm font-medium hover:gap-2 transition-all"
                    >
                        Read More
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </article>
    )
}

export default BlogCard
