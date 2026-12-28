export interface ReleaseArtifact {
  name: string;
  url: string;
  sha256: string;
  size_bytes: number;
  kind: 'installer' | 'portable';
}

export interface ReleasePlatform {
  os: 'windows' | 'linux';
  label: string;
  architecture: string;
  artifacts: ReleaseArtifact[];
}

export interface Release {
  product: string;
  slug: string;
  version: string;
  channel: string;
  released_at: string;
  notes_url: string;
  manifest_url: string;
  summary: string;
  platforms: ReleasePlatform[];
  included: string[];
  verification: string[];
}

const R2 = 'https://pub-868d037f18ed41759ec7fe98233c5893.r2.dev/mizpah/v2.0.6';

export const mizpahRelease: Release = {
  product: 'Mizpah',
  slug: 'mizpah',
  version: '2.0.6',
  channel: 'stable',
  released_at: '2026-08-14T09:20:57Z',
  notes_url: `${R2}/release-notes.md`,
  manifest_url: `${R2}/release-manifest.json`,
  summary:
    'A lightweight cross-platform network auditor for local port visibility — packaged for Windows and Linux with signed checksums.',
  platforms: [
    {
      os: 'windows',
      label: 'Windows',
      architecture: 'amd64',
      artifacts: [
        {
          name: 'mizpah-windows-amd64-2.0.6.msi',
          url: `${R2}/mizpah-windows-amd64-2.0.6.msi`,
          sha256: 'cbe25085588bb6d105b66ddd8608d6b13554a962c7d37d8487304f6ea30ee1d3',
          size_bytes: 6742016,
          kind: 'installer',
        },
        {
          name: 'mizpah-windows-amd64.tar.gz',
          url: `${R2}/mizpah-windows-amd64.tar.gz`,
          sha256: '3631509434b5f485044b052579c4feb4be7cf5cad982e8c0aab31bedced09b4f',
          size_bytes: 7660593,
          kind: 'portable',
        },
      ],
    },
    {
      os: 'linux',
      label: 'Linux',
      architecture: 'amd64',
      artifacts: [
        {
          name: 'mizpah_2.0.6_amd64.deb',
          url: `${R2}/mizpah_2.0.6_amd64.deb`,
          sha256: 'dbdfbeed3627b428c5a3c42e02b228d579688be475004b9bc8c88f9d3a99ec90',
          size_bytes: 2035648,
          kind: 'installer',
        },
        {
          name: 'mizpah-linux-amd64.tar.gz',
          url: `${R2}/mizpah-linux-amd64.tar.gz`,
          sha256: 'deb073529c650eb63ed1cc0164cb9ee43800d9f8177f6583d680fa46fa55683b',
          size_bytes: 2382432,
          kind: 'portable',
        },
      ],
    },
  ],
  included: [
    'Windows amd64 desktop executable and MSI with the background service.',
    'Linux amd64 Debian package and portable archive.',
    'SHA256 manifests for every downloadable package.',
    'Explicit release asset upload with unmatched-file failure detection.',
    'WiX MSI payload inspection and Linux archive checksum verification in CI.',
    'Versioned release manifest and release-note publication for the download channel.',
  ],
  verification: [
    'Go test suite passes on the release source tree.',
    'Windows MSI and portable archive checksums match.',
    'MSI payload contains Mizpah.exe and mizpah-service.exe.',
    'Debian package contents, maintainer scripts, and Linux snapshot startup pass.',
    'GitHub release contains packages, checksums, manifest, and release notes.',
  ],
};

export const releases: Release[] = [mizpahRelease];
