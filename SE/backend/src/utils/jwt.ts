import JWT from "jsonwebtoken";

// Khóa bí mật cho JWT, ưu tiên lấy từ biến môi trường, nếu không có thì dùng giá trị mặc định
const JWT_SECRET = process.env.JWT_SECRET || "SECRET_KEY";

/**
 * Tạo access token và refresh token mới
 * 
 * @param {object} payload - Dữ liệu người dùng để tạo token (thường là userId, email, v.v.)
 * @param {string} privateKey - Khóa bí mật để ký token (mặc định lấy từ biến môi trường)
 * @returns {Promise<{accessToken: string, refreshToken: string}>} Đối tượng chứa access token và refresh token
 */
const generateToken = async (
  payload: object,
  privateKey: string = process.env.SECRET_KEY || "SECRET_KEY"
) => {
  try {
    // Tạo access token với thời hạn 2 ngày
    const accessToken = await JWT.sign(payload, privateKey, {
      expiresIn: "2 days",
    });

    // Tạo refresh token với thời hạn 7 ngày
    const refreshToken = await JWT.sign(payload, privateKey, {
      expiresIn: "7 days",
    });

    // Kiểm tra xem token có hợp lệ không (chỉ dùng để debug)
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

/**
 * Xác thực và giải mã token
 * 
 * @param {string} token - Token cần xác thực
 * @returns {Promise<object>} Dữ liệu đã được giải mã từ token
 * @throws {Error} Nếu token không hợp lệ hoặc đã hết hạn
 */
const verifyToken = async (token: string) => {
  return await JWT.verify(token, JWT_SECRET);
};

export { generateToken, verifyToken };
