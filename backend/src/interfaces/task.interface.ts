export enum Status {
    pending = "pending",
    inProgress = "inProgress",
    done = "done"
}

export enum Priority {
    low = "low",
    medium = "medium",
    high = "high"
}

export interface Itask {
    title: string
    description: string
    status: Status
    priority: Priority
    dueDate: Date
    userId: number

}