import type { Task, Room } from "../types"
import { daysUntilDue } from "./dates"

export function sortTasksByUrgency(tasks: Task[]) {
    return [...tasks].sort((a, b) => {
        const daysA = daysUntilDue(a.lastCompletedAt, a.frequencyInDays)
        const daysB = daysUntilDue(b.lastCompletedAt, b.frequencyInDays)
        return daysA - daysB
    })
}

export function sortRoomsByUrgency(
    rooms: Room[],
    tasks: Task[]
): Room[] {
  return [...rooms].sort((a, b) => {
    const aUrgency = Math.min(
      ...tasks
        .filter(t => t.roomId === a.id)
        .map(t => daysUntilDue(t.lastCompletedAt, t.frequencyInDays))
    )

    const bUrgency = Math.min(
      ...tasks
        .filter(t => t.roomId === b.id)
        .map(t => daysUntilDue(t.lastCompletedAt, t.frequencyInDays))
    )

    return aUrgency - bUrgency
  })
}