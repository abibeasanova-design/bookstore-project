# Bookstore Project

Учебный проект, демонстрирующий разработку веб-приложения для книжного магазина с использованием Node.js, Express, Sequelize и PostgreSQL. Проект реализует CRUD-операции для 6 сущностей предметной области «Книжный магазин»: категории, книги, списки цен, продажи, книги в списке цен и книги в продаже.

## Установка

1. Клонируйте репозиторий:
```bash
git clone https://github.com/abibeasanova-design/bookstore-project.git
cd bookstore-project
```
2. Установите зависимости:

```bash
cd bookstore-app
npm install
```
3. Настройте переменные окружения в файле `.env` (в корне проекта):

```env
POSTGRESDB_USER=bookstore
POSTGRESDB_ROOT_PASSWORD=123456
POSTGRESDB_DATABASE=bookstore_db
POSTGRESDB_LOCAL_PORT=5433
POSTGRESDB_DOCKER_PORT=5432

NODE_LOCAL_PORT=6868
NODE_DOCKER_PORT=8080
```
4. Запустите контейнеры:

```bash
docker compose up -d --build
```

## Использование

После запуска приложение доступно по адресу:

```
http://localhost:6868
```

Документация API (Swagger UI):

```
http://localhost:6868/api-docs/
```

Пример запроса к API:

```
GET http://localhost:6868/api/books
```

## Вклад

Проект является учебным. Предложения и исправления приветствуются через pull request.

## Документация

- Swagger UI: `http://localhost:6868/api-docs/`
- Исходный код: `bookstore-app/`

## Лицензия

ISC

## Контакты

Автор: Асанова Абибе  
GitHub: https://github.com/abibeasanova-design

## Благодарности

Проект использует следующие open-source библиотеки: Express, Sequelize, pg, pg-hstore, cors, dotenv, swagger-ui-express, swagger-jsdoc.