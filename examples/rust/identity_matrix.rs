use nanofuzz_runtime::FuzzTestResult;

/// Adapted from: https://rosettacode.org/wiki/Identity_matrix#TypeScript
///
/// This function returns an identity matrix of n x n size such that:
///   n = 1 => [[1]],
///   n = 2 => [[1,0],[0,1]],
///   n = 3 => [[1,0,0],[0,1,0],[0,0,1]],
///   ... and so on ...
///
/// # Arguments
/// * `n` - Finite integer >= 1
///
/// # Returns
/// `Vec<Vec<i32>>` identity matrix of size n x n
pub fn identity(n: i32) -> Vec<Vec<i32>> {
    if n <= 0 {
        return Vec::new();
    }
    let n_usize = n as usize;
    // Bug from RosettaCode / TypeScript example: all rows share the same values,
    // so writing to the diagonal overwrites every row.
    let mut row = vec![0; n_usize];
    for i in 0..n_usize {
        row[i] = 1;
    }
    let matrix = vec![row; n_usize];
    matrix
} // fn: identity

/// Validates that an identity matrix has 1s on the main diagonal and 0s elsewhere.
///
/// # Arguments
/// * `r` - Execution result containing input dimension and output matrix
///
/// # Returns
/// "pass" if identity matrix invariants hold, otherwise panics or returns "fail"
pub fn identity_validator(r: &FuzzTestResult) -> &'static str {
    if r.timeout || r.exception {
        return "fail";
    }
    let output: Option<Vec<Vec<i32>>> = r.get_out().ok();
    assert!(output.is_some(), "matrix output is null or invalid");
    let output = output.unwrap();
    let n = r.get_in::<i32>(0).unwrap_or(0) as usize;
    assert_eq!(
        output.len(),
        n,
        "matrix row count {} != expected {}",
        output.len(),
        n
    );
    for i in 0..n {
        assert_eq!(
            output[i].len(),
            n,
            "row {} length {} != expected {}",
            i,
            output[i].len(),
            n
        );
        for j in 0..n {
            if i == j {
                assert_eq!(
                    output[i][j], 1,
                    "diagonal element at ({},{}) was {}, expected 1",
                    i, j, output[i][j]
                );
            } else {
                assert_eq!(
                    output[i][j], 0,
                    "off-diagonal element at ({},{}) was {}, expected 0",
                    i, j, output[i][j]
                );
            }
        }
    }
    "pass"
} // fn: identity_validator
