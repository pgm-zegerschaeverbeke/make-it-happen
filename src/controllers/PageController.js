import User from "../models/User.js";
import { renderError } from "./ErrorController.js";

const currentDate = new Date().toLocaleDateString("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

export const renderPage = async (req, res) => {
  try {
    const user = await User.query().findById(req.session.userId);

    return res.render("pages/default.ejs", {
      currentDate,
      user,
      title: "To Do",
    });
  } catch (error) {
    console.error("Error rendering page:", error);
    renderError(res, 500, "Something went wrong");
  }
};



