const ossetting = require("../model/OSmodel");
const OSuser = require("../model/OSusermodel");
const bcrypt = require('bcrypt');

const login = (req, res) => {
    res.send('Hello,');
}

const registration = async (req, res) => {
    try {
        const osSoftwear = await ossetting.find({});

        if (osSoftwear.length > 0) {
            return res.redirect('/login');  
        }

        return res.render('registration');  

    } catch (error) {
        console.error(error.message);
        return res.status(500).send('Server Error');
    }
};


module.exports = {
    registration,
    login
}