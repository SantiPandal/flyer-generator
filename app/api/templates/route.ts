import { NextResponse } from "next/server"
import type { Template } from "@/types"

const TEMPLATES: Template[] = [
  {
    id: "modern-blue",
    name: "Modern Blue",
    description: "Clean and professional design with blue accents",
    imageUrl: "/modern-blue-padel-tournament-flyer-template.jpg",
    category: "modern",
  },
  {
    id: "classic-green",
    name: "Classic Green",
    description: "Traditional layout with green tennis court colors",
    imageUrl: "/classic-green-padel-tournament-flyer-template.jpg",
    category: "classic",
  },
  {
    id: "sporty-orange",
    name: "Sporty Orange",
    description: "Dynamic design with energetic orange highlights",
    imageUrl: "/sporty-orange-padel-tournament-flyer-template.jpg",
    category: "sporty",
  },
  {
    id: "elegant-purple",
    name: "Elegant Purple",
    description: "Sophisticated design with purple and gold accents",
    imageUrl: "/elegant-purple-padel-tournament-flyer-template.jpg",
    category: "elegant",
  },
  {
    id: "modern-red",
    name: "Modern Red",
    description: "Bold contemporary design with red highlights",
    imageUrl: "/modern-red-padel-tournament-flyer-template.jpg",
    category: "modern",
  },
  {
    id: "classic-navy",
    name: "Classic Navy",
    description: "Professional navy blue design with white accents",
    imageUrl: "/classic-navy-padel-tournament-flyer-template.jpg",
    category: "classic",
  },
  {
    id: "sporty-yellow",
    name: "Sporty Yellow",
    description: "High-energy design with bright yellow elements",
    imageUrl: "/sporty-yellow-padel-tournament-flyer-template.jpg",
    category: "sporty",
  },
  {
    id: "elegant-black",
    name: "Elegant Black",
    description: "Premium black and gold luxury design",
    imageUrl: "/elegant-black-padel-tournament-flyer-template.jpg",
    category: "elegant",
  },
]

export async function GET() {
  return NextResponse.json({ templates: TEMPLATES })
}
