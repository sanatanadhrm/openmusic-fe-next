import { PaginationData } from "./pagination";
import { IQueryParams } from "./query-params";

export interface ListAlbums {
    id: string;
    name: string;
    year: number;
    coverUrl?: string | null;
}

export interface IAlbumParams extends IQueryParams { }

export type ListAlbumsResponse = PaginationData<ListAlbums>