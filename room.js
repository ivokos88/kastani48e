// Näidistuba – majutusüksus 32 (2. korrus). Allikad: IFC K48_PP_AR.ifc (toa mõõdud, mööbli asukohad),
// SA-5-02-04/05/06 (viimistlus-, sisustus- ja laeplaan), SA-7-02-02 (aknaalune laud K2), SA-7-02-03 (köök K3),
// SA-7-01-01 (sansõlm), SA-0-04 viimistlustabel, SA-8-08 materjalide loetelu, SA-8-09 ruumikaardid, SA-8-11 valgustid.
// Koordinaadid mudeli ruumis (sama mis house.glb): x ida, y üles, z (aknasein ~ -30.75, koridor -24.86).
import * as THREE from "three";

const F = 3.2;                 // 2. korruse põrand
const CEIL = F + 2.85;         // L-01 betoonlagi
const GYPS = F + 2.53;         // L-02 kipsripplagi sissepääsu osas (h 2530)
const WCC = F + 2.30;          // L-03 puitribilagi duširuumis
const X0 = -14.15, X1 = -11.2, Z0 = -30.75, Z1 = -24.86;   // toa siseservad (laius ~2,9 m, K2: 2840)
const WC = { x0: -12.49, z0: -26.85 };                       // duširuum x WC.x0..X1, z WC.z0..Z1
const WIN = { x0: -13.69, x1: -11.69, y0: F + 0.45, y1: F + 2.7 };   // aken 2000 mm (K2), lauapind h450

// ---------- paketid ----------
// "Projekt (SA)" = sisearhitekti lahendus (OÜ Pink, PP 15.10.2026). Teised kaks on alternatiivid kliendile võrdluseks.
export const PACKAGES = {
  "Projekt (SA)": {
    note: "Sisearhitekti lahendus: põrand LVT Amtico Spacia Muted Oak · seinad Tikkurila G161 (NCS S 4005-B80G), Caparol Mint 20, betoonsein · köök ja kapid EGGER U636 Fjord Green, kere ja aknalaud EGGER H3157 Vicenza oak, taust W1000 · duširuum Ceasar Civic Multicolor Warm 600×600, männist ribilagi",
    floor: ["#b7a083", "#a99173", "#c2ad92"], wallA: "#959e99", wallB: "#d5e2d6", concreteWall: true, gyps: "#d5e2d6",
    fronts: "#4e655c", counter: "#4e655c", carcass: "#c9a77a", back: "#f3f2ee", knob: "#c9c9c9",
    bed: "#b9b2a6", bedding: "#f3f1ec", throw: "#4e655c", fabric: "#c7b8a0", fabric2: "#4e655c", rug: "#d9d1c3",
    wcTile: "#c8bdb0", slats: "#eadfcf", blind: "#e8e4dc", door: "#c9a77a" },
  "Soe puit (alternatiiv)": {
    note: "Alternatiiv: pähklitoon põrand, soe liivakarva sein, tammespoonis köök, terrakota tekstiil",
    floor: ["#7a5638", "#6a4a30", "#8a6442"], wallA: "#e2d4bf", wallB: "#efe6d8", concreteWall: false, gyps: "#efe6d8",
    fronts: "#a77d52", counter: "#2f2f2f", carcass: "#a77d52", back: "#2f2f2f", knob: "#3a3a3a",
    bed: "#8a6a50", bedding: "#efe6d8", throw: "#b0603f", fabric: "#b0603f", fabric2: "#d9c3a3", rug: "#c9a98a",
    wcTile: "#cfc0aa", slats: "#a77d52", blind: "#d9c3a3", door: "#8a5f3c" },
  "Hele skandi (alternatiiv)": {
    note: "Alternatiiv: hele saar põrand, valged seinad, helehall köök, salveiroheline tekstiil",
    floor: ["#e2d6c2", "#d6c8b0", "#ebe1cf"], wallA: "#f4f3ef", wallB: "#e3e8df", concreteWall: false, gyps: "#ffffff",
    fronts: "#d4d6d2", counter: "#f2f2f0", carcass: "#e2cfb0", back: "#ffffff", knob: "#bdbdbd",
    bed: "#cfcac0", bedding: "#ffffff", throw: "#9fae94", fabric: "#9fae94", fabric2: "#e7e3da", rug: "#ecebe6",
    wcTile: "#efefeb", slats: "#efe6d6", blind: "#f4f2ec", door: "#e2cfb0" },
};

