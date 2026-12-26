import {
  apply, det, diagonal, dot, eliminate, gram, householder, identity, inverse,
  multiply, norm, nullspace, outer, scale, singularComponents, solve, subtract,
  sum, symmetricEigen, transpose,
} from "./linear-algebra-math.js";

export const examples = {};
const input = (label, value) => ({label, value});
const slider = (label, value, min, max, step = 1) => ({label, value, range: [min, max], step});
const select = (label, options, value = 0) => ({label, value, options});
const vector = (label, values) => [label, [values]];
const column = (label, values) => [label, values.map(value => [value])];
const matrix = (label, rows, highlight) => [label, rows, highlight];
const at = (i, j) => (row, col) => row === i && col === j;
const rank = a => eliminate(a).pivots.length;

function add(page, title, source, instruction, fields, calculate) {
  examples[page] = {title, source, instruction, fields, calculate};
}

function subspaces(a, selected) {
  const {a: r, pivots} = eliminate(a);
  const bases = [pivots.map(i => transpose(a)[i]), r.slice(0, pivots.length), nullspace(a), nullspace(transpose(a))];
  const names = ["Column space", "Row space", "Nullspace", "Left nullspace"];
  return [`${names[selected]} dimension = ${bases[selected].length}`,
    bases[selected].length ? matrix("Basis vectors (shown as rows)", bases[selected]) : "The zero subspace has an empty basis.",
    vector("Dimensions in menu order", bases.map(basis => basis.length))];
}

function eigen(a) {
  const {values, vectors} = symmetricEigen(a);
  return [vector("Eigenvalues", values), matrix("Unit eigenvectors (columns)", transpose(vectors))];
}

const workedSubspaces = [[1, 1, 1], [1, 2, 3], [2, 3, 4]];
const subspaceNames = ["Column space", "Row space", "Nullspace", "Left nullspace"];
const eliminationMatrix = [[1, 2, 1], [3, 8, 1], [0, 4, 1]];
const sharedEigenMatrix = [[2, 1], [1, 2]];
const matrixOfColumns = [[1, 1, 2], [2, 1, 3], [3, 1, 4], [4, 1, 5]];

add("Basis_(Linear_Algebra)", "Basis and Dimension Explorer", "the three vectors (1,1,2), (2,2,5), (3,1,8)",
  "Edit the vectors as columns. Try replacing the third vector with (3, 3, 7), the dependent example.",
  [input("Candidate basis (columns)", [[1, 2, 3], [1, 2, 1], [2, 5, 8]])],
  a => [rank(a) === 3 ? "These columns form a basis of ℝ³." : "These columns span a proper subspace of ℝ³.",
    ...subspaces(a, 0)]);

add("Column_Space", "Column Combination Explorer", "the columns (1,2,4) and (3,3,1)",
  "Change the coefficients to generate different vectors in the column space.",
  [input("A", [[1, 3], [2, 3], [4, 1]]), input("Coefficients x", [1, 0])],
  (a, x) => [column("Ax in the column space", apply(a, x)), ...subspaces(a, 0)]);

add("Complex_Vector_Space", "Complex Norm Explorer", "the vector (1, i)",
  "Edit the real and imaginary parts of the two entries. Compare the Hermitian product with the ordinary transpose product.",
  [input("Rows are entries (real, imaginary)", [[1, 0], [0, 1]])],
  a => {
    const [re, im] = transpose(a);
    const squared = dot(re, re) + dot(im, im);
    return [["Hermitian squared norm zᴴz", squared], ["Norm", Math.sqrt(squared)],
      vector("zᵀz (real, imaginary)", [dot(re, re) - dot(im, im), 2 * dot(re, im)])];
  });

add("Covariance_Matrix", "Sample Covariance Explorer", "the three observations x = (1,2,3) and y = (2,4,5)",
  "Change the observations and inspect how centering affects the sample covariance.",
  [input("x", [1, 2, 3]), input("y", [2, 4, 5])],
  (x, y) => {
    const means = [sum(x) / x.length, sum(y) / y.length];
    const centered = [x, y].map((row, i) => row.map(value => value - means[i]));
    return [vector("Means", means), matrix("Centered observations by variable", centered),
      matrix("Sample covariance", gram(transpose(centered)).map(row => scale(row, 1 / (x.length - 1))))];
  });

add("Cramer's_Rule", "Cramer’s Rule Calculator", "the symbolic 2 × 2 system and column replacement",
  "Give the page’s symbolic coefficients numerical values. Pick which column to replace with b.",
  [input("A", [[1, 0], [0, 1]]), input("b", [1, 2]), select("Replace column", ["1", "2"])],
  (a, b, j) => {
    const replaced = a.map((row, i) => row.map((value, k) => k === j ? b[i] : value));
    const denominator = det(a);
    return [matrix("B with the selected column replaced", replaced, (_, col) => col === j),
      ["det(B)", det(replaced)], ["det(A)", denominator],
      denominator ? [`x${j + 1} = det(B) / det(A)`, det(replaced) / denominator] : "Cramer’s rule requires an invertible matrix."];
  });

