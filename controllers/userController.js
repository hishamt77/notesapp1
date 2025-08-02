import userModel from "../models/userModel.js";
import bcrypt from 'bcrypt';

// regiter user
const registerUser = async (req, res) => {
    try {
        const username = req.body.userName;
        const password = req.body.passWord;

        if (!username || !password) {
            res.status(400).json({ message: "every fields are required to fill" })
        }
        // using bcrypt library the password is hashed for 10 rounds
        const hashedPassword = await bcrypt.hash(password, 10);
        const userRegister = await userModel.create({
            userName: username,
            passWord: hashedPassword
        })
        res.status(201).json({ message: "user created successfully" })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "server error" });

    }
}
// login user
const loginUser = async (req, res) => {
    try {
        const username = req.body.userName;
        const password = req.body.password;

        if (!username || !password) {
            res.status(400).json({ message: "every fields are required to fill" })
            return;
        }

        const findUser = await userModel.findOne({ userName: username });

        if (!findUser) {
            res.status(400).json({ message: "no user found" })
            return;
        }

        const isPasswordCorrect = await bcrypt.compare(password, findUser.passWord)
        if (!isPasswordCorrect) {
            res.status(400).json({ message: "incorrect password" })
            return;
        }
        else {

            res.status(200).json({ message: "login successfull" })
            return;
        }
    } catch (error) {
        console.log("Error during login:", error);
        res.status(500).json({ message: "server error" });

    }
}
export { registerUser,loginUser }