// src/types/types.ts
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface User {
  id: number;
  title: string; 
  price: number;
  description: string;
  thumbnail: string;
}