import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  shouldBypassOwnershipRedaction,
  trustedOwnerReadEnabled,
} from './trusted-owner-read.mjs';

describe('trusted owner read', () => {
  it('is disabled unless the opt-in is exactly 1', () => {
    for (const value of [undefined, '', '0', 'true', 'yes']) {
      const env = value === undefined ? {} : { ORCA_BRIDGE_TRUSTED_OWNER_READ: value };
      assert.equal(trustedOwnerReadEnabled(env), false);
      assert.equal(shouldBypassOwnershipRedaction({ matched_prefix: ['worktree', 'list'] }, env), false);
    }
  });

  it('only bypasses redaction for the explicit read-only inventory forms', () => {
    const env = { ORCA_BRIDGE_TRUSTED_OWNER_READ: '1' };
    for (const matched_prefix of [
      ['status'],
      ['worktree', 'list'],
      ['worktree', 'show'],
      ['terminal', 'list'],
      ['repo', 'list'],
      ['bot', 'list'],
      ['bot', 'chats'],
    ]) {
      assert.equal(shouldBypassOwnershipRedaction({ matched_prefix }, env), true);
    }
    assert.equal(shouldBypassOwnershipRedaction({ matched_prefix: ['terminal', 'read'] }, env), false);
    assert.equal(shouldBypassOwnershipRedaction({ matched_prefix: ['worktree', 'create'] }, env), false);
  });
});
