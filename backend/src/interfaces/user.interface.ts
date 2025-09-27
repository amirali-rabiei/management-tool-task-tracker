export enum Role {
    user = "user",
    admin = "admin"
}

export interface IRegister {
    name: string
    email: string
    password: string
}