const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, error: 'Not authorized. Token missing.' });
  }

  try {
    const secret = process.env.JWT_SECRET || (process.env.NODE_ENV !== 'production' ? 'rationsetu_jwt_secret_key_2026_super_secure' : '');
    const decoded = jwt.verify(token, secret);
    let user = await User.findById(decoded.id).select('-passwordHash');
    
    // In-memory MongoDB restart recovery (dev/test only)
    if (!user && decoded.role && process.env.NODE_ENV !== 'production') {
      user = await User.findOne({ role: decoded.role }).select('-passwordHash');
    }

    if (!user) {
      return res.status(401).json({ success: false, error: 'User account no longer exists.' });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, error: 'Token invalid or expired.' });
  }
};

module.exports = { protect };
