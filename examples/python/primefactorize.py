from typing import Literal
from nanofuzz_runtime import FuzzTestResult


def prime_factorize(n: int) -> list[int]:
    """Return prime factors whose product is n for 2 <= n <= 100."""
    if n <= 3:
        return [n]

    factors: list[int] = []
    divisor = 2
    while divisor * divisor <= n:
        while n % divisor == 0:
            factors.append(divisor)
            n //= divisor
        divisor += 1
    if n > 1:
        factors.append(n)
    return factors


def prime_factorize_reverse(
    result: FuzzTestResult,
) -> Literal["pass", "fail", "unknown"]:
    """Check that multiplying the factors reconstructs the input."""
    if result.get("timeout") or result.get("exception"):
        return "fail"
    product = 1
    for factor in result["out"]:
        product *= factor
    assert product == result["in"][0], f"Factors product {product} != original number {result['in'][0]}"
    return "pass"
