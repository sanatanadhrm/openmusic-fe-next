import { ListSongs } from "@/types/song";

interface SongListProps {
  songs: ListSongs[];
}

/**
 * Utility untuk mengonversi durasi detik menjadi format mm:ss
 * Contoh: 215 detik => "03:35"
 */
function formatDuration(seconds?: number | null): string {
  if (!seconds || seconds <= 0) return "--:--";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

export function SongList({ songs }: SongListProps) {
  if (songs.length === 0) {
    return (
      <div className="text-center py-12 bg-zinc-900/40 rounded-xl border border-zinc-800/60">
        <p className="text-zinc-400 text-sm">Tidak ada lagu yang ditemukan.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto w-full rounded-2xl border border-zinc-800/80 bg-zinc-900/50 backdrop-blur-xs">
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="border-b border-zinc-800 text-xs font-semibold uppercase tracking-wider text-zinc-400 bg-zinc-900/80">
            <th className="py-3.5 px-4 w-12 text-center">#</th>
            <th className="py-3.5 px-4">Judul Lagu</th>
            <th className="py-3.5 px-4 hidden md:table-cell">Penyanyi / Band</th>
            <th className="py-3.5 px-4 hidden sm:table-cell">Genre</th>
            <th className="py-3.5 px-4 hidden lg:table-cell">Tahun</th>
            <th className="py-3.5 px-4 text-right pr-6">Durasi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800/60">
          {songs.map((song, index) => (
            <tr
              key={song.id}
              className="group hover:bg-zinc-800/60 transition-colors duration-150 cursor-pointer"
            >
              {/* Number / Play Action */}
              <td className="py-3.5 px-4 text-center font-medium text-zinc-500 group-hover:text-violet-400">
                <span className="group-hover:hidden">{index + 1}</span>
                <span className="hidden group-hover:inline-block">
                  &#9654;
                </span>
              </td>

              {/* Title & Mobile Artist info */}
              <td className="py-3.5 px-4">
                <div className="font-semibold text-white group-hover:text-violet-300 transition-colors">
                  {song.title}
                </div>
                <div className="text-xs text-zinc-400 md:hidden mt-0.5">
                  {song.performer} &bull; {song.genre}
                </div>
              </td>

              {/* Performer */}
              <td className="py-3.5 px-4 hidden md:table-cell text-zinc-300">
                {song.performer}
              </td>

              {/* Genre */}
              <td className="py-3.5 px-4 hidden sm:table-cell">
                <span className="inline-block px-2.5 py-0.5 text-xs rounded-full bg-violet-950/60 text-violet-300 border border-violet-800/40">
                  {song.genre}
                </span>
              </td>

              {/* Year */}
              <td className="py-3.5 px-4 hidden lg:table-cell text-zinc-400">
                {song.year}
              </td>

              {/* Duration (mm:ss) */}
              <td className="py-3.5 px-4 text-right pr-6 font-mono text-zinc-400 text-xs">
                {formatDuration(song.duration)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
