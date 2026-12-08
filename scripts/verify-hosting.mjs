/**
 * Verifies the generated hosting configs actually resolve.
 *
 * Run after a build: `node scripts/verify-hosting.mjs`. Exits non-zero if any
 * rewrite points at a file that is not in dist/, which is exactly the failure
 * mode that shows up in production as a hard-refresh 404.
 */

import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(import.meta.dirname, '..', 'dist');

let failures = 0;

function fail(message) {
  failures += 1;
  process.stdout.write(`FAIL ${message}\n`);
}

function passes(message) {
  process.stdout.write(`ok   ${message}\n`);
}

function resolve(target) {
  return path.join(distDir, target.replace(/^\//, ''));
}

// ---- _redirects -----------------------------------------------------------------

const redirectsRaw = fs.readFileSync(path.join(distDir, '_redirects'), 'utf8');
const redirectLines = redirectsRaw
  .split('\n')
  .filter((line) => line.trim() && !line.trim().startsWith('#'));

for (const line of redirectLines) {
  const [from, to] = line.trim().split(/\s+/);
  if (!fs.existsSync(resolve(to))) fail(`_redirects ${from} -> ${to} (target missing)`);
}
passes(`_redirects: ${redirectLines.length} rules, all targets exist`);

// A wildcard here is evaluated before static files, so it would shadow every
// asset, favicon, robots.txt and sitemap.xml with a 404.
const wildcards = redirectLines.filter((line) => line.includes('*'));
if (wildcards.length > 0) {
  fail(`_redirects contains ${wildcards.length} wildcard rule(s) that would shadow static files`);
} else {
  passes('_redirects: no wildcard rules, static files are not shadowed');
}

// ---- .htaccess -------------------------------------------------------------------

const htaccess = fs.readFileSync(path.join(distDir, '.htaccess'), 'utf8');

const apacheRules = [...htaccess.matchAll(/^\s*RewriteRule \^(.+?)\/?\?\$ (\S+) \[L\]/gm)];
for (const [, , target] of apacheRules) {
  if (!fs.existsSync(resolve(target))) fail(`.htaccess route -> ${target} (target missing)`);
}
passes(`.htaccess: ${apacheRules.length} route rules, all targets exist`);

if (!/ErrorDocument 404 \/404\.html/.test(htaccess)) {
  fail('.htaccess is missing ErrorDocument 404 /404.html');
} else {
  passes('.htaccess: ErrorDocument 404 wired to /404.html');
}

// The passthrough must test -f only. Including -d would let a route directory
// such as /donate skip the explicit rules and depend on DirectorySlash.
const passthrough = htaccess.match(/RewriteCond %\{REQUEST_FILENAME\} (\S+)/);
if (passthrough?.[1] !== '-f') {
  fail(`.htaccess passthrough tests "${passthrough?.[1]}", expected -f`);
} else {
  passes('.htaccess: passthrough tests -f only, route directories are resolved explicitly');
}

// ---- 404 page ---------------------------------------------------------------------

if (!fs.existsSync(path.join(distDir, '404.html'))) {
  fail('404.html is missing — hosts have nothing to serve for unmatched paths');
} else {
  const body = fs.readFileSync(path.join(distDir, '404.html'), 'utf8');
  if (!body.includes('noindex')) fail('404.html is not marked noindex');
  else passes('404.html present and marked noindex');
}

// ---- netlify.toml ------------------------------------------------------------------

const toml = fs.readFileSync(path.join(distDir, 'netlify.toml'), 'utf8');
if (/\bforce\s*=\s*true/.test(toml)) {
  fail('netlify.toml sets force = true, which would override static file serving');
} else {
  passes('netlify.toml: no force = true, real files win over rewrites');
}

process.stdout.write(
  failures === 0 ? '\nAll hosting checks passed.\n' : `\n${failures} check(s) failed.\n`,
);
process.exitCode = failures === 0 ? 0 : 1;