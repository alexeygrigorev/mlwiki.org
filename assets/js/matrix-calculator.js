// Matrix calculator — Group E of the calculators extension plan
// (bots-management context/research/mlwiki-calculators-extension-plan-2026-12-26.md).
// One component, nine modes: markov, triangular, inverse (Gauss-Jordan),
// definite, norms, projection, gramschmidt, permutation, eigen.
// Dependency-free. The maths core is exported so Node can verify it
// against numpy/scipy references; the DOM layer at the bottom only
// mounts when a document exists.

export const fmt = value => {
  if (typeof value !== "number") return String(value);
  if (!Number.isFinite(value)) return String(value);
  if (Math.abs(value) < 5e-11) return "0";
  return String(Number(value.toPrecision(7)));
};

export const fmtComplex = z => {
  const re = fmt(z.re), im = fmt(Math.abs(z.im));
  if (Math.abs(z.im) < 5e-11) return re;
  if (Math.abs(z.re) < 5e-11) return `${z.im < 0 ? "−" : ""}${im}i`;
  return `${re} ${z.im < 0 ? "−" : "+"} ${im}i`;
};

export const transpose = a => a[0].map((_, j) => a.map(row => row[j]));
export const matMul = (a, b) => {
  const bt = transpose(b);
  return a.map(row => bt.map(col => row.reduce((s, v, i) => s + v * col[i], 0)));
};
export const matVec = (a, x) => a.map(row => row.reduce((s, v, i) => s + v * x[i], 0));
export const identity = n => Array.from({length: n}, (_, i) =>
  Array.from({length: n}, (_, j) => Number(i === j)));
export const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
export const norm = a => Math.hypot(...a);
export const scaleVec = (a, c) => a.map(v => v * c);
export const subVec = (a, b) => a.map((v, i) => v - b[i]);

export function det(a) {
  const n = a.length;
  if (n === 1) return a[0][0];
  if (n === 2) return a[0][0] * a[1][1] - a[0][1] * a[1][0];
  let total = 0;
  for (let j = 0; j < n; j++) {
    const minor = a.slice(1).map(row => row.filter((_, k) => k !== j));
    total += (j % 2 ? -1 : 1) * a[0][j] * det(minor);
  }
  return total;
}

// Gaussian elimination with partial pivoting. Returns null when singular.
export function solveLinear(a, b) {
  const n = a.length;
  const m = a.map((row, i) => [...row, b[i]]);
  const scaleMax = Math.max(...a.flatMap(row => row.map(Math.abs)), 1);
  for (let col = 0, row = 0; col < n && row < n; col++, row++) {
    let best = row;
    for (let i = row + 1; i < n; i++) {
      if (Math.abs(m[i][col]) > Math.abs(m[best][col])) best = i;
    }
    if (Math.abs(m[best][col]) < 1e-12 * scaleMax) return null;
    [m[row], m[best]] = [m[best], m[row]];
    for (let i = row + 1; i < n; i++) {
      const f = m[i][col] / m[row][col];
      if (!f) continue;
      for (let j = col; j <= n; j++) m[i][j] -= f * m[row][j];
    }
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    x[i] = (m[i][n] - m[i].slice(i + 1, n).reduce((s, v, k) => s + v * x[i + 1 + k], 0)) / m[i][i];
  }
  return x;
}

export function matPow(a, n) {
  let result = identity(a.length);
  let base = a.map(row => row.slice());
  let k = n;
  while (k > 0) {
    if (k % 2) result = matMul(result, base);
    k = Math.floor(k / 2);
    if (k) base = matMul(base, base);
  }
  return result;
}

// --- Mode: Markov chain (column-stochastic, u' = P u, as on the page) ---
export function markov(P, u0, steps) {
  const n = P.length;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (P[i][j] < -1e-12 || P[i][j] > 1 + 1e-12) {
        throw new Error(`Entry (${i + 1}, ${j + 1}) of P is outside [0, 1].`);
      }
    }
  }
  for (let j = 0; j < n; j++) {
    const s = P.reduce((sum, row) => sum + row[j], 0);
    if (Math.abs(s - 1) > 1e-6) {
      throw new Error(`Column ${j + 1} of P sums to ${fmt(s)}, not 1: P is not stochastic.`);
    }
  }
  const states = [u0.slice()];
  for (let k = 0; k < steps; k++) states.push(matVec(P, states[k]));
  const system = P.map((row, i) => row.map((v, j) => v - (i === j ? 1 : 0)));
  system[n - 1] = new Array(n).fill(1);
  const rhs = new Array(n).fill(0); rhs[n - 1] = 1;
  let stationary = solveLinear(system, rhs);
  if (!stationary) { // periodic / degenerate chain: fall back to long iteration
    let s = u0.slice();
    for (let k = 0; k < 1000; k++) s = matVec(P, s);
    stationary = s;
  }
  return {states, Pn: matPow(P, steps), stationary};
}

