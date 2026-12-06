/**
 * Orca CLI result compatibility helpers.
 *
 * Orca 1.4.280 places a newly launched agent handle at
 * `result.launch.outcome.handle`; earlier releases used one of the legacy
 * handle fields below.
 */

function pick(obj, ...keys) {
  if (!obj || typeof obj !== 'object') return '';
  for (const key of keys) {
    const value = obj[key];
    if (typeof value === 'string' && value) return value;
  }
  return '';
}

/** @param {unknown} result */
export function extractTerminalHandle(result) {
  if (!result || typeof result !== 'object') return '';
  const outcome = result.launch?.outcome;
  const outcomeHandle = String(outcome?.kind || '').toLowerCase() === 'structured'
    ? ''
    : pick(outcome, 'handle');
  return (
    pick(result, 'agentTerminalHandle') ||
    pick(result.startupTerminal, 'handle') ||
    outcomeHandle ||
    pick(result.terminal, 'handle') ||
    pick(result, 'handle')
  );
}

/**
 * Build the worktree-create argv used by the inject-based worker flow.
 * That flow needs a terminal handle, so it must never inherit a chat surface.
 */
export function buildAgentWorktreeCreateArgv({
  name,
  agent,
  repo,
  worktree,
  setup,
  baseBranch,
}) {
  const argv = [
    'worktree', 'create',
    '--name', name,
    '--agent', agent,
    '--surface', 'terminal',
    '--repo', repo,
    '--json',
  ];
  if (worktree === 'new-top-level') argv.push('--no-parent');
  if (setup) argv.push('--setup', setup);
  if (baseBranch) argv.push('--base-branch', baseBranch);
  return argv;
}

/** @param {unknown} result */
export function extractWorktreeRef(result) {
  if (!result || typeof result !== 'object') return { path: null, id: null };
  return {
    path: pick(result, 'path') || pick(result.worktree, 'path') || null,
    id: pick(result, 'id', 'worktreeId') || pick(result.worktree, 'id', 'worktreeId') || null,
  };
}
