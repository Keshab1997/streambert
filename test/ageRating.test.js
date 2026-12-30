import { describe, expect, it } from 'vitest'
import { certToMinAge, getAgeLimitSetting, isRestricted } from '../src/utils/ageRating.js'

describe('age rating mapping', () => {
  it('maps known certificates per country', () => {
    expect(certToMinAge('PG-13', 'US')).toBe(13)
    expect(certToMinAge('FSK 16', 'DE')).toBe(16)
    expect(certToMinAge('  R 18+ ', 'AU')).toBe(18)
  })

  it('falls back to US and returns null for unknown certificates', () => {
    expect(certToMinAge('PG', 'ZZ')).toBe(7)
    expect(certToMinAge('', 'US')).toBeNull()
    expect(certToMinAge('NOT-A-CERT', 'US')).toBeNull()
  })

  it('flags restricted content only when a limit is set', () => {
    expect(isRestricted(18, 13)).toBe(true)
    expect(isRestricted(13, 13)).toBe(false)
    expect(isRestricted(18, null)).toBe(false)
    expect(isRestricted(null, 13)).toBe(false)
  })

  it('reads numeric age limit from storage', () => {
    expect(getAgeLimitSetting({ get: () => '16' })).toBe(16)
    expect(getAgeLimitSetting({ get: () => '' })).toBeNull()
  })
})