// --- Mode: triangular solver with substitution steps ---
export function triangularSolve(A, b, upper) {
  const n = A.length;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const mustBeZero = upper ? j < i : j > i;
      if (mustBeZero && Math.abs(A[i][j]) > 1e-12) {
        throw new Error(`Entry (${i + 1}, ${j + 1}) is ${fmt(A[i][j])}: the matrix is not ${upper ? "upper" : "lower"} triangular.`);
      }
    }
    if (Math.abs(A[i][i]) < 1e-12) throw new Error(`Diagonal entry ${i + 1} is zero: no unique solution.`);
  }
  const x = new Array(n).fill(0);
  const steps = [];
  const order = upper ? [...Array(n).keys()].reverse() : [...Array(n).keys()];
  for (const i of order) {
    const known = (upper ? range(i + 1, n) : range(0, i))
      .filter(j => A[i][j] !== 0);
    const terms = known.map(j => `${fmt(A[i][j])}·${fmt(x[j])}`).join(" + ");
    const sub = known.reduce((s, j) => s + A[i][j] * x[j], 0);
    x[i] = (b[i] - sub) / A[i][i];
    steps.push(known.length
      ? `Row ${i + 1}: x${sub1(i)} = (${fmt(b[i])} − (${terms})) / ${fmt(A[i][i])} = ${fmt(x[i])}`
      : `Row ${i + 1}: x${sub1(i)} = ${fmt(b[i])} / ${fmt(A[i][i])} = ${fmt(x[i])}`);
  }
  return {x, steps};
}
const range = (a, b) => Array.from({length: b - a}, (_, i) => a + i);
const sub1 = i => "₁₂₃₄₅₆₇₈₉"[i] || String(i + 1);

// --- Mode: Gauss-Jordan inverse stepper on [A | I] ---
export function gaussJordan(A) {
  const n = A.length;
  const m = A.map((row, i) => [...row, ...identity(n)[i]]);
  const steps = [{note: "Start: the augmented matrix [A | I]", matrix: m.map(r => r.slice())}];
  const scaleMax = Math.max(...A.flatMap(row => row.map(Math.abs)), 1);
  for (let col = 0; col < n; col++) {
    let best = col;
    for (let i = col + 1; i < n; i++) {
      if (Math.abs(m[i][col]) > Math.abs(m[best][col])) best = i;
    }
    if (Math.abs(m[best][col]) < 1e-12 * scaleMax) {
      return {inverse: null, steps};
    }
    if (best !== col) {
      [m[col], m[best]] = [m[best], m[col]];
      steps.push({note: `Swap rows ${col + 1} and ${best + 1}`, matrix: m.map(r => r.slice())});
    }
    const pivot = m[col][col];
    if (Math.abs(pivot - 1) > 1e-12) {
      for (let j = 0; j < 2 * n; j++) m[col][j] /= pivot;
      steps.push({note: `Divide row ${col + 1} by ${fmt(pivot)}`, matrix: m.map(r => r.slice())});
    }
    for (let i = 0; i < n; i++) {
      if (i === col) continue;
      const f = m[i][col];
      if (Math.abs(f) < 1e-12) continue;
      for (let j = 0; j < 2 * n; j++) m[i][j] -= f * m[col][j];
      m[i][col] = 0;
      steps.push({note: `Row ${i + 1} − ${fmt(f)} × row ${col + 1}`, matrix: m.map(r => r.slice())});
    }
  }
  return {inverse: m.map(row => row.slice(n)), steps};
}

