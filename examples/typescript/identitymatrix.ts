import { assert, FuzzTestResult } from "@nanofuzz/runtime";
/**
 * Adapted from: https://rosettacode.org/wiki/Identity_matrix#TypeScript
 *
 * This function returns an identity matrix of n x n size such that:
 *   n = 1 => [[1]],
 *   n = 2 => [[1,0],[0,1],
 *   n = 3 => [[1,0,0],[0,1,0],[0,0,1]],
 *   ... and so on ...
 *
 * @param n finite integer >=1
 * @returns number[n][n] identity matrix of n x n size
 */
export function identity(n: number): number[][] {
  const matrix: number[][] = new Array(n).fill(new Array(n).fill(0));
  for (let i = 0; i < n; i++) matrix[i][i] = 1;
  return matrix;
}

/**
 * Validates that an identity matrix has 1s on the main diagonal and 0s elsewhere.
 *
 * @param r - Fuzz test execution result containing input dimension and output matrix
 * @returns "pass" if the matrix satisfies identity invariants, "fail" otherwise
 */
export function identityValidator(
  r: FuzzTestResult
): "pass" | "fail" | "unknown" {
  if (r.timeout || r.exception) return "fail";
  const output: number[][] = r.out;
  const n = r.in[0];
  assert(Array.isArray(output), "output must be an array of rows");
  assert(output.length === n, `row count ${output.length} != expected ${n}`);
  for (let i = 0; i < n; i++) {
    assert(Array.isArray(output[i]), `row ${i} must be an array`);
    assert(
      output[i].length === n,
      `row ${i} length ${output[i].length} != expected ${n}`
    );
    for (let j = 0; j < n; j++) {
      if (i === j) {
        assert(
          output[i][j] === 1,
          `diagonal element at (${i},${j}) was ${output[i][j]}, expected 1`
        );
      } else {
        assert(
          output[i][j] === 0,
          `off-diagonal element at (${i},${j}) was ${output[i][j]}, expected 0`
        );
      }
    }
  }
  return "pass";
}
