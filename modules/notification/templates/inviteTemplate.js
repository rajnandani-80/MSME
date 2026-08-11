


export const inviteTemplate = ({ name, inviteLink, role }) => {
  return `

<h2>Hello ${name}</h2>

<p>
You have been invited as ${role}.
</p>

<p>
Click below to activate your account.
</p>

<a href="${inviteLink}">
Accept Invite
</a>

<p>
This invitation expires in 7 days.
</p>

`;
};
