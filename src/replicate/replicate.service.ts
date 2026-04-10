import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { Config } from 'config/configuration'
import Replicate from 'replicate'
import { GenOpts } from 'src/types'

@Injectable()
export class ReplicateService implements OnApplicationBootstrap {
  private readonly logger = new Logger(ReplicateService.name)
  private client: Replicate

  constructor(private readonly configService: ConfigService<Config>) {}

  onApplicationBootstrap() {
    try {
      this.client = new Replicate({ auth: this.configService.get('replicateApiToken') })
    } catch (e) {
      this.logger.error(`[REPLICATE_SERVICE] init error - ${e}`)
    }
  }

  async makeSticker(opts: GenOpts): Promise<Buffer> {
    const {
      imageUrl,
      promptText,
      emojiDesc,
      steps = 20,
      promptStrength = 4.5,
      instantIdStrength = 0.7,
      ipAdapterNoise = 0.5,
      ipAdapterWeight = 0.2
    } = opts

    console.log(imageUrl)

    const input = {
      image: imageUrl,
      prompt: 'a person',
      width: 512,
      height: 512,
      steps,
      // output_format: 'webp',
      upscale: false,
      upscale_steps: 10,
      negative_prompt: '',
      seed: 2569684455,
      prompt_strength: promptStrength,
      ip_adapter_noise: ipAdapterNoise,
      ip_adapter_weight: ipAdapterWeight,
      instant_id_strength: instantIdStrength
    }

    const output = await this.client.run('fofr/face-to-sticker:764d4827ea159608a07cdde8ddf1c6000019627515eb02b6b449695fd547e5ef', { input })

    const url = output[0].url()
    const res = await fetch(url)
    return Buffer.from(await res.arrayBuffer())
  }
}
