export interface Job {
    id: string
    title: string
    company: string
    location: string
    description: string
    requirements: string[]
    salary?: string
    type: 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERNSHIP'
    status: 'ACTIVE' | 'CLOSED' | 'DRAFT'
    postedAt: string
    expiresAt?: string
}

export interface JobApplication {
    id: string
    jobId: string
    userId: string
    status: 'PENDING' | 'REVIEWING' | 'ACCEPTED' | 'REJECTED'
    appliedAt: string
    notes?: string
}
