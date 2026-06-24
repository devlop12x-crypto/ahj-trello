# AHJ Trello — Drag & Drop Board

[![Build and Deploy](https://github.com/devlop12x-crypto/ahj-trello/actions/workflows/deploy.yml/badge.svg)](https://github.com/devlop12x-crypto/ahj-trello/actions/workflows/deploy.yml)

🔗 **[GitHub Pages →](https://devlop12x-crypto.github.io/ahj-trello/)**

---

## Описание

Внутрикорпоративная система управления задачами в стиле Trello.

### Возможности

- **3 фиксированные колонки** (TODO / IN PROGRESS / DONE)
- **Добавление карточек** — кнопка «Add another card» раскрывает форму; подтверждение Enter или кнопкой «Add Card»
- **Удаление карточек** — крестик появляется при наведении
- **Drag & Drop** — перетаскивание карточек внутри колонки и между колонками через mouse events; ghost следует за курсором с сохранением точки захвата
- **LocalStorage** — состояние доски сохраняется между обновлениями страницы

## Стек

| Инструмент       | Версия          |
|------------------|-----------------|
| Webpack          | 5               |
| Babel            | 7               |  
| yarn             | 1.x             |
| GitHub Actions   | —               |
| ESLint           | 8 (airbnb-base) |

## Запуск

```bash
yarn install
yarn start      # dev-сервер
yarn build      # production-сборка → dist/
```
