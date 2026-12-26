// Chibi character rigs. Origin = between the feet. ~360 units tall at s=1.
// pose: {x,y,s,face,lean,bob,turn,look:[x,y],open,blink,mouth,smile,brow,armF,armB,legF,legB,wind,upperOnly}

const SOLDIER = (o) => Object.assign({
  skin: '#e0b089', skinSh: 'rgba(150,80,50,0.3)', blush: 'rgba(220,110,90,0.15)',
  hair: '#3a2a20', hairSh: '#21170f', hairHi: '#5a4130', hairStyle: 'short',
  iris: '#4a3524', brow: '#2e1f15',
  shirt: '#8d93a3', vest: '#8d93a3', pants: '#3b3330', boots: '#2a1f18', belt: '#5b3a22',
  tabard: '#a3262a', noCloak: true, helmet: true, cloak: '#a3262a', cloakSh: '#7d1619', cloakIn: '#8f1c20', clasp: '#c99436',
}, o);
const CHARS = {
  noa: {
    skin: '#f3cba3', skinSh: 'rgba(170,90,60,0.28)', blush: 'rgba(235,120,110,0.35)',
    hair: '#e7bf5c', hairSh: '#b98a33', hairHi: '#fbe6a3', hairStyle: 'curly',
    iris: '#4a7aa6', brow: '#a9792c',
    shirt: '#efe3c7', vest: '#5d4630', pants: '#4b3a2b', boots: '#33241a', belt: '#7a5330',
    cloak: '#456f3a', cloakSh: '#2d4d27', cloakIn: '#33552c', clasp: '#d7a84a', dagger: true,
  },
  ravi: {
    skin: '#f6d2b0', skinSh: 'rgba(170,90,60,0.26)', blush: 'rgba(235,120,110,0.4)',
    hair: '#c2552b', hairSh: '#8d3818', hairHi: '#ec8a55', hairStyle: 'messy',
    iris: '#8c6a37', brow: '#9a4320', freckles: true,
    shirt: '#eee2c6', vest: '#8a6a45', pants: '#5a4634', boots: '#3b2a1f', belt: '#6b4a2b',
    cloak: '#7c5634', cloakSh: '#573a22', cloakIn: '#63452a', clasp: '#c9a35a', small: true,
  },
  josue: {
    skin: '#e2b48d', skinSh: 'rgba(150,80,50,0.3)', blush: 'rgba(220,110,90,0.18)',
    hair: '#4b2f1f', hairSh: '#2e1b11', hairHi: '#71472e', hairStyle: 'wavyLong', beard: true,
    iris: '#5b3e27', brow: '#3a2416',
    shirt: '#2f2a36', vest: '#2f2a36', pants: '#3a2f28', boots: '#2a1d15', belt: '#5b3a22',
    cloak: '#b3262a', cloakSh: '#7d1619', cloakIn: '#8f1c20', clasp: '#e3b552', armor: true, tall: true,
  },
  tenente: SOLDIER({ plume: true, skin: '#c8956b', hair: '#1f1712', beard: false, stubble: true }),
  soldado: SOLDIER({}),
  ferido: SOLDIER({ skin: '#d7b08f', blood: true, dirty: true }),
  odara: {
    skin: '#8a5a3c', skinSh: 'rgba(60,25,10,0.3)', blush: 'rgba(200,90,80,0.25)',
    hair: '#1d1518', hairSh: '#0e090b', hairHi: '#3a2b30', hairStyle: 'curlyLong',
    iris: '#6d4a32', brow: '#1d1518',
    shirt: '#d9cdb4', vest: '#c9bb9c', pants: '#3a3340', boots: '#2b2026', belt: '#5a4030',
    cloak: '#283a5e', cloakSh: '#1a2742', cloakIn: '#203152', clasp: '#c7c7d6',
  },
};

