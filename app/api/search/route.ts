/**
 * app/api/search/route.ts
 *
 * Search API Route Handler for Intelligence Search (SL-029).
 *
 * Runs graph queries and knowledge scoring exclusively on the server,
 * preserving clean RSC / Server Boundaries and preventing client-side `fs` bundle leaks.
 */

import { NextResponse } from "next/server";
import { searchKnowledgeGraph } from "@/lib/search/score";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";

  const results = await searchKnowledgeGraph(query);
  return NextResponse.json(results);
}
