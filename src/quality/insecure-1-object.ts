import type { IncomingMessage, ServerResponse } from 'http';

const express = require('express');
const bodyParser = require('body-parser');
const pug = require('pug');

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

app.post(
  '/',
  (
    req: IncomingMessage & { body: { username?: string } },
    res: ServerResponse & { send: (html: string) => void }
  ) => {
    const input = req.body.username || '';

    const template = `
doctype html
html
  head
    title Hello world
  body
    form(action='/' method='post')
      input#username.form-control(type='text' name='username' value=username)
      button.btn.btn-primary(type='submit') Submit
    p Hello #{username}`;

    const fn = pug.compile(template);
    const html = fn({ username: input });
    res.send(html);
  }
);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
