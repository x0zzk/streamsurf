import type { NormalizedStream } from "../providers/types";

export type ScoreBreakdown = {
  viewers: number;
  freshness: number;
  maturePenalty: number;
};

export type ScoredStream = NormalizedStream & {
  score: number;
  ScoreBreakdown: ScoreBreakdown;
};

function computeFreshnessScore(startedAt: string | null): number {
  if (!startedAt) return 0;
  
  const startedTime = new Date(startedAt).getTime();
  const now = Date.now();
  
  if (Number.isNaN(startedTime)) return 0;

  const streamAgeMinutes = (now - startedTime) / 1000 / 60;

  if (streamAgeMinutes < 30) return 2;
  if (streamAgeMinutes  < 120) return 1;

  return 0;

}

export function scoreStream(stream: NormalizedStream): ScoredStream {
  const viewers = Math.log1p(stream.viewerCount) * 2;
  const freshness = computeFreshnessScore(stream.startedAt);
  const maturePenalty = stream.mature ? 1.5 : 0;

  const score = viewers + freshness - maturePenalty;

  return {
    ...stream,
    score,
    ScoreBreakdown: {
      viewers,
      freshness,
      maturePenalty
    },
  };
}

