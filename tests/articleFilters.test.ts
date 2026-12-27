import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ARTICLES } from '../src/data/articles.ts'
import {
  filterAndSortArticles,
  findArticleBySlug,
  getAdjacentArticles,
  getCategoryCounts,
  getRelatedArticles,
} from '../src/utils/articleFilters.ts'

await test('filterAndSortArticles returns newest first without mutating source', () => {
  const snapshotIds = ARTICLES.map((article) => article.id)
  const result = filterAndSortArticles(ARTICLES, {
    category: 'All',
    searchQuery: '',
    sortBy: 'latest',
  })

  assert.equal(result.length, ARTICLES.length)
  assert.deepEqual(
    ARTICLES.map((article) => article.id),
    snapshotIds,
  )

  for (let i = 1; i < result.length; i += 1) {
    const prev = result[i - 1]
    const current = result[i]
    assert.ok(prev && current)
    assert.ok(prev.publishedAt >= current.publishedAt)
  }
})

await test('filterAndSortArticles filters by category and case-insensitive search query', () => {
  const dacOnly = filterAndSortArticles(ARTICLES, {
    category: 'Digital & DACs',
    searchQuery: '',
    sortBy: 'latest',
  })
  assert.equal(dacOnly.length, 1)
  assert.equal(dacOnly[0]?.category, 'Digital & DACs')

  const modelMatch = filterAndSortArticles(ARTICLES, {
    category: 'All',
    searchQuery: '  kurogane ',
    sortBy: 'latest',
  })
  assert.equal(modelMatch.length, 1)
  assert.equal(modelMatch[0]?.id, 'art-300b-set-monoblocks')

  const tagMatch = filterAndSortArticles(ARTICLES, {
    category: 'All',
    searchQuery: 'QRD',
    sortBy: 'latest',
  })
  assert.equal(tagMatch.length, 1)
  assert.equal(tagMatch[0]?.category, 'Acoustics')
})

await test('filterAndSortArticles sorts by featured and reading-time', () => {
  const byFeatured = filterAndSortArticles(ARTICLES, {
    category: 'All',
    searchQuery: '',
    sortBy: 'featured',
  })
  assert.equal(byFeatured[0]?.featured, true)

  const byReadingTime = filterAndSortArticles(ARTICLES, {
    category: 'All',
    searchQuery: '',
    sortBy: 'reading-time',
  })
  for (let i = 1; i < byReadingTime.length; i += 1) {
    const prev = byReadingTime[i - 1]
    const current = byReadingTime[i]
    assert.ok(prev && current)
    assert.ok(prev.readingTimeMinutes >= current.readingTimeMinutes)
  }
})

await test('findArticleBySlug locates valid slugs and rejects missing ones', () => {
  const first = ARTICLES[0]
  assert.ok(first)
  assert.equal(findArticleBySlug(ARTICLES, first.slug)?.id, first.id)
  assert.equal(findArticleBySlug(ARTICLES, 'unknown-slug'), undefined)
  assert.equal(findArticleBySlug(ARTICLES, null), undefined)
})

await test('getCategoryCounts totals match the complete collection', () => {
  const counts = getCategoryCounts(ARTICLES)
  assert.equal(counts.All, ARTICLES.length)

  const sumWithoutAll =
    counts.Reviews +
    counts.Amplification +
    counts['Digital & DACs'] +
    counts.Transducers +
    counts.Analog +
    counts.Acoustics
  assert.equal(sumWithoutAll, counts.All)
})

await test('getRelatedArticles excludes current article and respects limit', () => {
  const current = ARTICLES[0]
  assert.ok(current)
  const related = getRelatedArticles(ARTICLES, current, 3)

  assert.equal(related.length, 3)
  assert.ok(related.every((item) => item.id !== current.id))
  assert.equal(getRelatedArticles(ARTICLES, current, 0).length, 0)
})

await test('getAdjacentArticles resolves boundary and interior neighbors', () => {
  const ordered = filterAndSortArticles(ARTICLES, {
    category: 'All',
    searchQuery: '',
    sortBy: 'latest',
  })
  const first = ordered[0]
  const middle = ordered[1]
  const last = ordered[ordered.length - 1]
  assert.ok(first && middle && last)

  const firstNeighbors = getAdjacentArticles(ARTICLES, first.id)
  assert.equal(firstNeighbors.previous, undefined)
  assert.equal(firstNeighbors.next?.id, middle.id)

  const middleNeighbors = getAdjacentArticles(ARTICLES, middle.id)
  assert.equal(middleNeighbors.previous?.id, first.id)
  assert.ok(middleNeighbors.next)

  const lastNeighbors = getAdjacentArticles(ARTICLES, last.id)
  assert.ok(lastNeighbors.previous)
  assert.equal(lastNeighbors.next, undefined)

  const missingNeighbors = getAdjacentArticles(ARTICLES, 'non-existent')
  assert.equal(missingNeighbors.previous, undefined)
  assert.equal(missingNeighbors.next, undefined)
})
