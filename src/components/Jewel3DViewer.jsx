import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const METAL_CONFIGS = {
  '18K Gold Plated': { color: 0xe6bf67, roughness: 0.14, metalness: 0.95 },
  '18K Gold': { color: 0xe6bf67, roughness: 0.14, metalness: 0.95 },
  'Rose Gold': { color: 0xd99b84, roughness: 0.16, metalness: 0.93 },
  'Sterling Silver 925': { color: 0xe4e8ec, roughness: 0.12, metalness: 0.97 },
  'Silver 925': { color: 0xe4e8ec, roughness: 0.12, metalness: 0.97 },
  'Black Rhodium': { color: 0x3b4148, roughness: 0.2, metalness: 0.92 },
};

const BOTANICAL_CONFIGS = {
  'forget-me-not': {
    label: 'Sapphire Forget-Me-Nots',
    petalColor: 0x6b9fd4,
    centerColor: 0xf4cf5d,
    resinTint: 0xedf6ff,
    gemColor: 0x1e6f5c,
    leafColor: 0x456e57,
  },
  'calendula-gold': {
    label: 'Calendula & 24K Amber',
    petalColor: 0xeb9f35,
    centerColor: 0x8f4e14,
    resinTint: 0xfff5e1,
    gemColor: 0xd49635,
    leafColor: 0x516e4a,
  },
  'hydrangea-azure': {
    label: 'Amethyst & Lilac Bloom',
    petalColor: 0xa288c9,
    centerColor: 0xf0d6e0,
    resinTint: 0xf8eef5,
    gemColor: 0x7d3c55,
    leafColor: 0x4b6e61,
  },
  'wild-fern': {
    label: 'Imperial Emerald Fern',
    petalColor: 0x3f785c,
    centerColor: 0xcfa958,
    resinTint: 0xe9f7ef,
    gemColor: 0x0f5243,
    leafColor: 0x26543f,
  },
  'babys-breath': {
    label: "Moonstone Baby's Breath",
    petalColor: 0xfaf7f2,
    centerColor: 0xe8c775,
    resinTint: 0xf9f7f2,
    gemColor: 0x9bd6c3,
    leafColor: 0x5c7564,
  },
};

const LIGHTING_PRESETS = {
  emerald: {
    bg: '#eae3d5',
    ambient: 0xf5fbf8,
    ambientIntensity: 0.95,
    keyColor: 0xfff4df,
    keyIntensity: 2.5,
    rimColor: 0x8bd1bc,
    rimIntensity: 1.35,
  },
  amber: {
    bg: '#efe2ce',
    ambient: 0xffecd1,
    ambientIntensity: 0.85,
    keyColor: 0xffcc7c,
    keyIntensity: 2.7,
    rimColor: 0xd29c64,
    rimIntensity: 1.5,
  },
  nocturnal: {
    bg: '#0d241e',
    ambient: 0xd4ece4,
    ambientIntensity: 0.8,
    keyColor: 0xffe5b8,
    keyIntensity: 2.9,
    rimColor: 0x7ed4bb,
    rimIntensity: 1.8,
  },
};

function createStudioEnvTexture(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0xefe8dc);

  const panels = [
    { pos: [0, 6, 4], color: 0xfff8eb, size: 12 },
    { pos: [-6, 2, -3], color: 0xe8c78b, size: 9 },
    { pos: [6, -1, 3], color: 0xaee3d2, size: 9 },
    { pos: [0, -5, 1], color: 0xf4d8e2, size: 8 },
  ];

  const created = panels.map((p) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(p.size, p.size),
      new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
    );
    mesh.position.set(...p.pos);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
    return mesh;
  });

  const renderTarget = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  created.forEach((m) => {
    m.geometry.dispose();
    m.material.dispose();
  });
  return renderTarget;
}

