'use client'

import { createContext, useContext, useSyncExternalStore, type ReactNode } from 'react'

interface GeoContextType {
  country: string
  lang: string
  currency: string
}

const DEFAULT_GEO: GeoContextType = {
  country: 'default',
  lang: 'en',
  currency: 'USD',
}

const GeoContext = createContext<GeoContextType>(DEFAULT_GEO)

export function useGeo() {
  return useContext(GeoContext)
}

// Cookies are an external, non-observable source. Read them through
// useSyncExternalStore so hydration uses the server snapshot (defaults) and
// the client reconciles without calling setState synchronously in an effect.
let cached: GeoContextType | null = null
let cachedCookie = ''

function readCookie(client: string, fallback: string): string {
  return cachedCookie
    .split('; ')
    .find((r) => r.startsWith(`${client}=`))
    ?.split('=')[1] || fallback
}

function getSnapshot(): GeoContextType {
  const cookie = typeof document === 'undefined' ? '' : document.cookie
  if (cached && cachedCookie === cookie) return cached
  cachedCookie = cookie
  cached = {
    country: readCookie('geo-country', DEFAULT_GEO.country),
    lang: readCookie('geo-lang', DEFAULT_GEO.lang),
    currency: readCookie('geo-currency', DEFAULT_GEO.currency),
  }
  return cached
}

function getServerSnapshot(): GeoContextType {
  return DEFAULT_GEO
}

function subscribe(): () => void {
  // Cookies don't emit change events; a no-op subscription is enough.
  return () => {}
}

export function GeoProvider({ children }: { children: ReactNode }) {
  const geo = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return <GeoContext.Provider value={geo}>{children}</GeoContext.Provider>
}
