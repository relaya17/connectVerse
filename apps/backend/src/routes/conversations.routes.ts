import { Router } from 'express';
import {
  createConversation,
  getConversations,
  getConversationMessages,
  sendMessage,
} from '../controllers/conversations.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

router.post('/', authenticate, createConversation);
router.get('/', authenticate, getConversations);
router.get('/:id/messages', authenticate, getConversationMessages);
router.post('/:id/messages', authenticate, sendMessage);

export default router;

