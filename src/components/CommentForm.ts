import { MAX_COMMENT_LENGTH, getRandomAuthor } from '../types';

export class CommentForm {
  private container: HTMLElement;
  private onSubmit: (text: string, author: string, parentId: string | null) => void;
  private parentId: string | null;
  private buttonText: string;
  private placeholder: string;

  constructor(
    onSubmit: (text: string, author: string, parentId: string | null) => void,
    parentId: string | null = null,
    buttonText: string = 'Отправить',
    placeholder: string = 'Введите ваш комментарий...'
  ) {
    this.onSubmit = onSubmit;
    this.parentId = parentId;
    this.buttonText = buttonText;
    this.placeholder = placeholder;
    this.container = document.createElement('div');
    this.container.className = parentId ? 'comment-form reply-form' : 'comment-form';
    this.render();
  }

  private render(): void {
    this.container.innerHTML = `
      <div class="comment-form__inner">
        <textarea
          class="comment-form__textarea"
          placeholder="${this.placeholder}"
          rows="3"
        ></textarea>
        <div class="comment-form__footer">
          <span class="comment-form__counter">
            <span class="comment-form__current">0</span> / ${MAX_COMMENT_LENGTH}
          </span>
          <span class="comment-form__error" style="display:none">
            Превышен лимит символов!
          </span>
          <button class="comment-form__submit" type="button">
            ${this.buttonText}
          </button>
        </div>
      </div>
    `;

    const textarea = this.container.querySelector('.comment-form__textarea') as HTMLTextAreaElement;
    const counter = this.container.querySelector('.comment-form__current') as HTMLElement;
    const error = this.container.querySelector('.comment-form__error') as HTMLElement;
    const submitBtn = this.container.querySelector('.comment-form__submit') as HTMLButtonElement;

    const updateCounter = () => {
      const len = textarea.value.length;
      counter.textContent = String(len);

      if (len > MAX_COMMENT_LENGTH) {
        error.style.display = 'inline';
        submitBtn.disabled = true;
        submitBtn.classList.add('disabled');
        counter.classList.add('comment-form__counter--over');
        textarea.classList.add('comment-form__textarea--error');
      } else {
        error.style.display = 'none';
        counter.classList.remove('comment-form__counter--over');
        textarea.classList.remove('comment-form__textarea--error');
        if (len === 0) {
          submitBtn.disabled = true;
          submitBtn.classList.add('disabled');
        } else {
          submitBtn.disabled = false;
          submitBtn.classList.remove('disabled');
        }
      }
    };

    updateCounter();
    textarea.addEventListener('input', updateCounter);

    textarea.addEventListener('paste', (e: ClipboardEvent) => {
      const clipboardData = e.clipboardData;
      if (clipboardData && clipboardData.files.length > 0) {
        e.preventDefault();
        return;
      }
    });

    textarea.addEventListener('dragover', (e: DragEvent) => {
      e.preventDefault();
    });

    textarea.addEventListener('drop', (e: DragEvent) => {
      e.preventDefault();
    });

    submitBtn.disabled = true;
    submitBtn.classList.add('disabled');

    submitBtn.addEventListener('click', () => {
      const text = textarea.value.trim();
      if (text.length > 0 && text.length <= MAX_COMMENT_LENGTH) {
        const author = getRandomAuthor();
        this.onSubmit(text, author, this.parentId);
        textarea.value = '';
        updateCounter();
      }
    });
  }

  getElement(): HTMLElement {
    return this.container;
  }

  reset(): void {
    this.render();
  }
}
