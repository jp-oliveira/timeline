"use client"

import { useState } from "react"
import timelineItems from "../itens/timelineItems"
import { CompItem } from "@/components/compItem";
import dayjs from "dayjs";

export default function Home() {
  const itemsSorted = timelineItems.sort((a, b) => a.start.localeCompare(b.start));
  let itemsInLane = itemsSorted.map(item => { return { ...item, lane: item.id } })
  let itemsInLaneCorrectInit = [itemsInLane[0]];

  for (let it = 1; it < itemsInLane.length; it++) {
    const previous = itemsInLane[it - 1];
    let current = itemsInLane[it];
    !dayjs(current.start).isAfter(dayjs(previous.end)) ?
      current.lane = previous.lane : current.lane = previous.lane + 1;

    itemsInLaneCorrectInit.push(current)
  }

  const [itemsInLaneCorrect, setItemsInLaneCorrect] = useState(itemsInLaneCorrectInit)
  const lines = Array.from({ length: itemsInLaneCorrectInit[itemsInLaneCorrectInit.length - 1].lane }, (_, i) => i);

  const handleTitleChange = (id: number, newTitle: string) => {
    setItemsInLaneCorrect((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, name: newTitle } : item
      )
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="font-bold mb-4">Items Timeline - João Pedro Oliveira</h2>

      {lines.map((lane) => {
        const laneItems = itemsInLaneCorrect.filter(
          (item) => item.lane === lane
        )

        return (
          <div key={lane} className="flex gap-6">
            {laneItems.map((item) => (
              <CompItem
                key={item.id}
                desc={`${item.start} - ${item.end}`}
                title={item.name}
                onTitleChange={(newTitle) => handleTitleChange(item.id, newTitle)}
              />
            ))}
          </div>
        )
      })}
    </div>
  )
}