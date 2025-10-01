import logger from './utils/logger.js';
import { isCelebrateError } from 'celebrate';
import app from './app.js';
import config from './config/index.js';
import { initializeModels, sequelize } from './models/index.js';
import { getRouter } from './routes/index.js';
import { response } from './static/response.js';
import logMessages from './static/logMessages.js';
import consts from './static/constants.js';


import formatCelebrateErrors from './middlewares/formatCelebrateError.js';


let server;

const startServer = async () => {
  try {
    // Ensure models are loaded before starting the server
    await initializeModels();
    logger.info(logMessages.MODELS_LOADED);
    // Initialize database connection
    await sequelize.authenticate();
    logger.info(logMessages.DB_CONNECTION_SUCCESS);

    // Sync models with the database
    await sequelize.sync({ force: config.ENABLE_MODEL_SYNC });
    logger.info(logMessages.DB_SYNC_SUCCESS);

    // Run SQL patches
    
    logger.info(logMessages.SQL_PATCHES_SUCCESS);
    // Run seeders
    

    getRouter().then((router) => {
      app.use('/', router);
      // Celebrate Validation Error Handler
      app.use(formatCelebrateErrors());
      app.use((err, req, res, next) => {
        if (isCelebrateError(err)) {
          const result = {};

          for (const [segment, joiError] of err.details.entries()) {
            result[segment] = joiError.details.map((detail) => ({
              [detail.path.join('.')]: detail.message,
            }));
          }

          return response.sendFailure(
            res,
            logMessages.VALIDATION_ERROR,
            consts.RES_CODES.BAD,
            result.body || result.query || result.params,
          );
        }

        next(err);
      });

      // Generic Error Handler
      // eslint-disable-next-line no-unused-vars
      app.use((err, req, res, next) => {
        console.error(err.stack);
        res.status(err.status || consts.RES_CODES.SERVER_ERROR).json({
          statusCode: err.status || consts.RES_CODES.SERVER_ERROR,
          error: consts.RES_MESSAGES.SERVER_ERROR,
          message: err.message || logMessages.INTERNAL_SERVER_ERROR,
        });
      });

      server = app.listen(config.PORT, () => {
        logger.info(logMessages.SERVER_START(config.PORT));
      })
    });
  } catch (error) {
    logger.error(logMessages.SERVER_START_ERROR(error.message));
    process.exit(1); // Exit process if initialization fails
  }
};

// Graceful Shutdown function
const gracefulShutdown = async () => {
  logger.info(logMessages.SERVER_STOP);
  if (server) {
    server.close(async (err) => {
      if (err) {
        logger.error(logMessages.SERVER_CLOSE_ERROR(err));
        process.exit(1);
      }
      logger.info(logMessages.SERVER_CLOSE_SUCCESS);
      try {
        await sequelize.close();
        logger.info(logMessages.DATABASE_CLOSE_SUCCESS);
        process.exit(0);
      } catch (dbError) {
        logger.error(logMessages.DATABASE_CLOSE_ERROR(dbError.message));
        process.exit(1);
      }
    });
  }
};

// Handle OS signals
process.on('SIGINT', gracefulShutdown); // Ctrl+C

startServer();
