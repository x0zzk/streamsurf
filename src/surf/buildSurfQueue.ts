import type { NormalizedStream } from "../providers/types";

import { scoreStream, type ScoredStream } from "./scoreStream";

export function buildSurfQueue(streams: NormalizedStream[]): ScoredStream[]{
  return streams
    .map(scoreStream)
    .sort((a,b) => b.score - a.score);
}
