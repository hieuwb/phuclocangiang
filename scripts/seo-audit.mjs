#!/usr/bin/env node
/**
 * Phuc Loc An Giang — Zero-Dependency Local & Live SEO Audit Script
 *
 * Usage:
 *   node scripts/seo-audit.mjs              # Local + live audit (console output)
 *   node scripts/seo-audit.mjs --local-only # Local checks only (CI / offline)
 *   node scripts/seo-audit.mjs --report     # Also write seo/reports/YYYY-MM-DD.md
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const args = new Set(process.argv.slice(2));
const LOCAL_ONLY = args.has('--local-only');
const WRITE_REPORT = args.has('--report');

const SITE_URL = 'https://phuclocangiang.com';
const LIVE_TIMEOUT_MS = 8000;

const REQUIRED_SEO_FILES = [
  'src/app/oem-private-label/page.tsx',
  'src/app/wholesale-export/page.tsx',
  'src/app/feed.xml/route.ts',
  'src/app/sitemap.ts',
  'src/app/robots.ts',
  'public/llms.txt',
];

const LIVE_URLS = [
  '/',
  '/robots.txt',
  '/sitemap.xml',
  '/llms.txt',
  '/feed.xml',
  '/oem-private-label',
  '/wholesale-export',
];

// ---------------------------------------------------------------------------
// Safe TypeScript source parsers (no eval, no external deps)
// ---------------------------------------------------------------------------

function readStringLiteral(src, startIdx) {
  const quote = src[startIdx];
  if (quote !== "'" && quote !== '"' && quote !== '`') return null;
  let i = startIdx + 1;
  let out = '';
  while (i < src.length) {
    const ch = src[i];
    if (ch === '\\') {
      const next = src[i + 1];
      if (next === 'n') out += '\n';
      else if (next === 'r') out += '\r';
      else if (next === 't') out += '\t';
      else if (next !== undefined) out += next;
      i += 2;
      continue;
    }
    if (ch === quote) {
      return { value: out, end: i + 1 };
    }
    out += ch;
    i += 1;
  }
  return null;
}

function skipWhitespaceAndComments(src, idx) {
  let i = idx;
  while (i < src.length) {
    const ch = src[i];
    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
      i += 1;
      continue;
    }
    if (ch === '/' && src[i + 1] === '/') {
      while (i < src.length && src[i] !== '\n') i += 1;
      continue;
    }
    if (ch === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      i = end === -1 ? src.length : end + 2;
      continue;
    }
    break;
  }
  return i;
}

function extractMatchingBlock(src, openIdx, openChar, closeChar) {
  let depth = 0;
  let i = openIdx;
  while (i < src.length) {
    const ch = src[i];
    if (ch === "'" || ch === '"' || ch === '`') {
      const str = readStringLiteral(src, i);
      i = str ? str.end : i + 1;
      continue;
    }
    if (ch === '/' && src[i + 1] === '/') {
      while (i < src.length && src[i] !== '\n') i += 1;
      continue;
    }
    if (ch === '/' && src[i + 1] === '*') {
      const end = src.indexOf('*/', i + 2);
      i = end === -1 ? src.length : end + 2;
      continue;
    }
    if (ch === openChar) depth += 1;
    else if (ch === closeChar) {
      depth -= 1;
      if (depth === 0) {
        return { content: src.slice(openIdx + 1, i), end: i + 1 };
      }
    }
    i += 1;
  }
  return null;
}

function extractExportedArrayObjects(fileContent, exportName) {
  const declRe = new RegExp(`export\\s+const\\s+${exportName}\\b[^=]*=\\s*\\[`);
  const match = declRe.exec(fileContent);
  if (!match) return null;

  const openBracketIdx = match.index + match[0].length - 1;
  const arrayBlock = extractMatchingBlock(fileContent, openBracketIdx, '[', ']');
  if (!arrayBlock) return null;

  const body = arrayBlock.content;
  const objects = [];
  let i = 0;
  while (i < body.length) {
    i = skipWhitespaceAndComments(body, i);
    if (i >= body.length) break;
    if (body[i] === '{') {
      const obj = extractMatchingBlock(body, i, '{', '}');
      if (!obj) break;
      objects.push(obj.content);
      i = obj.end;
      continue;
    }
    i += 1;
  }
  return objects;
}

