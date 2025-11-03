const base = require('@playwright/test');
const { test: baseTest, expect } = base;
const test = baseTest.extend({});
module.exports = { test, expect };