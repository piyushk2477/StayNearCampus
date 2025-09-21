// const { Schema, model } = require("mongoose");

// const blogSchema = new Schema(
//   {
//     title: {
//       type: String,
//       required: true,
//     },
//     description: {
//       type: String,
//       required: true,
//     },
//     category: {
//       type: String,
//       required: true,
//     },
//     address: {
//       type: String,
//       required: true,
//     },
//     googlemap: {
//       type: String,
//       required: true,
//     },
//      prize: {
//       type: String,
//       required: true,
//     },
//     roomtype: {
//       type: String,
//       required: true,
//     },
//     contact: {
//       type: String,
//       required: true,
//     },
//     coverImageURL: {
//       type: String,
//       required: false,
//     },
//     Image1URL: {
//       type: String,
//       required: false,
//     },
//     Image2URL: {
//       type: String,
//       required: false,
//     },
//     Image3URL: {
//       type: String,
//       required: false,
//     },
    
//     createdBy: {
//       type: Schema.Types.ObjectId,//user ki mongodbid
//       ref: "user",
//     },
//   },
//   { timestamps: true }
// );

// const Blog = model("blog", blogSchema);

// module.exports = Blog;


const { Schema, model } = require("mongoose");

const blogSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    address: { type: String, required: true },
    googlemap: { type: String, required: true },
    prize: { type: String, required: true },
    roomtype: { type: String, required: true },
    contact: { type: String, required: true },
    college: { type: String, required: true },
    // Cloudinary URLs
    coverImageURL: { type: String },
    Image1URL: { type: String },
    Image2URL: { type: String },
    Image3URL: { type: String },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "user",
    },
  },
  { timestamps: true }
);

module.exports = model("blog", blogSchema);
