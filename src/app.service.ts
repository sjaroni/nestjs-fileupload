import { Injectable, StreamableFile } from '@nestjs/common';
import { createReadStream } from 'fs';
import { join } from 'path';

@Injectable()
export class AppService {
  getFileByName(fileName: string): StreamableFile {
    const file = createReadStream(join(process.cwd(), 'files', fileName));

    return new StreamableFile(file, {
      type: 'image/png',
    });
  }
}
