# Школа балета «Арабеск»

Одностраничный сайт школы балета (референс — azbukabaleta.ru) с формой записи,
которая отправляет заявку письмом через SMTP mail.ru.

## Запуск

```bash
npm install
npm start          # http://localhost:3210
```

## Иконка

`public/favicon.svg` — эмодзи «пуанты» из набора [Twemoji](https://github.com/twitter/twemoji)
(© Twitter, лицензия CC-BY 4.0 — свободное использование с указанием авторства).

## Структура

- `public/` — фронтенд (index.html, styles.css, script.js)
- `server.js` — статика + `POST /api/lead`, отправка письма через nodemailer (smtp.mail.ru:465)
- `.env` — учётные данные почты (в git не попадает):
  - `MAIL_USER` — от кого слать (логин SMTP)
  - `MAIL_PASS` — пароль приложения mail.ru
  - `MAIL_TO` — кому слать заявки
  - `PORT` — порт сервера
