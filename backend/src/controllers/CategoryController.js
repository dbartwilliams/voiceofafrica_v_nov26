import Category from "../models/Category.js";
import Blog from "../models/Blog.js";
import { v4 as uuidv4 } from "uuid";


const createCategory = async (req, res, next) => {
  try {
    // 1️⃣ Check if Uncategorised already exists (case-insensitive)
    const existingCategory = await Category.findOne({
      name: /^uncategorised$/i,
    });

    if (existingCategory) {
      return res.status(409).json({
        success: false,
        message: "⚠️ Uncategorised already exists",
      });
    }

    // 2️⃣ Create it only if it doesn't exist
    const category = new Category({
      name: "Uncategorised",
      description: "Please replace the sample description",
      slug: uuidv4(),
      user: req.user._id,
    });

    const createdCategory = await category.save();

    res.status(201).json({
      success: true,
      category: createdCategory,
    });
  } catch (error) {
    next(error);
  }
};


  const getAllCategories = async (req, res, next) => {
    try {
      const { sort = "name", order = "asc", search = "" } = req.query;

      const query = {};
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
        ];
      }

      // Fetch categories
      const categories = await Category.find(query).sort({
        [sort]: order === "asc" ? 1 : -1,
      });

       // Add blogCount for each category
       const categoriesWithCounts = await Promise.all(
        categories.map(async (cat) => {
          const count = await Blog.countDocuments({ categories: { $in: [cat._id] } });
          return { ...cat.toObject(), count };
        })
      );

      res.status(200).json({
        success: true,
        categories: categoriesWithCounts, // <— use it here
      });
    } catch (error) {
      next(error);
    }
  };



  const UpdateCategory = async (req, res, next) => {
    try {
      const { slug } = req.params;
      const { name, description } = req.body;

      // Find category by its current slug
      const category = await Category.findOne({ slug });

      if (!category) {
        return res.status(404).json({
          success: false,
          message: "Category not found",
        });
      }

      // Update category name and slug if the name has changed
      if (typeof name === "string" && name.trim()) {
        const cleanName = name.trim();

        if (cleanName !== category.name) {
          category.name = cleanName;
          category.slug = cleanName
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^\w-]+/g, "");
        }
      }

      // Update description
      if (typeof description === "string") {
        category.description = description.trim();
      }

      const updatedCategory = await category.save();

      return res.status(200).json({
        success: true,
        category: updatedCategory,
      });

    } catch (error) {
      next(error);
    }
  };



  const deleteCategoryBySlug = async (req, res, next) => {
    try {
      const { slug } = req.params;

      // Find category by slug
      const category = await Category.findOne({ slug });

      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }

      // Protect default category
      if (category.name === "Uncategorised") {
        return res.status(400).json({
          error: "The default category cannot be deleted",
        });
      }

      // Find default category
      const uncategorised = await Category.findOne({ name: "Uncategorised" });

      if (!uncategorised) {
        return res.status(500).json({
          error: "Default category 'Uncategorised' not found",
        });
      }

      // Remove category from blogs
      await Blog.updateMany(
        { categories: category._id },
        { $pull: { categories: category._id } }
      );

      // Assign uncategorised to blogs with no categories
      await Blog.updateMany(
        { categories: { $size: 0 } },
        { $push: { categories: uncategorised._id } }
      );

      // Delete category
      await Category.deleteOne({ _id: category._id });

      return res.json({
        message: "Category deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  };

export {
  createCategory,
  getAllCategories,
  deleteCategoryBySlug,
  UpdateCategory,
};