// --- Symmetric eigenvalues: cyclic Jacobi (eigenvalues + eigenvectors) ---
export function symmetricEigen(matrix) {
  const a = matrix.map(row => row.slice());
  const n = a.length;
  let vectors = identity(n);
  const tol = 1e-13 * Math.max(...matrix.flatMap(row => row.map(Math.abs)), 1);
  for (let sweep = 0; sweep < 50; sweep++) {
    let changed = false;
    for (let p = 0; p < n; p++) {
      for (let q = p + 1; q < n; q++) {
        const apq = a[p][q];
        if (Math.abs(apq) <= tol) continue;
        changed = true;
        const tau = (a[q][q] - a[p][p]) / (2 * apq);
        const t = (tau < 0 ? -1 : 1) / (Math.abs(tau) + Math.hypot(1, tau));
        const c = 1 / Math.hypot(1, t), s = t * c;
        a[p][p] -= t * apq; a[q][q] += t * apq; a[p][q] = a[q][p] = 0;
        for (let i = 0; i < n; i++) {
          if (i !== p && i !== q) {
            const aip = a[i][p], aiq = a[i][q];
            a[i][p] = a[p][i] = c * aip - s * aiq;
            a[i][q] = a[q][i] = s * aip + c * aiq;
          }
          const vip = vectors[i][p], viq = vectors[i][q];
          vectors[i][p] = c * vip - s * viq;
          vectors[i][q] = s * vip + c * viq;
        }
      }
    }
    if (!changed) break;
  }
  const order = a.map((_, i) => i).sort((i, j) => a[j][j] - a[i][i]);
  return {
    values: order.map(i => a[i][i]),
    vectors: order.map(i => vectors.map(row => row[i])),
  };
}

// --- Mode: definiteness workbench ---
export function definiteness(A, x) {
  const n = A.length;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (Math.abs(A[i][j] - A[j][i]) > 1e-9) {
        throw new Error(`A is not symmetric: entry (${i + 1}, ${j + 1}) differs from (${j + 1}, ${i + 1}). Definiteness is defined for symmetric matrices.`);
      }
    }
  }
  const minors = [];
  for (let k = 1; k <= n; k++) {
    minors.push(det(A.slice(0, k).map(row => row.slice(0, k))));
  }
  const {values} = symmetricEigen(A);
  const quadForm = dot(x, matVec(A, x));
  const tol = 1e-9 * Math.max(...values.map(Math.abs), 1);
  let verdict;
  if (values.every(v => v > tol)) verdict = "Positive definite: every eigenvalue is positive (equivalently, all leading principal minors are positive).";
  else if (values.every(v => v >= -tol) && values.some(v => Math.abs(v) <= tol)) verdict = "Positive semidefinite: no negative eigenvalue, but a zero eigenvalue — some nonzero x gives xᵀAx = 0.";
  else if (values.every(v => v < -tol)) verdict = "Negative definite: every eigenvalue is negative.";
  else if (values.every(v => v <= tol) && values.some(v => Math.abs(v) <= tol)) verdict = "Negative semidefinite: no positive eigenvalue, but a zero eigenvalue.";
  else verdict = "Indefinite: eigenvalues of both signs — the form takes both positive and negative values.";
  return {minors, eigenvalues: values, quadForm, verdict};
}

// --- Mode: matrix norms ---
export function matrixNorms(A) {
  const flat = A.flat();
  const sumSquares = dot(flat, flat);
  const frobenius = Math.sqrt(sumSquares);
  const one = Math.max(...transpose(A).map(col => col.reduce((s, v) => s + Math.abs(v), 0)));
  const inf = Math.max(...A.map(row => row.reduce((s, v) => s + Math.abs(v), 0)));
  const ata = matMul(transpose(A), A);
  const {values} = symmetricEigen(ata);
  const spectral = Math.sqrt(Math.max(values[0], 0));
  return {sumSquares, frobenius, one, inf, spectral};
}

// --- Mode: projection ---
export function projectionLine(a, b) {
  if (norm(a) < 1e-12) throw new Error("The line direction a must be nonzero.");
  const coef = dot(a, b) / dot(a, a);
  const p = scaleVec(a, coef);
  const residual = subVec(b, p);
  return {coef, p, residual, residualDotA: dot(a, residual)};
}

export function projectionBasis(qs, b) {
  qs.forEach((q, i) => {
    if (Math.abs(norm(q) - 1) > 1e-6) throw new Error(`q${i + 1} is not a unit vector: its length is ${fmt(norm(q))}.`);
    qs.forEach((r, j) => {
      if (j > i && Math.abs(dot(q, r)) > 1e-6) throw new Error(`q${i + 1} and q${j + 1} are not orthogonal: their dot product is ${fmt(dot(q, r))}.`);
    });
  });
  const coefs = qs.map(q => dot(q, b));
  const p = qs.reduce((acc, q, i) => acc.map((v, k) => v + coefs[i] * q[k]), new Array(b.length).fill(0));
  const residual = subVec(b, p);
  return {coefs, p, residual, residualDots: qs.map(q => dot(q, residual))};
}

