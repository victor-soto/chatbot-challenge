import { Body, Controller, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { ChatService } from './chat.service';
import { InputDTO, OutputDTO } from './app.dto';

@Controller()
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post("/chat")
  @UsePipes(new ValidationPipe())
  async getHello(@Body() body: InputDTO): Promise<OutputDTO> {
    return await this.chatService.getReply(body.message, body.chatId);
  }
}
