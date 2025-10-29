
import express, { json } from "express";

import mongoose from "mongoose";
import jwt from "jsonwebtoken"
import { ContentModel, LinkModel, UserModel } from "./db.js";
import { userMiddleware } from "./middleware.js";
import { random } from "./utils.js";
import { JWT_PASSWORD } from "./config.js";
import cors from "cors";
import * as bcrypt from "bcrypt"

const app = express();

app.use(cors());
app.use(express.json());


const saltRounds = 10;

app.post("/api/v1/signup", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    // add zod validation and hash password

    try {
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        await UserModel.create({
            username: username,
            password: hashedPassword
        })

        res.json({
            message: "User signed up "
        })
    } catch (error) {
        res.status(411).json({
            message: "User already exists"
        })
    }
})



app.post("/api/v1/signin", async (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    const existingUser = await UserModel.findOne({
        username
    })

    if (existingUser && existingUser.password) {
        const isPasswordValid = await bcrypt.compare(password, existingUser.password);

        if (isPasswordValid) {
            const token = jwt.sign({
                id: existingUser._id
            }, JWT_PASSWORD)
            res.json({
                token
            })
        } else {
            res.status(403).json({
                message: "Invalid Credentials"
            })
        }
    } else {
        res.status(403).json({
            message: "Invalid Credentials"
        })
    }

})

app.post("/api/v1/content", userMiddleware, async (req, res) => {
    const link = req.body.link;
    const type = req.body.type;
    await ContentModel.create({
        link,
        type,
        title: req.body.title,
        // @ts-ignore
        userId: req.userId,
        tags: []
    })

    res.json({
        message: "Content added"
    })

})
app.get("/api/v1/content", userMiddleware, async (req, res) => {
    // @ts-ignore
    const userId = req.userId;
    const content = await ContentModel.find({
        userId: userId
    }).populate("userId", "username")
    res.json({
        content
    })
})

app.delete("/api/v1/content", userMiddleware, async (req, res) => {
    const contentId = req.body.contentId;

    await ContentModel.deleteMany({
        contentId,
        //@ts-ignore
        userId: req.userId
    })

    res.json({
        message: "Deleted"
    })
})

app.post("/api/v1/brain/share", userMiddleware, async (req, res) => {

    const share = req.body.share;
    if (share) {
        const existingLink = await LinkModel.findOne({
            // @ts-ignore
            userId: req.userId
        });

        if (existingLink) {
            res.json({
                hash: existingLink.hash
            })
            return;
        }

        const link = await LinkModel.create({
            // @ts-ignore
            userId: req.userId,
            hash: random(10)
        })

        res.json({
            hash: link.hash
        })
    } else {
        await LinkModel.deleteOne({
            // @ts-ignore
            userId: req.userId
        });

        res.json({
            message: "Link removed"
        })
    }

})

app.get("/api/v1/brain/:shareLink", async (req, res) => {
    const hash = req.params.shareLink;

    const link = await LinkModel.findOne({
        hash: hash
    });

    if (!link) {
        res.status(411).json({
            message: "Sorry incorrect input "
        })
        return; // this is called early return used to avoid further indentation e.g we can use "else" also 
    }
    const content = await ContentModel.find({
        userId: link.userId
    })
    const user = await UserModel.findOne({
        userId: link.userId
    })
    if (!user) {
        res.status(411).json({
            message: "User not found, error should ideally not happen "
        })
        return;
    }

    res.json({
        username: user?.username,
        content: content
    })
})

app.listen(3000)