// --- Mode: Gram-Schmidt with steps ---
export function gramSchmidt(vectors) {
  const vs = [], qs = [], steps = [], dependent = [];
  vectors.forEach((a, i) => {
    let v = a.slice();
    const parts = [`a${sub1(i)} = (${a.map(fmt).join(", ")})`];
    vs.forEach((u, j) => {
      if (dependent[j]) return;
      const coef = dot(u, a) / dot(u, u);
      v = subVec(v, scaleVec(u, coef));
      parts.push(`− ${fmt(coef)}·v${sub1(j)}`);
    });
    const isDependent = norm(v) <= 1e-10 * Math.max(norm(a), 1) ;
    dependent.push(isDependent);
    vs.push(v);
    qs.push(isDependent ? null : scaleVec(v, 1 / norm(v)));
    steps.push(isDependent
      ? `v${sub1(i)} = ${parts.join(" ")} = 0: a${sub1(i)} is a combination of the earlier vectors, so it adds no new direction.`
      : `v${sub1(i)} = ${parts.join(" ")} = (${v.map(fmt).join(", ")}),  q${sub1(i)} = v${sub1(i)} / ${fmt(norm(v))}`);
  });
  return {vs, qs, steps, dependent};
}

// --- Mode: permutation matrices ---
export function permutationMatrix(perm) {
  const n = perm.length;
  return perm.map(p => Array.from({length: n}, (_, j) => Number(j === p)));
}

export function permutationSwaps(perm) {
  const n = perm.length;
  const seen = new Array(n).fill(false);
  const swaps = [];
  for (let i = 0; i < n; i++) {
    if (seen[i] || perm[i] === i) { seen[i] = true; continue; }
    const cycle = [];
    let k = i;
    while (!seen[k]) { seen[k] = true; cycle.push(k); k = perm[k]; }
    for (let t = cycle.length - 1; t >= 1; t--) swaps.push([cycle[0], cycle[t]]);
  }
  return swaps;
}

// --- Mode: 2x2 eigendecomposition ---
function nullVector2(M) {
  const candidates = [
    [M[0][1], -M[0][0]],
    [-M[1][1], M[1][0]],
  ];
  const best = candidates.reduce((x, y) => (norm(y) > norm(x) ? y : x));
  if (norm(best) < 1e-14) return null;
  const v = scaleVec(best, 1 / norm(best));
  const pivot = Math.abs(v[0]) >= Math.abs(v[1]) ? 0 : 1;
  return v[pivot] < 0 ? scaleVec(v, -1) : v;
}

export function eigen2(A) {
  const [[a, b], [c, d]] = A;
  const trace = a + d, determinant = det(A);
  const disc = trace * trace - 4 * determinant;
  const tol = 1e-10 * Math.max(trace * trace, Math.abs(determinant), 1);
  const result = {trace, determinant, disc};
  if (disc > tol) {
    const root = Math.sqrt(disc);
    const lambdas = [(trace + root) / 2, (trace - root) / 2];
    const vectors = lambdas.map(lam => nullVector2([[a - lam, b], [c, d - lam]]));
    const S = transpose(vectors); // eigenvectors as columns
    const D = [[lambdas[0], 0], [0, lambdas[1]]];
    const detS = det(S);
    const Sinv = [[S[1][1] / detS, -S[0][1] / detS], [-S[1][0] / detS, S[0][0] / detS]];
    const check = matMul(matMul(S, D), Sinv);
    const error = Math.max(...check.flatMap((row, i) => row.map((v, j) => Math.abs(v - A[i][j]))));
    return {...result, kind: "real", lambdas, vectors, S, D, Sinv, check, error};
  }
  if (disc < -tol) {
    const alpha = trace / 2, beta = Math.sqrt(-disc) / 2;
    const lam = {re: alpha, im: beta};
    // Eigenvector for alpha + beta*i: candidates (b, lam - a) and (lam - d, c) in C^2.
    const cand = [
      [{re: b, im: 0}, {re: alpha - a, im: beta}],
      [{re: alpha - d, im: beta}, {re: c, im: 0}],
    ];
    const cmod = z => Math.hypot(z.re, z.im);
    const pick = cand.reduce((x, y) => (Math.hypot(...y.map(cmod)) > Math.hypot(...x.map(cmod)) ? y : x));
    const len = Math.hypot(...pick.map(cmod));
    const vector = pick.map(z => ({re: z.re / len, im: z.im / len}));
    const Av = vector.map((_, i) => ({
      re: A[i][0] * vector[0].re + A[i][1] * vector[1].re,
      im: A[i][0] * vector[0].im + A[i][1] * vector[1].im,
    }));
    const lamV = vector.map(z => ({
      re: lam.re * z.re - lam.im * z.im,
      im: lam.re * z.im + lam.im * z.re,
    }));
    return {...result, kind: "complex", lambda: lam, vector, Av, lamV};
  }
  const lam = trace / 2;
  const isScalar = Math.abs(b) < 1e-12 && Math.abs(c) < 1e-12 && Math.abs(a - d) < 1e-12;
  const vector = isScalar ? null : nullVector2([[a - lam, b], [c, d - lam]]);
  return {...result, kind: "repeated", lambda: lam, vector, isScalar};
}

