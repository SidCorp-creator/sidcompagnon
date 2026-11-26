// The gateway must use --no-verify-jwt for decide. The handler authenticates status and request.
import { createHandler } from "./handler.mjs";

Deno.serve(createHandler((name: string) => Deno.env.get(name)));
