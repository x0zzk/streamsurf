import { z } from "zod";
import "dotenv/config";

const EnvSchema = z.object({
  TWITCH_CLIENT_ID: z.string().optional(),
  TWITCH_CLIENT_SECRET: z.string().optional(),
  KICK_CLIENT_ID: z.string().optional(),
  KICK_CLIENT_SECRET: z.string().optional(),
  PORT: z.coerce.number().default(3000),
});

export const env = EnvSchema.parse(process.env);

