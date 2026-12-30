import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';
import postcss from 'postcss';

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

test('home styles keep the navigation visible with usable phone targets', async () => {
  const html = await exportedPage('index');
  const styles = [...html.matchAll(/<link [^>]*rel="stylesheet"[^>]*href="(\/_next\/static\/[^"]+\.css)"/g)];
  assert.ok(styles.length, 'Expected exported stylesheets');
  const css = await Promise.all(styles.map(([, path]) => readFile('out' + path, 'utf8')));
  const rules = new Map();
  postcss.parse(css.join('\n')).walkAtRules('media', media => {
    const width = media.params.match(/^\(max-width:\s*(\d+)px\)$/)?.[1];
    if (!width) return;
    media.walkRules(rule => {
      if (!['.site-header nav', '.site-header nav a'].includes(rule.selector)) return;
      rule.walkDecls(({prop, value}) => {
        if (prop === 'display') assert.notEqual(value, 'none');
        rules.set([width, rule.selector, prop].join(' '), value);
      });
    });
  });
  assert.equal(rules.get('900 .site-header nav display'), 'grid');
  assert.equal(rules.get('900 .site-header nav a min-height'), '44px');
  assert.match(rules.get('640 .site-header nav grid-template-columns'), /^repeat\(3,/);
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
  assert.match(html, /All gifts are tax-deductible/);
  assert.match(html, /Remnant Church LLC, DBA Lockliel/);
  if (process.env.CONTEXT === 'deploy-preview') {
    const panel = html.match(/<section class="checkout-walk"[\s\S]*?<\/section>/)?.[0];
    assert.ok(panel);
    assert.doesNotMatch(panel, /<(form|input)|\$[0-9]|amount=/i);
    const links = [...panel.matchAll(/href="(https:\/\/square\.link[^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(links, ['https://square.link/u/wuldOdRN','https://square.link/u/vOMMbo9e']);
    assert.ok(panel.indexOf('Monthly') < panel.indexOf('One time'));
    assert.match(panel, /href="\/thank-you"/);
    const returned = await exportedPage('thank-you');
    assert.match(returned, /does not confirm a gift/);
    assert.match(returned, /href="\/#partner"/);
    return;
  }
  assert.doesNotMatch(html, /class="checkout-walk"/);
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
