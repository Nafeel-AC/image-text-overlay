"use client"

import { useState, type ChangeEvent } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider" // Assuming Slider is available from shadcn/ui

export default function Component() {
  const [imageSrc, setImageSrc] = useState<string | null>("/placeholder.svg?height=800&width=600")
  const [textOverlay, setTextOverlay] = useState(
    "engaging with others actually boosts your own content.\n\ni asked if it's true and they said yes, TikTok watches how you behave too. if you're genuinely supporting others, liking, commenting, sharing and all that, TikTok sees you as an active person in the community, it's not just a myth... 👀",
  )
  const [fontSize, setFontSize] = useState<number>(24) // Default font size
  const [isBold, setIsBold] = useState<boolean>(true) // Default bold as per original image
  const [isItalic, setIsItalic] = useState<boolean>(false)

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImageSrc(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  // Function to render text with dynamic background
  const renderTextWithDynamicBackground = (text: string) => {
    // Split by double newline to get separate "paragraphs" or blocks
    const paragraphs = text.split("\n\n")

    return paragraphs.map((paragraph, pIdx) => {
      // Replace single newlines within a paragraph with <br /> for line breaks
      const htmlContent = paragraph.replace(/\n/g, "<br />")

      return (
        <div key={pIdx} className="my-2 text-center">
          {" "}
          {/* Container for each text block, provides vertical spacing and centers text */}
          <span
            className="text-black leading-tight" // Removed font-bold, font-lg to control via style
            style={{
              backgroundColor: "white",
              padding: "0.5rem 1rem", // px-4 py-2
              borderRadius: "0.75rem", // rounded-xl
              boxDecorationBreak: "clone",
              WebkitBoxDecorationBreak: "clone",
              lineHeight: "1.5", // Adjust as needed for spacing between lines within a block
              display: "inline", // Explicitly set to inline for proper cloning
              fontWeight: isBold ? "bold" : "normal",
              fontStyle: isItalic ? "italic" : "normal",
              fontSize: `${fontSize}px`,
            }}
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
        </div>
      )
    })
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <Card className="w-full max-w-md bg-white rounded-lg shadow-lg p-6 mb-6">
        <CardHeader className="p-0 mb-4">
          <CardTitle className="text-2xl font-bold text-center">Image and Text Overlay</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="mb-4">
            <Label htmlFor="image-upload" className="block text-sm font-medium text-gray-700 mb-2">
              Upload Image
            </Label>
            <Input
              id="image-upload"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none"
            />
          </div>
          <div className="mb-4">
            <Label htmlFor="text-input" className="block text-sm font-medium text-gray-700 mb-2">
              Enter Text (use double newlines for separate blocks)
            </Label>
            <textarea
              id="text-input"
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              rows={8}
              value={textOverlay}
              onChange={(e) => setTextOverlay(e.target.value)}
              placeholder="Type your text here. Use double newlines to create separate text blocks."
            />
          </div>

          <div className="mb-4">
            <Label htmlFor="font-size-slider" className="block text-sm font-medium text-gray-700 mb-2">
              Font Size: {fontSize}px
            </Label>
            <Slider
              id="font-size-slider"
              min={12}
              max={60}
              step={1}
              value={[fontSize]}
              onValueChange={(val) => setFontSize(val[0])}
              className="w-full"
            />
          </div>

          <div className="flex gap-2 mb-4">
            <Button variant={isBold ? "default" : "outline"} onClick={() => setIsBold(!isBold)} className="flex-1">
              Bold
            </Button>
            <Button
              variant={isItalic ? "default" : "outline"}
              onClick={() => setIsItalic(!isItalic)}
              className="flex-1"
            >
              Italic
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="relative w-full max-w-md aspect-[9/16] overflow-hidden rounded-lg shadow-xl border border-gray-200">
        {imageSrc && (
          <Image
            src={imageSrc || "/placeholder.svg"}
            alt="Background"
            fill // Use fill to make the image cover the parent container [^1][^3]
            className="object-cover z-0"
          />
        )}
        <div className="absolute inset-0 flex flex-col justify-center items-center p-4 z-10">
          {/* Render each text block */}
          {renderTextWithDynamicBackground(textOverlay)}
        </div>
      </div>
    </div>
  )
}
