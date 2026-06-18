import type { IComment } from '../types';
import { generateId, AVATAR_URL } from '../types';

export class CommentModel implements IComment {
  public id: string;
  public text: string;
  public author: string;
  public avatar: string;
  public date: string;
  public rating: number;
  public isFavorite: boolean;
  public parentId: string | null;
  public level: number;
  public repliesCount: number;

  constructor(
    text: string,
    author: string,
    parentId: string | null = null,
    level: number = 0,
    id?: string,
    date?: string,
    rating?: number,
    isFavorite?: boolean,
    avatar?: string,
    repliesCount?: number
  ) {
    this.id = id ?? generateId();
    this.text = text;
    this.author = author;
    this.avatar = avatar ?? AVATAR_URL(author);
    this.date = date ?? new Date().toISOString();
    this.rating = rating ?? 0;
    this.isFavorite = isFavorite ?? false;
    this.parentId = parentId;
    this.level = level;
    this.repliesCount = repliesCount ?? 0;
  }

  toJSON(): IComment {
    return {
      id: this.id,
      text: this.text,
      author: this.author,
      avatar: this.avatar,
      date: this.date,
      rating: this.rating,
      isFavorite: this.isFavorite,
      parentId: this.parentId,
      level: this.level,
      repliesCount: this.repliesCount,
    };
  }
}
