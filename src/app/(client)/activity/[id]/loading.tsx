import { Skeleton } from '@/components/ui/skeleton'

export default function ActivityDetailLoading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Skeleton className="h-96 rounded-lg mb-6" />
            <Skeleton className="h-10 w-48 mb-4" />
            <Skeleton className="h-32 mb-6" />
          </div>
          <div>
            <Skeleton className="h-64 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  )
}
