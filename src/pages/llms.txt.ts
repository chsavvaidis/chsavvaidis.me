import type { APIRoute } from "astro";
import { buildLlmsTxt } from "../seo/llms";

export const GET: APIRoute = ({ site }) =>
  new Response(buildLlmsTxt(site!.href), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
