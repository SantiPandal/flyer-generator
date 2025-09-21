import type { GeneratedFlyer } from "@/types"
import Image from "next/image"

interface FlyerDisplayProps {
  flyer: GeneratedFlyer
}

export function FlyerDisplay({ flyer }: FlyerDisplayProps) {
  return (
    <div className="space-y-4">
      <div className="text-center">
        <h3 className="font-sans font-semibold text-xl text-primary mb-2">{flyer.tournamentData.tournamentName}</h3>
        <p className="font-mono text-sm text-muted-foreground">
          Generated on {new Date(flyer.createdAt).toLocaleDateString()}
        </p>
      </div>

      <div className="relative bg-white rounded-lg shadow-lg overflow-hidden">
        {flyer.imageUrl.startsWith('data:') ? (
          <img
            src={flyer.imageUrl}
            alt={`Flyer for ${flyer.tournamentData.tournamentName}`}
            className="w-full h-auto"
          />
        ) : (
          <Image
            src={flyer.imageUrl || "/placeholder.svg"}
            alt={`Flyer for ${flyer.tournamentData.tournamentName}`}
            width={600}
            height={800}
            className="w-full h-auto"
            priority
          />
        )}
      </div>

      {/* Tournament Details Summary */}
      <div className="bg-muted rounded-lg p-4 space-y-2 text-sm font-mono">
        <h4 className="font-sans font-semibold text-primary mb-3">Tournament Details:</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div>
            <strong>Date:</strong> {flyer.tournamentData.date}
          </div>
          <div>
            <strong>Location:</strong> {flyer.tournamentData.location}
          </div>
          {flyer.tournamentData.entryFee && (
            <div>
              <strong>Entry Fee:</strong> {flyer.tournamentData.entryFee}
            </div>
          )}
          {flyer.tournamentData.registrationDeadline && (
            <div>
              <strong>Registration:</strong> {flyer.tournamentData.registrationDeadline}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