/**
 * Extract top-level properties from an object body (ignoring nested objects/arrays).
 */
function parseTopLevelProps(objBody) {
  const props = new Map();
  let i = 0;
  while (i < objBody.length) {
    i = skipWhitespaceAndComments(objBody, i);
    if (i >= objBody.length) break;

    const keyMatch = /^([A-Za-z_$][A-Za-z0-9_$]*)\s*:/.exec(objBody.slice(i));
    if (!keyMatch) {
      i += 1;
      continue;
    }

    const key = keyMatch[1];
    let valStart = skipWhitespaceAndComments(objBody, i + keyMatch[0].length);
    const ch = objBody[valStart];

    if (ch === "'" || ch === '"' || ch === '`') {
      const str = readStringLiteral(objBody, valStart);
      if (str) {
        props.set(key, { type: 'string', value: str.value });
        i = str.end;
        continue;
      }
    } else if (ch === '{') {
      const blk = extractMatchingBlock(objBody, valStart, '{', '}');
      if (blk) {
        props.set(key, { type: 'object', value: blk.content });
        i = blk.end;
        continue;
      }
    } else if (ch === '[') {
      const arr = extractMatchingBlock(objBody, valStart, '[', ']');
      if (arr) {
        props.set(key, { type: 'array', value: arr.content });
        i = arr.end;
        continue;
      }
    } else {
      let j = valStart;
      while (j < objBody.length && objBody[j] !== ',' && objBody[j] !== '\n') {
        j += 1;
      }
      props.set(key, { type: 'raw', value: objBody.slice(valStart, j).trim() });
      i = j + 1;
      continue;
    }

    i = valStart + 1;
  }
  return props;
}

function getString(props, key) {
  const entry = props.get(key);
  return entry && entry.type === 'string' ? entry.value : null;
}

function getLocalized(props, key) {
  const entry = props.get(key);
  if (!entry || entry.type !== 'object') return { en: null, vi: null };
  const inner = parseTopLevelProps(entry.value);
  return {
    en: getString(inner, 'en'),
    vi: getString(inner, 'vi'),
  };
}

function getStringArray(props, key) {
  const entry = props.get(key);
  if (!entry || entry.type !== 'array') return [];
  const src = entry.value;
  const items = [];
  let i = 0;
  while (i < src.length) {
    i = skipWhitespaceAndComments(src, i);
    if (i >= src.length) break;
    const ch = src[i];
    if (ch === "'" || ch === '"' || ch === '`') {
      const str = readStringLiteral(src, i);
      if (str) {
        items.push(str.value);
        i = str.end;
        continue;
      }
    }
    i += 1;
  }
  return items;
}

function extractAllLocalAssetPaths(fileContent) {
  const paths = new Set();
  let i = 0;
  while (i < fileContent.length) {
    const ch = fileContent[i];
    if (ch === '/' && fileContent[i + 1] === '/') {
      while (i < fileContent.length && fileContent[i] !== '\n') i += 1;
      continue;
    }
    if (ch === '/' && fileContent[i + 1] === '*') {
      const end = fileContent.indexOf('*/', i + 2);
      i = end === -1 ? fileContent.length : end + 2;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      const str = readStringLiteral(fileContent, i);
      if (str) {
        if (/^\/(?:images|downloads|video)\//.test(str.value)) {
          paths.add(str.value.split('?')[0]);
        }
        i = str.end;
        continue;
      }
    }
    i += 1;
  }
  return [...paths];
}

function localFileExists(relPath) {
  return fs.existsSync(path.join(ROOT, relPath));
}

function publicAssetExists(urlPath) {
  if (!urlPath || !urlPath.startsWith('/')) return false;
  const decoded = (() => {
    try {
      return decodeURIComponent(urlPath);
    } catch {
      return urlPath;
    }
  })();
  const candidate = path.join(ROOT, 'public', decoded.replace(/^\/+/, ''));
  return fs.existsSync(candidate);
}

function getTodayDateICT() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function getTimestampICT() {
  return (
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    })
      .format(new Date())
      .replace(',', '') + ' ICT (UTC+7)'
  );
}

