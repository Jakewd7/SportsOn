import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Users from "../models/users.model";

const JWT_SECRET = process.env.JWT_SECRET || "rahasia sporton";

export const signin = async (req: Request, res: Response): Promise<void> => {
    try {
        const { email, password } = req.body;

        //check if exist
        const user = await Users.findOne({ email });
        if (!user) {
            res.status(400).json({ message: "invalid credentials, email not found" });
            return;
        }

        // password matcher
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            res.status(400).json({ message: "invalid credentials, worng password" });
            return;
        }

        const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, {
            expiresIn: "1d",
        });

        res.json({
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },
        });
    } catch (error) {
        console.error("signin error:", error);
        res.status(500).json({ message: "internal server error" });
    }
};

export const initiateAdmin = async (
    req: Request,
    res: Response,
): Promise<void> => {
    try {
        const { email, password, username } = req.body;

        //check if user data exist
        const count = await Users.countDocuments({});
        if (count > 0) {
            res.status(400).json({
                message: "We can only have 1 admin user, if you want to create new admin user, please delete the user manually from the database"
            });
            return;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new Users({
            email,
            password: hashedPassword,
            username,
        });

        await newUser.save();

        res.status(201).json({ message: "Admin user created successfuly!" });
    } catch (error) {
        console.error("initiate new admin user error: ", error);
        res.status(500).json({ message: "Internal server error" });
    }
};