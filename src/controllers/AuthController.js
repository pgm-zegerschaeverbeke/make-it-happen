/**
 * An auth controller that handles login, register, and logout
 */
import { validationResult } from "express-validator";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import Category from "../models/Category.js";

/**
 * Login
 */
export const login = async (req, res) => {
  const inputs = [
    {
      name: "email",
      label: "E-mail",
      type: "text",
      value: req.body?.email ? req.body.email : "",
      err: req.formErrorFields?.email ? req.formErrorFields.email : "",
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      value: req.body?.password ? req.body.password : "",
      err: req.formErrorFields?.password ? req.formErrorFields.password : "",
    },
  ];

  const flash = req.flash || {};

  res.render("pages/login", {
    layout: "layouts/authentication",
    inputs,
    flash,
    title: "Login"
  });
};

export const postLogin = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      req.formErrorFields = {};
      errors.array().forEach((error) => {
        req.formErrorFields[error.path] = error.msg;
      });

      req.flash = {
        type: "danger",
        message: "Er zijn fouten opgetreden",
      };

      return next();
    } else {
      const user = await User.query().findOne({ email: req.body.email });

      if (!user) {
        req.flash = {
          type: "danger",
          message: "Gebruiker met dit e-mailadres bestaat niet",
        };
        req.formErrorFields = {
          email: "Gebruiker met dit e-mailadres bestaat niet",
        };
        return next();
      }

      if (user) {
        const passwordMatches = await bcrypt.compare(
          req.body.password,
          user.password
        );

        if (!passwordMatches) {
          req.flash = {
            type: "danger",
            message: "Password is onjuist",
          };
          req.formErrorFields = { password: "Password is onjuist" };
          return next();
        } else {
          req.session.userId = user.id;
          req.session.isLoggedIn = true;

          res.redirect("/");
        }
      }
    }
  } catch (e) {
    next(e.message);
  }
};

/**
 * Register
 */
export const register = async (req, res) => {
  const inputs = [
    {
      name: "firstname",
      label: "Voornaam",
      type: "text",
      value: req.body?.firstname ? req.body.firstname : "",
      err: req.formErrorFields?.firstname ? req.formErrorFields.firstname : "",
    },
    {
      name: "lastname",
      label: "Achternaam",
      type: "text",
      value: req.body?.lastname ? req.body.lastname : "",
      err: req.formErrorFields?.lastname ? req.formErrorFields.lastname : "",
    },
    {
      name: "email",
      label: "E-mail",
      type: "text",
      value: req.body?.email ? req.body.email : "",
      err: req.formErrorFields?.email ? req.formErrorFields.email : "",
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      value: req.body?.password ? req.body.password : "",
      err: req.formErrorFields?.password ? req.formErrorFields.password : "",
    },
  ];

  const flash = req.flash || {};

  res.render("pages/register", {
    layout: "layouts/authentication",
    inputs,
    flash,
    title: "Register"
  });
};

export const postRegister = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      req.formErrorFields = {};
      errors.array().forEach((error) => {
        req.formErrorFields[error.path] = error.msg;
      });


      req.flash = {
        type: "danger",
        message: "Er zijn fouten opgetreden",
      };

      return next();
    } else {
      const user = await User.query().findOne({ email: req.body.email });

      if (user) {
        req.flash = {
          type: "danger",
          message: "Dit e-mail adres is al in gebruik.",
        };
        req.formErrorFields = { email: "Dit e-mail adres is al in gebruik." };
        return next();
      }

      const hashedPassword = bcrypt.hashSync(req.body.password, 10);

      const newUser = await User.query().insert({
        firstname: req.body.firstname,
        lastname: req.body.lastname,
        email: req.body.email,
        password: hashedPassword,
      });

      await Category.query().insert({
        label: "Work",
        slug: "work",
        color: "#5D8AA8",
        user_id: newUser.id
      });
      await Category.query().insert({
        label: "Personal",
        slug: "personal",
        color: "#7B886B", 
        user_id: newUser.id
      });
      await Category.query().insert({
        label: "Important",
        slug: "important",
        color: "#A86D5D",
        user_id: newUser.id
      });

      res.redirect("/login");
    }
  } catch (e) {
    next(e.message);
  }
};

/**
 * Logout
 */
export const logout = async (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Error destroying session:', err);
    }
    res.clearCookie('sessionId');
    res.redirect('/login');
  });
};