function drawChar(ctx, c, p) {
  const s = (p.s ?? 1) * (c.small ? 0.86 : 1) * (c.tall ? 1.12 : 1);
  ctx.save();
  ctx.translate(p.x, p.y);
  // ground shadow
  if (!p.noShadow) { ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#0a0612'; ellipse(ctx, 0, 0, 70 * s, 16 * s); ctx.fill(); ctx.restore(); }
  ctx.scale(s * (p.face ?? 1), s);
  ctx.rotate(p.lean || 0);
  const cr = p.crouch || 0;
  const bob = (p.bob || 0) + cr * 64;
  if (cr) { p = Object.assign({}, p, { legB: (p.legB || 0) + cr * 1.25, legF: (p.legF || 0) - cr * 1.45 }); }

  if (!p.upperOnly) { drawCapeBack(ctx, c, p, bob); ctx.save(); ctx.translate(0, cr * 64); drawLeg(ctx, c, -20, p.legB || 0, true); drawLeg(ctx, c, 20, p.legF || 0, false); ctx.restore(); }
  else drawCapeBack(ctx, c, p, bob);
  ctx.save(); ctx.translate(0, bob);
  drawArm(ctx, c, -44, p.armB ?? 0.08, true, p);
  drawTorso(ctx, c, p);
  drawArm(ctx, c, 44, p.armF ?? -0.08, false, p);
  ctx.save(); ctx.translate(0, -250); ctx.rotate(p.tilt || 0); drawHead(ctx, c, p); ctx.restore();
  ctx.restore();
  ctx.restore();
}

function drawCapeBack(ctx, c, p, bob) {
  if (c.noCloak) return;
  const w = p.wind || 0, tall = c.armor ? 1.25 : 1;
  ctx.beginPath();
  ctx.moveTo(-46, -176 + bob);
  ctx.quadraticCurveTo(-78 - w * 20, -90, -70 - w * 46, -8 * tall + 8);
  ctx.quadraticCurveTo(-20 - w * 30, 6 + Math.sin(w * 3) * 6, 30 - w * 30, -4 * tall + 6);
  ctx.quadraticCurveTo(70 - w * 20, -60, 46, -176 + bob);
  ctx.closePath();
  fillStroke(ctx, c.cloakIn, 5);
  // fold lines
  ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = c.cloakSh; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-30, -140); ctx.quadraticCurveTo(-40 - w * 20, -70, -40 - w * 30, -12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(10, -140); ctx.quadraticCurveTo(14 - w * 16, -70, 6 - w * 24, -8); ctx.stroke();
  ctx.restore();
}

function drawLeg(ctx, c, x, ang, back) {
  ctx.save(); ctx.translate(x, -74); ctx.rotate(ang);
  pathRound(ctx, -15, -6, 30, 62, 12); fillStroke(ctx, back ? shadeHex(c.pants, -18) : c.pants, 5);
  pathRound(ctx, -17, 44, 36, 30, 10); fillStroke(ctx, back ? shadeHex(c.boots, -15) : c.boots, 5);
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(-10, 50, 14, 5);
  ctx.restore();
}

function drawArm(ctx, c, x, ang, back, p) {
  ctx.save(); ctx.translate(x * 0.98, -168); ctx.rotate(-ang);
  const sleeve = c.armor ? c.shirt : c.shirt;
  pathRound(ctx, -14, -8, 28, 70, 13); fillStroke(ctx, back ? shadeHex(sleeve, -25) : sleeve, 5);
  if (c.armor) { pathRound(ctx, -17, 30, 34, 26, 8); fillStroke(ctx, back ? '#a8792a' : '#d9a53f', 5); }
  ellipse(ctx, 0, 72, 15, 15); fillStroke(ctx, back ? shadeHex(c.skin, -18) : c.skin, 5);
  if (!back && p.prop === 'dagger') drawDagger(ctx, 0, 72, -0.2, 1.1);
  if (!back && p.prop === 'notebook') { ctx.save(); ctx.translate(6, 70); ctx.rotate(0.2); pathRound(ctx, -22, -18, 44, 34, 4); fillStroke(ctx, '#7a3b2a', 4); ctx.fillStyle = '#efe3c7'; ctx.fillRect(-18, -14, 36, 4); ctx.restore(); }
  ctx.restore();
}

function drawDagger(ctx, x, y, rot = 0, sc = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
  ctx.beginPath(); ctx.moveTo(-6, -14); ctx.lineTo(0, -78); ctx.lineTo(6, -14); ctx.closePath(); fillStroke(ctx, '#dfe6ee', 4);
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillRect(-1, -70, 2, 50);
  pathRound(ctx, -18, -16, 36, 8, 3); fillStroke(ctx, '#b8862e', 4);
  pathRound(ctx, -5, -9, 10, 24, 3); fillStroke(ctx, '#6b4a2a', 4);
  ellipse(ctx, 0, 20, 9, 9); fillStroke(ctx, '#c9923a', 4); // little bronze lion pommel
  ctx.fillStyle = OUT; ctx.fillRect(-4, 17, 2, 2); ctx.fillRect(2, 17, 2, 2);
  ctx.restore();
}

function drawTorso(ctx, c, p) {
  // tunic / body
  ctx.beginPath();
  ctx.moveTo(-46, -182); ctx.quadraticCurveTo(0, -192, 46, -182);
  ctx.lineTo(56, -70); ctx.quadraticCurveTo(0, -58, -56, -70); ctx.closePath();
  fillStroke(ctx, c.armor ? c.shirt : c.shirt, 5);
  if (c.armor) {
    // breastplate
    ctx.beginPath(); ctx.moveTo(-44, -176); ctx.quadraticCurveTo(0, -186, 44, -176);
    ctx.quadraticCurveTo(52, -120, 40, -92); ctx.quadraticCurveTo(0, -80, -40, -92); ctx.quadraticCurveTo(-52, -120, -44, -176); ctx.closePath();
    fillStroke(ctx, '#d9a53f', 5);
    shade(ctx, 'rgba(120,70,10,0.45)', -50, 0, 50, 0, 0.6);
    ctx.beginPath(); ctx.moveTo(-44, -176); ctx.quadraticCurveTo(0, -186, 44, -176); ctx.quadraticCurveTo(52, -120, 40, -92); ctx.quadraticCurveTo(0, -80, -40, -92); ctx.quadraticCurveTo(-52, -120, -44, -176);
    ctx.fillStyle = 'rgba(255,240,190,0.35)'; ctx.save(); ctx.clip(); ctx.fillRect(-36, -172, 16, 70); ctx.restore();
    drawLion(ctx, 2, -134, 1);
    // pauldrons
    ellipse(ctx, -46, -174, 24, 16, -0.3); fillStroke(ctx, '#c99436', 5);
    ellipse(ctx, 46, -174, 24, 16, 0.3); fillStroke(ctx, '#e0ad46', 5);
  } else {
    // vest
    ctx.beginPath(); ctx.moveTo(-40, -178); ctx.lineTo(-12, -178); ctx.lineTo(-6, -76); ctx.lineTo(-50, -74); ctx.closePath(); fillStroke(ctx, c.vest, 5);
    ctx.beginPath(); ctx.moveTo(40, -178); ctx.lineTo(12, -178); ctx.lineTo(6, -76); ctx.lineTo(50, -74); ctx.closePath(); fillStroke(ctx, shadeHex(c.vest, -10), 5);
    // shirt laces
    ctx.strokeStyle = shadeHex(c.shirt, -40); ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-6, -168 + i * 14); ctx.lineTo(6, -160 + i * 14); ctx.stroke(); }
  }
  // belt
  pathRound(ctx, -56, -92, 112, 18, 6); fillStroke(ctx, c.belt, 5);
  pathRound(ctx, -10, -94, 20, 22, 4); fillStroke(ctx, c.armor ? '#e3b552' : '#c9a35a', 4);
  if (c.dagger && !p.prop) drawDagger(ctx, 44, -70, 0.35, 0.55);
  if (c.armor) { ctx.save(); ctx.translate(-50, -84); ctx.rotate(0.5); pathRound(ctx, -5, -40, 10, 40, 3); fillStroke(ctx, '#5b3a22', 4); pathRound(ctx, -16, -2, 32, 8, 3); fillStroke(ctx, '#c99436', 4); ctx.restore(); }
  if (c.tabard) {
    // chainmail rings on the shirt
    ctx.save(); ctx.beginPath(); ctx.moveTo(-46, -182); ctx.quadraticCurveTo(0, -192, 46, -182); ctx.lineTo(56, -70); ctx.quadraticCurveTo(0, -58, -56, -70); ctx.closePath(); ctx.clip();
    ctx.strokeStyle = 'rgba(40,44,56,0.45)'; ctx.lineWidth = 2;
    for (let yy = -186; yy < -60; yy += 9) for (let xx = -60 + ((yy / 9) % 2) * 5; xx < 60; xx += 10) { ctx.beginPath(); ctx.arc(xx, yy, 4, 0, Math.PI); ctx.stroke(); }
    ctx.restore();
    // tabard with lion
    ctx.beginPath(); ctx.moveTo(-34, -180); ctx.lineTo(34, -180); ctx.lineTo(40, -40); ctx.lineTo(0, -28); ctx.lineTo(-40, -40); ctx.closePath();
    fillStroke(ctx, c.tabard, 5);
    ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(10, -190, 40, 170); ctx.restore();
    drawLion(ctx, 0, -134, 0.85);
    pathRound(ctx, -56, -92, 112, 16, 6); fillStroke(ctx, c.belt, 5);
    pathRound(ctx, -9, -94, 18, 20, 4); fillStroke(ctx, '#c99436', 4);
    if (c.blood) {
      ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = '#4a0f14';
      [[-20, -120, 22, 30], [18, -90, 18, 26], [-8, -60, 26, 16], [30, -150, 12, 16]].forEach(([x, y, rx, ry]) => { ellipse(ctx, x, y, rx, ry, 0.4); ctx.fill(); });
      ctx.restore();
    }
    // pauldrons
    ellipse(ctx, -46, -176, 22, 15, -0.3); fillStroke(ctx, '#9aa1b0', 5);
    ellipse(ctx, 46, -176, 22, 15, 0.3); fillStroke(ctx, '#b5bcca', 5);
    return;
  }
  // cloak front edges over shoulders + clasp
  ctx.beginPath(); ctx.moveTo(-50, -186); ctx.quadraticCurveTo(-64, -150, -60, -110); ctx.lineTo(-48, -112); ctx.quadraticCurveTo(-46, -150, -30, -184); ctx.closePath(); fillStroke(ctx, c.cloak, 5);
  ctx.beginPath(); ctx.moveTo(50, -186); ctx.quadraticCurveTo(64, -150, 60, -110); ctx.lineTo(48, -112); ctx.quadraticCurveTo(46, -150, 30, -184); ctx.closePath(); fillStroke(ctx, c.cloak, 5);
  ctx.beginPath(); ctx.moveTo(-52, -190); ctx.quadraticCurveTo(0, -172, 52, -190); ctx.lineTo(46, -178); ctx.quadraticCurveTo(0, -162, -46, -178); ctx.closePath(); fillStroke(ctx, c.cloak, 5);
  ellipse(ctx, 0, -172, 9, 9); fillStroke(ctx, c.clasp, 4);
}

