// const { Router } = require("express");
// const multer = require("multer");
// const path = require("path");

// const Blog = require("../models/blog");
// const Comment = require("../models/comment");

// const router = Router();

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, path.resolve(`./public/uploads/`));
//   },
//   filename: function (req, file, cb) {
//     const fileName = `${Date.now()}-${file.originalname}`;
//     cb(null, fileName);
//   },
// });

// const upload = multer({ storage: storage });

// // ✅ Admin Middleware - Add this function
// function requireAdmin(req, res, next) {
//   if (!req.user) {
//     return res.status(401).render("signin", {
//       error: "Please login to access this page"
//     });
//   }
  
//   if (req.user.role !== "ADMIN") {
//     return res.status(403).render("error", {
//       user: req.user,
//       message: "Access Denied: Admin privileges required to create blogs"
//     });
//   }
  
//   next();
// }

// // ✅ Protected route - Only admins can access blog creation form
// router.get("/add-new", requireAdmin, (req, res) => {
//   return res.render("addBlog", {
//     user: req.user,
//   });
// });
// // ✅ Protected route - Only admins can create blogs
// router.post(
//   "/",
//   requireAdmin,
//   upload.fields([
//     { name: "coverImage", maxCount: 1 },
//     { name: "Image1", maxCount: 1 },
//     { name: "Image2", maxCount: 1 },
//     { name: "Image3", maxCount: 1 },
//   ]),
//   async (req, res) => {
//     const { title, description, category, address, googlemap, prize, roomtype,contact } = req.body;

//     const blog = await Blog.create({
//       title,
//       description,
//       category,
//       address,
//       googlemap,
//       prize,
//       roomtype,
//       contact,
//       createdBy: req.user._id,
//       coverImageURL: req.files.coverImage
//         ? `/uploads/${req.files.coverImage[0].filename}`
//         : null,
//       Image1URL: req.files.Image1
//         ? `/uploads/${req.files.Image1[0].filename}`
//         : null,
//       Image2URL: req.files.Image2
//         ? `/uploads/${req.files.Image2[0].filename}`
//         : null,
//       Image3URL: req.files.Image3
//         ? `/uploads/${req.files.Image3[0].filename}`
//         : null,
//     });

//     return res.redirect(`/blog/${blog._id}`);
//   }
// );


// // ✅ Public routes - Anyone can view blogs and add comments
// router.get("/:id", async (req, res) => {
//   const blog = await Blog.findById(req.params.id).populate("createdBy");
//   const comments = await Comment.find({ blogId: req.params.id }).populate(
//     "createdBy"
//   );

//   return res.render("blog", {
//     user: req.user,
//     blog,
//     comments,
//   });
// });

// router.post("/comment/:blogId", async (req, res) => {
//   if (!req.user) {
//     return res.redirect("/user/signin");
//   }
  
//   await Comment.create({
//     content: req.body.content,
//     blogId: req.params.blogId,
//     createdBy: req.user._id,
//   });
//   return res.redirect(`/blog/${req.params.blogId}`);
// });

// module.exports = router;
const sanitizeHtml = require("sanitize-html");
const { Router } = require("express");
const { upload } = require("../config/cloudinary");
const Blog = require("../models/blog");
const Comment = require("../models/comment");

const router = Router();

// ✅ Admin Middleware
function requireAdmin(req, res, next) {
  if (!req.user) {
    return res.status(401).render("signin", { error: "Please login" });
  }
  if (req.user.role !== "ADMIN") {
    return res.status(403).render("error", {
      user: req.user,
      message: "Admin privileges required",
    });
  }
  next();
}

// ✅ Blog Form
router.get("/add-new", requireAdmin, (req, res) => {
  return res.render("addBlog", { user: req.user });
});

// ✅ Create Blog
router.post(
  "/",
  requireAdmin,
  upload.fields([
    { name: "coverImage", maxCount: 1 },
    { name: "Image1", maxCount: 1 },
    { name: "Image2", maxCount: 1 },
    { name: "Image3", maxCount: 1 },
  ]),
  async (req, res) => {
    console.log("Uploaded Files:", req.files);

    const { title, description, category, address, googlemap, prize, roomtype, contact ,college} = req.body;

    
  const sanitizedBody = sanitizeHtml(description, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat([
      "img","h1","h2","h3","u","s","li","ol","ul","span","br","div"
    ]),
    allowedAttributes: {
      "*": ["style","class"],
      a: ["href","target","rel"],
      img: ["src","alt"],
      span: ["style"],
      div: ["style"]
    }
  });

  
    const blog = await Blog.create({
      title,
      description: sanitizedBody,
      category,
      address,
      googlemap,
      prize,
      roomtype,
      contact,
      college,
      createdBy: req.user._id,
      coverImageURL: req.files.coverImage ? req.files.coverImage[0].path : null,
      Image1URL: req.files.Image1 ? req.files.Image1[0].path : null,
      Image2URL: req.files.Image2 ? req.files.Image2[0].path : null,
      Image3URL: req.files.Image3 ? req.files.Image3[0].path : null,
    });

    res.redirect(`/blog/${blog._id}`);
  }
);

// ✅ Show Blog
router.get("/:id", async (req, res) => {
  const blog = await Blog.findById(req.params.id).populate("createdBy");
  const comments = await Comment.find({ blogId: req.params.id }).populate("createdBy");

  return res.render("blog", { user: req.user, blog, comments });
});

// ✅ Add Comment
router.post("/comment/:blogId", async (req, res) => {
  if (!req.user) return res.redirect("/user/signin");

  await Comment.create({
    content: req.body.content,
    blogId: req.params.blogId,
    createdBy: req.user._id,
  });

  res.redirect(`/blog/${req.params.blogId}`);
});

module.exports = router;
