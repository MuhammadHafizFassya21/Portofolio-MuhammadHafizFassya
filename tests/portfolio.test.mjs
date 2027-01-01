import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const json = (file) => JSON.parse(fs.readFileSync(new URL(file, root), 'utf8'));
const context = { window: {}, document: { getElementById: () => null }, Promise, console };
vm.runInNewContext(fs.readFileSync(new URL('js/portfolio.js', root), 'utf8'), context);
const { projectCard, certCard, text } = context.window.portfolio;

test('every entry has the required text and an image that exists', () => {
  for (const item of [...json('data/projects.json'), ...json('data/certificates.json')]) {
    assert.ok(item.title, JSON.stringify(item));
    for (const image of [item.image, ...(item.screenshots ?? [])]) {
      assert.ok(fs.existsSync(new URL('.' + decodeURI(image), root)), `${item.title}: ${image}`);
    }
  }
});

test('categories match the filter buttons', () => {
  const html = fs.readFileSync(new URL('index.html', root), 'utf8');
  for (const p of json('data/projects.json')) assert.ok(html.includes(`data-filter="${p.category}"`), p.title);
});

test('text from the panel is escaped and image paths are relative', () => {
  const evil = { title: '"><img onerror=x>', category: 'Web', image: '/images/a b.webp', tags: ['<b>'], skills: ['<b>'] };
  for (const html of [projectCard(evil, 0), certCard(evil)]) {
    assert.ok(!html.includes('<img onerror') && !html.includes('<b>'));
    assert.ok(html.includes('src="images/a b.webp"'));
  }
});

test('optional fields can be left out', () => {
  const html = projectCard({ title: 'T', image: '/i.png', category: 'AI' }, 0) + certCard({ title: 'T', image: '/i.png' });
  assert.ok(!/undefined|null/.test(html));
});

test('a missing translation falls back to the main text', () => {
  const p = { title: 'Utama', title_en: 'Main', title_id: '' };
  assert.equal(text(p, 'title', 'en'), 'Main');
  assert.equal(text(p, 'title', 'id'), 'Utama');
});
