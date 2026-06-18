import type { IComment } from '../types';
import { formatDate, MAX_NESTING_LEVEL } from '../types';
import { RatingControl } from './RatingControl';
import { FavoriteControl } from './FavoriteControl';
import { CommentForm } from './CommentForm';

export class CommentItem {
  private container: HTMLElement;
  private comment: IComment;
  private onReply: (_parentId: string, text: string, author: string) => void;
  private onRatingChange: (commentId: string, delta: 1 | -1) => void;
  private onFavoriteToggle: (commentId: string) => void;
  private ratingControl: RatingControl | null = null;
  private favoriteControl: FavoriteControl | null = null;
  private replyForm: CommentForm | null = null;
  private showReplyForm: boolean;

  constructor(
    comment: IComment,
    depth: number,
    onReply: (_parentId: string, text: string, author: string) => void,
    onRatingChange: (commentId: string, delta: 1 | -1) => void,
    onFavoriteToggle: (commentId: string) => void
  ) {
    this.comment = comment;
    this.onReply = onReply;
    this.onRatingChange = onRatingChange;
    this.onFavoriteToggle = onFavoriteToggle;
    this.showReplyForm = false;
    this.container = document.createElement('div');
    this.container.className = 'comment-item';
    if (depth > 0) {
      this.container.classList.add(`comment-item--nested-${depth}`);
    }
    this.render();
  }

  private render(): void {
    const canReply = this.comment.level < MAX_NESTING_LEVEL;

    this.container.innerHTML = `
      <div class="comment-item__card">
        <div class="comment-item__body">
          <div class="comment-item__header">
            <img class="comment-item__avatar"
              src="${this.comment.avatar}"
              alt="${this.comment.author}"
              width="40" height="40" loading="lazy" />
            <div class="comment-item__meta">
              <span class="comment-item__author">${this.comment.author}</span>
              <span class="comment-item__date">${formatDate(this.comment.date)}</span>
            </div>
          </div>
          <p class="comment-item__text">${this.escapeHtml(this.comment.text)}</p>
          <div class="comment-item__footer">
            <div class="comment-item__rating"></div>
            <div class="comment-item__favorite"></div>
            ${canReply ? '<button class="comment-item__reply-btn">Ответить</button>' : ''}
          </div>
          <div class="comment-item__reply-form"></div>
        </div>
      </div>
    `;

    this.ratingControl = new RatingControl(
      this.comment.id,
      this.comment.rating,
      (delta) => this.onRatingChange(this.comment.id, delta)
    );
    const ratingSlot = this.container.querySelector('.comment-item__rating');
    if (ratingSlot) {
      ratingSlot.appendChild(this.ratingControl.getElement());
    }

    this.favoriteControl = new FavoriteControl(
      this.comment.isFavorite,
      () => this.onFavoriteToggle(this.comment.id)
    );
    const favSlot = this.container.querySelector('.comment-item__favorite');
    if (favSlot) {
      favSlot.appendChild(this.favoriteControl.getElement());
    }

    const replyBtn = this.container.querySelector('.comment-item__reply-btn');
    if (replyBtn) {
      replyBtn.addEventListener('click', () => {
        this.toggleReplyForm();
      });
    }

    if (this.showReplyForm) {
      this.createReplyForm();
    }
  }

  private toggleReplyForm(): void {
    this.showReplyForm = !this.showReplyForm;
    if (this.showReplyForm) {
      this.createReplyForm();
    } else {
      this.destroyReplyForm();
    }
  }

  private createReplyForm(): void {
    const slot = this.container.querySelector('.comment-item__reply-form') as HTMLElement;
    if (!slot) return;

    this.replyForm = new CommentForm(
      (text, author, _parentId) => {
        this.onReply(this.comment.id, text, author);
        this.showReplyForm = false;
        this.destroyReplyForm();
      },
      this.comment.id,
      'Ответить',
      'Введите ваш ответ...'
    );
    slot.innerHTML = '';
    slot.appendChild(this.replyForm.getElement());
  }

  private destroyReplyForm(): void {
    const slot = this.container.querySelector('.comment-item__reply-form');
    if (slot) {
      slot.innerHTML = '';
    }
    this.replyForm = null;
  }

  updateComment(comment: IComment): void {
    this.comment = comment;
    this.render();
  }

  getElement(): HTMLElement {
    return this.container;
  }

  getCommentId(): string {
    return this.comment.id;
  }

  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}
