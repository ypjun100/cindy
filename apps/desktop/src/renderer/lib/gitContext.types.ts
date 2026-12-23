export interface GitHeadInfo {
  kind: 'branch' | 'detached';
  branch: string | null;
  shortSha: string | null;
}

export interface GitGithubRemote {
  owner: string;
  repo: string;
}

export interface GitContextSnapshot {
  workdir: string;
  head: GitHeadInfo | null;
  github: GitGithubRemote | null;
}

export type GitContextDirSource = 'telemetry' | 'worktree' | 'workingDir' | 'remote' | null;

export interface SessionGitDirResult {
  workdir: string | null;
  head: GitHeadInfo | null;
  source: GitContextDirSource;
}

export type {
  SessionPrRef,
  PrStatusKind,
  PrStatusResult,
  PrStatusFailureReason,
} from '@cindy/maker-shared';