function createBotanicalCluster(botanical, scale = 1) {
  const group = new THREE.Group();
  const petalMat = new THREE.MeshStandardMaterial({
    color: botanical.petalColor,
    roughness: 0.48,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });
  const centerMat = new THREE.MeshStandardMaterial({
    color: botanical.centerColor,
    roughness: 0.32,
    metalness: 0.25,
  });
  const leafMat = new THREE.MeshStandardMaterial({
    color: botanical.leafColor,
    roughness: 0.45,
    side: THREE.DoubleSide,
  });
  const flakeMat = new THREE.MeshStandardMaterial({
    color: 0xf4ce6a,
    metalness: 0.98,
    roughness: 0.12,
    side: THREE.DoubleSide,
  });

  // Layered 6-petal blossom
  const petalGeo = new THREE.CircleGeometry(0.115 * scale, 14);
  petalGeo.scale(0.62, 1.38, 1);
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const petal = new THREE.Mesh(petalGeo, petalMat);
    petal.position.set(
      Math.cos(angle) * 0.1 * scale,
      Math.sin(angle) * 0.1 * scale,
      (i % 2 === 0 ? 0.025 : 0.005) * scale
    );
    petal.rotation.z = angle - Math.PI / 2;
    petal.rotation.x = 0.24;
    group.add(petal);
  }
  const center = new THREE.Mesh(new THREE.SphereGeometry(0.048 * scale, 12, 12), centerMat);
  center.position.z = 0.032 * scale;
  group.add(center);

  // Botanical leaves
  const leafGeo = new THREE.CircleGeometry(0.095 * scale, 10);
  leafGeo.scale(0.42, 1.75, 1);
  [-1, 1].forEach((dir) => {
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.position.set(dir * 0.13 * scale, -0.15 * scale, -0.02 * scale);
    leaf.rotation.z = dir * 0.48;
    group.add(leaf);
  });

  // 24K Gold leaf micro-flakes
  const flakeGeo = new THREE.OctahedronGeometry(0.028 * scale, 0);
  [
    [-0.14, 0.14, 0.07],
    [0.16, 0.05, -0.05],
    [-0.07, -0.18, 0.08],
    [0.12, -0.13, 0.05],
    [0.02, 0.21, -0.03],
  ].forEach(([x, y, z], idx) => {
    const flake = new THREE.Mesh(flakeGeo, flakeMat);
    flake.position.set(x * scale, y * scale, z * scale);
    flake.rotation.set(idx * 0.7, idx * 1.2, idx * 0.4);
    group.add(flake);
  });

  return group;
}

function createTeardropGeometry(radius = 0.45, height = 1.15) {
  const points = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = (t - 0.38) * height;
    const r = Math.sin(t * Math.PI) * Math.pow(1 - t * 0.65, 0.65) * radius * 1.55;
    points.push(new THREE.Vector2(Math.max(0.001, r), y));
  }
  const geo = new THREE.LatheGeometry(points, 40);
  geo.computeVertexNormals();
  return geo;
}

