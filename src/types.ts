export interface IComment {
  id: string;
  text: string;
  author: string;
  avatar: string;
  date: string;
  rating: number;
  isFavorite: boolean;
  parentId: string | null;
  level: number;
  repliesCount: number;
}

export interface IVoteRecord {
  [commentId: string]: 1 | -1;
}

export type SortField = 'date' | 'rating' | 'repliesCount';

export type SortOrder = 'asc' | 'desc';

export interface ISortState {
  field: SortField;
  order: SortOrder;
}

export const AUTHOR_NAMES: string[] = [
  'Алексей Иванов',
  'Мария Петрова',
  'Дмитрий Смирнов',
  'Елена Кузнецова',
  'Анна Попова',
  'Сергей Васильев',
  'Ольга Соколова',
  'Иван Михайлов',
];

export const MAX_COMMENT_LENGTH = 1000;
export const MAX_NESTING_LEVEL = 2;
export const STORAGE_KEY_COMMENTS = 'sf_comments';
export const STORAGE_KEY_VOTES = 'sf_votes';
export const STORAGE_KEY_FAVORITES = 'sf_favorites';

export const AVATAR_URL = (seed: string): string =>
  `https://picsum.photos/seed/${encodeURIComponent(seed)}/40`;

export function getRandomAuthor(): string {
  const names = [...AUTHOR_NAMES];
  return names[Math.floor(Math.random() * names.length)];
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);

  if (diffMin < 1) return 'Только что';
  if (diffMin < 60) return `${diffMin} мин. назад`;

  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `${diffHours} ч. назад`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays} дн. назад`;

  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
