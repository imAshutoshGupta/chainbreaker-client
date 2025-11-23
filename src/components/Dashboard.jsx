import { useState } from 'react'
import { supabase } from '../config/supabaseClient'
import { motion } from 'framer-motion'
import { 
  LayoutDashboard, 
  User, 
  LogOut, 
  Database, 
  AlertCircle,
  Server,
  Loader2
} from 'lucide-react'

export default function Dashboard({ session }) {
  const [backendData, setBackendData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchBackendProfile = async () => {
    setLoading(true)
    setError(null)
    try {
      const { access_token } = session
      // Using 127.0.0.1 for Mac compatibility
      const response = await fetch('http://127.0.0.1:4000/api/users/profile', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${access_token}`
        }
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Failed to fetch')
      
      // Simulate a small delay for the "loading" feel of a real app
      setTimeout(() => {
        setBackendData(data)
        setLoading(false)
      }, 600)
      
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Sidebar - Minimal */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col fixed h-full z-10">
        <div className="p-6">
          <div className="flex items-center gap-3 text-brand-600 font-bold text-xl tracking-tight">
            <div className="h-8 w-8 bg-brand-500 rounded-lg flex items-center justify-center text-white text-sm shadow-md shadow-brand-500/20">S</div>
            SaaS Kit
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 mt-4">
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-gray-900 bg-gray-100 rounded-lg text-sm font-medium">
            <LayoutDashboard size={18} />
            Overview
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-lg text-sm font-medium transition-colors">
            <User size={18} />
            Profile
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-gray-500 hover:bg-gray-50 hover:text-gray-900 rounded-lg text-sm font-medium transition-colors">
            <Database size={18} />
            Data Sources
          </a>
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={() => supabase.auth.signOut()}
            className="flex items-center gap-3 px-3 py-2 w-full text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium transition-colors"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:ml-64">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Welcome back, {session.user.email}</p>
          </div>
          <div className="h-10 w-10 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center font-bold border border-brand-100 shadow-sm">
            {session.user.email[0].toUpperCase()}
          </div>
        </header>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Card 1: The Connection Test */}
          <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-6 relative overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-lg">
                  <Server size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Backend Connection</h3>
                  <p className="text-xs text-gray-500">Test Express API Link</p>
                </div>
              </div>
              <div className={`h-2.5 w-2.5 rounded-full ring-4 ring-opacity-20 ${backendData ? 'bg-emerald-500 ring-emerald-500' : 'bg-gray-300 ring-gray-300'}`}></div>
            </div>

            <p className="text-gray-600 text-sm mb-8 leading-relaxed">
              This card verifies that your React Frontend can securely talk to your Express Backend using the Supabase JWT.
            </p>

            <button 
              onClick={fetchBackendProfile}
              disabled={loading}
              className="w-full py-2.5 bg-white border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all active:scale-[0.98] flex items-center justify-center gap-2 shadow-sm"
            >
              {loading ? <Loader2 className="animate-spin text-brand-600" size={18} /> : <Database size={18} />}
              {loading ? 'Fetching Data...' : 'Fetch User Profile'}
            </button>
          </div>

          {/* Card 2: The Data Display */}
          <div className="bg-[#0f172a] text-slate-300 rounded-xl p-6 shadow-lg border border-slate-800 font-mono text-sm relative">
             <div className="flex items-center gap-2 mb-6 border-b border-slate-800 pb-4">
              <div className="h-3 w-3 rounded-full bg-red-500/80"></div>
              <div className="h-3 w-3 rounded-full bg-amber-500/80"></div>
              <div className="h-3 w-3 rounded-full bg-emerald-500/80"></div>
              <span className="ml-auto text-xs text-slate-500">response.json</span>
            </div>
            
            <div className="h-48 overflow-y-auto custom-scrollbar">
              {error && (
                <div className="flex items-center gap-2 text-red-400 bg-red-400/10 p-3 rounded-lg border border-red-400/20">
                  <AlertCircle size={16} />
                  <span>Error: {error}</span>
                </div>
              )}
              
              {!backendData && !error && !loading && (
                <div className="text-slate-600 italic mt-12 text-center">
                  // Waiting for request...<br />
                  // Click "Fetch User Profile"
                </div>
              )}

              {loading && (
                <div className="text-brand-400 space-y-2">
                  <div className="flex items-center gap-2"><Loader2 size={12} className="animate-spin"/> Initiating handshake...</div>
                  <div>{'>'} Verifying JWT token...</div>
                  <div>{'>'} Downloading packet...</div>
                </div>
              )}

              {backendData && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="space-y-1"
                >
                  <span className="text-purple-400">const</span> <span className="text-yellow-100">profile</span> <span className="text-slate-500">=</span> <span className="text-emerald-400">{JSON.stringify(backendData, null, 2)}</span>;
                </motion.div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}