import Sequelize from 'sequelize';

// Convert snake_case to camelCase
function snakeToCamel(str) {
  return str.replace(/_([a-z0-9])/g, (_, char) => char.toUpperCase());
}

// Recursively convert object keys from snake_case to camelCase
function convertSnakeToCamelDeep(data) {
  if (Array.isArray(data)) {
    return data.map((item) => convertSnakeToCamelDeep(item));
  } else if (data !== null && typeof data === 'object') {
    const newObj = {};
    for (const key in data) {
      const newKey = snakeToCamel(key);
      const value = data[key];

      // Check if the value is a JavaScript Date object
      if (value instanceof Date) {
        newObj[newKey] = value.toISOString(); // Convert Date object to ISO string
      } 
      // Check if the value is a valid ISO date string
      else if (typeof value === 'string' && !isNaN(Date.parse(value))) {
        newObj[newKey] = value; // Keep ISO date strings as-is
      } 
      // Recurse into nested objects or arrays
      else if (value !== null && typeof value === 'object') {
        newObj[newKey] = convertSnakeToCamelDeep(value);
      } 
      // Assign primitive values directly
      else {
        newObj[newKey] = value;
      }
    }
    return newObj;
  }
  return data;
}

// Convert camelCase (incl. numbers) to snake_case
function camelToSnake(obj) {
  const result = {};
  for (const key in obj) {
    const snake = key
      .replace(/([a-z])([0-9]+)/g, '$1_$2') // handle numbers e.g. form28g → form_28g
      .replace(/([a-z0-9])([A-Z])/g, '$1_$2') // handle camelCase
      .toLowerCase(); // final lowercase
    result[snake] = obj[key];
  }
  return result;
}

// Parse filters from query string and map to DB keys
function parseFilters(filterStr, keyMap = {}) {
  const filters = {};

  if (!filterStr) return filters;

  try {
    const parts = filterStr.split(',');

    for (const part of parts) {
      const [rawKey, value] = part.split(':');

      if (!rawKey || value === undefined) continue;

      const key = rawKey.trim();
      const dbKey = keyMap[key];

      if (dbKey) {
        const trimmedValue = value.trim();

        if (key.toLowerCase().includes('date')) {
          filters[dbKey] = {
            [Sequelize.Op.gte]: new Date(`${trimmedValue}T00:00:00.000Z`),
            [Sequelize.Op.lt]: new Date(`${trimmedValue}T23:59:59.999Z`),
          };
        } else {
          filters[dbKey] = trimmedValue;
        }
      }
    }

    return filters;
  } catch (err) {
    throw new Error('Invalid filter JSON');
  }
}

// Blood unit conversion constants
const ML_PER_UNIT = 450; // Standard blood unit size in ml

/**
 * Convert milliliters to blood units
 * @param {number} ml - Volume in milliliters
 * @returns {number} Number of blood units (rounded to 2 decimal places)
 */
function mlToUnits(ml) {
  return Number((ml / ML_PER_UNIT).toFixed(2));
}

/**
 * Convert blood units to milliliters
 * @param {number} units - Number of blood units
 * @returns {number} Volume in milliliters (rounded to nearest integer)
 */
function unitsToMl(units) {
  return Math.round(units * ML_PER_UNIT);
}

/**
 * Generate a unique booking number based on date and sequence
 * @returns {string} Booking number
 */
function generateBookingNumber() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `BK${year}${month}${day}${hours}${minutes}${seconds}`;
}

export default {
  camelToSnake,
  convertSnakeToCamelDeep,
  parseFilters,
  mlToUnits,
  unitsToMl,
  generateBookingNumber,
};
