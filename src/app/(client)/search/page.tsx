import { Suspense } from 'react'
import { SearchContent } from '@/components/client/search-content'
import { SearchSkeleton } from '@/components/client/search-skeleton'

export const metadata = {
  title: 'Search Activities | Free',
  description: 'Search and filter Moroccan activities and experiences',
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string; category?: string; price?: string }>
}) {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-serif font-bold text-foreground mb-8 animate-fade-in">
          Search Activities
        </h1>
        <Suspense fallback={<SearchSkeleton />}>
          <SearchContent searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  )
}

