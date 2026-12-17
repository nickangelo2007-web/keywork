(() => {
  const ORANGE = 16225309;
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const STEPS = [ {
    label: "In de trolley",
    title: "In de trolley",
    desc: "De lightbox zit opgevouwen in de trolley, samen met de steunstang en de doeken.",
    target: {
      out: 0,
      bag: 1,
      lid: 0,
      u: 0,
      pole: 0,
      feet: 0,
      raise: 1,
      flip: 0,
      fabF: 0,
      fabB: 0,
      shoe: 0,
      light: 0
    },
    cam: {
      yaw: .55,
      pitch: .45,
      r: 1.9,
      t: [ -1.55, .05, .55 ]
    }
  }, {
    label: "Tas openen",
    title: "Tas openen",
    desc: "Leg de trolley plat neer, open de rits rondom en klap de deksel open.",
    target: {
      out: 0,
      bag: 1,
      lid: 1,
      u: 0,
      pole: 0,
      feet: 0,
      raise: 1,
      flip: 0,
      fabF: 0,
      fabB: 0,
      shoe: 0,
      light: 0
    },
    cam: {
      yaw: .4,
      pitch: .75,
      r: 2.2,
      t: [ -1.5, .05, .4 ]
    },
    dur: 2400
  }, {
    label: "Uitpakken",
    title: "Uit de trolley halen",
    desc: "Haal het opgevouwen frame uit het schuim en zet het rechtop op de grond.",
    target: {
      out: 1,
      bag: 1,
      lid: 1,
      u: 0,
      pole: 0,
      feet: 0,
      raise: 1,
      flip: 0,
      fabF: 0,
      fabB: 0,
      shoe: 0,
      light: 0
    },
    cam: {
      yaw: .4,
      pitch: .38,
      r: 4,
      t: [ -.7, .3, 0 ]
    },
    dur: 2600
  }, {
    label: "Voeten",
    title: "Voeten uitdraaien",
    desc: "Draai de voeten onder het onderprofiel haaks op het frame, zodat het stevig staat.",
    target: {
      out: 1,
      bag: 0,
      lid: 1,
      u: 0,
      pole: 0,
      feet: 1,
      raise: 1,
      flip: 0,
      fabF: 0,
      fabB: 0,
      shoe: 0,
      light: 0
    },
    cam: {
      yaw: .7,
      pitch: .38,
      r: 1.25,
      t: [ .3, .05, 0 ]
    },
    dur: 2600
  }, {
    label: "Uitvouwen",
    title: "Frame uitvouwen",
    desc: "Trek het bovenprofiel omhoog: het frame klapt als een Z naar boven open tot 1 bij 2 meter. Houd het in balans.",
    target: {
      out: 1,
      bag: 0,
      lid: 1,
      u: 1,
      pole: 0,
      feet: 1,
      raise: 1,
      flip: 0,
      fabF: 0,
      fabB: 0,
      shoe: 0,
      light: 0
    },
    cam: {
      yaw: .25,
      pitch: .15,
      r: 5,
      t: [ 0, 1, 0 ]
    },
    dur: 6500,
    fastStart: true
  }, {
    label: "Steunstang",
    title: "Steunstang plaatsen",
    desc: "Leg de steunstang in de U-houder van het scharnier.",
    target: {
      out: 1,
      bag: 0,
      lid: 1,
      u: 1,
      pole: 1,
      feet: 1,
      raise: 1,
      flip: 0,
      fabF: 0,
      fabB: 0,
      shoe: 0,
      light: 0
    },
    cam: {
      yaw: .45,
      pitch: .15,
      r: 4.8,
      t: [ 0, 1, 0 ]
    }
  }, {
    label: "Voeten in",
    title: "Voeten indraaien",
    desc: "Draai beide voeten terug, zodat ze in lijn met het onderprofiel liggen.",
    target: {
      out: 1,
      bag: 0,
      lid: 1,
      u: 1,
      pole: 1,
      feet: 0,
      raise: 1,
      flip: 0,
      fabF: 0,
      fabB: 0,
      shoe: 0,
      light: 0
    },
    cam: {
      yaw: .7,
      pitch: .38,
      r: 1.25,
      t: [ .3, .05, 0 ]
    },
    dur: 2600
  }, {
    label: "Neerleggen",
    title: "Frame neerleggen",
    desc: "Leg het frame met de voorkant naar boven neer. Op een tafel werkt het het makkelijkst.",
    target: {
      out: 1,
      bag: 0,
      lid: 1,
      u: 1,
      pole: 1,
      feet: 0,
      raise: 0,
      flip: 0,
      fabF: 0,
      fabB: 0,
      shoe: 0,
      light: 0
    },
    cam: {
      yaw: .55,
      pitch: .75,
      r: 4.2,
      t: [ 0, .1, -1 ]
    },
    dur: 3200
  }, {
    label: "Hoeken",
    title: "Print: eerst de hoeken",
    desc: "Leg de print op het frame en druk eerst bij de vier hoeken de witte strip aan de binnenkant van het doek in de goot.",
    target: {
      out: 1,
      bag: 0,
      lid: 1,
      u: 1,
      pole: 1,
      feet: 0,
      raise: 0,
      flip: 0,
      fabF: .55,
      fabB: 0,
      shoe: 0,
      light: 0
    },
    cam: {
      yaw: .8,
      pitch: .36,
      r: .36,
      t: [ .45, .085, -.06 ]
    },
    dur: 4500
  }, {
    label: "Randen",
    title: "Print: dan de randen",
    desc: "Druk daarna de strip rondom in de goot. Let op: aan het einde heb je veel kracht nodig. Leg het frame op een tafel en zet het tegen je heup of buik, of zet je schoen ertegen.",
    target: {
      out: 1,
      bag: 0,
      lid: 1,
      u: 1,
      pole: 1,
      feet: 0,
      raise: 0,
      flip: 0,
      fabF: 1,
      fabB: 0,
      shoe: 1,
      light: 0
    },
    cam: {
      yaw: 2.3,
      pitch: .33,
      r: .6,
      t: [ .05, .03, -2.06 ]
    },
    dur: 9e3,
    stage: {
      fabF: [ 0, .65 ],
      topEdge: [ .3, .65 ]
    },
    shoeKeys: [ [ 0, 0 ], [ .3, .5 ], [ .86, .5 ], [ 1, 1 ] ]
  }, {
    label: "Omdraaien",
    title: "Frame omdraaien",
    desc: "Draai het frame om, zodat de achterkant boven ligt.",
    target: {
      out: 1,
      bag: 0,
      lid: 1,
      u: 1,
      pole: 1,
      feet: 0,
      raise: 0,
      flip: 1,
      fabF: 1,
      fabB: 0,
      shoe: 1,
      light: 0
    },
    cam: {
      yaw: .35,
      pitch: .8,
      r: 3.8,
      t: [ 0, .2, -1 ]
    },
    dur: 3e3
  }, {
    label: "Achterkant",
    title: "Doek aan de achterkant",
    desc: "Plaats het doek voor de achterkant op dezelfde manier: eerst de vier hoeken, dan de randen rondom. Dat kan een tweede print zijn of een donker doek.",
    target: {
      out: 1,
      bag: 0,
      lid: 1,
      u: 1,
      pole: 1,
      feet: 0,
      raise: 0,
      flip: 1,
      fabF: 1,
      fabB: 1,
      shoe: 1,
      light: 0
    },
    cam: {
      yaw: .25,
      pitch: 1,
      r: 3.4,
      t: [ 0, .05, -1 ]
    },
    dur: 6500
  }, {
    label: "Rechtop",
    title: "Rechtop zetten",
    desc: "Zet het frame weer rechtop. Houd het vast, de voeten staan nog in lijn met het profiel.",
    target: {
      out: 1,
      bag: 0,
      lid: 1,
      u: 1,
      pole: 1,
      feet: 0,
      raise: 1,
      flip: 1,
      fabF: 1,
      fabB: 1,
      shoe: 1,
      light: 0
    },
    cam: {
      yaw: Math.PI + .5,
      pitch: .14,
      r: 5,
      t: [ 0, 1, 0 ]
    },
    dur: 3200
  }, {
    label: "Voeten uit",
    title: "Voeten uitdraaien",
    desc: "Draai beide voeten haaks op het frame, zodat het stevig staat.",
    target: {
      out: 1,
      bag: 0,
      lid: 1,
      u: 1,
      pole: 1,
      feet: 1,
      raise: 1,
      flip: 1,
      fabF: 1,
      fabB: 1,
      shoe: 1,
      light: 0
    },
    cam: {
      yaw: Math.PI + .7,
      pitch: .38,
      r: 1.3,
      t: [ .3, .05, 0 ]
    },
    dur: 2600
  }, {
    label: "Stroom",
    title: "Stroom aan",
    desc: "Steek pas nu de stroomkabel in het stopcontact. De leds in het profiel laten de print oplichten.",
    target: {
      out: 1,
      bag: 0,
      lid: 1,
      u: 1,
      pole: 1,
      feet: 1,
      raise: 1,
      flip: 1,
      fabF: 1,
      fabB: 1,
      shoe: 1,
      light: 1
    },
    cam: {
      yaw: Math.PI + .12,
      pitch: .1,
      r: 4.9,
      t: [ 0, 1, 0 ]
    }
  } ];
  const stage = document.getElementById("stage");
  function fit() {
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `translate(-50%,-50%) scale(${s})`;
    const ui = Math.min(2.6, Math.max(1, .5 / s));
    stage.style.setProperty("--ui", ui);
    stage.classList.toggle("compact", ui > 1.3);
    stage.classList.toggle("tiny", ui > 2.2);
  }
  const embedded = window.self !== window.top;
  if (embedded) document.documentElement.classList.add("embed");
  addEventListener("resize", fit);
  fit();
  const canvas = document.getElementById("c");
  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setSize(1920, 1080, false);
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene;
  const camera = new THREE.PerspectiveCamera(36, 1920 / 1080, .1, 60);
  const target = new THREE.Vector3(0, .4, 0);
  const hemi = new THREE.HemisphereLight(16777215, 657930, .45);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(16777215, 1);
  key.position.set(3, 5, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, {
    left: -3,
    right: 3,
    top: 4,
    bottom: -2
  });
  scene.add(key);
  const rim = new THREE.DirectionalLight(16761466, .55);
  rim.position.set(-4, 3, -3);
  scene.add(rim);
  function radialTex(stops, size = 256) {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const x = c.getContext("2d");
    const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    stops.forEach(([o, col]) => g.addColorStop(o, col));
    x.fillStyle = g;
    x.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(c);
  }
  const floor = new THREE.Mesh(new THREE.CircleGeometry(16, 96), new THREE.MeshStandardMaterial({
    color: 328966,
    roughness: .7,
    metalness: 0,
    transparent: true,
    opacity: .84,
    alphaMap: radialTex([ [ 0, "#fff" ], [ .55, "#fff" ], [ 1, "#000" ] ])
  }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  function domeTexture() {
    const w = 2048, h = 1024, P = 256, s = .75;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const x = c.getContext("2d");
    x.fillStyle = "#121212";
    x.fillRect(0, 0, w, h);
    x.save();
    x.setTransform(1, 0, -s, 1, 0, 0);
    for (let k = -2; k < w / P + Math.ceil(h * s / P) + 2; k++) {
      const x0 = k * P;
      const g = x.createLinearGradient(x0, 0, x0 + P, 0);
      g.addColorStop(0, "#121212");
      g.addColorStop(.42, "#1d1d1d");
      g.addColorStop(.7, "#2a2a2a");
      g.addColorStop(.705, "#171717");
      g.addColorStop(.85, "#1e1e1e");
      g.addColorStop(1, "#121212");
      x.fillStyle = g;
      x.fillRect(x0, 0, P, h);
    }
    x.restore();
    const v = x.createLinearGradient(0, 0, 0, h);
    v.addColorStop(0, "rgba(0,0,0,.75)");
    v.addColorStop(.45, "rgba(0,0,0,.15)");
    v.addColorStop(.85, "rgba(0,0,0,0)");
    v.addColorStop(1, "rgba(0,0,0,.35)");
    x.fillStyle = v;
    x.fillRect(0, 0, w, h);
    const t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    t.wrapS = THREE.RepeatWrapping;
    t.anisotropy = 8;
    return t;
  }
  const floorGlow = new THREE.Mesh(new THREE.PlaneGeometry(4, 3.4), new THREE.MeshBasicMaterial({
    map: radialTex([ [ 0, "rgba(255,255,255,1)" ], [ .35, "rgba(255,220,180,.45)" ], [ 1, "rgba(247,148,29,0)" ] ]),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  }));
  floorGlow.rotation.x = -Math.PI / 2;
  floorGlow.position.set(0, .004, 0);
  scene.add(floorGlow);
  const TROLLEY = V(-1.55, 0, .55);
  const bagMats = [];
  const trolley = new THREE.Group;
  trolley.position.copy(TROLLEY);
  scene.add(trolley);
  const lidHinge = new THREE.Group, hingeStrip = new THREE.Mesh;
  (() => {
    const L = 1.22, B = .22, R = .045, HB = .126, HL = .014;
    const fabric = new THREE.MeshStandardMaterial({
      color: 65793,
      roughness: .92,
      metalness: 0,
      transparent: true,
      opacity: 1
    });
    bagMats.push(fabric);
    const lining = new THREE.MeshStandardMaterial({
      color: 263173,
      roughness: 1,
      transparent: true,
      opacity: 1
    });
    bagMats.push(lining);
    const trim = new THREE.MeshStandardMaterial({
      color: 657931,
      roughness: .6,
      metalness: .2,
      transparent: true,
      opacity: 1
    });
    bagMats.push(trim);
    const rr = (w, h, r) => {
      const sh = new THREE.Shape, x = -w / 2, y = -h / 2;
      sh.moveTo(x + r, y);
      sh.lineTo(x + w - r, y);
      sh.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
      sh.lineTo(x + w, y + h - r);
      sh.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
      sh.lineTo(x + r, y + h);
      sh.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
      sh.lineTo(x, y + r);
      sh.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
      return sh;
    };
    const slab = (w, h, r, t, bev) => {
      const g = new THREE.ExtrudeGeometry(rr(w, h, r), {
        depth: t,
        bevelEnabled: true,
        bevelThickness: bev,
        bevelSize: bev,
        bevelSegments: 4,
        curveSegments: 16
      });
      g.rotateX(-Math.PI / 2);
      return g;
    };
    const ringShape = (w, h, r, t) => {
      const sh = rr(w, h, r);
      sh.holes.push(rr(w - 2 * t, h - 2 * t, Math.max(r - t, .01)));
      return sh;
    };
    const wallGeo = (w, h, r, t, ht) => {
      const g = new THREE.ExtrudeGeometry(ringShape(w, h, r, t), {
        depth: ht,
        bevelEnabled: false,
        curveSegments: 16
      });
      g.rotateX(-Math.PI / 2);
      return g;
    };
    const bottom = new THREE.Mesh(slab(L - .03, B - .03, R - .015, .012, .015), fabric);
    bottom.position.y = .015;
    bottom.castShadow = true;
    trolley.add(bottom);
    const wall = new THREE.Mesh(wallGeo(L, B, R, .012, HB - .008), fabric);
    wall.position.y = .008;
    wall.castShadow = true;
    trolley.add(wall);
    const fc = document.createElement("canvas");
    fc.width = 512;
    fc.height = 128;
    const fx = fc.getContext("2d");
    fx.fillStyle = "#4a4a4c";
    fx.fillRect(0, 0, 512, 128);
    for (let i = 0; i < 6e3; i++) {
      fx.fillStyle = Math.random() < .5 ? "rgba(0,0,0,.25)" : "rgba(255,255,255,.05)";
      fx.fillRect(Math.random() * 512, Math.random() * 128, 2, 2);
    }
    const ft = new THREE.CanvasTexture(fc);
    ft.encoding = THREE.sRGBEncoding;
    ft.wrapS = ft.wrapT = THREE.RepeatWrapping;
    ft.repeat.set(3, 1);
    const foamMat = new THREE.MeshStandardMaterial({
      map: ft,
      roughness: 1,
      transparent: true,
      opacity: 1
    });
    bagMats.push(foamMat);
    const foam = new THREE.Mesh(new THREE.ShapeGeometry(rr(L - .05, B - .05, R - .03), 24), foamMat);
    foam.rotation.x = -Math.PI / 2;
    foam.position.y = .03;
    {
      const uv = foam.geometry.attributes.uv, pos = foam.geometry.attributes.position;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / (L - .05) + .5, pos.getY(i) / (B - .05) + .5);
      uv.needsUpdate = true;
    }
    trolley.add(foam);
    const foamWall = new THREE.Mesh(wallGeo(L - .024, B - .024, R - .012, .014, HB - .035), foamMat);
    foamWall.position.y = .03;
    trolley.add(foamWall);
    {
      const BARS = [ [ -.54, .493, .004, .025 ], [ -.54, .46, -.081, -.06 ], [ -.54, -.52, -.08, .024 ], [ -.503, -.478, -.02, -.008 ], [ -.503, .54, -.041, -.008 ], [ -.492, .46, -.061, -.04 ], [ -.46, .54, .034, .065 ], [ -.46, -.405, .024, .065 ], [ -.46, .492, .024, .045 ], [ -.451, -.049, .066, .078 ], [ .129, .531, .066, .078 ], [ .405, .46, -.081, -.04 ], [ .463, .492, .004, .045 ], [ .485, .54, -.041, -.02 ], [ .485, .54, .044, .065 ], [ .52, .54, -.04, .064 ] ];
      const PAD = .005, HANDS = [ [ -.35, -.25, .06, .09 ], [ .25, .35, .06, .09 ] ], HX = -.563, HZ = .05, HR = .018;
      const IX = (L - .05) / 2, IZ = (B - .05) / 2, C = .0025, NX = Math.round(2 * IX / C), NZ = Math.round(2 * IZ / C), Y1 = .116, Y0 = .03;
      const inBar = (x, z) => BARS.some(r => x > r[0] - PAD && x < r[1] + PAD && z > r[2] - PAD && z < r[3] + PAD) || HANDS.some(r => x > r[0] && x < r[1] && z > r[2] && z < r[3]);
      const inHole = (x, z) => Math.hypot(x - HX, z - HZ) < HR;
      const cx = i => -IX + (i + .5) * C, cz = j => -IZ + (j + .5) * C;
      const free = [];
      for (let j = 0; j < NZ; j++) {
        free.push([]);
        for (let i = 0; i < NX; i++) {
          const x = cx(i), z = cz(j);
          free[j].push(!(inBar(x, z) || inHole(x, z)));
        }
      }
      const isPit = (i, j) => i >= 0 && j >= 0 && i < NX && j < NZ && !free[j][i] && !inHole(cx(i), cz(j));
      const tp = [], tu = [], wp = [];
      const quad = (arr, a, b, c, d) => arr.push(...a, ...b, ...c, ...a, ...c, ...d);
      for (let j = 0; j < NZ; j++) {
        let i = 0;
        while (i < NX) {
          if (!free[j][i]) {
            i++;
            continue;
          }
          let k = i;
          while (k < NX && free[j][k]) k++;
          const x0 = -IX + i * C, x1 = -IX + k * C, z0 = -IZ + j * C, z1 = z0 + C;
          quad(tp, [ x0, Y1, z1 ], [ x1, Y1, z1 ], [ x1, Y1, z0 ], [ x0, Y1, z0 ]);
          [ [ x0, z1 ], [ x1, z1 ], [ x1, z0 ], [ x0, z0 ], [ x0, z1 ], [ x1, z0 ] ].forEach(([x, z]) => tu.push(x / (2 * IX) + .5, z / (2 * IZ) + .5));
          i = k;
        }
      }
      for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
        if (!free[j][i]) continue;
        const x0 = -IX + i * C, x1 = x0 + C, z0 = -IZ + j * C, z1 = z0 + C;
        if (isPit(i + 1, j)) quad(wp, [ x1, Y1, z0 ], [ x1, Y1, z1 ], [ x1, Y0, z1 ], [ x1, Y0, z0 ]);
        if (isPit(i - 1, j)) quad(wp, [ x0, Y1, z1 ], [ x0, Y1, z0 ], [ x0, Y0, z0 ], [ x0, Y0, z1 ]);
        if (isPit(i, j + 1)) quad(wp, [ x1, Y1, z1 ], [ x0, Y1, z1 ], [ x0, Y0, z1 ], [ x1, Y0, z1 ]);
        if (isPit(i, j - 1)) quad(wp, [ x0, Y1, z0 ], [ x1, Y1, z0 ], [ x1, Y0, z0 ], [ x0, Y0, z0 ]);
      }
      const tg = new THREE.BufferGeometry;
      tg.setAttribute("position", new THREE.Float32BufferAttribute(tp, 3));
      tg.setAttribute("uv", new THREE.Float32BufferAttribute(tu, 2));
      tg.computeVertexNormals();
      trolley.add(new THREE.Mesh(tg, foamMat));
      const pitMat = new THREE.MeshStandardMaterial({
        color: 2763308,
        roughness: 1,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 1
      });
      bagMats.push(pitMat);
      const wg = new THREE.BufferGeometry;
      wg.setAttribute("position", new THREE.Float32BufferAttribute(wp, 3));
      wg.computeVertexNormals();
      trolley.add(new THREE.Mesh(wg, pitMat));
      const floorMat = new THREE.MeshStandardMaterial({
        map: ft,
        color: 10132122,
        roughness: 1,
        transparent: true,
        opacity: 1
      });
      bagMats.push(floorMat);
      const pf = new THREE.Mesh(new THREE.PlaneGeometry(2 * IX, 2 * IZ), floorMat);
      pf.rotation.x = -Math.PI / 2;
      pf.position.y = Y0 + 5e-4;
      trolley.add(pf);
      const gw = new THREE.Mesh(new THREE.CylinderGeometry(HR, HR, Y1 - Y0, 32, 1, true), pitMat);
      gw.position.set(HX, (Y1 + Y0) / 2, HZ);
      trolley.add(gw);
      const holeMat = new THREE.MeshStandardMaterial({
        color: 328965,
        roughness: 1,
        transparent: true,
        opacity: 1
      });
      bagMats.push(holeMat);
      const gb = new THREE.Mesh(new THREE.CircleGeometry(HR, 32), holeMat);
      gb.rotation.x = -Math.PI / 2;
      gb.position.set(HX, Y0 + .001, HZ);
      trolley.add(gb);
    }
    const zip = new THREE.Mesh(new THREE.TorusGeometry(1, .004, 6, 4), trim);
    zip.visible = false;
    trolley.add(zip);
    const ring = (y, gs = -1) => {
      const all = rr(L - .004, B - .004, R - .002).getSpacedPoints(400).slice(0, -1).map(p => new THREE.Vector3(p.x, y, -p.y));
      const gap = v => gs * v.z > B / 2 - .004 - 5e-4 && Math.abs(v.x) < L / 2 - R;
      let k = all.findIndex(v => gap(v));
      while (gap(all[k])) k = (k + 1) % all.length;
      const pts = [];
      for (let i = 0; i < all.length; i++) {
        const v = all[(k + i) % all.length];
        if (gap(v)) break;
        pts.push(v);
      }
      const ZW = .011, pos = [], uv = [], idx = [];
      let dist = 0;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i], q = pts[Math.min(i + 1, pts.length - 1)], o = pts[Math.max(i - 1, 0)];
        const t = q.clone().sub(o).setY(0).normalize(), n = V(-t.z, 0, t.x);
        if (i) dist += p.distanceTo(pts[i - 1]);
        const b = p.clone().addScaledVector(n, .0035);
        pos.push(b.x, b.y - ZW / 2, b.z, b.x, b.y + ZW / 2, b.z);
        uv.push(dist / .004, 0, dist / .004, 1);
        if (i) {
          const a0 = (i - 1) * 2;
          idx.push(a0, a0 + 2, a0 + 1, a0 + 1, a0 + 2, a0 + 3);
        }
      }
      const gz = new THREE.BufferGeometry;
      gz.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      gz.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      gz.setIndex(idx);
      gz.computeVertexNormals();
      const g = new THREE.Group;
      const zm = new THREE.Mesh(gz, zipMat);
      g.add(zm);
      {
        const SC = .0048, step = ZIP_TILE.pitch * SC, cum = [ 0 ];
        for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
        const total = cum[cum.length - 1], n = Math.floor(total / step), im = new THREE.InstancedMesh(zipToothGeo, zipTeethMat, n), M = new THREE.Matrix4;
        let j = 0;
        for (let k = 0; k < n; k++) {
          const dd = (k + .5) * step;
          while (j < cum.length - 2 && cum[j + 1] < dd) j++;
          const a = pts[j], b = pts[j + 1], f = (dd - cum[j]) / Math.max(1e-6, cum[j + 1] - cum[j]), p = a.clone().lerp(b, f);
          const t = b.clone().sub(a).setY(0).normalize(), nn = V(-t.z, 0, t.x), up = V(0, 1, 0);
          p.addScaledVector(nn, .0035 + .0011);
          M.makeBasis(up.clone().multiplyScalar(SC), t.clone().multiplyScalar(SC), nn.clone().multiplyScalar(SC)).setPosition(p);
          im.setMatrixAt(k, M);
        }
        im.castShadow = true;
        g.add(im);
      }
      return g;
    };
    const ZIP_TILE = {
      v: [ -.2706, -.3241, .1955, -.258, -.3414, -.1832, .1004, -.3363, .1613, .1334, -.3441, -.174, .0706, -.3446, .1639, -.2723, -.3423, .1967, -.6278, -.344, -.2051, -.5259, -.3522, -.2135, -.533, -.3398, -.2135, -.5097, -.3398, -.2135, .1111, -.3436, .1776, .1102, -.3373, -.1719, .0758, -.3439, -.175, -.6172, -.3439, .205, -.632, -.3256, .2044, -.611, -.311, .1938, -.318, -.3058, .1693, -.2849, -.3144, .201, -.6095, -.3142, -.2018, -.3103, -.3106, -.1968, -.2977, -.312, -.2008, -.2725, .3429, .2009, -.0156, .2527, .1979, -.1852, .2473, .1919, -.0414, .2345, -.2038, .1831, .3191, -.1739, .241, .1128, -.1543, .157, -.0352, -.2087, .0389, .3243, .2055, .1059, .3439, -.1779, .2386, .1073, .1982, -.1203, .0763, .1989, -.1955, .0429, .1455, -.3016, -.0792, .1969, -.627, -.0708, -.1768, -.6271, .3446, -.2069, -.2631, -.0024, .2138, -.2384, .2763, .21, -.0344, .2231, .2101, -.6248, .3434, .2053, -.248, .3302, .1989, .161, -.0338, .2024, -.1864, .0732, -.2112, -.0144, .0694, -.212, -.1247, .2158, -.2064, .2156, .2537, -.21, .0125, .2899, -.1998, .112, .3438, .1819, .1387, .3325, .2067, .2146, .2688, .2081, .0388, -.0298, .1965, -.0085, .0359, .0499, .0739, .3452, -.212, .2356, .1054, -.1863, .2012, .0123, -.1993, .0614, -.0433, -.2004, -.252, -.0381, .1974, -.2391, -.0092, -.1772, -.0375, .062, -.189, -.2107, .0385, -.1937, -.288, -.0601, -.2118, -.5534, -.0869, -.0628, -.2699, -.0709, -.1939, -.5844, -.0586, -.2126, -.6169, -.0631, .2102, -.6351, -.0687, .1977, -.6428, -.0154, .2114, -.6226, -.0698, -.2037, -.6439, .2945, -.2138, -.6624, -.0146, .1875, -.6622, -.0196, -.1858, -.6644, .3148, .1912, -.6462, .3231, .2104, -.6598, .326, -.1843, -.2731, .343, -.2066, -.2295, .2832, -.2049, -.0261, .0637, .2067, .127, -.2731, .1895, .0196, -.2876, -.2078, .2322, -.3419, .1792, .1902, -.2893, -.2057, .0312, -.2966, .1859, -.2341, -.2366, .1953, -.2127, -.0762, .1997, -.1792, -.0319, -.1641, -.0716, .005, -.162, -.2397, -.2129, -.1923, .1577, -.1157, .2074, .1138, -.1266, -.2048, .2591, .0026, -.2015, .5999, .0329, -.1944, .6664, -.0338, .1778, -.219, -.1322, .2112, .263, -.0737, .2135, -.1246, -.0044, .2066, .0348, -.1769, .2173, -.2207, -.2958, .2051, -.0245, -.3423, .1899, .5661, .0219, .2092, .6403, -.3461, .2123, .0887, -.2627, -.2116, .2092, -.0876, -.2045, .6397, -.2145, -.213, .2653, -.3442, -.2124, .6232, -.3444, -.2132, .2043, -.3123, .1965, .2679, -.3428, .213, .2373, -.3428, -.1855, -.173, -.3418, .2066, -.2133, -.0914, .1944, -.132, .0069, .1624, -.0466, -.0247, .2042, .005, -.0696, .173, .0421, -.1154, .1989, -.0335, -.3439, -.2013, .0159, -.3085, -.1861, -.1849, -.3436, -.1943, -.2046, -.2997, -.212, -.1974, -.063, -.2028, -.0083, -.0575, -.1922, .0267, -.1106, -.2036, .2812, .0212, .205, .6078, .0295, .1993, .3034, .034, -.1747, .6356, .0016, -.2129, .2743, -.0066, -.2114, .6606, -.0161, .1951, .654, -.0546, .2095, .6187, .0211, -.2033, .6535, .0016, -.2012, .6518, -.3302, .2071, .6351, -.3354, .2136, .6657, -.3461, .1756, .6523, -.3461, .2043, .6445, -.0783, -.2105, .6492, -.3219, -.2086, .6656, -.0297, -.1815, .6344, -.3352, -.2132, .6513, -.3461, -.2019, .0117, -.2926, .2082, -.102, -.0048, -.212, .2327, -.0661, .1988, .2854, .2645, -.1943, -.0331, .3426, .2015, -.0367, .3161, -.205, -.1924, .3444, -.1729, -.1424, .2949, -.1957, .6627, .3428, .1838, .6586, .3162, .2061, .6622, .3091, -.1754, .3762, .2565, -.1208, -.0539, .3115, .2064, .2376, .343, -.1825, .2693, .3421, -.2126, .2492, .3108, -.1882, .2766, .273, .2075, -.1193, .2875, .1979, -.1725, .3425, .205, -.1902, .3433, .1779, -.0207, .3424, -.1887, -.0665, .2975, -.1747, -.1609, .3438, -.2111, .6508, .3428, .2062, .6431, .3428, .2112, .2548, .3422, .2037, .6642, .3428, -.1774, .6455, .3428, -.2093, .6389, .2959, -.211, .6455, .2846, -.204, .5846, .2581, .1716, .603, .2653, .2027, .2766, .2671, .197, .6021, .2586, -.1747, .4219, .2688, -.2037, .2918, .2826, -.2117 ],
      f: [ 1, 0, 5, 19, 16, 17, 17, 20, 19, 2, 3, 11, 3, 2, 10, 4, 2, 12, 16, 19, 15, 15, 19, 18, 8, 6, 18, 7, 9, 1, 7, 8, 9, 4, 10, 2, 11, 12, 2, 3, 12, 11, 13, 14, 6, 6, 14, 18, 18, 14, 15, 15, 14, 17, 16, 15, 17, 17, 14, 5, 14, 13, 5, 18, 1, 9, 18, 9, 8, 19, 1, 18, 19, 20, 1, 0, 17, 5, 20, 17, 0, 20, 0, 1, 21, 40, 75, 29, 52, 28, 26, 49, 30, 54, 26, 30, 27, 54, 41, 41, 55, 27, 47, 25, 29, 28, 52, 46, 26, 45, 49, 30, 41, 54, 33, 61, 62, 61, 65, 34, 65, 69, 70, 70, 69, 71, 35, 73, 71, 35, 71, 39, 31, 37, 36, 36, 39, 72, 36, 72, 66, 39, 36, 37, 64, 36, 66, 76, 49, 38, 28, 38, 49, 76, 37, 31, 76, 41, 49, 75, 60, 68, 60, 75, 42, 44, 43, 75, 43, 24, 45, 45, 24, 52, 27, 43, 45, 35, 75, 68, 24, 43, 44, 75, 43, 58, 58, 42, 75, 76, 38, 23, 23, 37, 76, 24, 23, 38, 38, 22, 24, 75, 23, 44, 24, 44, 23, 46, 24, 22, 48, 47, 28, 47, 29, 28, 25, 47, 48, 48, 49, 25, 28, 22, 38, 48, 28, 49, 50, 55, 41, 41, 30, 49, 50, 41, 76, 76, 51, 50, 76, 58, 51, 50, 51, 58, 76, 31, 58, 24, 46, 52, 52, 29, 25, 45, 52, 25, 54, 45, 53, 27, 45, 54, 45, 25, 49, 53, 45, 26, 53, 26, 54, 43, 27, 55, 32, 31, 36, 32, 56, 62, 62, 57, 32, 58, 31, 42, 59, 42, 31, 59, 31, 32, 32, 57, 59, 33, 62, 56, 33, 56, 36, 60, 59, 62, 65, 61, 33, 33, 64, 65, 33, 36, 64, 63, 60, 62, 62, 61, 67, 63, 68, 60, 66, 69, 65, 66, 65, 64, 34, 67, 61, 70, 67, 34, 67, 63, 62, 70, 34, 65, 67, 68, 63, 72, 69, 66, 72, 71, 69, 68, 67, 70, 71, 73, 70, 72, 39, 71, 68, 73, 35, 70, 73, 68, 21, 39, 37, 40, 21, 37, 74, 75, 35, 74, 21, 75, 37, 23, 40, 23, 75, 40, 46, 22, 28, 58, 55, 50, 55, 58, 43, 36, 56, 32, 42, 59, 60, 59, 57, 62, 79, 105, 80, 81, 115, 77, 96, 82, 86, 110, 84, 83, 119, 85, 112, 117, 116, 96, 92, 86, 82, 109, 83, 86, 83, 94, 110, 90, 122, 129, 126, 136, 129, 126, 129, 122, 122, 90, 123, 136, 126, 91, 136, 91, 132, 139, 92, 96, 95, 94, 92, 139, 95, 92, 93, 87, 106, 127, 98, 93, 131, 127, 93, 106, 131, 93, 97, 139, 96, 93, 98, 121, 106, 99, 131, 100, 117, 140, 78, 117, 100, 117, 78, 114, 102, 80, 88, 102, 88, 101, 103, 80, 102, 125, 124, 101, 104, 103, 102, 124, 102, 101, 104, 102, 137, 80, 100, 88, 138, 104, 137, 139, 77, 95, 139, 81, 77, 106, 105, 79, 77, 105, 87, 95, 77, 87, 80, 107, 79, 100, 80, 105, 100, 105, 77, 103, 107, 80, 100, 77, 78, 77, 115, 78, 83, 109, 92, 94, 83, 92, 111, 110, 94, 115, 139, 97, 108, 96, 116, 108, 97, 96, 82, 96, 92, 109, 86, 92, 111, 85, 110, 111, 112, 85, 111, 94, 95, 113, 119, 112, 113, 88, 119, 114, 78, 115, 118, 117, 86, 140, 117, 118, 140, 85, 119, 114, 115, 97, 117, 96, 86, 116, 117, 114, 83, 84, 118, 118, 86, 83, 140, 118, 84, 140, 84, 110, 140, 110, 85, 95, 87, 113, 113, 87, 88, 101, 87, 141, 141, 87, 93, 141, 89, 101, 120, 119, 88, 140, 119, 120, 88, 100, 120, 88, 87, 101, 121, 123, 89, 123, 121, 98, 123, 98, 122, 125, 128, 124, 123, 128, 89, 125, 89, 128, 126, 122, 98, 126, 98, 127, 124, 128, 129, 128, 123, 90, 90, 129, 128, 130, 91, 127, 127, 91, 126, 130, 133, 91, 132, 91, 133, 127, 131, 130, 130, 99, 133, 131, 99, 130, 129, 134, 124, 102, 134, 129, 102, 129, 135, 124, 134, 102, 135, 129, 136, 132, 138, 136, 138, 135, 136, 135, 137, 102, 138, 137, 135, 139, 115, 81, 112, 111, 95, 112, 95, 113, 141, 121, 89, 93, 121, 141, 125, 101, 89, 106, 87, 105, 140, 120, 100, 154, 142, 171, 171, 142, 150, 155, 152, 154, 143, 144, 159, 145, 146, 158, 151, 156, 144, 149, 148, 168, 148, 149, 147, 149, 165, 147, 150, 142, 172, 148, 164, 155, 167, 174, 153, 152, 155, 164, 155, 154, 171, 158, 156, 157, 143, 151, 144, 156, 158, 146, 156, 151, 143, 157, 156, 143, 161, 159, 144, 161, 146, 145, 160, 144, 156, 160, 146, 144, 146, 160, 156, 146, 161, 144, 147, 162, 148, 163, 148, 162, 163, 164, 148, 170, 172, 168, 170, 168, 148, 170, 148, 155, 168, 167, 149, 165, 149, 167, 165, 167, 166, 166, 167, 153, 172, 173, 168, 170, 169, 172, 155, 169, 170, 155, 150, 172, 169, 155, 172, 171, 150, 155, 142, 173, 172, 168, 173, 167, 174, 167, 173, 154, 174, 142, 173, 142, 174, 153, 174, 152, 154, 152, 174 ],
      pitch: .689
    };
    const zipToothGeo = (() => {
      const g = new THREE.BufferGeometry;
      g.setAttribute("position", new THREE.Float32BufferAttribute(ZIP_TILE.v, 3));
      g.setIndex(ZIP_TILE.f);
      g.computeVertexNormals();
      return g;
    })();
    const zipTeethMat = new THREE.MeshStandardMaterial({
      color: 657930,
      roughness: .35,
      metalness: .1,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 1
    });
    bagMats.push(zipTeethMat);
    const zipTex = (() => {
      const c = document.createElement("canvas");
      c.width = 32;
      c.height = 64;
      const x = c.getContext("2d");
      x.fillStyle = "#070707";
      x.fillRect(0, 0, 32, 64);
      x.fillStyle = "#050505";
      x.fillRect(0, 22, 32, 20);
      for (let i = 0; i < 64; i += 4) {
        x.fillStyle = "rgba(255,255,255,.03)";
        x.fillRect(0, i, 32, 1);
      }
      const t = new THREE.CanvasTexture(c);
      t.wrapS = THREE.RepeatWrapping;
      t.anisotropy = 8;
      t.magFilter = THREE.LinearFilter;
      return t;
    })();
    const zipMat = new THREE.MeshStandardMaterial({
      map: zipTex,
      roughness: .5,
      metalness: 0,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 1
    });
    bagMats.push(zipMat);
    trolley.add(ring(HB - .003));
    const yh = (HB + HL) / 2;
    lidHinge.position.set(0, HB, -B / 2);
    trolley.add(lidHinge);
    const lidPivot = new THREE.Group;
    lidPivot.position.set(0, -HL, -B / 2);
    lidHinge.add(lidPivot);
    const lid = new THREE.Mesh(slab(L - .008, B - .008, R - .004, HL - .008, .004), fabric);
    lid.position.y = .004;
    lid.castShadow = true;
    lidPivot.add(lid);
    const lidIn = new THREE.Mesh(new THREE.ShapeGeometry(rr(L - .07, B - .07, R - .035), 24), lining);
    lidIn.rotation.x = -Math.PI / 2;
    lidIn.position.y = HL + .001;
    lidPivot.add(lidIn);
    {
      const CW = L - 2 * R + .01;
      const hingeCloth = new THREE.Mesh(new THREE.BoxGeometry(CW, .025, .012), fabric);
      hingeCloth.position.set(0, HB - .0125, -B / 2 + .0055);
      hingeCloth.castShadow = true;
      trolley.add(hingeCloth);
      const lidCloth = new THREE.Mesh(new THREE.BoxGeometry(CW, HL - .004, .012), fabric);
      lidCloth.position.set(0, HL / 2 + .002, B / 2 - .0055);
      lidCloth.castShadow = true;
      lidPivot.add(lidCloth);
      hingeStrip.geometry = new THREE.BoxGeometry(CW, 1, .006);
      hingeStrip.material = fabric;
      hingeStrip.castShadow = true;
      trolley.add(hingeStrip);
      Object.assign(hingeStrip.userData, {
        A: V(0, HB, -B / 2 + .003),
        lidPt: V(0, HL, B / 2 - .003),
        lidPivot: lidPivot
      });
    }
    const seam = (w, h, r, y) => {
      const pts = rr(w, h, r).getPoints(80).map(p => new THREE.Vector3(p.x, y, -p.y));
      return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 200, .003, 5, true), trim);
    };
    {
      const patchMat = new THREE.MeshStandardMaterial({
        color: 197379,
        roughness: .75,
        metalness: 0,
        transparent: true,
        opacity: 1
      });
      bagMats.push(patchMat);
      const rc = .055, rb = R - .008, cx = (L - .014) / 2, cz = (B - .014) / 2;
      const sh = new THREE.Shape;
      sh.moveTo(rc, 0);
      sh.lineTo(rb, 0);
      sh.absarc(rb, rb, rb, -Math.PI / 2, -Math.PI, true);
      sh.lineTo(0, rc);
      sh.absarc(0, 0, rc, Math.PI / 2, 0, true);
      const pg = new THREE.ExtrudeGeometry(sh, {
        depth: .002,
        bevelEnabled: true,
        bevelThickness: .0015,
        bevelSize: .0015,
        bevelSegments: 2,
        curveSegments: 16
      });
      [ [ -1, -1 ], [ 1, -1 ], [ 1, 1 ], [ -1, 1 ] ].forEach(([sx, sz]) => {
        const m = new THREE.Mesh(pg, patchMat);
        m.rotation.x = Math.PI / 2;
        m.scale.set(-sx, -sz, 1);
        m.position.set(sx * cx, -5e-4, sz * cz);
        lidPivot.add(m);
      });
    }
    const patchMat2 = new THREE.MeshStandardMaterial({
      color: 197379,
      roughness: .75,
      metalness: 0,
      transparent: true,
      opacity: 1
    });
    bagMats.push(patchMat2);
    const PWd = .11, PHd = .085;
    const pocketRim = new THREE.Mesh(new THREE.ExtrudeGeometry(ringShape(PWd, PHd, .014, .017), {
      depth: .0015,
      bevelEnabled: true,
      bevelThickness: 8e-4,
      bevelSize: .0015,
      bevelSegments: 2,
      curveSegments: 10
    }), patchMat2);
    pocketRim.rotation.x = Math.PI / 2;
    pocketRim.position.y = -5e-4;
    lidPivot.add(pocketRim);
    const stitchM = new THREE.MeshStandardMaterial({
      color: 2763306,
      roughness: .9,
      transparent: true,
      opacity: 1
    });
    bagMats.push(stitchM);
    [ [ PWd - .008, PHd - .008, .011 ], [ PWd - .03, PHd - .032, .004 ] ].forEach(([w, h, r]) => {
      const pts = rr(w, h, r).getSpacedPoints(120).map(p => new THREE.Vector3(p.x, -.0034, p.y));
      lidPivot.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 240, 5e-4, 4, true), stitchM));
    });
    const plastic = new THREE.MeshStandardMaterial({
      color: 1711136,
      roughness: .08,
      metalness: .4,
      transparent: true,
      opacity: .75
    });
    plastic.userData.op = .75;
    bagMats.push(plastic);
    const win = new THREE.Mesh(new THREE.ShapeGeometry(rr(PWd - .034, PHd - .036, .003), 10), plastic);
    win.rotation.x = Math.PI / 2;
    win.position.y = -.0012;
    lidPivot.add(win);
    const hard = new THREE.MeshStandardMaterial({
      color: 263172,
      roughness: .55,
      metalness: .05,
      transparent: true,
      opacity: 1
    });
    bagMats.push(hard);
    const rubber = new THREE.MeshStandardMaterial({
      color: 197379,
      roughness: .8,
      transparent: true,
      opacity: 1
    });
    bagMats.push(rubber);
    const metal = new THREE.MeshStandardMaterial({
      color: 12172480,
      metalness: .85,
      roughness: .3,
      transparent: true,
      opacity: 1
    });
    bagMats.push(metal);
    const strapM = new THREE.MeshStandardMaterial({
      color: 328965,
      roughness: .95,
      transparent: true,
      opacity: 1
    });
    bagMats.push(strapM);
    const rivet = (x, y, z, axis) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(.0045, .0045, .003, 14), metal);
      if (axis === "z") m.rotation.x = Math.PI / 2;
      if (axis === "x") m.rotation.z = Math.PI / 2;
      m.position.set(x, y, z);
      trolley.add(m);
    };
    const WR = .033, WX = -L / 2 + .004, WY = WR;
    [ -1, 1 ].forEach(sz => {
      const sh = new THREE.Shape;
      sh.moveTo(.19, -.006);
      sh.lineTo(0, -.01);
      sh.absarc(0, .011, .021, -Math.PI * .5, Math.PI * .5, true);
      sh.bezierCurveTo(.05, .036, .13, .028, .19, .014);
      sh.quadraticCurveTo(.2, .004, .19, -.006);
      const pg = new THREE.ExtrudeGeometry(sh, {
        depth: .005,
        bevelEnabled: true,
        bevelThickness: .0015,
        bevelSize: .0015,
        bevelSegments: 2,
        curveSegments: 18
      });
      const plate = new THREE.Mesh(pg, hard);
      plate.position.set(WX, WY, sz > 0 ? B / 2 : -B / 2 - .005);
      plate.castShadow = true;
      trolley.add(plate);
      [ [ 0, .012 ], [ .075, .018 ], [ .15, .006 ] ].forEach(([dx, dy]) => rivet(WX + dx, WY + dy, sz * (B / 2 + .007), "z"));
      const prof = [], RI = .015, WW = .024;
      prof.push(new THREE.Vector2(1e-4, -WW * .42));
      for (let i = 0; i <= 24; i++) {
        const a = -Math.PI / 2 + Math.PI * i / 24;
        prof.push(new THREE.Vector2(RI + (WR - RI) * Math.pow(Math.cos(a), .55), WW / 2 * Math.sin(a)));
      }
      prof.push(new THREE.Vector2(1e-4, WW * .42));
      const wheel = new THREE.Mesh(new THREE.LatheGeometry(prof, 48), rubber);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(WX, WY, sz * (B / 2 - .016));
      wheel.castShadow = true;
      trolley.add(wheel);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, .0215, 18), metal);
      hub.rotation.x = Math.PI / 2;
      hub.position.copy(wheel.position);
      trolley.add(hub);
      const brk = new THREE.Mesh(new THREE.BoxGeometry(.006, .05, .06), hard);
      brk.position.set(-L / 2 - .002, .05, sz * (B / 2 - .065));
      brk.castShadow = true;
      trolley.add(brk);
      rivet(-L / 2 - .006, .055, sz * (B / 2 - .065), "x");
    });
    [ -L / 2 + .27, L / 2 - .13 ].forEach(x0 => {
      const yc = (HB + HL) / 2;
      [ yc - .035, yc + .035 ].forEach(y => {
        const f = new THREE.Mesh(new THREE.CylinderGeometry(.0085, .011, .012, 20), rubber);
        f.rotation.x = Math.PI / 2;
        f.position.set(x0, y, -B / 2 - .006);
        f.castShadow = true;
        trolley.add(f);
        const hole = new THREE.Mesh(new THREE.CircleGeometry(.005, 16), new THREE.MeshBasicMaterial({
          color: 0,
          transparent: true,
          opacity: 1
        }));
        bagMats.push(hole.material);
        hole.rotation.y = Math.PI;
        hole.position.set(x0, y, -B / 2 - .0121);
        trolley.add(hole);
      });
      rivet(x0 + .035, (HB + HL) / 2, -B / 2 - .0015, "z");
    });
    {
      const HY = .07, EX = L / 2, BL = .128, BW = .035, BT = .008, PZ = .073;
      const base = new THREE.Mesh(new THREE.ExtrudeGeometry(rr(BL, BW, .012), {
        depth: BT - .004,
        bevelEnabled: true,
        bevelThickness: .002,
        bevelSize: .002,
        bevelSegments: 3,
        curveSegments: 12
      }), hard);
      base.rotation.y = Math.PI / 2;
      base.position.set(EX, HY, 0);
      base.castShadow = true;
      trolley.add(base);
      [ -1, 1 ].forEach(e => {
        rivet(EX + BT + 5e-4, HY, e * .0375, "x");
        const hs = new THREE.Mesh(new THREE.CylinderGeometry(.0105, .0105, .012, 20), hard);
        hs.rotation.x = Math.PI / 2;
        hs.position.set(EX + .009, HY, e * (BL / 2 - .004));
        hs.castShadow = true;
        trolley.add(hs);
      });
      const GD = .041, gpts = [];
      for (let i = 0; i <= 40; i++) {
        const t = Math.PI * i / 40;
        gpts.push(V(GD * Math.pow(Math.sin(t), .8), 0, -PZ * Math.cos(t)));
      }
      const gp = new THREE.CatmullRomCurve3(gpts, false, "centripetal");
      const gtg = new THREE.TubeGeometry(gp, 240, .0105, 24, false);
      {
        const pa = gtg.attributes.position;
        for (let i = 0; i < pa.count; i++) {
          const x = pa.getX(i), z = pa.getZ(i), c = gp.getPoint(.5 + Math.asin(Math.max(-1, Math.min(1, z / PZ))) / Math.PI).x;
          if (x < c - .002 && Math.abs(z) < .045) {
            const k = Math.pow(Math.cos(Math.PI / 2 * z / .045), 2);
            pa.setX(i, x - .003 * k);
          }
        }
        gtg.computeVertexNormals();
      }
      const grip = new THREE.Mesh(gtg, hard);
      grip.scale.y = .8;
      [ -1, 1 ].forEach(e => {
        const u = .5 + e * .2, pt = gp.getPointAt(u), tg = gp.getTangentAt(u);
        const sm = new THREE.Mesh(new THREE.TorusGeometry(.0108, 7e-4, 6, 28), new THREE.MeshBasicMaterial({
          color: 0
        }));
        sm.position.copy(pt);
        sm.lookAt(pt.clone().add(tg));
        sm.rotateY(e * .35);
        grip.add(sm);
      });
      grip.castShadow = true;
      [ -1, 1 ].forEach(e => {
        const end = new THREE.Mesh(new THREE.ExtrudeGeometry(rr(.024, .02, .006), {
          depth: .014,
          bevelEnabled: true,
          bevelThickness: .003,
          bevelSize: .003,
          bevelSegments: 3,
          curveSegments: 8
        }), hard);
        end.geometry.translate(0, 0, -.007);
        end.position.set(.004, 0, e * (PZ + .003));
        grip.add(end);
      });
      const gg = new THREE.Group;
      gg.add(grip);
      gg.position.set(EX + .009, HY, 0);
      gg.rotation.z = -Math.PI / 2 + .55;
      trolley.add(gg);
    }
    {
      [ -1, 1 ].forEach(e => {
        const tab = new THREE.Mesh(new THREE.BoxGeometry(.034, .034, .004), strapM);
        tab.position.set(e * .075, .082, B / 2 + .002);
        trolley.add(tab);
        rivet(e * .075, .082, B / 2 + .0045, "z");
      });
      const sg = new THREE.BoxGeometry(.12, .024, .002, 40, 1, 1), sa = sg.attributes.position;
      for (let i = 0; i < sa.count; i++) {
        const x = sa.getX(i), t = x / .06;
        sa.setZ(i, sa.getZ(i) + .009 * Math.pow(Math.max(0, 1 - t * t), .6));
      }
      sg.computeVertexNormals();
      const strap = new THREE.Mesh(sg, strapM);
      strap.position.set(0, .082, B / 2 + .004);
      strap.castShadow = true;
      trolley.add(strap);
    }
  })();
  const W = 1, H = 2, PROF = .02, DEPTH = .08, FOOT_H = .015;
  const GOFF = .0045;
  const Y0 = FOOT_H + PROF / 2;
  const L = (H - PROF - FOOT_H) / 2;
  const XS = W / 2 - PROF / 2;
  const alu = new THREE.MeshStandardMaterial({
    color: 11843774,
    metalness: .45,
    roughness: .38
  });
  const dark = new THREE.MeshStandardMaterial({
    color: 2763306,
    metalness: .4,
    roughness: .5
  });
  const root = new THREE.Group;
  scene.add(root);
  function bar(depth, mat) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(1, PROF, depth), mat);
    m.castShadow = true;
    m.receiveShadow = true;
    root.add(m);
    return m;
  }
  function place(m, a, b) {
    const dx = b.x - a.x, dy = b.y - a.y;
    m.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, m.position.z);
    m.rotation.z = Math.atan2(dy, dx);
    m.scale.x = Math.hypot(dx, dy) + PROF * .9;
  }
  const bottom = bar(DEPTH, alu), top = bar(DEPTH, alu);
  const lLow = bar(DEPTH, alu), lUp = bar(DEPTH, alu), rLow = bar(DEPTH, alu), rUp = bar(DEPTH, alu);
  const hingeMat = new THREE.MeshStandardMaterial({
    color: 8223606,
    roughness: .7,
    metalness: 0
  });
  const knees = [ 0, 1 ].map(() => {
    const k = new THREE.Mesh(profileGeo(.06, false, null), hingeMat);
    k.scale.set(1.03, 1, 1.02);
    k.castShadow = true;
    root.add(k);
    return k;
  });
  (() => {
    const U = new THREE.Group;
    U.position.set(-(PROF / 2 + .006), 0, 0);
    const base = new THREE.Mesh(new THREE.BoxGeometry(.012, .005, .024), hingeMat);
    base.position.y = -.0135;
    U.add(base);
    [ -1, 1 ].forEach(sz => {
      const pr = new THREE.Mesh(new THREE.BoxGeometry(.012, .024, .004), hingeMat);
      pr.position.set(0, -.002, sz * .0115);
      U.add(pr);
    });
    knees[1].add(U);
    knees.U = U;
  })();
  knees.forEach(k => k.visible = false);
  const ledMat = new THREE.MeshBasicMaterial({
    color: 16777215,
    transparent: true,
    opacity: 0
  });
  const poleMat = new THREE.MeshStandardMaterial({
    color: 9342860,
    metalness: .05,
    roughness: .6,
    transparent: true,
    opacity: 0
  });
  const poleGeo = new THREE.CylinderGeometry(.005, .005, W - PROF * 2, 20);
  poleGeo.rotateZ(Math.PI / 2);
  const pole = new THREE.Mesh(poleGeo, poleMat);
  pole.castShadow = true;
  root.add(pole);
  [ -1, 1 ].forEach(sx => {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(.0065, .0065, .006, 20), poleMat);
    ring.rotation.z = Math.PI / 2;
    ring.position.x = sx * ((W - PROF * 2) / 2 - .035);
    pole.add(ring);
  });
  const footMat = new THREE.MeshStandardMaterial({
    color: 12172481,
    metalness: .7,
    roughness: .35
  });
  const FL = .4, FW = .07, FT = FOOT_H * .8;
  const rrect = (l, w, r) => {
    const sh = new THREE.Shape;
    sh.moveTo(-l / 2 + r, -w / 2);
    sh.lineTo(l / 2 - r, -w / 2);
    sh.quadraticCurveTo(l / 2, -w / 2, l / 2, -w / 2 + r);
    sh.lineTo(l / 2, w / 2 - r);
    sh.quadraticCurveTo(l / 2, w / 2, l / 2 - r, w / 2);
    sh.lineTo(-l / 2 + r, w / 2);
    sh.quadraticCurveTo(-l / 2, w / 2, -l / 2, w / 2 - r);
    sh.lineTo(-l / 2, -w / 2 + r);
    sh.quadraticCurveTo(-l / 2, -w / 2, -l / 2 + r, -w / 2);
    return sh;
  };
  const flat = (sh, h, bev) => {
    const g = new THREE.ExtrudeGeometry(sh, {
      depth: h - 2 * bev,
      bevelEnabled: true,
      bevelThickness: bev,
      bevelSize: bev,
      bevelSegments: 2,
      curveSegments: 6
    });
    g.rotateX(Math.PI / 2);
    g.translate(0, h / 2 - bev, 0);
    g.computeVertexNormals();
    return g;
  };
  const padTex = (() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const x = c.getContext("2d");
    x.fillStyle = "#c9cbce";
    x.fillRect(0, 0, 64, 64);
    x.fillStyle = "#a9acb0";
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      x.beginPath();
      x.arc(4 + i * 8, 4 + j * 8, 2.2, 0, Math.PI * 2);
      x.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 4);
    return t;
  })();
  const padMat = new THREE.MeshStandardMaterial({
    color: 16777215,
    map: padTex,
    roughness: .9
  });
  const pinMat = new THREE.MeshStandardMaterial({
    color: 10132898,
    metalness: .6,
    roughness: .4
  });
  const feet = [ -1, 1 ].map(sx => {
    const f = new THREE.Group;
    f.position.set(sx * .29, FOOT_H / 2, 0);
    root.add(f);
    const PL = FL, WALL = .003, BOT = .0025;
    const FR = .02;
    const plate = new THREE.Mesh(flat(rrect(PL, FW, FR), BOT, 8e-4), footMat);
    plate.position.y = FT / 2 - BOT / 2;
    plate.castShadow = true;
    f.add(plate);
    {
      const sh = rrect(PL, FW, FR);
      sh.holes.push(rrect(PL - 2 * WALL, FW - 2 * WALL, FR - WALL));
      const w = new THREE.Mesh(flat(sh, FT, 6e-4), footMat);
      w.castShadow = true;
      f.add(w);
    }
    [ -1, 1 ].forEach(e => {
      const cap = new THREE.Mesh(flat(rrect(.055, FW - .008, .012), .003, 8e-4), padMat);
      cap.position.set(e * (FL / 2 - .034), -FT / 2 - .0012, 0);
      cap.castShadow = true;
      f.add(cap);
    });
    const pin = new THREE.Mesh(new THREE.SphereGeometry(.009, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), pinMat);
    pin.scale.y = .35;
    pin.position.y = FT / 2;
    f.add(pin);
    return f;
  });
  [ -1, 1 ].forEach(sx => [ -1, 1 ].forEach(e => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(.024, .002, DEPTH * .9), pinMat);
    m.position.set(sx * .29 + e * .045, FOOT_H + .001, 0);
    root.add(m);
  }));
  const cableGrp = new THREE.Group;
  root.add(cableGrp);
  {
    const cm = new THREE.MeshStandardMaterial({
      color: 15658732,
      roughness: .6
    });
    const gland = new THREE.Mesh(new THREE.CylinderGeometry(.006, .007, .008, 18), new THREE.MeshStandardMaterial({
      color: 14474458,
      roughness: .5
    }));
    gland.rotation.x = Math.PI / 2;
    gland.position.set(0, Y0, -DEPTH / 2 - .004);
    cableGrp.add(gland);
    const pts = [ V(0, Y0, -DEPTH / 2 - .006), V(0, Y0 - .002, -DEPTH / 2 - .03), V(.01, .012, -DEPTH / 2 - .06), V(.03, .004, -.12), V(-.05, .004, -.3), V(-.25, .004, -.48), V(-.42, .004, -.62) ];
    cableGrp.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, .0025, 8, false), cm));
    const plug = new THREE.Group;
    plug.position.set(-.45, .012, -.645);
    plug.rotation.y = Math.atan2(-.03, -.025);
    cableGrp.add(plug);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(.011, .014, .04, 20), cm);
    body.rotation.x = Math.PI / 2;
    plug.add(body);
    [ -1, 1 ].forEach(e => {
      const pinP = new THREE.Mesh(new THREE.CylinderGeometry(.0024, .0024, .019, 10), pinMat);
      pinP.rotation.x = Math.PI / 2;
      pinP.position.set(e * .0095, 0, -.028);
      plug.add(pinP);
    });
  }
  function kneePoint(A, B, side) {
    let dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy);
    if (d < .001) {
      dx = 0;
      dy = 1;
      d = .001;
    }
    const dd = Math.min(d, 2 * L - 1e-5), hh = Math.sqrt(Math.max(0, L * L - dd * dd / 4)), ux = dx / d, uy = dy / d;
    return V((A.x + B.x) / 2 + side * hh * uy, (A.y + B.y) / 2 - side * hh * ux, 0);
  }
  const seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const STACK = .045;
  const FYb = FOOT_H, FYt = H, FCY = (FYb + FYt) / 2, FP = PROF;
  const FGAP = .0125;
  const FyKL = FCY - 2 * FP, FyKR = 2 * FCY - FyKL;
  const mirror = p => V(-p.x, 2 * FCY - p.y, 0);
  const PV = {
    BL: V(-.5 + FP, FYb + FP, 0),
    BR: V(.5 - 2 * FP - FGAP, FYb + 2 * FP + FGAP, 0),
    KL: V(-.5, FyKL, 0)
  };
  PV.TL = mirror(PV.BR);
  PV.TR = mirror(PV.BL);
  PV.KR = mirror(PV.KL);
  const RECT = {
    bot: [ [ -.5 + FP / 2, .5 - FP / 2, FYb, FYb + FP ], "BL", "BR" ],
    top: [ [ -.5 + FP / 2, .5 - FP / 2, FYt - FP, FYt ], "TL", "TR" ],
    lL: [ [ -.5, -.5 + FP, FYb + FP / 2, FyKL ], "BL", "KL" ],
    lU: [ [ -.5, -.5 + FP, FyKL, FYt - FP / 2 ], "KL", "TL" ],
    rL: [ [ .5 - FP, .5, FYb + FP / 2, FyKR ], "BR", "KR" ],
    rU: [ [ .5 - FP, .5, FyKR, FYt - FP / 2 ], "KR", "TR" ]
  };
  const MITER = {
    bot: [ 1, 1, -1 ],
    top: [ 1, 1, 1 ],
    lL: [ 1, 0, -1 ],
    lU: [ 0, 1, -1 ],
    rL: [ 1, 0, 1 ],
    rU: [ 0, 1, 1 ]
  };
  const MESH = {
    bot: bottom,
    top: top,
    lL: lLow,
    lU: lUp,
    rL: rLow,
    rU: rUp
  };
  const GOFF_B = GOFF;
  const ROUND = {};
  const GU = {
    top: PROF / 2 - GOFF,
    bot: -(PROF / 2 - GOFF_B),
    lL: -(PROF / 2 - GOFF),
    lU: -(PROF / 2 - GOFF),
    rL: PROF / 2 - GOFF,
    rU: PROF / 2 - GOFF
  };
  const GW = .005, GD = .006;
  const CW = .024, CD = .012;
  function profileGeo(len, alongX, mit, gu, ch, ro, bump) {
    const P = PROF, D = DEPTH, r = .002, pts = [];
    const arc = (cu, cv, a0, rr = r) => {
      const n = rr > r ? 10 : 4;
      for (let i = 0; i <= n; i++) {
        const t = a0 + Math.PI / 2 * i / n;
        pts.push([ cu + rr * Math.cos(t), cv + rr * Math.sin(t) ]);
      }
    };
    const R2 = ro || r;
    const face = (v, dir) => {
      if (gu === undefined) return;
      const s = Math.sign(v), a = gu - dir * GW / 2, b = gu + dir * GW / 2;
      pts.push([ a, v ], [ a, v - s * GD ], [ b, v - s * GD ], [ b, v ]);
    };
    arc(P / 2 - r, -D / 2 + r, -Math.PI / 2);
    if (bump) {
      const v0 = -D / 2 + .003, v1 = D / 2 - .003, vc = (v0 + v1) / 2, hw = (v1 - v0) / 2;
      for (let i = 0; i <= 24; i++) {
        const a = Math.PI * i / 24;
        pts.push([ P / 2 + bump * Math.sin(a), vc - hw * Math.cos(a) ]);
      }
    }
    if (ch === 1) pts.push([ P / 2, -CW / 2 ], [ P / 2 - CD, -CW / 2 ], [ P / 2 - CD, CW / 2 ], [ P / 2, CW / 2 ]);
    arc(P / 2 - r, D / 2 - r, 0);
    face(D / 2, -1);
    arc(-P / 2 + R2, D / 2 - R2, Math.PI / 2, R2);
    if (ch === -1) pts.push([ -P / 2, CW / 2 ], [ -P / 2 + CD, CW / 2 ], [ -P / 2 + CD, -CW / 2 ], [ -P / 2, -CW / 2 ]);
    arc(-P / 2 + R2, -D / 2 + R2, Math.PI, R2);
    face(-D / 2, 1);
    const sh = new THREE.Shape(pts.map(([u, v]) => alongX ? new THREE.Vector2(v, u) : new THREE.Vector2(u, v)));
    const g = new THREE.ExtrudeGeometry(sh, {
      depth: len,
      bevelEnabled: false,
      curveSegments: 6
    });
    g.translate(0, 0, -len / 2);
    if (mit) {
      const pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const z = pos.getZ(i), c = alongX ? pos.getY(i) : pos.getX(i);
        if (mit[1] && z > len / 2 - 1e-6) pos.setZ(i, z + mit[2] * c);
        if (mit[0] && z < -len / 2 + 1e-6) pos.setZ(i, z - mit[2] * c);
      }
      pos.needsUpdate = true;
    }
    if (alongX) g.rotateY(Math.PI / 2); else g.rotateX(-Math.PI / 2);
    g.computeVertexNormals();
    return g;
  }
  const grooveMat = new THREE.MeshStandardMaterial({
    color: 657931,
    metalness: .2,
    roughness: .8
  });
  const lensMat = new THREE.MeshPhysicalMaterial({
    color: 16054008,
    emissive: 16777215,
    emissiveIntensity: 0,
    roughness: .08,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: .05,
    transparent: true,
    opacity: .32,
    depthWrite: false
  });
  const lensCoreMat = new THREE.MeshStandardMaterial({
    color: 16448250,
    emissive: 16777215,
    emissiveIntensity: 0,
    roughness: .4
  });
  const moduleMat = new THREE.MeshStandardMaterial({
    color: 15790058,
    roughness: .55
  });
  const chipMat = new THREE.MeshStandardMaterial({
    color: 1710620,
    roughness: .5
  });
  const LENS_GEO = (() => {
    const pts = [];
    const r = .01, h = .005;
    pts.push(new THREE.Vector2(0, 0), new THREE.Vector2(r, 0), new THREE.Vector2(r, h));
    for (let i = 1; i <= 10; i++) {
      const a = Math.PI / 2 * i / 10;
      pts.push(new THREE.Vector2(r * Math.cos(a), h + r * .75 * Math.sin(a)));
    }
    return new THREE.LatheGeometry(pts, 28);
  })();
  const holderMat = new THREE.MeshStandardMaterial({
    color: 14606046,
    roughness: .5
  });
  for (const k in RECT) {
    const [[x0, x1, y0, y1]] = RECT[k], w = x1 - x0, h = y1 - y0, alongX = w > h, len = alongX ? w : h, m = MESH[k];
    m.geometry.dispose();
    m.geometry = profileGeo(len, alongX, MITER[k], GU[k], alongX ? undefined : k[0] === "l" ? 1 : -1, undefined, k === "bot" ? .011 : undefined);
    m.scale.set(1, 1, 1);
    {
      const out = k === "top" ? [ 0, 1 ] : k === "bot" ? [ 0, -1 ] : k[0] === "l" ? [ -1, 0 ] : [ 1, 0 ], o = Math.abs(GU[k]);
      [ -1, 1 ].forEach(sz => {
        const gr = new THREE.Mesh(alongX ? new THREE.PlaneGeometry(len - .004, GW * .95) : new THREE.PlaneGeometry(GW * .95, len - .004), grooveMat);
        gr.position.set(out[0] * o, out[1] * o, sz * (DEPTH / 2 - GD + 3e-4));
        if (sz < 0) gr.rotation.y = Math.PI;
        m.add(gr);
      });
    }
    if (!alongX) {
      const inner = k[0] === "l" ? 1 : -1, n = Math.floor((len - .06) / .07);
      const SP = .055, nn = Math.floor((len - .06) / SP), baseX = inner * (PROF / 2 - CD + .002);
      const mods = new THREE.InstancedMesh(new THREE.BoxGeometry(.004, .034, .02), moduleMat, nn);
      const lens = new THREE.InstancedMesh(LENS_GEO, lensMat, nn), core = new THREE.InstancedMesh(new THREE.CylinderGeometry(.0035, .0035, .002, 12), lensCoreMat, nn);
      const chips = new THREE.InstancedMesh(new THREE.BoxGeometry(.0015, .006, .004), chipMat, nn * 2);
      const o = new THREE.Object3D;
      for (let i = 0; i < nn; i++) {
        const y = -len / 2 + .045 + i * SP;
        o.rotation.set(0, 0, 0);
        o.position.set(baseX + inner * .002, y, 0);
        o.updateMatrix();
        mods.setMatrixAt(i, o.matrix);
        o.rotation.set(0, 0, -inner * Math.PI / 2);
        o.position.set(baseX + inner * .004, y, 0);
        o.updateMatrix();
        lens.setMatrixAt(i, o.matrix);
        o.position.set(baseX + inner * .0055, y, 0);
        o.updateMatrix();
        core.setMatrixAt(i, o.matrix);
        o.rotation.set(0, 0, 0);
        [ -1, 1 ].forEach((e, q) => {
          o.position.set(baseX + inner * .0045, y + .024, e * .005);
          o.updateMatrix();
          chips.setMatrixAt(i * 2 + q, o.matrix);
        });
      }
      m.add(mods, lens, core, chips);
      {
        const isLow = k === "lL" || k === "rL", hh = new THREE.Mesh(profileGeo(.03, false, null, GU[k]), hingeMat);
        hh.scale.set(1.03, 1, 1.02);
        hh.position.y = isLow ? len / 2 - .015 : -len / 2 + .015;
        hh.castShadow = true;
        m.add(hh);
        if (k === "rL") {
          const U = knees.U;
          knees[1].remove(U);
          U.position.set(-(PROF / 2 + .006), .015, 0);
          hh.add(U);
        }
      }
      const strip = new THREE.Mesh(new THREE.BoxGeometry(.002, len - .04, .018), new THREE.MeshStandardMaterial({
        color: 15921904,
        roughness: .6
      }));
      strip.position.x = inner * (PROF / 2 - CD + .001);
      m.add(strip);
    }
  }
  const rot2 = (v, a) => V(v.x * Math.cos(a) - v.y * Math.sin(a), v.x * Math.sin(a) + v.y * Math.cos(a), 0);
  for (const k in RECT) {
    const [[x0, x1, y0, y1]] = RECT[k], w = x1 - x0, h = y1 - y0, alongX = w > h, len = alongX ? w : h, mt = MITER[k], cl = .045;
    [ [ 0, -1 ], [ 1, 1 ] ].forEach(([idx, sg]) => {
      if (!mt[idx]) return;
      const capMit = idx === 0 ? [ 1, 0, mt[2] ] : [ 0, 1, mt[2] ];
      const cap = new THREE.Mesh(profileGeo(cl, alongX, capMit, ROUND[k] ? undefined : GU[k], undefined, ROUND[k]), hingeMat);
      cap.scale.set(alongX ? 1 : 1.03, alongX ? 1.03 : 1, 1.02);
      const off = sg * (len / 2 - cl / 2);
      if (alongX) cap.position.x = off; else cap.position.y = off;
      cap.castShadow = true;
      MESH[k].add(cap);
    });
  }
  if (false) (() => {
    const corners = [ [ "BL", "bot", "lL" ], [ "BR", "bot", "rL" ], [ "TL", "top", "lU" ], [ "TR", "top", "rU" ] ];
    const kn = DEPTH / 3 - .002;
    corners.forEach(([pv, a, b]) => {
      [ [ a, [ -1, 1 ] ], [ b, [ 0 ] ] ].forEach(([k, slots]) => {
        const [[x0, x1, y0, y1]] = RECT[k], c = V((x0 + x1) / 2, (y0 + y1) / 2, 0), lp = PV[pv].clone().sub(c);
        slots.forEach(sl => {
          const knuckle = new THREE.Mesh(new THREE.CylinderGeometry(.009, .009, kn, 16), hingeMat);
          knuckle.rotation.x = Math.PI / 2;
          knuckle.position.set(lp.x, lp.y, sl * DEPTH / 3);
          MESH[k].add(knuckle);
          const nx = Math.min(Math.max(PV[pv].x, x0), x1), ny = Math.min(Math.max(PV[pv].y, y0), y1);
          const d = V(nx, ny, 0).sub(PV[pv]), L = d.length();
          const leaf = new THREE.Mesh(new THREE.BoxGeometry(Math.max(L, .001) + .008, .004, kn), hingeMat);
          leaf.position.set(lp.x + d.x / 2, lp.y + d.y / 2, sl * DEPTH / 3);
          leaf.rotation.z = L > 1e-4 ? Math.atan2(d.y, d.x) : 0;
          MESH[k].add(leaf);
        });
      });
    });
  })();
  const CORNER_LINKS = [ [ "bot", "lL" ], [ "bot", "rL" ], [ "top", "lU" ], [ "top", "rU" ] ].map(([h, v]) => {
    const [[hx0, hx1, hy0, hy1]] = RECT[h], [[vx0, vx1, vy0, vy1]] = RECT[v];
    const m = new THREE.Mesh(new THREE.BoxGeometry(1, PROF * .98, DEPTH * .98), hingeMat);
    m.castShadow = true;
    m.visible = false;
    MESH.bot.parent.add(m);
    return {
      a: h,
      b: v,
      P: V((vx0 + vx1) / 2, (hy0 + hy1) / 2, 0),
      m: m
    };
  });
  function layoutFrame(u, feetT) {
    const f2 = Math.PI / 2 * (1 - ease(seg(u, 0, .5)));
    const f1 = -Math.PI / 2 * (1 - ease(seg(u, .5, 1)));
    const q = {
      BL: PV.BL,
      BR: PV.BR
    };
    q.KL = PV.BL.clone().add(rot2(PV.KL.clone().sub(PV.BL), f1));
    q.TL = q.KL.clone().add(rot2(PV.TL.clone().sub(PV.KL), f2));
    q.TR = q.TL.clone().add(PV.BR.clone().sub(PV.BL));
    q.KR = PV.BR.clone().add(rot2(PV.KR.clone().sub(PV.BR), f2));
    const TF = {};
    for (const k in RECT) {
      const [[x0, x1, y0, y1], a, b] = RECT[k];
      const va = PV[b].clone().sub(PV[a]), vb = q[b].clone().sub(q[a]);
      const ang = Math.atan2(vb.y, vb.x) - Math.atan2(va.y, va.x);
      TF[k] = {
        a: a,
        ang: ang
      };
      const c = V((x0 + x1) / 2, (y0 + y1) / 2, 0);
      const pc = q[a].clone().add(rot2(c.clone().sub(PV[a]), ang));
      const m = MESH[k];
      m.position.set(pc.x, pc.y, 0);
      m.rotation.set(0, 0, ang);
    }
    const seamAt = (k, pt) => {
      const t = TF[k];
      return q[t.a].clone().add(rot2(pt.clone().sub(PV[t.a]), t.ang));
    };
    const sL = seamAt("lL", V(-.5 + FP / 2, FyKL, 0)), sR = seamAt("rL", V(.5 - FP / 2, FyKR, 0));
    knees[0].position.set(sL.x, sL.y, 0);
    knees[0].rotation.z = TF.lL.ang;
    knees[1].position.set(sR.x, sR.y, 0);
    knees[1].rotation.z = TF.rL.ang;
    CORNER_LINKS.forEach(cl => {
      const pa = seamAt(cl.a, cl.P), pb = seamAt(cl.b, cl.P), d = pb.clone().sub(pa), L = d.length();
      cl.m.visible = L > .01;
      if (cl.m.visible) {
        cl.m.position.set((pa.x + pb.x) / 2, (pa.y + pb.y) / 2, 0);
        cl.m.rotation.z = Math.atan2(d.y, d.x);
        cl.m.scale.x = L + PROF * .98;
      }
    });
    const fe = ease(feetT);
    feet.forEach(f => {
      f.rotation.set(0, Math.PI / 2 * fe, 0);
      f.position.y = FOOT_H / 2;
      f.position.z = 0;
    });
    return {
      mid: FyKR
    };
  }
  const shoe = new THREE.Group;
  scene.add(shoe);
  (() => {
    const L = .285, SOLE = .024;
    const lerpT = (tab, t) => {
      if (t <= tab[0][0]) return tab[0][1];
      for (let i = 1; i < tab.length; i++) if (t <= tab[i][0]) {
        const [a0, b0] = tab[i - 1], [a1, b1] = tab[i], k = (t - a0) / (a1 - a0), e = k * k * (3 - 2 * k);
        return b0 + (b1 - b0) * e;
      }
      return tab[tab.length - 1][1];
    };
    const HW = [ [ 0, 0 ], [ .015, .02 ], [ .05, .031 ], [ .14, .037 ], [ .38, .041 ], [ .62, .0495 ], [ .76, .049 ], [ .86, .045 ], [ .93, .037 ], [ .975, .025 ], [ .995, .011 ], [ 1, 0 ] ];
    const HU = [ [ 0, .062 ], [ .06, .074 ], [ .2, .078 ], [ .34, .082 ], [ .42, .083 ], [ .52, .074 ], [ .64, .06 ], [ .76, .046 ], [ .86, .036 ], [ .93, .029 ], [ .97, .021 ], [ .995, .009 ], [ 1, 0 ] ];
    const spring = t => .011 * Math.pow(Math.max(0, (t - .78) / .22), 2);
    const zAt = t => -L / 2 + t * L, hw = t => lerpT(HW, t), hu = t => lerpT(HU, t);
    const suede = new THREE.MeshStandardMaterial({
      color: 16777215,
      vertexColors: true,
      roughness: 1
    });
    const lining = new THREE.MeshStandardMaterial({
      color: new THREE.Color(3812386).convertSRGBToLinear(),
      roughness: .95,
      side: THREE.BackSide
    });
    const soleM = new THREE.MeshStandardMaterial({
      color: new THREE.Color(13616037).convertSRGBToLinear(),
      roughness: .85
    });
    const stripeM = new THREE.MeshStandardMaterial({
      color: new THREE.Color(5915957).convertSRGBToLinear(),
      roughness: .8
    });
    const laceM = new THREE.MeshStandardMaterial({
      color: new THREE.Color(2759700).convertSRGBToLinear(),
      roughness: .9
    });
    const padM = new THREE.MeshStandardMaterial({
      color: new THREE.Color(3154202).convertSRGBToLinear(),
      roughness: 1
    });
    const NT = 80, outline = [];
    for (let i = 0; i <= NT; i++) {
      const t = i / NT;
      outline.push([ hw(t), t ]);
    }
    const ring = [];
    outline.forEach(([w, t]) => ring.push([ w, t ]));
    for (let i = outline.length - 2; i > 0; i--) {
      const [w, t] = outline[i];
      ring.push([ -w, t ]);
    }
    const soleBand = (y0, y1, grow, mat, cap) => {
      const n = ring.length, pos = [], idx = [];
      ring.forEach(([x, t]) => {
        const sp = spring(t);
        pos.push(x * grow, y0 + sp, zAt(t), x * grow, y1 + sp, zAt(t));
      });
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        idx.push(i * 2, j * 2, i * 2 + 1, j * 2, j * 2 + 1, i * 2 + 1);
      }
      if (cap) {
        const c = pos.length / 3;
        pos.push(0, y1 + .002, 0);
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n;
          idx.push(i * 2 + 1, j * 2 + 1, c);
        }
        const c2 = pos.length / 3;
        pos.push(0, y0, 0);
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n;
          idx.push(j * 2, i * 2, c2);
        }
      }
      const g = new THREE.BufferGeometry;
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat);
      m.castShadow = true;
      shoe.add(m);
      return m;
    };
    soleBand(.001, SOLE, 1, soleM, true);
    soleBand(SOLE - .006, SOLE - .0035, 1.012, stripeM, false);
    soleBand(0, .0035, .985, new THREE.MeshStandardMaterial({
      color: 10129274,
      roughness: .9
    }), false);
    const NU = 70, NP = 30, P = [], C = [], I = [], skip = (t, ph) => {
      const a = (t - .205) / .15, b = (ph - Math.PI / 2) / (Math.PI * .29);
      return a * a + b * b < 1;
    };
    const pt = (t, ph) => {
      const tt = .5 + (t - .5) * .972, env = Math.sqrt(Math.min(1, t / .025, (1 - t) / .025)), w = hw(tt) * .92 * env, h = hu(t), c = Math.cos(ph), sn = Math.sin(ph);
      return [ Math.sign(c) * Math.pow(Math.abs(c), .75) * w, SOLE - .003 + spring(tt) + Math.pow(sn, .5) * h, zAt(tt) ];
    };
    const dark = new THREE.Color(2825492).convertSRGBToLinear(), heelC = dark.clone();
    for (let i = 0; i <= NU; i++) {
      const t = i / NU;
      for (let j = 0; j <= NP; j++) {
        const ph = Math.PI * j / NP;
        P.push(...pt(t, ph));
        const k = Math.min(1, Math.max(0, (t - .12) / .08));
        const col = heelC.clone().lerp(dark, Math.max(k, Math.sin(ph) > .93 ? 1 : 0));
        C.push(col.r, col.g, col.b);
      }
    }
    for (let i = 0; i < NU; i++) for (let j = 0; j < NP; j++) {
      const t = (i + .5) / NU, ph = Math.PI * (j + .5) / NP;
      if (skip(t, ph)) continue;
      const a = i * (NP + 1) + j, b = a + NP + 1;
      I.push(a, b, a + 1, b, b + 1, a + 1);
    }
    const ug = new THREE.BufferGeometry;
    ug.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    ug.setAttribute("color", new THREE.Float32BufferAttribute(C, 3));
    ug.setIndex(I);
    ug.computeVertexNormals();
    const upper = new THREE.Mesh(ug, suede);
    upper.castShadow = true;
    shoe.add(upper);
    const inner = new THREE.Mesh(ug, lining);
    inner.scale.set(.96, .985, .985);
    shoe.add(inner);
    {
      const g = new THREE.CircleGeometry(1, 32);
      const m = new THREE.Mesh(g, lining.clone());
      m.material.side = THREE.DoubleSide;
      m.rotation.x = -Math.PI / 2;
      m.scale.set(.03, .042, 1);
      m.position.set(0, SOLE + .004, zAt(.23));
      shoe.add(m);
    }
    {
      const pts = [];
      for (let i = 0; i < 64; i++) {
        const a = i / 64 * Math.PI * 2;
        const t = .205 + Math.cos(a) * .15, ph = Math.PI / 2 + Math.sin(a) * Math.PI * .29;
        const p = pt(t, ph);
        pts.push(new THREE.Vector3(p[0] * .985, p[1] + .001, p[2]));
      }
      const col = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 128, .0042, 10, true), padM);
      col.castShadow = true;
      shoe.add(col);
    }
    {
      const st = [ .41, .455, .5, .545, .59 ], ph0 = Math.PI * .36, ph1 = Math.PI * .64, lift = v => new THREE.Vector3(v[0], v[1] + .0025, v[2]);
      const eyelet = new THREE.MeshStandardMaterial({
        color: 1511435,
        roughness: .6
      });
      st.forEach(t => [ ph0, ph1 ].forEach(ph => {
        const e = new THREE.Mesh(new THREE.TorusGeometry(.0028, .0011, 6, 12), eyelet);
        const p = pt(t, ph);
        e.position.set(p[0], p[1] + 8e-4, p[2]);
        e.rotation.x = -Math.PI / 2 + .25;
        shoe.add(e);
      }));
      for (let i = 0; i < st.length; i++) {
        const a = pt(st[i], ph0), b = pt(st[i], ph1), m = pt(st[i], Math.PI / 2);
        const curve = new THREE.QuadraticBezierCurve3(lift(a), new THREE.Vector3(0, m[1] + .006, m[2]), lift(b));
        const lc = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, .0018, 6, false), laceM);
        shoe.add(lc);
      }
      [ -1, 1 ].forEach(sx => {
        const p = pt(.42, Math.PI / 2);
        const loop = new THREE.Mesh(new THREE.TorusGeometry(.009, .0017, 6, 16), laceM);
        loop.scale.set(1, .55, 1);
        loop.position.set(sx * .011, p[1] + .004, p[2] + .004);
        loop.rotation.set(-Math.PI / 2 + .2, 0, sx * .35);
        shoe.add(loop);
      });
    }
    const layer = (t0, t1, ph0, ph1, mat, th) => {
      const NT2 = 40, NPh = 30, pos = [], idx = [], base = t => SOLE - .003 + spring(t);
      const off = (t, ph, d) => {
        const p = pt(t, ph);
        let dx = p[0], dy = p[1] - base(t);
        const l = Math.hypot(dx, dy) || 1;
        const dz = t > .95 ? d * (t - .95) / .05 : t < .03 ? -d * (.03 - t) / .03 : 0;
        return [ p[0] + dx / l * d, p[1] + dy / l * d, p[2] + dz ];
      };
      for (let i = 0; i <= NT2; i++) {
        const t = t0 + (t1 - t0) * i / NT2;
        for (let j = 0; j <= NPh; j++) {
          const ph = ph0 + (ph1 - ph0) * j / NPh;
          pos.push(...off(t, ph, th));
        }
      }
      for (let i = 0; i < NT2; i++) for (let j = 0; j < NPh; j++) {
        const a0 = i * (NPh + 1) + j, b0 = a0 + NPh + 1;
        idx.push(a0, b0, a0 + 1, b0, b0 + 1, a0 + 1);
      }
      const edge = t => {
        const st = pos.length / 3;
        for (let j = 0; j <= NPh; j++) {
          const ph = ph0 + (ph1 - ph0) * j / NPh;
          pos.push(...off(t, ph, 0), ...off(t, ph, th));
        }
        for (let j = 0; j < NPh; j++) {
          const a0 = st + j * 2;
          idx.push(a0, a0 + 2, a0 + 1, a0 + 1, a0 + 2, a0 + 3);
        }
      };
      if (t0 > 0) edge(t0);
      if (t1 < 1) edge(t1);
      const g = new THREE.BufferGeometry;
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat);
      m.castShadow = true;
      shoe.add(m);
    };
    const toeM = new THREE.MeshStandardMaterial({
      color: new THREE.Color(2365199).convertSRGBToLinear(),
      roughness: 1,
      side: THREE.DoubleSide
    });
    const heelM = new THREE.MeshStandardMaterial({
      color: new THREE.Color(4140578).convertSRGBToLinear(),
      roughness: .95,
      side: THREE.DoubleSide
    });
    layer(.74, 1, 0, Math.PI, toeM, .0022);
    layer(0, .17, 0, Math.PI * .24, heelM, .0018);
    layer(0, .17, Math.PI * .76, Math.PI, heelM, .0018);
  })();
  function printTexture() {
    const c = document.createElement("canvas");
    c.width = 1e3;
    c.height = 2e3;
    const x = c.getContext("2d");
    x.fillStyle = "#ffffff";
    x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = "#111";
    x.textBaseline = "alphabetic";
    x.font = "800 190px Outfit, Arial, sans-serif";
    x.fillText("licht", 90, 860);
    x.fillText("banner", 90, 1040);
    x.fillStyle = "#F7941D";
    x.fillText(".nl", 90, 1220);
    x.fillRect(95, 1310, 140, 14);
    x.fillStyle = "#777";
    x.font = "500 46px Outfit, Arial, sans-serif";
    x.fillText("Banners die wél opvallen.", 95, 1420);
    const t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 8;
    return t;
  }
  const SG = .02, SW = .015, ST = .0033;
  const REDGE = GOFF - GW / 2;
  const REDGE_B = GOFF_B - GW / 2;
  const PW = W - 2 * REDGE, PH = H - FOOT_H - REDGE - REDGE_B;
  const prints = [ 1, -1 ].map(side => {
    const mat = side > 0 ? new THREE.MeshStandardMaterial({
      map: printTexture(),
      emissive: 16777215,
      emissiveIntensity: 0,
      roughness: .85,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide
    }) : new THREE.MeshStandardMaterial({
      color: 723723,
      roughness: .95,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide
    });
    if (side > 0) mat.emissiveMap = mat.map;
    const g = new THREE.PlaneGeometry(PW, PH, 60, 120);
    const m = new THREE.Mesh(g, mat);
    m.userData.base = g.attributes.position.array.slice();
    const stripMat = new THREE.MeshStandardMaterial({
      color: 15987697,
      roughness: .45,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide
    });
    const strips = [];
    const flapMat = new THREE.MeshStandardMaterial({
      color: side > 0 ? 5395026 : 723723,
      emissive: side > 0 ? 15658734 : 0,
      emissiveIntensity: 0,
      roughness: .85,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide
    });
    m.userData.flapMat = flapMat;
    [ [ 0, -1 ], [ 0, 1 ], [ -1, 0 ], [ 1, 0 ] ].forEach(([nx, ny]) => {
      const along = nx === 0, half = (along ? PW : PH) / 2 - SG, n = along ? 40 : 80;
      const geo = new THREE.BufferGeometry;
      const arr = new Float32Array((n + 1) * 4 * 3), idx = [];
      for (let i = 0; i < n; i++) for (let f = 0; f < 4; f++) {
        const a0 = i * 4 + f, a1 = i * 4 + (f + 1) % 4, b0 = a0 + 4, b1 = a1 + 4;
        idx.push(a0, b0, a1, a1, b0, b1);
      }
      idx.push(0, 1, 2, 0, 2, 3);
      const e = n * 4;
      idx.push(e, e + 2, e + 1, e, e + 3, e + 2);
      geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
      geo.setIndex(idx);
      const sm2 = new THREE.Mesh(geo, stripMat);
      sm2.frustumCulled = false;
      m.add(sm2);
      const fgeo = new THREE.BufferGeometry;
      const farr = new Float32Array((n + 1) * 3 * 3), fidx = [];
      for (let i = 0; i < n; i++) for (let r = 0; r < 2; r++) {
        const a0 = i * 3 + r;
        fidx.push(a0, a0 + 3, a0 + 1, a0 + 1, a0 + 3, a0 + 4);
      }
      fgeo.setAttribute("position", new THREE.BufferAttribute(farr, 3));
      fgeo.setIndex(fidx);
      const fm = new THREE.Mesh(fgeo, flapMat);
      fm.frustumCulled = false;
      m.add(fm);
      strips.push({
        nx: nx,
        ny: ny,
        half: half,
        n: n,
        geo: geo,
        fgeo: fgeo
      });
    });
    m.userData.stripMat = stripMat;
    m.userData.strips = strips;
    const tabMat = new THREE.MeshStandardMaterial({
      color: 1118481,
      roughness: .7,
      transparent: true,
      opacity: 0
    });
    const tab = new THREE.Mesh(new THREE.BoxGeometry(.035, .05, .004), tabMat);
    tab.visible = false;
    m.add(tab);
    m.userData.tab = tab;
    m.userData.tabMat = tabMat;
    if (side < 0) m.rotation.y = Math.PI;
    m.frustumCulled = false;
    Object.assign(m.userData, {
      side: side,
      mat: mat
    });
    m.castShadow = true;
    root.add(m);
    return m;
  });
  if (document.fonts) document.fonts.ready.then(() => prints.filter(p => p.userData.side > 0).forEach(p => {
    const t = printTexture();
    p.userData.mat.map = t;
    p.userData.mat.emissiveMap = t;
    p.userData.mat.needsUpdate = true;
  }));
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.8), new THREE.MeshBasicMaterial({
    map: radialTex([ [ 0, "rgba(255,255,255,.85)" ], [ .35, "rgba(255,230,200,.35)" ], [ 1, "rgba(247,148,29,0)" ] ]),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide
  }));
  halo.position.set(0, H / 2, 0);
  scene.add(halo);
  const glowFront = new THREE.PointLight(16777215, 0, 6, 1.6);
  glowFront.position.set(0, 1.1, 1);
  scene.add(glowFront);
  const glowBack = new THREE.PointLight(16777215, 0, 6, 1.6);
  glowBack.position.set(0, 1.1, -1);
  scene.add(glowBack);
  function V(x, y, z) {
    return new THREE.Vector3(x, y, z);
  }
  function makeArrow(from, dir, len) {
    const g = new THREE.Group;
    const m = new THREE.MeshBasicMaterial({
      color: ORANGE,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.028, .028, len - .2, 16), m);
    shaft.position.y = (len - .2) / 2;
    g.add(shaft);
    const head = new THREE.Mesh(new THREE.ConeGeometry(.09, .22, 24), m);
    head.position.y = len - .11;
    g.add(head);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(.45, len + .3), new THREE.MeshBasicMaterial({
      map: radialTex([ [ 0, "rgba(255,255,255,.6)" ], [ 1, "rgba(255,255,255,0)" ] ]),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    }));
    glow.position.y = len / 2;
    g.add(glow);
    const d = dir.clone().normalize();
    g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    g.position.copy(from);
    g.userData = {
      base: from.clone(),
      dir: d,
      mats: [ m, glow.material ]
    };
    scene.add(g);
    return g;
  }
  const ARROWS = [ [], [], [], [], [], [] ];
  const START = {
    out: 0,
    bag: 1,
    lid: 0,
    u: 0,
    pole: 0,
    feet: 0,
    raise: 1,
    flip: 0,
    fabF: 0,
    fabB: 0,
    shoe: 0,
    light: 0
  };
  const state = {
    ...START
  };
  let from = {
    ...state
  }, to = {
    ...STEPS[0].target
  }, t0 = performance.now(), dur = REDUCED ? 1 : 1900;
  let tweenP = 1, topGate = 1;
  let current = 0, shown = 0;
  const cam = {
    yaw: .6,
    pitch: .6,
    r: 5,
    tx: -1,
    ty: .3,
    tz: 0
  };
  let user = {
    yaw: 0,
    pitch: 0,
    r: 0
  };
  function ease(t) {
    return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  function apply() {
    const geo = layoutFrame(state.u, state.feet);
    const oe = ease(state.out), re = ease(state.raise);
    const fl = ease(state.flip);
    const lift = (1 - re) * (DEPTH / 2 + .005 + FOOT_H * (1 - ease(state.feet)) + ease(state.feet) * .17) + (1 - re) * Math.sin(Math.PI * fl) * .55;
    const inBag = V(TROLLEY.x + .04, .032 + DEPTH / 2, TROLLEY.z + .0795);
    root.position.set(inBag.x * (1 - oe), inBag.y * (1 - oe) + lift * oe + Math.sin(Math.PI * oe) * .45, inBag.z * (1 - oe));
    root.rotation.set(-Math.PI / 2 * (1 - Math.min(oe, re)), Math.PI * fl, 0);
    bagMats.forEach(m => m.opacity = state.bag * (m.userData.op || 1));
    cableGrp.visible = false;
    {
      const se = state.shoe <= .5 ? ease(state.shoe * 2) : ease((1 - state.shoe) * 2);
      shoe.visible = se > .01;
      shoe.position.set(.05, 0, -2 - .1425 - .0012 - (1 - se) * .35);
      shoe.rotation.y = 0;
    }
    trolley.visible = state.bag > .01;
    {
      const le = ease(state.lid);
      const OPEN = Math.PI * .64;
      lidHinge.rotation.x = Math.PI - OPEN * le;
      const u = hingeStrip.userData;
      lidHinge.updateMatrixWorld(true);
      const Bp = trolley.worldToLocal(u.lidPivot.localToWorld(u.lidPt.clone())), A = u.A, d = Bp.clone().sub(A), len = d.length();
      hingeStrip.visible = len > .004;
      hingeStrip.position.copy(A).add(Bp).multiplyScalar(.5);
      hingeStrip.scale.y = Math.max(len, .001);
      hingeStrip.rotation.set(Math.atan2(d.z, d.y), 0, 0);
    }
    const pe = ease(state.pole);
    pole.position.set(0, geo.mid + (1 - pe) * 1.3, 0);
    poleMat.opacity = clamp(state.pole * 2.5, 0, 1);
    pole.visible = state.pole > .01;
    prints.forEach(p => {
      const key = p.userData.side > 0 ? "fabF" : "fabB", k = state[key];
      const sm = x => x * x * (3 - 2 * x);
      const a = sm(seg(k, 0, .3)), b = sm(seg(k, .3, .55)), c = sm(seg(k, .55, .85)), d = sm(seg(k, .85, 1));
      p.position.set(0, Y0 + (H - PROF - FOOT_H) / 2 + (REDGE_B - REDGE) / 2, p.userData.side * (DEPTH / 2 + .002));
      const pos = p.geometry.attributes.position, base = p.userData.base, far = 1.1 * (1 - a), bulge = .09;
      const removing = to[key] < from[key], r = 1 - k;
      const peel = sm(seg(r, 0, .75)) * 1.35, away = sm(seg(r, .7, 1)), diag = Math.hypot(PW, PH);
      let cornerZ = 0;
      const zAt = (sx, sy) => {
        let z, pr;
        if (removing) {
          const dn = Math.hypot((sx + 1) * PW / 2, (sy + 1) * PH / 2) / diag;
          z = .32 * sm(clamp((peel - dn) / .3, 0, 1)) + 1.1 * away;
          pr = 1 - clamp(z / .03, 0, 1);
        } else {
          const ex = (1 - Math.abs(sx)) * PW / 2, ey = (1 - Math.abs(sy)) * PH / 2;
          const gC = sm(clamp(Math.hypot(ex, ey) / .28, 0, 1));
          const gE = sm(clamp(Math.min(ex, ey) / .22, 0, 1));
          const wT = sm(clamp((sy - .3) / .5, 0, 1)), cc = c * (1 - wT) + Math.min(c, topGate) * wT;
          const shape = (1 - b + b * gC) * (1 - cc) + gE * cc;
          pr = clamp(1 - shape * 1.6, 0, 1) * clamp(b * 3, 0, 1);
          z = Math.max(0, far + bulge * shape * (1 - d));
          const th = Math.PI / 2 * sm(clamp(pr * 2, 0, 1)), dr = sm(clamp(pr * 2 - 1, 0, 1));
          z += SW * Math.sin(th) * (1 - dr) * (1 - sm(clamp(Math.min(ex, ey) / .05, 0, 1)));
        }
        return [ z, pr ];
      };
      for (let i = 0; i < pos.count; i++) {
        const sx = base[i * 3] / (PW / 2), sy = base[i * 3 + 1] / (PH / 2);
        const z = zAt(sx, sy)[0];
        pos.array[i * 3 + 2] = z;
        if (sx < -.999 && sy < -.999) cornerZ = z;
      }
      pos.needsUpdate = true;
      p.geometry.computeVertexNormals();
      p.userData.strips.forEach(st => {
        const a = st.geo.attributes.position.array;
        for (let i = 0; i <= st.n; i++) {
          const t = -st.half + 2 * st.half * i / st.n;
          const x = st.nx !== 0 ? st.nx * PW / 2 : t, y = st.ny !== 0 ? st.ny * PH / 2 : t;
          const [z, pr] = zAt(x / (PW / 2), y / (PH / 2));
          const th = Math.PI / 2 * sm(clamp(pr * 2, 0, 1)), c = Math.cos(th), sn = Math.sin(th);
          const o = i * 12, z0 = z - 8e-4, wx = st.nx * SW * c, wy = st.ny * SW * c, wz = -SW * sn;
          const tx = -st.nx * ST * sn, ty = -st.ny * ST * sn, tz = -ST * c;
          a[o] = x;
          a[o + 1] = y;
          a[o + 2] = z0;
          a[o + 3] = x + wx;
          a[o + 4] = y + wy;
          a[o + 5] = z0 + wz;
          a[o + 6] = x + wx + tx;
          a[o + 7] = y + wy + ty;
          a[o + 8] = z0 + wz + tz;
          a[o + 9] = x + tx;
          a[o + 10] = y + ty;
          a[o + 11] = z0 + tz;
          {
            const full = (st.nx !== 0 ? PH : PW) / 2, tf = t * full / st.half;
            const xf = st.nx !== 0 ? st.nx * PW / 2 : tf, yf = st.ny !== 0 ? st.ny * PH / 2 : tf;
            const [zf, prf] = zAt(xf / (PW / 2), yf / (PH / 2));
            const thf = Math.PI / 2 * sm(clamp(prf * 2, 0, 1)), cf = Math.cos(thf), sf = Math.sin(thf);
            const z0f = zf - 8e-4, wxf = st.nx * SW * cf, wyf = st.ny * SW * cf, wzf = -SW * sf, k = 8e-4 / ST;
            const uxf = st.nx * ST * sf * k, uyf = st.ny * ST * sf * k, uzf = ST * cf * k;
            const fa = st.fgeo.attributes.position.array, q = i * 9;
            fa[q] = xf - st.nx * .005;
            fa[q + 1] = yf - st.ny * .005;
            fa[q + 2] = zf - 3e-4;
            fa[q + 3] = xf + uxf;
            fa[q + 4] = yf + uyf;
            fa[q + 5] = z0f + uzf;
            fa[q + 6] = xf + wxf + uxf;
            fa[q + 7] = yf + wyf + uyf;
            fa[q + 8] = z0f + wzf + uzf;
          }
        }
        st.geo.attributes.position.needsUpdate = true;
        st.geo.computeVertexNormals();
        st.fgeo.attributes.position.needsUpdate = true;
        st.fgeo.computeVertexNormals();
      });
      p.userData.tab.position.set(-PW / 2 + .03, -PH / 2 + .02, cornerZ + .003);
      const op = removing ? clamp(k * 6, 0, 1) : clamp(k * 3.4, 0, 1);
      p.userData.mat.opacity = op;
      p.userData.stripMat.opacity = op;
      p.userData.flapMat.opacity = op;
      p.userData.tabMat.opacity = op;
      const tr = op < .999;
      if (p.userData.mat.transparent !== tr) {
        p.userData.mat.transparent = tr;
        p.userData.mat.needsUpdate = true;
      }
      if (p.userData.side > 0) {
        p.userData.mat.emissiveIntensity = state.light * 1;
        p.userData.mat.color.setScalar(.32 * (1 - state.light));
        p.userData.flapMat.color.copy(p.userData.mat.color);
        p.userData.flapMat.emissiveIntensity = state.light * .95;
      }
      p.visible = k > .001;
    });
    ledMat.opacity = state.light;
    lensMat.emissiveIntensity = state.light * 1.5;
    lensCoreMat.emissiveIntensity = state.light * 4;
    halo.material.opacity = 0;
    halo.visible = false;
    floorGlow.material.opacity = 0;
    floorGlow.visible = false;
    glowFront.intensity = 0;
    glowBack.intensity = 0;
    hemi.intensity = .45 - state.light * .15;
    key.intensity = 1 - state.light * .35;
    return geo;
  }
  let fastNow = false;
  function playStep(n, fast) {
    fastNow = !!fast;
    current = n;
    from = {
      ...state
    };
    to = {
      ...STEPS[n].target
    };
    t0 = performance.now();
    dur = REDUCED ? 1 : STEPS[n].dur || 2e3;
    if (!REDUCED && (to.fabF < from.fabF || to.fabB < from.fabB)) dur = Math.max(dur, 5500);
    if (fast && !REDUCED) dur = Math.min(dur, to.u !== from.u || to.fabF !== from.fabF || to.fabB !== from.fabB || to.flip !== from.flip || to.raise !== from.raise ? 1400 : 550);
    user = {
      yaw: 0,
      pitch: 0,
      r: 0
    };
  }
  let queue = [];
  function goTo(n) {
    n = clamp(n, 0, STEPS.length - 1);
    shown = n;
    renderUI();
    const busy = performance.now() - t0 < dur;
    if (n === current) {
      queue = [];
      if (!busy) playStep(n, false); else {}
      return;
    }
    const dir = n > current ? 1 : -1;
    queue = [];
    if (busy) queue.push(current);
    for (let i = current + dir; i !== n + dir; i += dir) queue.push(i);
    nextInQueue();
  }
  function nextInQueue() {
    if (!queue.length) return;
    const n = queue.shift();
    playStep(n, queue.length > 0);
  }
  const $ = id => document.getElementById(id);
  const stepsEl = $("steps");
  STEPS.forEach((s, i) => {
    const b = document.createElement("button");
    b.className = "step";
    b.id = "step-" + (i + 1);
    b.innerHTML = `<span class="circle">${i + 1}</span>`;
    b.setAttribute("aria-label", `Stap ${i + 1}: ${s.label}`);
    b.title = s.label;
    b.addEventListener("click", () => goTo(i));
    stepsEl.appendChild(b);
  });
  let swapTimer, firstRender = true;
  document.querySelector(".stepsView").addEventListener("scroll", e => {
    e.target.scrollLeft = 0;
  });
  function renderUI() {
    const first = Math.max(0, Math.min(shown - 2, STEPS.length - 5));
    stepsEl.style.transform = `translateX(${-first * 150}px)`;
    [ ...stepsEl.children ].forEach((b, i) => {
      b.tabIndex = i >= first && i < first + 5 ? 0 : -1;
      b.classList.toggle("active", i === shown);
      b.classList.toggle("done", i < shown);
      b.setAttribute("aria-shown", i === shown ? "step" : "false");
    });
    $("prev").disabled = shown === 0;
    $("next").textContent = shown === STEPS.length - 1 ? "Opnieuw" : "Volgende";
    const write = () => {
      const s = STEPS[shown];
      $("title").textContent = s.title;
      $("desc").textContent = s.desc;
      $("swap").classList.remove("out");
    };
    if (firstRender || REDUCED) {
      firstRender = false;
      write();
      return;
    }
    $("swap").classList.add("out");
    clearTimeout(swapTimer);
    swapTimer = setTimeout(write, 220);
  }
  $("prev").onclick = () => goTo(shown - 1);
  function restart() {
    queue = [];
    Object.assign(state, START);
    current = 0;
    shown = 0;
    renderUI();
    playStep(0, false);
  }
  $("next").onclick = () => {
    if (shown === STEPS.length - 1) restart(); else goTo(shown + 1);
  };
  addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    if (e.repeat) return;
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    if (e.key === "ArrowRight") {
      if (shown < STEPS.length - 1) goTo(shown + 1);
    } else if (shown > 0) goTo(shown - 1);
  });
  let drag = null, lastInteract = 0;
  canvas.addEventListener("pointerdown", e => {
    drag = {
      x: e.clientX,
      y: e.clientY,
      yaw: user.yaw,
      pitch: user.pitch
    };
    canvas.setPointerCapture(e.pointerId);
    lastInteract = performance.now();
  });
  canvas.addEventListener("pointermove", e => {
    if (!drag) return;
    user.yaw = drag.yaw - (e.clientX - drag.x) * .006;
    user.pitch = clamp(drag.pitch + (e.clientY - drag.y) * .004, -.25, .5);
    lastInteract = performance.now();
  });
  addEventListener("pointerup", () => drag = null);
  canvas.addEventListener("pointercancel", () => drag = null);
  canvas.addEventListener("wheel", e => {
    if (embedded && !e.ctrlKey) return;
    e.preventDefault();
    user.r = clamp(user.r + e.deltaY * .003, -1.4, 2.5);
    lastInteract = performance.now();
  }, {
    passive: false
  });
  function frame(now) {
    if (queue.length && now - t0 >= dur) nextInQueue();
    const p = clamp((now - t0) / dur, 0, 1);
    tweenP = p;
    const e = STEPS[current].fastStart ? 1 - Math.pow(1 - p, 2.2) : ease(p);
    const stg = STEPS[current].stage;
    topGate = stg && stg.topEdge && current === shown && to.fabF > from.fabF ? ease(clamp((p - stg.topEdge[0]) / (stg.topEdge[1] - stg.topEdge[0]), 0, 1)) : 1;
    const sk = STEPS[current].shoeKeys;
    for (const k in to) {
      let ek = e;
      if (k === "shoe") {
        if (to.shoe < from.shoe) state.shoe = to.shoe; else if (sk && to.shoe !== from.shoe && current === shown && !queue.length && !fastNow) {
          let v = 1;
          for (let i = 1; i < sk.length; i++) if (p <= sk[i][0]) {
            const [a0, b0] = sk[i - 1], [a1, b1] = sk[i];
            v = b0 + (b1 - b0) * ease(clamp((p - a0) / (a1 - a0), 0, 1));
            break;
          }
          state.shoe = v;
        } else state.shoe = to.shoe;
        continue;
      }
      if (stg && stg[k] && to[k] !== from[k] && current === shown) {
        const [a, b] = stg[k];
        ek = ease(clamp((p - a) / (b - a), 0, 1));
      }
      state[k] = from[k] + (to[k] - from[k]) * ek;
    }
    apply();
    const tt = now / 1e3;
    ARROWS.forEach((list, i) => list.forEach(a => {
      const tgt = i === current ? 1 : 0;
      const o = a.userData.mats[0].opacity + (tgt - a.userData.mats[0].opacity) * .12;
      a.userData.mats[0].opacity = o;
      a.userData.mats[1].opacity = o * .6;
      const pulse = REDUCED ? 0 : tt * 1.4 % 1 * .18;
      a.position.copy(a.userData.base).addScaledVector(a.userData.dir, pulse);
      a.visible = o > .01;
    }));
    const sc = STEPS[current].cam;
    const sway = REDUCED || now - lastInteract < 4e3 ? 0 : Math.sin(tt * .22) * .16;
    const goal = {
      yaw: sc.yaw + user.yaw + sway,
      pitch: clamp(sc.pitch + user.pitch, -.1, 1.3),
      r: sc.r + user.r,
      tx: sc.t[0],
      ty: sc.t[1],
      tz: sc.t[2]
    };
    for (const k in cam) cam[k] += (goal[k] - cam[k]) * (drag ? .25 : .035);
    target.set(cam.tx, cam.ty, cam.tz);
    camera.position.set(target.x + Math.sin(cam.yaw) * Math.cos(cam.pitch) * cam.r, target.y + Math.sin(cam.pitch) * cam.r + .1, target.z + Math.cos(cam.yaw) * Math.cos(cam.pitch) * cam.r);
    camera.lookAt(target);
    renderer.autoClear = true;
    floor.visible = false;
    floorGlow.visible = false;
    scene.scale.y = -1;
    renderer.render(scene, camera);
    scene.scale.y = 1;
    floor.visible = true;
    renderer.autoClear = false;
    renderer.clearDepth();
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  renderUI();
  requestAnimationFrame(frame);
})();
