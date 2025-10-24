import BlogPost from '../models/BlogPost.js';
// import slugify from 'slugify'; // No longer needed

// Helper function to calculate read time
const calculateReadTime = (sections) => {
  if (!sections || sections.length === 0) return '1 min read';
  
  const wordsPerMinute = 225;
  let text = '';
  sections.forEach(section => {
    if (section.blockType === 'paragraph' && section.paragraph) {
      text += section.paragraph + ' ';
    }
  });
  const wordCount = text.split(/\s+/).length;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  return `${minutes} min read`;
};

// --- PUBLIC CONTROLLERS ---

// @desc    Get all PUBLISHED blog posts
// @route   GET /api/blog
// @access  Public
export const getAllPublishedPosts = async (req, res, next) => {
  try {
    const posts = await BlogPost.find({ isPublished: true })
      // .populate('author', 'name') // <-- REMOVED THIS LINE
      .sort({ publishedDate: -1 });
    res.status(200).json(posts);
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single blog post by its slug
// @route   GET /api/blog/:slug
// @access  Public
export const getPostBySlug = async (req, res, next) => {
  try {
    const post = await BlogPost.findOne({ slug: req.params.slug, isPublished: true })
      // .populate('author', 'name'); // <-- REMOVED THIS LINE
      
    if (!post) {
      return res.status(404).json({ message: 'Blog post not found' });
    }
    // Increment view count
    post.viewCount += 1;
    await post.save();
    
    res.status(200).json(post);
  } catch (error) {
    next(error);
  }
};

// --- ADMIN CONTROLLERS ---

// @desc    Get ALL posts (drafts and published)
// @route   GET /api/blog/admin/all
// @access  Private/Admin
export const getAllPostsAdmin = async (req, res, next) => {
  try {
    const posts = await BlogPost.find()
      // .populate('author', 'name') // <-- REMOVED THIS LINE (This caused the crash)
      .sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single post by ID (for editing)
// @route   GET /api/blog/admin/:id
// @access  Private/Admin
export const getPostByIdAdmin = async (req, res, next) => {
  try {
    const post = await BlogPost.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.status(200).json(post);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new blog post
// @route   POST /api/blog
// @access  Private/Admin
export const createPost = async (req, res, next) => {
  try {
    const { title, slug, sections, ...otherData } = req.body;
    
    if (!title || !slug) {
      return res.status(401).json({ message: 'Title and Slug are required' });
    }

    const existingPost = await BlogPost.findOne({ slug });
    if (existingPost) {
      return res.status(409).json({ message: 'A post with this slug already exists.' });
    }
    
    const parsedSections = JSON.parse(sections || '[]');
    const readTime = calculateReadTime(parsedSections);
    
    // Handle banner image
    let bannerImage;
    if (req.file) {
      bannerImage = req.file.path; // Use file path if uploaded
    } else if (otherData.bannerImage) {
      bannerImage = otherData.bannerImage; // Use URL if provided
    }

    const newPost = await BlogPost.create({
      ...otherData,
      title,
      slug, 
      sections: parsedSections,
      readTime,
      // author: req.admin.id, // <-- REMOVED: This field is not in your schema
      authorName: req.body.authorName || req.admin.name, // Use name from form, or admin name as fallback
      bannerImage: bannerImage
    });

    res.status(201).json(newPost);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a blog post
// @route   PUT /api/blog/admin/:id
// @access  Private/Admin
export const updatePost = async (req, res, next) => {
  try {
    const { title, slug, sections, ...otherData } = req.body;
    const updateData = { ...otherData };

    if (title) updateData.title = title;
    if (slug) updateData.slug = slug; 

    if (sections) {
      const parsedSections = JSON.parse(sections);
      updateData.sections = parsedSections;
      updateData.readTime = calculateReadTime(parsedSections);
    }
    
    // Handle banner image update
    if (req.file) {
      updateData.bannerImage = req.file.path; // New file upload
    } else if (otherData.bannerImage) {
      updateData.bannerImage = otherData.bannerImage; // New URL was provided
    }
    // If otherData.bannerImage is not provided, the existing one remains untouched

    const updatedPost = await BlogPost.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    if (!updatedPost) return res.status(404).json({ message: 'Post not found' });

    res.status(200).json(updatedPost);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a blog post
// @route   DELETE /api/blog/admin/:id
// @access  Private/Admin
export const deletePost = async (req, res, next) => {
  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.status(200).json({ message: 'Post deleted successfully' });
  } catch (error) {
    next(error);
  }
};