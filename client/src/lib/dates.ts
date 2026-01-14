const DAY_MS = 1000 * 60 * 60 * 24

export function daysUntilDue(
    lastCompletedAt: string,
    frequencyInDays: number,
    now = new Date()
): number {
    const last = new Date(lastCompletedAt).getTime()
    const nextDue = last + frequencyInDays * DAY_MS
    return Math.ceil((nextDue - now.getTime()) / DAY_MS)
}