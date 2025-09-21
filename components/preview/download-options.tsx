"use client"

import { useState } from "react"
import type { GeneratedFlyer } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Share2, Check } from "lucide-react"

interface DownloadOptionsProps {
  flyer: GeneratedFlyer
}

export function DownloadOptions({ flyer }: DownloadOptionsProps) {
  const [downloadStatus, setDownloadStatus] = useState<{ [key: string]: boolean }>({})

  const handleDownload = async (format: "png" | "pdf") => {
    try {
      setDownloadStatus((prev) => ({ ...prev, [format]: true }))

      // Create a temporary link to download the image
      const link = document.createElement("a")
      link.href = flyer.imageUrl
      link.download = `${flyer.tournamentData.tournamentName.replace(/\s+/g, "-").toLowerCase()}-flyer.${format}`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      // Reset status after a delay
      setTimeout(() => {
        setDownloadStatus((prev) => ({ ...prev, [format]: false }))
      }, 2000)
    } catch (error) {
      console.error("Download failed:", error)
      setDownloadStatus((prev) => ({ ...prev, [format]: false }))
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: flyer.tournamentData.tournamentName,
          text: `Check out this padel tournament: ${flyer.tournamentData.tournamentName}`,
          url: window.location.href,
        })
      } catch (error) {
        console.error("Share failed:", error)
      }
    } else {
      // Fallback: copy URL to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href)
        alert("Link copied to clipboard!")
      } catch (error) {
        console.error("Copy failed:", error)
      }
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-sans text-lg text-primary">Download & Share</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <Button onClick={() => handleDownload("png")} className="w-full" disabled={downloadStatus.png}>
            {downloadStatus.png ? <Check className="w-4 h-4 mr-2" /> : <Download className="w-4 h-4 mr-2" />}
            {downloadStatus.png ? "Downloaded!" : "Download PNG"}
          </Button>

          <Button
            onClick={() => handleDownload("pdf")}
            variant="outline"
            className="w-full"
            disabled={downloadStatus.pdf}
          >
            {downloadStatus.pdf ? <Check className="w-4 h-4 mr-2" /> : <Download className="w-4 h-4 mr-2" />}
            {downloadStatus.pdf ? "Downloaded!" : "Download PDF"}
          </Button>

          <Button onClick={handleShare} variant="outline" className="w-full bg-transparent">
            <Share2 className="w-4 h-4 mr-2" />
            Share Flyer
          </Button>
        </div>

        <div className="text-xs font-mono text-muted-foreground text-center pt-2 border-t">
          Perfect for printing or sharing on social media
        </div>
      </CardContent>
    </Card>
  )
}