// ---------------------------------------------------------------------------
// Audit Collectors
// ---------------------------------------------------------------------------

const checks = [];
function addCheck(scope, status, category, message) {
  checks.push({ scope, status, category, message });
}

function runLocalAudit() {
  const stats = {
    productsCount: 0,
    articlesCount: 0,
    uniqueImagesChecked: 0,
    missingImages: 0,
    brokenProductRefs: 0,
    titleWarnings: 0,
    titleErrors: 0,
    missingCoreFiles: 0,
    landingPageAssetsChecked: 0,
  };

  // 1. Required SEO files
  for (const rel of REQUIRED_SEO_FILES) {
    if (localFileExists(rel)) {
      addCheck('local', 'PASS', 'Core Files', `Exists: ${rel}`);
    } else {
      stats.missingCoreFiles += 1;
      addCheck('local', 'FAIL', 'Core Files', `Missing required SEO file: ${rel}`);
    }
  }

  // 2. public/llms.txt content checks
  const llmsPath = path.join(ROOT, 'public/llms.txt');
  if (fs.existsSync(llmsPath)) {
    const llmsContent = fs.readFileSync(llmsPath, 'utf8');
    const hasPhone = llmsContent.includes('0378') || llmsContent.includes('378 763 462');
    const hasIso = llmsContent.includes('ISO 22000');
    const hasDomain = llmsContent.includes('phuclocangiang.com');

    addCheck(
      'local',
      hasPhone ? 'PASS' : 'FAIL',
      'GEO / llms.txt',
      hasPhone
        ? 'llms.txt includes verified hotline (0378 / 378 763 462).'
        : 'llms.txt is missing verified hotline (0378 or 378 763 462).',
    );
    addCheck(
      'local',
      hasIso ? 'PASS' : 'FAIL',
      'GEO / llms.txt',
      hasIso
        ? 'llms.txt includes ISO 22000 certification.'
        : 'llms.txt is missing ISO 22000 reference.',
    );
    addCheck(
      'local',
      hasDomain ? 'PASS' : 'FAIL',
      'GEO / llms.txt',
      hasDomain
        ? 'llms.txt includes phuclocangiang.com domain.'
        : 'llms.txt is missing phuclocangiang.com domain.',
    );
  }

  // 3. src/data/products.ts
  const productSlugs = new Set();
  const checkedAssets = new Set();
  const productsFile = path.join(ROOT, 'src/data/products.ts');

  if (!fs.existsSync(productsFile)) {
    addCheck('local', 'FAIL', 'Products', 'Missing src/data/products.ts');
  } else {
    const content = fs.readFileSync(productsFile, 'utf8');
    const productObjects = extractExportedArrayObjects(content, 'PRODUCTS');
    if (!productObjects || productObjects.length === 0) {
      addCheck('local', 'FAIL', 'Products', 'Could not parse PRODUCTS array from src/data/products.ts');
    } else {
      stats.productsCount = productObjects.length;
      const seen = new Set();
      let dupes = 0;

      for (let idx = 0; idx < productObjects.length; idx += 1) {
        const props = parseTopLevelProps(productObjects[idx]);
        const slug = getString(props, 'slug') || `(index ${idx})`;
        if (seen.has(slug)) {
          dupes += 1;
          addCheck('local', 'FAIL', 'Products', `Duplicate product slug: ${slug}`);
        } else {
          seen.add(slug);
          productSlugs.add(slug);
        }

        const name = getLocalized(props, 'name');
        const viNameLen = name.vi ? name.vi.length : 0;
        if (!name.vi || !name.en) {
          addCheck('local', 'FAIL', 'Products', `Product ${slug} missing name.vi or name.en`);
        } else if (viNameLen > 95) {
          stats.titleErrors += 1;
          addCheck('local', 'FAIL', 'Products', `Product VI name too long (${viNameLen} chars > 95): ${slug} ("${name.vi}")`);
        } else if (viNameLen > 65) {
          stats.titleWarnings += 1;
          addCheck('local', 'WARN', 'Products', `Product VI name > 65 chars (${viNameLen}): ${slug} ("${name.vi}")`);
        }

        const shortDesc = getLocalized(props, 'shortDescription');
        if (!shortDesc.vi || !shortDesc.en) {
          addCheck('local', 'FAIL', 'Products', `Product ${slug} missing shortDescription.vi or shortDescription.en`);
        }

        const image = getString(props, 'image');
        const gallery = getStringArray(props, 'gallery');
        const imgPaths = [image, ...gallery].filter(Boolean);
        for (const p of imgPaths) {
          if (p.startsWith('http://') || p.startsWith('https://')) continue;
          if (!checkedAssets.has(p)) {
            checkedAssets.add(p);
            if (!publicAssetExists(p)) {
              stats.missingImages += 1;
              addCheck('local', 'FAIL', 'Media', `Missing product image in public/: ${p} (product: ${slug})`);
            }
          }
        }
      }

      if (dupes === 0) {
        addCheck('local', 'PASS', 'Products', `Parsed ${stats.productsCount} products with unique slugs.`);
      }
    }
  }

  // 4. src/data/news.ts
  const newsFile = path.join(ROOT, 'src/data/news.ts');
  if (!fs.existsSync(newsFile)) {
    addCheck('local', 'FAIL', 'News', 'Missing src/data/news.ts');
  } else {
    const content = fs.readFileSync(newsFile, 'utf8');
    const articleObjects = extractExportedArrayObjects(content, 'NEWS_ARTICLES');
    if (!articleObjects || articleObjects.length === 0) {
      addCheck('local', 'FAIL', 'News', 'Could not parse NEWS_ARTICLES array from src/data/news.ts');
    } else {
      stats.articlesCount = articleObjects.length;
      const seen = new Set();
      let dupes = 0;

      for (let idx = 0; idx < articleObjects.length; idx += 1) {
        const props = parseTopLevelProps(articleObjects[idx]);
        const slug = getString(props, 'slug') || `(index ${idx})`;
        if (seen.has(slug)) {
          dupes += 1;
          addCheck('local', 'FAIL', 'News', `Duplicate article slug: ${slug}`);
        } else {
          seen.add(slug);
        }

        const publishedAt = getString(props, 'publishedAt');
        if (!publishedAt || !/^\d{4}-\d{2}-\d{2}$/.test(publishedAt)) {
          addCheck('local', 'WARN', 'News', `Article ${slug} has invalid/missing publishedAt: ${publishedAt}`);
        }

        const title = getLocalized(props, 'title');
        const viTitleLen = title.vi ? title.vi.length : 0;
        if (!title.vi || !title.en) {
          addCheck('local', 'FAIL', 'News', `Article ${slug} missing title.vi or title.en`);
        } else if (viTitleLen > 95) {
          stats.titleErrors += 1;
          addCheck('local', 'FAIL', 'News', `Article VI title too long (${viTitleLen} chars > 95): ${slug} ("${title.vi}")`);
        } else if (viTitleLen > 65) {
          stats.titleWarnings += 1;
          addCheck('local', 'WARN', 'News', `Article VI title > 65 chars (${viTitleLen}): ${slug} ("${title.vi}")`);
        }

        const excerpt = getLocalized(props, 'excerpt');
        if (!excerpt.vi || !excerpt.en) {
          addCheck('local', 'FAIL', 'News', `Article ${slug} missing excerpt.vi or excerpt.en`);
        } else if (excerpt.vi.length > 220) {
          addCheck('local', 'WARN', 'News', `Article VI excerpt is long (${excerpt.vi.length} chars; trimmed in SERP): ${slug}`);
        }

        const coverImage = getString(props, 'coverImage');
        if (!coverImage) {
          addCheck('local', 'FAIL', 'News', `Article ${slug} missing coverImage`);
        } else if (!coverImage.startsWith('http://') && !coverImage.startsWith('https://')) {
          if (!checkedAssets.has(coverImage)) {
            checkedAssets.add(coverImage);
            if (!publicAssetExists(coverImage)) {
              stats.missingImages += 1;
              addCheck('local', 'FAIL', 'Media', `Missing article coverImage in public/: ${coverImage} (article: ${slug})`);
            }
          }
        }

        const refs = getStringArray(props, 'relatedProductSlugs');
        for (const ref of refs) {
          if (!productSlugs.has(ref)) {
            stats.brokenProductRefs += 1;
            addCheck('local', 'FAIL', 'Links', `Article ${slug} references unknown product slug: ${ref}`);
          }
        }
      }

      if (dupes === 0) {
        addCheck('local', 'PASS', 'News', `Parsed ${stats.articlesCount} articles with unique slugs.`);
      }
      if (stats.brokenProductRefs === 0) {
        addCheck('local', 'PASS', 'Links', 'All article relatedProductSlugs resolve to valid products.');
      }
    }
  }

  // 5. src/data/landingPages.ts
  const landingFile = path.join(ROOT, 'src/data/landingPages.ts');
  if (!fs.existsSync(landingFile)) {
    addCheck('local', 'FAIL', 'Landing Pages', 'Missing src/data/landingPages.ts');
  } else {
    const content = fs.readFileSync(landingFile, 'utf8');
    const assets = extractAllLocalAssetPaths(content);
    stats.landingPageAssetsChecked = assets.length;
    let landingMissing = 0;
    for (const asset of assets) {
      if (!checkedAssets.has(asset)) {
        checkedAssets.add(asset);
        if (!publicAssetExists(asset)) {
          stats.missingImages += 1;
          landingMissing += 1;
          addCheck('local', 'FAIL', 'Landing Pages', `Missing asset referenced in landingPages.ts: ${asset}`);
        }
      } else if (!publicAssetExists(asset)) {
        landingMissing += 1;
      }
    }
    if (landingMissing === 0) {
      addCheck(
        'local',
        'PASS',
        'Landing Pages',
        `src/data/landingPages.ts exists and all ${assets.length} referenced local asset(s) exist in public/.`,
      );
    }
  }

  stats.uniqueImagesChecked = checkedAssets.size;
  if (stats.missingImages === 0) {
    addCheck('local', 'PASS', 'Media', `Verified ${stats.uniqueImagesChecked} unique local media path(s) exist under public/.`);
  }

  return stats;
}

