import { readFile } from 'node:fs/promises';

const siteUrl = process.env.SITE_URL ?? 'https://priyanshuworks.tech';
const indexNowKey = process.env.INDEXNOW_KEY;
const indexNowEndpoint =
  process.env.INDEXNOW_ENDPOINT ?? 'https://api.indexnow.org/indexnow';
const args = process.argv.slice(2);
let dryRun = false;
let urlsFile;
for (let index = 0; index < args.length; index += 1) {
  if (args[index] === '--dry-run' && !dryRun) {
    dryRun = true;
  } else if (args[index] === '--urls-file' && !urlsFile) {
    urlsFile = args[index + 1];
    if (!urlsFile || urlsFile.startsWith('--')) {
      throw new Error('--urls-file requires a newline-delimited file path.');
    }
    index += 1;
  } else {
    throw new Error(
      'Usage: node scripts/submit-indexnow.mjs [--dry-run] [--urls-file <path>]',
    );
  }
}

const site = new URL(siteUrl);
if (site.protocol !== 'https:') {
  throw new Error('SITE_URL must use HTTPS.');
}

if (!indexNowKey) {
  throw new Error(
    'INDEXNOW_KEY is required to validate the key and submit URLs.',
  );
}

if (!/^[A-Za-z0-9-]{8,128}$/.test(indexNowKey)) {
  throw new Error(
    'INDEXNOW_KEY must be 8-128 characters and contain only letters, numbers, or hyphens.',
  );
}

const origin = site.origin;
const sitemapUrl = new URL('/sitemap.xml', origin).toString();
const keyLocation =
  process.env.INDEXNOW_KEY_LOCATION ??
  new URL(`/${indexNowKey}.txt`, origin).toString();
const keyUrl = new URL(keyLocation);
if (keyUrl.protocol !== 'https:' || keyUrl.host !== site.host) {
  throw new Error('INDEXNOW_KEY_LOCATION must use HTTPS on the SITE_URL host.');
}

const keyResponse = await fetch(keyLocation);
if (!keyResponse.ok || (await keyResponse.text()).trim() !== indexNowKey) {
  throw new Error(
    `The IndexNow key file is not publicly verifiable at ${keyLocation}.`,
  );
}

let candidates;
if (urlsFile) {
  const urlsText = await readFile(urlsFile, 'utf8');
  candidates = urlsText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));
} else {
  const sitemapResponse = await fetch(sitemapUrl);
  if (!sitemapResponse.ok) {
    throw new Error(
      `Could not fetch sitemap at ${sitemapUrl}: ${sitemapResponse.status}`,
    );
  }

  const sitemapXml = await sitemapResponse.text();
  candidates = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/gs)].map((match) =>
    match[1].replaceAll('&amp;', '&').trim(),
  );
}

if (candidates.length === 0) {
  throw new Error('No URLs were provided.');
}

const urlList = [];
const seen = new Set();
for (const candidate of candidates) {
  let url;
  try {
    url = new URL(candidate);
  } catch {
    throw new Error(`Invalid absolute URL in submission list: ${candidate}`);
  }

  if (url.protocol !== 'https:' || url.host !== site.host) {
    throw new Error(`URL must use https://${site.host}: ${candidate}`);
  }
  if (url.username || url.password || url.search || url.hash) {
    throw new Error(
      `URL must be a canonical URL without credentials, query, or fragment: ${candidate}`,
    );
  }

  const canonicalUrl = url.toString();
  if (!seen.has(canonicalUrl)) {
    seen.add(canonicalUrl);
    urlList.push(canonicalUrl);
  }
}

if (urlList.length > 10_000) {
  throw new Error(
    `IndexNow allows at most 10,000 URLs per request; received ${urlList.length}.`,
  );
}

if (dryRun) {
  process.stdout.write(
    `Dry run: validated ${urlList.length} unique canonical URLs. No submission made.\n`,
  );
  process.stdout.write(`${urlList.join('\n')}\n`);
  process.exit(0);
}

const response = await fetch(indexNowEndpoint, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
  },
  body: JSON.stringify({
    host: site.host,
    key: indexNowKey,
    keyLocation,
    urlList,
  }),
});

const responseBody = await response.text();
process.stdout.write(`IndexNow HTTP ${response.status}.\n`);
if (response.status === 200) {
  process.stdout.write(
    `IndexNow accepted ${urlList.length} URLs for processing. This does not confirm indexing.\n`,
  );
} else if (response.status === 202) {
  process.stdout.write(
    `IndexNow accepted ${urlList.length} URLs; key validation may still be pending. This does not confirm indexing.\n`,
  );
} else {
  throw new Error(
    `IndexNow submission failed with HTTP ${response.status}: ${responseBody}`,
  );
}
