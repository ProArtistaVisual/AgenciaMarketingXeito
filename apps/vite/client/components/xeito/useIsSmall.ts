import { useEffect, useState } from "react"

export const SMALL_QUERY = "(max-width: 1023px)"

/** Live mobile/tablet breakpoint flag; updates on resize and orientation change. */
export function useIsSmall() {
  const [small, setSmall] = useState(() => typeof window !== "undefined" && window.matchMedia(SMALL_QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(SMALL_QUERY)
    const onChange = () => setSmall(mq.matches)
    onChange()
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])
  return small
}