function buildJewelleryMesh({ modelType, metalMat, resinMat, gemMat, botanical }) {
  const root = new THREE.Group();

  if (modelType === 'ring' || modelType === 'ring-cathedral') {
    // Model 1: Cathedral split-shank ring with 4 prongs & faceted crystal dome
    const mainBand = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.085, 24, 64), metalMat);
    mainBand.rotation.y = Math.PI / 2;
    root.add(mainBand);

    [-0.08, 0.08].forEach((xOff) => {
      const shoulder = new THREE.Mesh(
        new THREE.TorusGeometry(0.86, 0.028, 12, 48, Math.PI * 0.75),
        metalMat
      );
      shoulder.rotation.y = Math.PI / 2;
      shoulder.rotation.z = Math.PI * 0.125;
      shoulder.position.x = xOff;
      root.add(shoulder);
    });

    const crownCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.38, 0.14, 36), metalMat);
    crownCollar.position.y = 0.9;
    root.add(crownCollar);

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const prong = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 12), metalMat);
      prong.position.set(Math.cos(a) * 0.44, 1.04, Math.sin(a) * 0.44);
      root.add(prong);
    }

    const domeGeo = new THREE.SphereGeometry(0.46, 36, 28, 0, Math.PI * 2, 0, Math.PI * 0.6);
    const dome = new THREE.Mesh(domeGeo, resinMat);
    dome.position.y = 0.93;
    dome.scale.set(1, 0.88, 0.9);
    root.add(dome);

    const flora = createBotanicalCluster(botanical, 1.05);
    flora.position.set(0, 1.05, 0);
    flora.rotation.x = -Math.PI / 2;
    root.add(flora);

    root.position.y = -0.25;
  } else if (modelType === 'ring-halo') {
    // Model 2: Slim Milgrain Beaded Halo Ring with round cabochon
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.065, 24, 64), metalMat);
    band.rotation.y = Math.PI / 2;
    root.add(band);

    const haloRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 16, 48), metalMat);
    haloRing.rotation.x = Math.PI / 2;
    haloRing.position.y = 0.92;
    root.add(haloRing);

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 10), gemMat);
      bead.position.set(Math.cos(a) * 0.46, 0.95, Math.sin(a) * 0.46);
      root.add(bead);
    }

    const cab = new THREE.Mesh(new THREE.SphereGeometry(0.39, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.55), resinMat);
    cab.position.y = 0.9;
    root.add(cab);

    const flora = createBotanicalCluster(botanical, 0.9);
    flora.position.set(0, 0.98, 0);
    flora.rotation.x = -Math.PI / 2;
    root.add(flora);
    root.position.y = -0.22;
  } else if (modelType === 'ring-fern') {
    // Model 3: Oval Emerald-Cut Cathedral Ring
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.08, 24, 64), metalMat);
    band.rotation.y = Math.PI / 2;
    root.add(band);

    const ovalBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.38, 0.16, 32), metalMat);
    ovalBezel.scale.set(0.78, 1, 1.25);
    ovalBezel.position.y = 0.9;
    root.add(ovalBezel);

    const ovalDome = new THREE.Mesh(new THREE.SphereGeometry(0.44, 32, 24), resinMat);
    ovalDome.scale.set(0.76, 0.55, 1.22);
    ovalDome.position.y = 0.96;
    root.add(ovalDome);

    const flora = createBotanicalCluster(botanical, 0.95);
    flora.position.set(0, 1.0, 0);
    flora.rotation.x = -Math.PI / 2;
    root.add(flora);
    root.position.y = -0.22;
  } else if (modelType === 'ring-signet') {
    // Model 4: Cushion-Cut Square Botanical Signet Ring
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.11, 24, 64), metalMat);
    band.rotation.y = Math.PI / 2;
    root.add(band);

    const cushionFrame = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.18, 0.72), metalMat);
    cushionFrame.position.y = 0.88;
    root.add(cushionFrame);

    const cushionResin = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.24, 0.62), resinMat);
    cushionResin.position.y = 0.96;
    root.add(cushionResin);

    const flora = createBotanicalCluster(botanical, 0.92);
    flora.position.set(0, 0.98, 0);
    flora.rotation.x = -Math.PI / 2;
    root.add(flora);
    root.position.y = -0.22;
  } else if (modelType === 'ring-bypass') {
    // Model 5: Twin-Band Open Bypass Dual-Pearl Ring
    [-0.14, 0.14].forEach((xOff, i) => {
      const arc = new THREE.Mesh(
        new THREE.TorusGeometry(0.84, 0.055, 20, 56, Math.PI * 1.55),
        metalMat
      );
      arc.rotation.y = Math.PI / 2;
      arc.rotation.z = i === 0 ? 0.25 : -0.25;
      arc.position.x = xOff;
      root.add(arc);
    });

    const pearl1 = new THREE.Mesh(new THREE.SphereGeometry(0.32, 32, 32), resinMat);
    pearl1.position.set(-0.24, 0.92, 0.22);
    root.add(pearl1);

    const pearl2 = new THREE.Mesh(new THREE.SphereGeometry(0.26, 32, 32), resinMat);
    pearl2.position.set(0.24, 0.88, -0.2);
    root.add(pearl2);

    const flora1 = createBotanicalCluster(botanical, 0.65);
    flora1.position.copy(pearl1.position);
    root.add(flora1);

    const flora2 = createBotanicalCluster(botanical, 0.52);
    flora2.position.copy(pearl2.position);
    root.add(flora2);
    root.position.y = -0.2;
  } else if (modelType === 'ring-hex') {
    // Model 6: Geometric Hexagonal Faceted Cocktail Ring
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.075, 24, 64), metalMat);
    band.rotation.y = Math.PI / 2;
    root.add(band);

    const hexBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.42, 0.16, 6), metalMat);
    hexBezel.position.y = 0.89;
    root.add(hexBezel);

    const hexCrystal = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.5, 0.26, 6), resinMat);
    hexCrystal.position.y = 1.02;
    root.add(hexCrystal);

    const topFacet = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.46, 0.12, 6), resinMat);
    topFacet.position.y = 1.21;
    root.add(topFacet);

    const flora = createBotanicalCluster(botanical, 0.98);
    flora.position.set(0, 1.04, 0);
    flora.rotation.x = -Math.PI / 2;
    root.add(flora);
    root.position.y = -0.24;
  } else if (modelType === 'bangle') {
    // Sculpted twisted crystal cuff with twin metallic rails & embedded emerald accents
    const resinCuff = new THREE.Mesh(
      new THREE.TorusGeometry(1.06, 0.22, 36, 80, Math.PI * 1.66),
      resinMat
    );
    resinCuff.rotation.x = Math.PI / 2.25;
    resinCuff.rotation.z = -Math.PI * 0.33;
    root.add(resinCuff);

    [-0.17, 0.17].forEach((yOff) => {
      const rail = new THREE.Mesh(
        new THREE.TorusGeometry(1.06, 0.032, 16, 72, Math.PI * 1.66),
        metalMat
      );
      rail.position.y = yOff;
      rail.rotation.x = Math.PI / 2.25;
      rail.rotation.z = -Math.PI * 0.33;
      root.add(rail);
    });

    // End-cap gemstone finials
    [-0.33, 1.33].forEach((frac) => {
      const a = frac * Math.PI;
      const cap = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 1), gemMat);
      cap.position.set(Math.cos(a) * 1.06, Math.sin(a) * 0.18, Math.sin(a) * 1.02);
      root.add(cap);
    });

    for (let i = 0; i < 6; i++) {
      const angle = -Math.PI * 0.18 + (i / 5) * Math.PI * 1.32;
      const flora = createBotanicalCluster(botanical, 0.54);
      flora.position.set(Math.cos(angle) * 1.06, Math.sin(angle) * 0.15, Math.sin(angle) * 1.02);
      flora.rotation.y = -angle;
      root.add(flora);
    }
  } else if (modelType === 'earrings' || modelType === 'earrings-chandelier') {
    // Articulated chandelier drops with gem studs + framed botanical resin teardrops
    [-0.74, 0.74].forEach((xOffset) => {
      const ear = new THREE.Group();
      ear.position.set(xOffset, 0.18, 0);

      const hook = new THREE.Mesh(
        new THREE.TorusGeometry(0.16, 0.02, 14, 32, Math.PI * 1.35),
        metalMat
      );
      hook.position.y = 0.88;
      hook.rotation.z = Math.PI * 0.15;
      ear.add(hook);

      const stud = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), gemMat);
      stud.position.y = 0.72;
      ear.add(stud);

      const frame = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.022, 14, 42), metalMat);
      frame.scale.set(0.85, 1.25, 1);
      frame.position.y = 0.22;
      ear.add(frame);

      const drop = new THREE.Mesh(createTeardropGeometry(0.31, 0.82), resinMat);
      drop.position.y = 0.2;
      ear.add(drop);

      const flora = createBotanicalCluster(botanical, 0.72);
      flora.position.set(0, 0.14, 0);
      ear.add(flora);

      const subDrop = new THREE.Mesh(createTeardropGeometry(0.21, 0.58), resinMat);
      subDrop.position.y = -0.58;
      ear.add(subDrop);

      const link = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.015, 10, 20), metalMat);
      link.position.y = -0.22;
      ear.add(link);

      root.add(ear);
    });
  } else if (modelType === 'earrings-cascade') {
    // Invisible-strand multi-drop raindrop cascades
    [-0.72, 0.72].forEach((xOffset, pairIdx) => {
      const ear = new THREE.Group();
      ear.position.set(xOffset, 0.12, 0);

      const hook = new THREE.Mesh(
        new THREE.TorusGeometry(0.14, 0.018, 12, 28, Math.PI * 1.35),
        metalMat
      );
      hook.position.y = 0.96;
      hook.rotation.z = Math.PI * 0.15;
      ear.add(hook);

      const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.72, 8), resinMat);
      spine.position.y = 0.06;
      ear.add(spine);

      [
        { y: 0.68, x: 0.04, r: 0.12, h: 0.34 },
        { y: 0.32, x: -0.06, r: 0.15, h: 0.42 },
        { y: -0.08, x: 0.05, r: 0.18, h: 0.48 },
        { y: -0.54, x: 0, r: 0.24, h: 0.68 },
      ].forEach((cfg, idx) => {
        const mirrorX = pairIdx === 0 ? cfg.x : -cfg.x;
        const drop = new THREE.Mesh(createTeardropGeometry(cfg.r, cfg.h), resinMat);
        drop.position.set(mirrorX, cfg.y, (idx % 2) * 0.03);
        ear.add(drop);
      });

      const flora = createBotanicalCluster(botanical, 0.42);
      flora.position.set(0, -0.56, 0.02);
      ear.add(flora);

      root.add(ear);
    });
  } else if (modelType === 'earrings-pearl-flora') {
    // French hook + luminous freshwater pearl + clear botanical teardrop
    const pearlMat = new THREE.MeshPhysicalMaterial({
      color: 0xfcf8f0,
      roughness: 0.18,
      metalness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      sheen: 0.7,
    });
    [-0.72, 0.72].forEach((xOffset) => {
      const ear = new THREE.Group();
      ear.position.set(xOffset, 0.16, 0);

      const hook = new THREE.Mesh(
        new THREE.TorusGeometry(0.16, 0.02, 14, 32, Math.PI * 1.4),
        metalMat
      );
      hook.position.y = 0.9;
      hook.rotation.z = Math.PI * 0.15;
      ear.add(hook);

      const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 24), pearlMat);
      pearl.position.y = 0.58;
      ear.add(pearl);

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.08, 16), metalMat);
      cap.position.y = 0.36;
      ear.add(cap);

      const drop = new THREE.Mesh(createTeardropGeometry(0.32, 0.88), resinMat);
      drop.position.y = -0.18;
      ear.add(drop);

      const flora = createBotanicalCluster(botanical, 0.72);
      flora.position.set(0, -0.22, 0);
      ear.add(flora);

      root.add(ear);
    });
  } else if (modelType === 'earrings-fern-teardrop') {
    // Emerald-cut gem top stud + gold-rimmed oval-teardrop botanical cabochon
    [-0.72, 0.72].forEach((xOffset) => {
      const ear = new THREE.Group();
      ear.position.set(xOffset, 0.12, 0);

      const topFrame = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 0.08), metalMat);
      topFrame.position.y = 0.78;
      ear.add(topFrame);

      const topGem = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.12), gemMat);
      topGem.position.y = 0.78;
      ear.add(topGem);

      const link = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.016, 10, 20), metalMat);
      link.position.y = 0.52;
      ear.add(link);

      const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.03, 16, 48), metalMat);
      bezel.scale.set(0.84, 1.32, 1);
      bezel.position.y = -0.02;
      ear.add(bezel);

      const drop = new THREE.Mesh(createTeardropGeometry(0.34, 0.96), resinMat);
      drop.scale.z = 0.7;
      drop.position.y = -0.02;
      ear.add(drop);

      const flora = createBotanicalCluster(botanical, 0.82);
      flora.position.set(0, -0.05, 0.01);
      ear.add(flora);

      root.add(ear);
    });
  } else if (modelType === 'earrings-crescent-hoop') {
    // Open sculpted huggie hoops + suspended oval pressed-flora medallions
    [-0.74, 0.74].forEach((xOffset) => {
      const ear = new THREE.Group();
      ear.position.set(xOffset, 0.18, 0);

      const hoop = new THREE.Mesh(
        new THREE.TorusGeometry(0.32, 0.048, 18, 48, Math.PI * 1.55),
        metalMat
      );
      hoop.position.y = 0.56;
      hoop.rotation.y = Math.PI * 0.22;
      hoop.rotation.z = Math.PI * 0.72;
      ear.add(hoop);

      const bail = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.016, 12, 24), metalMat);
      bail.position.y = 0.18;
      ear.add(bail);

      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.026, 16, 42), metalMat);
      rim.scale.set(0.88, 1.18, 1);
      rim.position.y = -0.24;
      ear.add(rim);

      const medallion = new THREE.Mesh(new THREE.SphereGeometry(0.28, 32, 24), resinMat);
      medallion.scale.set(0.88, 1.16, 0.45);
      medallion.position.y = -0.24;
      ear.add(medallion);

      const flora = createBotanicalCluster(botanical, 0.68);
      flora.position.set(0, -0.24, 0.01);
      ear.add(flora);

      root.add(ear);
    });
  } else if (modelType === 'earrings-gold-threader') {
    // Slender architectural gold threader bars + elongated amber-glass teardrops
    [-0.7, 0.7].forEach((xOffset) => {
      const ear = new THREE.Group();
      ear.position.set(xOffset, 0.12, 0);

      const arc = new THREE.Mesh(
        new THREE.TorusGeometry(0.11, 0.018, 12, 28, Math.PI),
        metalMat
      );
      arc.position.y = 0.98;
      ear.add(arc);

      const frontBar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.96, 12), metalMat);
      frontBar.position.set(0, 0.5, 0.11);
      ear.add(frontBar);

      const backThread = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.72, 10), metalMat);
      backThread.position.set(0, 0.62, -0.11);
      ear.add(backThread);

      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.075, 0.1, 16), metalMat);
      collar.position.set(0, 0.02, 0.11);
      ear.add(collar);

      const drop = new THREE.Mesh(createTeardropGeometry(0.24, 0.88), resinMat);
      drop.position.set(0, -0.44, 0.11);
      ear.add(drop);

      const flora = createBotanicalCluster(botanical, 0.55);
      flora.position.set(0, -0.48, 0.11);
      ear.add(flora);

      root.add(ear);
    });
  } else if (modelType === 'earrings-marquise') {
    // Sparkling pavilion stud + faceted icy marquise prism resin drops
    [-0.72, 0.72].forEach((xOffset) => {
      const ear = new THREE.Group();
      ear.position.set(xOffset, 0.14, 0);

      const stud = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), gemMat);
      stud.scale.set(0.85, 1.35, 0.85);
      stud.position.y = 0.84;
      ear.add(stud);

      const link = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.016, 10, 20), metalMat);
      link.position.y = 0.58;
      ear.add(link);

      const prism = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), resinMat);
      prism.scale.set(0.68, 1.85, 0.48);
      prism.position.y = -0.08;
      ear.add(prism);

      const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.02, 14, 42), metalMat);
      bezel.scale.set(0.66, 1.68, 1);
      bezel.position.y = -0.08;
      ear.add(bezel);

      const flora = createBotanicalCluster(botanical, 0.58);
      flora.position.set(0, -0.08, 0);
      ear.add(flora);

      root.add(ear);
    });
  } else if (modelType === 'earrings-blossom-tassel') {
    // Floral gold-rimmed stud dropping 3 graduated chain filaments + tiny dew drops
    [-0.75, 0.75].forEach((xOffset) => {
      const ear = new THREE.Group();
      ear.position.set(xOffset, 0.18, 0);

      const flowerMedallion = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.09, 24), resinMat);
      flowerMedallion.rotation.x = Math.PI / 2;
      flowerMedallion.position.y = 0.68;
      ear.add(flowerMedallion);

      const flowerRim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.024, 14, 36), metalMat);
      flowerRim.position.y = 0.68;
      ear.add(flowerRim);

      const flora = createBotanicalCluster(botanical, 0.62);
      flora.position.set(0, 0.68, 0.02);
      ear.add(flora);

      [
        { x: -0.17, len: 0.75, r: 0.1, h: 0.3 },
        { x: 0, len: 1.05, r: 0.13, h: 0.38 },
        { x: 0.17, len: 0.75, r: 0.1, h: 0.3 },
      ].forEach((tassel) => {
        const strand = new THREE.Mesh(
          new THREE.CylinderGeometry(0.01, 0.01, tassel.len, 8),
          metalMat
        );
        strand.position.set(tassel.x, 0.44 - tassel.len / 2, 0);
        ear.add(strand);

        const drop = new THREE.Mesh(createTeardropGeometry(tassel.r, tassel.h), resinMat);
        drop.position.set(tassel.x, 0.44 - tassel.len - 0.12, 0);
        ear.add(drop);
      });

      root.add(ear);
    });
  } else if (modelType === 'necklace') {
    // Waterfall multi-strand dewdrop collar with alternating gemstone cabochons
    const strand1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.16, 0.02, 12, 64, Math.PI * 1.12),
      metalMat
    );
    strand1.rotation.z = Math.PI * 0.94;
    strand1.position.y = 0.56;
    root.add(strand1);

    const strand2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.4, 0.014, 12, 64, Math.PI * 0.96),
      metalMat
    );
    strand2.rotation.z = Math.PI * 1.02;
    strand2.position.y = 0.42;
    root.add(strand2);

    const dropAngles = [-1.02, -0.76, -0.5, -0.24, 0, 0.24, 0.5, 0.76, 1.02];
    dropAngles.forEach((a, idx) => {
      const isCenter = idx === 4;
      const scale = isCenter ? 1.22 : 0.68 + (1 - Math.abs(a)) * 0.25;
      const drop = new THREE.Mesh(createTeardropGeometry(0.18 * scale, 0.5 * scale), resinMat);
      const x = Math.sin(a) * 1.12;
      const y = 0.52 - Math.cos(a) * 1.14;
      drop.position.set(x, y, 0.04);
      root.add(drop);

      if (idx % 2 === 0) {
        const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.055 * scale, 0), gemMat);
        gem.position.set(x, y + 0.22 * scale, 0.05);
        root.add(gem);
      }
      if (idx >= 3 && idx <= 5) {
        const flora = createBotanicalCluster(botanical, 0.4 * scale);
        flora.position.set(x, y - 0.02, 0.04);
        root.add(flora);
      }
    });
  } else {
    // Default 'pendant': Celestial Teardrop Medallion with rope bezel + accent gem
    const chainCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.18, 1.48, -0.25),
      new THREE.Vector3(-0.5, 0.96, -0.05),
      new THREE.Vector3(0, 0.76, 0),
      new THREE.Vector3(0.5, 0.96, -0.05),
      new THREE.Vector3(1.18, 1.48, -0.25),
    ]);
    const chain = new THREE.Mesh(new THREE.TubeGeometry(chainCurve, 48, 0.022, 12, false), metalMat);
    root.add(chain);

    const bail = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.032, 16, 32), metalMat);
    bail.position.set(0, 0.68, 0);
    bail.rotation.y = Math.PI / 2;
    root.add(bail);

    const crownGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.1, 0), gemMat);
    crownGem.position.set(0, 0.54, 0.08);
    root.add(crownGem);

    const bezelRing = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.034, 18, 56), metalMat);
    bezelRing.scale.set(0.9, 1.2, 1);
    bezelRing.position.y = -0.08;
    root.add(bezelRing);

    const dropGeo = createTeardropGeometry(0.57, 1.44);
    dropGeo.scale(1, 1, 0.64);
    const pendant = new THREE.Mesh(dropGeo, resinMat);
    pendant.position.y = -0.06;
    root.add(pendant);

    const flora = createBotanicalCluster(botanical, 1.32);
    flora.position.set(0, -0.1, 0.02);
    root.add(flora);
  }

  return root;
}

