import consts from '../static/constants.js';

export const response = {
  sendFailure: (
    res,
    message = consts.RES_MESSAGES.BAD,
    code = consts.RES_CODES.BAD,
    data = null
  ) => {
    return res.status(code).json({
      success: false,
      statusCode: code,
      message,
      detail: data,
    });
  },

  sendSuccess: (
    res,
    message = consts.RES_MESSAGES.OK,
    code = consts.RES_CODES.OK,
    data = null
  ) => {
    return res.status(code).json({
      success: true,
      statusCode: consts.RES_CODES.OK,
      message,
      detail: data,
    });
  },

  sendCreated: (
    res,
    message = consts.RES_MESSAGES.CRE,
    code = consts.RES_CODES.CRE,
    data = null
  ) => {
    return res.status(code).json({
      success: true,
      statusCode: consts.RES_CODES.CRE,
      message,
      detail: data,
    });
  },

  sendSuccessNoContent: (res) => {
    return res.status(consts.RES_CODES.NO_CONTENT).json({
      success: true,
      statusCode: consts.RES_CODES.NO_CONTENT,
      message: consts.RES_MESSAGES.NO_CONTENT,
      detail: null,
    });
  },

  unauthorized: (res, message = consts.RES_MESSAGES.UNAUTHORIZED, code = consts.RES_CODES.UNAUTHORIZED, data = null) => {
    return res.status(code).json({
        success: false,
        statusCode: code,
        message,
        detail: data,
      })
  },

  forbidden: (res, message = consts.RES_MESSAGES.FORBIDDEN, code = consts.RES_CODES.FORBIDDEN, data = null) => {
    return res.status(code).json({
        success: false,
        statusCode: code,
        message,
        detail: data,
      })
  },

  notFound: (res, message = consts.RES_MESSAGES.NOT_FOUND, code = consts.RES_CODES.NOT_FOUND, data = null) => {
    return res.status(code).json({
        success: false,
        statusCode: code,
        message,
        detail: data,
      })
  },

  serverError: (res, message = consts.RES_MESSAGES.SERVER_ERROR, code = consts.RES_CODES.SERVER_ERROR, data = null) => {
    return res.status(code).json({
        success: false,
        statusCode: code,
        message,
        detail: data,
      })
  },

  serviceUnavailable: (res, message = consts.RES_MESSAGES.ISE, code = consts.RES_CODES.ISE, data = null) => {
    return res.status(code).json({
        success: false,
        statusCode: code,
        message,
        detail: data,
      })
  },
};