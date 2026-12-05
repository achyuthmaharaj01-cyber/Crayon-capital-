// Sets and props for this film. One function per location: setX(c, T, o) draws the world (1920x1080 plus BLEED=320 px all round),
// then calls o.cast(c, T) for actors. Reuse the helpers in props.js (sky, planks, wainscot, windowFrame, glow, pool, cone, lantern ...).
function setDemo(c, T, o = {}) { sky(c, '#2a2a52', '#8e5f7a', '#e7a57a', 760); planks(c, 760, P.woodL, 3); wainscot(c, 640, 760, P.wood); lantern(c, 1500, 380, T.t, 1.3); if (o.cast) o.cast(c, T); }
