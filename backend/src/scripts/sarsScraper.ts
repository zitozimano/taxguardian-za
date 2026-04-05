import axios from 'axios';
import * as cheerio from 'cheerio';
import prisma from '../utils/prisma';

const SARS_LEGAL_URL = 'https://www.sars.gov.za/legal-counsel/primary-legislation/';

export const scanSarsLegislation = async () => {
  try {
    console.log('🔍 Zuzakami Watcher: Scanning SARS Legal Counsel for updates...');
    const { data } = await axios.get(SARS_LEGAL_URL);
    const $ = cheerio.load(data);

    const updates: string[] = [];
    const keywords = ['VAT', '12BA', 'Two-Pot', 'EMP501', 'Threshold'];

    $('a').each((_i: number, element: any) => {
      const text = $(element).text();
      if (keywords.some(kw => text.includes(kw))) {
        updates.push(text.trim());
      }
    });

    if (updates.length > 0) {
      await prisma.complianceEvent.create({
        data: {
          entity_id: 'SYSTEM_GLOBAL',
          event_type: 'LEGISLATION_DISCOVERY',
          severity: 'info',
          message: `New SARS Regulatory content detected: ${updates[0]}`,
        }
      });
      console.log('✅ Zuzakami Intelligence: New legislation flagged for review.');
    }
  } catch (error) {
    console.error('❌ Scraper failed:', error);
  }
};
