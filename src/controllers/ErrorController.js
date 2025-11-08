export const renderError = (res, statusCode, message) => {
  res.status(statusCode).render("errors/error", {
    message, 
    statusCode, 
    title: "Error",
  });
};