function drawLion(ctx, x, y, sc) {
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.fillStyle = '#a8701f';
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ellipse(ctx, Math.cos(a) * 16, Math.sin(a) * 16, 9, 6, a); ctx.fill(); }
  ellipse(ctx, 0, 0, 13, 14); fillStroke(ctx, '#f0c65e', 3, '#7a4d12');
  ctx.fillStyle = '#7a4d12'; ctx.fillRect(-6, -4, 3, 3); ctx.fillRect(3, -4, 3, 3);
  ctx.beginPath(); ctx.moveTo(-4, 4); ctx.lineTo(4, 4); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawHead(ctx, c, p) {
  const turn = p.turn || 0, fx = turn * 16;
  hairBack(ctx, c, p);
  // ears
  ellipse(ctx, -74 + fx * 0.4, 8, 12, 16); fillStroke(ctx, c.skin, 5);
  ellipse(ctx, 74 + fx * 0.4, 8, 12, 16); fillStroke(ctx, c.skin, 5);
  // face
  ctx.beginPath();
  ctx.moveTo(-76, -10);
  ctx.bezierCurveTo(-78, -86, 78, -86, 76, -10);
  ctx.bezierCurveTo(74, 46, 34, 74, 0 + fx * 0.3, 76);
  ctx.bezierCurveTo(-34, 74, -74, 46, -76, -10);
  ctx.closePath();
  fillStroke(ctx, c.skin, 5);
  ctx.beginPath(); ctx.moveTo(-76, -10); ctx.bezierCurveTo(-78, -86, 78, -86, 76, -10); ctx.bezierCurveTo(74, 46, 34, 74, 0, 76); ctx.bezierCurveTo(-34, 74, -74, 46, -76, -10);
  shade(ctx, c.skinSh, -80 - turn * 40, 0, 80 - turn * 40, 0, 0.62);
  if (c.beard) drawBeard(ctx, c, p, fx);
  // blush + freckles
  ctx.fillStyle = c.blush; ellipse(ctx, -44 + fx, 26, 16, 9); ctx.fill(); ellipse(ctx, 44 + fx, 26, 16, 9); ctx.fill();
  if (c.freckles) { ctx.fillStyle = 'rgba(150,70,40,0.65)'; [[-50, 16], [-40, 22], [-54, 26], [-34, 14], [46, 16], [36, 22], [52, 26], [30, 14], [-6, 6], [6, 6]].forEach(([x, y]) => { ellipse(ctx, x + fx, y, 2.6, 2.6); ctx.fill(); }); }
  // eyes
  const open = clamp((p.open ?? 1) * (1 - (p.blink || 0)), 0, 1.5);
  const lx = (p.look ? p.look[0] : 0) * 5, ly = (p.look ? p.look[1] : 0) * 4;
  [-1, 1].forEach(sd => {
    const ex = sd * 30 + fx, ey = 0;
    if (open < 0.12) {
      ctx.beginPath(); ctx.moveTo(ex - 15, ey + 2); ctx.quadraticCurveTo(ex, ey + 10, ex + 15, ey + 2);
      ctx.lineWidth = 5; ctx.strokeStyle = OUT; ctx.stroke();
    } else {
      ellipse(ctx, ex, ey, 14, 19 * open); fillStroke(ctx, '#ffffff', 4);
      ctx.save(); ellipse(ctx, ex, ey, 14, 19 * open); ctx.clip();
      ellipse(ctx, ex + lx + turn * 3, ey + ly + 2, 10, 13); ctx.fillStyle = c.iris; ctx.fill();
      ellipse(ctx, ex + lx + turn * 3, ey + ly + 3, 5.5, 7); ctx.fillStyle = '#120c18'; ctx.fill();
      ellipse(ctx, ex + lx + turn * 3 + 4, ey + ly - 5, 4, 4.5); ctx.fillStyle = '#fff'; ctx.fill();
      ellipse(ctx, ex + lx + turn * 3 - 4, ey + ly + 7, 2, 2); ctx.fill();
      ctx.restore();
      // upper lid line
      ctx.beginPath(); ctx.ellipse(ex, ey, 15, 19 * open + 1, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.lineWidth = 6; ctx.strokeStyle = OUT; ctx.stroke();
    }
  });
  // brows
  const br = p.brow || 0; // +1 raised/worried, -1 angry
  ctx.lineWidth = 7; ctx.strokeStyle = c.brow; ctx.lineCap = 'round';
  [-1, 1].forEach(sd => {
    const bx = sd * 30 + fx, by = -32 - Math.max(0, br) * 8;
    ctx.beginPath();
    ctx.moveTo(bx - 14, by + sd * br * -5 + (br < 0 ? sd * -4 : 0) * -1);
    ctx.quadraticCurveTo(bx, by - 6, bx + 14, by + sd * br * 5);
    ctx.stroke();
  });
  // nose
  ctx.beginPath(); ctx.moveTo(fx * 1.3 + 2, 20); ctx.quadraticCurveTo(fx * 1.3 + 7, 28, fx * 1.3 - 1, 30);
  ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(120,60,40,0.7)'; ctx.stroke();
  // mouth
  const m = p.mouth || 0, sm = p.smile ?? 0.3, mx = fx * 1.2, my = 46;
  if (m > 0.06) {
    ellipse(ctx, mx, my + 2, 10 + m * 4, 4 + m * 10); fillStroke(ctx, '#7a2630', 4);
    ctx.save(); ellipse(ctx, mx, my + 2, 10 + m * 4, 4 + m * 10); ctx.clip(); ellipse(ctx, mx, my + 10 + m * 6, 9, 6); ctx.fillStyle = '#e06a74'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(mx - 8, my - 6 - m * 6, 16, 4); ctx.restore();
  } else {
    ctx.beginPath(); ctx.moveTo(mx - 12, my - sm * 4); ctx.quadraticCurveTo(mx, my + sm * 10, mx + 12, my - sm * 4);
    ctx.lineWidth = 4.5; ctx.strokeStyle = OUT; ctx.stroke();
  }
  hairFront(ctx, c, p, fx);
  if (c.dirty) { ctx.fillStyle = 'rgba(70,40,30,0.35)'; ellipse(ctx, -40 + fx, 30, 14, 8); ctx.fill(); ellipse(ctx, 50 + fx, -10, 10, 6); ctx.fill(); }
  if (c.stubble) { ctx.fillStyle = 'rgba(40,25,20,0.25)'; ctx.beginPath(); ctx.moveTo(-60, 20); ctx.quadraticCurveTo(0, 100, 60, 20); ctx.quadraticCurveTo(0, 70, -60, 20); ctx.fill(); }
  if (c.helmet) drawHelmet(ctx, c, fx, p);
  if (p.tears) {
    const tt = p.t || 0;
    [-1, 1].forEach((sd, i) => {
      for (let k = 0; k < 2; k++) {
        const ph = ((tt * 0.9 + k * 0.5 + i * 0.27) % 1);
        ctx.save(); ctx.globalAlpha = p.tears * (1 - ph);
        ellipse(ctx, sd * 30 + fx + sd * 8, 14 + ph * 46, 4, 6); ctx.fillStyle = '#9fd3ff'; ctx.fill();
        ctx.restore();
      }
      ctx.save(); ctx.globalAlpha = 0.5 * p.tears; ellipse(ctx, sd * 30 + fx, 12, 13, 5); ctx.fillStyle = '#bfe3ff'; ctx.fill(); ctx.restore();
    });
  }
}

function drawBeard(ctx, c, p, fx) {
  ctx.beginPath();
  ctx.moveTo(-70, 10); ctx.quadraticCurveTo(-66, 60, -28, 74); ctx.quadraticCurveTo(0 + fx * 0.3, 92, 28, 74); ctx.quadraticCurveTo(66, 60, 70, 10);
  ctx.quadraticCurveTo(56, 40, 28, 54); ctx.quadraticCurveTo(0, 44, -28, 54); ctx.quadraticCurveTo(-56, 40, -70, 10); ctx.closePath();
  fillStroke(ctx, c.hair, 4);
  // moustache
  ctx.beginPath(); ctx.moveTo(fx - 24, 40); ctx.quadraticCurveTo(fx, 30, fx + 24, 40); ctx.quadraticCurveTo(fx, 36, fx - 24, 40); fillStroke(ctx, c.hair, 4);
  ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = c.hairHi; ctx.lineWidth = 2;
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 12 + fx * 0.3, 58); ctx.lineTo(i * 12 + fx * 0.3 + 2, 70); ctx.stroke(); }
  ctx.restore();
}

