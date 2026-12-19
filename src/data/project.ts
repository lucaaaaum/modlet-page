export const repository = 'https://github.com/lucaaaaum/modlet';

const apiUrl = 'https://api.github.com/repos/lucaaaaum/modlet/releases/latest';

// Used only for local builds without network access. In CI a failed lookup
// fails the build instead, so a stale version is never deployed.
const offlineVersion = 'v0.1.0';

// Build-time environment (CI, GITHUB_TOKEN), read without requiring Node typings.
const env =
  (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};

interface Release {
  tag_name: string;
  assets: { name: string; browser_download_url: string }[];
}

async function fetchLatestRelease(): Promise<Release | null> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  if (env.GITHUB_TOKEN) headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;

  try {
    const response = await fetch(apiUrl, { headers, signal: AbortSignal.timeout(10_000) });
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
    return (await response.json()) as Release;
  } catch (error) {
    if (env.CI) throw new Error(`Could not fetch the latest modlet release: ${error}`);
    console.warn(`[project] Latest release unavailable (${error}); using ${offlineVersion}.`);
    return null;
  }
}

const release = await fetchLatestRelease();

export const latestVersion = release?.tag_name ?? offlineVersion;

const binaryName = `modlet-${latestVersion}-x86_64-linux`;

export const links = {
  repository,
  docs: `${repository}#readme`,
  releases: `${repository}/releases`,
  binary:
    release?.assets.find((asset) => asset.name.endsWith('-x86_64-linux'))?.browser_download_url ??
    `${repository}/releases/download/${latestVersion}/${binaryName}`,
};