add("Determinants", "Determinant Terms Explorer", "the symbolic 2 × 2 determinant formula a₁₁a₂₂ − a₂₁a₁₂",
  "Edit the symbolic matrix’s coefficients or swap the rows to see why the determinant changes sign.",
  [input("A", [[1, 0], [0, 1]]), select("Row order", ["Original", "Swapped"])],
  (a, swap) => {
    const [[p, q], [r, s]] = swap ? [a[1], a[0]] : a;
    return [matrix("Matrix in selected row order", [[p, q], [r, s]]),
      ["Main diagonal product", p * s], ["Other diagonal product", q * r], ["Difference (determinant)", p * s - q * r]];
  });

add("Dot_Product", "Dot Product Terms Explorer", "u = (1,2,3) and v = (4,−5,6)",
  "Edit the vectors to see which pairwise products contribute to the sum.",
  [input("u", [1, 2, 3]), input("v", [4, -5, 6])],
  (u, v) => [vector("Component products", u.map((value, i) => value * v[i])), ["Dot product", dot(u, v)]]);

add("Eigendecomposition", "Eigendecomposition Explorer", "the symmetric matrix [3,1; 1,3]",
  "Change the symmetric matrix and use its eigenvalues to compute powers.",
  [input("Independent entries (a₁₁, a₁₂ = a₂₁, a₂₂)", [3, 1, 3]), slider("Power k", 1, 0, 8)],
  ([a, b, d], k) => {
    const m = [[a, b], [b, d]];
    const {values, vectors} = symmetricEigen(m);
    const powers = values.map(value => value ** k);
    return [...eigen(m), vector("Eigenvalues raised to k", powers),
      matrix("Aᵏ", multiply(transpose(vectors), vectors.map((v, i) => scale(v, powers[i]))))];
  });

add("Eigenvalues_and_Eigenvectors", "Eigenvector Action Explorer", "the matrix [3,1; 1,3] and eigenvectors (1,1), (−1,1)",
  "Change x and compare Ax with λx. A nonzero x is an eigenvector when the two outputs match.",
  [input("x", [1, 1]), input("λ", 4)],
  (x, lambda) => [vector("Ax", apply([[3, 1], [1, 3]], x)), vector("λx", scale(x, lambda)),
    ["Residual ‖Ax − λx‖", norm(subtract(apply([[3, 1], [1, 3]], x), scale(x, lambda)))],
    ...(norm(x) === 0 ? ["The zero vector is excluded from the definition of an eigenvector."] : [])]);

for (const page of ["Four_Fundamental_Subspaces", "The_Four_Fundamental_Subspaces"]) {
  add(page, page === "Four_Fundamental_Subspaces" ? "Four Subspaces Explorer" : "Fundamental Subspace Bases Explorer",
    "the worked system with rows (1,1,1), (1,2,3), (2,3,4)",
    "Switch spaces or edit A. The rank determines all four basis sizes.",
    [input("A", workedSubspaces), select("Subspace", subspaceNames)], subspaces);
}

add("Fourier_Transformation", "Fourier Basis Explorer", "the four-point Fourier matrix F₄",
  "Choose a Fourier mode and edit the four real samples to see how their projection onto that mode changes.",
  [select("Mode k", ["0", "1", "2", "3"], 1), input("Four samples", [1, 0, 0, 0])],
  (k, samples) => {
    const phase = samples.map((_, n) => 2 * Math.PI * k * n / samples.length);
    const re = phase.map(Math.cos);
    const im = phase.map(angle => -Math.sin(angle));
    return [vector("Real part of Fourier row", re), vector("Imaginary part of Fourier row", im),
      vector("DFT coefficient (real, imaginary)", [dot(samples, re), dot(samples, im)])];
  });

add("Frobenius_Norm", "Frobenius Norm Explorer", "A = [1,2; 3,4]",
  "Change a matrix entry and see how its square contributes to the norm.",
  [input("A", [[1, 2], [3, 4]])],
  a => [matrix("Squared entries", a.map(row => row.map(value => value ** 2))),
    ["Sum of squares", dot(a.flat(), a.flat())], ["Frobenius norm", norm(a.flat())]]);

add("Function", "Function Composition Explorer", "g(x) = x² and f(t) = √(1 − t)",
  "Change x to see the intermediate value and the composition.",
  [slider("x", 0, -1, 1, 0.01)],
  x => [["g(x)", x * x], ["1 − g(x)", 1 - x * x], ["f(g(x))", Math.sqrt(1 - x * x)]]);

function functionInnerProduct(page, title) {
  add(page, title, "the sine and cosine inner products on [0, 2π]",
    "Switch the second function or move the upper integration limit to see when the inner product vanishes.",
    [select("Second function", ["cos(x)", "sin(2x)"]), slider("Upper limit (multiples of π)", 2, 0, 2, 0.01)],
    (mode, upper) => {
      const t = upper * Math.PI;
      return [["Integral of the product", mode ?
        Math.sin(t) / 2 - Math.sin(3 * t) / 6 : Math.sin(t) ** 2 / 2],
      ["Product at the upper limit", Math.sin(t) * (mode ? Math.sin(2 * t) : Math.cos(t))]];
    });
}
functionInnerProduct("Function_Spaces", "Function Inner Product Explorer");

