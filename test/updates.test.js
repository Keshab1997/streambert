import { describe, expect, it } from 'vitest'
import { GITHUB_REPO, normaliseVersion, semverGt } from '../src/utils/updates.js'

describe('update version comparison', () => {
  it('normalises short versions to semver', () => {
    expect(normaliseVersion('1.3')).toEqual([1, 3, 0])
    expect(normaliseVersion('v2.7.1')).toEqual([2, 7, 1])
  })

  it('compares normalised versions correctly', () => {
    expect(semverGt(normaliseVersion('2.7.1'), normaliseVersion('2.7.0'))).toBe(true)
    expect(semverGt(normaliseVersion('2.7.0'), normaliseVersion('2.7.1'))).toBe(false)
    expect(semverGt(normaliseVersion('2.7.0'), normaliseVersion('2.7.0'))).toBe(false)
    expect(semverGt(normaliseVersion('v2.10.0'), normaliseVersion('2.9.9'))).toBe(true)
  })

  it('points update checks at the fork repository', () => {
    expect(GITHUB_REPO).toBe('Keshab1997/streambert')
  })
})
