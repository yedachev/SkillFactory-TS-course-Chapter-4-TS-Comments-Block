# Этап 4 — Ответы на комментарии (вложенность до 2 уровней)

## Реализовано

- Кнопка «Ответить» на комментариях уровня 0 и 1
- На уровне 2 кнопка скрыта (`level < MAX_NESTING_LEVEL`)
- Inline-форма ответа открывается под комментарием (тот же `CommentForm`, другие параметры)
- Визуальное отличие:
  - Уровень 1: `border-left: 2px solid #d1d5db` + `padding-left: 20px`, карточка `margin-left: 20px`
  - Уровень 2: `border-left: 2px solid #d1d5db` + `padding-left: 20px`, карточка `margin-left: 40px`
- При добавлении ответа:
  - `parent.repliesCount += 1`
  - Если `level === 2`: `grandparent.repliesCount += 1`
- Адаптивность: на 768px/480px отступы уменьшаются

## Ключевые файлы

- `src/components/CommentItem.ts` — кнопка «Ответить», форма, toggle
- `src/components/App.ts` — метод `addReply(parentId, text, author)`
- `src/styles/main.css` — `.comment-item--nested-*`

## Логика вложенности

```
Уровень 0 (корень)     ← «Ответить» активно
  ├── Уровень 1         ← «Ответить» активно
  │    └── Уровень 2    ← кнопка скрыта
```
