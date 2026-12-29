import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';

async function exportedPage(name) {
  const html = await readFile(`out/${name}.html`, 'utf8');
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
}

test('the exported primary navigation retains its member link and section targets', async () => {
  const html = await exportedPage('index');
  const nav = html.match(/<nav aria-label="Primary navigation">([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(nav);
  const links = [...nav.matchAll(/href="([^"]+)"/g)].map(match => match[1]);
  assert.ok(links.includes('/my-lockliel'));
  assert.ok(links.includes('/founders-50'));
  for (const target of ['#vision', '#videos', '#faith-boost', '#partner']) {
    assert.ok(links.includes(target));
    assert.ok(html.includes(`id="${target.slice(1)}"`));
  }
});

test('exported page copy, metadata and accessible labels follow the punctuation rule', async () => {
  const routes = (await readdir('app', { recursive: true }))
    .filter(file => /(^|\/)page\.tsx$/.test(file));
  assert.ok(routes.includes('page.tsx'));
  for (const file of routes) {
    const page = file.replace(/\/?page\.tsx$/, '') || 'index';
    const html = await exportedPage(page);
    assert.doesNotMatch(html, /\u2014|&(?:mdash|#8212|#x2014);/i, page);
  }
});

test('the partner intake keeps optional details, a blank amount and monthly-first choices', async () => {
  const html = await exportedPage('index');
  const form = html.match(/<form\b[^>]*name="lockliel-interest"[^>]*>[\s\S]*?<\/form>/)?.[0];
  assert.ok(form);
  for (const name of ['phone', 'pledge-amount']) {
    const input = form.match(new RegExp(`<input[^>]*name="${name}"[^>]*>`))?.[0];
    assert.ok(input);
    assert.doesNotMatch(input, /\brequired\b|\bvalue="[^"]+"/);
  }
  const choices = form.match(/<input[^>]*name="pledge-frequency"[^>]*>/g);
  assert.deepEqual(choices?.map(choice => choice.match(/value="([^"]*)"/)?.[1]), ['Monthly', 'One time']);
  assert.ok(choices.every(choice => !/\bchecked\b/.test(choice)));
  const confirmation = await exportedPage('thank-you');
  assert.doesNotMatch(confirmation, /no phone number was collected|giving opportunities go live/i);
  assert.match(confirmation, /phone number is optional/i);
  assert.match(confirmation, /checkout on Square/i);
});
