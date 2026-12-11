open Nanofuzz_runtime

(**
 * Adapted from: https://rosettacode.org/wiki/Identity_matrix#TypeScript
 *
 * This function returns an identity matrix of n x n size such that:
 *   n = 1 => [[1]],
 *   n = 2 => [[1,0],[0,1]],
 *   n = 3 => [[1,0,0],[0,1,0],[0,0,1]],
 *   ... and so on ...
 *
 * @param n finite integer >= 1
 * @returns int[n][n] identity matrix of n x n size
 *)
let identity (n : int) : int array array =
  if n <= 0 then [||]
  else
    let row = Array.make n 0 in
    let matrix = Array.make n row in
    for i = 0 to n - 1 do
      matrix.(i).(i) <- 1
    done;
    matrix

(**
 * Validates that an identity matrix has 1s on the main diagonal and 0s elsewhere.
 *
 * @param r Fuzz test execution result containing input dimension and output matrix
 * @returns Pass if valid identity matrix, Fail otherwise
 *)
let identity_validator (r : fuzz_test_result) : validator_result =
  if r.timeout || r.exception_ then Fail
  else
  match Nanofuzz_runtime.get_out r with
  | `List rows ->
    let len = List.length rows in
    let n =
      match Nanofuzz_runtime.get_in 0 r with
      | Some (`Int n) -> n
      | _ -> len
    in
    assert_true ~message:(Printf.sprintf "Matrix row count %d != expected %d" len n) (len = n);
    List.iteri (fun i row ->
      match row with
      | `List cols ->
        assert_true ~message:(Printf.sprintf "Row %d length %d != expected %d" i (List.length cols) len) (List.length cols = len);
        List.iteri (fun j col ->
          match col with
          | `Int v ->
            if i = j then
              assert_true ~message:(Printf.sprintf "Diagonal element at (%d,%d) was %d, expected 1" i j v) (v = 1)
            else
              assert_true ~message:(Printf.sprintf "Off-diagonal element at (%d,%d) was %d, expected 0" i j v) (v = 0)
          | _ -> assert_true ~message:"Element is not an int" false
        ) cols
      | _ -> assert_true ~message:"Row is not a list" false
    ) rows;
    Pass
  | _ ->
    assert_true ~message:"Output is not a list" false;
    Fail
