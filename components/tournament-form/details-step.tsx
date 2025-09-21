"use client"

import type { TournamentData } from "@/types"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface DetailsStepProps {
  data: TournamentData
  updateData: (updates: Partial<TournamentData>) => void
}

export function DetailsStep({ data, updateData }: DetailsStepProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <Label htmlFor="registrationDeadline" className="font-mono">
          Registration Deadline
        </Label>
        <Input
          id="registrationDeadline"
          type="date"
          value={data.registrationDeadline}
          onChange={(e) => updateData({ registrationDeadline: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="entryFee" className="font-mono">
          Entry Fee
        </Label>
        <Input
          id="entryFee"
          value={data.entryFee}
          onChange={(e) => updateData({ entryFee: e.target.value })}
          placeholder="e.g., $50 per team"
        />
      </div>

      <div className="space-y-2 md:col-span-2">
        <Label htmlFor="contactInfo" className="font-mono">
          Contact Information
        </Label>
        <Textarea
          id="contactInfo"
          value={data.contactInfo}
          onChange={(e) => updateData({ contactInfo: e.target.value })}
          placeholder="Email, phone, or website for registration and inquiries"
          rows={3}
        />
      </div>
    </div>
  )
}
