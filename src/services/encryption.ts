import bcrypt from "bcryptjs";
import * as jose from "jose";
import dotenv from "dotenv";
dotenv.config();

const encryptionService: {
  encryptPassword: (password: string) => Promise<string>;
  validatePassword: (password: string, hash: string) => Promise<boolean>;
  generateJWT: (payload: { email: string }) => Promise<string>;
  validateJWT: (token: string) => Promise<jose.JWTPayload>;
} = {
  encryptPassword: async () => "",
  validatePassword: async () => false,
  generateJWT: async () => "",
  validateJWT: async () => {
    return {};
  },
};

encryptionService.encryptPassword = async (password: string) => {
  try {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    return hash;
  } catch (error) {
    console.error(error);
    return "";
  }
};
encryptionService.validatePassword = async (password: string, hash: string) => {
  try {
    const isValid = await bcrypt.compare(password, hash);
    return isValid;
  } catch (error) {
    console.error(error);
    return false;
  }
};
encryptionService.generateJWT = async (payload: { email: string }) => {
  const secret = jose.base64url.decode(process.env.JWT_SECRET as string);
  const jwt = await new jose.EncryptJWT(payload)
    .setProtectedHeader({
      alg: "dir",
      enc: "A128CBC-HS256",
    })
    .setIssuedAt()
    .setIssuer("api-backend")
    .setAudience("front")
    .setExpirationTime("168h")
    .encrypt(secret);

  return jwt;
};
encryptionService.validateJWT = async (token: string) => {
  const secret = jose.base64url.decode(process.env.JWT_SECRET as string);
  const { payload, protectedHeader } = await jose.jwtDecrypt(token, secret);
  return payload;
};
export default encryptionService;
