import { api } from "@/lib/api";
import { IAlbumParams, ListAlbumsResponse } from "@/types/album";
import { unstable_cache } from "next/cache";

export const getAlbums = (params: IAlbumParams): Promise<ListAlbumsResponse> =>
  unstable_cache(
    async () => {
      const res = await api.get<ListAlbumsResponse>('/albums', { params });
      return res.data;
    },
    [`albums-key-${params.page || 1}-${params.limit || 12}`],
    { revalidate: 60 }
  )();