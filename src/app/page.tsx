'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function RootPage() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/home') // use replace() to avoid adding to history stack
  }, [router])

  return null // no UI needed
}
