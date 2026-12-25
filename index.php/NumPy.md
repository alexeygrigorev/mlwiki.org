---
layout: default
permalink: /NumPy
tags:
- python
- programming
title: NumPy
last_updated: 2026-12-25
---

## NumPy
NumPy (Numerical Python) -- a Python library for numerical computations.
- central in the Python machine learning ecosystem: Pandas, Scikit-learn and TensorFlow rely on NumPy for numerical operations

Core data structure: the array (`ndarray`).
- all elements of one array have the same type (dtype)
- operations are vectorized: applied to all elements at once, no explicit loops
- inside: optimized native code (C and Fortran, BLAS and LAPACK)

Importing, with the conventional alias:
```
import numpy as np
```

## Arrays
Creating arrays:
- from a list: `np.array([1, 2, 3, 4])` gives `array([1, 2, 3, 4])`
- filled with zeros or ones: `np.zeros(10)`, `np.ones(10)`; the general form is `np.full(10, 0.0)`
- with a range of integers: `np.arange(10)` -- like Python's `range`, the end is not included:
```
array([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
```
- evenly spaced numbers: `np.linspace(0, 1, 11)` -- 11 numbers from 0 to 1:
```
array([0. , 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1. ])
```
- by repeating elements: `np.repeat([0.0, 1.0], [2, 3])` repeats 0.0 twice and 1.0 three times:
```
array([0., 0., 1., 1., 1.])
```

For a two-dimensional array the size is a tuple -- 5 rows and 2 columns:
```
np.zeros((5, 2), dtype=np.float32)
```
The dimensionality of an array is its *shape*. For an array created from a list of lists,
```
numbers = np.array([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
])
numbers.shape
```
the shape is `(3, 3)`.

### Data types
All elements of an array have the same dtype. The broad categories:
- unsigned integers (`uint8` ... `uint64`) -- only positive numbers (or zero)
- signed integers (`int8` ... `int64`)
- floats (`float16`, `float32`, `float64`)
- booleans (`bool`)

The more bits, the larger the numbers and the more precise the floats. The default float is `float64`; for most machine learning applications `float32` is enough and takes two times less memory.

The dtype can be set at creation: `np.zeros(10, dtype=np.uint8)`. Careful with a too narrow dtype: NumPy does not warn when a value does not fit, it keeps only the least significant bits. Assigning 300 to a `uint8` element gives 44.

### Random arrays
Random arrays come from the `np.random` module:
- `np.random.rand(5, 2)` -- uniform on $[0, 1)$
- `np.random.randn(5, 2)` -- standard normal
- `np.random.randint(low=0, high=100, size=(5, 2))` -- random integers

Setting the seed makes the result reproducible -- the same sequence on every run:
```
np.random.seed(2)
np.random.rand(5, 2)
```
```
array([[0.4359949 , 0.02592623],
       [0.54966248, 0.43532239],
       [0.4203678 , 0.33033482],
       [0.20464863, 0.61927097],
       [0.29965467, 0.26682728]])
```

## Indexing and Slicing
One element, by its index: `array[1]`. Several elements at once, by a list of indices -- the result is a new array:
```
array[[4, 2, 0]]
```
```
array([1., 1., 0.])
```
Assignment changes an element in place: `array[1] = 1`.

Two-dimensional arrays take two indices -- row and column:
```
numbers[0, 1]
```
prints 2. With one index we get the whole row, and with a colon in place of the row index we get the whole column:
```
numbers[0]
```
```
array([1, 2, 3])
```
```
numbers[:, 1]
```
```
array([2, 5, 8])
```
A whole row or column can be overwritten at once: `numbers[1] = [1, 1, 1]`.

Slicing selects a range -- the end is not included. For `mat = np.arange(15).reshape(5, 3)`:
```
mat[:3]
```
```
array([[0, 1, 2],
       [3, 4, 5],
       [6, 7, 8]])
```
```
mat[:, :2]
```
```
array([[ 0,  1],
       [ 3,  4],
       [ 6,  7],
       [ 9, 10],
       [12, 13]])
```
Both ranges combine: `mat[1:3, :2]` gives rows 1 and 2, columns 0 and 1.

Filtering uses a boolean mask. Rows of `mat` where the first element is odd:
```
mat[:, 0] % 2 == 1
```
```
array([False,  True, False,  True, False])
```
```
mat[mat[:, 0] % 2 == 1]
```
```
array([[ 3,  4,  5],
       [ 9, 10, 11]])
```

## Operations
### Element-wise operations
The arithmetic operations (`+`, `-`, `*`, `/`) apply to all elements at once -- element-wise. No loops are written: the loop happens inside NumPy, in native code. For `rng = np.arange(5)`:
```
rng * 2
```
```
array([0, 2, 4, 6, 8])
```
Operations combine into one expression:
```
(rng - 1) * 3 / 2 + 1
```
```
array([-0.5,  1. ,  2.5,  4. ,  5.5])
```
Two arrays of the same shape also combine element-wise. Other element-wise functions: `np.exp`, `np.log`, `np.sqrt`.

