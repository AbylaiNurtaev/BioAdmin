# 📊 BioSlim Admin Panel

Современная админ-панель для мониторинга метрик приложения BioSlim.

## 🚀 Быстрый старт

### Установка зависимостей

```bash
npm install
```

### Запуск в режиме разработки

```bash
npm run dev
```

Приложение будет доступно по адресу: `http://localhost:3001`

### Сборка для продакшена

```bash
npm run build
```

### Предпросмотр продакшен сборки

```bash
npm run preview
```

## 📋 Требования

- Node.js 18+ 
- API сервер доступен по адресу: `https://honied-beulah-journalistically.ngrok-free.dev`

## 🎨 Особенности

- ✨ Современный и роскошный UI/UX дизайн
- 📱 Полная мобильная адаптация
- 🔄 Автоматическое обновление метрик каждую минуту
- 📊 Интерактивные графики и диаграммы
- 🎯 Отображение всех метрик из API
- 💫 Плавные анимации и переходы
- 🌈 Градиентные эффекты и glassmorphism

## 📡 API Endpoints

Приложение использует следующие эндпоинты:

- `GET /admin/metrics` - Все метрики
- `GET /admin/metrics/total-users` - Общее количество пользователей
- `GET /admin/metrics/notification-subscribers` - Подписки на уведомления
- `GET /admin/metrics/today-scans` - Сканы еды сегодня
- `GET /admin/metrics/language-distribution` - Распределение по языкам
- `GET /admin/metrics/new-users-today` - Новые пользователи сегодня
- `GET /admin/metrics/retention/day2` - Retention на 2-й день
- `GET /admin/metrics/retention/day7` - Retention на 7-й день
- `GET /admin/metrics/avg-scans-per-user` - Среднее сканов на пользователя
- `GET /admin/metrics/users-with-5-plus-scans` - Пользователи с ≥5 сканами

## 🛠 Технологии

- **React 18** - UI библиотека
- **TypeScript** - Типизация
- **Vite** - Сборщик
- **Tailwind CSS** - Стилизация
- **Recharts** - Графики и диаграммы
- **Axios** - HTTP клиент
- **Lucide React** - Иконки

## 📱 Мобильная адаптация

Приложение полностью адаптировано для мобильных устройств:
- Адаптивная сетка карточек
- Оптимизированные размеры шрифтов
- Удобная навигация на touch-устройствах
- Responsive графики

## 🎨 Дизайн

- Темная тема с градиентным фоном
- Glassmorphism эффекты
- Плавные анимации и hover-эффекты
- Цветовая индикация для retention метрик
- Интерактивные элементы с визуальной обратной связью
