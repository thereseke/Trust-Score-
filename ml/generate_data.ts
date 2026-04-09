/**
 * TrustScore AI - Demo Data Generator
 * Generates sample_fatou_transactions.csv
 */

import fs from 'fs';

function generateFatouData() {
  const rows = ['Date,Amount,Type,Merchant,Status'];
  const startDate = new Date('2025-10-01');
  
  for (let i = 0; i < 847; i++) {
    const date = new Date(startDate);
    date.setHours(date.getHours() + i * 5); // Spread over 6 months
    
    const amount = Math.floor(Math.random() * 300) + 50;
    const types = ['payment', 'payment', 'payment', 'transfer', 'deposit'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    const merchants = ['Supplier_A', 'Supplier_B', 'Supplier_C', 'Utility_Power', 'Market_Vendor'];
    const merchant = type === 'payment' ? merchants[Math.floor(Math.random() * merchants.length)] : 'N/A';
    
    rows.push(`${date.toISOString()},${amount},${type},${merchant},completed`);
  }
  
  return rows.join('\n');
}

// In this environment, we can't easily run this as a standalone script during build 
// without complex setup, so we'll provide the function and the user can trigger it 
// or we can just create the file directly.

const data = generateFatouData();
// We'll write it to public so it's downloadable
fs.writeFileSync('./public/sample_fatou_transactions.csv', data);
console.log('Generated sample_fatou_transactions.csv');
