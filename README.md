# Роман Воробьев — сайт-визитка

Одностраничный сайт-портфолио. Чистый HTML, CSS и немного ванильного JavaScript:
без фреймворков, сборщиков и jQuery.

**Адрес:** https://rusgosunagib.github.io/

## Что внутри

| Файл | Назначение |
| --- | --- |
| `index.html` | Вся разметка и контент (RU + EN в одном файле) |
| `assets/css/site.css` | Стили, токены темы, адаптив |
| `assets/js/site.js` | Меню, переключатель языка, анимации, копирование почты |
| `assets/fonts/` | Локальные шрифты (Manrope, Unbounded, JetBrains Mono) |
| `assets/img/projects/` | Скриншоты проектов в WebP |
| `assets/resume-roman-vorobiev.docx` | Резюме для скачивания |

## Локальный запуск

```bash
python3 -m http.server 8000
# открыть http://127.0.0.1:8000/
```

Можно открыть и просто как файл, но локальный сервер надёжнее для шрифтов и путей.

## Языки

RU — по умолчанию. EN включается кнопкой в шапке, выбор запоминается в
`localStorage`. Тексты лежат парами в разметке:

```html
<span class="ru">Проекты</span>
<span class="en">Projects</span>
```

Скрытие — через `html[data-lang]` в CSS, поэтому страница работает и без JS.

## Публикация на GitHub Pages

1. Создать **публичный** репозиторий `RusGosuNagib.github.io`.
2. Залить содержимое этой папки в ветку `main`.
3. Settings → Pages → Source: *Deploy from a branch*, ветка `main`, папка `/ (root)`.
4. Через минуту сайт будет доступен по адресу `https://rusgosunagib.github.io/`.

`.nojekyll` уже добавлен — GitHub не будет прогонять файлы через Jekyll.

### Свой домен (позже)

Добавить в корень файл `CNAME` с доменом, например `vorobiev.dev`, и прописать
у регистратора `A`-записи на IP GitHub Pages либо `CNAME` на `rusgosunagib.github.io`.

## Шрифты

Manrope, Unbounded и JetBrains Mono распространяются по лицензии
[SIL Open Font License 1.1](https://openfontlicense.org/) и лежат локально —
внешние запросы к Google Fonts не выполняются.

## Проверки

- Нет внешних зависимостей и трекеров.
- Есть `prefers-reduced-motion`, `focus-visible`, skip-link, alt-тексты.
- Адаптив: 1440 / 1000 / 860 / 640 / 420 px.
