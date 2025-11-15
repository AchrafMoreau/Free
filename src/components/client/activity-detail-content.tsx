'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Star, MapPin, Clock, Users } from 'lucide-react'
import Link from 'next/link'

export async function ActivityDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  
  const activity = {
    id,
    title: 'Atlas Mountains Trekking',
    description: 'Experience the breathtaking beauty of the Atlas Mountains with our expert guides. Trek through alpine meadows, visit Berber villages, and enjoy stunning panoramic views.',
    longDescription: 'This is a comprehensive trekking experience through the majestic Atlas Mountains. You will explore pristine mountain trails, interact with local Berber communities, enjoy traditional meals, and witness sunset over the mountains.',
    price: 120,
    rating: 4.9,
    reviews: 245,
    image: '/atlas-mountains-trekking.jpg',
    images: ['/atlas-mountains-trekking.jpg', '/moroccan-desert-camel-safari.jpg'],
    category: 'Trekking',
    duration: '2 days',
    location: 'Kasbah Ait Benhaddou',
    maxGuests: 12,
    difficulty: 'Moderate',
    includes: ['Expert guide', 'Meals', 'Equipment', 'Transportation'],
    agency: 'Mountain Guides',
    agencyId: '1'
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <img src={activity.image || "/placeholder.svg"} alt={activity.title} className="w-full h-96 object-cover rounded-xl mb-6" />
            
            <h1 className="font-serif text-4xl font-bold mb-4">{activity.title}</h1>
            
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="font-semibold">{activity.rating}</span>
                <span className="text-foreground/70">({activity.reviews} reviews)</span>
              </div>
              <Badge variant="outline">{activity.category}</Badge>
              <Badge variant="secondary">{activity.difficulty}</Badge>
            </div>

            <p className="text-foreground/80 text-lg mb-6">{activity.longDescription}</p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <Card className="p-4 flex items-center gap-3">
                <Clock className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm text-foreground/70">Duration</p>
                  <p className="font-semibold">{activity.duration}</p>
                </div>
              </Card>
              <Card className="p-4 flex items-center gap-3">
                <MapPin className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm text-foreground/70">Location</p>
                  <p className="font-semibold">{activity.location}</p>
                </div>
              </Card>
              <Card className="p-4 flex items-center gap-3">
                <Users className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-sm text-foreground/70">Max Guests</p>
                  <p className="font-semibold">{activity.maxGuests}</p>
                </div>
              </Card>
              <Card className="p-4">
                <p className="text-sm text-foreground/70">Price per person</p>
                <p className="font-semibold text-lg text-primary">${activity.price}</p>
              </Card>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-serif font-bold mb-4">What's Included</h2>
              <ul className="grid grid-cols-2 gap-3">
                {activity.includes.map((item, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <span className="text-primary font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="p-6 sticky top-24">
                <p className="text-foreground/70 text-sm mb-2">Starting from</p>
                <p className="text-4xl font-bold text-primary mb-6">${activity.price}</p>
                
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mb-3 py-6">
                  <Link href={`/reservation?activityId=${activity.id}`} className="w-full">
                    Reserve Now
                  </Link>
                </Button>
                
                <Button variant="outline" className="w-full py-6">
                  <Link href={`/agency/${activity.agencyId}`} className="w-full">
                    View Agency
                  </Link>
                </Button>

                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-sm font-semibold mb-3">Operated by</p>
                  <Link href={`/agency/${activity.agencyId}`} className="text-primary hover:underline">
                    {activity.agency}
                  </Link>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
