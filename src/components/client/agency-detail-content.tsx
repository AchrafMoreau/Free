'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Star, MapPin, Mail, Phone } from 'lucide-react'
import Link from 'next/link'

export async function AgencyDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  
  const agency = {
    id,
    name: 'Mountain Guides',
    description: 'Expert trekking and mountain adventures',
    longDescription: 'Mountain Guides has been leading unforgettable adventures in the Atlas Mountains for over 15 years. Our team of experienced guides is dedicated to providing the highest quality experience.',
    image: '/atlas-mountains-trekking.jpg',
    rating: 4.9,
    reviews: 340,
    location: 'Kasbah Ait Benhaddou',
    email: 'info@mountainguides.ma',
    phone: '+212 5XX-XXXXXX',
    specialties: ['Trekking', 'Adventure', 'Hiking'],
    activities: [
      {
        id: '1',
        title: 'Atlas Mountains Trekking',
        price: 120,
        image: '/atlas-mountains-trekking.jpg'
      },
      {
        id: '2',
        title: 'Sahara Desert Trek',
        price: 180,
        image: '/moroccan-desert-camel-safari.jpg'
      },
      {
        id: '3',
        title: 'Mountain Hiking',
        price: 95,
        image: '/atlas-mountains-trekking.jpg'
      },
    ]
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="mb-8">
          <img src={agency.image || "/placeholder.svg"} alt={agency.name} className="w-full h-80 object-cover rounded-xl mb-6" />
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="font-serif text-4xl font-bold mb-4">{agency.name}</h1>
              <p className="text-foreground/80 text-lg mb-4">{agency.longDescription}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="font-semibold text-lg">{agency.rating}</span>
                <span className="text-foreground/70">({agency.reviews} reviews)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-4 flex items-center gap-3">
            <MapPin className="w-6 h-6 text-primary" />
            <div>
              <p className="text-sm text-foreground/70">Location</p>
              <p className="font-semibold">{agency.location}</p>
            </div>
          </Card>
          <Card className="p-4 flex items-center gap-3">
            <Mail className="w-6 h-6 text-primary" />
            <div>
              <p className="text-sm text-foreground/70">Email</p>
              <p className="font-semibold">{agency.email}</p>
            </div>
          </Card>
          <Card className="p-4 flex items-center gap-3">
            <Phone className="w-6 h-6 text-primary" />
            <div>
              <p className="text-sm text-foreground/70">Phone</p>
              <p className="font-semibold">{agency.phone}</p>
            </div>
          </Card>
        </div>

        {/* Specialties */}
        <div className="mb-8">
          <h2 className="text-2xl font-serif font-bold mb-4">Specialties</h2>
          <div className="flex flex-wrap gap-2">
            {agency.specialties.map((specialty) => (
              <Badge key={specialty} className="bg-primary text-primary-foreground text-base px-3 py-1">
                {specialty}
              </Badge>
            ))}
          </div>
        </div>

        {/* Activities */}
        <div>
          <h2 className="text-2xl font-serif font-bold mb-6">Their Activities</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {agency.activities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={`/activity/${activity.id}`}>
                  <Card className="h-full hover:shadow-lg transition-shadow overflow-hidden cursor-pointer">
                    <img src={activity.image || "/placeholder.svg"} alt={activity.title} className="w-full h-40 object-cover" />
                    <div className="p-4">
                      <h3 className="font-serif font-bold mb-2">{activity.title}</h3>
                      <p className="text-primary font-bold">${activity.price}</p>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
