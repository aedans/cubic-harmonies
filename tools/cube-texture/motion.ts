// How strong each harmonic is over time.
//
// Every harmonic follows two hands, and its drift is the gap between their heights. The hour hand
// turns 1/15 of the way round per beat and the minute hand a whole turn more, so on every beat they
// meet and the drift is zero. The harmonic whose turn it is also swells, and is alone at that moment.

export type Strength = { drift: number; solo: number }
type Beats = number

export const BEAT_SECONDS = 8
const TAU = 2 * Math.PI

const drift = (beat: Beats, turn: number, turns: number) => {
  const hour = TAU * ((beat - turn) / turns + 0.25)
  return Math.cos(hour) - Math.cos(hour + TAU * beat)
}

// Rises from nothing half a beat before the turn, and is gone half a beat after.
const solo = (beat: Beats, turn: number, turns: number) => {
  const away = beat - turn - turns * Math.round((beat - turn) / turns)
  return Math.abs(away) < 0.5 ? Math.cos(Math.PI * away) ** 2 : 0
}

// `progress` runs from 0 to 1 over the loop, in which each of `turns` harmonics gets one beat.
export const strength = (progress: number, turn: number, turns: number): Strength => {
  // Half a beat in, so the loop starts between two solos.
  const beat = progress * turns - 0.5
  return { drift: drift(beat, turn, turns), solo: solo(beat, turn, turns) }
}
