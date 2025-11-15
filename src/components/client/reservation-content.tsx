'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/lib/store'
import { Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export function ReservationContent() {
  const { reservations, removeReservation } = useAppStore()

  return (
    <div>
      {reservations.length > 0 ? (
        <div className="space-y-4">
          {reservations.map((reservation, index) => (
            <motion.div
              key={reservation.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-serif text-lg font-bold mb-2">{reservation.activityTitle}</h3>
                    <div className="space-y-1 text-foreground/70">
                      <p>Date: {new Date(reservation.date).toLocaleDateString()}</p>
                      <p>Guests: {reservation.guests}</p>
                      <p>Total: <span className="text-primary font-bold">${reservation.totalPrice}</span></p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-4">
                    <Badge 
                      variant={reservation.status === 'confirmed' ? 'default' : 'secondary'}
                      className={reservation.status === 'confirmed' ? 'bg-green-600' : ''}
                    >
                      {reservation.status}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeReservation(reservation.id)}
                      className="text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-foreground/70 mb-4">No reservations yet</p>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Explore Activities
          </Button>
        </div>
      )}
    </div>
  )
}
