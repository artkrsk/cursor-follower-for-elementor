import { resolve } from 'node:path'
import { compile } from 'sass'
import { describe, expect, it } from 'vitest'

/**
 * The follower's sizing contract, read off the compiled stylesheet: the CSS
 * state machine is out of reach for happy-dom (no cascade layers, no
 * registered properties, no layout), and what this protects only shows in
 * WebKit's compositor. A `scale` above 1 on the follower stretches a bitmap
 * rasterized at its layout size, blurry in Safari for the whole grow and for
 * good under a backdrop-filter; the growth has to stay on its box.
 *
 * The WordPress entry is compiled because it `@use`s the engine entry, so one
 * compile covers every rule that ships. Parsed by regex rather than a CSS
 * parser: the follower's rules have no nesting left after compilation, so the
 * innermost `selector { declarations }` blocks are the whole job.
 */

const CSS = compile(resolve(__dirname, '../../src/styles/elementor.scss')).css

type TRule = { selector: string; decls: Map<string, string> }

const followerRules: TRule[] = [...CSS.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
  .map(([, selector = '', body = '']) => ({
    selector: selector.trim(),
    decls: new Map(
      body
        .split(';')
        .map((decl) => decl.trim())
        .filter(Boolean)
        .map((decl) => {
          const colon = decl.indexOf(':')
          return [decl.slice(0, colon).trim(), decl.slice(colon + 1).trim()] as const
        })
    )
  }))
  .filter((rule) => rule.selector.endsWith('.arts-cursor__follower'))

/** A selector's attribute conditions as `name` or `name=value`, quotes dropped. */
const attrsOf = (selector: string): string[] =>
  (selector.match(/\[[^\]]+\]/g) ?? []).map((attr) => attr.slice(1, -1).replace(/["']/g, '')).sort()

/** The one follower rule whose attribute conditions are exactly `attrs`. */
const ruleWith = (...attrs: string[]): TRule => {
  const want = [...attrs].sort().join(' ')
  const matches = followerRules.filter((rule) => attrsOf(rule.selector).join(' ') === want)
  if (matches.length !== 1) {
    throw new Error(`expected one follower rule for [${want}], found ${matches.length}`)
  }
  return matches[0] as TRule
}

const decl = (rule: TRule, property: string): string => {
  const value = rule.decls.get(property)
  if (value === undefined) {
    throw new Error(`${rule.selector} declares no ${property}`)
  }
  return value
}

/** `var(--arts-cursor-scale)` exactly: the pressed var shares the prefix. */
const SCALE = /var\(--arts-cursor-scale\)/
const PRESSED = /var\(--arts-cursor-scale-pressed\)/

/** The transition list entry for one property. */
const transitionOf = (rule: TRule, property: string): string =>
  decl(rule, 'transition')
    .split(/,(?![^(]*\))/)
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith(`${property} `)) ?? ''

describe('follower stylesheet', () => {
  it('finds the follower rules it guards', () => {
    expect(followerRules.length).toBeGreaterThanOrEqual(8)
  })

  it('never scales the follower above 1', () => {
    for (const rule of followerRules) {
      const scale = rule.decls.get('scale')
      if (scale !== undefined) {
        expect(['0', '1'], rule.selector).toContain(scale)
      }
    }
  })

  it('grows through its box, by both the payload and the press factor', () => {
    const base = ruleWith()
    for (const property of ['width', 'height']) {
      expect(decl(base, property)).toMatch(SCALE)
      expect(decl(base, property)).toMatch(PRESSED)
    }
  })

  it('draws the border at its real width', () => {
    for (const rule of followerRules) {
      const shadow = rule.decls.get('box-shadow')
      if (shadow !== undefined) {
        expect(shadow, rule.selector).not.toMatch(/--arts-cursor-scale/)
      }
    }
  })

  it('keeps the payload scale on a pressed pill, pressing only its long axis', () => {
    const pill = ruleWith('data-cursor-shape=pill', 'data-cursor-pressed')
    for (const property of ['width', 'height']) {
      expect(decl(pill, property)).toMatch(SCALE)
      expect(decl(pill, property)).not.toMatch(PRESSED)
    }
    const axes = [
      [ruleWith('data-cursor-shape-axis=x', 'data-cursor-pressed'), 'width'],
      [ruleWith('data-cursor-shape-axis=y', 'data-cursor-pressed'), 'height']
    ] as const
    for (const [rule, property] of axes) {
      expect(decl(rule, property)).toMatch(SCALE)
      expect(decl(rule, property)).toMatch(PRESSED)
    }
  })

  it('collapses the box on the flattened curve', () => {
    const collapsed = ruleWith('data-cursor-collapsed')
    for (const property of ['width', 'height']) {
      expect(transitionOf(collapsed, property)).toMatch(/--arts-cursor-collapse-ease/)
    }
  })
})
