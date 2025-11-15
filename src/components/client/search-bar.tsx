'use client'

import { motion } from 'framer-motion'
import { Search, MapPin, Calendar, Users } from 'lucide-react'

export function SearchBar() {
  return (
    <motion.div 
      className="max-w-5xl mx-auto px-4 -mt-16 relative z-20"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="bg-card rounded-2xl shadow-lg p-6 border border-border">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Location */}
          <div className="flex items-center gap-3 border-b md:border-b-0 md:border-r border-border pb-4 md:pb-0 md:pr-4">
            <MapPin className="text-primary flex-shrink-0" size={20} />
            <div>
              <label className="text-xs font-medium text-muted-foreground">Location</label>
              <input 
                type="text" 
                placeholder="Where to?" 
                className="w-full bg-transparent text-foreground placeholder-muted-foreground focus:outline-none"
              />
            </div>
          </div>

          {/* Check-in */}
          <div className="flex items-center gap-3 border-b md:border-b-0 md:border-r border-border pb-4 md:pb-0 md:pr-4">
            <Calendar className="text-primary flex-shrink-0" size={20} />
            <div>
              <label className="text-xs font-medium text-muted-foreground">Check-in</label>
              <input 
                type="text" 
                placeholder="Select date" 
                className="w-full bg-transparent text-foreground placeholder-muted-foreground focus:outline-none"
              />
            </div>
          </div>

          {/* Check-out */}
          <div className="flex items-center gap-3 border-b md:border-b-0 md:border-r border-border pb-4 md:pb-0 md:pr-4">
            <Calendar className="text-primary flex-shrink-0" size={20} />
            <div>
              <label className="text-xs font-medium text-muted-foreground">Check-out</label>
              <input 
                type="text" 
                placeholder="Select date" 
                className="w-full bg-transparent text-foreground placeholder-muted-foreground focus:outline-none"
              />
            </div>
          </div>

          {/* Guests */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1">
              <Users className="text-primary flex-shrink-0" size={20} />
              <div>
                <label className="text-xs font-medium text-muted-foreground">Guests</label>
                <select className="w-full bg-transparent text-foreground focus:outline-none">
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4+ Guests</option>
                </select>
              </div>
            </div>
            <motion.button 
              className="p-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Search size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