Comparisons are element-wise too and produce boolean arrays. For `pred = array([0.44, 0.03, 0.55])`:
```
pred >= 0.5
```
```
array([False, False,  True])
```
Boolean arrays combine with `&` (and) and `|` (or).

### Broadcasting
Broadcasting -- operations between arrays of different shapes:
- the smaller array is stretched along the missing dimensions
- scalar with an array: `rng * 2` -- all elements multiplied by 2
- a (3, 1) array plus a (3,) array: a (3, 3) array
```
np.array([[1], [2], [3]]) + np.array([10, 20, 30])
```
```
array([[11, 21, 31],
       [12, 22, 32],
       [13, 23, 33]])
```

## Aggregation
Summarizing operations reduce an array to a single number: `sum`, `min`, `max`, `mean`, `std`. For `pred = array([0.44, 0.03, 0.55])`: the sum is 1.02, min is 0.03, mean is 0.34, max is 0.55, std is 0.22.

For a two-dimensional array the operation can run along one axis: `axis=1` -- per row, `axis=0` -- per column. For
```
matrix = np.random.rand(4, 3).round(2)   # seed 2
```
```
array([[0.44, 0.03, 0.55],
       [0.44, 0.42, 0.33],
       [0.2 , 0.62, 0.3 ],
       [0.27, 0.62, 0.53]])
```
`matrix.max()` is 0.62 -- the maximum over all elements. Per row and per column:
```
matrix.max(axis=1)
```
```
array([0.55, 0.44, 0.62, 0.62])
```
```
matrix.sum(axis=1)
```
```
array([1.02, 1.19, 1.12, 1.42])
```

## Sorting
- `np.sort(pred)` returns a sorted copy; the original array does not change
- `pred.sort()` sorts the array in place
- `argsort` returns the indices that sort the array. For `array([0.44, 0.03, 0.55, 0.44])`:
```
pred.argsort()
```
```
array([1, 0, 3, 2])
```
Indexing the array with this result gives the sorted array.

## Reshaping and Combining
`reshape` changes the shape without changing the elements:
```
np.arange(12).reshape(4, 3)
```
```
array([[ 0,  1,  2],
       [ 3,  4,  5],
       [ 6,  7,  8],
       [ 9, 10, 11]])
```
The total number of elements must stay the same -- reshaping 12 elements into $(4, 4)$ raises a `ValueError`.

Combining arrays:
- `np.concatenate([vec, vec])` joins arrays into one larger array; for matrices it stacks them vertically
- `np.hstack` stacks horizontally, `np.vstack` -- vertically
- `np.column_stack([vec, mat])` puts vectors and matrices side by side as columns:
```
array([[0, 0, 1],
       [1, 2, 3],
       [2, 4, 5]])
```
The transpose `mat.T` swaps rows and columns.

## Linear Algebra
NumPy delegates the internal computations to BLAS and LAPACK.
- dot product of two vectors: the sum of pairwise products
- `u = array([1, 2, 3])`, `v = array([4, 5, 6])`: `u.dot(v)` is 32 -- the same as `(u * v).sum()`
- `X.dot(u)`: each row of $X$ dotted with $u$
- `X.dot(U)`: matrix-matrix multiplication

See [Matrix-Vector Multiplication](Matrix-Vector_Multiplication) and [Matrix-Matrix Multiplication](Matrix-Matrix_Multiplication).

The inverse of a square matrix $A$ is computed with `np.linalg.inv`. For
```
A = np.array([
    [0, 1, 2],
    [1, 2, 3],
    [2, 3, 3]
])
np.linalg.inv(A)
```
```
array([[-3.,  3., -1.],
       [ 3., -4.,  2.],
       [-1.,  2., -1.]])
```
and `A.dot(np.linalg.inv(A))` is the identity matrix. A singular matrix has no inverse: `np.linalg.inv` raises a `LinAlgError`. To solve $Ax = b$, do not compute the inverse -- `np.linalg.solve(A, b)` is much faster. See [Inverse Matrices](Inverse_Matrices).

The [normal equation](Normal_Equation) for [linear regression](Linear_Regression) in NumPy:
```
C = X.T.dot(X)
w = np.linalg.inv(C).dot(X.T).dot(y)
```
Example: the data from [Linear Regression](Linear_Regression) -- $(1, 2), (2, 3), (3, 5), (4, 4), (5, 6)$. $X$ gets a column of ones for the intercept. Result: $w = (1.3, 0.9)$ -- the line $y = 1.3 + 0.9x$, as there.

## See Also
- [Python for Machine Learning (TUB)](Python_for_Machine_Learning_(TUB))
- [R](R)
- [Normal Equation](Normal_Equation)
- [Linear Regression](Linear_Regression)
- [Matrix Multiplication](Matrix_Multiplication)
- [Singular Value Decomposition](Singular_Value_Decomposition)

## Sources
- Grigorev, A. "Machine Learning Bookcamp." (2021). [link](https://mlbookcamp.com/article/numpy)
