import { useReducedMotion } from 'motion/react'

/** true se l'utente accetta animazioni (prefers-reduced-motion: no-preference). */
export function useMotionOk(): boolean {
  return !useReducedMotion()
}
