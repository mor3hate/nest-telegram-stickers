import { Module } from '@nestjs/common'
import { ReplicateService } from 'src/replicate/replicate.service'
import { BotService } from './bot.service'

@Module({
  imports: [],
  controllers: [],
  providers: [ReplicateService, BotService]
})
export class BotModule {}
