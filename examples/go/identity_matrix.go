package goexamples

import (
	"fmt"

	nanofuzz "github.com/nanofuzz/runtime"
)

// Identity returns an identity matrix of n x n size.
// Adapted from: https://rosettacode.org/wiki/Identity_matrix#TypeScript
//
// This function returns an identity matrix of n x n size such that:
//
//	n = 1 => [[1]],
//	n = 2 => [[1,0],[0,1]],
//	n = 3 => [[1,0,0],[0,1,0],[0,0,1]],
//	... and so on ...
//
// Parameters:
//   - n: Finite integer >= 1
//
// Returns:
//
//	[][]int identity matrix of size n x n
//
// Bug from RosettaCode / TypeScript / Java / Python / Rust examples:
// All rows share the same underlying slice reference or write to the same row,
// so writing to the diagonal overwrites every row.
func Identity(n int) [][]int {
	row := make([]int, n)
	matrix := make([][]int, n)
	for i := 0; i < n; i++ {
		matrix[i] = row
	}
	for i := 0; i < n; i++ {
		matrix[i][i] = 1
	}
	return matrix
}

// IdentityValidator validates that the output matrix has 1s on the diagonal and 0s elsewhere.
//
// Parameters:
//   - r: Execution result containing inputs and outputs
//
// Returns Pass if the matrix is an identity matrix, Fail otherwise.
func IdentityValidator(r nanofuzz.FuzzTestResult) nanofuzz.ValidatorResult {
	if r.Timeout || r.Exception {
		return nanofuzz.Fail
	}
	nanofuzz.Assert(r.Out != nil, "matrix output is nil")
	matrix, ok := r.Out.([][]int)
	nanofuzz.Assert(ok, "matrix output is not [][]int")
	n := r.In[0].(int)
	nanofuzz.Assert(len(matrix) == n, fmt.Sprintf("matrix row count %d != expected %d", len(matrix), n))
	for i := 0; i < n; i++ {
		nanofuzz.Assert(len(matrix[i]) == n, fmt.Sprintf("row %d length %d != expected %d", i, len(matrix[i]), n))
		for j := 0; j < n; j++ {
			if i == j {
				nanofuzz.Assert(matrix[i][j] == 1, fmt.Sprintf("diagonal element at (%d,%d) was %d, expected 1", i, j, matrix[i][j]))
			} else {
				nanofuzz.Assert(matrix[i][j] == 0, fmt.Sprintf("off-diagonal element at (%d,%d) was %d, expected 0", i, j, matrix[i][j]))
			}
		}
	}
	return nanofuzz.Pass
}
