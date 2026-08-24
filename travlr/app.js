const path = require('node:path');
const express = require('express');
const hbs = require('hbs');

require('./app_api/models/db');

const app = express();
const publicDirectory = path.join(__dirname, 'public');
const appServerDirectory = path.join(__dirname, 'app_server');
const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');
const usersRouter = require('./app_server/routes/users');
const apiRouter = require('./app_api/routes');

app.set('views', path.join(appServerDirectory, 'views'));
app.set('view engine', 'hbs');

hbs.registerPartials(path.join(appServerDirectory, 'views', 'partials'));

app.use(express.json());
app.use('/api', apiRouter);
app.use('/', indexRouter);
app.use('/travel', travelRouter);
app.use('/users', usersRouter);
app.use(express.static(publicDirectory));

module.exports = app;
