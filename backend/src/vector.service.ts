import { Injectable, OnModuleInit } from '@nestjs/common';
import { ChromaClient, Collection } from 'chromadb';

@Injectable()
export class VectorService implements OnModuleInit {
  private client: ChromaClient;
  private collection: Collection;

  async onModuleInit() {
    this.client = new ChromaClient({
      host: process.env.CHROMA_HOST,
      port: Number(process.env.CHROMA_PORT),
    });
    this.collection = await this.client.getOrCreateCollection({
      name: 'chat_history',
    });
  }

  async storeMessage(chatId: string, role: string, text: string): Promise<void> {
    const id = `${chatId}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    await this.collection.add({
      ids: [id],
      documents: [text],
      metadatas: [{ chatId, role, timestamp: Date.now() }],
    });
  }

  async retrieveRelevantHistory(
    chatId: string,
    query: string,
    limit = 10,
  ): Promise<{ role: string; text: string }[]> {
    const count = await this.collection.count();
    if (count === 0) return [];

    const results = await this.collection.query({
      queryTexts: [query],
      nResults: limit,
      where: { chatId },
    });

    if (!results.documents[0]?.length) return [];

    const documents = results.documents[0]!;
    const metadatas = results.metadatas[0]!;
    const messages = documents.map((doc, i) => ({
      role: metadatas[i]!.role as string,
      text: doc as string,
      timestamp: metadatas[i]!.timestamp as number,
    }));

    messages.sort((a, b) => a.timestamp - b.timestamp);

    return messages.map(({ role, text }) => ({ role, text }));
  }
}
