# Playwright Wikipedia Tests

Автотесты на Playwright для главной страницы Wikipedia.


## Что проверяет

1. Наличие текстов на странице - заголовок, логотип, поле поиска.
2. Работа с формой поиска - ввод запроса, отправка, проверка результата.
3. Переход на другую страницу - открытие английского раздела Wikipedia.


## Результат прогона
![Скриншот тестов](screenshot.png)


## Установка и запуск

```bash
npm install
npx playwright install chromium
npx playwright test