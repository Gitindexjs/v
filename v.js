let fs = require('fs');

let d = JSON.parse(fs.readFileSync('w.json', { encoding: 'utf8' }));

let IB = (s) => {
  let r = [];
  for (let i = 0; i < s; i++) {
    r.push([]);
    for (let j = 0; j < s; j++) {
      r[i].push(0);
    }
  }
  return r;
};

let BF = (B) => {
  for (let i = 0; i < B.length; i++) {
    for (let j = 0; j < B[i].length; j++) {
      if (B[i][j] === 0) {
        return false;
      }
    }
  }
  return true;
};

let wBounds = (p, s) => {
  for (let i = 0; i < p.length; i++) {
    if (p[i] < 0 || p[i] >= s) {
      return false;
    }
  }
  return true;
};

let P = (s, D, B, W) => {
  let v = [
    (Math.floor(D / 3) + 1) % 2,
    -1 * Math.floor(D / 2) + ((D + 1) % 2) * ((Math.floor(D / 2) + 1) % 2),
  ];
  let c = s.slice();
  let C = [];
  while (wBounds(c, B.length)) {
    if (B[c[0]][c[1]] !== 0) {
      C.push(B[c[0]][c[1]]);
      c = c.map((x, i) => x + v[i]);
    } else {
      break;
    }
  }
  let p = [];
  for (let u = 0; u < W.length; u++) {
    let mC = true;
    for (let v = 0; v < C.length; v++) {
      if (W[u][v] !== C[v]) {
        mC = false;
        break;
      }
    }
    if (mC) {
      p.push(W[u]);
    }
  }
  return p;
};

function mB(s, d, w, b) {
  for (let i = 0; i < w.length; i++) {
    let c = s.map((x, i) => x + d[i]);
    b[c[0]][c[1]] = w[i];
  }
}

let s = 5;
let B = IB(s);
let T = [];
let tD = [0, 1];
let Cp = [0, 0];
let wD = [1, 0];
while (!BF(B)) {
  let gP = P(Cp, wD, B, d);
  if (gP.length === 0) {
    Cp = Cp.map((x, i) => x - tD[i]);
    mB()
  }
  let sP = gP[Math.floor(Math.random() * gP.length)];
  T.push(sP);
  mB(Cp, wD, sP, B);
  Cp = Cp.map((x, i) => x + tD[i]);
}
