'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAppStore } from '@/lib/store'
import { Calendar, Users, DollarSign } from 'lucide-react'
import { v4 as uuidv4 } from 'crypto'

export function ReservationForm({ searchParams }: { searchParams: Promise<{ activityId?: string }> }) {
  const [params, setParams] = useState<{ activityId?: string }>({})
  const [guests, setGuests] = useState(1)
  const [date, setDate] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { addReservation } = useAppStore()

  useEffect(() => {
    searchParams.then(setParams)
  }, [searchParams])

  const activity = {
    id: params.activityId || '1',
    title: 'Atlas Mountains Trekking',
    price: 120,
  }

  const totalPrice = activity.price * guests

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    setTimeout(() => {
      addReservation({
        id: uuidv4(),
        activityId: activity.id,
        activityTitle: activity.title,
        date,
        guests,
        totalPrice,
        status: 'confirmed'
      })
      
      setIsSubmitting(false)
      setGuests(1)
      setDate('')
      alert('Reservation created successfully!')
    }, 1000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="p-8">
              <div className="space-y-6">
                {/* Date */}
                <div>
                  <Label htmlFor="date" className="text-base font-semibold mb-2 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    Select Date
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="mt-2"
                  />
                </div>

                {/* Guests */}
                <div>
                  <Label htmlFor="guests" className="text-base font-semibold mb-2 flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    Number of Guests
                  </Label>
                  <Input
                    id="guests"
                    type="number"
                    min="1"
                    max="12"
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="mt-2"
                  />
                </div>

                {/* Email */}
                <div>
                  <Label htmlFor="email" className="text-base font-semibold mb-2">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    required
                    className="mt-2"
                  />
                </div>

                {/* Phone */}
                <div>
                  <Label htmlFor="phone" className="text-base font-semibold mb-2">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    required
                    className="mt-2"
                  />
                </div>

                {/* Special Requests */}
                <div>
                  <Label htmlFor="requests" className="text-base font-semibold mb-2">
                    Special Requests (Optional)
                  </Label>
                  <textarea
                    id="requests"
                    placeholder="Any special needs or requests..."
                    className="w-full mt-2 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    rows={4}
                  />
                </div>
              </div>
            </Card>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="p-6 sticky top-24">
                <h2 className="font-serif text-xl font-bold mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6 pb-6 border-b border-border">
                  <div className="flex justify-between">
                    <span className="text-foreground/70">{activity.title}</span>
                    <span className="font-semibold">${activity.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/70">Guests: {guests}x</span>
                    <span className="font-semibold">${activity.price * guests}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-6 text-lg">
                  <span className="font-semibold">Total</span>
                  <span className="text-primary font-bold text-2xl flex items-center gap-1">
                    <DollarSign className="w-5 h-5" />
                    {totalPrice}
                  </span>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting || !date}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6"
                >
                  {isSubmitting ? 'Booking...' : 'Complete Booking'}
                </Button>

                <p className="text-xs text-foreground/60 text-center mt-4">
                  By booking, you agree to our terms and conditions
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </form>
    </motion.div>
  )
}
