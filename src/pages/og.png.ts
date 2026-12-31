import type { APIRoute } from "astro";
import config from "@/config";
import { socialPreview } from "@/utils/socialPreview";

export const GET: APIRoute = ({ url }) =>
  socialPreview(url, config.site.title, "Computer science at UC Santa Barbara");
