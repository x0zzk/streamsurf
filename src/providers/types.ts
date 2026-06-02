export type StreamProvider = "twitch" | "kick";

export type NormalizedCategory = {
  provider: StreamProvider;
  id: string;
  name: string;
};

export type NormalizedStream = {
  provider: StreamProvider;
  externalStreamId: string;
  broadcasterId: string;
  brodcasterLogin: string;
  displayName: string;
  title: string;
  categoryId: string;
  categoryName: string;
  viewerCount: number;
  language: string | null;
  thumbnailUrl: string | null;
  startedAt: string | null;
  mature: boolean | null;
  embedUrl: string;
  sourceUrl: string;
};

export type GetLiveStreamsInput = {
  categoryId?: string;
  language?: string;
  limit?: number;
};

export interface StreamProviderClient {
  searchCategories(query: string): Promise<NormalizedCategory[]>;

  getLiveStreams(input: GetLiveStreamsInput): Promise<NormalizedStream[]>;
}

