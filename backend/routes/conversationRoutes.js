import express from 'express';
import ConversationController from '../controllers/conversationController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get(
  '/check-connect-code',
  authMiddleware,
  ConversationController.checkConnection
);

router.get(
  '/',
  authMiddleware,
  ConversationController.getConversations
);

router.get('/test', (req, res) => {
  res.json({ ok: true });
});

console.log('conversationRoutes loaded');


export default router;
