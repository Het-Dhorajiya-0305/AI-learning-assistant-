import jwt from 'jsonwebtoken';
import User from '../models/user.js';


const generateToken = async (id) => {
    return await jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE || '7d'
    })
}


const register = async (req, res, next) => {
    try {
        const [username, email, password] = req.body;

        const userExists = await User.findOne(email);

        if (userExists) {
            return res.status(400).json({
                success: false,
                error: userExists.email == email ? "Email already exists" : "Username already exists",
                statusCode: 400
            })
        }

        const user = await User.create({
            username, email, password
        });

        const token = await generateToken(user._id);

        return res.status(201).json({
            success: true,
            data: {
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                    profilePicture: user.profilePicture
                },
                token
            },
            message: "User registered successfully",
        })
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