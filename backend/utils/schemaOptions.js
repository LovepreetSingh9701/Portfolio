/**
 * utils/schemaOptions.js
 * Spread into `new mongoose.Schema({...}, schemaOptions)` so every model's
 * JSON output has a clean `id` string instead of Mongo's `_id`/`__v` — this
 * keeps API responses shaped the same way the frontend's data.js already is.
 */
const schemaOptions = {
  timestamps: true,
  toJSON: {
    versionKey: false,
    transform: (_doc, ret) => {
      ret.id = ret._id.toString();
      delete ret._id;
      return ret;
    }
  }
};

module.exports = schemaOptions;