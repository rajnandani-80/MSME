import { 
  userLoginService,
  refreshTokenService,
  userLogoutService,
  setPasswordService
} from "./authService.js";

export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const data = await userLoginService(email, password);

    res.cookie("refreshToken", data.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(200).json({
      success: true,
      message: "Login successfully",
      accessToken: data.accessToken,
      user: data.user,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const refreshToken = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    const accessToken = await refreshTokenService(refreshToken);

    return res.status(200).json({
      success: true,
      accessToken,
    });
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: err.message,
    });
  }
};

export const userLogout = async (req, res) => {
  try{
    const userId = req.user.id;

    userLogoutService(userId);

    res.clearCookie("refreshToken");  

    return res.status(200).json({
      success: true,
      message: "Logout successfully",
    });
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: err.message,
    });
  }
}

export const setPassword = async (req, res) => {
  try {
    const { token, password } = req.body;

    const data = await setPasswordService({
      token,
      password
    });

    return res.status(200).json({
      success: true,
      message: "Password set successfully.",
      user: data
    });

  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err.message
    });

  }

};