// ---------------------------------------------------------------------
// DOM layer (browser only). Fields are rebuilt when a structural
// select (size / kind / target) changes; presets load per structure.
// ---------------------------------------------------------------------

const PERMS = [
  {label: "Identity (no change)", perm: [0, 1, 2]},
  {label: "Swap 1 and 2", perm: [1, 0, 2]},
  {label: "Swap 2 and 3", perm: [0, 2, 1]},
  {label: "Swap 1 and 3", perm: [2, 1, 0]},
  {label: "Cycle 1 → 2 → 3 → 1", perm: [1, 2, 0]},
  {label: "Cycle 1 → 3 → 2 → 1", perm: [2, 0, 1]},
];

const TRI_PRESETS = {
  "upper-2": {A: [[2, 1], [0, 3]], b: [5, 6]},
  "upper-3": {A: [[2, 1, 0], [0, 3, 1], [0, 0, 4]], b: [5, 6, 8]},
  "lower-2": {A: [[2, 0], [1, 3]], b: [4, 7]},
  "lower-3": {A: [[2, 0, 0], [1, 3, 0], [1, 1, 4]], b: [4, 7, 12]},
};
const INV_PRESETS = {2: [[2, 1], [1, 3]], 3: [[2, 1, 0], [1, 3, 1], [0, 1, 2]]};
const DEF_PRESETS = {
  2: {A: [[2, 6], [6, 18]], x: [-3, 1]},
  3: {A: [[4, 1, 0], [1, 3, 1], [0, 1, 2]], x: [1, 1, 1]},
};
const NORM_PRESETS = {2: [[1, 2], [3, 4]], 3: [[1, 2, 3], [4, 5, 6], [7, 8, 10]]};

const vecOut = (label, values) => [label, [values]];
const matOut = (label, rows) => [label, rows];

function polyStr(tr, det) {
  const t = tr === 0 ? "" : (tr > 0 ? ` − ${fmt(tr)}λ` : ` + ${fmt(-tr)}λ`);
  const d = det === 0 ? "" : (det > 0 ? ` + ${fmt(det)}` : ` − ${fmt(-det)}`);
  return `λ²${t}${d} = 0`;
}

