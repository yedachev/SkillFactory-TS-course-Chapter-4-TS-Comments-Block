# Этап 6 — Избранное

## Реализовано

- Кнопка `☆ В избранное` / `★ В избранном` на каждом комментарии
- Toggle: повторное нажатие убирает
- Иконка: ☆ ↔ ★ (жёлтая)
- Текст: «В избранное» ↔ «В избранном»
- `FavoriteControl` — чисто UI, не трогает localStorage
- Вся логика данных — в `App.toggleFavorite()`
- Хранение в `sf_favorites` (массив ID) и `sf_comments.isFavorite`
- При включённом фильтре «Только избранное» и удалении последнего избранного — фильтр авто-сбрасывается

## Ключевые файлы

- `src/components/FavoriteControl.ts` — UI (15 строк, без LS)
- `src/components/App.ts` — `toggleFavorite(commentId)`, `applyFavoritesFromStorage()`
- `src/services/StorageService.ts` — `loadFavorites()` / `saveFavorites()`

## Принцип (единый источник правды — App)

```
FavoriteControl.onclick
  → this.onToggle()
    → App.toggleFavorite(commentId)
      → comment.isFavorite = !comment.isFavorite
      → StorageService.saveComments()
      → обновить sf_favorites
      → авто-сброс фильтра если избранных 0
      → refreshList()
```
