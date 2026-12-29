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

const downloadBase = 'https://github.com/ITEKONGIT/cocofelon/releases/download/mizpah-v2.0.7';

export const mizpahRelease: Release = {
  product: 'Mizpah',
  slug: 'mizpah',
  version: '2.0.7',
  channel: 'stable',
  released_at: '2026-12-29T06:09:40Z',
  notes_url: `${downloadBase}/release-notes.md`,
  manifest_url: `${downloadBase}/release-manifest.json`,
  summary:
    'A lightweight cross-platform network auditor for local port visibility, with Windows and Linux packages and SHA-256 checksums.',
  platforms: [
    {
      os: 'windows',
      label: 'Windows',
      architecture: 'amd64',
      artifacts: [
        {
          name: 'mizpah-windows-amd64-2.0.7.msi',
          url: `${downloadBase}/mizpah-windows-amd64-2.0.7.msi`,
          sha256: 'fb032c6fd5a089b7bf86d2a43bb710e585cd2737ac97037e8b28bd9f0142080c',
          size_bytes: 6742016,
          kind: 'installer',
        },
        {
          name: 'mizpah-windows-amd64.tar.gz',
          url: `${downloadBase}/mizpah-windows-amd64.tar.gz`,
          sha256: 'fc1fd76af8cccb9cb04cbfef10c6dbcc089ef721785b28937d88bfb7c7bdbee2',
          size_bytes: 7660755,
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
          name: 'mizpah_2.0.7_amd64.deb',
          url: `${downloadBase}/mizpah_2.0.7_amd64.deb`,
          sha256: '0f958cb1e003f290004a015fe2e6831481db6564c2b1a71b8e540b476db9f67a',
          size_bytes: 2033988,
          kind: 'installer',
        },
        {
          name: 'mizpah-linux-amd64.tar.gz',
          url: `${downloadBase}/mizpah-linux-amd64.tar.gz`,
          sha256: '60901eee5979d8a21338ce09aedf0bef8426c4b0321aef784b11228ba4e1c7dc',
          size_bytes: 2382228,
          kind: 'portable',
        },
      ],
    },
  ],
  included: [
    'Windows amd64 desktop executable and MSI with the background service.',
    'Linux amd64 Debian package and portable archive.',
    'SHA256 manifests for every downloadable package.',
    'The Windows MSI includes the browser launcher and stores its runtime state in the user profile.',
    'The Windows portable launcher supports folders with spaces.',
  ],
  verification: [
    'Go test suite passes on the release source tree.',
    'Windows MSI and portable archive checksums match.',
    'The Windows MSI payload includes the desktop app, background service, and browser launcher.',
    'Windows first launch and Ubuntu install, service startup, removal, and purge passed on clean runners.',
    'GitHub release contains packages, checksums, manifest, and release notes.',
  ],
};

export const releases: Release[] = [mizpahRelease];
