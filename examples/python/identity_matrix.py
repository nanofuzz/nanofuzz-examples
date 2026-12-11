from typing import List, Literal
from nanofuzz_runtime import FuzzTestResult


def identity(n: int) -> List[List[int]]:
    """Return an identity matrix of size n x n.

    Adapted from: https://rosettacode.org/wiki/Identity_matrix#TypeScript

    This function returns an identity matrix of n x n size such that:
      n = 1 => [[1]],
      n = 2 => [[1,0],[0,1]],
      n = 3 => [[1,0,0],[0,1,0],[0,0,1]],
      ... and so on ...

    Args:
        n: Finite integer >= 1.

    Returns:
        List[List[int]] identity matrix of size n x n.
    """
    if n <= 0:
        return []
    # Bug from RosettaCode / TypeScript example: all rows share the same list reference
    row = [0] * n
    matrix = [row] * n
    for i in range(n):
        matrix[i][i] = 1
    return matrix


def identity_validator(r: FuzzTestResult) -> Literal["pass", "fail", "unknown"]:
    """Validate that the matrix is an identity matrix."""
    if r.get("timeout") or r.get("exception"):
        return "fail"
    output = r.get("out")
    n = r["in"][0]
    assert isinstance(output, list), f"Matrix output must be a list, got {type(output)}"
    assert len(output) == n, f"Matrix row count {len(output)} != expected {n}"
    for i in range(n):
        row = output[i]
        assert isinstance(row, list), f"Row {i} must be a list, got {type(row)}"
        assert len(row) == n, f"Row {i} length {len(row)} != expected {n}"
        for j in range(n):
            if i == j:
                assert row[j] == 1, f"Diagonal element at ({i},{j}) was {row[j]}, expected 1"
            else:
                assert row[j] == 0, f"Off-diagonal element at ({i},{j}) was {row[j]}, expected 0"
    return "pass"
