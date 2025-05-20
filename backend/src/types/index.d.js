import express from 'express';
import jwt from 'jsonwebtoken';

const addUserToRequest = (req, res, next) => {
    req.user = jwt;
    next();
};

const app = express();
app.use(addUserToRequest);