export type Task = {
    id: string
    roomId: string
    title: string
    frequencyInDays: number
    lastCompletedAt: string // date
}

export type Room = {
    id: string
    name: string
}