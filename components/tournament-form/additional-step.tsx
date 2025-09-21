"use client"

import type { TournamentData } from "@/types"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface AdditionalStepProps {
  data: TournamentData
  updateData: (updates: Partial<TournamentData>) => void
}

export function AdditionalStep({ data, updateData }: AdditionalStepProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="prizes" className="font-mono">
          Prize Information
        </Label>
        <Textarea
          id="prizes"
          value={data.prizes}
          onChange={(e) => updateData({ prizes: e.target.value })}
          placeholder="e.g., 1st Place: $500, 2nd Place: $300, 3rd Place: $200"
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="sponsors" className="font-mono">
          Sponsors
        </Label>
        <Input
          id="sponsors"
          value={data.sponsors}
          onChange={(e) => updateData({ sponsors: e.target.value })}
          placeholder="e.g., Local Sports Store, Padel Equipment Co."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="specialNotes" className="font-mono">
          Special Notes
        </Label>
        <Textarea
          id="specialNotes"
          value={data.specialNotes}
          onChange={(e) => updateData({ specialNotes: e.target.value })}
          placeholder="Any additional information, rules, or special requirements"
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="logoUrl" className="font-mono">
          Tournament Logo URL (Optional)
        </Label>
        <Input
          id="logoUrl"
          type="url"
          value={data.logoUrl}
          onChange={(e) => updateData({ logoUrl: e.target.value })}
          placeholder="https://example.com/logo.png"
        />
      </div>
    </div>
  )
}
