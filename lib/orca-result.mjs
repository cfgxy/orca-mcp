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
  return (
    pick(result, 'agentTerminalHandle') ||
    pick(result.startupTerminal, 'handle') ||
    pick(result.launch?.outcome, 'handle') ||
    pick(result.terminal, 'handle') ||
    pick(result, 'handle')
  );
}

/** @param {unknown} result */
export function extractWorktreeRef(result) {
  if (!result || typeof result !== 'object') return { path: null, id: null };
  return {
    path: pick(result, 'path') || pick(result.worktree, 'path') || null,
    id: pick(result, 'id', 'worktreeId') || pick(result.worktree, 'id', 'worktreeId') || null,
  };
}