add("Fundamental_Theorem_of_Linear_Algebra", "Rank and Subspace Dimensions", "the page’s m × n, rank-r formulation and Strang diagram",
  "Change the dimensions and rank to see the two complementary dimension sums.",
  [slider("Rows m", 3, 1, 8), slider("Columns n", 4, 1, 8), slider("Rank r", 2, 0, 8)],
  (m, n, r) => r > Math.min(m, n) ? ["Select a rank at most min(m, n)."] : [
    vector("Domain: row space + nullspace", [r, n - r]), vector("Codomain: column space + left nullspace", [r, m - r]),
    `ℝ^${n} = row space ⊕ nullspace; ℝ^${m} = column space ⊕ left nullspace.`,
  ]);

add("Gaussian_Elimination", "Gaussian Elimination Stepper", "the worked system with b = (2,12,2)",
  "Move through the row operations on [A | b], or edit the coefficients. Partial pivoting selects the largest available pivot.",
  [input("A", eliminationMatrix), input("b", [2, 12, 2]), slider("Operation", 0, 0, 5)],
  (a, b, step) => {
    const {steps} = eliminate(a.map((row, i) => [...row, b[i]]), 3, false);
    const index = Math.min(step, steps.length - 1);
    const current = steps[index];
    return [`Operation ${index} of ${steps.length - 1}. ${current.note}.`,
      matrix("Augmented matrix", current.matrix, i => i === current.row)];
  });

add("Givens_Transformation", "Givens Rotation Explorer", "the vector (3,4) and the rotation with c = 3/5 and s = 4/5",
  "Rotate the worked vector. The matching hypotenuse angle clears the second component.",
  [input("Vector", [3, 4]), slider("Angle (degrees)", Math.atan2(4, 3) * 180 / Math.PI, -180, 180, "any")],
  (x, degrees) => {
    const {cos, sin, PI} = Math;
    const c = cos(degrees * PI / 180);
    const s = sin(degrees * PI / 180);
    const g = [[c, s], [-s, c]];
    return [matrix("Givens matrix G", g), vector("Gx", apply(g, x)), ["Length before and after", norm(x)]];
  });

add("Gram-Schmidt_Process", "Gram–Schmidt Projection Explorer", "the page’s two-vector construction v₁ = a, v₂ = b − projₐb",
  "Change the two vectors to see what the projection removes from b.",
  [input("a", [1, 1]), input("b", [1, 2])],
  (a, b) => {
    if (!norm(a)) return ["The first vector must be nonzero."];
    const p = scale(a, dot(a, b) / dot(a, a));
    const v = subtract(b, p);
    return [vector("Projection of b onto a", p), vector("Orthogonal residual v₂", v),
      ["a · v₂", dot(a, v)], norm(v) > 1e-10 * norm(b) ?
        matrix("Normalized vectors (as rows)", [scale(a, 1 / norm(a)), scale(v, 1 / norm(v))]) :
        "The vectors are dependent, so there is no second unit vector."];
  });

add("Gram_Matrices", "Gram Matrix Explorer", "a₁ = (1,2) and a₂ = (3,0)",
  "Edit the column vectors and choose an entry of AᵀA to see its dot product.",
  [input("A (vectors as columns)", [[1, 3], [2, 0]]), select("Entry", ["(1,1)", "(1,2)", "(2,1)", "(2,2)"], 1)],
  (a, choice) => {
    const i = Math.floor(choice / 2);
    const j = choice % 2;
    const columns = transpose(a);
    return [matrix("Gram matrix AᵀA", gram(a), at(i, j)),
      vector("Products of the selected column entries", columns[i].map((value, k) => value * columns[j][k])),
      ["Selected dot product", dot(columns[i], columns[j])]];
  });

add("Hessenberg_Decomposition", "Hessenberg Reflection Stepper", "the page’s two embedded reflections P₁ and P₂ in four dimensions",
  "Supply the entries of the page’s symbolic 4 × 4 matrix and step through the two Householder similarities.",
  [input("Starting matrix H₀", [[1, 1, 0, 0], [1, 2, 1, 0], [1, 1, 3, 1], [1, 0, 1, 4]]),
    slider("Reflections applied", 0, 0, 2)],
  (h, steps) => {
    let output = h;
    let reflection;
    for (let k = 0; k < steps; k++) {
      const block = householder(output.slice(k + 1).map(row => row[k]));
      reflection = identity(4).map((row, i) => i <= k ? row : [...row.slice(0, k + 1), ...block[i - k - 1]]);
      output = multiply(multiply(reflection, output), transpose(reflection));
    }
    return [...(reflection ? [matrix(`Embedded reflection P${steps}`, reflection)] : []),
      matrix(`H${steps}`, output, (i, j) => i > j + 1 && j < steps)];
  });

add("Homogeneous_Systems_of_Linear_Equations", "Homogeneous Solution Explorer",
  "the 3 × 4 system with special solutions (−2,1,0,0) and (2,0,−2,1)",
  "Change the two free variables. Every resulting solution should give Ax = 0.",
  [input("Free variables x₂ and x₄", [1, 0])],
  ([c, d]) => {
    const x = [-2 * c + 2 * d, c, -2 * d, d];
    return [column("Solution x", x), column("Ax", apply([[1, 2, 2, 2], [2, 4, 6, 8], [3, 6, 8, 10]], x))];
  });

