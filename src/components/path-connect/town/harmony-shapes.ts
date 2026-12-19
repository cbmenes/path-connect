const r2 = (n: number) => +n.toFixed(2);

/** The curving mission-revival parapet outline over a facade `w` wide, crest `h` above `y`. */
export function missionParapet(cx: number, y: number, w: number, h: number) {
  const hw = w / 2;
  return `M${r2(cx - hw)} ${y}V${r2(y - h * 0.3)}H${r2(cx - hw * 0.62)}C${r2(cx - hw * 0.5)} ${r2(y - h * 0.3)} ${r2(cx - hw * 0.48)} ${r2(y - h * 0.68)} ${r2(cx - hw * 0.3)} ${r2(y - h * 0.68)}C${r2(cx - hw * 0.18)} ${r2(y - h * 0.68)} ${r2(cx - hw * 0.2)} ${r2(y - h)} ${cx} ${r2(y - h)}C${r2(cx + hw * 0.2)} ${r2(y - h)} ${r2(cx + hw * 0.18)} ${r2(y - h * 0.68)} ${r2(cx + hw * 0.3)} ${r2(y - h * 0.68)}C${r2(cx + hw * 0.48)} ${r2(y - h * 0.68)} ${r2(cx + hw * 0.5)} ${r2(y - h * 0.3)} ${r2(cx + hw * 0.62)} ${r2(y - h * 0.3)}H${r2(cx + hw)}V${y}Z`;
}
