import { readFileSync } from 'node:fs'
import path from 'node:path'

describe('app icon assets', () => {
  it.each([
    'app/icon.svg',
    'public/icons/icon-192.svg',
    'public/icons/icon-512.svg',
    'assets/flowstate-icon.svg',
  ])('%s renders a valid full-viewBox Nano Aquascape Cube icon', (file) => {
    const svg = new DOMParser().parseFromString(
      readFileSync(path.join(process.cwd(), file), 'utf8'),
      'image/svg+xml',
    )
    expect(svg.querySelector('parsererror')).toBeNull()
    const bounds = svg.documentElement.getAttribute('viewBox')!.split(' ').map(Number)
    const image = svg.querySelector('image')!
    expect(image).not.toBeNull()
    expect(Number(image.getAttribute('width'))).toBe(bounds[2])
    expect(Number(image.getAttribute('height'))).toBe(bounds[3])
    expect(image.getAttribute('href')).toMatch(/^data:image\/png;base64,/)
  })
})
