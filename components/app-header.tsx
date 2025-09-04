"use client"

import Link from "next/link"
import { Menu, RefreshCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useEffect, useState } from "react"

export function AppHeader() {
  const [standalone, setStandalone] = useState(false)

  useEffect(() => {
    // Detect PWA/standalone (iOS uses navigator.standalone)
    const isStandalone =
      (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      // @ts-expect-error - iOS Safari specific
      (typeof navigator !== "undefined" && !!navigator.standalone)
    setStandalone(!!isStandalone)
  }, [])

  const handleRefresh = () => {
    // Ask SW to check for updates and then reload
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistration().then((reg) => {
        reg?.update().finally(() => window.location.reload())
      })
    } else {
      window.location.reload()
    }
  }

  return (
    <div className="flex items-center justify-between py-2">
      <div>
        {standalone && (
          <Button
            variant="ghost"
            size="icon"
            aria-label="Refresh"
            title="Refresh"
            onClick={handleRefresh}
          >
            <RefreshCcw className="h-5 w-5" />
          </Button>
        )}
      </div>
      <div className="text-center">
        <h1 className="text-2xl font-bold text-foreground">Pain Tracker</h1>
        <p className="text-sm text-muted-foreground">Track your recovery progress</p>
      </div>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-64">
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          <nav className="mt-4 space-y-2">
            <Link href="/" className="block rounded-md px-3 py-2 text-sm hover:bg-accent">
              Home
            </Link>
            <Link href="/history" className="block rounded-md px-3 py-2 text-sm hover:bg-accent">
              All Entries
            </Link>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  )
}