add("Householder_Transformation", "Householder Reflection Explorer", "the symbolic vector x mapped to αe₁",
  "Give the page’s column vector numerical entries, then check what the reflection does to its tail.",
  [input("Column x", [1, 2, 3])],
  x => {
    const p = householder(x);
    return [matrix("Reflection P", p), column("Px", apply(p, x)), ["Length of x", norm(x)]];
  });

add("Inverse_Iteration", "Shifted Inverse Iteration Explorer", "A = diag(2,3), shift 2.9 and x₀ = (1,1)",
  "Change the shift and step count. The direction tends toward the eigenvalue closest to the shift when its component is present.",
  [slider("Shift", 2.9, 1, 4, 0.1), slider("Iterations", 1, 0, 10)],
  (shift, count) => {
    if (shift === 2 || shift === 3) return ["At an eigenvalue the shifted system is singular. Change the shift."];
    let x = [1, 1];
    let raw = x;
    for (let k = 0; k < count; k++) {
      raw = [x[0] / (2 - shift), x[1] / (3 - shift)];
      x = scale(raw, 1 / norm(raw));
    }
    return [vector(count ? "Solution of the last shifted system" : "Initial vector", raw),
      vector("Unit direction", scale(x, 1 / norm(x)))];
  });

add("Inverse_Matrices", "Inverse by Columns Explorer", "the symbolic systems A x₁ = e₁ and A x₂ = e₂",
  "Edit A and select a right-hand side from the identity. Its solution becomes a column of the inverse.",
  [input("A", [[1, 0], [0, 1]]), select("Identity column", ["e₁", "e₂"])],
  (a, j) => {
    const x = inverse(a);
    return x ? [matrix("Inverse A⁻¹", x, (_, col) => col === j), column("Check Axⱼ", apply(a, transpose(x)[j]))] :
      ["This matrix is singular and has no inverse."];
  });

add("LU_Decomposition", "LU Multiplier Explorer", "the worked matrix with elimination multipliers 3 and 2",
  "Move through elimination without row swaps. Each multiplier enters L as the row operation creates a zero in U.",
  [input("A", eliminationMatrix), slider("Operations", 3, 0, 3)],
  (a, steps) => {
    const l = identity(3);
    const u = a.map(row => row.slice());
    const operations = [[0, 1], [0, 2], [1, 2]];
    for (const [pivot, row] of operations.slice(0, steps)) {
      if (!u[pivot][pivot]) return ["A zero pivot requires a row interchange. This example uses LU without pivoting."];
      l[row][pivot] = u[row][pivot] / u[pivot][pivot];
      u[row] = subtract(u[row], scale(u[pivot], l[row][pivot]));
    }
    return [matrix("L: recorded multipliers", l), matrix("Current U", u), matrix("Check LU", multiply(l, u))];
  });

add("Linear_Algebra", "Homogeneous System and Rank Explorer", "the overview’s symbolic homogeneous system A x = 0",
  "Set the entries of A and a candidate x. Compare Ax with the nullspace predicted by the rank.",
  [input("A", [[1, 0], [0, 0]]), input("Candidate x", [0, 1])],
  (a, x) => [column("Ax", apply(a, x)), ["Rank of A", rank(a)], ...subspaces(a, 2)]);

add("Linear_Algebra_MIT_18.06_(OCW)", "Pivot and Special Solutions Explorer",
  "the lecture topics on solving Ax = 0 and finding the row-reduced form R",
  "Edit a system for the pivot-variable lecture. Switch between row reduction and special solutions to see how the free columns determine the nullspace.",
  [input("A", [[1, 1, 0], [0, 0, 1]]), select("Lecture topic", ["Row-reduced form", "Special solutions"])],
  (a, topic) => {
    const {a: r, pivots} = eliminate(a);
    return topic ? subspaces(a, 2) : [matrix("R", r, (i, j) => pivots[i] === j),
      `Pivot columns: ${pivots.map(j => j + 1).join(", ") || "none"}.`];
  });

add("Linear_Independence", "Linear Independence Tester", "the vectors (1,0), (0,1), and the optional (1,1)",
  "Edit the vectors and include or remove the third column. A nonzero relation shows exactly how the vectors are dependent.",
  [input("Vectors as columns", [[1, 0, 1], [0, 1, 1]]), select("Vectors to test", ["First two", "All three"])],
  (a, third) => {
    const used = third ? a : a.map(row => row.slice(0, 2));
    const relations = nullspace(used);
    return [relations.length ? "Linearly dependent." : "Linearly independent. Only the zero coefficients give zero.",
      ["Rank", rank(used)],
      ...(relations.length ? [vector("Coefficients of a nonzero relation", relations[0]),
        vector("Weighted vector sum", apply(used, relations[0]))] : [])];
  });

add("Matrix", "Matrix–Vector Product Explorer", "A = [2,5; 1,3] multiplying (1,2)",
  "Edit the matrix and vector. Select a row to inspect the terms of its dot product.",
  [input("A", [[2, 5], [1, 3]]), input("x", [1, 2]), select("Row to inspect", ["1", "2"])],
  (a, x, i) => [vector("Products for the selected row", a[i].map((value, j) => value * x[j])),
    matrix("Ax", apply(a, x).map(value => [value]), row => row === i)]);

