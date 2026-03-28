const express = require('express');
const OSuser_router = express();
require('dotenv').config();

const bodyParser = require('body-parser');

OSuser_router.use(bodyParser.json());
OSuser_router.use(bodyParser.urlencoded({ extended: true}));

const session = require('express-session');

OSuser_router.set('view engine', 'ejs');
OSuser_router.set('views', './views');

// const multer = require('multer');
// const path = require('path');
OSuser_router.use(express.static('public'));

const sessionSecretKey = process.env.SESSION_SECRET_KEY;

OSuser_router.use(session({
    secret: sessionSecretKey,
    resave: false,
    saveUninitialized: true,
    cookie: { secure: true}
}))

const OSusercontroller = require("../controller/OSuserController");

OSuser_router.get('/login',OSusercontroller.loginloader);

OSuser_router.post('/login',OSusercontroller.verifylogin);

OSuser_router.get('/profile',OSusercontroller.profile)

module.exports = OSuser_router;