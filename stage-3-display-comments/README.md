# Этап 3 — Отображение комментариев из localStorage

## Реализовано

- `StorageService` — статический класс, единственная точка доступа к localStorage
- Три ключа хранения:
  - `sf_comments` — все комментарии (JSON-массив `IComment[]`)
  - `sf_votes` — голоса пользователя (`{ [commentId]: 1 | -1 }`)
  - `sf_favorites` — ID избранных (`string[]`)
- Mock-данные: 5 комментариев (2 корневых + 2 ответа + 1 ответ на ответ)
- Аватары: `https://picsum.photos/seed/{author}/40` (40×40, консистентны по имени)
- Авторы: 8 русских имён, случайный выбор при создании
- `CommentItem` — карточка комментария:
  - Аватар 40×40 (круглый)
  - Имя автора (жирный) + дата (серая, относительная: «1 ч. назад», «Только что»)
  - Текст с экранированием HTML
  - Футер: рейтинг, избранное, кнопка «Ответить»
- Данные восстанавливаются из localStorage при загрузке

## Ключевые файлы

- `src/services/StorageService.ts`
- `src/data/mockData.ts`
- `src/components/CommentItem.ts`
- `src/components/CommentList.ts`
- `src/styles/main.css` — секция «Comment Item»

## Методы StorageService

| Метод | Возврат | Описание |
|-------|---------|----------|
| `loadComments()` | `IComment[]` | Загрузка из LS, fallback `[]` |
| `saveComments(data)` | `void` | Сохранение в LS |
| `loadVotes()` | `IVoteRecord` | Загрузка голосов, fallback `{}` |
| `saveVotes(data)` | `void` | Сохранение голосов |
| `loadFavorites()` | `string[]` | Загрузка ID избранных, fallback `[]` |
| `saveFavorites(ids)` | `void` | Сохранение ID избранных |
