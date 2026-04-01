/**
 * DataSpider - Web Scraper Toolkit
 */

const https = require('https');
const http = require('http');

class DataSpider {
  constructor(options = {}) {
    this.delay = options.delay || 1000;
    this.userAgent = options.userAgent || 'DataSpider/1.0';
    this.rateLimit = options.rateLimit || 1;
  }

  async fetch(url) {
    return new Promise((resolve, reject) => {
      const protocol = url.startsWith('https') ? https : http;
      
      const req = protocol.get(url, {
        headers: { 'User-Agent': this.userAgent }
      }, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => resolve(data));
      });
      
      req.on('error', reject);
      req.setTimeout(30000, () => {
        req.destroy();
        reject(new Error('Request timeout'));
      });
    });
  }

  parse(html, selector) {
    // Simple selector extraction (basic implementation)
    const regex = new RegExp(`<[^>]*${selector.replace(/[.#]/g, '')}[^>]*>(.*?)</[^>]+>`, 'gi');
    const matches = [];
    let match;
    while ((match = regex.exec(html)) !== null) {
      matches.push(match[1].trim());
    }
    return matches;
  }

  async delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms || this.delay));
  }
}

module.exports = { DataSpider };
