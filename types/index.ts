export type CustomerData = {
    id: number
    recency: number
    frequency: number
    monetary: number
}

export type CustomerWithScores = CustomerData & {
    frequencyScore: number
    monetaryScore: number
    x: number
    y: number
}

export type FilterValues = {
    recency?: {
        min: number
        max: number
    }
    frequency?: {
        min: number
        max: number
    }
    monetary?: {
        min: number
        max: number
    }
}