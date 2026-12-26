export const sum = values => values.reduce((total, value) => total + value, 0);
export const dot = (a, b) => sum(a.map((value, i) => value * b[i]));
export const norm = a => Math.hypot(...a);
export const scale = (a, c) => a.map(value => value * c);
export const transpose = a => a[0].map((_, j) => a.map(row => row[j]));
export const multiply = (a, b) => {
  const columns = transpose(b);
  return a.map(row => columns.map(column => dot(row, column)));
};
export const apply = (a, x) => a.map(row => dot(row, x));
export const outer = (u, v) => u.map(value => scale(v, value));
export const identity = n => Array.from({length: n}, (_, i) =>
  Array.from({length: n}, (_, j) => Number(i === j)));
export const subtract = (a, b) => a.map((value, i) => value - b[i]);
export const gram = a => multiply(transpose(a), a);
export const diagonal = a => a.map((row, i) => row[i]);

// Partial pivoting for the small teaching examples. Keep each row-operation
// snapshot so the same routine powers the stepper and the subspace explorers.
export function eliminate(matrix, columnCount = matrix[0].length, reduced = true) {
  const a = matrix.map(row => row.slice());
  const tolerance = 1e-10 * Math.max(...matrix.flatMap(row => row.slice(0, columnCount).map(Math.abs)));
  const pivots = [];
  const steps = [];
  const record = (note, row) => steps.push({note, row, matrix: a.map(values => values.slice())});
  record("Starting matrix", -1);
  let determinant = 1;
  for (let col = 0; col < columnCount && pivots.length < a.length; col++) {
    const next = pivots.length;
    let best = next;
    for (let i = next + 1; i < a.length; i++) {
      if (Math.abs(a[i][col]) > Math.abs(a[best][col])) best = i;
    }
    if (Math.abs(a[best][col]) <= tolerance) continue;
    if (next !== best) {
      [a[next], a[best]] = [a[best], a[next]];
      determinant *= -1;
      record(`Swap rows ${next + 1} and ${best + 1}`, next);
    }
    const pivot = a[next][col];
    determinant *= pivot;
    pivots.push(col);
    if (reduced) {
      a[next] = a[next].map(value => value / pivot);
      if (pivot !== 1) record(`Normalize the pivot in row ${next + 1}`, next);
    }
    for (let i = reduced ? 0 : next + 1; i < a.length; i++) {
      if (i === next) continue;
      const factor = a[i][col] / a[next][col];
      if (!factor) continue;
      a[i] = subtract(a[i], scale(a[next], factor));
      a[i][col] = 0;
      record(`Use row ${next + 1} to clear column ${col + 1} in row ${i + 1}`, i);
    }
  }
  return {a, pivots, steps, determinant: pivots.length === columnCount ? determinant : 0};
}

export const det = a => eliminate(a, a.length, false).determinant;

export function solve(a, b) {
  const result = eliminate(a.map((row, i) => [...row, b[i]]), a.length);
  return result.pivots.length === a.length ? result.a.map(row => row.at(-1)) : null;
}

export function nullspace(a) {
  const {a: r, pivots} = eliminate(a);
  return a[0].flatMap((_, j) => {
    if (pivots.includes(j)) return [];
    const vector = a[0].map((_, k) => Number(k === j));
    pivots.forEach((col, i) => { vector[col] = -r[i][j]; });
    return [vector];
  });
}

export function inverse(a) {
  const {a: augmented, pivots} = eliminate(a.map((row, i) => [...row, ...identity(a.length)[i]]), a.length);
  return pivots.length === a.length ? augmented.map(row => row.slice(a.length)) : null;
}

export function householder(x) {
  const v = x.slice();
  v[0] += (x[0] >= 0 ? 1 : -1) * norm(x);
  const length = norm(v);
  if (!length) return identity(x.length);
  const u = scale(v, 1 / length);
  return identity(x.length).map((row, i) => subtract(row, scale(u, 2 * u[i])));
}

// Cyclic Jacobi rotations for real symmetric matrices. Columns of vectors
// are eigenvectors, in descending eigenvalue order.
export function symmetricEigen(matrix) {
  const a = matrix.map(row => row.slice());
  const n = a.length;
  const vectors = identity(n);
  const tolerance = 1e-13 * Math.max(...matrix.map(row => Math.max(...row.map(Math.abs))));
  for (let sweep = 0; sweep < 40; sweep++) {
    let changed = false;
    for (let p = 0; p < n; p++) {
      for (let q = p + 1; q < n; q++) {
        const apq = a[p][q];
        if (Math.abs(apq) <= tolerance) continue;
        changed = true;
        const tau = (a[q][q] - a[p][p]) / (2 * apq);
        const t = (tau < 0 ? -1 : 1) / (Math.abs(tau) + Math.hypot(1, tau));
        const c = 1 / Math.hypot(1, t);
        const s = t * c;
        a[p][p] -= t * apq;
        a[q][q] += t * apq;
        a[p][q] = a[q][p] = 0;
        for (let i = 0; i < n; i++) {
          if (i !== p && i !== q) {
            const aip = a[i][p];
            const aiq = a[i][q];
            a[i][p] = a[p][i] = c * aip - s * aiq;
            a[i][q] = a[q][i] = s * aip + c * aiq;
          }
          const vip = vectors[i][p];
          const viq = vectors[i][q];
          vectors[i][p] = c * vip - s * viq;
          vectors[i][q] = s * vip + c * viq;
        }
      }
    }
    if (!changed) break;
  }
  const order = diagonal(a).map((_, i) => i).sort((i, j) => a[j][j] - a[i][i]);
  return {values: order.map(i => a[i][i]), vectors: order.map(i => vectors.map(row => row[i]))};
}

// With the smaller axis as columns, each component is (A v) vᵀ.
export function singularComponents(matrix) {
  const flipped = matrix.length < matrix[0].length;
  const a = flipped ? transpose(matrix) : matrix;
  const {vectors} = symmetricEigen(gram(a));
  return vectors.map(v => {
    const av = apply(a, v);
    return {sigma: norm(av), left: flipped ? v : av, right: flipped ? av : v};
  });
}