add("Matrix_Computations_(book)", "Matrix Computations Method Explorer",
  "the table of contents topics on triangular systems, least squares and power iteration",
  "Pick a method from the table of contents and change the vector to compare what each matrix computation returns.",
  [select("Method", ["Triangular solve", "Least-squares projection onto a column", "One power iteration"]),
    input("Input vector", [1, 1])],
  (method, x) => {
    if (method === 0) return [matrix("Upper triangular coefficient matrix", [[2, 1], [0, 3]]),
      vector("Solution of Ax = input", solve([[2, 1], [0, 3]], x))];
    if (method === 1) return [vector("Column a", [1, 2]), ["Least-squares coefficient", dot(x, [1, 2]) / 5],
      vector("Projection", scale([1, 2], dot(x, [1, 2]) / 5))];
    const y = apply(sharedEigenMatrix, x);
    return [matrix("Iteration matrix", sharedEigenMatrix), vector("Product", y),
      ...(norm(y) ? [vector("Normalized iterate", scale(y, 1 / norm(y)))] : ["Use a nonzero input to get a direction."])];
  });

add("Matrix_Vector_Spaces", "Matrix Space Coordinates", "the 3 × 3 full, symmetric and upper triangular matrix spaces",
  "Select a space and edit its coordinates. The highlighted entries are the free coordinates; the others are determined by the space.",
  [select("Space", ["All 3 × 3 matrices", "Symmetric", "Upper triangular", "Diagonal"]),
    input("Coordinates", identity(3))],
  (space, a) => {
    const free = (i, j) => space === 0 || (space === 3 ? i === j : i <= j);
    return [matrix("Matrix represented by the free coordinates",
      a.map((row, i) => row.map((value, j) => free(i, j) ? value : space === 1 ? a[j][i] : 0)), free),
    ["Dimension", [9, 6, 6, 3][space]]];
  });

add("Non-Negative_Matrix_Factorization", "Non-Negative Topic Mixture Explorer",
  "the document-term matrix example with non-negative topic mixtures",
  "Set a document’s two topic weights and each topic’s three term weights. See the reconstructed row and its largest topic weight.",
  [input("Document topic weights", [2, 1]), input("Topic-term weights (rows are topics)", [[3, 1, 0], [0, 1, 3]])],
  (weights, basis) => {
    if ([...weights, ...basis.flat()].some(value => value < 0)) return ["Use non-negative weights for this factorization."];
    return [matrix("Weighted topic contributions", basis.map((row, i) => scale(row, weights[i]))),
      vector("Reconstructed document-term row", apply(transpose(basis), weights)),
      weights[0] === weights[1] ? "Both topics have the same weight." : `Largest weight: topic ${weights[0] > weights[1] ? 1 : 2}.`];
  });

add("Normal_Equation", "Least Squares Normal Equation Explorer", "the points (1,1), (2,2), (3,2)",
  "Edit the observations and inspect the equations for the best-fit intercept and slope.",
  [input("Observations (t, y)", [[1, 1], [2, 2], [3, 2]])],
  observations => {
    const a = observations.map(([t]) => [1, t]);
    const b = observations.map(([, y]) => y);
    const g = gram(a);
    const rhs = apply(transpose(a), b);
    const x = solve(g, rhs);
    return [matrix("AᵀA", g), column("Aᵀb", rhs), ...(x ?
      [vector("Intercept and slope", x), column("Residual b − Ax", subtract(b, apply(a, x)))] :
      ["The design is rank-deficient. The intercept and slope are not uniquely determined."])];
  });

add("Nullspace", "Nullspace Membership Explorer", "the matrix with rows (1,1,2) through (4,1,5) and vector (1,1,−1)",
  "Change A or x. The candidate belongs to the nullspace precisely when the product vanishes.",
  [input("A", matrixOfColumns), input("Candidate x", [1, 1, -1])],
  (a, x) => [column("Ax", apply(a, x)), ...subspaces(a, 2)]);

functionInnerProduct("Orthogonal_Functions", "Function Orthogonality Explorer");

add("Orthogonal_Matrices", "Orthonormal Columns Explorer", "the columns of S = [1,1; 1,−1] and their normalization",
  "Edit S and toggle column normalization. Inspect QᵀQ to distinguish unit-length columns from orthogonality.",
  [input("S", [[1, 1], [1, -1]]), select("Normalize each column", ["No", "Yes"])],
  (a, normalize) => {
    const columns = transpose(a);
    if (normalize && columns.some(v => !norm(v))) return ["A zero column cannot be normalized."];
    const q = normalize ? transpose(columns.map(v => scale(v, 1 / norm(v)))) : a;
    return [matrix("Q after the selected operation", q), matrix("QᵀQ", gram(q))];
  });

