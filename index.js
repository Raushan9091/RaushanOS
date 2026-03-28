const express = require('express');
const app = express();
require('dotenv').config();

const mongoose = require('mongoose');

const OSrouter = require("./router/OSrouter");
const OSuserrouter = require("./router/OSuserRouter");

const isOSexisNot = require("./middleware/OSexit");

app.use(express.static('public'));

const database_url = process.env.DATABASE_URL;
const dbName = 'raushanos';

mongoose.connect(database_url);

const db = mongoose.connection;

db.on('error', console.error.bind(console, 'MongoDB connection error:'));

db.once('open', () => {
    console.log('Connected to database:', dbName);
});

app.use(isOSexisNot.isOSexistorNot)
app.use('/', OSrouter)
app.use('/', OSuserrouter);

app.get('/', (req, res) => {
    res.send('Hello, Raushan Welcome To OS!');
});

const PortNo = process.env.PORT;

app.listen(PortNo, () => {
    console.log(`Server is running on port ${PortNo}`);
});
