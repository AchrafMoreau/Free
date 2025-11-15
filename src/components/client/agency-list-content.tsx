'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useAppStore } from '@/lib/store'
import { Badge } from '@/components/ui/badge'

export function AgencyListContent() {
  const { setIsLoading } = useAppStore()

  useEffect(() => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
    }, 600)
  }, [])

  const agencies = [
    {
      id: '1',
      name: 'Mountain Guides',
      description: 'Expert trekking and mountain adventures',
      image: '/atlas-mountains-trekking.jpg',
      activities: 12,
      rating: 4.9,
      specialties: ['Trekking', 'Adventure']
    },
    {
      id: '2',
      name: 'City Tours',
      description: 'Explore Moroccan cities with local experts',
      image: '/marrakech-medina-streets.jpg',
      activities: 8,
      rating: 4.7,
      specialties: ['City Tours', 'Cultural']
    },
    {
      id: '3',
      name: 'Culture & Food',
      description: 'Immerse in Moroccan culture and cuisine',
      image: '/moroccan-cooking-class-kitchen.jpg',
      activities: 15,
      rating: 4.8,
      specialties: ['Cooking', 'Cultural']
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {agencies.map((agency, index) => (
        <motion.div
          key={agency.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <Link href={`/agency/${agency.id}`}>
            <Card className="h-full hover:shadow-lg transition-shadow overflow-hidden cursor-pointer">
              <img src={agency.image || "/placeholder.svg"} alt={agency.name} className="w-full h-40 object-cover" />
              <div className="p-6">
                <h3 className="font-serif text-xl font-bold mb-2">{agency.name}</h3>
                <p className="text-foreground/70 mb-4">{agency.description}</p>
                <div className="flex gap-2 mb-4">
                  {agency.specialties.map((spec) => (
                    <Badge key={spec} variant="secondary" className="text-xs">{spec}</Badge>
                  ))}
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-foreground/60">{agency.activities} activities • ★{agency.rating}</span>
                  <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                    View
                  </Button>
                </div>
              </div>
            </Card>
          </Link>
        </motion.div>
      ))}
    </div>
  )
}