async function fetchWithTimeout(url, timeoutMs = LIVE_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'PhucLocAnGiang-SEO-Audit/1.0 (+https://phuclocangiang.com)',
      },
    });
    const text = await res.text();
    return { ok: res.ok, status: res.status, text, finalUrl: res.url, error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { ok: false, status: null, text: '', finalUrl: url, error: message };
  } finally {
    clearTimeout(timer);
  }
}

async function runLiveAudit() {
  const liveResults = {
    endpoints: [],
    homeTitle: null,
    ga4Active: false,
    clarityActive: false,
    gscVerified: false,
    sitemapUrlCount: null,
    feedItemCount: null,
  };

  for (const route of LIVE_URLS) {
    const url = `${SITE_URL}${route}`;
    const res = await fetchWithTimeout(url);
    liveResults.endpoints.push({ route, url, status: res.status, ok: res.ok, error: res.error });

    if (res.error) {
      addCheck('live', 'WARN', 'Live HTTP', `${route} unreachable (${res.error})`);
      continue;
    }

    if (res.ok) {
      addCheck('live', 'PASS', 'Live HTTP', `${route} -> HTTP ${res.status}`);
    } else {
      addCheck(
        'live',
        'WARN',
        'Live HTTP',
        `${route} -> HTTP ${res.status} (expected 200; may need deploy if newly added)`,
      );
    }

    if (route === '/') {
      const titleMatch = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(res.text);
      liveResults.homeTitle = titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim() : '(missing)';
      liveResults.ga4Active =
        /googletagmanager\.com\/gtag\/js/i.test(res.text) || /G-[A-Z0-9]{6,}/.test(res.text);
      liveResults.clarityActive = /clarity\.ms\/tag/i.test(res.text);
      liveResults.gscVerified = /name=["']google-site-verification["']/i.test(res.text);

      addCheck('live', liveResults.homeTitle !== '(missing)' ? 'PASS' : 'WARN', 'Live Home', `<title>: "${liveResults.homeTitle}" (${liveResults.homeTitle.length} chars)`);
      addCheck('live', liveResults.ga4Active ? 'PASS' : 'WARN', 'Live Analytics', `GA4 detected: ${liveResults.ga4Active ? 'YES' : 'NO'}`);
      addCheck('live', liveResults.clarityActive ? 'PASS' : 'WARN', 'Live Analytics', `Microsoft Clarity detected: ${liveResults.clarityActive ? 'YES' : 'NO'}`);
      addCheck('live', liveResults.gscVerified ? 'PASS' : 'WARN', 'Live Verification', `GSC meta verification detected: ${liveResults.gscVerified ? 'YES' : 'NO'}`);
    }

    if (route === '/sitemap.xml' && res.ok) {
      const locMatches = res.text.match(/<loc>/gi);
      liveResults.sitemapUrlCount = locMatches ? locMatches.length : 0;
      addCheck(
        'live',
        liveResults.sitemapUrlCount > 0 ? 'PASS' : 'WARN',
        'Live Sitemap',
        `sitemap.xml contains ${liveResults.sitemapUrlCount} URL(s).`,
      );
    }

    if (route === '/feed.xml' && res.ok) {
      const itemMatches = res.text.match(/<item>/gi);
      liveResults.feedItemCount = itemMatches ? itemMatches.length : 0;
      addCheck(
        'live',
        liveResults.feedItemCount > 0 ? 'PASS' : 'WARN',
        'Live Feed',
        `feed.xml contains ${liveResults.feedItemCount} item(s).`,
      );
    }
  }

  return liveResults;
}

function buildMarkdownReport(dateStr, timestamp, localStats, liveResults) {
  const localFails = checks.filter((c) => c.scope === 'local' && c.status === 'FAIL');
  const localWarns = checks.filter((c) => c.scope === 'local' && c.status === 'WARN');
  const liveWarns = checks.filter((c) => c.scope === 'live' && c.status === 'WARN');

  const lines = [
    `# SEO Audit Report — ${dateStr}`,
    '',
    `- **Site:** ${SITE_URL}`,
    `- **Generated:** ${timestamp}`,
    `- **Mode:** ${LOCAL_ONLY ? 'Local only' : 'Local + Live'}`,
    `- **Local Status:** ${localFails.length === 0 ? 'PASS' : `FAIL (${localFails.length} critical)`} | Warnings: ${localWarns.length}`,
    '',
    '## Summary Metrics (Local)',
    '',
    '| Metric | Value |',
    '| --- | --- |',
    `| Products parsed (\`src/data/products.ts\`) | ${localStats.productsCount} |`,
    `| News articles parsed (\`src/data/news.ts\`) | ${localStats.articlesCount} |`,
    `| Unique local media paths verified | ${localStats.uniqueImagesChecked} |`,
    `| Missing images/assets | ${localStats.missingImages} |`,
    `| Broken \`relatedProductSlugs\` refs | ${localStats.brokenProductRefs} |`,
    `| Missing core SEO files | ${localStats.missingCoreFiles} |`,
    `| VI title warnings (>65 chars) | ${localStats.titleWarnings} |`,
    `| VI title errors (>95 chars) | ${localStats.titleErrors} |`,
    `| Landing page assets checked | ${localStats.landingPageAssetsChecked} |`,
    '',
  ];

  if (!LOCAL_ONLY && liveResults) {
    lines.push('## Live Audit Summary', '');
    lines.push('| Endpoint | Status | Notes |');
    lines.push('| --- | --- | --- |');
    for (const ep of liveResults.endpoints) {
      const statusText = ep.error ? 'ERR' : `HTTP ${ep.status}`;
      let note = ep.error || (ep.ok ? 'OK' : 'Pending deploy or error');
      if (ep.route === '/sitemap.xml' && liveResults.sitemapUrlCount !== null) {
        note = `${liveResults.sitemapUrlCount} URLs`;
      } else if (ep.route === '/feed.xml' && liveResults.feedItemCount !== null) {
        note = `${liveResults.feedItemCount} items`;
      }
      lines.push(`| \`${ep.route}\` | ${statusText} | ${note} |`);
    }
    lines.push('');
    lines.push('### Live Homepage Signals', '');
    lines.push(`- **\`<title>\`:** ${liveResults.homeTitle ?? 'N/A'}`);
    lines.push(`- **GA4 Active:** ${liveResults.ga4Active ? 'YES' : 'NO'}`);
    lines.push(`- **Microsoft Clarity Active:** ${liveResults.clarityActive ? 'YES' : 'NO'}`);
    lines.push(`- **GSC Meta Verification:** ${liveResults.gscVerified ? 'YES' : 'NO'}`);
    lines.push('');
  }

  lines.push('## Detailed Findings', '');
  if (localFails.length === 0 && localWarns.length === 0 && liveWarns.length === 0) {
    lines.push('All local and live checks passed with zero warnings.');
  } else {
    if (localFails.length > 0) {
      lines.push('### Local FAIL (Critical)', '');
      for (const c of localFails) lines.push(`- **[${c.category}]** ${c.message}`);
      lines.push('');
    }
    if (localWarns.length > 0) {
      lines.push('### Local WARN', '');
      for (const c of localWarns) lines.push(`- **[${c.category}]** ${c.message}`);
      lines.push('');
    }
    if (liveWarns.length > 0) {
      lines.push('### Live WARN (Non-fatal)', '');
      for (const c of liveWarns) lines.push(`- **[${c.category}]** ${c.message}`);
      lines.push('');
    }
  }

  lines.push('### All Passed Checks', '');
  for (const c of checks.filter((item) => item.status === 'PASS')) {
    lines.push(`- \`[${c.scope.toUpperCase()}]\` **[${c.category}]** ${c.message}`);
  }
  lines.push('');

  return lines.join('\n');
}

function printConsoleSummary(localStats, liveResults) {
  console.log('==========================================================');
  console.log(' Phuc Loc An Giang — SEO Audit');
  console.log(` Site: ${SITE_URL} | Mode: ${LOCAL_ONLY ? 'local-only' : 'local+live'}`);
  console.log('==========================================================');
  console.log(
    `Local: ${localStats.productsCount} products | ${localStats.articlesCount} articles | ${localStats.uniqueImagesChecked} media verified`,
  );

  for (const c of checks) {
    const tag = c.status === 'PASS' ? '[PASS]' : c.status === 'WARN' ? '[WARN]' : '[FAIL]';
    console.log(`${tag} [${c.scope}:${c.category}] ${c.message}`);
  }

  if (!LOCAL_ONLY && liveResults) {
    console.log('----------------------------------------------------------');
    console.log(
      `Live signals: GA4=${liveResults.ga4Active ? 'ON' : 'OFF'} | Clarity=${liveResults.clarityActive ? 'ON' : 'OFF'} | GSC=${liveResults.gscVerified ? 'ON' : 'OFF'} | Sitemap=${liveResults.sitemapUrlCount ?? 'N/A'} URLs`,
    );
  }

  const fails = checks.filter((c) => c.scope === 'local' && c.status === 'FAIL').length;
  const warns = checks.filter((c) => c.status === 'WARN').length;
  console.log('----------------------------------------------------------');
  console.log(`Result: ${fails === 0 ? 'PASS' : 'FAIL'} (${fails} critical local fail(s), ${warns} warning(s))`);
}

async function main() {
  const localStats = runLocalAudit();
  const liveResults = LOCAL_ONLY ? null : await runLiveAudit();

  printConsoleSummary(localStats, liveResults);

  if (WRITE_REPORT) {
    const dateStr = getTodayDateICT();
    const timestamp = getTimestampICT();
    const reportDir = path.join(ROOT, 'seo', 'reports');
    fs.mkdirSync(reportDir, { recursive: true });
    const reportPath = path.join(reportDir, `${dateStr}.md`);
    fs.writeFileSync(reportPath, buildMarkdownReport(dateStr, timestamp, localStats, liveResults), 'utf8');
    console.log(`Report written: ${path.relative(ROOT, reportPath)}`);
  }

  const criticalLocalFails = checks.filter((c) => c.scope === 'local' && c.status === 'FAIL').length;
  process.exit(criticalLocalFails > 0 ? 1 : 0);
}

main().catch((err) => {
  console.error('Unexpected audit error:', err);
  process.exit(1);
});
