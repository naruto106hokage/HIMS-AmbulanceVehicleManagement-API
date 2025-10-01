import config from './index.js';
import consts from '../static/constants.js';

const corsConfig = Object.freeze({
  credentials: true,
  methods: consts.HTTP_METHODS,
  origin: config.CORS_ALLOWED_ORIGIN.split(','),
  optionsSuccessStatus: consts.RES_CODES.OK,
});

export default corsConfig;
