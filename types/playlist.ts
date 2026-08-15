import { PaginationData } from "./pagination";

export interface Playlist {
  id: string;
  name: string;
  username: string;
}

export type GetPlaylists = Playlist[]

export interface SongInPlaylist {
  id: string;
  title: string;
  performer: string;
}
export type GetSongInPlaylist = PaginationData<SongInPlaylist>