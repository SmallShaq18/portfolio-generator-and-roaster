// backend/src/routes/export.ts

import { Router } from 'express';
import { generateZip } from '../services/zipGen.js';

export const exportRouter = Router();

interface ExportRequest {
  data: any;
  template: 'minimal' | 'modern' | 'creative';
  theme: 'light' | 'dark';
}

exportRouter.post('/', async (req, res) => {
  try {
    const { data, template, theme } = req.body as ExportRequest;

    // Validation
    if (!data || !template || !theme) {
      return res.status(400).json({ error: 'Missing required fields: data, template, theme' });
    }

    if (!['minimal', 'modern', 'creative'].includes(template)) {
      return res.status(400).json({ error: 'Invalid template' });
    }

    if (!['light', 'dark'].includes(theme)) {
      return res.status(400).json({ error: 'Invalid theme' });
    }

    console.log(`📦 Generating export for template: ${template}, theme: ${theme}`);

    const zipBuffer = await generateZip(data, template, theme);

    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename=portfolio-${template}.zip`);
    res.send(zipBuffer);

    console.log('✅ Export generated successfully');
  } catch (error) {
    console.error('❌ Export error:', error);
    res.status(500).json({ error: 'Failed to generate export' });
  }
});