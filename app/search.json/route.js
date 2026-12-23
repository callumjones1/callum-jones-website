import { searchIndex } from '@/lib/search-index'

// Built once with the site and fetched when a visitor opens the search box.
export const dynamic = 'force-static'

export function GET() {
  return Response.json(searchIndex())
}
