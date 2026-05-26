import prisma from "../config/db.js";

export const toggleLike = async (req, res) => {
  try {

    const postId = Number(req.params.postId);

    // CHECK EXISTING LIKE
    const existingLike = await prisma.like.findFirst({
      where: {
        postId,
        userId: req.user.id,
      },
    });

    // UNLIKE
    if (existingLike) {

      await prisma.like.delete({
        where: {
          id: existingLike.id,
        },
      });

      return res.status(200).json({
        message: "Post unliked",
      });
    }

    // LIKE
    await prisma.like.create({
      data: {
        postId,
        userId: req.user.id,
      },
    });

    res.status(201).json({
      message: "Post liked",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


export const toggleSave = async (req, res) => {
  try {

    const postId = Number(req.params.postId);

    // CHECK EXISTING SAVE
    const existingSave = await prisma.save.findFirst({
      where: {
        postId,
        userId: req.user.id,
      },
    });

    // UNSAVE
    if (existingSave) {

      await prisma.save.delete({
        where: {
          id: existingSave.id,
        },
      });

      return res.status(200).json({
        message: "Post unsaved",
      });
    }

    // SAVE
    await prisma.save.create({
      data: {
        postId,
        userId: req.user.id,
      },
    });

    res.status(201).json({
      message: "Post saved",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


export const addComment = async (req, res) => {
  try {

    const postId = Number(req.params.postId);

    const { text } = req.body;

    // CREATE COMMENT
const comment = await prisma.comment.create({
  data: {
    text,

    user: {
      connect: {
        id: req.user.id,
      },
    },

    post: {
      connect: {
        id: postId,
      },
    },
  },

      include: {
        user: {
          select: {
            id: true,
            username: true,
            avatar: true,
          },
        },
      },
    });

    res.status(201).json(comment);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};