function curlCluster(ctx, pts, fill, hi, sh) {
  pts.forEach(([x, y, r]) => { ellipse(ctx, x, y, r, r); fillStroke(ctx, fill, 5); });
  pts.forEach(([x, y, r]) => {
    ctx.beginPath(); ctx.arc(x, y + r * 0.25, r * 0.62, Math.PI * 0.15, Math.PI * 0.85); ctx.lineWidth = 3; ctx.strokeStyle = sh; ctx.stroke();
    ctx.beginPath(); ctx.arc(x - r * 0.2, y - r * 0.2, r * 0.42, Math.PI * 1.1, Math.PI * 1.6); ctx.lineWidth = 4; ctx.strokeStyle = hi; ctx.stroke();
  });
}

function hairBack(ctx, c, p) {
  const st = c.hairStyle;
  if (st === 'curly') {
    const pts = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * (1.02 + i * 0.096); pts.push([Math.cos(a) * 74, Math.sin(a) * 66 - 6, 30]); }
    pts.push([-80, 14, 24], [80, 14, 24]);
    curlCluster(ctx, pts, c.hair, c.hairHi, c.hairSh);
  } else if (st === 'messy') {
    ellipse(ctx, 0, -18, 84, 72); fillStroke(ctx, c.hair, 5);
  } else if (st === 'wavyLong') {
    ctx.beginPath(); ctx.moveTo(-86, -10);
    ctx.bezierCurveTo(-96, -100, 96, -100, 86, -10);
    ctx.bezierCurveTo(98, 40, 84, 80, 96, 110); ctx.quadraticCurveTo(70, 122, 60, 100); ctx.quadraticCurveTo(40, 126, 24, 96);
    ctx.lineTo(-24, 96); ctx.quadraticCurveTo(-40, 126, -60, 100); ctx.quadraticCurveTo(-70, 122, -96, 110);
    ctx.bezierCurveTo(-84, 80, -98, 40, -86, -10); ctx.closePath();
    fillStroke(ctx, c.hair, 5);
    ctx.save(); ctx.globalAlpha = 0.6; ctx.strokeStyle = c.hairHi; ctx.lineWidth = 4;
    [-76, 76].forEach(x => { ctx.beginPath(); ctx.moveTo(x, 10); ctx.bezierCurveTo(x + 10, 40, x - 8, 70, x + 6, 100); ctx.stroke(); });
    ctx.restore();
  } else if (st === 'short') {
    ellipse(ctx, 0, -20, 80, 66); fillStroke(ctx, c.hair, 5);
  } else if (st === 'curlyLong') {
    const pts = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * (0.92 + i * 0.097); pts.push([Math.cos(a) * 82, Math.sin(a) * 74 - 4, 30]); }
    for (let i = 0; i < 4; i++) { pts.push([-88 + i * 4, 40 + i * 26, 26], [88 - i * 4, 40 + i * 26, 26]); }
    curlCluster(ctx, pts, c.hair, c.hairHi, c.hairSh);
  }
}

