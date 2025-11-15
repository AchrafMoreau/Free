'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { useAppStore } from '@/lib/store'
import { Badge } from '@/components/ui/badge'

export function ActivityListContent() {
  const { activities, setActivities, isLoading, setIsLoading } = useAppStore()

  useEffect(() => {
    setIsLoading(true)
    setTimeout(() => {
      setActivities([
        {
          id: '1',
          title: 'Atlas Mountains Trekking',
          description: 'Trek through the stunning Atlas Mountains',
          price: 120,
          rating: 4.9,
          image: '/atlas-mountains-trekking.jpg',
          category: 'Trekking',
          duration: '2 days',
          location: 'Kasbah Ait Benhaddou',
          agency: 'Mountain Guides',
          agencyId: '1'
        },
        {
          id: '2',
          title: 'Marrakech Medina Tour',
          description: 'Explore the historic medina streets',
          price: 45,
          rating: 4.7,
          image: '/marrakech-medina-streets.jpg',
          category: 'City Tour',
          duration: '4 hours',
          location: 'Marrakech',
          agency: 'City Tours',
          agencyId: '2'
        },
        {
          id: '3',
          title: 'Moroccan Cooking Class',
          description: 'Learn to cook traditional Moroccan dishes',
          price: 80,
          rating: 4.8,
          image: '/moroccan-cooking-class-kitchen.jpg',
          category: 'Cultural',
          duration: '3 hours',
          location: 'Marrakech',
          agency: 'Culture & Food',
          agencyId: '3'
        },
      ])
      setIsLoading(false)
    }, 600)
  }, [])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {activities.map((activity, index) => (
        <motion.div
          key={activity.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <Link href={`/activity/${activity.id}`}>
            <Card className="h-full hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden group">
              <div className="relative overflow-hidden h-48">
                <img 
                  src={activity.image || "/placeholder.svg"} 
                  alt={activity.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg font-bold mb-2 line-clamp-2">{activity.title}</h3>
                <p className="text-foreground/70 text-sm mb-4 line-clamp-2">{activity.description}</p>
                <div className="flex justify-between items-center mb-4">
                  <Badge variant="secondary" className="text-xs">{activity.category}</Badge>
                  <span className="text-primary font-bold">${activity.price}</span>
                </div>
                <div className="flex gap-3 text-xs text-foreground/60">
                  <span>{activity.duration}</span>
                  <span>★ {activity.rating}</span>
                </div>
              </div>
            </Card>
          </Link>
        </motion.div>
      ))}
    </div>
  )
}
