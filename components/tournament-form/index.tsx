"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import type { TournamentData } from "@/types"
import { FormSteps } from "./form-steps"
import { BasicInfoStep } from "./basic-info-step"
import { DetailsStep } from "./details-step"
import { AdditionalStep } from "./additional-step"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Image from "next/image"

const INITIAL_DATA: TournamentData = {
  tournamentName: "Torneo PALA Ciudad de México",
  date: "15-17 de Marzo, 2025",
  location: "Club Deportivo Chapultepec, CDMX",
  registrationDeadline: "10 de Marzo, 2025",
  entryFee: "$1,500 MXN por pareja",
  contactInfo: "info@palamx.com | WhatsApp: +52 55 1234 5678",
  prizes: "1er Lugar: $20,000 MXN | 2do Lugar: $10,000 MXN | 3er Lugar: $5,000 MXN",
  sponsors: "Nike, Wilson, Gatorade",
  specialNotes: "Categorías: A, B, C | Incluye kit de bienvenida y comida",
  logoUrl: "",
}

export function TournamentForm() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState<TournamentData>(INITIAL_DATA)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const templateId = searchParams.get("template")

  const steps = [
    { title: "Basic Info", component: BasicInfoStep },
    { title: "Details", component: DetailsStep },
    { title: "Additional", component: AdditionalStep },
  ]

  const updateFormData = (updates: Partial<TournamentData>) => {
    setFormData((prev) => ({ ...prev, ...updates }))
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const handleSubmit = async () => {
    if (!templateId) {
      alert("No template selected. Please go back and select a template.")
      return
    }

    setIsSubmitting(true)

    try {
      // Navigate to preview page with form data
      const queryParams = new URLSearchParams({
        template: templateId,
        data: JSON.stringify(formData),
      })

      router.push(`/preview?${queryParams.toString()}`)
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("There was an error processing your request. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const CurrentStepComponent = steps[currentStep].component
  const isLastStep = currentStep === steps.length - 1
  const isFirstStep = currentStep === 0

  const getTemplateData = () => {
    const templates = [
      { id: "marbre-dj", name: "Marbre DJ Set", image: "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqTDh6mxa9jUnVpS35qgWJF2Gsid64fowmEePh" },
      { id: "carl-cox", name: "Carl Cox", image: "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqxGfNbBRL3YjwFhy8WnvQ4OrPZR7aSdANzDTs" },
      { id: "cocktail-party", name: "Cocktail Party", image: "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqj7DZdSwM3CU1XIdqMtvEfxJTSQuBbnLHhgPl" },
      { id: "creative-design", name: "Creative Design", image: "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqkBt1UHN5O1Wy73AJic6TQpmLrbfEZnDju2vd" },
      { id: "typo-graphic", name: "Typographic", image: "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqvgsXqjxTEBu0dwq5eMmiDYGs9AXxIONpHht7" },
      { id: "papoco-leo", name: "Bloquinho do Papoco", image: "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqKyXp26sBG3nlRrbgt8QTKPWEoF794LUiZus2" },
      { id: "modern-event", name: "Modern Event", image: "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqQPCQ8fdp5dNtfsXx8hvGCki7MeOpWULKRlzg" },
      { id: "elegant-black", name: "Elegant Black", image: "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqQPCQ8fdp5dNtfsXx8hvGCki7MeOpWULKRlzg" },
    ]
    return templates.find((t) => t.id === templateId)
  }

  const selectedTemplate = getTemplateData()

  return (
    <div className="min-h-screen flex">
      {/* Left side - Flyer Preview */}
      <div className="w-1/2 bg-gray-50 p-8 flex items-center justify-center">
        <div className="max-w-xl flex flex-col items-center">
          {selectedTemplate ? (
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg shadow-lg">
                <Image
                  src={selectedTemplate.image || "/placeholder.svg"}
                  alt={selectedTemplate.name}
                  width={450}
                  height={636}
                  className="w-full aspect-[1/1.414] object-cover rounded"
                />
              </div>
            </div>
          ) : (
            <div className="text-center text-muted-foreground">
              <p>No template selected</p>
            </div>
          )}
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-1/2 p-8 overflow-y-auto flex items-center justify-center">
        <div className="max-w-2xl w-full">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-sans font-bold text-primary mb-4">Tournament Details</h1>
            <p className="text-lg font-mono text-muted-foreground text-pretty">
              Fill in your tournament information to generate your custom flyer
            </p>
          </div>

          <div className="space-y-8">
            <FormSteps currentStep={currentStep} steps={steps.map((s) => s.title)} />

            <Card>
              <CardHeader>
                <CardTitle className="font-sans text-2xl text-primary">{steps[currentStep].title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <CurrentStepComponent data={formData} updateData={updateFormData} />

                <div className="flex justify-between pt-6">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={isFirstStep}
                    className="flex items-center gap-2 bg-transparent"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Previous
                  </Button>

                  {isLastStep ? (
                    <Button onClick={handleSubmit} disabled={isSubmitting} className="flex items-center gap-2">
                      {isSubmitting ? "Generating..." : "Generate Flyer"}
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  ) : (
                    <Button onClick={handleNext} className="flex items-center gap-2">
                      Next
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
