import { Module } from '@nestjs/common';
import { AnimeModule } from './anime/anime.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [AnimeModule, UserModule],
})
export class AppModule {}
