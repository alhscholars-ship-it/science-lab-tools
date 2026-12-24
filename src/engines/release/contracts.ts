export type ReleaseChannel = "standard" | "advance";

export interface ReleaseArtifact {
  channel: ReleaseChannel;
  version: string;
  versionCode: number;
  url: string;
  sha256?: string;
  sizeBytes?: number;
  updatedAt?: string;
}

export interface ReleaseManifest {
  version: string;
  versionCode: number;
  artifacts: Partial<Record<ReleaseChannel, ReleaseArtifact>>;
}
