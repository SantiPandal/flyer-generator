"use client"

import type { Template } from "@/types"
import Image from "next/image"

interface TemplateCardProps {
  template: Template
  isSelected: boolean
  onSelect: (templateId: string) => void
}

export function TemplateCard({ template, isSelected, onSelect }: TemplateCardProps) {
  const imageUrl = template.imageUrl

  return (
    <div
      className={`cursor-pointer transition-all duration-200 hover:scale-105 ${
        isSelected ? "ring-4 ring-accent ring-offset-2" : ""
      }`}
      onClick={() => onSelect(template.id)}
    >
      <Image
        src={imageUrl || "/placeholder.svg"}
        alt={template.name}
        width={300}
        height={424}
        className="w-full aspect-[1/1.414] object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
      />
    </div>
  )
}
