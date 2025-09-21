"use client"

import type { TournamentData } from "@/types"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface BasicInfoStepProps {
  data: TournamentData
  updateData: (updates: Partial<TournamentData>) => void
}

export function BasicInfoStep({ data, updateData }: BasicInfoStepProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <Label htmlFor="tournamentName" className="font-mono">
          Tournament Name *
        </Label>
        <Input
          id="tournamentName"
          value={data.tournamentName}
          onChange={(e) => updateData({ tournamentName: e.target.value })}
          placeholder="e.g., Spring Padel Championship 2024"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="date" className="font-mono">
          Tournament Date *
        </Label>
        <Input
          id="date"
          type="date"
          value={data.date}
          onChange={(e) => updateData({ date: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2 md:col-span-2">
        <Label htmlFor="location" className="font-mono">
          Location *
        </Label>
        <Input
          id="location"
          value={data.location}
          onChange={(e) => updateData({ location: e.target.value })}
          placeholder="e.g., Central Padel Club, 123 Sports Ave, City"
          required
        />
      </div>
    </div>
  )
}
