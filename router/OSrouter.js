const express = require('express');
const OS_router = express();

const bodyParser = require('body-parser');

OS_router.use(bodyParser.json());
OS_router.use(bodyParser.urlencoded({ extended: true}));

OS_router.set('view engine', 'ejs');
OS_router.set('views', './views');

const multer = require('multer');
const path = require('path');
OS_router.use(express.static('public'));

const storage = multer.diskStorage({
    destination: function (req, file, cb){
        cb(null, path.join(__dirname, '../public/images'))
    },
    filename: function (req, file, cb){
        const name = Date.now() + '-' + file.originalname;
        cb(null, name);
    }
});

const uplode = multer({storage: storage});


const OScontroller = require("../controller/OScontroller")

OS_router.get('/login',OScontroller.login);

OS_router.get('/registration',OScontroller.registration);

module.exports = OS_router