import type {
  GetLiveStreamsInput,
  NormalizedCategory,
  NormalizedStream,
  StreamProviderClient,
} from "../types";

export class KickClient implements StreamProviderClient {
  async searchCategories(_query: string): Promise<NormalizedCategory[]> {
    throw new Error("Kick category search is not implemented yet.");
  }

  async getLiveStreams(
    _input: GetLiveStreamsInput
  ): Promise<NormalizedStream[]>{
    throw new Error("Kick livestream fetching is not implemented yet.");
  }
  
}
