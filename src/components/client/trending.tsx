'use client'

import { motion } from 'framer-motion'
import { Star, MapPin, Users } from 'lucide-react'

const trendingActivities = [
  {
    id: 1,
    title: 'Desert Safari & Camel Ride',
    location: 'Sahara Desert',
    price: '$89',
    rating: 4.8,
    reviews: 234,
    guests: 8,
    image: '/moroccan-desert-camel-safari.jpg',
  },
  {
    id: 2,
    title: 'Marrakech Medina Walking Tour',
    location: 'Marrakech',
    price: '$45',
    rating: 4.9,
    reviews: 512,
    guests: 12,
    image: '/marrakech-medina-streets.jpg',
  },
  {
    id: 3,
    title: 'Cooking Class with Local Chef',
    location: 'Fes',
    price: '$65',
    rating: 4.7,
    reviews: 189,
    guests: 6,
    image: '/moroccan-cooking-class-kitchen.jpg',
  },
  {
    id: 4,
    title: 'Atlas Mountains Trekking',
    location: 'Atlas Mountains',
    price: '$95',
    rating: 4.9,
    reviews: 401,
    guests: 10,
    image: '/atlas-mountains-trekking.jpg',
  },
]

export function Trending() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Trending Activities
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Popular experiences loved by travelers from around the world
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {trendingActivities.map((activity) => (
            <motion.div 
              key={activity.id}
              className="bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-xl transition-all cursor-pointer group"
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={activity.image || "/placeholder.svg"} 
                  alt={activity.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 rounded-lg text-sm font-medium">
                  {activity.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                  {activity.title}
                </h3>

                {/* Location */}
                <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
                  <MapPin size={14} />
                  <span>{activity.location}</span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className={i < Math.floor(activity.rating) ? 'fill-accent text-accent' : 'text-border'} />
                      ))}
                    </div>
                    <span className="text-sm font-medium text-foreground">{activity.rating}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">({activity.reviews})</span>
                </div>

                {/* Guests */}
                <div className="flex items-center gap-1 text-muted-foreground text-sm">
                  <Users size={14} />
                  <span>Up to {activity.guests} guests</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="flex justify-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.button 
            className="px-8 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Activities
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
