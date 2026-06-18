import type { IComment } from '../types';
import type { ISortState } from '../types';
import { formatDate } from '../types';
import { CommentItem } from './CommentItem';

export class CommentList {
  private container: HTMLElement;
  private itemComponents: Map<string, CommentItem>;
  private onReply: (parentId: string, text: string, author: string) => void;
  private onRatingChange: (commentId: string, delta: 1 | -1) => void;
  private onFavoriteToggle: (commentId: string) => void;

  constructor(
    onReply: (parentId: string, text: string, author: string) => void,
    onRatingChange: (commentId: string, delta: 1 | -1) => void,
    onFavoriteToggle: (commentId: string) => void
  ) {
    this.itemComponents = new Map();
    this.onReply = onReply;
    this.onRatingChange = onRatingChange;
    this.onFavoriteToggle = onFavoriteToggle;
    this.container = document.createElement('div');
    this.container.className = 'comment-list';
  }

  private sortComments(comments: IComment[], sortState: ISortState): IComment[] {
    return [...comments].sort((a, b) => {
      let comparison = 0;
      switch (sortState.field) {
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'rating':
          comparison = a.rating - b.rating;
          break;
        case 'repliesCount':
          comparison = a.repliesCount - b.repliesCount;
          break;
      }
      return sortState.order === 'asc' ? comparison : -comparison;
    });
  }

  renderFiltered(
    comments: IComment[],
    sortState: ISortState,
    favoritesOnly: boolean,
    showParents: boolean = false
  ): void {
    this.container.innerHTML = '';
    this.itemComponents.clear();

    if (favoritesOnly) {
      const favorites = comments.filter((c) => c.isFavorite);
      const sorted = this.sortComments(favorites, sortState);

      if (sorted.length === 0) {
        this.container.innerHTML = '<p class="comment-list__empty">Нет избранных комментариев</p>';
        return;
      }

      const parentMap = new Map<string, IComment>();
      for (const c of comments) {
        parentMap.set(c.id, c);
      }

      for (const fav of sorted) {
        const parent = fav.parentId ? parentMap.get(fav.parentId) : null;

        if (showParents && parent) {
          this.renderParentIndicator(parent, fav);
        }

        const depth = showParents ? fav.level : 0;
        const item = new CommentItem(
          fav,
          depth,
          this.onReply,
          this.onRatingChange,
          this.onFavoriteToggle
        );
        this.container.appendChild(item.getElement());
        this.itemComponents.set(fav.id, item);
      }
      return;
    }

    const filtered = this.sortComments(comments, sortState);
    const rootComments = filtered.filter((c) => c.parentId === null);
    const replyMap = new Map<string, IComment[]>();

    for (const c of filtered) {
      if (c.parentId) {
        const arr = replyMap.get(c.parentId) || [];
        arr.push(c);
        replyMap.set(c.parentId, arr);
      }
    }

    for (const [, replies] of replyMap) {
      replies.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }

    if (rootComments.length === 0) {
      this.container.innerHTML = '<p class="comment-list__empty">Нет комментариев</p>';
      return;
    }

    const renderTree = (comment: IComment, depth: number): void => {
      const item = new CommentItem(
        comment,
        depth,
        this.onReply,
        this.onRatingChange,
        this.onFavoriteToggle
      );
      this.container.appendChild(item.getElement());
      this.itemComponents.set(comment.id, item);

      const replies = replyMap.get(comment.id) || [];
      for (const reply of replies) {
        renderTree(reply, depth + 1);
      }
    };

    for (const root of rootComments) {
      renderTree(root, 0);
    }
  }

  private renderParentIndicator(parent: IComment, _child: IComment): void {
    const text = parent.text.length > 120
      ? parent.text.substring(0, 120) + '...'
      : parent.text;

    const indicator = document.createElement('div');
    indicator.className = 'comment-item__parent-indicator';
    indicator.innerHTML = `
      <div class="comment-item__parent-card">
        <img class="comment-item__parent-avatar"
          src="${parent.avatar}"
          alt="${parent.author}"
          width="24" height="24" loading="lazy" />
        <div class="comment-item__parent-info">
          <div class="comment-item__parent-header">
            <span class="comment-item__parent-author">${this.escapeHtml(parent.author)}</span>
            <span class="comment-item__parent-date">${formatDate(parent.date)}</span>
          </div>
          <p class="comment-item__parent-text">${this.escapeHtml(text)}</p>
        </div>
      </div>
    `;
    this.container.appendChild(indicator);
  }

  updateCommentInTree(commentId: string, comments: IComment[]): void {
    const comment = comments.find((c) => c.id === commentId);
    if (comment) {
      const item = this.itemComponents.get(commentId);
      if (item) {
        item.updateComment(comment);
      }
    }
  }

  getElement(): HTMLElement {
    return this.container;
  }

  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}
