"use client";

import { useAuth } from '@/contexts/AuthContext'
import { useRouter, usePathname } from 'next/navigation'
import { useEffect } from 'react'
import type { ReactNode } from 'react'

export default function ProtectedLayout({
  children,
}: {
  children: ReactNode
}) {
  const { isAuthenticated, isAuthReady } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (isAuthReady && !isAuthenticated) {
      router.replace(`/login?from=${encodeURIComponent(pathname ?? "/")}`)
    }
  }, [isAuthReady, isAuthenticated, router, pathname])

  if (!isAuthReady) {
    return <div className="flex items-center justify-center min-h-screen">Checking demo session...</div>
  }

  if (!isAuthenticated) {
    return <div className="flex items-center justify-center min-h-screen">Opening login...</div>
  }

  return children
}
