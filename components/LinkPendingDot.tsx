"use client"

import { useLinkStatus } from "next/link"

export function LinkPendingDot() {
  const { pending } = useLinkStatus()

  if (!pending) return null

  return (
    <span
      aria-hidden="true"
      className="ml-2 inline-block size-2 animate-ping rounded-full bg-primary"
    />
  )
}
