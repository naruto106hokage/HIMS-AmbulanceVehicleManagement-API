import config from '../config/index.js';
import User from '../models/User.js';
import JWT from 'jsonwebtoken';
import { response } from '../static/response.js';
import logMessages from '../static/logMessages.js';

const auth = async (req, res, next) => {
  try {
    const cookies = req.cookies;
    if (!cookies)
      return response.forbidden(
        res,
        logMessages.COOKIES_MISSING
      );

    // Get token from headers
    let token = cookies?.accessToken;
    // If token does not exist then throw error
    if (!token)
      return response.forbidden(
        res,
        logMessages.AUTH_TOKEN_MISSING
      );

    // Initialize payload variable with undefined value
    let payload;
    let tokenError;
    // Verify token
    JWT.verify(token, config.JWT_ACCESS_TOKEN_SECRET, (error, data) => {
      // If any error on verifying token then return
      if (error) {
        tokenError = error.name;
        return;
      }
      // If no error on verifying token then update payload variable with data(token payload)
      payload = data;
    });

    // If payload is undefind then throw error
    if (!payload) {
      if (tokenError === 'TokenExpiredError') {
        res.clearCookie('accessToken');
        return response.forbidden(
          res,
          logMessages.AUTH_TOKEN_EXPIRED
        );
      }
      res.clearCookie('accessToken');
      res.clearCookie('refreshToken');
      return response.sendFailure(
        res,
        logMessages.AUTH_TOKEN_INVALID
      );
    }

    // Check in user table if user exists based on email and id, getting from token payload
    const user = await User.getByEmail(payload.email);
    // If user does not exist then throw error
    if (!user)
      return response.sendFailure(
        res,
        logMessages.User_NOT_FOUND
      );
    // Add user property in req with user data
    req.currentUser = user;
    // Execute further codes
    next();
  } catch (error) {
    next(error);
  }
};

export default auth;
