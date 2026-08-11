import sendEmail from "../../utils/sendEmail.js";
import { inviteTemplate } from "./templates/inviteTemplate.js";

export const sendInviteEmail = async ({
  name,
  email,
  role,
  inviteLink,
}) => {

  const html = inviteTemplate({
    name,
    inviteLink,
    role
  });

  await sendEmail({
    to: email,
    subject: "Organization Invitation",
    html
  });

};