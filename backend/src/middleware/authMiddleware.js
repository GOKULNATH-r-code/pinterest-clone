import jwt from "jsonwebtoken";
import prisma from "../config/db.js";

const protect = async (req, res, next) => {
  try {

    let token = null;

    // HEADER TOKEN
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // FORM TOKEN
    if (!token && req.body.token) {
      token = req.body.token;
    }

    // NO TOKEN
    if (!token) {
      return res.status(401).json({
        message: "Not authorized, no token",
      });
    }

    // VERIFY TOKEN
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // FIND USER
    const user = await prisma.user.findUnique({
      where: {
        id: decoded.id,
      },
    });

    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    req.user = user;

    next();

  } catch (error) {

    console.log(error);

    return res.status(401).json({
      message: "Token failed",
    });
  }
};

export default protect;