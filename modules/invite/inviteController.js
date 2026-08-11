import {
    getInviteByTokenService,
} from './inviteService.js';


export const getInviteByToken = async (req, res) => {
  try {
    const { token } = req.params;

    const data = await getInviteByTokenService(token);

    return res.status(200).json({
      success: true,
      message: "Invite is valid.",
      invite: data,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};