const mongoose = require("mongoose");

const skillItemSchema = new mongoose.Schema({
  name: { type: String, required: true }
});

const skillCategorySchema = new mongoose.Schema(
  {
    title: { type: String, default: "" },
    items: { type: [skillItemSchema], default: [] }
  },
  {
    timestamps: true,
    toJSON: {
      versionKey: false,
      transform: (_doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        ret.items = (ret.items || []).map((item) => ({
          id: item._id ? item._id.toString() : undefined,
          name: item.name
        }));
        return ret;
      }
    }
  }
);

module.exports = mongoose.model("SkillCategory", skillCategorySchema);