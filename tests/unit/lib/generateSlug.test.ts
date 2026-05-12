import { describe, expect, it } from 'vitest'
import { generateSlug, slugify } from '../../../src/payload/hooks/generateSlug'

describe('slugify', () => {
  it('wandelt Text in Kleinbuchstaben mit Bindestrichen um', () => {
    expect(slugify('Normale Kategorie')).toBe('normale-kategorie')
  })

  it('ersetzt Umlaute und ß', () => {
    expect(slugify('Ä Ö Ü ß')).toBe('ae-oe-ue-ss')
  })

  it('entfernt Sonderzeichen', () => {
    expect(slugify('Tech & Gaming')).toBe('tech-gaming')
  })

  it('trimmt führende und abschließende Leerzeichen', () => {
    expect(slugify('  Leerzeichen  ')).toBe('leerzeichen')
  })

  it('entfernt führende und abschließende Bindestriche', () => {
    expect(slugify('---führende Bindestriche---')).toBe('fuehrende-bindestriche')
  })

  it('lässt alphanumerische Zeichen unverändert', () => {
    expect(slugify('abc123')).toBe('abc123')
  })

  it('gibt leeren String zurück für leeren Input', () => {
    expect(slugify('')).toBe('')
  })

  it('verarbeitet Straße und Sonderzeichen korrekt', () => {
    expect(slugify('Straße & Co.')).toBe('strasse-co')
  })

  it('kollabiert mehrere aufeinanderfolgende Bindestriche', () => {
    expect(slugify('a---b')).toBe('a-b')
  })
})

describe('generateSlug Hook', () => {
  const makeHookArgs = (data: Record<string, unknown>, value?: string) =>
    ({ data, value, originalDoc: {}, req: {} }) as Parameters<ReturnType<typeof generateSlug>>[0]

  it('generiert Slug aus dem Source-Feld wenn kein Wert vorhanden', () => {
    const hook = generateSlug('name')
    const result = hook(makeHookArgs({ name: 'Neue Kategorie' }))
    expect(result).toBe('neue-kategorie')
  })

  it('behält manuell gesetzten Slug bei', () => {
    const hook = generateSlug('name')
    const result = hook(makeHookArgs({ name: 'Neue Kategorie' }, 'custom'))
    expect(result).toBe('custom')
  })

  it('normalisiert manuell gesetzten Slug', () => {
    const hook = generateSlug('name')
    const result = hook(makeHookArgs({ name: 'Neue Kategorie' }, 'Custom Slug'))
    expect(result).toBe('custom-slug')
  })

  it('gibt undefined zurück wenn kein Source-Feld vorhanden', () => {
    const hook = generateSlug('name')
    const result = hook(makeHookArgs({}))
    expect(result).toBeUndefined()
  })

  it('verarbeitet Sonderzeichen im Source-Feld', () => {
    const hook = generateSlug('name')
    const result = hook(makeHookArgs({ name: 'Straße & Co.' }))
    expect(result).toBe('strasse-co')
  })

  it('funktioniert mit beliebigem Source-Feld', () => {
    const hook = generateSlug('title')
    const result = hook(makeHookArgs({ title: 'Mein Blog Post' }))
    expect(result).toBe('mein-blog-post')
  })
})
