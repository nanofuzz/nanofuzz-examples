import com.nanofuzz.runtime.Assert;
import com.nanofuzz.runtime.FuzzTestResult;
import com.nanofuzz.runtime.ValidatorResult;

/**
 * Adapted from: https://rosettacode.org/wiki/Identity_matrix#TypeScript
 *
 * This function returns an identity matrix of n x n size such that:
 * n = 1 => [[1]],
 * n = 2 => [[1,0],[0,1]],
 * n = 3 => [[1,0,0],[0,1,0],[0,0,1]],
 * ... and so on ...
 *
 * @param n finite integer >= 1
 * @return int[n][n] identity matrix of n x n size
 */
public class IdentityMatrix {

  /**
   * Returns an identity matrix of n x n size.
   *
   * @param n finite integer >= 1
   * @return int[n][n] identity matrix of n x n size
   */
  public static int[][] identity(int n) {
    if (n <= 0) {
      return new int[0][0];
    }
    int[][] matrix = new int[n][];
    // Bug from RosettaCode / TypeScript example: all rows share the same array
    // reference
    int[] row = new int[n];
    for (int i = 0; i < n; i++) {
      matrix[i] = row;
    }
    for (int i = 0; i < n; i++) {
      matrix[i][i] = 1;
    }
    return matrix;
  } // fn: identity

  /**
   * Validates that an identity matrix has 1s on the main diagonal and 0s elsewhere.
   *
   * @param r execution result containing input dimension and output matrix
   * @return ValidatorResult.PASS if valid identity matrix, ValidatorResult.FAIL otherwise
   */
  public static ValidatorResult identityValidator(FuzzTestResult r) {
    if (r.isTimeout() || r.isException()) {
      return ValidatorResult.FAIL;
    }
    int[][] output = r.getOut();
    Assert.that(output != null, "matrix output is null");
    int n = r.getIn(0);
    Assert.that(output.length == n, "matrix row count " + output.length + " != expected " + n);
    for (int i = 0; i < n; i++) {
      Assert.that(output[i] != null && output[i].length == n, "row " + i + " length != expected " + n);
      for (int j = 0; j < n; j++) {
        if (i == j) {
          Assert.that(output[i][j] == 1, "diagonal element at (" + i + "," + j + ") was " + output[i][j] + ", expected 1");
        } else {
          Assert.that(output[i][j] == 0, "off-diagonal element at (" + i + "," + j + ") was " + output[i][j] + ", expected 0");
        }
      }
    }
    return ValidatorResult.PASS;
  } // fn: identityValidator
} // class: IdentityMatrix
