import { Op } from 'sequelize';

/**
 * Parses query params, builds where clause, and returns paginated data.
 *
 * @param {Model} model - Sequelize model
 * @param {Object} options
 * @param {Object} options.query - req.query object
 * @param {string[]} options.allowedFilters - fields allowed for filtering
 * @param {Array} [options.include] - Sequelize include array
 * @param {Array} [options.attributes] - fields to return
 */
export const paginateSequelize = async (
  model,
  { query = {}, allowedFilters = [], include = [], attributes = null, keyMap }
) => {
  let {
    page = 1,
    limit = 10,
    order = 'ASC',
    orderBy = 'created_at',
  } = query;

  const filters = query.filters ? JSON.parse(query.filters) : {};
  page = Math.max(parseInt(page) || 1, 1);
  limit = Math.max(parseInt(limit) || 10, 1);
  order = order.toUpperCase();

  const camelToSnakeFilters = {};
  for (const [camelKey, value] of Object.entries(filters)) {
    if (keyMap[camelKey]) {
      camelToSnakeFilters[keyMap[camelKey]] = value;
    }
  }

  const where = buildSequelizeWhere(camelToSnakeFilters, allowedFilters);

  const offset = (page - 1) * limit;

  const queryOptions = {
    where,
    include,
    limit,
    offset,
    order: [[orderBy, order]],
    raw: true,
  };

  if (attributes) queryOptions.attributes = attributes;

  const result = await model.findAndCountAll(queryOptions);

  const totalPage = Math.ceil(result.count / limit);

  return {
    currentPage: page,
    totalPage,
    count: result.count,
    hasNext: page < totalPage,
    hasPrev: page > 1,

    rows: result.rows,
  };
};

/**
 * Builds a Sequelize `where` clause with advanced operators.
 *
 * Supported syntax:
 * - field=value                        (equals)
 * - field=like:value                   (LIKE '%value%')
 * - field=in:value1,value2             (IN)
 * - field=gt:value                     (> value)
 * - field=lt:value                     (< value)
 * - field=gte:value                    (>= value)
 * - field=lte:value                    (<= value)
 * - field=between:start,end            (BETWEEN)
 * - field=includes:value               (array CONTAINS)
 *
 * @param {Object} filters - Filters extracted from query
 * @param {string[]} allowedFields - Whitelisted filter fields
 * @returns {Object} Sequelize-compatible `where` clause
 */
export const buildSequelizeWhere = (filters = {}, allowedFields = []) => {
  const where = {};
  for (const key of allowedFields) {
    if (!filters[key]) continue;

    const raw = filters[key];
    const [operator, value] = raw.includes(':')
      ? raw.split(':', 2)
      : ['eq', raw];

    switch (operator) {
      case 'eq':
        where[key] = autoConvert(value);
        break;

      case 'like':
        where[key] = { [Op.like]: `%${value}%` };
        break;

      case 'in':
        where[key] = { [Op.in]: value.split(',').map(autoConvert) };
        break;

      case 'gt':
        where[key] = { [Op.gt]: autoConvert(value) };
        break;

      case 'lt':
        where[key] = { [Op.lt]: autoConvert(value) };
        break;

      case 'gte':
        where[key] = { [Op.gte]: autoConvert(value) };
        break;

      case 'lte':
        where[key] = { [Op.lte]: autoConvert(value) };
        break;

      case 'between': {
        const parts = value.split(',');
        if (parts.length === 2) {
          where[key] = {
            [Op.between]: [autoConvert(parts[0]), autoConvert(parts[1])],
          };
        }
        break;
      }

      case 'includes':
        where[key] = {
          [Op.contains]: [autoConvert(value)],
        };
        break;

      default:
        where[key] = autoConvert(raw); // fallback to equals
    }
  }

  return where;
};

/**
 * Attempts to convert a string to number or boolean if applicable.
 * Otherwise returns the original string.
 */
const autoConvert = (val) => {
  if (val === 'true') return true;
  if (val === 'false') return false;
  if (!isNaN(val)) return Number(val);
  return val;
};
