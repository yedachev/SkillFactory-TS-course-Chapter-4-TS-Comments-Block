# Этап 5 — Рейтинг комментариев (+1 / -1)

## Реализовано

- Кнопки «▲» и «▼» на каждом комментарии
- Изменение на ±1 (строго один голос на комментарий)
- Голос сохраняется в localStorage (`sf_votes`)
- После перезагрузки голос виден (кнопки заблокированы)
- Визуальная подсветка:
  - ▲ активна → зелёный фон
  - ▼ активна → красный фон
  - Неактивные кнопки → `opacity: 0.35`, `cursor: not-allowed`
- Значение рейтинга:
  - Положительное → зелёный цвет, префикс `+`
  - Отрицательное → красный цвет
  - Ноль → серый
- Рейтинг по умолчанию = 0

## Ключевые файлы

- `src/components/RatingControl.ts`
- `src/services/StorageService.ts` — `loadVotes()` / `saveVotes()`
- `src/components/App.ts` — `changeRating(commentId, delta)`

## Принцип работы

```typescript
// RatingControl constructor
this.votes = StorageService.loadVotes();  // загружаем голоса

// render()
const userVote = this.votes[commentId];
const disabled = userVote !== undefined;  // уже голосовал → блокируем

// click ▲
this.votes[commentId] = 1;
StorageService.saveVotes(this.votes);
this.onChange(1);  // → App.changeRating → comment.rating += 1
```
