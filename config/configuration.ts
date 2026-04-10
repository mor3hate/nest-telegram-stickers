import * as process from 'process'

export const configuration = () => ({
  port: process.env.PORT || 3000,
  telegramBotToken: process.env.TELEGRAM_BOT_TOKEN || '',
  replicateApiToken: process.env.REPLICATE_API_TOKEN || ''
})

export type Config = ReturnType<typeof configuration>
