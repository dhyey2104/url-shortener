import { motion } from "framer-motion"
import { ChevronLeft, Code, Link as LinkIcon, Shield, Zap, Globe, Copy, Check } from "lucide-react"
import { Link } from "react-router-dom"
import { useState } from "react"

const ApiDocs = () => {
    const [copied, setCopied] = useState(false)

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const endpoints = [
        {
            method: "POST",
            path: "/shorten",
            description: "Create a new shortened URL.",
            requestBody: `{
  "original_url": "https://example.com/very-long-url"
}`,
            response: `{
  "short_url": "http://localhost:8005/abc123"
}`
        },
        {
            method: "GET",
            path: "/{short_code}",
            description: "Redirect to the original long URL.",
            response: "301 Redirect"
        }
    ]

    return (
        <div className="min-h-screen bg-[#0a0a0b] text-white selection:bg-indigo-500/30 font-sans relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] -translate-y-1/2"></div>

            <nav className="relative z-10 p-6 flex items-center justify-between max-w-7xl mx-auto">
                <Link to="/" className="group flex items-center gap-2 text-zinc-400 hover:text-white transition-colors duration-300">
                    <div className="p-2 rounded-xl bg-zinc-900 group-hover:bg-zinc-800 border border-zinc-800 group-hover:border-zinc-700 transition-all duration-300">
                        <ChevronLeft size={18} />
                    </div>
                    <span className="font-medium">Home</span>
                </Link>
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                        <Code size={16} />
                    </div>
                    <span className="font-bold">API Docs</span>
                </div>
            </nav>

            <main className="relative z-10 max-w-4xl mx-auto px-6 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-semibold mb-6">
                        <Globe size={12} className="text-emerald-500" />
                        Base URL: http://localhost:8005
                    </div>

                    <h1 className="text-5xl font-bold mb-6 tracking-tight">API Documentation</h1>
                    <p className="text-xl text-zinc-400 mb-12 leading-relaxed max-w-2xl">
                        Integrate our powerful URL shortening service directly into your applications with our simple REST API.
                    </p>

                    <div className="space-y-12">
                        {endpoints.map((endpoint, i) => (
                            <div key={i} className="group relative">
                                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                                <div className="relative bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl">
                                    <div className="flex flex-wrap items-center gap-4 mb-6">
                                        <span className={`px-3 py-1 rounded-lg text-xs font-bold ${endpoint.method === "POST" ? "bg-emerald-500/20 text-emerald-400" : "bg-indigo-500/20 text-indigo-400"
                                            }`}>
                                            {endpoint.method}
                                        </span>
                                        <span className="font-mono text-lg text-white">{endpoint.path}</span>
                                    </div>

                                    <p className="text-zinc-400 mb-8">{endpoint.description}</p>

                                    {endpoint.requestBody && (
                                        <div className="mb-6">
                                            <div className="flex items-center justify-between mb-3">
                                                <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Request Body</span>
                                                <button
                                                    onClick={() => copyToClipboard(endpoint.requestBody)}
                                                    className="p-1.5 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-500 hover:text-white"
                                                >
                                                    {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                                </button>
                                            </div>
                                            <pre className="p-4 bg-black rounded-xl border border-zinc-800 text-sm overflow-x-auto text-zinc-300 font-mono">
                                                <code>{endpoint.requestBody}</code>
                                            </pre>
                                        </div>
                                    )}

                                    <div>
                                        <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 block">Example Response</span>
                                        <pre className="p-4 bg-black rounded-xl border border-zinc-800 text-sm overflow-x-auto text-zinc-300 font-mono">
                                            <code>{endpoint.response}</code>
                                        </pre>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-20 p-8 rounded-[2rem] bg-indigo-500/5 border border-indigo-500/10">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-400">
                                <Shield size={24} />
                            </div>
                            <h3 className="text-xl font-bold">Rate Limiting</h3>
                        </div>
                        <p className="text-zinc-400 leading-relaxed">
                            Standard API requests are limited to 10 requests per minute to ensure service stability.
                            Need higher limits? <a href="#" className="text-indigo-400 hover:underline">Contact our sales team</a> for an enterprise API key.
                        </p>
                    </div>
                </motion.div>
            </main>
        </div>
    )
}

export default ApiDocs
