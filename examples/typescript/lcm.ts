import { assert, FuzzTestResult } from "@nanofuzz/runtime";
/**
 * Adapted from: https://rosettacode.org/wiki/Least_common_multiple#TypeScript
 *
 * Given two finite integers, returns the least common
 * multiple (lcm), which is the smallest positive number
 * divisible by two integers, m and n.
 *
 * Note:
 * - The lcm of 0 and any other number is 0.
 * - The lcm of two non-zero numbers cannot be 0.
 * - The lcm is always non-negative.
 *
 * Examples:
 *   0,0  --> 0
 *   2,10 --> 10
 *   2,7  --> 14
 *  -5,3  --> 15
 *
 * @param m finite integer
 * @param n finite integer
 * @returns lcm
 */
export function lcm(m: number, n: number): number {
  return Math.floor(m / gcd(m, n)) * n;

  // Returns the greatest common divisor of two integers
  function gcd(a: number, b: number): number {
    if (b === 0) return a;
    else return gcd(b, a % b);
  }
}

/**
 * Validates that the returned LCM is non-negative and divisible by both inputs.
 *
 * @param r - Fuzz test execution result containing input integers and LCM output
 * @returns "pass" if output satisfies LCM property invariants, "fail" otherwise
 */
export function lcmValidator(r: FuzzTestResult): "pass" | "fail" | "unknown" {
  if (r.timeout || r.exception) return "fail";
  const [m, n] = r.in;
  const output: number = r.out;
  if (m === 0 || n === 0) {
    assert(output === 0, `LCM of 0 must be 0, got ${output}`);
    return "pass";
  }
  assert(output > 0, `LCM of non-zero numbers must be positive, got ${output}`);
  assert(output % m === 0, `LCM ${output} must be divisible by ${m}`);
  assert(output % n === 0, `LCM ${output} must be divisible by ${n}`);
  return "pass";
}
