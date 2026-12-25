// Splits The Cube's harmonics among coils, for every layer in global.cubeHarmonics.layers
// (rules in startup_scripts/the_cube_harmonics.js). Each layer's resonator runs in its own
// the_cube_harmonics_*.js.
//
// Coils add themselves to harmonicCoils each time they tick, so The Cube finds the coils in
// range without scanning the blocks around it. Entries that stop being refreshed (broken or
// unloaded coils) are dropped. Every coil The Cube reaches is stamped with the tick; a coil
// not stamped for two periods turns black, and remembers which Cube reached it.
//
// Looking at The Cube or a coil describes it in Jade (cube-tweaks' Readouts): The Cube lists
// what each layer makes a period, a coil its state, its share and, if unmatched, where the
// missing coils go.
//
// Also runs every layer's resonator. It empties every face each tick, so no face ever blocks. An
// input that came through one of its own faces goes in the buffer, up to its limit; everything
// else is destroyed. It burns each input's count over ticksPerSet ticks, making fePerTick each
// tick, and waits while its FE buffer has no room. Buffer counts and the burn left are kept in
// its persistent data, and looking at it shows its burn and buffer in Jade.
//
// Rhino keeps a `const` declared in a loop body at its first value, so loops here use forEach.

// KubeJS hides the level's game time, so game ticks are counted here instead.
let harmonicsTick = 0

// Coils by coil id, then by position: { dimension, x, y, z, seen }.
const harmonicCoils = {}

const HarmonicReadouts = Java.loadClass('cubetweaks.readout.Readouts')

const AXIS_NAMES = ['x', 'y', 'z']

ServerEvents.tick(() => {
  harmonicsTick++
})

const coilKey = (dimension, x, y, z) => `${dimension} ${x} ${y} ${z}`
const offsetKey = offset => `${offset.x} ${offset.y} ${offset.z}`

// Sets a coil's `state` property only when it changes, since each set updates the block.
const setCoilState = (coil, layer, state) => {
  const value = String(layer.states.indexOf(state))
  if (coil.properties.get('state') != value) coil.set(coil.id, { state: value })
}

// The layer's group a coil is in: non-zero on exactly the group's axes, all by the same
// distance. Null if it's in none.
const groupOf = (layer, offset) => {
  const nonZero = AXIS_NAMES.filter(axis => offset[axis] != 0)
  const distance = Math.abs(offset[nonZero[0]])
  if (nonZero.some(axis => Math.abs(offset[axis]) != distance)) return null
  const groups = layer.groups.filter(group =>
    group.axes.length == nonZero.length && group.axes.every(axis => nonZero.indexOf(axis) >= 0))
  return groups.length > 0 ? groups[0] : null
}

// The offset with every combination of signs flipped among the group's axes, itself included.
const imagesOf = (group, offset) => {
  let images = [offset]
  group.axes.forEach(axis => {
    images = images.concat(images.map(image => {
      const flipped = { x: image.x, y: image.y, z: image.z }
      flipped[axis] = -image[axis]
      return flipped
    }))
  })
  return images
}

// The layer's live coils within range of The Cube, with their offsets from it.
const coilsInRange = (cube, layer) => {
  const coils = harmonicCoils[layer.coilId] || {}
  const range = global.cubeHarmonics.coilRange
  const dimension = String(cube.dimension)
  const inRange = []
  Object.keys(coils).forEach(key => {
    const entry = coils[key]
    if (harmonicsTick - entry.seen > 3 * global.cubeHarmonics.period) {
      delete coils[key]
      return
    }
    if (entry.dimension != dimension) return
    const offset = { x: entry.x - cube.x, y: entry.y - cube.y, z: entry.z - cube.z }
    if (Math.max(Math.abs(offset.x), Math.abs(offset.y), Math.abs(offset.z)) > range) return
    const block = cube.offset(offset.x, offset.y, offset.z)
    if (block.id != layer.coilId) {
      delete coils[key]
      return
    }
    inRange.push({ block: block, offset: offset })
  })
  return inRange
}

