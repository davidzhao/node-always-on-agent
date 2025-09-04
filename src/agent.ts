import { fileURLToPath } from 'node:url';

import {
  type JobContext,
  type JobProcess,
  WorkerOptions,
  cli,
  defineAgent,
  llm,
  metrics,
  voice,
} from '@livekit/agents';
import { Room } from '@livekit/rtc-node';
import { AccessToken } from 'livekit-server-sdk';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

export default defineAgent({
  entry: async (ctx: JobContext) => {
    // create a new token, to join as that user
    // using LIVEKIT_API_KEY and LIVEKIT_API_SECRET from env
    const at = new AccessToken();
    at.addGrant({
      room: ctx.job.room!.name,
      roomJoin: true,
    });
    at.identity = "agent";

    const token = await at.toJwt();
    const room = new Room();
    await room.connect(process.env.LIVEKIT_URL!, token);
    
    console.log("Connected to room");
  },
});

cli.runApp(new WorkerOptions({ agent: fileURLToPath(import.meta.url) }));
