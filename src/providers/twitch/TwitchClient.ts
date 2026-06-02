import type {
  GetLiveStreamsInput,
  NormalizedCategory,
  NormalizedStream,
  StreamProviderClient,
} from "../types";

export class TwitchClient implements StreamProviderClient {
  async searchCategories(_query: string): Promise<NormalizedCategory[]>{
    throw new Error("Twitch category search is not implemented yet.");
  }

  async getLiveStreams(
    _input: GetLiveStreamsInput
  ): Promise<NormalizedStream[]> {
    throw new Error("Twitch livestream fetching is not implemented yet.");
  }
  

}
