'use client'
import { logoutAction } from "@/action/auth-action"
import { removeUserLogin } from "@/redux/slices/user-login-slice"
import { RootState } from "@/redux/store"
import { redirect } from "next/navigation"
import { useDispatch, useSelector } from "react-redux"

export const Header = () => {
    const { username } = useSelector((state: RootState) => state.userLogin)
    const dispatch = useDispatch()
    const handleSignOut = async () => {
        await logoutAction()
        dispatch(removeUserLogin())
        redirect('/login')
    }
    return (
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/70 border-b border-zinc-800/80 px-6 py-4">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-600/30">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                        </svg>
                    </div>
                    <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white via-zinc-200 to-violet-400 bg-clip-text text-transparent">
                        OpenMusic
                    </span>
                </div>

                {/* Search Input */}
                <div className="relative ">
                    <div className="flex flex-row gap-x-5 justify-between items-center">
                        <span className="text-white text-center">
                            {`Hello ${username ? username : "Guest"} `}
                        </span>
                        <button onClick={handleSignOut} className="text-white bg-red-600 hover:bg-red-700 transition-all px-2 py-1 rounded-md cursor-pointer">
                            Sign Out
                        </button>
                    </div>
                </div>
                {/* <div className="relative w-64 sm:w-80">
                    <input
                type="text"
                placeholder="Cari album, lagu, penyanyi..."
                value={searchQuery}
                onChange={(e) => {
                    setSearchQuery(e.target.value);
                    handleSearch(e.target.value, "albums");
                }}
                className="w-full bg-zinc-900/90 border border-zinc-800 rounded-full py-2 pl-10 pr-4 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all"
            />
                    <svg
                        className="w-4 h-4 text-zinc-500 absolute left-3.5 top-2.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div> */}
            </div>
        </header>
    )
}