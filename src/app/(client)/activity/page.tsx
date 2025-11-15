import { Suspense } from 'react'
import { ActivityListContent } from '@/components/client/activity-list-content'
import { ActivitySkeleton } from '@/components/client/activity-skeleton'

export const metadata = {
  title: 'Activities | Free',
  description: 'Browse all Moroccan activities and experiences',
}

export default function ActivityPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-serif font-bold text-foreground mb-8 animate-fade-in">
          All Activities
        </h1>
        <Suspense fallback={<ActivitySkeleton />}>
          <ActivityListContent />
        </Suspense>
      </div>
    </div>
  )
}
