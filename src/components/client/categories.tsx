'use client'

import { motion } from 'framer-motion'
import { Mountain, Compass, Utensils, Music, ShoppingBag, Camera } from 'lucide-react'

const categories = [
  { icon: Mountain, label: 'Trekking', description: 'Mountain adventures' },
  { icon: Compass, label: 'Tours', description: 'Guided tours' },
  { icon: Utensils, label: 'Culinary', description: 'Food experiences' },
  { icon: Music, label: 'Cultural', description: 'Local culture' },
  { icon: ShoppingBag, label: 'Shopping', description: 'Local markets' },
  { icon: Camera, label: 'Photography', description: 'Photo tours' },
]

export function Categories() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Browse by Category
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find the perfect experience for your Moroccan adventure
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <motion.div 
                key={index}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer group"
                variants={itemVariants}
                whileHover={{ y: -4 }}
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="p-3 rounded-lg bg-secondary/50 group-hover:bg-accent/20 transition-colors">
                    <Icon className="text-primary group-hover:text-accent transition-colors" size={24} />
                  </div>
                  <h3 className="font-medium text-foreground text-center">{category.label}</h3>
                  <p className="text-xs text-muted-foreground text-center">{category.description}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
