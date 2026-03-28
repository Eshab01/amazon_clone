/**
 * validate.js — basic request validation helpers.
 * Usage: router.post('/', validate(schema), handler)
 * "schema" is an object { body: { requiredField: 'string' | 'number' | 'any' } }
 */
export const validate = (schema) => (req, res, next) => {
  const errors = [];

  if (schema.body) {
    for (const [field, type] of Object.entries(schema.body)) {
      const val = req.body?.[field];
      if (val === undefined || val === null || val === '') {
        errors.push(`"${field}" is required`);
      } else if (type !== 'any' && typeof val !== type) {
        errors.push(`"${field}" must be a ${type}`);
      }
    }
  }

  if (errors.length) {
    return res.status(400).json({ error: errors.join('; ') });
  }
  next();
};
