// backend/src/routes/roast.ts

import { Router } from 'express';
import { roastCode } from '../services/roastService';

export const roastRouter = Router();

roastRouter.post('/', async (req, res) => {
  try {
    const { code } = req.body;

    if (!code || typeof code !== 'string') {
      return res.status(400).json({ error: 'Invalid code provided' });
    }

    if (code.length > 50000) {
      return res.status(400).json({ error: 'Code too long (max 50,000 characters)' });
    }

    console.log('🔥 Roasting code...');
    const roast = roastCode(code);
    
    res.json({ roast });
    console.log('✅ Roast delivered');
  } catch (error) {
    console.error('❌ Roast error:', error);
    res.status(500).json({ error: 'Failed to roast code' });
  }
});