
import Blog from "../models/Blog.js";
import Category from "../models/Category.js";
import { v4 as uuidv4 } from "uuid";
import blogPublishNr from "../utils/blogPublishNr.js";
import slugify from "slugify";
import { uploadToImageKit } from '../utils/imageKit.js'
import imagekit from "../utils/imageKit.js";


const createBlog = async (req, res, next) => {
  try {
    // Find the default "Uncategorised" category
    let defaultCategory = await Category.findOne({ name: "Uncategorised" });

    // If not found, create it
    if (!defaultCategory) {
      defaultCategory = await Category.create({
        name: "Uncategorised",
        slug: "uncategorised",
        description: "Default category for uncategorised blogs",
        user: req.user._id, // ✅ IMPORTANT
      });
    }

    const blog = new Blog({
      title: "New Draft Blog",
      slug: uuidv4(),
      status: "draft", // replacing isPublished
      isPublished: false,
      user: req.user._id, // ✅ IMPORTANT
      publishNr: blogPublishNr(),
      caption: "Replace this caption with first paragraph of the blog",
      body: "Start writing your content here...",
      category: defaultCategory._id, // ✅ single category now
    });

    const createdBlog = await blog.save();

    res.status(201).json(createdBlog);
  } catch (error) {
    next(error);
  }
};


const updateBlog = async (req, res, next) => {
  try {
    const { title, caption, body, categories, status, img } = req.body || {}; // ← grab img

    const blog = await Blog.findOne({ slug: req.params.slug });
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    // 1) new file uploaded -> upload to ImageKit
    if (req.file) {
      const { fileName } = await uploadToImageKit(
        req.file.buffer,
        req.file.originalname,
        blog.title
      );
      blog.img = fileName; 
    }
    // 2) no new file, but front-end sent an img URL (existing picture)
    else if (img) {
      blog.img = img; 
    }
    // 3) neither -> leave blog.img untouched

    // update the rest
    blog.title = title ?? blog.title;
    blog.caption = caption ?? blog.caption;
    blog.body = body ?? blog.body;

    if (categories) {
      blog.categories = Array.isArray(categories) ? categories : [categories];
    }
    if (status) {
      const valid = ['draft', 'review', 'published'];
      if (!valid.includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
      }
      blog.status = status;
    }
    if (title) {
      blog.slug = slugify(title, { lower: true, strict: true });
    }

    const updatedBlog = await blog.save();
    res.status(200).json({ success: true, blog: updatedBlog });
  } catch (err) {
    console.error('updateBlog error:', err);
    next(err);
  }
};


const singleBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findOneAndUpdate(
      { slug: req.params.slug },
      { $inc: { visits: 1 } },          // ← increment
      { new: true }                     // return updated doc
    )
      .populate('user', 'name avatar')
      .populate('categories', 'name slug');

    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    res.json(blog);
  } catch (err) {
    next(err);
  }
};

// SUNGLE POST
// const singleBlog = async (req, res, next) => {
//     try {
//       const blog = await Blog.findOne({ slug: req.params.slug })
//         .populate("user", "name avatar")
//         .populate("categories", "name slug");
  
//       if (!blog) {
//         return res.status(404).json({ message: "Blog not found" });
//       }
  
//       res.json(blog);
//     } catch (err) {
//       next(err);
//     }
// };
  
const getAllBlogs = async (req, res, next) => {
  try {
    const { searchKeyword, categories, userId, days } = req.query;
    
    const filter = {};

       // 🔒 STEP 1 — CLOSE THE DOOR
      if (!req.user || req.user.role !== "admin") {
        filter.status = "published";
      }


    // 2️⃣ Search by keyword
    if (searchKeyword) {
      filter.title = { $regex: searchKeyword, $options: "i" };
    }


    // 3️⃣ Filter by categories (multiple)
    if (categories) {
      const cats = categories.split(",");
      filter.categories = { $in: cats };
    }

     // 🆕 2️⃣b Filter by category slug (?category=technology)
     if (req.query.category) {
      const category = await Category.findOne({ slug: req.query.category });
      if (category) {
        filter.categories = category._id;
      }
    }


    // 3️⃣ Filter by user
    if (userId) {
      filter.user = userId;
    }


    // 4️⃣ Filter by recent (last X days, max 90)
    if (days) {
      const daysInt = Math.min(90, parseInt(days, 10));
      const since = new Date(Date.now() - daysInt * 24 * 60 * 60 * 1000);
      filter.createdAt = { $gte: since };
    }


    // ✅ Fetch multiple blogs (all matching filters)
    const blogs = await Blog.find(filter)
      .populate("user", "name avatar") 
      .populate("categories", "name slug") 
      .sort({ createdAt: -1 }) 
      .limit(50);

    res.json({ count: blogs.length, blogs });
  } catch (error) {
    console.error("getAllBlogs error:", error);
    next(error);
  }
};


const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    // 1️⃣  Delete from ImageKit if we have the fileId
    if (blog.fileId) {                  // stored during upload
      await imagekit.deleteFile(blog.fileId);
    }

    // 2️⃣  Delete the blog doc
    await Blog.deleteOne({ _id: blog._id });

    res.json({ message: 'Blog and image deleted' });
  } catch (err) {
    next(err);
  }
};

export { 
  createBlog,
  updateBlog, 
  getAllBlogs, 
  singleBlog,
  deleteBlog,
};










