# AI Sticker Bot

Telegram-бот, который генерирует персональные стикеры из фотографий пользователя с помощью AI.

## Как это работает

1. Пользователь отправляет боту фото
2. Бот отправляет изображение в [Replicate API](https://replicate.com) — модель image-to-image преобразует его в стикер
3. Готовый стикер-пак возвращается прямо в чат

## Стек

- **Runtime:** Node.js, TypeScript
- **Framework:** Nest.js
- **Telegram:** Telegraf + Telegram Bot API
- **AI:** Replicate API (image-to-image)
- **Database:** PostgreSQL
- **Infrastructure:** Docker

## Запуск локально

```bash
# 1. Клонировать репозиторий
git clone https://github.com/mor3hate/nest-telegram-stickers
cd nest-telegram-stickers

# 2. Установить зависимости
npm install

# 3. Создать .env файл
cp config/.env.example config/.env
# Заполнить BOT_TOKEN, REPLICATE_API_TOKEN, DATABASE_URL

# 4. Запустить
npm run start:dev
```

## Переменные окружения

| Переменная            | Описание                        |
| --------------------- | ------------------------------- |
| `BOT_TOKEN`           | Токен бота от @BotFather        |
| `REPLICATE_API_TOKEN` | API ключ Replicate              |
| `DATABASE_URL`        | Строка подключения к PostgreSQL |

## Структура проекта

```
src/
├── bot/          # Обработчики команд и сообщений Telegram
├── replicate/    # Интеграция с Replicate API
├── stickers/     # Логика генерации и обработки стикеров
└── users/        # Управление пользователями
```
