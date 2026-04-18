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

  create(user: User): User {
    users.push(user);
    return user;
  }

  addFavorite(userId: number, animeId: number): User | undefined {
    const user = users.find(u => u.id === userId);
    if (user) {
      user.favoritos.push(animeId);
      return user;
    }
  }
}