const MODES = {
  markov: {
    fields: s => [
      {key: "P", label: "Transition matrix P (columns sum to 1)", kind: "matrix", value: s.P},
      {key: "u0", label: "Initial state u₀", kind: "vector", value: s.u0},
      {key: "n", label: "Steps n", kind: "slider", value: s.n ?? 10, min: 0, max: 20},
    ],
    compute: ({P, u0, n}) => {
      const out = markov(P, u0, n);
      return [
        matOut(`States u₀ … u${n} (one per row)`, out.states),
        matOut(`P^${n}`, out.Pn),
        vecOut("Stationary distribution π (Pπ = π)", out.stationary),
      ];
    },
  },
  triangular: {
    fields: s => [
      {key: "kind", label: "System type", kind: "select", structural: true,
       options: ["Upper triangular (back substitution)", "Lower triangular (forward substitution)"],
       value: s.kind ?? 0},
      {key: "size", label: "Size", kind: "select", structural: true,
       options: ["2 × 2", "3 × 3"], value: s.size ?? 0},
      {key: "A", label: "Triangular matrix A", kind: "matrix", value: s.A},
      {key: "b", label: "Right-hand side b", kind: "vector", value: s.b},
    ],
    structural: s => ({...s, ...TRI_PRESETS[`${s.kind ? "lower" : "upper"}-${(s.size ?? 0) + 2}`]}),
    compute: ({A, b, kind}) => {
      const out = triangularSolve(A, b, !kind);
      return [{steps: out.steps.map(note => ({note}))}, vecOut("Solution x", out.x),
        vecOut("Check: Ax", matVec(A, out.x))];
    },
  },
  inverse: {
    fields: s => [
      {key: "size", label: "Size", kind: "select", structural: true,
       options: ["2 × 2", "3 × 3"], value: s.size ?? 0},
      {key: "A", label: "Matrix A", kind: "matrix", value: s.A},
    ],
    structural: s => ({...s, A: INV_PRESETS[(s.size ?? 0) + 2].map(r => r.slice())}),
    compute: ({A}) => {
      const out = gaussJordan(A);
      if (!out.inverse) {
        return [{steps: out.steps}, "The left half cannot become the identity: A is singular and has no inverse."];
      }
      return [{steps: out.steps}, matOut("Inverse A⁻¹ (right half at the end)", out.inverse),
        matOut("Check: A · A⁻¹", matMul(A, out.inverse))];
    },
  },
  definite: {
    fields: s => [
      {key: "size", label: "Size", kind: "select", structural: true,
       options: ["2 × 2", "3 × 3"], value: s.size ?? 0},
      {key: "A", label: "Symmetric matrix A", kind: "matrix", value: s.A},
      {key: "x", label: "Test vector x", kind: "vector", value: s.x},
    ],
    structural: s => ({...s, ...DEF_PRESETS[(s.size ?? 0) + 2]}),
    compute: ({A, x}) => {
      const out = definiteness(A, x);
      return [vecOut("Leading principal minors (Sylvester's criterion)", out.minors),
        vecOut("Eigenvalues", out.eigenvalues),
        ["xᵀAx for your x", out.quadForm], out.verdict];
    },
  },
  norms: {
    fields: s => [
      {key: "size", label: "Size", kind: "select", structural: true,
       options: ["2 × 2", "3 × 3"], value: s.size ?? 0},
      {key: "A", label: "Matrix A", kind: "matrix", value: s.A},
    ],
    structural: s => ({...s, A: NORM_PRESETS[(s.size ?? 0) + 2].map(r => r.slice())}),
    compute: ({A}) => {
      const out = matrixNorms(A);
      return [["Sum of squared entries", out.sumSquares],
        ["Frobenius norm ‖A‖F", out.frobenius],
        ["1-norm (largest column sum)", out.one],
        ["∞-norm (largest row sum)", out.inf],
        ["Spectral norm (largest singular value)", out.spectral]];
    },
  },
  projection: {
    fields: s => (s.target ?? 0) === 0 ? [
      {key: "target", label: "Project onto", kind: "select", structural: true,
       options: ["A line through a", "An orthonormal basis {q₁, q₂}"], value: 0},
      {key: "a", label: "Line direction a", kind: "vector", value: s.a ?? [1, 1, 0]},
      {key: "b", label: "Vector b", kind: "vector", value: s.b ?? [2, 3, 0]},
    ] : [
      {key: "target", label: "Project onto", kind: "select", structural: true,
       options: ["A line through a", "An orthonormal basis {q₁, q₂}"], value: 1},
      {key: "q1", label: "First basis vector q₁", kind: "vector", value: s.q1 ?? [1, 0, 0]},
      {key: "q2", label: "Second basis vector q₂", kind: "vector", value: s.q2 ?? [0, 1, 0]},
      {key: "b", label: "Vector b", kind: "vector", value: s.b ?? [2, 3, 4]},
    ],
    structural: s => s,
    compute: v => {
      if ((v.target ?? 0) === 0) {
        const out = projectionLine(v.a, v.b);
        return [["Projection coefficient (aᵀb / aᵀa)", out.coef],
          vecOut("Projection p", out.p), vecOut("Residual b − p", out.residual),
          ["Check: residual · a", out.residualDotA]];
      }
      const out = projectionBasis([v.q1, v.q2], v.b);
      return [vecOut("Coefficients (qᵢᵀb)", out.coefs),
        vecOut("Projection p", out.p), vecOut("Residual b − p", out.residual),
        vecOut("Check: residual · qᵢ", out.residualDots)];
    },
  },
  gramschmidt: {
    fields: s => [
      {key: "V", label: "Vectors a₁, a₂, a₃ (one per row)", kind: "matrix", value: s.V},
    ],
    compute: ({V}) => {
      const out = gramSchmidt(V);
      return [{steps: out.steps.map(note => ({note}))},
        matOut("Orthogonal vectors v₁, v₂, v₃ (rows)", out.vs),
        matOut("Orthonormal vectors q₁, q₂, q₃ (rows)",
          out.qs.map(q => q ?? ["—", "—", "—"]))];
    },
  },
  permutation: {
    fields: s => [
      {key: "A", label: "Matrix A", kind: "matrix", value: s.A},
      {key: "perm", label: "Permutation (row order after PA)", kind: "select",
       options: PERMS.map(p => p.label), value: s.perm ?? 1},
      {key: "side", label: "Multiply by P", kind: "select",
       options: ["On the left: PA (permutes rows)", "On the right: AP (permutes columns)"], value: s.side ?? 0},
    ],
    compute: ({A, perm, side}) => {
      const p = PERMS[perm].perm;
      const P = permutationMatrix(p);
      const swaps = permutationSwaps(p);
      const what = side ? "columns" : "rows";
      const desc = swaps.length
        ? `As ${what} swaps on A: ${swaps.map(([i, j]) => `swap ${what} ${i + 1} and ${j + 1}`).join(", then ")}.`
        : "The identity permutation changes nothing.";
      return [matOut("Permutation matrix P", P),
        matOut(side ? "AP" : "PA", side ? matMul(A, P) : matMul(P, A)), desc];
    },
  },
  eigen: {
    fields: s => [
      {key: "A", label: "Matrix A (2 × 2)", kind: "matrix", value: s.A},
    ],
    compute: ({A}) => {
      const out = eigen2(A);
      const outputs = [
        `Characteristic polynomial: ${polyStr(out.trace, out.determinant)}`,
        ["Trace (λ₁ + λ₂)", out.trace], ["Determinant (λ₁ · λ₂)", out.determinant],
        ["Discriminant tr² − 4·det", out.disc],
      ];
      if (out.kind === "real") {
        outputs.push(
          vecOut("Eigenvalues λ₁, λ₂", out.lambdas),
          matOut("Eigenvectors as columns of S", out.S),
          matOut("Λ", out.D), matOut("S⁻¹", out.Sinv),
          matOut("Check: SΛS⁻¹", out.check),
          ["Largest entry error vs A", out.error]);
      } else if (out.kind === "complex") {
        outputs.push(
          `Eigenvalues: ${fmtComplex(out.lambda)} and ${fmtComplex({re: out.lambda.re, im: -out.lambda.im})} — a complex pair, so A has no real eigendecomposition.`,
          `Eigenvector for ${fmtComplex(out.lambda)}: (${out.vector.map(fmtComplex).join(", ")})`,
          `Check A·v: (${out.Av.map(fmtComplex).join(", ")})`,
          `Check λ·v: (${out.lamV.map(fmtComplex).join(", ")})`);
      } else if (out.isScalar) {
        outputs.push(`Repeated eigenvalue λ = ${fmt(out.lambda)}. A is a multiple of the identity: every nonzero vector is an eigenvector, and S can be any invertible matrix.`);
      } else {
        outputs.push(`Repeated eigenvalue λ = ${fmt(out.lambda)} with one independent eigenvector: (${out.vector.map(fmt).join(", ")}). A is defective — there is no basis of eigenvectors, so no decomposition A = SΛS⁻¹ exists.`);
      }
      return outputs;
    },
  },
};

