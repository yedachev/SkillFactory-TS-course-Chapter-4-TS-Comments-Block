import type { IComment } from '../types';
import { AUTHOR_NAMES, generateId } from '../types';
import { CommentModel } from '../models/Comment';

export function generateMockComments(): IComment[] {
  const now = Date.now();

  const root1 = new CommentModel(
    'Очень интересная тема! Я считаю, что TypeScript — это must-have для серьёзных проектов.',
    AUTHOR_NAMES[0],
    null,
    0,
    generateId(),
    new Date(now - 3600000).toISOString(),
    5
  );

  const root2 = new CommentModel(
    'Подскажите, а какие альтернативы TypeScript вы рассматривали? Может, Flow или чистый JS с JSDoc?',
    AUTHOR_NAMES[1],
    null,
    0,
    generateId(),
    new Date(now - 7200000).toISOString(),
    3
  );

  const reply1 = new CommentModel(
    'Flow практически мёртв, JSDoc не даёт той же безопасности типов. TypeScript — бесспорный лидер.',
    AUTHOR_NAMES[2],
    root1.id,
    1,
    generateId(),
    new Date(now - 1800000).toISOString(),
    7
  );

  const reply2 = new CommentModel(
    'Согласен! Плюс экосистема TypeScript огромна — DefinitelyTyped, ts-pattern, zod...',
    AUTHOR_NAMES[3],
    root1.id,
    1,
    generateId(),
    new Date(now - 900000).toISOString(),
    2
  );

  const replyToReply = new CommentModel(
    'Zod великолепен для валидации! Использую его во всех проектах.',
    AUTHOR_NAMES[4],
    reply2.id,
    2,
    generateId(),
    new Date(now - 600000).toISOString(),
    4
  );

  root1.repliesCount = 2;
  root2.repliesCount = 0;
  reply2.repliesCount = 1;

  return [
    root1.toJSON(),
    root2.toJSON(),
    reply1.toJSON(),
    reply2.toJSON(),
    replyToReply.toJSON(),
  ];
}
