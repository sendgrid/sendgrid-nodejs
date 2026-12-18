'use strict';

/**
 * Merge data helper
 */
module.exports = function mergeData(base, data) {

  //Validate data
  if (typeof base !== 'object' || base === null) {
    throw new Error('Not an object provided for base');
  }
  if (typeof data !== 'object' || data === null) {
    throw new Error('Not an object provided for data');
  }

  //Copy base
  const merged = Object.assign({}, base);

  //Add data
  for (const key in data) {
    //istanbul ignore else
    if (data.hasOwnProperty(key)) {
      // An undefined value means not provided, so keep the base value.
      // Other falsy values such as false, 0 and '' are real values and
      // must override the base.
      if (typeof data[key] === 'undefined') {
        continue;
      }
      if (Array.isArray(data[key])) {
        merged[key] = data[key];
      } else if (data[key] !== null && typeof data[key] === 'object') {
        merged[key] = Object.assign({}, data[key]);
      } else {
        merged[key] = data[key];
      }
    }
  }

  //Return
  return merged;
};
