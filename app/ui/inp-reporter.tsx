'use client'

import { useEffect } from 'react'
import { reportINP } from '@/app/utils/web-vitals'

export default function INPReporter() {
  useEffect(() => {
    reportINP((value) => {
      console.log('INP measured:', value)
      // optionally send to analytics
    })
  }, [])

  return null
}