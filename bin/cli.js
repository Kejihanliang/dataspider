#!/usr/bin/env node

const { DataSpider } = require('../src/index.js');

const args = process.argv.slice(2);
const url = args[0];
const selector = args[1] || 'p';

if (!url) {
  console.log('Usage: dataspider <url> [selector]');
  process.exit(1);
}

const spider = new DataSpider();

console.log(`\n🕷️ DataSpider - Scraping ${url}\n`);

spider.fetch(url)
  .then(html => {
    const results = spider.parse(html, selector);
    console.log(`Found ${results.length} items:\n`);
    results.slice(0, 10).forEach((item, i) => console.log(`${i + 1}. ${item}`));
  })
  .catch(err => console.error('Error:', err.message));
