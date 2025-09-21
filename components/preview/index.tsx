"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import type { TournamentData, GeneratedFlyer } from "@/types"
import { FlyerDisplay } from "./flyer-display"
import { DownloadOptions } from "./download-options"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, RefreshCw } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function FlyerPreview() {
  const [flyer, setFlyer] = useState<GeneratedFlyer | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isRegenerating, setIsRegenerating] = useState(false)

  const router = useRouter()
  const searchParams = useSearchParams()
  const templateId = searchParams.get("template")
  const dataParam = searchParams.get("data")

  useEffect(() => {
    if (!templateId || !dataParam) {
      setError("Missing template or tournament data")
      setIsLoading(false)
      return
    }

    generateFlyer()
  }, [templateId, dataParam])

  const generateFlyer = async () => {
    if (!templateId || !dataParam) return

    try {
      setIsLoading(true)
      setError(null)

      const tournamentData: TournamentData = JSON.parse(dataParam)

      const response = await fetch("/api/generate-flyer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          templateId,
          tournamentData,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to generate flyer")
      }

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.error || "Failed to generate flyer")
      }

      const generatedFlyer: GeneratedFlyer = {
        id: `flyer-${Date.now()}`,
        imageUrl: result.flyerUrl,
        templateId,
        tournamentData,
        createdAt: new Date().toISOString(),
      }

      setFlyer(generatedFlyer)
    } catch (err) {
      console.error("Error generating flyer:", err)
      setError(err instanceof Error ? err.message : "An unexpected error occurred")
    } finally {
      setIsLoading(false)
      setIsRegenerating(false)
    }
  }

  const handleRegenerate = () => {
    setIsRegenerating(true)
    generateFlyer()
  }

  const handleBackToForm = () => {
    router.push(`/tournament-form?template=${templateId}`)
  }

  const handleStartOver = () => {
    router.push("/")
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="font-mono text-muted-foreground">Generating your flyer...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto">
        <Alert variant="destructive" className="mb-6">
          <AlertDescription>{error}</AlertDescription>
        </Alert>

        <div className="flex gap-4 justify-center">
          <Button variant="outline" onClick={handleBackToForm}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Form
          </Button>
          <Button onClick={handleStartOver}>Start Over</Button>
        </div>
      </div>
    )
  }

  if (!flyer) {
    return (
      <div className="text-center py-12">
        <p className="font-mono text-muted-foreground mb-4">No flyer data available</p>
        <Button onClick={handleStartOver}>Start Over</Button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Flyer Display */}
      <div className="lg:col-span-2">
        <Card>
          <CardContent className="p-6">
            <FlyerDisplay flyer={flyer} />
          </CardContent>
        </Card>
      </div>

      {/* Controls and Download Options */}
      <div className="space-y-6">
        {/* Action Buttons */}
        <Card>
          <CardContent className="p-6 space-y-4">
            <h3 className="font-sans font-semibold text-lg text-primary mb-4">Actions</h3>

            <Button
              onClick={handleRegenerate}
              disabled={isRegenerating}
              variant="outline"
              className="w-full bg-transparent"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isRegenerating ? "animate-spin" : ""}`} />
              {isRegenerating ? "Regenerating..." : "Regenerate Flyer"}
            </Button>

            <Button onClick={handleBackToForm} variant="outline" className="w-full bg-transparent">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Edit Details
            </Button>

            <Button onClick={handleStartOver} variant="outline" className="w-full bg-transparent">
              Start Over
            </Button>
          </CardContent>
        </Card>

        {/* Download Options */}
        <DownloadOptions flyer={flyer} />
      </div>
    </div>
  )
}
