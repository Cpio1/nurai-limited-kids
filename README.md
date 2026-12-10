# ТОО детский сад «Нурай Лимитед» — лендинг

Next.js 16 + Tailwind CSS 4, статический экспорт (`out/`). Языки: русский (по умолчанию) и казахский, переключение только кнопкой RU / KZ.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # статический сайт в out/
```

## Как добавить фото
Положите файлы в `public/images/` и перезапустите `npm run dev` / `npm run build` — скрипт `scripts/detect-photos.mjs` сам найдёт их и сделает оптимизированные WebP-копии.

| Файл | Где появится |
|---|---|
| `public/images/main-page.jpg` | Главный экран (вместо иллюстрации) |
| `public/images/main-page2.jpg` | «О нас» |
| `public/images/food.jpg` | «Питание» |
| `public/images/logo.png` | Логотип в шапке и подвале |
| `public/images/clubs/robotics.jpg`, `pottery.jpg` | Карточки кружков |
| `public/images/gallery/*` | Галерея (с просмотром во весь экран) |

Пока фото нет, показываются иллюстрации и аккуратные заглушки. Сгенерированных фотографий детей на сайте нет.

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
