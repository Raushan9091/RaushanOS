const osSetting = require('../model/OSmodel');

const isOSexistorNot = async (req, res, next) => {
    try {
        const osSoftwear = await osSetting.find({});

        if (osSoftwear.length === 0 && req.originalUrl !== '/registration') {
           res.redirect('/registration');
        }
        else {
            next();
        }

    } catch (error) {
        console.error(error.message);
        
    }
};

module.exports = { isOSexistorNot };
