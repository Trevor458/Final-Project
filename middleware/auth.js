// Makes the logged-in user's name available in every EJS page (the navbar uses it).
function setUser(req, res, next) {
  res.locals.user = req.session.userName || null;
  next();
}

// Blocks a page unless the visitor is logged in; otherwise sends them to the login page.
function ensureAuth(req, res, next) {
  if (req.session.userId) return next();
  res.redirect("/login");
}

module.exports = { setUser, ensureAuth };