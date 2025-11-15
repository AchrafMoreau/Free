import { Skeleton } from '@/components/ui/skeleton'

export function ActivityDetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Skeleton className="w-full h-96 rounded-xl mb-6" />
          <Skeleton className="h-12 w-64 mb-4" />
          <Skeleton className="h-6 w-96 mb-6" />
          <Skeleton className="h-40 mb-8" />
          <div className="grid grid-cols-2 gap-4 mb-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-lg" />
            ))}
          </div>
        </div>
        <div className="lg:col-span-1">
          <Skeleton className="w-full h-80 rounded-lg sticky top-24" />
        </div>
      </div>
    </div>
  )
}
