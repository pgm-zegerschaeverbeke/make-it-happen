import express from "express";
import session from 'express-session';
import expressLayouts from "express-ejs-layouts";
import cookieParser from "cookie-parser";

import { PORT, VIEWS_PATH } from "./consts.js";

import * as PageController from "./controllers/PageController.js";
import * as ErrorController from "./controllers/ErrorController.js";
import * as API_TaskController from "./controllers/api/TaskController.js";
import * as API_CategoryController from "./controllers/api/CategoryController.js";
import {
  login,
  logout,
  postLogin,
  postRegister,
  register,
} from "./controllers/AuthController.js";
import AuthRegisterValidation from "./middleware/validation/AuthRegisterValidation.js";
import AuthLoginValidation from "./middleware/validation/AuthLoginValidation.js";
import sessionAuth from "./middleware/sessionAuth.js"

const app = express();
app.use(express.static('public'));

app.use(session({
  secret: process.env.SESSION_SECRET,  // beter in productie
  name: 'sessionId', // cookie naam
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: process.env.NODE_ENV === 'production', 
    maxAge: 24 * 60 * 60 * 1000 
  }
}));

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(expressLayouts);
app.set('view engine', 'ejs');
app.set('layout', 'layouts/main');
app.set("views", VIEWS_PATH);

// ---------------------- API Routes ----------------------
//Category Routes
app.get("/categories", sessionAuth, API_CategoryController.index);
app.get("/categories/:slug", sessionAuth, API_CategoryController.showBySlug);
app.post("/categories", sessionAuth, API_CategoryController.store);
app.put("/categories/:slug", sessionAuth, API_CategoryController.update);
app.delete("/categories/:slug", sessionAuth, API_CategoryController.destroy);
//Task Routes
app.get("/tasks", sessionAuth, API_TaskController.index);
app.get("/tasks/:slug", sessionAuth, API_TaskController.showByCategory)
app.post("/tasks", sessionAuth, API_TaskController.store);
app.put("/tasks/:id", sessionAuth, API_TaskController.update);
app.delete("/tasks/:id", sessionAuth, API_TaskController.destroy);
app.put("/api/tasks/update-status", sessionAuth, API_TaskController.updateStatus);

//---------------------- Page Routes ----------------------
// Routes for pages rendered in browser
app.get("/login", login);
app.get("/register", register);
app.post("/register", AuthRegisterValidation, postRegister, register);
app.post("/login", AuthLoginValidation, postLogin, login);
app.post("/logout", logout);


app.get('/', sessionAuth, PageController.renderPage);
app.get('/:slug', sessionAuth, PageController.renderPage);

// 404 Page
app.get('*', (req, res) => {
  ErrorController.renderError(res, 404, "Page Not Found");
});

// Error handling middleware (handles all other unexpected errors):
app.use((error, req, res, next) => {
  console.error(error); 
  ErrorController.renderError(res, 500, "Something went wrong");
});

// ---------------------- Start the app ----------------------
// Start the app and listen on the defined port.
app.listen(PORT, () => {
  console.log(`Application is running on http://localhost:${PORT}/.`);
});
