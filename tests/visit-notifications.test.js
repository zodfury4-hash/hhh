'use strict';

/**
 * Visitor notifications: a link click, a QR scan and a bio page visit each notify the owner;
 * bots are ignored and the same visitor within the hour is not repeated.
 */
process.env.NODE_ENV = 'test';
process.env.AUTH_RATE_LIMIT_MAX = '200';

const assert = require('assert');
const http = require('http');

const app = require('../backend/server');
const memStore = require('../backend/utils/memStore');
const Notification = require('../backend/models/Notification');

const BROWSER_UA = 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36';

async function runVisitNotificationTest() {
  console.log('\n🧪 Running Visitor Notifications Suite...');

  // Every type the routes send must pass the schema enum (MongoDB rejected several before).
  for (const type of ['link.click', 'qr.scan', 'bio.view', 'system', 'link_milestone', 'payment_success', 'domain_verified', 'domain_failed']) {
    // No userId: most senders only know the owner's email.
    const err = new Notification({ ownerEmail: 'a@b.co', type, title: 't', body: 'b', refId: 'r' }).validateSync();
    assert.ok(!err, `a ${type} notification must save in MongoDB: ${err && err.message}`);
  }
  console.log('  ✅ PASS: Notification schema accepts every type the app sends');

  const server = http.createServer(app);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  const visit = (path, ua = BROWSER_UA, ip = '10.0.0.1') =>
    fetch(base + path, { redirect: 'manual', headers: { 'user-agent': ua, 'x-forwarded-for': ip } }).then((r) => r.text());
  const settle = () => new Promise((r) => setTimeout(r, 300));

  try {
    const owner = `visits_${Date.now()}@example.com`;
    const slug = `v${Date.now().toString(36)}`;
    memStore.links = memStore.links || [];
    memStore.links.push({ slug, dest: 'https://example.com/', ownerEmail: owner, createdAt: new Date(), totalClicks: 0 });
    memStore.bios = memStore.bios || [];
    memStore.bios.push({ slug, ownerEmail: owner, status: 'published', title: 'My page', blocks: [], published: { title: 'My page', blocks: [] } });
    const mine = () => (memStore.notifications || []).filter((n) => n.ownerEmail === owner);

    await visit(`/${slug}`);
    await settle();
    let n = mine();
    assert.strictEqual(n.length, 1, 'one click → one notification');
    assert.strictEqual(n[0].type, 'link.click');
    assert.ok(n[0].body.includes(`/${slug}`), n[0].body);

    await visit(`/${slug}`); // same visitor, same hour
    await settle();
    assert.strictEqual(mine().length, 1, 'a refresh by the same visitor is not repeated');

    await visit(`/${slug}`, BROWSER_UA, '10.0.0.2'); // another visitor
    await settle();
    assert.strictEqual(mine().length, 2, 'a different visitor is notified');

    await visit(`/${slug}`, 'Googlebot/2.1 (+http://www.google.com/bot.html)', '10.0.0.3');
    await settle();
    assert.strictEqual(mine().length, 2, 'bots never notify');
    console.log('  ✅ PASS: Link clicks notify once per visitor, never for bots');

    await visit(`/${slug}?qr=1`, BROWSER_UA, '10.0.0.4');
    await settle();
    assert.ok(mine().some((x) => x.type === 'qr.scan'), 'QR scan notifies');
    console.log('  ✅ PASS: QR scans notify');

    await visit(`/m/${slug}`, BROWSER_UA, '10.0.0.5');
    await settle();
    const bioN = mine().find((x) => x.type === 'bio.view');
    assert.ok(bioN, 'bio page visit notifies');
    assert.ok(bioN.body.includes(`/m/${slug}`), bioN.body);
    console.log('  ✅ PASS: Bio page visits notify');

    console.log('\n🎉 Visitor Notifications Suite PASSED!\n');
  } finally {
    if (typeof server.closeAllConnections === 'function') server.closeAllConnections();
    await new Promise((r) => server.close(r));
  }
}

if (require.main === module) {
  runVisitNotificationTest()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('❌ Visitor notifications test failed:', err);
      process.exit(1);
    });
}

module.exports = runVisitNotificationTest;
