import type { ISortState, SortField } from '../types';

export class SortPanel {
  private container: HTMLElement;
  private sortState: ISortState;
  private showFavoritesOnly: boolean;
  private showParents: boolean;
  private onSortChange: (state: ISortState) => void;
  private onFilterChange: (favoritesOnly: boolean) => void;
  private onParentsToggle: (show: boolean) => void;

  constructor(
    initialSort: ISortState,
    onSortChange: (state: ISortState) => void,
    onFilterChange: (favoritesOnly: boolean) => void,
    onParentsToggle: (show: boolean) => void
  ) {
    this.sortState = initialSort;
    this.showFavoritesOnly = false;
    this.showParents = false;
    this.onSortChange = onSortChange;
    this.onFilterChange = onFilterChange;
    this.onParentsToggle = onParentsToggle;
    this.container = document.createElement('div');
    this.container.className = 'sort-panel';
    this.render();
  }

  private render(): void {
    const fields: { key: SortField; label: string }[] = [
      { key: 'date', label: 'Дате' },
      { key: 'rating', label: 'Оценкам' },
      { key: 'repliesCount', label: 'Ответам' },
    ];

    const buttons = fields
      .map((f) => {
        const isActive = this.sortState.field === f.key;
        const arrow = isActive
          ? this.sortState.order === 'asc'
            ? '▲'
            : '▼'
          : '';
        const activeClass = isActive ? 'active' : '';
        return `<button class="sort-btn ${activeClass}" data-field="${f.key}">
          По ${f.label} <span class="sort-arrow">${arrow}</span>
        </button>`;
      })
      .join('');

    const checkboxHtml = this.showFavoritesOnly ? 'checked' : '';
    const parentsCheckboxHtml = this.showParents ? 'checked' : '';

    this.container.innerHTML = `
      <div class="sort-buttons">${buttons}</div>
      <div class="sort-filters">
        <label class="favorites-filter">
          <input type="checkbox" class="favorites-checkbox" ${checkboxHtml} />
          Только избранное
        </label>
        <label class="favorites-filter parents-filter" style="visibility:${this.showFavoritesOnly ? 'visible' : 'hidden'}">
          <input type="checkbox" class="parents-checkbox" ${parentsCheckboxHtml} />
          Показать родительское сообщение
        </label>
      </div>
    `;

    this.container.querySelectorAll('.sort-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const field = (btn as HTMLElement).dataset.field as SortField;
        if (this.sortState.field === field) {
          this.sortState.order = this.sortState.order === 'asc' ? 'desc' : 'asc';
        } else {
          this.sortState.field = field;
          this.sortState.order = 'desc';
        }
        this.onSortChange({ ...this.sortState });
        this.updateButtons();
      });
    });

    this.container.querySelector('.favorites-checkbox')?.addEventListener('change', (e) => {
      this.showFavoritesOnly = (e.target as HTMLInputElement).checked;
      this.onFilterChange(this.showFavoritesOnly);
      this.updateParentsVisibility();
    });

    this.container.querySelector('.parents-checkbox')?.addEventListener('change', (e) => {
      this.showParents = (e.target as HTMLInputElement).checked;
      this.onParentsToggle(this.showParents);
    });
  }

  private updateButtons(): void {
    const buttons = this.container.querySelectorAll('.sort-btn');
    buttons.forEach((btn) => {
      const field = (btn as HTMLElement).dataset.field as SortField;
      const isActive = this.sortState.field === field;
      const arrowEl = btn.querySelector('.sort-arrow') as HTMLElement;

      btn.classList.toggle('active', isActive);

      if (isActive) {
        arrowEl.textContent = this.sortState.order === 'asc' ? '▲' : '▼';
      } else {
        arrowEl.textContent = '';
      }
    });
  }

  getElement(): HTMLElement {
    return this.container;
  }

  getSortState(): ISortState {
    return this.sortState;
  }

  getShowFavoritesOnly(): boolean {
    return this.showFavoritesOnly;
  }

  getShowParents(): boolean {
    return this.showParents;
  }

  setShowFavoritesOnly(show: boolean): void {
    if (this.showFavoritesOnly === show) return;
    this.showFavoritesOnly = show;
    const checkbox = this.container.querySelector('.favorites-checkbox') as HTMLInputElement;
    if (checkbox) {
      checkbox.checked = show;
    }
    this.updateParentsVisibility();
    this.onFilterChange(show);
  }

  private updateParentsVisibility(): void {
    const parentsLabel = this.container.querySelector('.parents-filter') as HTMLElement;
    if (parentsLabel) {
      parentsLabel.style.visibility = this.showFavoritesOnly ? 'visible' : 'hidden';
    }
    if (!this.showFavoritesOnly) {
      this.showParents = false;
      const pc = this.container.querySelector('.parents-checkbox') as HTMLInputElement;
      if (pc) pc.checked = false;
    }
  }
}