add("Outer_Product", "Outer Product Explorer", "u = (1,2,3) and v = (4,5)",
  "Change u and v. Pick an output entry to see the two factors that generate it.",
  [input("u", [1, 2, 3]), input("v", [4, 5]), select("Entry", ["(1,1)", "(1,2)", "(2,1)", "(2,2)", "(3,1)", "(3,2)"])],
  (u, v, selected) => {
    const i = Math.floor(selected / 2);
    const j = selected % 2;
    return [matrix("Outer product uvᵀ", outer(u, v), at(i, j)),
      vector("Selected factors", [u[i], v[j]]), ["Selected product", u[i] * v[j]],
      ["Rank", Number(Boolean(norm(u) && norm(v)))]];
  });

add("Permutation_Matrices", "Row and Column Exchange Explorer", "the symbolic 2 × 2 exchange P = [0,1; 1,0]",
  "Give the page’s symbolic matrix A values, then move the same permutation to the left or right of A.",
  [input("A (a, b; c, d)", [[1, 2], [3, 4]]), select("Multiply by P", ["Left (swap rows)", "Right (swap columns)"])],
  (a, side) => {
    const p = [[0, 1], [1, 0]];
    return [matrix("P", p), matrix(side ? "AP" : "PA", side ? multiply(a, p) : multiply(p, a))];
  });

add("Positive-Definite_Matrices", "Quadratic Form Explorer", "the motivating matrix [2,6; 6,18] and its zero direction",
  "Change x or the symmetric matrix. Compare the quadratic form at x with the smallest eigenvalue.",
  [input("Independent entries (a₁₁, a₁₂ = a₂₁, a₂₂)", [2, 6, 18]), input("x", [-3, 1])],
  ([a, b, d], x) => {
    const m = [[a, b], [b, d]];
    const {values} = symmetricEigen(m);
    return [["xᵀAx", dot(x, apply(m, x))], vector("Eigenvalues", values)];
  });

add("Power_Iteration", "Power Iteration Stepper", "A = [2,1; 1,2] and x₀ = (1,0)",
  "Change the starting vector or step count. Watch the normalized direction and its Rayleigh quotient.",
  [input("Starting vector", [1, 0]), slider("Iterations", 1, 0, 12)],
  (x, count) => {
    if (!norm(x)) return ["Choose a nonzero starting vector."];
    let unit = scale(x, 1 / norm(x));
    for (let k = 0; k < count; k++) {
      const next = apply(sharedEigenMatrix, unit);
      unit = scale(next, 1 / norm(next));
    }
    return [vector("Unit iterate", unit), ["Rayleigh quotient", dot(unit, apply(sharedEigenMatrix, unit))]];
  });

add("Projection_onto_Subspaces", "Line Projection Explorer", "b = (2,3) projected onto the line through a = (1,1)",
  "Change the line direction or the vector. The residual should stay orthogonal to the line.",
  [input("Line direction a", [1, 1]), input("Vector b", [2, 3])],
  (a, b) => {
    if (!norm(a)) return ["Choose a nonzero line direction."];
    const x = dot(a, b) / dot(a, a);
    const p = scale(a, x);
    const residual = subtract(b, p);
    return [["Projection coefficient", x], vector("Projection p", p), vector("Residual b − p", residual),
      ["Residual dot a", dot(a, residual)]];
  });

add("QR_Algorithm", "QR Iteration Stepper", "the symbolic update Tₖ = QR, Tₖ₊₁ = RQ",
  "Set the entries of a symmetric 2 × 2 example and step through the page’s unshifted QR update.",
  [input("Independent entries (a₁₁, a₁₂ = a₂₁, a₂₂)", [2, 1, 2]), slider("Iterations", 0, 0, 12)],
  ([a, b, d], count) => {
    let t = [[a, b], [b, d]];
    for (let k = 0; k < count; k++) {
      const q = householder(transpose(t)[0]);
      const r = multiply(q, t);
      t = multiply(r, q);
    }
    return [matrix("Current iterate T", t, (i, j) => i === j),
      ["Subdiagonal magnitude", Math.abs(t[1][0])], vector("Diagonal", diagonal(t))];
  });

add("QR_Algorithm_Improvements", "Eigenvalue Shift Explorer", "A = diag(2,5) with shift 4",
  "Move the shift and see which shifted eigenvalue is closest to zero.",
  [slider("Shift", 4, 0, 7, 0.1)],
  shift => {
    const distances = [Math.abs(2 - shift), Math.abs(5 - shift)];
    return [vector("Eigenvalues after the shift", [2 - shift, 5 - shift]),
      distances[0] === distances[1] ? "Both eigenvalues are equally close." : ["Closest eigenvalue of A", distances[0] < distances[1] ? 2 : 5],
      ...(distances.includes(0) ? ["The shifted matrix is singular at this value."] : [])];
  });

add("Reading_List_Linear_Algebra", "Reading List Matrix Shapes",
  "the reading list’s outer-product and Gram-matrix formulas",
  "Vary vector lengths and the number of columns to compare the shapes of the products introduced in the reading list.",
  [slider("Entries in u / rows in A", 3, 1, 4), slider("Entries in v / columns in A", 2, 1, 4),
    select("Reading list formula", ["Outer product uvᵀ", "Gram matrix AᵀA"])],
  (m, n, gramMode) => {
    const height = gramMode ? n : m;
    return [`Output shape: ${height} × ${n}.`,
      matrix(gramMode ? "Each entry is a column dot product" : "Each entry is a pairwise product",
        Array.from({length: height}, (_, i) =>
          Array.from({length: n}, (_, j) => gramMode ? `a${i + 1} · a${j + 1}` : `u${i + 1} v${j + 1}`)))];
  });

