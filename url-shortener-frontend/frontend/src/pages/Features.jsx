import { motion } from "framer-motion"
import {
    ChevronLeft,
    Zap,
    ShieldCheck,
    BarChart3,
    MousePointer2,
    Share2,
    Link as LinkIcon,
    CheckCircle2,
    ArrowRight
} from "lucide-react"
import { Link } from "react-router-dom"

const Features = () => {
    const steps = [
        {
            number: "01",
            title: "Paste your URL",
            description: "Copy any long link from your browser and paste it into our simple input field. We support all valid URL formats.",
            icon: <MousePointer2 size={24} />
        },
        {
            number: "02",
            title: "Shorten Instantly",
            description: "Click the shorten button, and our high-performance engine will generate a unique, compressed link in milliseconds.",
            icon: <Zap size={24} />
        },
        {
            number: "03",
            title: "Copy & Share",
            description: "Use our one-click copy tool or the dedicated share menu to spread your link across WhatsApp, LinkedIn, or Twitter.",
            icon: <Share2 size={24} />
        }
    ]

    const highlights = [
        {
            icon: <ShieldCheck className="text-emerald-500" />,
            title: "Enterprise Security",
            description: "All links are processed with SSL encryption and protected against common web vulnerabilities."
        },
        {
            icon: <BarChart3 className="text-indigo-500" />,
            title: "Real-time Metrics",
            description: "Track your link performance with live analytics including click counts and geographic data."
        },
        {
            icon: <LinkIcon className="text-purple-500" />,
            title: "Clean Branding",
            description: "Replace messy, character-heavy URLs with professional, short codes that look great in any bio or post."
        }
    ]

    return (
        <div className="min-h-screen bg-[#0a0a0b] text-white selection:bg-indigo-500/30 font-sans relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[120px] -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-[120px] translate-y-1/2"></div>

            <nav className="relative z-10 p-6 flex items-center justify-between max-w-7xl mx-auto">
                <Link to="/" className="group flex items-center gap-2 text-zinc-400 hover:text-white transition-colors duration-300">
                    <div className="p-2 rounded-xl bg-zinc-900 group-hover:bg-zinc-800 border border-zinc-800 group-hover:border-zinc-700 transition-all duration-300">
                        <ChevronLeft size={18} />
                    </div>
                    <span className="font-medium">Go back</span>
                </Link>
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/20">
                        <CheckCircle2 size={16} />
                    </div>
                    <span className="font-bold tracking-tight">Features</span>
                </div>
            </nav>

            <main className="relative z-10 max-w-6xl mx-auto px-6 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-24"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-semibold mb-6">
                        <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                        Discover the Power of Simplicity
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight">
                        How it works. <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400">Pure and Simple.</span>
                    </h1>
                    <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                        We've stripped away the complexity of URL management. No fluff, just speed and reliability.
                    </p>
                </motion.div>

                {/* Steps Section */}
                <section className="grid md:grid-cols-3 gap-12 mb-32 relative">
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent -translate-y-1/2 z-0"></div>
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="relative z-10 bg-zinc-900/40 backdrop-blur-sm border border-zinc-800 p-8 rounded-[2.5rem] hover:border-zinc-700 transition-all group"
                        >
                            <div className="flex items-start justify-between mb-8">
                                <div className="w-14 h-14 bg-white/5 border border-zinc-800 rounded-2xl flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform duration-300">
                                    {step.icon}
                                </div>
                                <span className="text-5xl font-black text-white/5 group-hover:text-white/10 transition-colors uppercase tracking-widest">{step.number}</span>
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                            <p className="text-zinc-500 leading-relaxed italic line-clamp-3 group-hover:line-clamp-none transition-all">
                                "{step.description}"
                            </p>
                        </motion.div>
                    ))}
                </section>

                {/* Feature Grid */}
                <section className="pt-20 border-t border-zinc-900">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4 tracking-tight">Core Capabilities</h2>
                        <p className="text-zinc-500 max-w-lg mx-auto">Everything you need to manage your digital presence effectively.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {highlights.map((item, i) => (
                            <div key={i} className="flex gap-6 p-6 rounded-3xl hover:bg-zinc-900/50 transition-colors border border-transparent hover:border-zinc-800 group">
                                <div className="mt-1 group-hover:scale-110 transition-transform">
                                    {item.icon}
                                </div>
                                <div>
                                    <h4 className="font-bold mb-2 text-lg">{item.title}</h4>
                                    <p className="text-zinc-500 leading-relaxed text-sm">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-32 p-12 md:p-20 rounded-[3rem] bg-gradient-to-br from-indigo-600 to-purple-700 relative overflow-hidden text-center group"
                >
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl font-black mb-8 tracking-tight">Ready to simplify your links?</h2>
                        <Link
                            to="/shortener"
                            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-black font-bold text-xl rounded-2xl hover:bg-zinc-100 hover:scale-105 active:scale-95 transition-all shadow-2xl"
                        >
                            Start Shortening Now
                            <ArrowRight size={20} />
                        </Link>
                    </div>
                </motion.div>
            </main>

            <footer className="relative z-10 border-t border-zinc-900 pt-16 pb-12">
                <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8 text-zinc-500 text-sm font-medium">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} />
                        <span>© 2026 Shorten.it Platform</span>
                    </div>
                    <div className="flex items-center gap-8">
                        <Link to="/api" className="hover:text-zinc-300 transition-colors">Developer Portal</Link>
                        <Link to="/shortener" className="hover:text-zinc-300 transition-colors">Our Tool</Link>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Features
