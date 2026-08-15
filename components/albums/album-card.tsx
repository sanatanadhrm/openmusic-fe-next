import { ListAlbums } from "@/types/album";
import Image from "next/image";

interface AlbumCardProps {
  album: ListAlbums;
}

export function AlbumCard({ album }: AlbumCardProps) {
  return (
    <div className="group relative flex flex-col bg-zinc-900/70 border border-zinc-800/80 rounded-2xl p-4 transition-all duration-300 hover:bg-zinc-850 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-950/20 hover:-translate-y-1">
      {/* Cover Image Container */}
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-zinc-800 mb-4">
        {album.coverUrl ? (
          <Image
            src={album.coverUrl}
            alt={album.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-900 to-indigo-950 text-zinc-400">
            <svg
              className="w-12 h-12 text-violet-400/60"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zm12 0c0 1.105-1.343 2-3 2s-3-.895-3-2 .895-2 3-2 3 .895 3 2zM9 10l12-3"
              />
            </svg>
          </div>
        )}

        {/* Hover Overlay Play Button */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-xs">
          <button
            className="w-12 h-12 rounded-full bg-violet-600 text-white flex items-center justify-center shadow-lg shadow-violet-600/40 transform scale-90 group-hover:scale-100 transition-transform duration-300 hover:bg-violet-500"
            aria-label={`Putar ${album.name}`}
          >
            <svg
              className="w-5 h-5 ml-0.5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>

        {/* Year Badge */}
        <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-zinc-300 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-white/10">
          {album.year}
        </div>
      </div>

      {/* Album Info */}
      <div className="flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-semibold text-white text-base leading-snug group-hover:text-violet-400 transition-colors line-clamp-1">
            {album.name}
          </h3>
          <p className="text-xs text-zinc-400 mt-1 flex items-center gap-1">
            <span>Album Studio</span>
            <span>&bull;</span>
            <span>{album.year}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
