export const Footer = () => {
    return (
        <footer className="border-t border-zinc-800 mt-20 py-8 px-6 text-center text-xs text-zinc-500">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <p>&copy; {new Date().getFullYear()} OpenMusic App. Built with Next.js App Router &amp; Tailwind CSS.</p>
                <div className="flex items-center gap-4 text-zinc-400">
                    <span>TypeScript</span>
                    <span>&bull;</span>
                    <span>App Router</span>
                    <span>&bull;</span>
                    <span>Tailwind v4</span>
                </div>
            </div>
        </footer>
    )
}