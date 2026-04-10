import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { Config } from 'config/configuration'
import { Telegraf } from 'telegraf'
import { ReplicateService } from '../replicate/replicate.service'

@Injectable()
export class BotService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(BotService.name)
  private bot: Telegraf

  constructor(
    private readonly configService: ConfigService<Config>,
    private readonly replicate: ReplicateService
  ) {}

  onModuleInit() {
    this.bot = new Telegraf(this.configService.get('telegramBotToken'))
    this.register()
    this.bot.launch().then(() => this.logger.log('Telegram bot launched'))

    this.bot.telegram.setMyCommands([
      { command: 'start', description: 'Начать' },
      { command: 'help', description: 'Что умеет бот' }
    ])
    process.once('SIGINT', () => this.bot.stop('SIGINT'))
    process.once('SIGTERM', () => this.bot.stop('SIGTERM'))
  }

  private register() {
    this.bot.start(async ctx => {
      await ctx.reply('Пришли мне фото — я верну готовый стикер (webp, 512×512).')
    })
    this.bot.help(ctx => ctx.reply('Просто отправь фото. Я сделаю из него стикер.'))

    this.bot.on('photo', async ctx => {
      try {
        await ctx.reply('Делаю стикер… (4–8 сек)')

        const fileId = ctx.message.photo.at(-1)!.file_id
        const file = await ctx.telegram.getFile(fileId)
        const imageUrl = `https://api.telegram.org/file/bot${this.configService.get('telegramBotToken')}/${file.file_path}`

        const webp = await this.replicate.makeSticker({
          imageUrl,
          promptText: 'a person or object portrait'
        })

        await ctx.replyWithSticker({ source: webp })
      } catch (e) {
        this.logger.error('[PHOTO_HANDLER]', e)
        await ctx.reply('Не получилось сгенерировать стикер. Попробуй другое фото.')
      }
    })
  }

  onModuleDestroy() {
    try {
      this.bot.stop('NEST_SHUTDOWN')
    } catch (e) {
      this.logger.warn('bot.stop failed: ' + (e as Error).message)
    }
  }
}
