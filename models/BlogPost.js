import mongoose from 'mongoose';

/* ---------------------------------------
✅ SECTION SCHEMA — Dynamic reusable blocks
----------------------------------------*/
const sectionSchema = new mongoose.Schema({
  blockType: {
    type: String,
    enum: ["heading", "paragraph", "image", "list", "code", "highlight", "table"],
    required: true
  },
  heading: { type: String },
  headingType: { type: String, enum: ["h1", "h2", "h3", "h4", "h5", "h6"], default: "h2" },
  subheading: { type: String },
  paragraph: { type: String },
  paragraphAlign: { type: String, enum: ["left", "center", "right", "justify"], default: "left" },
  image: { type: String },
  imageTitle: { type: String },
  imageAltText: { type: String },
  imageCaption: { type: String },
  listItems: [{ type: String }],
  listType: { type: String, enum: ["ordered", "unordered"], default: "unordered" },
  codeLanguage: { type: String },
  codeContent: { type: String },
  highlightText: { type: String },
  highlightColor: { type: String, default: "#fff7cc" },
  tableData: {
    headers: [{ type: String }],
    rows: [[{ type: String }]],
  },
  order: { type: Number, default: 0 },
});

/* ---------------------------------------
✅ BLOG SCHEMA — Full CMS-Style Blog
----------------------------------------*/
const blogSchema = new mongoose.Schema(
  {
    // ✅ Basic Info
    title: { type: String, required: true },
    subtitle: { type: String },
    slug: { type: String, required: true, unique: true },

    // ✅ Expanded Category List
    category: { 
      type: String, 
      enum: [
        "Travel", "Festival", "Events", "Offers", "Guides", "Tips", "Technology",
        "Company Updates", "News", "Stories", "Lifestyle", "Culture", "Occasions",
        "Announcements", "Destinations", "Tourism", "Partnerships", "Adventure",
        "Luxury Travel", "Other"
      ],
      required: true
    },
    tags: [String],

    // ✅ SEO Meta
    metaTitle: String,
    metaDescription: String,
    metaKeywords: [String],
    metaRobots: { type: String, default: "index, follow" },

    // ✅ OG / Social
    metaOgTitle: String,
    metaOgDescription: String,
    metaOgImage: String,

    // ✅ Banner
    bannerImage: String, 
    bannerAltText: String,
    bannerTitle: String,

    // ✅ Dynamic Content Sections
    sections: [sectionSchema],

    // ✅ Author Info
    authorName: { type: String, default: "PIE Admin" },
    authorAvatar: { type: String },
    authorBio: { type: String },

    // ✅ Read Time, Published Date
    readTime: { type: String },
    publishedDate: { type: Date, default: Date.now },

    // ✅ Visibility & Analytics
    isPublished: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    viewCount: { type: Number, default: 0 },

    // ✅ Admin Notes
    adminNotes: { type: String }
  },
  { timestamps: true }
);

/* ---------------------------------------
✅ Indexes for search and performance
----------------------------------------*/
blogSchema.index({ slug: 1 });
blogSchema.index({ category: 1 });
blogSchema.index({ isPublished: 1 });
blogSchema.index({ title: "text", metaDescription: "text", tags: "text" });

const BlogPost = mongoose.model("BlogPost", blogSchema);
export default BlogPost;