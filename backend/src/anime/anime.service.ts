import { Injectable } from '@nestjs/common';
import { animes, Anime } from './data';

@Injectable()
export class AnimeService {

  findAll(): Anime[] {
    return animes;
  }

  findOne(id: number): Anime | undefined {
    return animes.find(a => a.id === id);
  }

  create(anime: Anime): Anime {
    animes.push(anime);
    return anime;
  }

  update(id: number, updated: Partial<Anime>): Anime | undefined {
    const index = animes.findIndex(a => a.id === id);
    if (index !== -1) {
      animes[index] = { ...animes[index], ...updated };
      return animes[index];
    }
  }

  delete(id: number): Anime[] | undefined {
    const index = animes.findIndex(a => a.id === id);
    if (index !== -1) {
      return animes.splice(index, 1);
    }
  }
}
