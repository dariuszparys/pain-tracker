"use client"

import { useEffect } from "react"

export function SWRegister() {
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => {
          // Auto-reload when a new SW takes control (useful for iOS PWAs)
          navigator.serviceWorker.addEventListener("controllerchange", () => {
            // Give Safari a tick to switch controllers, then reload
            setTimeout(() => window.location.reload(), 50)
          })

          // Proactively check for updates on load and when page becomes visible
          const checkForUpdate = () => registration.update().catch(() => {})
          checkForUpdate()
          document.addEventListener("visibilitychange", () => {
            if (document.visibilityState === "visible") checkForUpdate()
          })
        })
        .catch(() => {
          // no-op: avoid noisy logs in dev
        })
    }
  }, [])
  return null
}
