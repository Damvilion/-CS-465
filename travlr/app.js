const path = require('node:path');
const express = require('express');

const app = express();
const publicDirectory = path.join(__dirname, 'public');

app.use(express.static(publicDirectory));

module.exports = app;