// What each coil in range gets this period: its state, the item it makes and how many, which
// can be a fraction. Unaligned coils collect from every group, so their amounts add up.
const shareHarmonics = (layer, coils) => {
  const occupied = {}
  coils.forEach(coil => { occupied[offsetKey(coil.offset)] = true })
  const isMatched = (group, coil) => imagesOf(group, coil.offset).every(image => occupied[offsetKey(image)] == true)
  const unaligned = coils.filter(coil => groupOf(layer, coil.offset) == null)

  const outputs = {}
  const give = (coil, output, amount) => {
    const key = offsetKey(coil.offset)
    const current = outputs[key] || { coil: coil, state: output.state, itemId: output.itemId, amount: 0 }
    current.amount += amount
    outputs[key] = current
  }

  layer.groups.forEach(group => {
    const inGroup = coils.filter(coil => groupOf(layer, coil.offset) == group)
    const matched = inGroup.filter(coil => isMatched(group, coil))
    const unmatched = inGroup.filter(coil => !isMatched(group, coil))
    const setSize = Math.pow(2, group.axes.length)
    const shares = matched.length / setSize + unmatched.length + unaligned.length
    if (shares == 0) return
    const share = layer.perPeriod / shares
    matched.forEach(coil => give(coil, group.matched, share / setSize))
    unmatched.forEach(coil => give(coil, group.unmatched, share))
    unaligned.forEach(coil => give(coil, { state: 'unaligned', itemId: global.cubeHarmonics.noiseId }, share))
  })
  return Object.keys(outputs).map(key => outputs[key])
}

// Adds a coil's share to the fraction it carries and makes the whole items. A full slot
// wastes them.
const chargeCoil = (layer, cube, output) => {
  const coil = output.coil.block
  const data = coil.entity.persistentData
  data.putInt('reachedTick', harmonicsTick)
  data.putInt('cubeX', cube.x)
  data.putInt('cubeY', cube.y)
  data.putInt('cubeZ', cube.z)
  setCoilState(coil, layer, output.state)
  const charge = data.getDouble('charge') + output.amount
  const count = Math.floor(charge)
  data.putDouble('charge', charge - count)
  if (count > 0) coil.entity.attachments.get('harmonics').insertItem(Item.of(output.itemId, count), false)
}

// Runs on The Cube's ticks that make FE (the_cube.js sets `madeFe`).
BlockEvents.blockEntityTick(global.theCube.id, event => {
  const data = event.block.entity.persistentData
  if (!data.getBoolean('madeFe')) return
  const ticks = data.getInt('harmonicTicks') + 1
  data.putInt('harmonicTicks', ticks % global.cubeHarmonics.period)
  if (ticks < global.cubeHarmonics.period) return
  global.cubeHarmonics.layers.forEach(layer => {
    shareHarmonics(layer, coilsInRange(event.block, layer)).forEach(output => chargeCoil(layer, event.block, output))
  })
})

// harmonicsTick restarts at 0 with the server, so a stamp from the future is stale too.
global.cubeHarmonics.layers.forEach(layer => {
  harmonicCoils[layer.coilId] = {}
  BlockEvents.blockEntityTick(layer.coilId, event => {
    const coil = event.block
    const dimension = String(coil.dimension)
    harmonicCoils[layer.coilId][coilKey(dimension, coil.x, coil.y, coil.z)] =
      { dimension: dimension, x: coil.x, y: coil.y, z: coil.z, seen: harmonicsTick }
    const age = harmonicsTick - coil.entity.persistentData.getInt('reachedTick')
    if (age < 0 || age > 2 * global.cubeHarmonics.period) setCoilState(coil, layer, 'out_of_range')
  })
})

const isReached = coil => {
  const age = harmonicsTick - coil.entity.persistentData.getInt('reachedTick')
  return age >= 0 && age <= 2 * global.cubeHarmonics.period
}

// Names and lines are components, not strings, so each player reads them in their own language.
const itemName = itemId => Item.of(itemId).getHoverName()
const grayLine = parts => parts.reduce((line, part) => line.append(part), Text.gray(''))
// The parts of every list, with ', ' between lists.
const joinParts = lists => lists.reduce((all, parts) => all.concat(all.length > 0 ? [', '] : [], parts), [])
const amountText = amount => String(Math.round(amount * 100) / 100)
const positionText = position => `${position.x} ${position.y} ${position.z}`

// Each item a layer makes this period, totalled, as the parts of "2 X Dipole, 1 X Monopole".
const totalsParts = outputs => {
  const totals = {}
  outputs.forEach(output => { totals[output.itemId] = (totals[output.itemId] || 0) + output.amount })
  const itemIds = Object.keys(totals)
  if (itemIds.length == 0) return ['nothing']
  return joinParts(itemIds.map(itemId => [`${amountText(totals[itemId])} `, itemName(itemId)]))
}

const describeCube = cube => {
  const period = global.cubeHarmonics.period
  const lines = [Text.gold(`Each period (${period} of The Cube's ticks, 1 second):`)]
  const layers = global.cubeHarmonics.layers.slice().sort((a, b) => a.degree - b.degree)
  layers.forEach(layer => {
    const coils = coilsInRange(cube, layer)
    lines.push(grayLine([`${layer.name}, ${coils.length} coils: `].concat(totalsParts(shareHarmonics(layer, coils)))))
  })
  return lines
}