// ---------- protseduursed tekstuurid ----------
function canvasTex(w, h, draw, repX = 1, repY = 1) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repX, repY); t.anisotropy = 8; return t;
}
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function shade(hex, k) { const c = new THREE.Color(hex); c.offsetHSL(0, 0, k); return "#" + c.getHexString(); }
function planks(cols) { // LVT 185 x 1220 mm; tekstuur = 8 x 2 lauda = 1,48 x 2,44 m
  return canvasTex(512, 844, (g, w, h) => {
    const pw = w / 8, ph = h / 2;
    for (let i = 0; i < 8; i++) for (let j = -1; j < 3; j++) {
      const y = j * ph + ((i * 0.37) % 1) * ph, base = cols[Math.floor(rnd() * cols.length)];
      g.fillStyle = shade(base, (rnd() - 0.5) * 0.05); g.fillRect(i * pw, y, pw, ph);
      for (let k = 0; k < 14; k++) { g.strokeStyle = shade(base, -0.05 - rnd() * 0.05); g.globalAlpha = 0.22; g.beginPath(); const x = i * pw + rnd() * pw; g.moveTo(x, y); g.bezierCurveTo(x + (rnd() - .5) * 8, y + ph * .3, x + (rnd() - .5) * 8, y + ph * .7, x + (rnd() - .5) * 6, y + ph); g.stroke(); }
      g.globalAlpha = 1; g.fillStyle = "rgba(0,0,0,0.16)"; g.fillRect(i * pw, y, 1.2, ph); g.fillRect(i * pw, y, pw, 1.2);
    }
  });
}
function woodGrain(base) { // Vicenza oak laminaat
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 70; k++) { g.strokeStyle = shade(base, -0.03 - rnd() * 0.07); g.globalAlpha = 0.3; g.lineWidth = 0.5 + rnd() * 1.5; g.beginPath(); const y = rnd() * h; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + (rnd() - .5) * 10, w * .7, y + (rnd() - .5) * 10, w, y + (rnd() - .5) * 6); g.stroke(); }
  }, 2, 1);
}
function tiles600(base, grout) { // 600 x 600 täismassplaat, multicolor terrazzo-laadne
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = grout; g.fillRect(0, 0, w, h); g.fillStyle = base; g.fillRect(1.2, 1.2, w - 2.4, h - 2.4);
    for (let k = 0; k < 2600; k++) { g.fillStyle = shade(base, (rnd() - .5) * 0.4); g.globalAlpha = .5; const r = 0.6 + rnd() * 2.2; g.fillRect(1 + rnd() * (w - 2), 1 + rnd() * (h - 2), r, r); }
  });
}
function concrete(light = "#b9b7b2") {
  return canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = light; g.fillRect(0, 0, w, h);
    for (let k = 0; k < 9000; k++) { g.fillStyle = shade(light, (rnd() - .5) * 0.12); g.globalAlpha = .33; const r = rnd() * 3; g.fillRect(rnd() * w, rnd() * h, r, r); }
    g.globalAlpha = .18; g.strokeStyle = "#8f8d88"; for (let k = 0; k < 8; k++) { g.beginPath(); g.arc(rnd() * w, rnd() * h, 2 + rnd() * 3, 0, 7); g.stroke(); }
    g.globalAlpha = .12; g.fillStyle = "#000"; g.fillRect(0, h / 2, w, 1.5); g.fillRect(w / 2, 0, 1.5, h);
  });
}
function fabric(hex, rep = 4) {
  return canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 2) { g.fillStyle = shade(hex, (rnd() - .5) * 0.05); g.fillRect(0, y, w, 1); }
    for (let x = 0; x < w; x += 2) { g.fillStyle = shade(hex, (rnd() - .5) * 0.05); g.globalAlpha = .5; g.fillRect(x, 0, 1, h); }
  }, rep, rep);
}

// ---------- abifunktsioonid ----------
const mat = (o) => new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.8, metalness: 0 }, o));
function box(g, m, x0, x1, y0, y1, z0, z1, name) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0)), m);
  mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); mesh.castShadow = mesh.receiveShadow = true; if (name) mesh.name = name; g.add(mesh); return mesh;
}
function cyl(g, m, x, y0, y1, z, r, seg = 20, axis = "y") {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, Math.abs(y1 - y0), seg), m); mesh.castShadow = true;
  if (axis === "y") mesh.position.set(x, (y0 + y1) / 2, z);
  else if (axis === "x") { mesh.rotation.z = Math.PI / 2; mesh.position.set((y0 + y1) / 2, x, z); }   // y0..y1 = x-vahemik, x = kõrgus
  else { mesh.rotation.x = Math.PI / 2; mesh.position.set(x, z, (y0 + y1) / 2); }                    // z-telg: y0..y1 = z-vahemik, z = kõrgus
  g.add(mesh); return mesh;
}
function planarUV(mesh, axis, scale) {
  const geo = mesh.geometry, p = geo.attributes.position, uv = geo.attributes.uv, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).add(mesh.position);
    const a = axis === "y" ? [v.x, v.z] : axis === "x" ? [v.z, v.y] : [v.x, v.y]; uv.setXY(i, a[0] / scale[0], a[1] / scale[1]); }
  uv.needsUpdate = true; return mesh;
}
// ümarate otstega "pill" kuju (peegel)
function pill(w, h, d, m) {
  const s = new THREE.Shape(), r = Math.min(w, h) / 2;
  if (h >= w) { s.absarc(0, h / 2 - r, r, 0, Math.PI, false); s.absarc(0, -h / 2 + r, r, Math.PI, 2 * Math.PI, false); }
  else { s.absarc(w / 2 - r, 0, r, -Math.PI / 2, Math.PI / 2, false); s.absarc(-w / 2 + r, 0, r, Math.PI / 2, 3 * Math.PI / 2, false); }
  const geo = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 24 }); return new THREE.Mesh(geo, m);
}

