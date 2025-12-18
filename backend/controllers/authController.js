import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import generateUniqueConnectCode from "../utils/generateUniqueConnectCode.js";

class AuthController {

  // REGISTER
  static async register(req, res) {
    try {
      const { fullName, username, email, password } = req.body;

      if (!fullName || !username || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
      }

      if (password.length < 6) {
        return res
          .status(400)
          .json({ message: "Password must be at least 6 characters long" });
      }

      const existingUser = await User.findOne({
        $or: [{ username }, { email }]
      });

      if (existingUser) {
        return res
          .status(400)
          .json({ message: "User already exists with username or email" });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      const user = new User({
        fullName,
        username,
        email,
        password: hashedPassword,
        connectCode: await generateUniqueConnectCode()
      });

      await user.save();

      return res.status(201).json({
        message: "User registered successfully"
      });

    } catch (error) {
      console.error("Registration error", error);
      res.status(500).json({ message: "Internal server error" });
    }
  }

  // LOGIN
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: "Invalid credentials" });
      }

      const user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ message: "Invalid credentials" });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(400).json({ message: "Invalid credentials" });
      }

      const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );

      res.cookie("jwt", token, {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV !== "development"
      });

      return res.status(200).json({
        user: {
          id: user._id,
          fullName: user.fullName,
          username: user.username,
          email: user.email,
          connectCode: user.connectCode
        }
      });

    } catch (error) {
      console.error("Login error", error);
      res.status(500).json({ message: "Internal server error" });
    }
  }

  // LOGOUT
  static async logout(req, res) {
    try {
      res.clearCookie("jwt");
      return res.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
      console.error("Logout error", error);
      res.status(500).json({ message: "Internal server error" });
    }
  }

  // GET CURRENT USER
  static async me(req, res) {
    try {
      const user = await User.findById(req.user._id).select("-password");

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      return res.status(200).json({ user });

    } catch (error) {
      console.error("Me error", error);
      res.status(500).json({ message: "Internal server error" });
    }
  }
}

export default AuthController;
