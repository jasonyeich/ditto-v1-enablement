// Seed ONLY an empty, disposable database. Never point this at an operator DB.
// Usage: node seed-demo.cjs /path/to/license-manager/web /tmp/guide-demo/dto.db
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const [rootArg, dbArg] = process.argv.slice(2);
if (!rootArg || !dbArg) throw new Error('Provide application web root and new demo DB path');
const root = path.resolve(rootArg);
const dbPath = path.resolve(dbArg);
if (fs.existsSync(dbPath)) throw new Error('Refusing to alter an existing database');
process.env.DB_PATH = dbPath;
const ts = require(path.join(root, 'node_modules/typescript'));
const originalLoad = Module._load;
Module._load = function (id, parent, isMain) {
  if (id === 'server-only') return {};
  return originalLoad.call(this, id, parent, isMain);
};
require.extensions['.ts'] = (mod, filename) => {
  const source = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true},
  }).outputText;
  mod._compile(source, filename);
};
const {createOdl} = require(path.join(root, 'lib/crypto/odl.ts'));
const {createPdl} = require(path.join(root, 'lib/crypto/pdl.ts'));
const {generateSharedKey} = require(path.join(root, 'lib/crypto/shared-key.ts'));
const {insertOdl, insertPdl, setActiveOdlId} = require(path.join(root, 'lib/repo.ts'));
const QRCode = require(path.join(root, 'node_modules/qrcode'));

(async () => {
  // Deliberately invalid OLT: base64 of a documentation warning, never issued by Ditto.
  const token = Buffer.from('DOCUMENTATION DEMO ONLY - NOT A DITTO OFFLINE LICENSE TOKEN').toString('base64');
  const expiresMillis = Date.now() + 180 * 86400000;
  const odl = createOdl({org: 'DEMO ONLY - Training Unit', count: 25, expiresMillis, products: ['ATAK', 'WinTAK'], token});
  const j = odl.json;
  insertOdl({id:j.id, org:j.org, count:j.count, products:j.products, features:null, token:j.token,
    created:j.created, expires:j.expires, crc:j.crc, odl_file:odl.odlFile, key_hex:odl.keyHex, iv_hex:odl.ivHex});
  setActiveOdlId(j.id);
  const sharedKey = generateSharedKey();
  const appId = '11111111-2222-4333-8444-555555555555';
  const records = [];
  for (const [label, days, deployed] of [['DEMO ONLY - Alpha tablet',90,true], ['DEMO ONLY - Bravo tablet',120,false]]) {
    const p = createPdl({odl:j, identityType:'SK', expiresMillis:Date.now()+days*86400000, appId, sharedKey});
    const q = p.json;
    insertPdl({id:q.id, odl_id:j.id, org:q.o, label, identity_type:q.it, app_id:q.a, shared_key:q.s,
      authentication_url:null, authentication_provider:null, ws_url:null, auth_details:null, mesh_selection:null,
      count:q.co, products:q.p, features:null, token:q.t, created:q.cr, expires:q.e, crc:q.ch, encoded:p.encoded,
      qr_png:await QRCode.toBuffer(p.encoded,{width:768,errorCorrectionLevel:'M',margin:4}),
      deployed, superseded:false, refreshed_from:null, qr_protected:false});
    records.push({id:q.id, label});
  }
  fs.writeFileSync(path.join(path.dirname(dbPath),'demo-records.json'), JSON.stringify(records,null,2));
  console.log('Created fictional demo ODL and two PDLs. No issued OLT was used.');
})();
