import JWT from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "SECRET_KEY";

const generateToken = async (
  payload: object,
  privateKey: string = process.env.SECRET_KEY || "SECRET_KEY"
) => {
  try {
    const accessToken = await JWT.sign(payload, privateKey, {
      expiresIn: "2 days",
    });

    const refreshToken = await JWT.sign(payload, privateKey, {
      expiresIn: "7 days",
    });

    JWT.verify(accessToken, privateKey, (err, decode) => {
      if (err) {
        console.log(`error verify:::`, err);
      } else {
        console.log(`decode verify:::`, decode);
      }
    });

    return { accessToken, refreshToken };
  } catch (err) {
    console.log(err);
  }
};

const verifyToken = async (token: string) => {
  return await JWT.verify(token, JWT_SECRET);
};

export { generateToken, verifyToken };
