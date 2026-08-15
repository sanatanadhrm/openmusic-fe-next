import { PaginationData } from "./pagination";
import { IQueryParams } from "./query-params";


export interface ListSongs {
  id: string;
  title: string;
  year: number;
  performer: string;
  genre: string;
  duration?: number | null;
  albumId?: string | null;
}

export interface ISongsParams extends IQueryParams {
}

export type ListSongsResponse = PaginationData<ListSongs>