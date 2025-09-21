"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { TemplateCard } from "./template-card"
import type { Template } from "@/types"

const MOCK_TEMPLATES: Template[] = [
  {
    id: "marbre-dj",
    name: "Marbre DJ Set",
    description: "",
    imageUrl: "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqTDh6mxa9jUnVpS35qgWJF2Gsid64fowmEePh",
    category: "modern",
  },
  {
    id: "carl-cox",
    name: "Carl Cox",
    description: "",
    imageUrl: "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqxGfNbBRL3YjwFhy8WnvQ4OrPZR7aSdANzDTs",
    category: "modern",
  },
  {
    id: "cocktail-party",
    name: "Cocktail Party",
    description: "",
    imageUrl: "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqj7DZdSwM3CU1XIdqMtvEfxJTSQuBbnLHhgPl",
    category: "elegant",
  },
  {
    id: "creative-design",
    name: "Creative Design",
    description: "",
    imageUrl: "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqkBt1UHN5O1Wy73AJic6TQpmLrbfEZnDju2vd",
    category: "modern",
  },
  {
    id: "typo-graphic",
    name: "Typographic",
    description: "",
    imageUrl: "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqvgsXqjxTEBu0dwq5eMmiDYGs9AXxIONpHht7",
    category: "modern",
  },
  {
    id: "papoco-leo",
    name: "Bloquinho do Papoco",
    description: "",
    imageUrl: "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqKyXp26sBG3nlRrbgt8QTKPWEoF794LUiZus2",
    category: "sporty",
  },
  {
    id: "modern-event",
    name: "Modern Event",
    description: "",
    imageUrl: "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqQPCQ8fdp5dNtfsXx8hvGCki7MeOpWULKRlzg",
    category: "modern",
  },
  {
    id: "elegant-black",
    name: "Elegant Black",
    description: "",
    imageUrl: "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqQPCQ8fdp5dNtfsXx8hvGCki7MeOpWULKRlzg",
    category: "elegant",
  },
]

export function TemplateGallery() {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const router = useRouter()

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId)
    // Navigate to tournament form with selected template
    router.push(`/tournament-form?template=${templateId}`)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {MOCK_TEMPLATES.map((template) => (
        <TemplateCard
          key={template.id}
          template={template}
          isSelected={selectedTemplate === template.id}
          onSelect={handleTemplateSelect}
        />
      ))}
    </div>
  )
}
