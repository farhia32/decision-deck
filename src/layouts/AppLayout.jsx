import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Layers, Plus, LayoutDashboard, Compass, FolderOpen, Users, UserRound } from 'lucide-react'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, onSnapshot } from 'firebase/firestore'
import { auth, db } from '../firebase/firebase'

function AppLayout({ children }) {
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        let unsubscribeProfile = null

        const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
            if (unsubscribeProfile) unsubscribeProfile()

            if (!currentUser) {
                setProfile(null)
                setLoading(false)
                navigate('/login', { replace: true })
                return
            }

            setProfile({
                displayName: currentUser.displayName || 'User',
                photoURL: currentUser.photoURL || ''
            })

            unsubscribeProfile = onSnapshot(
                doc(db, 'users', currentUser.uid),
                (userDoc) => {
                    if (userDoc.exists()) {
                        const data = userDoc.data()
                        setProfile({
                            displayName: data.displayName || currentUser.displayName || 'User',
                            photoURL: data.photoURL || currentUser.photoURL || ''
                        })
                    }
                    setLoading(false)
                },
                (error) => {
                    console.error('Error loading profile:', error)
                    setLoading(false)
                }
            )
        })

        return () => {
            unsubscribeAuth()
            if (unsubscribeProfile) unsubscribeProfile()
        }
    }, [navigate])

    const navClass = ({ isActive }) => `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'}`

    const ProfileLink = () => (
        <Link to="/profile" className="flex items-center gap-3 rounded-lg border-t border-slate-200 px-2 pt-5 transition hover:bg-slate-50">
            {profile?.photoURL ? (
                <img src={profile.photoURL} alt="Profile" className="h-10 w-10 rounded-full object-cover" />
            ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                    <UserRound size={22} />
                </div>
            )}
            <span className="truncate text-sm font-semibold text-slate-800">{profile?.displayName || 'User'}</span>
        </Link>
    )

    if (loading) {
        return <div className="flex min-h-screen items-center justify-center text-slate-500">Loading your workspace...</div>
    }

    return (
        <div className="min-h-screen bg-slate-50 lg:flex">
            <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-r border-slate-200 bg-white px-6 py-8 lg:flex">
                <Link to="/" className="mb-10 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white"><Layers size={24} /></div>
                    <span className="text-xl font-bold text-slate-900">DecisionDeck</span>
                </Link>

                <Link to="/create-room" className="mb-8 flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700">
                    <Plus size={19} /> Create Decision
                </Link>

                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Workspace</p>

                <nav className="space-y-2">
                    <NavLink to="/dashboard" className={navClass}><LayoutDashboard size={19} /> Dashboard</NavLink>
                    <NavLink to="/discover-rooms" className={navClass}><Compass size={19} /> Discover Rooms</NavLink>
                    <NavLink to="/my-rooms" className={navClass}><FolderOpen size={19} /> My Rooms</NavLink>
                    <NavLink to="/joined-rooms" className={navClass}><Users size={19} /> Joined Rooms</NavLink>
                </nav>

                <div className="mt-auto">
                    <ProfileLink />
                </div>
            </aside>

            <div className="min-w-0 flex-1">
                <header className="border-b border-slate-200 bg-white px-5 py-4 lg:hidden">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white"><Layers size={22} /></div>
                        <span className="text-xl font-bold text-slate-900">DecisionDeck</span>
                    </Link>

                    <div className="mt-4">
                        <ProfileLink />
                    </div>

                    <nav className="mt-4 flex gap-5 overflow-x-auto text-sm font-medium">
                        <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'whitespace-nowrap text-indigo-600' : 'whitespace-nowrap text-slate-600'}>Dashboard</NavLink>
                        <NavLink to="/discover-rooms" className={({ isActive }) => isActive ? 'whitespace-nowrap text-indigo-600' : 'whitespace-nowrap text-slate-600'}>Discover</NavLink>
                        <NavLink to="/my-rooms" className={({ isActive }) => isActive ? 'whitespace-nowrap text-indigo-600' : 'whitespace-nowrap text-slate-600'}>My Rooms</NavLink>
                        <NavLink to="/joined-rooms" className={({ isActive }) => isActive ? 'whitespace-nowrap text-indigo-600' : 'whitespace-nowrap text-slate-600'}>Joined Rooms</NavLink>
                    </nav>
                </header>

                <main className="min-h-screen">{children}</main>
            </div>
        </div>
    )
}

export default AppLayout
