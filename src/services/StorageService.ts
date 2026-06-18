import type { IComment, IVoteRecord } from '../types';
import { STORAGE_KEY_COMMENTS, STORAGE_KEY_VOTES, STORAGE_KEY_FAVORITES } from '../types';

export class StorageService {
  static loadComments(): IComment[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_COMMENTS);
      return raw ? (JSON.parse(raw) as IComment[]) : [];
    } catch {
      return [];
    }
  }

  static saveComments(comments: IComment[]): void {
    localStorage.setItem(STORAGE_KEY_COMMENTS, JSON.stringify(comments));
  }

  static loadVotes(): IVoteRecord {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_VOTES);
      return raw ? (JSON.parse(raw) as IVoteRecord) : {};
    } catch {
      return {};
    }
  }

  static saveVotes(votes: IVoteRecord): void {
    localStorage.setItem(STORAGE_KEY_VOTES, JSON.stringify(votes));
  }

  static loadFavorites(): string[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_FAVORITES);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  }

  static saveFavorites(ids: string[]): void {
    localStorage.setItem(STORAGE_KEY_FAVORITES, JSON.stringify(ids));
  }
}
