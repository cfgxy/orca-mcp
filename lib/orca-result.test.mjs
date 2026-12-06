import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { extractTerminalHandle, extractWorktreeRef } from './orca-result.mjs';

describe('Orca result compatibility', () => {
  it('extracts the Orca 1.4.280 launch outcome handle and nested worktree ref', () => {
    const result = {
      launch: { outcome: { kind: 'terminal', handle: 'term_1_4_280' } },
      worktree: { path: '/worktrees/canary', id: 'wt_canary' },
    };
    assert.equal(extractTerminalHandle(result), 'term_1_4_280');
    assert.deepEqual(extractWorktreeRef(result), {
      path: '/worktrees/canary',
      id: 'wt_canary',
    });
  });

  it('keeps legacy result fields compatible', () => {
    assert.equal(extractTerminalHandle({ agentTerminalHandle: 'term_legacy' }), 'term_legacy');
    assert.equal(extractTerminalHandle({ startupTerminal: { handle: 'term_startup' } }), 'term_startup');
    assert.deepEqual(extractWorktreeRef({ path: '/legacy', id: 'wt_legacy' }), {
      path: '/legacy',
      id: 'wt_legacy',
    });
  });
});
