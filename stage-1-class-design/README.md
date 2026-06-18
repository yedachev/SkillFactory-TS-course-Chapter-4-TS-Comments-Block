# Этап 1 — Проектирование структуры классов

## Архитектура

Проект построен на ES6-классах с TypeScript, используется композиция (не наследование).

```
App (главный контроллер)
 ├── StorageService       — единственная точка работы с localStorage
 ├── CommentForm          — форма нового комментария / ответа
 ├── SortPanel            — сортировка + фильтры
 └── CommentList          — отрисовка дерева / плоского списка
      └── CommentItem     — один комментарий
           ├── RatingControl    — рейтинг ▲/▼
           ├── FavoriteControl  — избранное ★/☆
           └── CommentForm      — форма ответа (inline)
```

## Сущности

| Класс | Файл | Ответственность |
|-------|------|----------------|
| `App` | `components/App.ts` | Инициализация, связывание компонентов, обработка всех событий |
| `CommentModel` | `models/Comment.ts` | Модель данных: id, text, author, avatar, date, rating, isFavorite, parentId, level, repliesCount |
| `StorageService` | `services/StorageService.ts` | CRUD с localStorage: комментарии, голоса, избранное |
| `CommentForm` | `components/CommentForm.ts` | Форма с валидацией (1000 симв.), счётчик, запрет файлов |
| `CommentList` | `components/CommentList.ts` | Отрисовка списка: дерево (обычный режим) или плоский список (избранное) |
| `CommentItem` | `components/CommentItem.ts` | Карточка комментария: аватар, текст, рейтинг, избранное, ответ |
| `RatingControl` | `components/RatingControl.ts` | ▲/▼ ±1, голос сохраняется в LS, блокировка повторного голоса |
| `FavoriteControl` | `components/FavoriteControl.ts` | ★/☆ toggle, чисто UI (без доступа к LS) |
| `SortPanel` | `components/SortPanel.ts` | Сортировка (дата/рейтинг/ответы, asc/desc), фильтр «Только избранное», фильтр «Показать родительское сообщение» |

## Интерфейсы (`types.ts`)

```typescript
IComment      — id, text, author, avatar, date, rating, isFavorite, parentId, level, repliesCount
IVoteRecord   — { [commentId]: 1 | -1 }
ISortState    — { field: 'date'|'rating'|'repliesCount', order: 'asc'|'desc' }
```

## Константы

- `MAX_COMMENT_LENGTH = 1000`
- `MAX_NESTING_LEVEL = 2`
- `STORAGE_KEY_COMMENTS = 'sf_comments'`
- `STORAGE_KEY_VOTES = 'sf_votes'`
- `STORAGE_KEY_FAVORITES = 'sf_favorites'`
- `AUTHOR_NAMES` — 8 русских имён
- `AVATAR_URL(seed)` → `https://picsum.photos/seed/{name}/40`
