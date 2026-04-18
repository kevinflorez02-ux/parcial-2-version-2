export interface User {
  id: number;
  nombre: string;
  favoritos: number[];
}

export const users: User[] = [
  {
    id: 1,
    nombre: "Valentina",
    favoritos: [1]
  }
];
