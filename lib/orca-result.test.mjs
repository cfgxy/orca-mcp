import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAgentWorktreeCreateArgv,
  extractTerminalHandle,
  extractWorktreeRef,
} from './orca-result.mjs';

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

  it('extracts a terminal launch outcome handle but ignores a structured one', () => {
    assert.equal(extractTerminalHandle({
      launch: { outcome: { kind: 'terminal', handle: 'term_1_4_280' } },
    }), 'term_1_4_280');
    assert.equal(extractTerminalHandle({
      launch: { outcome: { kind: 'structured', handle: 'structured-agent-session_1' } },
    }), '');
  });

  it('keeps legacy result fields compatible', () => {
    assert.equal(extractTerminalHandle({ agentTerminalHandle: 'term_legacy' }), 'term_legacy');
    assert.equal(extractTerminalHandle({ startupTerminal: { handle: 'term_startup' } }), 'term_startup');
    assert.deepEqual(extractWorktreeRef({ path: '/legacy', id: 'wt_legacy' }), {
      path: '/legacy',
      id: 'wt_legacy',
    });
  });

  it('builds terminal-surface argv for inject-based agents without dropping setup options', () => {
    assert.deepEqual(buildAgentWorktreeCreateArgv({
      name: 'worker-1',
      agent: 'claude',
      repo: 'id:repo-1',
      worktree: 'new-top-level',
      setup: 'skip',
      baseBranch: 'main',
    }), [
      'worktree', 'create',
      '--name', 'worker-1',
      '--agent', 'claude',
      '--surface', 'terminal',
      '--repo', 'id:repo-1',
      '--json',
      '--no-parent',
      '--setup', 'skip',
      '--base-branch', 'main',
    ]);
  });
});
