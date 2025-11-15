'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { useAppStore } from '@/lib/store'

interface SearchParams {
  query?: string
  category?: string
  price?: string
}

export function SearchContent({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const [params, setParams] = useState<SearchParams>({})
  const { searchResults, setSearchResults, isLoading, setIsLoading } = useAppStore()

  useEffect(() => {
    searchParams.then(setParams)
  }, [searchParams])

  useEffect(() => {
    // Simulate API call
    setIsLoading(true)
    setTimeout(() => {
      setSearchResults([
        {
          id: '1',
          title: 'Desert Safari',
          description: 'Experience the Sahara Desert',
          price: 150,
          rating: 4.8,
          image: '/moroccan-desert-camel-safari.jpg',
          category: 'Adventure',
          duration: '3 days',
          location: 'Merzouga',
          agency: 'Desert Tours',
          agencyId: '1'
        },
        // Add more mock data as needed
      ])
      setIsLoading(false)
    }, 800)
  }, [params])

  return (
    <div className="space-y-6">
      <div className="flex gap-4 mb-8">
        <Input placeholder="Search activities..." defaultValue={params.query} />
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          Search
        </Button>
      </div>

      {searchResults.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {searchResults.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/activity/${activity.id}`}>
                <Card className="h-full hover:shadow-lg transition-shadow overflow-hidden cursor-pointer">
                  <img src={activity.image || "/placeholder.svg"} alt={activity.title} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="font-serif text-lg font-bold mb-2">{activity.title}</h3>
                    <p className="text-foreground/70 text-sm mb-4">{activity.description}</p>
                    <div className="flex justify-between items-center mb-4">
                      <Badge variant="secondary">{activity.category}</Badge>
                      <span className="text-primary font-bold">${activity.price}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-sm text-foreground/60">{activity.duration}</span>
                      <span className="text-sm text-foreground/60">★ {activity.rating}</span>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-foreground/70">No activities found. Try a different search.</p>
        </div>
      )}
    </div>
  )
}