add("Recurrence_Equations", "Fibonacci Recurrence Stepper", "F₀ = 0, F₁ = 1 and Fₙ = Fₙ₋₁ + Fₙ₋₂",
  "Change the initial values or step forward through the page’s recurrence.",
  [input("Initial values (F₀, F₁)", [0, 1]), slider("Show through n", 5, 1, 15)],
  (initial, n) => {
    const values = initial.slice();
    while (values.length <= n) values.push(values.at(-1) + values.at(-2));
    return [matrix("Index and term", values.map((value, i) => [i, value]), i => i === n),
      ...(n >= 2 ? [vector("Last two addends", values.slice(-3, -1))] : [])];
  });

add("Reduced_Rank_Approximation", "Rank-k Error Explorer", "the page’s decomposition A = Sₖ + Eₖ into kept and discarded terms",
  "Set the entries of a matrix and choose how many terms to keep. Compare the reconstruction error with the squared discarded singular values.",
  [input("A for the page’s symbolic decomposition", [[3, 0], [0, 1]]), slider("Kept components k", 1, 0, 2)],
  (a, k) => {
    const components = singularComponents(a);
    const approximation = a.map((row, i) => row.map((_, j) =>
      sum(components.slice(0, k).map(({left, right}) => left[i] * right[j]))));
    return [vector("Singular values", components.map(item => item.sigma)), matrix("Sₖ", approximation),
      ["Squared reconstruction error", norm(subtract(a.flat(), approximation.flat())) ** 2],
      ["Sum of squared discarded singular values", sum(components.slice(k).map(item => item.sigma ** 2))]];
  });

add("Row_Space", "Row Space Explorer", "the matrix with rows (1,2,3), (2,4,6), (1,1,1)",
  "Edit the rows to see how row reduction exposes a basis of the row space.",
  [input("A", [[1, 2, 3], [2, 4, 6], [1, 1, 1]])],
  a => [matrix("Row-reduced form", eliminate(a).a), ...subspaces(a, 1)]);

add("Schur_Decomposition", "Schur Form Explorer", "the symmetric example A = [2,1; 1,2]",
  "Edit the symmetric example and inspect its Schur form QᵀAQ. For a real symmetric matrix this form is diagonal.",
  [input("Independent entries (a₁₁, a₁₂ = a₂₁, a₂₂)", [2, 1, 2])],
  ([a, b, d]) => {
    const m = [[a, b], [b, d]];
    const {vectors} = symmetricEigen(m);
    const q = transpose(vectors);
    return [matrix("Orthonormal Q", q), matrix("Schur form QᵀAQ", multiply(multiply(vectors, m), q))];
  });

add("Similar_Matrices", "Similarity Transformation Explorer", "A = [2,1; 0,3] and M = [1,1; 0,1]",
  "Change the basis matrix M and compare M⁻¹AM with A.",
  [input("A", [[2, 1], [0, 3]]), input("M", [[1, 1], [0, 1]])],
  (a, m) => {
    const mi = inverse(m);
    if (!mi) return ["M needs independent columns to define a change of basis."];
    const b = multiply(multiply(mi, a), m);
    return [matrix("M⁻¹AM", b), vector("Traces of A and M⁻¹AM", [sum(diagonal(a)), sum(diagonal(b))]),
      vector("Determinants of A and M⁻¹AM", [det(a), det(b)])];
  });

add("Space_Orthogonality", "Wall and Floor Orthogonality Explorer", "the wall and floor example with their shared edge",
  "Choose a wall direction. Its projection onto the floor explains why perpendicular-looking planes can share a direction.",
  [slider("Wall direction from the shared edge (degrees)", 45, 0, 90)],
  degrees => {
    const angle = degrees / 180 * Math.PI;
    const shared = Math.cos(angle);
    return [vector("Wall vector (x, y, z)", [shared, 0, Math.sin(angle)]),
      vector("Projection onto the floor z = 0", [shared, 0, 0]), ["Dot product with the shared edge", shared],
      "At 90° this particular vector is orthogonal to the floor. The wall also contains its shared edge with the floor."];
  });

add("Spectral_Theorem", "Spectral Components Explorer", "A = [2,1; 1,2] with eigenvalues 3 and 1",
  "Select a spectral component or their sum. Each component is λᵢqᵢqᵢᵀ.",
  [input("Independent entries (a₁₁, a₁₂ = a₂₁, a₂₂)", [2, 1, 2]),
    select("Terms to display", ["Both", "First", "Second"])],
  ([a, b, d], term) => {
    const {values, vectors} = symmetricEigen([[a, b], [b, d]]);
    const parts = vectors.map((v, i) => outer(scale(v, values[i]), v));
    const selected = term ? parts[term - 1] : parts[0].map((row, i) => row.map((value, j) => value + parts[1][i][j]));
    return [vector("Eigenvalues", values), matrix(term ? "Selected spectral component" : "Sum of spectral components", selected)];
  });

