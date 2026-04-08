const puppeteer = require('puppeteer');

exports.generateFromHTML = async (html) => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox','--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  const pdfBuffer = await page.pdf({ format: 'A4', margin: { top: '20mm', bottom: '20mm' } });
  await browser.close();
  return pdfBuffer;
};
