import { Injectable } from '@nestjs/common';
import { users, User } from './data';

@Injectable()
export class UserService {

  findAll(): User[] {
    return users;
  }

  findOne(id: number): User | undefined {
    return users.find(u => u.id === id);
  }

  create(user: any): User {
    const newUser: User = {
      id: users.length + 1,
      nombre: user.nombre || "Sin nombre",
      favoritos: []
    };

    users.push(newUser);
    return newUser;
  }

  addFavorite(userId: number, animeId: number): User | undefined {
    const user = users.find(u => u.id === userId);

    if (user) {
      user.favoritos.push(animeId);
      return user;
    }

    return undefined;
  }

  // 🔥 NUEVO: ELIMINAR USUARIO
  remove(id: number): boolean {
    const index = users.findIndex(u => u.id === id);

    if (index !== -1) {
      users.splice(index, 1);
      return true;
    }

    return false;
  }
}
