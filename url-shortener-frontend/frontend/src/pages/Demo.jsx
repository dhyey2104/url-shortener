import { motion } from "framer-motion"
import { ArrowLeft, Play, Info } from "lucide-react"
import { useNavigate } from "react-router-dom"

function Demo() {
    const navigate = useNavigate()

    // Configuration: Update this URL with your screen recording after you have it
    const DEMO_VIDEO_URL = "https://www.w3schools.com/html/mov_bbb.mp4"

    return (
        <div className="min-h-screen bg-[#0a0a0b] text-white selection:bg-indigo-500/30 overflow-hidden font-sans flex flex-col">
            {/* Background decoration */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] translate-y-1/2 pointer-events-none"></div>

            {/* Nav */}
            <nav className="relative z-10 flex items-center justify-between px-8 py-8 max-w-7xl mx-auto w-full">
                <button
                    onClick={() => navigate("/")}
                    className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
                >
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium">Back to Home</span>
                </button>
                <div className="flex items-center gap-2">
                    <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">Platform Demo</span>
                </div>
            </nav>

            {/* Main Content */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12">
                <div className="max-w-5xl w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
                            See <span className="text-indigo-400">Shorten.it</span> in Action
                        </h1>
                        <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
                            Learn how to shorten links, track analytics, and manage your URLs with our modern platform.
                        </p>
                    </motion.div>

                    {/* Video Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative aspect-video w-full rounded-[2rem] overflow-hidden border border-zinc-800 bg-zinc-900/50 shadow-2xl group"
                    >
                        <video
                            controls
                            className="w-full h-full object-cover"
                            poster="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop"
                        >
                            <source src={DEMO_VIDEO_URL} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>

                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/20 to-transparent"></div>
                    </motion.div>

                    {/* Features Highlight */}
                    <div className="grid md:grid-cols-2 gap-6 mt-12">
                        <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex gap-4">
                            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center flex-shrink-0 text-indigo-400">
                                <Play size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg mb-1">Quick Start Guide</h4>
                                <p className="text-zinc-500 text-sm italic">"Soon to be replaced with my screen recording"</p>
                            </div>
                        </div>
                        <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex gap-4">
                            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0 text-purple-400">
                                <Info size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg mb-1">Configuration Tip</h4>
                                <p className="text-zinc-500 text-sm">Update the <code>DEMO_VIDEO_URL</code> constant in <code>Demo.jsx</code> to swap this video.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer Space */}
            <footer className="h-16"></footer>
        </div>
    )
}

export default Demo
