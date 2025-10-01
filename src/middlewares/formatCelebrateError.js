import { isCelebrateError } from 'celebrate';

function formatCelebrateErrors() {
  return (err, req, res, next) => {
    if (!isCelebrateError(err)) {
      return next(err);
    }

    const errors = {};

    for (const [segment, joiError] of err.details.entries()) {
      errors[segment] = {};

      for (const detail of joiError.details) {
        const key = detail.path.join('.');
        const message = detail.message.replace(/^"([^"]+)"(.*)$/, '$1$2');
        errors[segment][key] = message;
      }
    }

    return res.status(400).json({
      statusCode: 400,
      status: 'Error',
      message: 'Validation failed',
      errors,
    });
  };
}

export default formatCelebrateErrors;
