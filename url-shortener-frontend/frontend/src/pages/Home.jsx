import { useNavigate, Link } from "react-router-dom"
import { motion } from "framer-motion"
import { useAuth } from "../context/AuthContext"
import {
  Link as LinkIcon,
  ArrowRight,
  Zap,
  Shield,
  BarChart3,
  Globe2,
  MousePointerClick,
  Monitor,
  LogOut
} from "lucide-react"

function Home() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const features = [
    {
      icon: <LinkIcon className="text-indigo-400" />,
      title: "URL Shortener",
      description: "Create sleek, professional short links in one click.",
      path: "/shortener",
      active: true
    },
    {
      icon: <Zap className="text-amber-400" />,
      title: "Fast Redirects",
      description: "Optimized routing for lightning-fast redirection worldwide.",
      path: "#",
      active: false
    },
    {
      icon: <BarChart3 className="text-emerald-400" />,
      title: "Live Analytics",
      description: "Detailed insights into who is clicking your links and when.",
      path: "#",
      active: false
    }
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white selection:bg-indigo-500/30 overflow-hidden font-sans">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] translate-y-1/2"></div>

      <nav className="relative z-10 flex items-center justify-between px-8 py-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <LinkIcon size={20} />
          </div>
          <span className="text-xl font-bold tracking-tight">Shorten.it</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <Link to="/features" className="hover:text-white transition-colors">Features</Link>
          <a href="#" className="hover:text-white transition-colors">Pricing</a>
          <Link to="/api" className="hover:text-white transition-colors">API</Link>
          {user ? (
            <button
              onClick={logout}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all text-white"
            >
              <LogOut size={16} />
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="px-5 py-2.5 rounded-full bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all text-white"
            >
              Sign In
            </Link>
          )}
        </div>
      </nav>

      <main className="relative z-10 pt-20 pb-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-semibold mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              New: Real-time link analytics now live
            </div>

            <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight leading-[1.1]">
              Powerful tools for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-[length:200%_auto] animate-gradient">modern teams.</span>
            </h1>

            <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              Experience the next generation of link management. Beautiful, fast, and feature-rich tools designed for performance.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24">
              <button
                onClick={() => navigate("/shortener")}
                className="group w-full sm:w-auto px-8 py-5 rounded-2xl bg-white text-black font-bold text-lg hover:bg-zinc-200 transition-all flex items-center justify-center gap-2"
              >
                Get Started Free
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => navigate("/demo")}
                className="w-full sm:w-auto px-8 py-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 font-bold text-lg transition-all"
              >
                View Demo
              </button>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onClick={() => feature.path !== "#" && navigate(feature.path)}
                className={`group p-8 rounded-[2rem] border transition-all duration-300 ${feature.active
                  ? "bg-zinc-900/50 border-zinc-800 hover:border-indigo-500/50 hover:bg-zinc-900 cursor-pointer"
                  : "bg-zinc-950/30 border-zinc-900 opacity-60"
                  }`}
              >
                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-zinc-800 transition-all duration-300 shadow-xl">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-zinc-500 leading-relaxed mb-6">
                  {feature.description}
                </p>
                {feature.active ? (
                  <div className="flex items-center gap-2 text-indigo-400 text-sm font-bold">
                    Launch Tool <ArrowRight size={14} />
                  </div>
                ) : (
                  <div className="inline-block px-3 py-1 rounded-full bg-zinc-900 text-zinc-600 text-xs font-bold uppercase tracking-wider">
                    Coming Soon
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <footer className="relative z-10 border-t border-zinc-900 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center">
              <LinkIcon size={16} />
            </div>
            <span className="text-sm font-bold text-zinc-500">© 2026 Shorten.it Platform</span>
          </div>

          <div className="flex items-center gap-8 text-sm text-zinc-500 font-medium">
            <a href="#" className="hover:text-zinc-300">Privacy</a>
            <a href="#" className="hover:text-zinc-300">Terms</a>
            <a href="#" className="hover:text-zinc-300">Contact</a>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 8s linear infinite;
        }
      `}} />
    </div>
  )
}

export default Home