// "Matched (XY)" for matched states, which are named after their group.
const stateText = state => {
  if (state == 'unmatched') return 'Unmatched'
  if (state == 'unaligned') return 'Unaligned: in range but in no group, so it takes a share of every group'
  return `Matched (${state.toUpperCase()})`
}

const describeCoil = (coil, layer) => {
  const data = coil.entity.persistentData
  if (!isReached(coil) || !data.contains('cubeX')) {
    return [Text.gray(`Out of range: no Cube within ${global.cubeHarmonics.coilRange} blocks reaches it`)]
  }
  const cubePosition = { x: data.getInt('cubeX'), y: data.getInt('cubeY'), z: data.getInt('cubeZ') }
  const cube = coil.offset(cubePosition.x - coil.x, cubePosition.y - coil.y, cubePosition.z - coil.z)
  if (cube.id != global.theCube.id) return [Text.gray('Its Cube is gone')]
  const coils = coilsInRange(cube, layer)
  const offset = { x: coil.x - cube.x, y: coil.y - cube.y, z: coil.z - cube.z }
  const outputs = shareHarmonics(layer, coils).filter(output => offsetKey(output.coil.offset) == offsetKey(offset))
  if (outputs.length == 0) return [Text.gray('Waiting for The Cube')]
  const output = outputs[0]
  const lines = [
    Text.gold(stateText(output.state)),
    grayLine([`Makes ${amountText(output.amount)} `, itemName(output.itemId), ' a period']),
  ]
  if (output.state == 'unmatched') {
    // Rhino throws on a `const` in a nested block the second time this runs
    let occupied = {}
    coils.forEach(other => { occupied[offsetKey(other.offset)] = true })
    let missing = imagesOf(groupOf(layer, offset), offset).filter(image => !occupied[offsetKey(image)])
    let positions = missing.map(image => positionText({ x: cube.x + image.x, y: cube.y + image.y, z: cube.z + image.z }))
    lines.push(Text.gray(`Missing coils at ${positions.join(', ')}`))
  }
  return lines
}

// Shows the lines `describe` returns for a block to whoever looks at it, through Jade. Jade adds
// the block's FE and items itself.
const onReadout = (blockId, describe) => {
  HarmonicReadouts.register(blockId, (level, pos, lines) => {
    describe(level.getBlock(pos)).forEach(line => lines.accept(line))
  })
}

onReadout(global.theCube.id, describeCube)
global.cubeHarmonics.layers.forEach(layer => onReadout(layer.coilId, coil => describeCoil(coil, layer)))

const resonatorBufferKey = itemId => `buffer ${itemId}`

const tickResonator = (resonator, block) => {
  const entity = block.entity
  const data = entity.persistentData

  global.cubeHarmonics.resonatorSides.forEach(side => {
    const slot = entity.attachments.get(side)
    const stack = slot.getStackInSlot(0)
    if (stack.isEmpty()) return
    const itemId = String(stack.id)
    const count = stack.count
    if (resonator.inputs.some(input => input.itemId == itemId && input.sides.indexOf(side) >= 0)) {
      let key = resonatorBufferKey(itemId)
      data.putInt(key, Math.min(resonator.buffer, data.getInt(key) + count))
    }
    slot.extractItem(0, count, false)
  })

  const energy = entity.attachments.get('energy')
  if (energy.getEnergyStored() + resonator.fePerTick > energy.getMaxEnergyStored()) return
  let burn = data.getInt('burn')
  if (burn == 0) {
    if (resonator.inputs.some(input => data.getInt(resonatorBufferKey(input.itemId)) < input.count)) return
    resonator.inputs.forEach(input => {
      const key = resonatorBufferKey(input.itemId)
      data.putInt(key, data.getInt(key) - input.count)
    })
    burn = resonator.ticksPerSet
  }
  energy.addEnergy(resonator.fePerTick, false)
  data.putInt('burn', burn - 1)
}

const describeResonator = (resonator, block) => {
  const data = block.entity.persistentData
  const burn = data.getInt('burn')
  const inputs = resonator.inputs.map(input => ({
    name: itemName(input.itemId),
    count: data.getInt(resonatorBufferKey(input.itemId)),
    needed: input.count,
  }))
  const missing = inputs.filter(input => input.count < input.needed).map(input => [input.name])
  const lines = [Text.gold(burn > 0 ? `Burning, ${burn} ticks left` : 'Not burning')]
    .concat(inputs.map(input => grayLine([`${input.count}/${resonator.buffer} `, input.name])))
  if (burn == 0 && missing.length > 0) lines.push(grayLine(['Waiting for '].concat(joinParts(missing))))
  return lines
}

global.cubeHarmonics.layers.forEach(layer => {
  BlockEvents.blockEntityTick(layer.resonator.id, event => tickResonator(layer.resonator, event.block))
  onReadout(layer.resonator.id, block => describeResonator(layer.resonator, block))
})
