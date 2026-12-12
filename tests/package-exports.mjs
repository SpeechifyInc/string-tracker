import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { createStringTracker } from '@speechifyinc/string-tracker'
import { CHUNK_SIZE } from '@speechifyinc/string-tracker/helpers'

const require = createRequire(import.meta.url)
const cjs = require('@speechifyinc/string-tracker')
const helpers = require('@speechifyinc/string-tracker/helpers')

assert.equal(typeof CHUNK_SIZE, 'number')
assert.equal(CHUNK_SIZE, helpers.CHUNK_SIZE)
for (const create of [createStringTracker, cjs.createStringTracker]) {
  const tracker = create('hello').replace('h', 'H')
  assert.equal(tracker.get(), 'Hello')
  assert.equal(tracker.getOriginal(), 'hello')
}
