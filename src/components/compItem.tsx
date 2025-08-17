import { useState } from "react"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "./ui/input"

interface CompItemProps {
  title: string
  desc: string
  onTitleChange: (newTitle: string) => void
}

export function CompItem({ title, desc, onTitleChange }: CompItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [value, setValue] = useState(title)

  const handleBlur = () => {
    setIsEditing(false)
    onTitleChange(value)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {e.currentTarget.blur()}
  }

  return (
    <Card className="w-full max-w-sm cursor-grab">
        <CardHeader>
        {isEditing ? (
            <Input
            className="w-full border rounded px-2 py-1 text-sm"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            autoFocus
            />
        ) : (
            <CardTitle
            className="hover:underline cursor-pointer"
            onClick={() => setIsEditing(true)}
            >
            {value}
            </CardTitle>
        )}

        <CardDescription>{desc}</CardDescription>
        </CardHeader>
    </Card>
  )
}