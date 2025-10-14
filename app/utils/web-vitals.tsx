import { onINP } from 'web-vitals'

export function reportINP(callback: (value: number) => void) {
  if (typeof window !== 'undefined') {
    onINP((metric) => {
      console.log('INP:', metric.value, 'ms')
      callback(metric.value)
    })
  }
}