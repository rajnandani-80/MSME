import express from 'express';
const inviteRoutes = express.Router();  

import {
    getInviteByToken
} from './inviteController.js';

// Get Invite By Token
inviteRoutes.get('/:token', getInviteByToken);



export default inviteRoutes;