import JWT from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "SECRET_KEY";//tạo jwt
// tạo token
const generateToken = async (
  payload: object,
  privateKey: string = process.env.SECRET_KEY || "SECRET_KEY"
) => {
  try {
    const accessToken = await JWT.sign(payload, privateKey, {
      expiresIn: "2 days",// thời gian sống của token
    });// truy cập token

    const refreshToken = await JWT.sign(payload, privateKey, {
      expiresIn: "7 days",// thời gian sống của token
    });// khởi tạo token

    JWT.verify(accessToken, privateKey, (err, decode) => {
      if (err) {
        console.log(`error verify:::`, err);
      } else {
        console.log(`decode verify:::`, decode);
      }
    });// xác thực token
    // trả về access token và refresh token
    return { accessToken, refreshToken };
  } catch (err) {
    console.log(err);
  }
};

// xác thực token
const verifyToken = async (token: string) => {
  return await JWT.verify(token, JWT_SECRET);// trả về xác thực token
};

export { generateToken, verifyToken };
