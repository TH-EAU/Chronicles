const CURRENT_HUE = 262;
const CURRENT_SATURATION = 80;
const CURRENT_LIGHTNESS = 55;

const PAST_HUE = 0;
const PAST_SATURATION = 70;
const PAST_LIGHTNESS_NEAR = 70;
const PAST_LIGHTNESS_FAR = 25;

const FUTURE_HUE = 210;
const FUTURE_SATURATION_NEAR = 85;
const FUTURE_LIGHTNESS_NEAR = 55;
const FUTURE_SATURATION_FAR = 30;
const FUTURE_LIGHTNESS_FAR = 96;

/**
 * Past points fade from light red (near present) to dark red (oldest);
 * future points fade from blue (near present) to near-white (furthest future).
 * `maxDistance` is the max tick distance on the same side (past or future)
 * as `pointTick`, so an unbalanced history doesn't compress one gradient.
 */
export function getTrailPointColor(pointTick: number, currentTick: number, maxDistance: number): string {
  const delta = pointTick - currentTick;
  if (delta === 0) {
    return `hsl(${CURRENT_HUE}, ${CURRENT_SATURATION}%, ${CURRENT_LIGHTNESS}%)`;
  }
  const t = maxDistance > 0 ? Math.min(Math.abs(delta) / maxDistance, 1) : 0;
  if (delta < 0) {
    const lightness = PAST_LIGHTNESS_NEAR + (PAST_LIGHTNESS_FAR - PAST_LIGHTNESS_NEAR) * t;
    return `hsl(${PAST_HUE}, ${PAST_SATURATION}%, ${lightness}%)`;
  }
  const saturation = FUTURE_SATURATION_NEAR + (FUTURE_SATURATION_FAR - FUTURE_SATURATION_NEAR) * t;
  const lightness = FUTURE_LIGHTNESS_NEAR + (FUTURE_LIGHTNESS_FAR - FUTURE_LIGHTNESS_NEAR) * t;
  return `hsl(${FUTURE_HUE}, ${saturation}%, ${lightness}%)`;
}
