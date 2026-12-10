#!/usr/bin/env bash
set -euo pipefail

echo "==> Setting up Python virtual environment..."
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt

echo "==> Installing Yarn dependencies..."
yarn install

echo "==> Building Rust examples..."
cargo build

echo "==> Building Java examples and testing..."
mvn test dependency:copy-dependencies -DincludeScope=test

echo "==> Pinning OCaml nanofuzz_runtime..."
if command -v opam >/dev/null 2>&1; then
  eval $(opam env) || true
  opam pin add nanofuzz_runtime https://github.com/nanofuzz/nanofuzz/releases/download/v0.4.2/nanofuzz_runtime-0.4.2.tar.gz -y
  opam exec -- dune runtest
fi

echo "==> Testing Go examples..."
go test ./tests/go/...

echo "==> Dev container setup complete!"
