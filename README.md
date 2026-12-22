# ТОО детский сад «Нурай Лимитед» — лендинг

Next.js 16 + Tailwind CSS 4, статический экспорт (`out/`). Языки: русский (по умолчанию) и казахский, переключение только кнопкой RU / KZ.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # статический сайт в out/
```

## Фотографии
Все фото лежат в `public/images/gallery/` в формате WebP (длинная сторона ≤ 1440 px) — по одному файлу на снимок.
Имя файла без расширения — id фото. Где какое фото показывается, задаётся в `lib/photo-placement.ts`,
подписи на двух языках — в `lib/translations.ts` → `photos`.

| Раздел | Фото |
|---|---|
| Главная | `main-page` |
| О нас | `group-room` |
| Группы | `group-room-corner`, `locker-room` |
| Обучение и развитие | `role-play`, `matching-game`, `learning-materials`, `fine-motor-materials`, `teaching-kits` |
| Кружки | `dance-performance`, `autumn-crafts`, `logic-blocks` |
| Инфраструктура | `medical-room`, `head-office`, `sports-equipment` |
| Питание | `food` — пока нет фото, показывается прежнее оформление |
| Галерея | все фото по одному разу (порядок — `PLACEMENT.gallery`) |

Как добавить новое фото:
1. Положите JPG/PNG в `public/images/gallery/` (латиница, например `food.jpg`).
2. Выполните `npm run photos:convert` — файл заменится WebP-копией (оригинал удаляется, чтобы не хранить дубликаты).
3. При необходимости укажите его в `lib/photo-placement.ts` и добавьте подпись в `lib/translations.ts`. Без этого фото просто появится в конце галереи.

Превью для карточек создаются автоматически перед `npm run dev` / `npm run build` в `public/images/optimized/` (папка в `.gitignore`).
Логотип: `public/images/logo.png` (если файла нет, показывается встроенный знак).

## Кружки и дополнительные занятия
Тексты — `lib/translations.ts` (`clubs.clubs` и `clubs.extra`), оформление карточек — `components/Clubs.tsx`.
Иллюстрации карточек — [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (MIT License),
файлы в `public/images/illustrations/`, лицензия рядом: `LICENSE-fluent-emoji.txt`.

## Документы
Впишите ссылки (Google Drive, Облако Mail.ru и т.п.) в `lib/documents.ts`: заглушка сменится карточками.

## Контакты, WhatsApp, карта 2GIS, Instagram
`lib/contacts.ts`:
- `whatsapp` — номер для WhatsApp (сейчас 8 701 143 82 84);
- `map.embedUrl` — код виджета 2GIS (пусто → иллюстрированный блок с кнопкой «Открыть в 2GIS»);
- `instagram` — пока не указан, не показывается.

## Тексты
Все тексты на двух языках — в `lib/translations.ts`.

## Публикация
- **Vercel** — импортировать репозиторий, настройки по умолчанию.
- **GitHub Pages** — workflow `.github/workflows/deploy.yml` уже готов (Settings → Pages → Source: GitHub Actions).
  Собственный домен задан в `public/CNAME` (`nurai-kidss.edu.kz`): пока этот файл есть, сайт собирается от корня `/`
  без префикса `/nurai-limited-kids`. Тот же домен должен быть указан в Settings → Pages → Custom domain.
  Если файл удалить, сайт соберётся для адреса `user.github.io/nurai-limited-kids`.