// ---------- tuba ----------
export function buildRoom(pkgName) {
  const P = PACKAGES[pkgName]; seed = 7;
  const g = new THREE.Group(); g.name = "naidistuba";
  const T = 0.15;
  // materjalid
  const mFloor = mat({ map: planks(P.floor), roughness: 0.55 });
  const mWallA = mat({ color: P.wallA, roughness: 0.93 });                          // S-05 G161
  const mWallB = mat({ color: P.wallB, roughness: 0.93 });                          // S-05.1 Mint 20
  const mConc = P.concreteWall ? mat({ map: concrete("#bcbab4"), roughness: 0.95 }) : mWallA;   // S-05.2 betoonsein
  const mCeil = mat({ map: concrete("#c3c1bc"), roughness: 0.95 });                 // L-01 betoonlagi
  const mGyps = mat({ color: P.gyps, roughness: 0.95 });                            // L-02 kipslagi
  const mTile = mat({ map: tiles600(P.wcTile, "#77736e"), roughness: 0.5 });        // P-05 / S-07
  const mSlat = mat({ color: P.slats, roughness: 0.6 });                            // L-03 Nordic Wood Linear
  const mFront = mat({ color: P.fronts, roughness: 0.55 });                         // U636 Fjord Green
  const mCounter = mat({ color: P.counter, roughness: 0.4 });
  const mOak = mat({ map: woodGrain(P.carcass), roughness: 0.6 });                  // H3157 Vicenza oak
  const mBack = mat({ color: P.back, roughness: 0.3 });                             // W1000
  const mKnob = mat({ color: P.knob, roughness: 0.3, metalness: 0.9 });             // Lund Ø25 RST
  const mSteel = mat({ color: "#cfcfcf", roughness: 0.22, metalness: 0.95 });
  const mChrome = mat({ color: "#e6e6e6", roughness: 0.08, metalness: 1 });
  const mWhite = mat({ color: "#f7f7f5", roughness: 0.2 });
  const mBlack = mat({ color: "#1c1c1c", roughness: 0.35 });
  const mGlass = new THREE.MeshPhysicalMaterial({ color: "#dce9ec", roughness: 0.05, transmission: 0.9, transparent: true, opacity: 0.22, depthWrite: false });
  const mFrost = new THREE.MeshPhysicalMaterial({ color: "#eef2f2", roughness: 0.5, transmission: 0.6, transparent: true, opacity: 0.55, depthWrite: false });
  const mAlu = mat({ color: "#c4c6c8", roughness: 0.35, metalness: 0.8 });
  const mFrame = mat({ color: "#3a3d40", roughness: 0.5, metalness: 0.3 });
  const mBed = mat({ map: fabric(P.bed), roughness: 1 });
  const mBedding = mat({ map: fabric(P.bedding), roughness: 1 });
  const mThrow = mat({ map: fabric(P.throw), roughness: 1 });
  const mFab = mat({ map: fabric(P.fabric), roughness: 1 });
  const mFab2 = mat({ map: fabric(P.fabric2), roughness: 1 });
  const mDoor = mat({ map: woodGrain(P.door), roughness: 0.5 });
  const mTrack = mat({ color: "#f4f4f4", roughness: 0.4 });

  // --- põrand, laed
  planarUV(box(g, mFloor, X0, X1, F - 0.02, F, Z0, Z1, "P-04 LVT"), "y", [1.48, 2.44]);
  planarUV(box(g, mTile, WC.x0, X1, F, F + 0.01, WC.z0, Z1, "P-05"), "y", [0.6, 0.6]);
  planarUV(box(g, mCeil, X0 - T, X1 + T, CEIL, CEIL + 0.05, Z0 - T, Z1 + T, "L-01 betoonlagi"), "y", [3, 3]);
  box(g, mGyps, X0, WC.x0 - 0.1, GYPS, GYPS + 0.03, WC.z0, Z1, "L-02 kipslagi");          // sissepääsu osa
  box(g, mGyps, X0, WC.x0 - 0.1, GYPS, CEIL, WC.z0 - 0.01, WC.z0, "L-02 kipslae serv");
  // duširuumi ribilagi 18x28 mm, samm ~45 mm
  box(g, mat({ color: "#2a2a2a", roughness: 0.9 }), WC.x0, X1, WCC + 0.03, WCC + 0.04, WC.z0, Z1);
  for (let x = WC.x0 + 0.02; x < X1 - 0.01; x += 0.046) box(g, mSlat, x, x + 0.018, WCC, WCC + 0.028, WC.z0, Z1);

  // --- seinad (S-05 G161 aknasein ja läänesein, S-05.2 betoonsein voodi taga, S-05.1 Mint 20 sissepääsu/WC seinad)
  box(g, mWallA, X0 - T, X0, F, CEIL, Z0 - T, Z1 + T, "S-05 läänesein");
  planarUV(box(g, mConc, X1, X1 + T, F, CEIL, Z0 - T, WC.z0, "S-05.2 betoonsein"), "x", [2.4, 2.4]);
  box(g, mWallB, X1, X1 + T, F, CEIL, WC.z0, Z1 + T);
  // koridorisein ukseavaga (x -13.5..-12.6)
  box(g, mWallB, X0 - T, -13.5, F, CEIL, Z1, Z1 + T); box(g, mWallB, -12.6, X1 + T, F, CEIL, Z1, Z1 + T); box(g, mWallB, -13.5, -12.6, F + 2.1, CEIL, Z1, Z1 + T);
  // aknasein
  box(g, mWallA, X0 - T, WIN.x0, F, CEIL, Z0 - 0.35, Z0); box(g, mWallA, WIN.x1, X1 + T, F, CEIL, Z0 - 0.35, Z0);
  box(g, mWallA, WIN.x0, WIN.x1, F, WIN.y0, Z0 - 0.35, Z0); box(g, mWallA, WIN.x0, WIN.x1, WIN.y1, CEIL, Z0 - 0.35, Z0);
  // aken VS-01: raam, klaas, keskpost
  const fz = Z0 - 0.22;
  for (const [a, b, c, d] of [[WIN.x0, WIN.x1, WIN.y0, WIN.y0 + 0.07], [WIN.x0, WIN.x1, WIN.y1 - 0.07, WIN.y1], [WIN.x0, WIN.x0 + 0.07, WIN.y0, WIN.y1], [WIN.x1 - 0.07, WIN.x1, WIN.y0, WIN.y1]]) box(g, mFrame, a, b, c, d, fz - 0.04, fz + 0.04);
  const mid = (WIN.x0 + WIN.x1) / 2; box(g, mFrame, mid - 0.035, mid + 0.035, WIN.y0, WIN.y1, fz - 0.04, fz + 0.04);
  box(g, mGlass, WIN.x0, WIN.x1, WIN.y0, WIN.y1, fz - 0.005, fz + 0.005, "klaas").castShadow = false;
  // pimendav ruloo (poolenisti all)
  box(g, mAlu, WIN.x0 - 0.03, WIN.x1 + 0.03, WIN.y1 + 0.02, WIN.y1 + 0.1, Z0 + 0.01, Z0 + 0.09, "ruloo kassett");
  box(g, mat({ map: fabric(P.blind, 6), roughness: 1 }), WIN.x0, WIN.x1, F + 2.0, WIN.y1 + 0.02, Z0 + 0.04, Z0 + 0.05, "pimendav ruloo");
  box(g, mAlu, WIN.x0, WIN.x1, F + 1.98, F + 2.0, Z0 + 0.035, Z0 + 0.055);
  // põrandaliist 16x90, seinaga sama toon
  box(g, mWallA, X0, X0 + 0.016, F, F + 0.09, Z0, Z1 - 0.95); box(g, mat({ color: P.wallB }), -12.6, WC.x0 - 0.1, F, F + 0.09, Z1 - 0.016, Z1);

  // --- K2 aknaalune laud riiuliga (Vicenza oak): 2840 x 400, h 450; otsas 900 kõrgune tasapind
  const bz = Z0 + 0.4;
  box(g, mOak, X0, X1, WIN.y0 - 0.03, WIN.y0, Z0, bz, "K2 aknalaud");            // lauaplaat 30 mm
  box(g, mOak, X0, X1, F + 0.0, F + 0.03, Z0, bz - 0.01);                        // põhi
  box(g, mOak, X0, X1, F + 0.2, F + 0.218, Z0, bz - 0.02, "K2 riiul");           // riiul
  for (const x of [X0 + 0.38, X0 + 2.42]) box(g, mOak, x, x + 0.03, F, WIN.y0 - 0.03, Z0, bz);
  box(g, mOak, X0, X0 + 0.03, F, WIN.y0, Z0, bz);
  // tasapind/torn idaseina ääres (400 lai, 900 kõrge)
  box(g, mOak, X1 - 0.4, X1, F, F + 0.9, Z0, Z0 + 0.86, "K2 töötasapind h900");
  box(g, mat({ color: shade(P.carcass, -0.25) }), X1 - 0.38, X1 - 0.02, F + 0.05, F + 0.85, Z0 + 0.86, Z0 + 0.861);
  // raamatud ja lamp aknalaual
  [["#3e5b52", 0.03], ["#c8b48a", 0.025], ["#8a3e2c", 0.035], ["#e8e2d4", 0.02]].forEach(([c, t], i) => box(g, mat({ color: c, roughness: 0.8 }), X0 + 0.06 + i * 0.04, X0 + 0.06 + i * 0.04 + t, F + 0.218, F + 0.43, Z0 + 0.08, Z0 + 0.3));
  cyl(g, mBlack, X1 - 0.2, F + 0.9, F + 1.25, Z0 + 0.25, 0.008, 8); const sh = new THREE.Mesh(new THREE.SphereGeometry(0.08, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat({ color: P.fabric2, side: THREE.DoubleSide, emissive: "#ffe9b8", emissiveIntensity: 0.25 })); sh.position.set(X1 - 0.2, F + 1.2, Z0 + 0.25); sh.rotation.x = Math.PI; g.add(sh);

  // --- K3 köök läänesein (akna poolt): ahi+pliit | int. külmik | valamu+sorter ; riidekapp 950 sissepääsu juures
  const kD = 0.6, kxF = X0 + kD, plinth = 0.1, top = F + 0.88, w = (1.7) / 3;
  const zK0 = -27.51, zW = -25.81;                    // köögi algus (akna pool) ja riidekapi algus
  box(g, mFront, X0 + 0.05, kxF - 0.05, F, F + plinth, zK0, Z1, "sokkel U636");
  const mods = [zK0, zK0 + w, zK0 + 2 * w, zW];
  // moodul 1: 2 sahtlit + kompaktahi
  const m1 = mods[0], m1e = mods[1];
  box(g, mFront, X0, kxF, top - 0.15, top - 0.005, m1 + 0.002, m1e - 0.002); box(g, mFront, X0, kxF, top - 0.3, top - 0.155, m1 + 0.002, m1e - 0.002);
  box(g, mBlack, X0, kxF + 0.003, F + plinth + 0.005, top - 0.31, m1 + 0.01, m1e - 0.01, "kompaktahi");
  box(g, mGlass, kxF + 0.003, kxF + 0.006, F + plinth + 0.1, top - 0.4, m1 + 0.06, m1e - 0.06);
  box(g, mSteel, kxF + 0.01, kxF + 0.03, top - 0.35, top - 0.335, m1 + 0.08, m1e - 0.08);
  // moodul 2: integreeritud külmik (uks)
  box(g, mFront, X0, kxF, F + plinth, top - 0.005, mods[1] + 0.002, mods[2] - 0.002, "int. külmik");
  // moodul 3: valamu all uks (prügisorter)
  box(g, mFront, X0, kxF, F + plinth, top - 0.005, mods[2] + 0.002, mods[3] - 0.002);
  // nupud Lund Ø25
  for (const [z, y] of [[(m1 + m1e) / 2, top - 0.075], [(m1 + m1e) / 2, top - 0.225], [mods[2] - 0.06, top - 0.08], [mods[2] + 0.06, top - 0.08]]) { const k = new THREE.Mesh(new THREE.SphereGeometry(0.0125, 12, 8), mKnob); k.position.set(kxF + 0.012, y, z); g.add(k); }
  // tööpind 20 mm U636
  box(g, mCounter, X0, kxF + 0.02, top, top + 0.02, zK0, zW, "tööpind U636");
  // valamu Franke Argos + segisti Hansgrohe Zesis
  box(g, mSteel, X0 + 0.14, kxF - 0.08, top + 0.02, top + 0.024, mods[2] + 0.07, mods[3] - 0.07, "valamu Franke Argos");
  box(g, mat({ color: "#9a9a9a", roughness: 0.3, metalness: 0.9 }), X0 + 0.17, kxF - 0.11, top + 0.019, top + 0.021, mods[2] + 0.1, mods[3] - 0.1);
  cyl(g, mChrome, X0 + 0.08, top + 0.02, top + 0.3, (mods[2] + mods[3]) / 2, 0.014, 12);
  cyl(g, mChrome, top + 0.29, X0 + 0.08, X0 + 0.28, (mods[2] + mods[3]) / 2, 0.011, 10, "x");
  // pliit (2 tsooni)
  box(g, mBlack, X0 + 0.06, kxF - 0.06, top + 0.02, top + 0.026, m1 + 0.04, m1e - 0.04, "pliit");
  for (const dz of [0.15, 0.4]) { const r = new THREE.Mesh(new THREE.RingGeometry(0.07, 0.085, 28), mat({ color: "#5a5a5a" })); r.rotation.x = -Math.PI / 2; r.position.set(X0 + 0.3, top + 0.027, m1 + dz); g.add(r); }
  // taust W1000 (0.9..1.462)
  box(g, mBack, X0, X0 + 0.01, top + 0.02, F + 1.462, zK0, zW, "taust W1000");
  // ülakapid 1462..2530, sügavus 0.44, uksed U636 ; vasakul õhupuhasti
  box(g, mOak, X0, X0 + 0.44, F + 1.462, F + 1.48, zK0, zW);               // topeltpõhi (U636 nähtav)
  for (let i = 0; i < 3; i++) box(g, mFront, X0, X0 + 0.44, F + 1.48, F + 2.53, mods[i] + 0.002, mods[i + 1] - 0.002);
  box(g, mSteel, X0 + 0.1, X0 + 0.42, F + 1.44, F + 1.462, m1 + 0.05, m1e - 0.05, "õhupuhasti");
  box(g, mat({ color: "#fff6dd", emissive: "#fff2cc", emissiveIntensity: 1.4 }), X0 + 0.38, X0 + 0.4, F + 1.455, F + 1.46, zK0 + 0.02, zW - 0.02, "LED profiil");
  // riidekapp 950 x 600 x 2530, 2 ust
  box(g, mFront, X0, kxF, F + plinth, F + 2.53, zW + 0.002, (zW + Z1) / 2 - 0.002, "riidekapp");
  box(g, mFront, X0, kxF, F + plinth, F + 2.53, (zW + Z1) / 2 + 0.002, Z1 - 0.01);
  for (const z of [(zW + Z1) / 2 - 0.035, (zW + Z1) / 2 + 0.035]) { const k = new THREE.Mesh(new THREE.SphereGeometry(0.0125, 12, 8), mKnob); k.position.set(kxF + 0.012, F + 1.1, z); g.add(k); }

  // --- söögilaud + 2 toolid (läänesein)
  const tz0 = -28.81, tz1 = -28.21;
  box(g, mOak, X0, X0 + 0.95, F + 0.72, F + 0.745, tz0, tz1, "laud");
  cyl(g, mBlack, X0 + 0.65, F, F + 0.72, (tz0 + tz1) / 2, 0.025, 14); cyl(g, mBlack, X0 + 0.65, F, F + 0.01, (tz0 + tz1) / 2, 0.2, 24);
  tub(g, X0 + 0.5, -29.2, 0, mFab, mBlack); tub(g, X0 + 0.5, -27.8, Math.PI, mFab, mBlack);
  // tugitool akna juures (NW) ja toolike töötasapinna juures (NE)
  lounge(g, -13.6, -29.95, Math.PI * 0.82, mFab2, mOak);
  tub(g, -11.95, -29.95, -Math.PI / 2, mFab, mBlack);
  const rug = box(g, mat({ map: fabric(P.rug, 3), roughness: 1 }), -13.9, -12.6, F, F + 0.01, -30.25, -28.9, "vaip"); rug.castShadow = false;

  // --- voodi (ostja hange) 1300 x 2000 idaseina ääres, peats lõuna pool
  const bx0 = -12.53, bx1 = X1 - 0.02, bz0 = -29.51, bz1 = -27.51;
  box(g, mBed, bx0, bx1, F + 0.08, F + 0.32, bz0, bz1, "voodi");
  box(g, mBedding, bx0 + 0.02, bx1 - 0.02, F + 0.32, F + 0.52, bz0 + 0.02, bz1 - 0.02, "madrats");
  box(g, mBedding, bx0 + 0.01, bx1 - 0.01, F + 0.52, F + 0.58, bz0 - 0.01, bz1 - 0.55, "tekk");
  box(g, mThrow, bx0 + 0.005, bx1 - 0.005, F + 0.58, F + 0.59, bz0 - 0.015, bz0 + 0.5, "pleed");
  for (const x of [bx0 + 0.33, bx1 - 0.33]) { const pw = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 8), mBedding); pw.scale.set(0.95, 0.22, 0.5); pw.position.set(x, F + 0.62, bz1 - 0.25); pw.castShadow = true; g.add(pw); }
  box(g, mBed, bx0, bx1, F + 0.08, F + 1.05, bz1, bz1 + 0.07, "peats");
  for (const [x, z] of [[bx0 + 0.05, bz0 + 0.05], [bx1 - 0.05, bz0 + 0.05]]) cyl(g, mOak, x, F, F + 0.08, z, 0.025, 8);

  // --- V6 valgusšiin 2 m (valge) 3 spotiga, toa keskel
  const tx = -12.75; box(g, mTrack, tx - 0.018, tx + 0.018, CEIL - 0.035, CEIL, -30.1, -28.1, "V6 šiin");
  for (const [z, ax] of [[-29.9, 0.5], [-29.1, -0.6], [-28.3, 0.3]]) {
    const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.125, 16), mTrack); sp.position.set(tx, CEIL - 0.1, z); sp.rotation.set(0.35, 0, ax * 0.6); g.add(sp);
    const L = new THREE.SpotLight("#ffe7c4", 9, 6, 0.75, 0.6, 1.6); L.position.set(tx, CEIL - 0.15, z); L.target.position.set(tx + ax * 1.2, F, z + 0.6); g.add(L, L.target);
  }
  // V5 2 süvisvalgustit kipslaes
  for (const z of [-26.3, -25.4]) { cyl(g, mat({ color: "#fff", emissive: "#fff1d6", emissiveIntensity: 2 }), -13.3, GYPS - 0.003, GYPS, z, 0.04, 20); const L = new THREE.PointLight("#ffe8c8", 1.6, 4, 2); L.position.set(-13.3, GYPS - 0.2, z); g.add(L); }

  // --- duširuum (SA-5-02-05 maj.üksus 32 + SA-7-01-01): dušš põhjaotsas (liuguks), valamu idaseina keskel,
  //     seina-WC lõunaotsas idaseinal (nägu ukse poole), uks lääneseinas keskel
  const DZ0 = -26.08, DZ1 = -25.38;                         // WC ukseava (0,7 m)
  box(g, mWallB, WC.x0 - 0.1, WC.x0, F, CEIL, WC.z0 - 0.1, DZ0); box(g, mWallB, WC.x0 - 0.1, WC.x0, F, CEIL, DZ1, Z1);
  box(g, mWallB, WC.x0 - 0.1, WC.x0, F + 2.1, CEIL, DZ0, DZ1);
  box(g, mWallB, WC.x0 - 0.1, X1, F, CEIL, WC.z0 - 0.1, WC.z0);
  for (const [a, b, e, f, ax] of [[WC.x0, WC.x0 + 0.01, WC.z0, DZ0, "x"], [WC.x0, WC.x0 + 0.01, DZ1, Z1, "x"], [X1 - 0.01, X1, WC.z0, Z1, "x"], [WC.x0, X1, WC.z0, WC.z0 + 0.01, "z"], [WC.x0, X1, Z1 - 0.01, Z1, "z"]])
    planarUV(box(g, mTile, a, b, F, WCC, e, f), ax, [0.6, 0.6]);
  // WC uks: alumiiniumraamis klaasuks, avatud tuppa (lõunasuunas hinged)
  { const d = new THREE.Group(); d.position.set(WC.x0 - 0.1, F, DZ0); d.rotation.y = -Math.PI * 0.97;   // hinged põhja pool, täiesti avatud vastu toapoolset seina
    box(d, mAlu, -0.04, 0, 0, 2.08, 0, 0.04); box(d, mAlu, -0.04, 0, 0, 2.08, 0.66, 0.7); box(d, mAlu, -0.04, 0, 0, 0.04, 0, 0.7); box(d, mAlu, -0.04, 0, 2.04, 2.08, 0, 0.7);
    const gl = box(d, mat({ color: "#e9eeee", roughness: 0.3, transparent: true, opacity: 0.45 }), -0.025, -0.015, 0.04, 2.04, 0.04, 0.66, "WC klaasuks"); gl.castShadow = false;
    cyl(d, mSteel, -0.06, 1.0, 1.02, 0.6, 0.01, 8); g.add(d); }
  // dušš põhjaotsas: Aco renn 785 põhjaseina ääres, Ravak RODP2-110 liuguks, Activera Select S 95 idaseinal
  const shZ = WC.z0 + 0.78;
  box(g, mSteel, WC.x0 + 0.25, WC.x0 + 1.035, F + 0.01, F + 0.014, WC.z0 + 0.04, WC.z0 + 0.1, "Aco renn 785");
  box(g, mAlu, WC.x0, X1, F + 2.0, F + 2.03, shZ - 0.02, shZ + 0.02, "Ravak profiil");
  box(g, mGlass, WC.x0 + 0.02, (WC.x0 + X1) / 2 + 0.05, F + 0.02, F + 2.0, shZ - 0.012, shZ - 0.004, "liuguks").castShadow = false;
  box(g, mGlass, (WC.x0 + X1) / 2 - 0.05, X1 - 0.02, F + 0.02, F + 2.0, shZ + 0.004, shZ + 0.012).castShadow = false;
  const shx = X1 - 0.04, shz = -26.46;
  cyl(g, mChrome, shx, F + 0.9, F + 2.05, shz, 0.012, 12); cyl(g, mChrome, shx, F + 1.0, F + 1.02, shz, 0.035, 16);
  cyl(g, mChrome, X1 - 0.2, F + 2.05, F + 2.065, shz, 0.095, 24);
  // valamu Hansgrohe Xanuia Q 450x340 h 900, Rebris S segisti, Nofer Pill LED peegel – idaseina keskel
  const sz = -25.8;
  box(g, mWhite, X1 - 0.34, X1, F + 0.78, F + 0.9, sz - 0.225, sz + 0.225, "valamu Xanuia Q");
  cyl(g, mChrome, X1 - 0.05, F + 0.9, F + 1.08, sz, 0.015, 12); cyl(g, mChrome, F + 1.07, X1 - 0.05, X1 - 0.17, sz, 0.01, 10, "x");
  cyl(g, mWhite, X1 - 0.1, F + 0.45, F + 0.78, sz, 0.025, 10);
  const mirror = pill(0.5, 0.9, 0.02, mat({ color: "#c9d3d6", roughness: 0.12, metalness: 0.25, emissive: "#20282a", emissiveIntensity: 0.3 })); mirror.rotation.y = -Math.PI / 2; mirror.position.set(X1 - 0.005, F + 1.55, sz); g.add(mirror);
  const halo = pill(0.52, 0.92, 0.005, mat({ color: "#fff", emissive: "#fff3dd", emissiveIntensity: 1.5 })); halo.rotation.y = -Math.PI / 2; halo.position.set(X1 - 0.002, F + 1.55, sz); g.add(halo);
  // seina-WC Grohe lõunaotsas idaseinal, nägu läände (ukse poole); installatsioonikast idaseinas
  const wz = -25.28;
  box(g, mTile, X1 - 0.16, X1, F, F + 1.13, wz - 0.3, wz + 0.3, "installatsiooni kast");
  const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mWhite); bowl.scale.set(1.35, 0.55, 0.9); bowl.rotation.x = Math.PI; bowl.position.set(X1 - 0.16 - 0.27, F + 0.42, wz); g.add(bowl);
  box(g, mWhite, X1 - 0.68, X1 - 0.16, F + 0.4, F + 0.43, wz - 0.18, wz + 0.18, "WC iste");
  box(g, mChrome, X1 - 0.165, X1 - 0.16, F + 0.95, F + 1.1, wz - 0.12, wz + 0.12, "loputusnupp");
  // rätikureeling Haceka Kosmos 600 lääneseinal (lõunaosa) + paberihoidja
  cyl(g, mChrome, F + 1.25, Z1 - 0.7, Z1 - 0.1, WC.x0 + 0.03, 0.009, 8, "z");
  cyl(g, mChrome, F + 0.7, X1 - 0.02, X1 - 0.14, wz + 0.42, 0.006, 8, "x");
  // V7 valgustid ribilae vahel
  for (const z of [-26.4, -25.4]) box(g, mat({ color: "#fff", emissive: "#fff3dd", emissiveIntensity: 1.6 }), WC.x0 + 0.3, X1 - 0.3, WCC - 0.002, WCC, z - 0.01, z + 0.01);
  const LW = new THREE.PointLight("#fff2e0", 1.8, 3, 2); LW.position.set((WC.x0 + X1) / 2, WCC - 0.3, -25.9); g.add(LW);

  // --- sissepääsuuks: tammespoon sileuks + piirdeliist; ja uks koridori poole
  box(g, mDoor, -13.47, -12.63, F, F + 2.08, Z1 + 0.03, Z1 + 0.07, "sisseuks tamm");
  for (const [a, b, c, d] of [[-13.56, -13.5, F, F + 2.16], [-12.6, -12.54, F, F + 2.16], [-13.56, -12.54, F + 2.1, F + 2.16]]) box(g, mDoor, a, b, c, d, Z1 - 0.012, Z1);
  cyl(g, mKnob, F + 1.0, -12.8, -12.65, Z1 - 0.04, 0.009, 8, "x");

  // taim aknalaual
  cyl(g, mat({ color: "#e0dbd2", roughness: 0.7 }), X0 + 0.65, WIN.y0, WIN.y0 + 0.18, Z0 + 0.2, 0.08);
  for (let i = 0; i < 8; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), mat({ color: i % 2 ? "#4f6f3a" : "#5f8046", roughness: 0.9 })); l.scale.set(1, 1.6, 0.4); l.position.set(X0 + 0.65 + (rnd() - .5) * 0.18, WIN.y0 + 0.28 + rnd() * 0.22, Z0 + 0.2 + (rnd() - .5) * 0.18); l.rotation.set(rnd(), rnd() * 6, rnd()); g.add(l); }

  g.add(new THREE.AmbientLight("#fff6ea", 0.5));
  g.userData = { note: P.note, entry: new THREE.Vector3(-13.05, F + 1.6, -25.0), look: new THREE.Vector3(-12.7, F + 1.1, -30.7) };
  return g;
}

