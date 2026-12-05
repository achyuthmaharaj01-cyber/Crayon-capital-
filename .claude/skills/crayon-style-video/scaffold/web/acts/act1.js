// Act 1. One shot() per storyboard row. Every beat and every `out` transition is keyed to a spoken word with cue('S001','word').
// A shot: { key, at, set(c,T), cams:[[t,x,y,z,dur?]...], push, drift, out:{type:'push'|'match'|'whip'|'dissolve', d, ...}, subY, overlay(c,T), irisEnd }
// Delete this demo when you build the real acts.
if (LINES.S001) shot({ key: 'demo', at: 0, set: (c, T) => setDemo(c, T, { cast: (c, T) => person(c, { ...extra(1), x: 960, y: 1000, s: 1.4, t: T.t, expr: 'happy', talk: VOENV(T.t) }) }),
  cams: [[0, 960, 600, 1.0], [cue('S001', LINES.S001.words[3].w), 960, 640, 1.5, 1]], out: { type: 'dissolve', d: .6 } });
