export class FavoriteControl {
  private container: HTMLElement;
  private isFavorite: boolean;
  private onToggle: () => void;

  constructor(isFavorite: boolean, onToggle: () => void) {
    this.isFavorite = isFavorite;
    this.onToggle = onToggle;
    this.container = document.createElement('button');
    this.render();
  }

  private render(): void {
    const icon = this.isFavorite ? '★' : '☆';
    const text = this.isFavorite ? 'В избранном' : 'В избранное';
    const activeClass = this.isFavorite ? 'active' : '';

    this.container.className = `favorite-btn ${activeClass}`;
    this.container.setAttribute('aria-label', text);
    this.container.innerHTML = `${icon} <span>${text}</span>`;

    this.container.onclick = () => {
      this.isFavorite = !this.isFavorite;
      this.onToggle();
    };
  }

  getElement(): HTMLElement {
    return this.container;
  }
}
