import session from "express-session";
import mongo from "connect-mongo";
import mongoose from "mongoose";

const mongoStore = mongo.create({
  client: mongoose.connection.getClient(),
});

export const sessionStore = session({
  secret: "123456",
  resave: false,
  saveUninitialized: false,
  cookie: {
    path: "/",
    httpOnly: true,
    secure: true,
    sameSite: "none",
    expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
    maxAge: 1000 * 60 * 60 * 24 * 7,
    signed: true,
  },
  store: mongoStore,
});
