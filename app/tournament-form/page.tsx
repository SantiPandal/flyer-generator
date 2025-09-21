"use client"

import { Suspense } from "react"
import { TournamentForm } from "@/components/tournament-form"

export default function TournamentFormPage() {
  return (
    <main className="min-h-screen bg-background">
      <Suspense fallback={<div>Loading...</div>}>
        <TournamentForm />
      </Suspense>
    </main>
  )
}
