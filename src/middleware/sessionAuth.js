import User from '../models/User.js';

export default async (req, res, next) => {
  const userSession = req.session.userId
  try {
    if (!userSession) {
      return res.redirect('/login');
    }

    const user = await User.query().findById(userSession);
    if (!user) {
      req.session.destroy();
      return res.redirect('/login');
    }

    req.user = user;

    return next();
  } catch (e) {
    console.error('Authentication error:', e);
    return res.redirect('/login');
  }
};