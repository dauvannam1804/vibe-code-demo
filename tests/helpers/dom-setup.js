const JSDOM = require('jsdom').JSDOM;
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.resolve(__dirname, '../../src/index.html'), 'utf8');

const dom = new JSDOM(html);
global.document = dom.window.document;
global.window = dom.window;
