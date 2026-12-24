'use client'
import { useEffect } from 'react'
import { track } from '@/lib/analytics'

/** Counts a project page being opened. */
export function Opened({ project }: { project: string }) {
  useEffect(() => { track('project_open', { project }) }, [project])
  return null
}
