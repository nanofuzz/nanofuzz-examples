from typing import Literal
from nanofuzz_runtime import FuzzTestResult


def lcm(m: int, n: int) -> int:
    """Return the least common multiple of two finite integers."""

    def gcd(a: int, b: int) -> int:
        if b == 0:
            return a
        return gcd(b, a % b)

    return (m // gcd(m, n)) * n


def lcm_validator(result: FuzzTestResult) -> Literal["pass", "fail", "unknown"]:
    """Check the basic sign and zero invariants for an LCM result."""
    if result.get("timeout") or result.get("exception"):
        return "fail"
    m, n = result["in"]
    output = result["out"]
    if m == 0 or n == 0:
        assert output == 0, f"LCM of 0 must be 0, got {output}"
        return "pass"
    assert output > 0, f"LCM of non-zero numbers must be positive, got {output}"
    assert output % m == 0, f"LCM {output} must be divisible by m ({m})"
    assert output % n == 0, f"LCM {output} must be divisible by n ({n})"
    return "pass"
