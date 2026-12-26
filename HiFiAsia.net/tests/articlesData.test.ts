import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ARTICLES } from '../src/data/articles.ts'

await test('editorial articles dataset preserves unique identifiers and valid structure', () => {
  assert.ok(ARTICLES.length >= 6)

  const seenIds = new Set<string>()
  const seenSlugs = new Set<string>()

  for (const article of ARTICLES) {
    assert.ok(article.id.trim().length > 0)
    assert.ok(article.slug.trim().length > 0)
    assert.ok(!seenIds.has(article.id), `Duplicate article id: ${article.id}`)
    assert.ok(
      !seenSlugs.has(article.slug),
      `Duplicate article slug: ${article.slug}`,
    )
    seenIds.add(article.id)
    seenSlugs.add(article.slug)

    assert.match(article.publishedAt, /^\d{4}-\d{2}-\d{2}$/)
    assert.ok(article.readingTimeMinutes > 0)
    assert.ok(article.tags.length > 0)
    assert.ok(article.referenceGear.specs.length > 0)
    assert.ok(article.blocks.length > 0)

    const blockIds = new Set<string>()
    for (const block of article.blocks) {
      assert.ok(block.id.trim().length > 0)
      assert.ok(!blockIds.has(block.id), `Duplicate block id: ${block.id}`)
      blockIds.add(block.id)
    }
  }
})
