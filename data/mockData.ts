import { ListAlbums } from "@/types/album";
import { ListSongs } from "@/types/song";

export const MOCK_ALBUMS: ListAlbums[] = [
  {
    id: "album-1",
    name: "Midnight Resonance",
    year: 2024,
    coverUrl: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "album-2",
    name: "Neon Horizons",
    year: 2023,
    coverUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "album-3",
    name: "Echoes of Eternity",
    year: 2022,
    coverUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "album-4",
    name: "Acoustic Sunset",
    year: 2021,
    coverUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "album-5",
    name: "Cybernetic Pulse",
    year: 2024,
    coverUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "album-6",
    name: "Velvet Symphony",
    year: 2020,
    coverUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "album-7",
    name: "Solaris Melodies",
    year: 2023,
    coverUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "album-8",
    name: "Celestial Odyssey",
    year: 2025,
    coverUrl: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=600&auto=format&fit=crop",
  },
];

export const MOCK_SONGS: ListSongs[] = [
  {
    id: "song-1",
    title: "Starlight Drift",
    year: 2024,
    performer: "Lunar Eclipse",
    genre: "Synthwave",
    duration: 215, // 03:35
    albumId: "album-1",
  },
  {
    id: "song-2",
    title: "Midnight Drive",
    year: 2024,
    performer: "Lunar Eclipse",
    genre: "Synthwave",
    duration: 254, // 04:14
    albumId: "album-1",
  },
  {
    id: "song-3",
    title: "Cybernetic Dream",
    year: 2023,
    performer: "Neon Vector",
    genre: "Electronic",
    duration: 198, // 03:18
    albumId: "album-2",
  },
  {
    id: "song-4",
    title: "Electric Pulse",
    year: 2023,
    performer: "Neon Vector",
    genre: "Electronic",
    duration: 280, // 04:40
    albumId: "album-2",
  },
  {
    id: "song-5",
    title: "Timeless Echo",
    year: 2022,
    performer: "The Solitude Orchestra",
    genre: "Ambient",
    duration: 330, // 05:30
    albumId: "album-3",
  },
  {
    id: "song-6",
    title: "Silent Horizon",
    year: 2022,
    performer: "The Solitude Orchestra",
    genre: "Ambient",
    duration: 242, // 04:02
    albumId: "album-3",
  },
  {
    id: "song-7",
    title: "Golden Hour Serenade",
    year: 2021,
    performer: "Clara Vance",
    genre: "Acoustic Pop",
    duration: 185, // 03:05
    albumId: "album-4",
  },
  {
    id: "song-8",
    title: "Whispers in the Wind",
    year: 2021,
    performer: "Clara Vance",
    genre: "Acoustic Pop",
    duration: 210, // 03:30
    albumId: "album-4",
  },
  {
    id: "song-9",
    title: "Digital Awakening",
    year: 2024,
    performer: "Future Tech",
    genre: "Cyberpunk",
    duration: 265, // 04:25
    albumId: "album-5",
  },
  {
    id: "song-10",
    title: "Smooth Satin",
    year: 2020,
    performer: "Jazz Ensemble Trio",
    genre: "Jazz",
    duration: 312, // 05:12
    albumId: "album-6",
  },
  {
    id: "song-11",
    title: "Sunflare Dance",
    year: 2023,
    performer: "Helios Project",
    genre: "House",
    duration: 228, // 03:48
    albumId: "album-7",
  },
  {
    id: "song-12",
    title: "Supernova Voyage",
    year: 2025,
    performer: "Astro Beats",
    genre: "Lo-Fi Beats",
    duration: 174, // 02:54
    albumId: "album-8",
  },
];
