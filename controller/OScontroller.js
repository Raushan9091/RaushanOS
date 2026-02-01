const ossetting = require("../model/OSmodel");
const OSuser = require("../model/OSusermodel");
const bcrypt = require('bcrypt');
const { request } = require("../router/OSrouter");
const { name } = require("ejs");

// const login = (req, res) => {
//     res.send('Hello,');
// }

const securePassword = async (password) => {
    try {
         const hashpassword = await bcrypt.hash(password, 10);
         return hashpassword
    }catch (error) {
        console.log(error.message);
    }
   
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

// const registrationSave = async (req, res) =>{
//     try {
//         const name  = req.body.profile;
//         const email = req.body.email;
//         const Mobile = req.body.Mobile;
//         const password = req.body.password;
//         const Confirm_password = await securePassword (req.body.Confirm_password);

//         const ossetting1 = new ossetting({
//             profile: name,
//             email: email,
//             mobile: Mobile,
//             password: password,
//             Confirm_password: Confirm_password 
//         });
//         await ossetting1.save();

//         const OSuser1 = new OSuser({
//             profile: name,
//             email: email,
//             mobile: Mobile,
//             password: password,
//             is_admin: 1
//         });
//         const userData = await OSuser1.save();

//         if(userData){
//             res.redirect('/login');
//         }
//         else{
//             res.render('registration', {message: 'Registration login has failed'});
//         }

//     }catch (error) {
//         console.error(error.message);
//     }

// }

const dashboard = (req, res) => {
    try {
        res.render('I am dashboard page');
    }catch (error){
        console.error(error.message);
    }
}

const registrationSave = async (req, res) => {
    try {
        console.log("BODY", req.body); //  ab data dikhega

        const { name, email, mobile, password } = req.body;

        if (!name || !mobile) {
            return res.send("Name or Mobile missing");
        }

        const hashedPassword = await securePassword(password);

        await ossetting.create({
            name,
            email,
            mobile,
            password: hashedPassword
        });

        await OSuser.create({
            name,
            email,
            mobile,
            password: hashedPassword,
            is_admin: 1
        });

        res.redirect('/login');

    } catch (err) {
        console.error(err);
        res.send(err.message);
    }
};


module.exports = {
    registrationSave,
    registration,
    dashboard
    // login
}