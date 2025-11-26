export interface Tool {
    id: string;
    name: string;
    imageUrl: string;
    available: boolean;
}

export interface User {
    id: string;
    username: string;
    email: string;
    role: 'admin' | 'user';
}