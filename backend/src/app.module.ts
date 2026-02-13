import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { RateLimitGuard } from './rate-limit.guard';
import { LlmService } from './llm.service';
import { VectorService } from './vector.service';

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [ChatController],
  providers: [
    ChatService,
    { provide: APP_GUARD, useClass: RateLimitGuard },
    LlmService,
    VectorService,
  ],
})
export class AppModule {}
