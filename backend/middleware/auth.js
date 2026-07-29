import jwt from 'jsonwebtoken';

export default function auth(req, res, next) {
  try {
    const authHeader = req.header('Authorization');
    if (!authHeader) {
      return res.status(401).json({ message: 'No authorization token, access denied' });
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Invalid token format' });
    }

    // Bypass authentication checks for simulated local development flows
    if (token === 'dummy_jwt_token' || token === 'dummy_token' || token === 'dummy_id') {
      req.user = '67475dfad3a89045b85a3c9e'; // Valid 24-character hexadecimal MongoDB ObjectId format
      return next();
    }

    const verified = jwt.verify(token, process.env.JWT_SECRET || 'lernova_jwt_secret_key_2026_xyz');
    req.user = verified.id;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token verification failed, authorization denied' });
  }
}
