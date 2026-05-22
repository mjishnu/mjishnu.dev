import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, Clock } from 'lucide-react'
import { getBlogBySlug } from '../api'
import { Blog } from '../types'

const defaultBlog: Blog = {
    id: 1,
    title: 'Getting Started with React and TypeScript',
    slug: 'getting-started-react-typescript',
    excerpt: 'Learn how to set up a new React project with TypeScript for better type safety and developer experience.',
    content: `
# Getting Started with React and TypeScript

TypeScript has become the go-to choice for building robust React applications. In this guide, we'll explore how to set up a new project and leverage TypeScript's powerful features.

## Why TypeScript?

TypeScript brings static typing to JavaScript, offering several benefits:

- **Type Safety**: Catch errors at compile time rather than runtime
- **Better IDE Support**: Improved autocomplete and refactoring tools
- **Self-Documenting Code**: Types serve as inline documentation
- **Easier Refactoring**: Confidence when making changes to large codebases

## Setting Up Your Project

First, create a new React project with TypeScript:

\`\`\`bash
npx create-vite my-app --template react-ts
cd my-app
npm install
\`\`\`

## Basic Types in React

Here's an example of a typed component:

\`\`\`typescript
interface Props {
  name: string;
  age: number;
  isActive?: boolean;
}

const UserCard: React.FC<Props> = ({ name, age, isActive = true }) => {
  return (
    <div className={isActive ? 'active' : 'inactive'}>
      <h2>{name}</h2>
      <p>Age: {age}</p>
    </div>
  );
};
\`\`\`

## Conclusion

TypeScript adds a layer of safety and developer experience improvements that make it well worth the learning curve. Start with basic types and gradually explore more advanced features as you become comfortable.

Happy coding!
`,
    cover_image: null,
    published_at: '2024-01-15',
    tags: ['React', 'TypeScript', 'Tutorial'],
    created_at: '2024-01-15',
}

const BlogDetail = () => {
    const { slug } = useParams<{ slug: string }>()
    const [blog, setBlog] = useState<Blog | null>(null)
    const [loading, setLoading] = useState<boolean>(true)

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                if (slug) {
                    const data = await getBlogBySlug(slug)
                    setBlog(data)
                }
            } catch (_error) {
                console.log('API not connected, using fallback data')
                setBlog(defaultBlog)
            } finally {
                setLoading(false)
            }
        }

        fetchBlog()
    }, [slug])

    const formatDate = (dateString?: string): string => {
        if (!dateString) return ''
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    const estimateReadTime = (content?: string): string => {
        const wordsPerMinute = 200
        const words = content?.split(/\s+/).length || 0
        const minutes = Math.ceil(words / wordsPerMinute)
        return `${minutes} min read`
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
                <div className="w-12 h-12 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
            </div>
        )
    }

    if (!blog) {
        return (
            <div className="min-h-screen pt-24 flex flex-col items-center justify-center bg-[#0a0a0a]">
                <h1 className="text-2xl font-bold text-white mb-4">Blog not found</h1>
                <Link to="/blog" className="text-violet-400 hover:text-violet-300">
                    ← Back to all articles
                </Link>
            </div>
        )
    }

    return (
        <div className="min-h-screen pt-24 pb-16 bg-dots">
            <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back Link */}
                <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to all articles
                </Link>

                {/* Header */}
                <header className="mb-12">
                    {/* Tags */}
                    {blog.tags && blog.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                            {blog.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-3 py-1 text-sm rounded-lg bg-violet-500/20 text-violet-400"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Title */}
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                        {blog.title}
                    </h1>

                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-4 text-zinc-400">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(blog.published_at || blog.created_at)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{estimateReadTime(blog.content)}</span>
                        </div>
                    </div>
                </header>

                {/* Cover Image */}
                {blog.cover_image && (
                    <div className="mb-12 rounded-2xl overflow-hidden">
                        <img
                            src={blog.cover_image}
                            alt={blog.title}
                            className="w-full aspect-video object-cover"
                        />
                    </div>
                )}

                {/* Content */}
                <div className="prose prose-invert prose-lg max-w-none prose-headings:gradient-text prose-a:text-violet-400 prose-code:text-cyan-400 prose-pre:bg-[#111] prose-pre:border prose-pre:border-white/10 prose-blockquote:border-violet-500">
                    {/* Simple markdown-like rendering */}
                    {blog.content?.split('\n').map((line, idx) => {
                        if (line.startsWith('# ')) {
                            return <h1 key={idx} className="text-3xl font-bold gradient-text mt-8 mb-4">{line.substring(2)}</h1>
                        }
                        if (line.startsWith('## ')) {
                            return <h2 key={idx} className="text-2xl font-bold text-white mt-8 mb-4">{line.substring(3)}</h2>
                        }
                        if (line.startsWith('### ')) {
                            return <h3 key={idx} className="text-xl font-semibold text-white mt-6 mb-3">{line.substring(4)}</h3>
                        }
                        if (line.startsWith('```')) {
                            return null // Skip code block delimiters in simple rendering
                        }
                        if (line.startsWith('- ')) {
                            return <li key={idx} className="text-zinc-300 ml-4">{line.substring(2)}</li>
                        }
                        if (line.trim() === '') {
                            return <br key={idx} />
                        }
                        return <p key={idx} className="text-zinc-300 mb-4">{line}</p>
                    })}
                </div>

                {/* Share / Navigation */}
                <div className="mt-16 pt-8 border-t border-white/10">
                    <Link
                        to="/blog"
                        className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to all articles
                    </Link>
                </div>
            </article>
        </div>
    )
}

export default BlogDetail
