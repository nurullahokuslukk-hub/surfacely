# Missing governance probe fixture (expected FAIL via absent probe path)

This fixture documents the negative control: the auth-debt checker must FAIL
when a required governance file is missing from the package, with a clear
message — not a raw ENOENT stack trace.

The checker probes a deliberately absent path under this fixtures directory.
