import type { APIRoute } from "astro";
import { buildLlmsFullTxt } from "../seo/llms";

export const GET: APIRoute = ({ site }) =>
  new Response(buildLlmsFullTxt(site!.href), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
