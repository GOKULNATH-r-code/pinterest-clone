import prisma from "../config/db.js";


export const createPost = async (req, res) => {
  try {

    console.log(req.file);

    const { title, description, category } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Image is required",
      });
    }

    const imageUrl = `/uploads/${req.file.filename}`;

    const post = await prisma.post.create({
      data: {
        title,
        description,
        category,
        imageUrl,

        user: {
          connect: {
            id: req.user.id,
          },
        },
      },
    });

    res.status(201).json(post);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET ALL POSTS
export const getAllPosts = async (req, res) => {
  try {

    const posts = await prisma.post.findMany({
      include: {
        user: {
          select: {
            id: true,
            username: true,
            avatar: true,
          },
        },
        likes: true,
        comments: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.status(200).json(posts);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET SINGLE POST
export const getPostById = async (req, res) => {
  try {

    const post = await prisma.post.findUnique({
      where: {
        id: Number(req.params.id),
      },
      include: {
        user: true,
        comments: {
          include: {
            user: true,
          },
        },
        likes: true,
      },
    });

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    res.status(200).json(post);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};