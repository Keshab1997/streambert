import { describe, expect, it } from 'vitest'
import { imgUrl } from '../src/utils/api.js'

describe('image URL helper', () => {
  it('builds TMDB image URLs with the requested size', () => {
    expect(imgUrl('/poster.jpg')).toBe('https://image.tmdb.org/t/p/w500/poster.jpg')
    expect(imgUrl('/poster.jpg', 'original')).toBe('https://image.tmdb.org/t/p/original/poster.jpg')
  })

  it('returns null for missing paths', () => {
    expect(imgUrl(null)).toBeNull()
    expect(imgUrl('')).toBeNull()
  })
})
