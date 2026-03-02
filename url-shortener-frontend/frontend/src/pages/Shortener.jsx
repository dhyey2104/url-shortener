import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Link as LinkIcon,
  Copy,
  Check,
  ChevronLeft,
  Loader2,
  AlertCircle,
  Share2,
  Globe,
  ShieldCheck,
  Twitter,
  Linkedin,
  MessageCircle,
  MoreHorizontal
} from "lucide-react"
import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { LogOut } from "lucide-react"
import { shortenUrl } from "../services/api"
import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

function cn(...inputs) {
  return twMerge(clsx(inputs))
}

function Shortener() {
  const { user, logout } = useAuth()
  const [url, setUrl] = useState("")
  const [shortUrl, setShortUrl] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [showShareMenu, setShowShareMenu] = useState(false)
  const menuRef = useRef(null)

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowShareMenu(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleShorten = async () => {
    if (!url) {
      setError("Please enter a valid URL")
      return
    }

    try {
      setLoading(true)
      setError("")
      setShortUrl("")

      const data = await shortenUrl(url)
      setShortUrl(data.short_url)

    } catch (err) {
      if (err.response) {
        if (err.response.status === 401) {
          logout()
          return
        }
        if (err.response.status === 429) {
          setError("Rate limit exceeded. Please try again later.")
        } else if (err.response.status === 400) {
          setError("Invalid URL provided. Please check and try again.")
        } else {
          setError("Something went wrong on our end. Please try again.")
        }
      } else {
        setError("Unable to connect to server. Is the backend running?")
      }
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = async (text = shortUrl) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy!", err)
    }
  }

  const shareOptions = [
    {
      name: "WhatsApp",
      icon: <MessageCircle className="text-emerald-500" size={18} />,
      onClick: () => window.open(`https://wa.me/?text=${encodeURIComponent(shortUrl)}`, '_blank'),
      color: "hover:bg-emerald-500/10"
    },
    {
      name: "Twitter",
      icon: <Twitter className="text-sky-500" size={18} />,
      onClick: () => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(shortUrl)}`, '_blank'),
      color: "hover:bg-sky-500/10"
    },
    {
      name: "LinkedIn",
      icon: <Linkedin className="text-blue-600" size={18} />,
      onClick: () => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shortUrl)}`, '_blank'),
      color: "hover:bg-blue-600/10"
    }
  ]

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Shortened URL',
          text: 'Check out this link!',
          url: shortUrl,
        })
      } catch (err) {
        if (err.name !== 'AbortError') console.error('Error sharing:', err)
      }
    } else {
      setShowShareMenu(!showShareMenu)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0a0a0b] font-sans selection:bg-indigo-500/30">
      {/* Background Orbs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob pointer-events-none"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000 pointer-events-none"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000 pointer-events-none"></div>

      {/* Navigation */}
      <nav className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-50">
        <Link to="/" className="group flex items-center gap-2 text-zinc-400 hover:text-white transition-colors duration-300">
          <div className="p-2 rounded-xl bg-zinc-900 group-hover:bg-zinc-800 border border-zinc-800 group-hover:border-zinc-700 transition-all duration-300">
            <ChevronLeft size={18} />
          </div>
          <span className="font-medium">Go back</span>
        </Link>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/50 border border-zinc-800/50 backdrop-blur-sm">
            <ShieldCheck size={14} className="text-emerald-500" />
            <span className="text-xs font-semibold text-zinc-400 text-nowrap">Secure Service</span>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all text-white text-sm font-bold shadow-xl"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </nav>

      <div className="relative flex flex-col items-center justify-center min-h-screen px-6 py-20 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-2xl"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-4"
            >
              <LinkIcon size={18} />
              <span className="text-sm font-semibold tracking-wide uppercase">URL Shortener</span>
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              Simplify your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">digital presence</span>
            </h1>
            <p className="text-zinc-400 text-lg max-w-md mx-auto">
              Transform long, complex URLs into clean, manageable links in seconds.
            </p>
          </div>

          {/* Main Card */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
            <div className="relative bg-zinc-900/80 backdrop-blur-xl p-8 md:p-10 rounded-3xl border border-zinc-800 shadow-2xl">

              <div className="space-y-6">
                <div className="relative">
                  <div className={cn(
                    "relative flex items-center transition-all duration-300 rounded-2xl border-2",
                    isFocused ? "border-indigo-500 bg-zinc-900 shadow-[0_0_20px_rgba(79,70,229,0.15)]" : "border-zinc-800 bg-zinc-950"
                  )}>
                    <div className="pl-4 text-zinc-500">
                      <Globe size={20} />
                    </div>
                    <input
                      type="url"
                      placeholder="https://example.com/very-long-url-path..."
                      value={url}
                      onFocus={() => setIsFocused(true)}
                      onBlur={() => setIsFocused(false)}
                      onChange={(e) => setUrl(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleShorten()}
                      className="w-full bg-transparent p-4 text-white focus:outline-none placeholder:text-zinc-600 font-medium"
                    />
                  </div>
                </div>

                <button
                  onClick={handleShorten}
                  disabled={loading}
                  className="relative w-full group overflow-hidden bg-white text-black py-4 rounded-2xl font-bold text-lg hover:scale-[1.01] active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:hover:scale-100"
                >
                  <div className="relative flex items-center justify-center gap-2">
                    {loading ? (
                      <Loader2 className="animate-spin" size={20} />
                    ) : (
                      <>Shorten Link</>
                    )}
                  </div>
                </button>

                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400"
                    >
                      <AlertCircle size={20} />
                      <p className="text-sm font-medium">{error}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {shortUrl && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-10 pt-8 border-t border-zinc-800/50"
                    >
                      <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3 block">Your New Link</label>
                      <div className="flex flex-col md:flex-row gap-3">
                        <div className="flex-grow p-4 bg-zinc-950 border border-zinc-800 rounded-2xl text-indigo-400 font-mono font-medium truncate">
                          {shortUrl}
                        </div>
                        <div className="flex gap-2 relative" ref={menuRef}>
                          <button
                            onClick={() => copyToClipboard()}
                            className={cn(
                              "flex items-center justify-center gap-2 px-6 py-4 rounded-2xl transition-all duration-300 font-bold min-w-[140px]",
                              copied ? "bg-emerald-500/20 text-emerald-500 border border-emerald-500/30" : "bg-white/5 hover:bg-white/10 text-white border border-zinc-800"
                            )}
                          >
                            {copied ? (
                              <><Check size={18} /> Copied</>
                            ) : (
                              <><Copy size={18} /> Copy</>
                            )}
                          </button>

                          <div className="relative">
                            <button
                              onClick={handleNativeShare}
                              className="p-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl border border-zinc-800 transition-all duration-300"
                              title="Share"
                            >
                              <Share2 size={20} />
                            </button>

                            <AnimatePresence>
                              {showShareMenu && (
                                <motion.div
                                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                  animate={{ opacity: 1, scale: 1, y: 0 }}
                                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                  className="absolute right-0 bottom-full mb-4 w-48 bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl z-50 p-2"
                                >
                                  <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-3 py-2">Share to</div>
                                  {shareOptions.map((option) => (
                                    <button
                                      key={option.name}
                                      onClick={() => {
                                        option.onClick()
                                        setShowShareMenu(false)
                                      }}
                                      className={cn(
                                        "w-full flex items-center gap-3 px-3 py-3 text-sm font-medium text-zinc-300 transition-colors rounded-xl",
                                        option.color
                                      )}
                                    >
                                      {option.icon}
                                      {option.name}
                                    </button>
                                  ))}
                                  <div className="h-px bg-zinc-800 my-1 mx-2"></div>
                                  <button
                                    onClick={() => {
                                      copyToClipboard()
                                      setShowShareMenu(false)
                                    }}
                                    className="w-full flex items-center gap-3 px-3 py-3 text-sm font-medium text-zinc-300 hover:bg-white/10 transition-colors rounded-xl"
                                  >
                                    <Copy size={18} className="text-zinc-500" />
                                    Copy Link
                                  </button>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 px-4 md:px-0">
            {[
              { icon: LinkIcon, title: "Custom Codes", desc: "Choose your unique slug for better branding." },
              { icon: ShieldCheck, title: "Secure Links", desc: "All shortened URLs are protected by SSL." },
              { icon: Check, title: "Built-in Analytics", desc: "Track performance and link engagement." }
            ].map((feature, i) => (
              <div key={i} className="group p-6 rounded-3xl bg-zinc-900/40 border border-zinc-800/50 hover:border-zinc-700 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon size={20} />
                </div>
                <h3 className="text-white font-bold mb-1 tracking-tight">{feature.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}} />
    </div>
  )
}

export default Shortener

