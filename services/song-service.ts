import { api } from "@/lib/api";
import { ISongsParams, ListSongsResponse } from "@/types/song";
import { unstable_cache } from "next/cache";

export const getSongs = (params: ISongsParams): Promise<ListSongsResponse> =>
  unstable_cache(
    async () => {
      const res = await api.get<ListSongsResponse>('/songs', { params });
      return res.data;
    },
    [`songs-key-${params.page || 1}-${params.limit || 10}`],
    { revalidate: 60 }
  )();