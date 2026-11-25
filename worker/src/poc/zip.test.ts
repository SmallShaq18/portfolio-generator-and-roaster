import { describe, it, expect } from 'vitest';
import { generateZipResponse } from './zip';
import smallFixture from '../../poc-fixtures/small.json';
import typicalFixture from '../../poc-fixtures/typical.json';
import worstCaseFixture from '../../poc-fixtures/worst-case.json';
import JSZip from 'jszip';

describe('PoC B: JSZip on Workers', () => {
  const fixtures = [
    { name: 'small', payload: smallFixture },
    { name: 'typical', payload: typicalFixture },
    { name: 'worst-case', payload: worstCaseFixture },
  ];

  for (const fixture of fixtures) {
    it(`should successfully generate a valid ZIP for ${fixture.name} payload`, async () => {
      const startTime = performance.now();

      const response = await generateZipResponse(
        fixture.payload.data as any,
        fixture.payload.template,
        fixture.payload.theme
      );

      const endTime = performance.now();
      const wallTime = endTime - startTime;

      expect(response.status).toBe(200);
      expect(response.headers.get('Content-Type')).toBe('application/zip');

      const arrayBuffer = await response.arrayBuffer();
      const sizeBytes = arrayBuffer.byteLength;

      console.log(`[PoC B Result] Payload: ${fixture.name} | Size: ${sizeBytes} bytes | Wall Time: ${wallTime.toFixed(2)} ms`);

      // Verify ZIP can be read by JSZip
      const unzipped = await JSZip.loadAsync(arrayBuffer);
      const files = Object.keys(unzipped.files);
      expect(files.length).toBeGreaterThan(0);
      expect(files.some(f => f.includes('package.json'))).toBe(true);
      expect(files.some(f => f.includes('App.tsx'))).toBe(true);
    });
  }
});
