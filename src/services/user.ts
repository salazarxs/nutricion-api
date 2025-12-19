import User from "../models/user";
import { User as UserInterface } from "../types/user";
import encryptionService from "./encryption";

const userService: {
  registerUser: (user: UserInterface) => Promise<boolean>;
  validateUser: (email: string, password: string) => Promise<string | null>;
  getId: (email: string) => Promise<number | null>;
} = {
  registerUser: async () => false,
  validateUser: async () => null,
  getId: async () => null,
};
userService.registerUser = async (user: UserInterface) => {
  try {
    const encryptedPassword = await encryptionService.encryptPassword(
      user.password
    );
    console.log({ user, encryptedPassword });
    const newUser = await User.create({
      ...user,
      id: undefined,
      password: encryptedPassword,
      createdAt: undefined,
      updatedAt: undefined,
    });
    if (!newUser) return false;
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};

userService.validateUser = async (email: string, password: string) => {
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) return null;

    const isPasswordValid = await encryptionService.validatePassword(
      password,
      user.dataValues.password
    );
    if (!isPasswordValid) return null;

    const token = await encryptionService.generateJWT({ email });
    if (token === "") return null;
    return token;
  } catch (error) {
    console.error(error);
    return null;
  }
};

userService.getId = async (email: string) => {
  try {
    if (email === "") return null;
    const user = await User.findOne({ where: { email } });
    if (!user) return;
    return user.dataValues.id;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export default userService;
