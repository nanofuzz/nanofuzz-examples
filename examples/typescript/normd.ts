import { assert, FuzzTestResult } from "@nanofuzz/runtime";
/**
 * Adapted from: https://runjs.app/blog/equations-that-changed-the-world-rewritten-in-javascript
 *
 * Returns height of bell curve at a given x-coordinate (for
 * a normal distribution).
 *
 * |              . * .
 * |             *     *        x axis: x=distance from center
 * |           .         .      y axis: output=height of bell curve
 * |          *           *
 * |        *               *
 * |_._._*_ _ _ _ _ _ _ _ _ _ _*_._._ _
 *                  0       (x axis)
 *
 * The bell curve is centered at mu, the mean. Assume mu=0.
 *
 * The spread of the bell curve depends on sigma, the standard
 * deviation. Sigma is an integer, 1 or 0.
 *
 * Note:
 * - The output (height of bell curve) should always be positive,
 *   and cannot be 0
 *
 * @param x a finite integer
 * @param mu mu=0 (mean)
 * @param sigma integer=0 or 1
 * @returns height of bell curve at the x-coordinate
 */
export function normalDistributionPDF(x: number, mu: number, sigma: number) {
  const sqrtTwoPi = Math.sqrt(2 * Math.PI);
  const exponent = -0.5 * ((x - mu) / sigma) ** 2;
  return (1 / (sigma * sqrtTwoPi)) * Math.exp(exponent);
}

/**
 * Validates that normal distribution PDF height does not exceed 1.
 *
 * @param r - Fuzz test execution result containing input coordinates and PDF output
 * @returns "pass" if height <= 1, "fail" otherwise
 */
export function normalDistributionPDFValidator(
  r: FuzzTestResult
): "pass" | "fail" | "unknown" {
  if (r.timeout || r.exception) return "fail";
  // Height of bell curve is not greater than 1
  assert(
    r.out <= 1,
    `Height of bell curve ${r.out} must not be greater than 1`
  );
  return "pass";
}

/**
 * Validates that the probability density is strictly positive everywhere.
 *
 * @param r - Fuzz test execution result containing input coordinates and PDF output
 * @returns "pass" if output > 0, "fail" otherwise
 */
export function normalDistributionPDFValidator1(
  r: FuzzTestResult
): "pass" | "fail" | "unknown" {
  if (r.timeout || r.exception) return "fail";
  // Array of inputs: r.in   Output: r.out
  assert(r.out > 0, `Probability density ${r.out} must be strictly positive`);
  return "pass";
}
