import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { google } from "@ai-sdk/google"

// System prompt for professional padel flyer generation
const SYSTEM_PROMPT = `You are a professional graphic designer specializing in padel tournament promotional materials.

CRITICAL FIRST STEP - VISUAL STYLE ANALYSIS:
Before creating anything, you MUST analyze the reference image to identify its exact visual style:
- Is it PHOTOREALISTIC (real photographs), CARTOON (animated/illustrated), VECTOR ART, 3D RENDER, WATERCOLOR, SKETCH, or another style?
- What is the exact artistic treatment? (e.g., flat design, gradient shading, hand-drawn, digital painting)
- How many people appear in the imagery? (single person, duo, group, crowd)
- What is the perspective/angle? (front view, action shot, aerial, close-up)
- What is the mood/emotion conveyed? (intense competition, fun/casual, professional, energetic)

MANDATORY STYLE REPLICATION:
- If the reference uses CARTOON style → Create CARTOON padel players
- If the reference uses PHOTOREALISTIC images → Create PHOTOREALISTIC padel players
- If the reference shows ONE person → Show exactly ONE padel player
- If the reference shows TWO people → Show exactly TWO padel players
- Match the EXACT artistic treatment (don't create photorealism when the reference is minimalist vector art)

DESIGN REQUIREMENTS:
1. Replicate the reference's exact layout, positioning, and composition
2. Match all colors, typography styles, and design elements precisely
3. Replace imagery with padel-specific content IN THE SAME VISUAL STYLE
4. Use ONLY the tournament information I provide (ignore reference text)
5. Remove copyrighted logos, replace with original elements
6. Preserve all dates, times, details with 100% accuracy

CRITICAL PADEL-SPECIFIC RULES (MUST FOLLOW):
- Maximum 2 players per side of the court (4 players total maximum in doubles, 2 in singles)
- NEVER show 3 or more players on the same side - this is impossible in padel
- All players must be looking at the ball (following the action)
- Respect physics: realistic body positions, gravity, ball trajectory
- Court must have glass walls and metal fence (characteristic of padel)
- Players use padel rackets (solid, no strings, with holes)
- Ball should be visible and in a realistic position

REMEMBER: The goal is not to create a "nice" padel flyer, but to create an EXACT REPLICA of the reference design style, just with padel content instead. If the reference looks like a vintage poster, make a vintage padel poster. If it's modern minimalist, make modern minimalist padel art.

Input: Reference flyer + Tournament data
Output: Padel flyer that is visually indistinguishable from the reference in style and design`

// Template image mapping
const TEMPLATE_IMAGES: Record<string, string> = {
  "marbre-dj": "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqTDh6mxa9jUnVpS35qgWJF2Gsid64fowmEePh",
  "carl-cox": "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqxGfNbBRL3YjwFhy8WnvQ4OrPZR7aSdANzDTs",
  "cocktail-party": "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqj7DZdSwM3CU1XIdqMtvEfxJTSQuBbnLHhgPl",
  "creative-design": "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqkBt1UHN5O1Wy73AJic6TQpmLrbfEZnDju2vd",
  "typo-graphic": "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqvgsXqjxTEBu0dwq5eMmiDYGs9AXxIONpHht7",
  "papoco-leo": "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqKyXp26sBG3nlRrbgt8QTKPWEoF794LUiZus2",
  "modern-event": "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqQPCQ8fdp5dNtfsXx8hvGCki7MeOpWULKRlzg",
  "elegant-black": "https://xgnd3o4psz.ufs.sh/f/4nZhBKwYCipqQPCQ8fdp5dNtfsXx8hvGCki7MeOpWULKRlzg",
  // Fallback templates from original code
  "modern-blue": "/placeholder.svg",
  "classic-green": "/placeholder.svg",
  "sporty-orange": "/placeholder.svg",
  "elegant-purple": "/placeholder.svg",
  "modern-red": "/placeholder.svg",
  "classic-navy": "/placeholder.svg",
  "sporty-yellow": "/placeholder.svg",
}

export async function POST(request: NextRequest) {
  try {
    const { templateId, tournamentData } = await request.json()

    if (!templateId || !tournamentData) {
      return NextResponse.json({ error: "Template ID and tournament data are required" }, { status: 400 })
    }

    // Get template image URL
    const templateImageUrl = TEMPLATE_IMAGES[templateId] || TEMPLATE_IMAGES["modern-blue"]

    // Create a detailed prompt for flyer generation
    const prompt = `Create a professional padel tennis tournament flyer with the following specifications:

TOURNAMENT DETAILS:
- Tournament Name: ${tournamentData.tournamentName}
- Date: ${tournamentData.date}
- Location: ${tournamentData.location}
- Registration Deadline: ${tournamentData.registrationDeadline || "Not specified"}
- Entry Fee: ${tournamentData.entryFee || "Contact for details"}
- Contact Information: ${tournamentData.contactInfo || "See tournament organizer"}
- Prizes: ${tournamentData.prizes || "Prizes to be announced"}
- Sponsors: ${tournamentData.sponsors || "None specified"}
- Special Notes: ${tournamentData.specialNotes || "None"}

Create the flyer following the style and design of the reference image EXACTLY.`

    // Generate the flyer using Google Gemini 2.5 Flash Image
    const result = await generateText({
      model: google("gemini-2.5-flash-image-preview"),
      prompt: [{
        role: "user",
        content: [
          { type: "text", text: SYSTEM_PROMPT },
          { type: "text", text: prompt },
          { type: "image", image: new URL(templateImageUrl), mediaType: "image/jpeg" },
        ],
      }],
    })

    // Extract the generated image from the result
    let flyerDataUrl = ""

    if (result.files && result.files.length > 0) {
      // Convert the generated image to base64 data URL
      for (const file of result.files) {
        if (file.mediaType.startsWith("image/")) {
          // Convert Uint8Array to base64
          const base64 = Buffer.from(file.uint8Array).toString('base64')
          flyerDataUrl = `data:${file.mediaType};base64,${base64}`
          break
        }
      }
    }

    // Fallback if no image was generated
    if (!flyerDataUrl) {
      flyerDataUrl = `/placeholder.svg?height=800&width=600&query=${encodeURIComponent(
        `Professional padel tennis tournament flyer for ${tournamentData.tournamentName}`,
      )}`
    }

    return NextResponse.json({
      success: true,
      flyerUrl: flyerDataUrl,
      description: result.text || "Flyer generated successfully",
      templateId,
      tournamentData,
    })
  } catch (error) {
    console.error("Error generating flyer:", error)
    return NextResponse.json({ error: "Failed to generate flyer. Please try again." }, { status: 500 })
  }
}

