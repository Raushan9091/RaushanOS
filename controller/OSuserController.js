const OSuser = require("../model/OSusermodel")
const bcrypt = require('bcrypt');
const loginloader = (req, res) => {
    try {
        res.render('login');
    }catch (error){
        console.error(error.message);
    }
}

const profile = (req, res) => {
    try {
        res.render('dashboard');
    }catch (error){
        console.error(error.message);
    }
}

// const verifylogin = async (req, res) => {
//     try {
//         const email = req.body.email;
//         const password = req.body.password;

//         const userData = await OSuser.find({email: email});

//         if (userData){
//             const passwordMatch = await bcrypt.compare(password, userData.password);
//             if (passwordMatch){
//                 if (userData.is_admin == 1){
//                     res.redirect('/dashboard');   
//                 }
//                 else {
//                     res.redirect('/proflie');
//                 }

//             }
//             else {
//                 res.render('login', {message: 'password is incorrect'});
//             }

//         }
//         else {
//             res.render('login', {message: ' Email_id is incorrect'})
//         }

//     }catch (error){
//         console.error(error.message);
//     }
// }

const verifylogin = async (req, res) => {
    try {
        const email = req.body.email;
        const password = req.body.password;

        const userData = await OSuser.findOne({ email: email });

        if (userData) {
            const passwordMatch = await bcrypt.compare(password, userData.password);

            if (passwordMatch) {
                if (userData.is_admin === 1) {
                    res.redirect('/dashboard');
                } else {
                    res.redirect('/profile');
                }
            } else {
                res.render('login', { message: 'Password is incorrect' });
            }
        } else {
            res.render('login', { message: 'Email is incorrect' });
        }

    } catch (error) {
        console.error(error.message);
    }
};

module.exports = {
    loginloader,
    verifylogin,
    profile
}