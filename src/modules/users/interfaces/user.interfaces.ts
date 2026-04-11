export interface IUserAttributes {
    id: string
    name: string
    email: string
    password: string

    role: "admin" | "seller" | "customer"
    phone?: string
    avatar_url?: string

    is_email_verified: boolean
    status: "active" | "suspended" | "banned"

    created_at?: Date
    updated_at?: Date
}

export interface ICreateUser {
    name: string
    email: string
    password: string
}