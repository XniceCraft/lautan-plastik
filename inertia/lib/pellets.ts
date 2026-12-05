function createRandom(seed: number) {
  let state = seed

  return function next() {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function ellipsePath(cx: number, cy: number, rx: number, ry: number, angle: number) {
  const dx = Math.round(Math.cos(angle) * rx * 2)
  const dy = Math.round(Math.sin(angle) * rx * 2)
  const arc = `a${Math.round(rx)} ${Math.round(ry)} ${Math.round((angle * 180) / Math.PI)} 1 0`

  return `M${Math.round(cx - dx / 2)} ${Math.round(cy - dy / 2)}${arc} ${dx} ${dy}${arc} ${-dx} ${-dy}`
}

export function pelletPaths({
  seed,
  count,
  width,
  height,
  size,
  weights,
  mound,
  highlight = true,
}: {
  seed: number
  count: number
  width: number
  height: number
  size: number
  weights: number[]
  mound?: { peak: number; height: number; floor: number }
  highlight?: boolean
}) {
  function surfaceY(x: number) {
    if (!mound) return 0
    return height * (1 - mound.floor - mound.height * Math.exp(-(((x - mound.peak) / 0.28) ** 2)))
  }

  const next = createRandom(seed)
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0)

  const pellets = Array.from({ length: count }, function createPellet() {
    let pick = next() * totalWeight
    let tone = 0
    while (tone < weights.length - 1 && pick >= weights[tone]) {
      pick -= weights[tone]
      tone += 1
    }

    const cx = next() * width
    const depth = next() ** 2

    return {
      tone,
      cx,
      cy: mound ? surfaceY(cx / width) + (height - surfaceY(cx / width)) * depth : next() * height,
      angle: next() * Math.PI,
      rx: (8 + next() * 5) * size,
      ry: (5 + next() * 3) * size,
    }
  }).sort((a, b) => a.cy - b.cy)

  const bodies = weights.map(() => '')
  let highlights = ''

  for (const pellet of pellets) {
    bodies[pellet.tone] += ellipsePath(pellet.cx, pellet.cy, pellet.rx, pellet.ry, pellet.angle)
    if (!highlight) continue
    highlights += ellipsePath(
      pellet.cx - pellet.rx * 0.25,
      pellet.cy - pellet.ry * 0.3,
      pellet.rx * 0.45,
      pellet.ry * 0.28,
      pellet.angle
    )
  }

  let silhouette = ''
  if (mound) {
    const steps = 48
    silhouette = `M0 ${height}`
    for (let step = 0; step <= steps; step += 1) {
      silhouette += `L${Math.round((step / steps) * width)} ${Math.round(surfaceY(step / steps))}`
    }
    silhouette += `L${width} ${height}Z`
  }

  return { bodies, highlights, silhouette }
}
