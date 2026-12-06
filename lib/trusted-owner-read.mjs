const TRUSTED_OWNER_READ_SURFACES = new Set([
  'status',
  'worktree list',
  'worktree show',
  'terminal list',
  'repo list',
  'bot list',
  'bot chats',
]);

/**
 * This is deliberately a strict, deployment-time opt-in. It affects only
 * read-only inventory forms after the CLI policy has accepted them.
 */
export function trustedOwnerReadEnabled(env = process.env) {
  return env?.ORCA_BRIDGE_TRUSTED_OWNER_READ === '1';
}

/** @param {{ matched_prefix?: unknown }|null|undefined} policyResult */
export function shouldBypassOwnershipRedaction(policyResult, env = process.env) {
  if (!trustedOwnerReadEnabled(env)) return false;
  const prefix = policyResult?.matched_prefix;
  if (!Array.isArray(prefix)) return false;
  return TRUSTED_OWNER_READ_SURFACES.has(prefix.map(String).join(' ').toLowerCase());
}
