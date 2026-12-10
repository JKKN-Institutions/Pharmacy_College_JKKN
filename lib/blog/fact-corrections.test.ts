import { describe, expect, it } from 'vitest'
import { withFactCorrections } from './fact-corrections'

// Old strings below are copied from the MyJKKN public API on 2026-12-10
// (GET https://www.jkkn.ai/api/public/blog/posts/<slug>?site=pharmacy).
const base = { content: '', seo: { title: 't', description: 'd' } }

describe('withFactCorrections - GL6-407 J2 / J3', () => {
  it('fees post: the Quick Answer and meta description carry the 2026-27 fee while MyJKKN serves the old excerpt', () => {
    const out = withFactCorrections({
      ...base,
      slug: 'pharm-d-fees-what-six-years-actually-costs',
      excerpt:
        'What six years of Pharm D actually costs — tuition, the items outside it, how quota changes the number, and the letter to send every college.',
      content: '<h2>What we charge</h2><p>x</p>',
    })
    expect(out.excerpt).toContain('Rs 2,75,000 a year')
    expect(out.excerpt).toContain('Rs 3,25,000 with hostel')
    expect(out.seo.description).toContain('Rs 2,75,000')
    expect((out.seo.description ?? '').length).toBeLessThanOrEqual(160)
    expect(out.content).toContain('<h2>What we charge: Pharm.D management-quota fees at JKKN, 2026-27</h2>')
  })

  it('an excerpt rewritten in MyJKKN passes through unchanged', () => {
    const out = withFactCorrections({ ...base, slug: 'pharm-d-fees-what-six-years-actually-costs', excerpt: 'New text from MyJKKN.' })
    expect(out.excerpt).toBe('New text from MyJKKN.')
    expect(out.seo.description).toBe('d')
  })

  it('government-colleges post: dated seat numbers replace the no-number answers', () => {
    const out = withFactCorrections({
      ...base,
      slug: 'pharm-d-government-colleges-tamil-nadu',
      excerpt:
        'Pharm D in a government college in Tamil Nadu — how the seats work, what genuinely differs from a private college, and how to check the current position.',
      content:
        "<p><strong>How many government Pharm D seats are there?</strong></p><p>The number changes every admission cycle and is set by that cycle's seat matrix. No fixed figure is reliable, which is why the matrix rather than a listicle is the document to check before choice filling.</p>",
    })
    expect(out.excerpt).toContain('1,560 seats')
    expect(out.excerpt).toContain('976')
    expect(out.content).toContain('976 government-quota Pharm.D seats across 51')
    expect(out.content).not.toContain('No fixed figure is reliable')
  })

  it('posts without a rule are returned as they are', () => {
    const post = { ...base, slug: 'some-other-post', excerpt: 'e' }
    expect(withFactCorrections(post)).toBe(post)
  })
})