function hairFront(ctx, c, p, fx) {
  const st = c.hairStyle;
  if (st === 'curly') {
    curlCluster(ctx, [[-58 + fx * 0.3, -46, 24], [-30 + fx * 0.5, -62, 26], [2 + fx * 0.6, -66, 27], [34 + fx * 0.5, -62, 26], [60 + fx * 0.3, -46, 24], [-8 + fx * 0.6, -48, 20], [22 + fx * 0.6, -46, 18]], c.hair, c.hairHi, c.hairSh);
  } else if (st === 'messy') {
    ctx.beginPath();
    const pts = [[-84, -6], [-70, -64], [-56, -34], [-46, -84], [-24, -44], [-8, -96], [8, -50], [30, -92], [40, -46], [62, -78], [62, -34], [84, -6], [80, -60], [44, -104], [0, -110], [-44, -104], [-80, -60]];
    ctx.moveTo(pts[0][0] + fx * 0.4, pts[0][1]); pts.slice(1).forEach(([x, y]) => ctx.lineTo(x + fx * 0.4, y)); ctx.closePath();
    fillStroke(ctx, c.hair, 5);
    ctx.save(); ctx.globalAlpha = 0.7; ctx.strokeStyle = c.hairHi; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-40 + fx * 0.4, -90); ctx.lineTo(-24 + fx * 0.4, -60); ctx.moveTo(14 + fx * 0.4, -96); ctx.lineTo(20 + fx * 0.4, -66); ctx.stroke(); ctx.restore();
    // cowlick
    ctx.beginPath(); ctx.moveTo(fx * 0.4 - 6, -108); ctx.quadraticCurveTo(fx * 0.4 + 20, -140, fx * 0.4 + 30, -118); ctx.quadraticCurveTo(fx * 0.4 + 14, -124, fx * 0.4 + 8, -106); fillStroke(ctx, c.hair, 4);
  } else if (st === 'wavyLong') {
    ctx.beginPath();
    ctx.moveTo(-84, -4); ctx.bezierCurveTo(-90, -90, 40, -110, 84, -40);
    ctx.quadraticCurveTo(88, -10, 82, 10); ctx.quadraticCurveTo(66, -40, 30 + fx * 0.5, -50);
    ctx.quadraticCurveTo(40 + fx * 0.5, -30, 20 + fx * 0.5, -22); ctx.quadraticCurveTo(10, -46, -30 + fx * 0.5, -48);
    ctx.quadraticCurveTo(-56, -40, -66, 0); ctx.closePath();
    fillStroke(ctx, c.hair, 5);
    ctx.save(); ctx.globalAlpha = 0.7; ctx.strokeStyle = c.hairHi; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-50, -60); ctx.quadraticCurveTo(-10, -86, 40, -74); ctx.stroke(); ctx.restore();
  } else if (st === 'curlyLong') {
    curlCluster(ctx, [[-60 + fx * 0.3, -44, 24], [-32 + fx * 0.5, -62, 25], [0 + fx * 0.6, -68, 26], [32 + fx * 0.5, -62, 25], [60 + fx * 0.3, -44, 24]], c.hair, c.hairHi, c.hairSh);
  }
}

