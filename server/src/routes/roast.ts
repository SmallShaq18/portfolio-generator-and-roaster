// backend/src/routes/roast.ts

import { Router } from 'express';
import { roastCode, roastCodeWithAI, RoastInput } from '../services/roastService.js';

export const roastRouter = Router();

roastRouter.post('/', async (req, res) => {
  try {
    const input: RoastInput = req.body;

    if (!input.code || typeof input.code !== 'string') {
      return res.status(400).json({ error: 'Invalid code provided' });
    }

    if (input.code.length > 50000) {
      return res.status(400).json({ error: 'Code too long (max 50,000 characters)' });
    }

    console.log('🔥 Roasting code...', {
      language: input.language || 'auto-detect',
      mode: input.mode || 'normal',
      intensity: input.intensity || 'medium',
      hasContext: !!input.context
    });
    
    // Try AI roast first, fallback to rule-based
    let response;
    try {
      response = await roastCodeWithAI(input);
      console.log('✅ AI roast successful');
    } catch (aiError) {
      console.log('⚠️ AI roast failed, using fallback:', aiError);
      response = roastCode(input);
      console.log('✅ Fallback roast delivered');
    }
    
    res.json(response);
  } catch (error) {
    console.error('❌ Roast error:', error);
    res.status(500).json({ error: 'Failed to roast code' });
  }
});

/* backend/src/routes/roast.ts

import { Router } from 'express';
import { roastCode, roastCodeWithAI } from '../services/roastService.js';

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

    console.log('🔥 Attempting AI roast...');
    
    // Try AI roast first, fallback to rule-based
    let roast: string;
    try {
      roast = await roastCodeWithAI(code);
      console.log('✅ AI roast successful');
    } catch (aiError) {
      console.log('⚠️ AI roast failed, using fallback:', aiError);
      roast = roastCode(code);
      console.log('✅ Fallback roast delivered');
    }
    
    res.json({ roast });
  } catch (error) {
    console.error('❌ Roast error:', error);
    res.status(500).json({ error: 'Failed to roast code' });
  }
});*/