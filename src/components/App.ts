import type { IComment, ISortState } from '../types';
import { CommentModel } from '../models/Comment';
import { StorageService } from '../services/StorageService';
import { generateMockComments } from '../data/mockData';
import { CommentForm } from './CommentForm';
import { CommentList } from './CommentList';
import { SortPanel } from './SortPanel';

export class App {
  private container: HTMLElement;
  private comments: IComment[];
  private commentForm: CommentForm;
  private sortPanel: SortPanel;
  private commentList: CommentList;

  constructor(rootElement: HTMLElement) {
    this.container = rootElement;
    this.container.className = 'app';

    this.comments = StorageService.loadComments();
    if (this.comments.length === 0) {
      this.comments = generateMockComments();
      StorageService.saveComments(this.comments);
    }

    this.applyFavoritesFromStorage();

    this.commentForm = new CommentForm(
      (text, author) => this.addComment(text, author)
    );

    this.sortPanel = new SortPanel(
      { field: 'date', order: 'desc' },
      (state) => this.onSortChange(state),
      (favoritesOnly) => this.onFilterChange(favoritesOnly),
      (show) => this.onParentsToggle(show)
    );

    this.commentList = new CommentList(
      (parentId, text, author) => this.addReply(parentId, text, author),
      (commentId, delta) => this.changeRating(commentId, delta),
      (commentId) => this.toggleFavorite(commentId)
    );

    this.render();
  }

  private applyFavoritesFromStorage(): void {
    const favIds = StorageService.loadFavorites();
    for (const comment of this.comments) {
      comment.isFavorite = favIds.includes(comment.id);
    }
  }

  private render(): void {
    this.container.innerHTML = `
      <div class="app__header">
        <h1 class="app__title">Комментарии</h1>
        <p class="app__subtitle">Оставьте ваш комментарий и оцените другие</p>
      </div>
      <div class="app__form"></div>
      <div class="app__controls"></div>
      <div class="app__list"></div>
    `;

    const formSlot = this.container.querySelector('.app__form');
    if (formSlot) formSlot.appendChild(this.commentForm.getElement());

    const controlsSlot = this.container.querySelector('.app__controls');
    if (controlsSlot) controlsSlot.appendChild(this.sortPanel.getElement());

    const listSlot = this.container.querySelector('.app__list');
    if (listSlot) listSlot.appendChild(this.commentList.getElement());

    this.refreshList();
  }

  private refreshList(): void {
    this.commentList.renderFiltered(
      this.comments,
      this.sortPanel.getSortState(),
      this.sortPanel.getShowFavoritesOnly(),
      this.sortPanel.getShowParents()
    );
  }

  private addComment(text: string, author: string): void {
    const comment = new CommentModel(text, author, null, 0);
    this.comments.unshift(comment.toJSON());
    StorageService.saveComments(this.comments);
    this.refreshList();
  }

  private addReply(parentId: string, text: string, author: string): void {
    const parent = this.comments.find((c) => c.id === parentId);
    if (!parent) return;

    const level = parent.level + 1;
    const reply = new CommentModel(text, author, parentId, level);
    this.comments.push(reply.toJSON());

    parent.repliesCount += 1;

    if (level === 2) {
      const grandparent = this.comments.find((c) => c.id === parent.parentId);
      if (grandparent) {
        grandparent.repliesCount += 1;
      }
    }

    StorageService.saveComments(this.comments);
    this.refreshList();
  }

  private changeRating(commentId: string, delta: 1 | -1): void {
    const comment = this.comments.find((c) => c.id === commentId);
    if (comment) {
      comment.rating += delta;
      StorageService.saveComments(this.comments);
      this.commentList.updateCommentInTree(commentId, this.comments);
    }
  }

  private toggleFavorite(commentId: string): void {
    const comment = this.comments.find((c) => c.id === commentId);
    if (comment) {
      comment.isFavorite = !comment.isFavorite;
      StorageService.saveComments(this.comments);

      const favIds = StorageService.loadFavorites();
      if (comment.isFavorite) {
        if (!favIds.includes(commentId)) favIds.push(commentId);
      } else {
        const idx = favIds.indexOf(commentId);
        if (idx !== -1) favIds.splice(idx, 1);
      }
      StorageService.saveFavorites(favIds);

      if (!comment.isFavorite && favIds.length === 0 && this.sortPanel.getShowFavoritesOnly()) {
        this.sortPanel.setShowFavoritesOnly(false);
      }

      this.refreshList();
    }
  }

  private onSortChange(_state: ISortState): void {
    this.refreshList();
  }

  private onFilterChange(_favoritesOnly: boolean): void {
    this.refreshList();
  }

  private onParentsToggle(_show: boolean): void {
    this.refreshList();
  }
}