function shadeHex(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const r = clamp(((n >> 16) & 255) + amt, 0, 255), g = clamp(((n >> 8) & 255) + amt, 0, 255), b = clamp((n & 255) + amt, 0, 255);
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}

// backlit soldier silhouette (for doorways / crowds)
function drawSoldierSil(ctx, x, y, s, t, seed = 0, rim = '#ffb46a') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sway = Math.sin(t * 2 + seed) * 0.03;
  ctx.rotate(sway);
  ctx.fillStyle = '#120a10';
  // spear
  ctx.fillRect(38, -330, 6, 330);
  ctx.beginPath(); ctx.moveTo(32, -330); ctx.lineTo(41, -372); ctx.lineTo(50, -330); ctx.closePath(); ctx.fill();
  // body
  ctx.beginPath(); ctx.moveTo(-40, -190); ctx.quadraticCurveTo(0, -205, 40, -190); ctx.lineTo(48, -70); ctx.lineTo(-48, -70); ctx.closePath(); ctx.fill();
  ctx.fillRect(-32, -74, 24, 74); ctx.fillRect(8, -74, 24, 74);
  // helmet head
  ellipse(ctx, 0, -240, 52, 50); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-58, -232); ctx.lineTo(58, -232); ctx.lineTo(48, -222); ctx.lineTo(-48, -222); ctx.fill();
  ctx.fillRect(-4, -300, 8, 22);
  // shield
  ellipse(ctx, -46, -130, 34, 46); ctx.fill();
  // rim light
  ctx.strokeStyle = rim; ctx.globalAlpha = 0.85; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, -240, 52, -1.4, 0.2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(40, -190); ctx.lineTo(48, -72); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(32, -330); ctx.lineTo(41, -372); ctx.lineTo(50, -330); ctx.stroke();
  ctx.restore();
}

