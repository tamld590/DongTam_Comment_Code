// services/auth.service.ts
import { User } from "../models/user.model";
import { generateToken } from "../utils/jwt";

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

export const registerService = async ({
  name,
  email,
  password,
}: RegisterPayload) => {
  const existingUser = await User.findOne({ email }).lean();
  if (existingUser) {
    throw new Error("EMAIL_EXISTS");
  }

  const newUser = new User({ name, email, password });
  await newUser.save();

  const token = await generateToken({
    id: newUser._id,
  });

  const { accessToken, refreshToken } = token ?? {};

  return {
    user: { name: newUser.name, email: newUser.email, role: newUser.role },
    accessToken,
    refreshToken,
  };
};

export const loginService = async ({ email, password }: LoginPayload) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("EMAIL_NOT_FOUND");

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new Error("INVALID_PASSWORD");

  const token = await generateToken({
    id: user._id,
  });

  const { accessToken, refreshToken } = token ?? {};

  return {
    user: {
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      storageUse: user.storageUse,
    },
    accessToken,
    refreshToken,
  };
};