export default function Jewel3DViewer({
  modelType = 'pendant',
  finish = '18K Gold Plated',
  botanicalTheme = 'forget-me-not',
  lighting = 'emerald',
  autoRotate = true,
  heightClass = 'h-[340px] sm:h-[420px]',
  showControls = true,
}) {
  const containerRef = useRef(null);
  const [activeLight, setActiveLight] = useState(lighting);
  const [rotating, setRotating] = useState(autoRotate);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    setActiveLight(lighting);
  }, [lighting]);

  useEffect(() => {
    setRotating(autoRotate);
  }, [autoRotate]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    let envTarget;
    let frameId;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const lightPreset = LIGHTING_PRESETS[activeLight] || LIGHTING_PRESETS.emerald;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(lightPreset.bg);

    envTarget = createStudioEnvTexture(renderer);
    scene.environment = envTarget.texture;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 4.15);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.1;
    controls.maxDistance = 6.2;
    controls.autoRotate = rotating;
    controls.autoRotateSpeed = 1.45;

    scene.add(new THREE.AmbientLight(lightPreset.ambient, lightPreset.ambientIntensity));

    const keyLight = new THREE.DirectionalLight(lightPreset.keyColor, lightPreset.keyIntensity);
    keyLight.position.set(3.5, 4.5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(lightPreset.rimColor, lightPreset.rimIntensity);
    rimLight.position.set(-4, -1.5, -3);
    scene.add(rimLight);

    const metalCfg = METAL_CONFIGS[finish] || METAL_CONFIGS['18K Gold Plated'];
    const metalMat = new THREE.MeshStandardMaterial({
      color: metalCfg.color,
      metalness: metalCfg.metalness,
      roughness: metalCfg.roughness,
      envMapIntensity: 1.55,
    });

    const botCfg = BOTANICAL_CONFIGS[botanicalTheme] || BOTANICAL_CONFIGS['forget-me-not'];
    const resinMat = new THREE.MeshPhysicalMaterial({
      color: botCfg.resinTint,
      metalness: 0,
      roughness: 0.04,
      transmission: 0.92,
      thickness: 0.9,
      ior: 1.55,
      iridescence: 0.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      transparent: true,
      opacity: 0.96,
      envMapIntensity: 1.6,
    });

    const gemMat = new THREE.MeshPhysicalMaterial({
      color: botCfg.gemColor,
      metalness: 0.08,
      roughness: 0.05,
      transmission: 0.55,
      ior: 1.72,
      clearcoat: 1.0,
      envMapIntensity: 1.8,
    });

    const jewelGroup = buildJewelleryMesh({
      modelType,
      metalMat,
      resinMat,
      gemMat,
      botanical: botCfg,
    });
    scene.add(jewelGroup);

    // Subtle orbiting golden stardust motes
    const moteGeo = new THREE.SphereGeometry(0.016, 8, 8);
    const moteMat = new THREE.MeshBasicMaterial({ color: 0xe6bf67 });
    const motesGroup = new THREE.Group();
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const mote = new THREE.Mesh(moteGeo, moteMat);
      mote.position.set(
        Math.cos(a) * (1.45 + (i % 3) * 0.25),
        Math.sin(i * 1.7) * 0.85,
        Math.sin(a) * (1.45 + (i % 3) * 0.25)
      );
      motesGroup.add(mote);
    }
    scene.add(motesGroup);

    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      jewelGroup.position.y = Math.sin(t * 1.4) * 0.04;
      motesGroup.rotation.y = t * 0.18;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      [jewelGroup, motesGroup].forEach((grp) => {
        grp.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material.dispose();
          }
        });
      });
      envTarget?.dispose();
      renderer.dispose();
    };
  }, [modelType, finish, botanicalTheme, activeLight, rotating]);

  if (webglError) {
    return (
      <div
        className={`w-full ${heightClass} rounded-lg bg-surface-container flex flex-col items-center justify-center p-6 text-center gap-2`}
      >
        <span className="material-symbols-outlined text-primary text-[36px]">view_in_ar</span>
        <p className="font-title-editorial text-title-editorial text-on-surface">
          3D Preview Unavailable
        </p>
        <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
          Switch to Photo Gallery to inspect this piece.
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full rounded-lg overflow-hidden bg-surface-container shadow-md">
      <div ref={containerRef} className={`w-full ${heightClass} cursor-grab active:cursor-grabbing`} />

      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-surface/85 backdrop-blur-md shadow-sm flex items-center gap-1.5 pointer-events-none">
        <span className="material-symbols-outlined text-primary text-[16px]">3d_rotation</span>
        <span className="font-label-micro text-label-micro uppercase tracking-widest text-on-surface font-semibold">
          3D Atelier • Drag &amp; Zoom
        </span>
      </div>

      {showControls && (
        <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2 pointer-events-none">
          <div className="flex items-center gap-1 bg-surface/85 backdrop-blur-md p-1 rounded-full shadow-sm pointer-events-auto">
            {[
              { id: 'emerald', label: 'Emerald' },
              { id: 'amber', label: 'Amber' },
              { id: 'nocturnal', label: 'Nocturnal' },
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setActiveLight(mode.id)}
                className={`px-2.5 py-1 rounded-full font-label-micro text-[10px] uppercase tracking-wider transition-all ${
                  activeLight === mode.id
                    ? 'bg-inverse-surface text-inverse-on-surface'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setRotating((r) => !r)}
            className="px-3 py-1.5 rounded-full bg-surface/85 backdrop-blur-md text-on-surface font-label-micro text-[10px] uppercase tracking-wider shadow-sm flex items-center gap-1 pointer-events-auto hover:bg-surface"
          >
            <span className="material-symbols-outlined text-[14px] text-primary">
              {rotating ? 'pause' : 'play_arrow'}
            </span>
            <span>{rotating ? 'Spinning' : 'Rotate'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