function el(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

function numberInput(value) {
  const input = el("input");
  input.type = "number";
  input.min = -10000; input.max = 10000; input.step = "any";
  input.value = value;
  return input;
}

function readNumber(input) {
  if (!Number.isFinite(input.valueAsNumber) || !input.validity.valid) {
    throw new Error("Enter a number from −10,000 to 10,000 in each editable cell.");
  }
  return input.valueAsNumber;
}

function buildField(spec) {
  if (spec.kind === "select") {
    const group = el("label", spec.label);
    const select = el("select");
    spec.options.forEach((name, i) => {
      const option = el("option", name);
      option.value = i;
      select.append(option);
    });
    select.value = spec.value ?? 0;
    group.append(select);
    return {node: group, structural: spec.structural, read: () => Number(select.value),
      element: select};
  }
  if (spec.kind === "slider") {
    const group = el("label", spec.label);
    const input = numberInput(spec.value);
    input.type = "range";
    input.min = spec.min; input.max = spec.max; input.step = spec.step ?? 1;
    const position = el("output", fmt(spec.value));
    input.addEventListener("input", () => { position.value = fmt(input.valueAsNumber); });
    group.append(input, position);
    return {node: group, read: () => input.valueAsNumber};
  }
  // matrix / vector: editable grid inside a fieldset, as in the LA explorer
  const isMatrix = spec.kind === "matrix";
  const rows = isMatrix ? spec.value : [spec.value];
  const grid = el("table");
  grid.setAttribute("aria-label", spec.label);
  const body = el("tbody");
  grid.append(body);
  const inputs = rows.map((row, i) => {
    const line = el("tr");
    body.append(line);
    return row.map((value, j) => {
      const cell = el("td");
      const input = numberInput(value);
      input.setAttribute("aria-label", isMatrix
        ? `${spec.label}, row ${i + 1}, column ${j + 1}` : `${spec.label}, entry ${j + 1}`);
      cell.append(input);
      line.append(cell);
      return input;
    });
  });
  const fields = el("fieldset");
  fields.append(el("legend", spec.label), grid);
  return {node: fields, read: () => {
    const values = inputs.map(row => row.map(readNumber));
    return isMatrix ? values : values[0];
  }};
}

function table(label, rows) {
  const grid = el("table");
  grid.setAttribute("aria-label", label);
  const body = el("tbody");
  rows.forEach(row => {
    const line = el("tr");
    row.forEach(value => line.append(el("td", fmt(value))));
    body.append(line);
  });
  grid.append(body);
  return grid;
}

function renderOutputs(container, outputs) {
  container.replaceChildren(...outputs.map(output => {
    if (typeof output === "string") return el("p", output);
    if (Array.isArray(output)) {
      const [label, value] = output;
      if (!Array.isArray(value)) return el("p", `${label} = ${fmt(value)}`);
      const group = el("div");
      const heading = el("p", label);
      heading.className = "la-table-heading";
      group.append(heading, table(label, value));
      return group;
    }
    // steps block
    const list = el("ol");
    list.className = "mc-steps";
    output.steps.forEach(step => {
      const item = el("li", step.note);
      if (step.matrix) item.append(table(step.note, step.matrix));
      list.append(item);
    });
    return list;
  }));
}

function mount(root) {
  const mode = MODES[root.dataset.matrixCalculator];
  if (!mode) return;
  let state = {};
  try { state = JSON.parse(root.dataset.defaults || "{}"); } catch { state = {}; }
  const controls = root.querySelector("[data-mc-controls]");
  const result = root.querySelector(".la-result");
  const error = root.querySelector(".la-error");
  let fields = [];
  const update = () => {
    try {
      const values = {};
      fields.forEach((field, i) => { values[mode.fields(state)[i].key] = field.read(); });
      Object.assign(state, values);
      renderOutputs(result, mode.compute(values));
      error.textContent = "";
    } catch (problem) {
      result.replaceChildren();
      error.textContent = problem.message;
    }
  };
  const rebuild = () => {
    const specs = mode.fields(state);
    fields = specs.map(buildField);
    const row = el("div");
    row.className = "la-controls";
    row.append(...fields.map(f => f.node));
    controls.replaceChildren(row);
    fields.forEach((field, i) => {
      if (field.structural && field.element) {
        field.element.addEventListener("change", () => {
          const values = {};
          fields.forEach((f2, j) => {
            try { values[specs[j].key] = f2.read(); } catch { /* keep old */ }
          });
          Object.assign(state, values);
          if (mode.structural) state = mode.structural(state);
          rebuild();
          update();
        });
      }
    });
    update();
  };
  controls.addEventListener("input", update);
  controls.addEventListener("change", update);
  rebuild();
}

if (typeof document !== "undefined") {
  document.querySelectorAll("[data-matrix-calculator]").forEach(mount);
}
