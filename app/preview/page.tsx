"use client"

import { Suspense } from "react"
import { FlyerPreview } from "@/components/preview"

export default function PreviewPage() {
  return (
    <main className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-sans font-bold text-primary mb-4">Your Tournament Flyer</h1>
          <p className="text-lg font-mono text-muted-foreground text-pretty">
            Preview your generated flyer and download in your preferred format
          </p>
        </div>

        <Suspense
          fallback={
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
                <p className="font-mono text-muted-foreground">Generating your flyer...</p>
              </div>
            </div>
          }
        >
          <FlyerPreview />
        </Suspense>
      </div>
    </main>
  )
}
