import { Suspense } from 'react'
import { ActivityDetailContent } from '@/components/client/activity-detail-content'
import { ActivityDetailSkeleton } from '@/components/client/activity-detail-skeleton'

export const metadata = {
  title: 'Activity Details | Free',
  description: 'View activity details and book now',
}

export default function ActivityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  return (
    <div className="min-h-screen bg-background">
      <Suspense fallback={<ActivityDetailSkeleton />}>
        <ActivityDetailContent params={params} />
      </Suspense>
    </div>
  )
}
