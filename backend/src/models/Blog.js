import { Schema, model } from "mongoose";

const BlogSchema = new Schema(
  {
    title: { type: String, required: true, default: "Replace this with your blog title" },
    publishNr: { type: String, required: true, unique: true },
    caption: { type: String, required: true, default: "Add a caption" },
    slug: { type: String, required: true, unique: true },
    body: { type: String, required: true, default: "Add a body" },
    status: {
      type: String,
      enum: ["draft", "review", "published", "archived"],
      default: "draft",
      index: true,
    },
    visits: {
      type: Number,
      default: 0,
    },
   
    img: { type: String, default: "blog_avatar.png" },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    categories: {
      type: [Schema.Types.ObjectId],
      ref: "Category",
      required: true, // optional but recommended
    },
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

// Pre-save hook to assign default "Uncategorized" category
BlogSchema.pre("save", async function () {
  if (this.categories.length === 0) {
    try {
      const { default: Category } = await import("./Category.js");
      const defaultCategory = await Category.findOne({ slug: "uncategorized" });
      if (defaultCategory) {
        this.categories = [defaultCategory._id];
      }
    } catch (err) {
      console.error("Error assigning default category:", err);
    }
  }
});

const Blog = model("Blog", BlogSchema);
export default Blog;

