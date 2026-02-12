export interface Resume {
    id: string
    userId: string
    fileName: string
    fileUrl: string
    uploadedAt: string
    isActive: boolean
}

export interface ResumeUploadRequest {
    file: File
}