add("Stochastic_Matrices", "Markov State Stepper", "the transition matrix [0.8,0.3; 0.2,0.7] and initial state (1,0)",
  "Change the initial probability and step the chain. The state probabilities should continue to sum to one.",
  [slider("Initial probability of state 1", 1, 0, 1, 0.01), slider("Steps", 1, 0, 12)],
  (p, steps) => {
    let state = [p, 1 - p];
    for (let i = 0; i < steps; i++) state = apply([[0.8, 0.3], [0.2, 0.7]], state);
    return [vector("State probabilities", state), vector("Stationary state", [0.6, 0.4])];
  });

add("Symmetric_Matrices", "Symmetry of Gram Products", "the examples AᵀA and AAᵀ",
  "Edit A or change the order of the factors. Both products have matching off-diagonal entries.",
  [input("A", [[1, 0], [2, 1], [0, 3]]), select("Product", ["AᵀA", "AAᵀ"])],
  (a, order) => [matrix(order ? "AAᵀ" : "AᵀA", gram(order ? transpose(a) : a),
    (i, j) => i + j === 1)]);

add("System_of_Linear_Equations", "Linear System Residual Explorer", "the system [2,−1; −1,2]x = (0,3)",
  "Try candidate coefficients and compare both equations with their targets. The residual vanishes at the solution.",
  [input("Candidate (x, y)", [0, 0]), input("Target b", [0, 3])],
  (x, b) => {
    const a = [[2, -1], [-1, 2]];
    const product = apply(a, x);
    return [column("Ax", product), column("Residual b − Ax", subtract(b, product)), column("Exact solution", solve(a, b))];
  });

add("Trace_(Matrix)", "Trace and Diagonal Explorer", "A = [2,5; 1,3]",
  "Edit any entry. Only the highlighted diagonal contributes to the trace.",
  [input("A", [[2, 5], [1, 3]])],
  a => [matrix("Diagonal highlighted", a, (i, j) => i === j), ["Trace", sum(diagonal(a))]]);

add("Triangular_Matrices", "Back Substitution Stepper", "the triangular system [2,1; 0,3]x = (5,6)",
  "Change the right-hand side and see how solving the last row first simplifies the first row.",
  [input("Right-hand side", [5, 6]), select("Step", ["Solve the last row", "Substitute into the first row"])],
  ([b1, b2], step) => {
    const y = b2 / 3;
    return [["y = b₂ / 3", y], ...(step ? [["x = (b₁ − y) / 2", (b1 - y) / 2]] : [])];
  });

add("Tridiagonal_Matrix", "Tridiagonal Solve Stepper", "the 3 × 3 tridiagonal system with diagonal 2, adjacent entries 1 and b = (4,8,8)",
  "Edit b, then step through the forward sweep and back substitution.",
  [input("Right-hand side", [4, 8, 8]), slider("Step", 1, 0, 4)],
  (b, step) => {
    const c = [1 / 2, 2 / 3, 0];
    const d = [b[0] / 2, (b[1] - b[0] / 2) / 1.5];
    d.push((b[2] - d[1]) / (2 - c[1]));
    const sweep = c.map((value, i) => i <= step ? [i + 1, value, d[i]] : [i + 1, "—", "—"]);
    const x2 = d[1] - c[1] * d[2];
    return [matrix("Forward sweep: row, c′, d′", sweep),
      ...(step >= 3 ? [vector("Back substitution (x₁, x₂, x₃)", [step === 4 ? d[0] - c[0] * x2 : "—", x2, d[2]])] : [])];
  });

add("Vector_Orthogonality", "Orthogonality and the Dot Product",
  "the page’s zero-vector case and inner-product test",
  "The example starts with the zero vector. Change x or y and compare the dot product and the Pythagorean identity.",
  [input("x", [0, 0]), input("y", [1, 2])],
  (x, y) => [["x · y", dot(x, y)], ["‖x‖² + ‖y‖²", dot(x, x) + dot(y, y)],
    ["‖x + y‖²", dot(x.map((value, i) => value + y[i]), x.map((value, i) => value + y[i]))]]);

add("Vector_Spaces", "Vector Space Operations Explorer", "the coordinate-space vectors (3,2) and (π,e)",
  "Vary both coefficients to form another vector in ℝ².",
  [input("Coefficients", [1, 0])],
  ([a, b]) => [vector("a(3, 2)", scale([3, 2], a)), vector("b(π, e)", scale([Math.PI, Math.E], b)),
    vector("Linear combination", [3 * a + Math.PI * b, 2 * a + Math.E * b])]);

add("Vector_Subspaces", "Subspace Closure Explorer", "the positive quadrant and a line through the origin",
  "Pick one of the page’s candidate sets and scale a vector in it to test closure.",
  [select("Candidate set", ["Positive quadrant", "Line through the origin"]), slider("Scalar", -1, -3, 3, 0.25)],
  (set, c) => [vector("Starting vector", [1, 1]), vector("Scaled vector", [c, c]),
    set || c > 0 ? "The result is in the selected set." : "The result is outside the positive quadrant. This set fails scalar closure."]);