function drawHelmet(ctx, c, fx, p) {
  // steel kettle helm with brim, nose guard and rivets
  ctx.beginPath();
  ctx.moveTo(-86, -14); ctx.bezierCurveTo(-92, -112, 92, -112, 86, -14);
  ctx.lineTo(-86, -14); ctx.closePath();
  fillStroke(ctx, '#a9b0bf', 5);
  ctx.save(); ctx.clip();
  ctx.fillStyle = 'rgba(30,34,48,0.32)'; ctx.fillRect(10 + fx, -120, 100, 120);
  ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(-56 + fx * 0.5, -88, 12, 60);
  ctx.restore();
  pathRound(ctx, -96, -24, 192, 22, 10); fillStroke(ctx, '#8a91a1', 5);
  for (let i = -3; i <= 3; i++) { ellipse(ctx, i * 26 + fx * 0.3, -13, 3.5, 3.5); ctx.fillStyle = '#e4e8f0'; ctx.fill(); }
  pathRound(ctx, -7 + fx, -16, 14, 40, 5); fillStroke(ctx, '#9aa1b0', 4);
  // gold lion crest band
  pathRound(ctx, -12 + fx * 0.4, -100, 24, 70, 8); fillStroke(ctx, '#c99436', 4);
  if (c.plume) {
    const sway = Math.sin((p.t || 0) * 3) * 4;
    ctx.beginPath(); ctx.moveTo(fx * 0.4, -98);
    ctx.bezierCurveTo(fx * 0.4 - 10 + sway, -170, fx * 0.4 - 80 + sway, -170, fx * 0.4 - 110 + sway * 2, -120);
    ctx.bezierCurveTo(fx * 0.4 - 70, -140, fx * 0.4 - 30, -130, fx * 0.4 + 10, -96);
    ctx.closePath(); fillStroke(ctx, '#b3262a', 5);
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(fx * 0.4 - 6, -110); ctx.quadraticCurveTo(fx * 0.4 - 50 + sway, -158, fx * 0.4 - 96 + sway * 2, -126); ctx.stroke();
  }
}
