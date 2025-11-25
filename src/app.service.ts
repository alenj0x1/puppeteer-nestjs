import { Injectable, StreamableFile } from '@nestjs/common';
import * as dotenv from 'dotenv';
dotenv.config();
import pup from 'puppeteer'

@Injectable()
export class AppService {
  async test(url: string) {
    const browser = await pup.launch({
      executablePath: process.env.NODE_ENV === 'development' ? undefined : '/usr/bin/google-chrome',
      args: ['--no-sandbox']
    });
    const page = await browser.newPage();

    await page.goto(`https://${url}`);

    const pdf = await page.pdf({ format: 'A4', printBackground: true })
    await browser.close();

    return new StreamableFile(pdf, { type: 'application/pdf' })
  }
}