function tub(g, x, z, rot, mFab, mLeg) {   // ümar "tub chair" (sisustusplaanil)
  const c = new THREE.Group(); c.position.set(x, F, z); c.rotation.y = rot;
  const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.08, 24), mFab); seat.position.y = 0.45; c.add(seat);
  const back = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.32, 24, 1, true, Math.PI * 0.15, Math.PI * 1.1), mFab); back.material.side = THREE.DoubleSide; back.position.y = 0.62; back.rotation.y = Math.PI * 0.5 + Math.PI * 0.4; c.add(back);
  for (const [a, b] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 8), mLeg); l.position.set(a, 0.21, b); c.add(l); }
  c.traverse(o => { if (o.isMesh) o.castShadow = true; }); g.add(c);
}
function lounge(g, x, z, rot, mFab, mWood) {
  const c = new THREE.Group(); c.position.set(x, F, z); c.rotation.y = rot;
  box(c, mFab, -0.38, 0.38, 0.22, 0.42, -0.36, 0.36); box(c, mFab, -0.38, 0.38, 0.42, 0.82, 0.24, 0.38);
  box(c, mFab, -0.41, -0.31, 0.22, 0.6, -0.36, 0.38); box(c, mFab, 0.31, 0.41, 0.22, 0.6, -0.36, 0.38);
  box(c, mFab, -0.3, 0.3, 0.42, 0.5, -0.34, 0.23);
  for (const [a, b] of [[-0.35, -0.32], [0.35, -0.32], [-0.35, 0.34], [0.35, 0.34]]) cyl(c, mWood, a, 0, 0.22, b, 0.02, 8);
  g.add(c);
}
export const ROOM_INFO = { name: "Majutusüksus 32 (2. korrus)", area: "13,1 m² + duširuum 2,5 m²", floorY: F };
