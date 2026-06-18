import type { IVoteRecord } from '../types';
import { StorageService } from '../services/StorageService';

export class RatingControl {
  private container: HTMLElement;
  private commentId: string;
  private rating: number;
  private votes: IVoteRecord;
  private onChange: (delta: 1 | -1) => void;

  constructor(
    commentId: string,
    rating: number,
    onChange: (delta: 1 | -1) => void
  ) {
    this.commentId = commentId;
    this.rating = rating;
    this.onChange = onChange;
    this.votes = StorageService.loadVotes();
    this.container = document.createElement('div');
    this.container.className = 'rating-control';
    this.render();
  }

  private render(): void {
    const userVote = this.votes[this.commentId];
    const isUpActive = userVote === 1;
    const isDownActive = userVote === -1;
    const disabled = userVote !== undefined;

    this.container.innerHTML = `
      <button class="rating-btn rating-up ${isUpActive ? 'active' : ''}"
        ${disabled ? 'disabled' : ''} aria-label="Увеличить рейтинг">▲</button>
      <span class="rating-value ${this.rating > 0 ? 'positive' : this.rating < 0 ? 'negative' : ''}">
        ${this.rating > 0 ? '+' : ''}${this.rating}
      </span>
      <button class="rating-btn rating-down ${isDownActive ? 'active' : ''}"
        ${disabled ? 'disabled' : ''} aria-label="Уменьшить рейтинг">▼</button>
    `;

    this.container.querySelector('.rating-up')?.addEventListener('click', () => {
      if (!disabled) {
        this.votes[this.commentId] = 1;
        StorageService.saveVotes(this.votes);
        this.onChange(1);
      }
    });

    this.container.querySelector('.rating-down')?.addEventListener('click', () => {
      if (!disabled) {
        this.votes[this.commentId] = -1;
        StorageService.saveVotes(this.votes);
        this.onChange(-1);
      }
    });
  }

  getElement(): HTMLElement {
    return this.container;
  }

  updateRating(rating: number): void {
    this.rating = rating;
    this.render();
  }
}
