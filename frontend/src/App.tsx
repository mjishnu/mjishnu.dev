import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import BlogList from './pages/BlogList'
import BlogDetail from './pages/BlogDetail'
import './index.css'

function App() {
    return (
        <Router>
            <div className="min-h-screen flex flex-col bg-[#0a0a0a]">
                <Navbar />
                <main className="flex-1">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/blog" element={<BlogList />} />
                        <Route path="/blog/:slug" element={<BlogDetail />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    )
}

export default App
