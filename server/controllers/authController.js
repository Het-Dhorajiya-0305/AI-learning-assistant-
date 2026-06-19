import jwt from 'jsonwebtoken';


const generateToken = async (id) => {
    return await jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE || '7d'
    })
}


const register = async (req, res, next) => {
    try {

    }
    catch (err) {
        next(err)
    }
}

const login = async (req, res, next) => {
    try {

    }
    catch (err) {
        next(err)
    }
}


const getProfile = async (req, res, next) => {
    try {

    }
    catch (err) {
        next(err)
    }
}

const updateProfile = async (req, res, next) => {
    try {

    }
    catch (err) {
        next(err)
    }
}

const changePassword = async (req, res, next) => {
    try {

    }
    catch (err) {
        next(err)
    }
}

export { login, register, getProfile, updateProfile, changePassword }