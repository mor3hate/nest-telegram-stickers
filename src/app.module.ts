import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { configuration } from 'config/configuration'
import { AppService } from './app.service'
import { ReplicateModule } from './replicate/replicate.module'
import { BotModule } from './telegram/bot.module'

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [configuration],
      isGlobal: true
    }),
    ReplicateModule,
    BotModule
  ],
  controllers: [],
  providers: [AppService]
})
export class AppModule {}
