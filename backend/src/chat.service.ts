import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { LlmService } from './llm.service';
import { VectorService } from './vector.service';
import { OutputDTO } from './app.dto';

@Injectable()
export class ChatService {
  constructor(
    private readonly llmService: LlmService,
    private readonly vectorService: VectorService,
  ) {}

  async getReply(message: string, chatId?: string): Promise<OutputDTO> {
    const resolvedChatId = chatId || uuidv4();

    const history = await this.vectorService.retrieveRelevantHistory(
      resolvedChatId,
      message,
    );

    const reply = await this.llmService.generateReply(message, history);

    await this.vectorService.storeMessage(resolvedChatId, 'user', message);
    await this.vectorService.storeMessage(resolvedChatId, 'model', reply);

    return { reply, chatId: resolvedChatId };
  }
}
