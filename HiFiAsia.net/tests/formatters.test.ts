import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cn } from '../src/utils/cn.ts'
import {
  buildArticleSearchUrl,
  formatPublishDate,
  formatReadingTime,
  parseArticleSlugFromSearch,
} from '../src/utils/formatters.ts'

await test('cn joins valid class names and omits falsy entries', () => {
  assert.equal(cn('card', false, undefined, null, 'elevated'), 'card elevated')
  assert.equal(cn(undefined, false), '')
})

await test('formatPublishDate formats UTC ISO calendar dates consistently', () => {
  assert.equal(formatPublishDate('2026-12-18'), 'Dec 18, 2026')
  assert.equal(formatPublishDate('2026-01-05'), 'Jan 5, 2026')
  assert.equal(formatPublishDate('not-a-date'), 'not-a-date')
})

await test('formatReadingTime rounds and clamps minimum reading duration', () => {
  assert.equal(formatReadingTime(9), '9 min read')
  assert.equal(formatReadingTime(0), '1 min read')
  assert.equal(formatReadingTime(7.6), '8 min read')
})

await test('parseArticleSlugFromSearch extracts trimmed slug values cleanly', () => {
  assert.equal(
    parseArticleSlugFromSearch('?article=living-voice-300b'),
    'living-voice-300b',
  )
  assert.equal(parseArticleSlugFromSearch('?article=   '), null)
  assert.equal(parseArticleSlugFromSearch('?foo=bar'), null)
  assert.equal(parseArticleSlugFromSearch(''), null)
})

await test('buildArticleSearchUrl preserves pathname and encodes slug', () => {
  assert.equal(
    buildArticleSearchUrl('/journal/', 'my-essay'),
    '/journal/?article=my-essay',
  )
  assert.equal(buildArticleSearchUrl('/journal/', null), '/journal/')
  assert.equal(buildArticleSearchUrl('', 'slug-one'), '/?article=slug-one')
})
