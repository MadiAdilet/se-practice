# Rehearsal Room Quote (Python)

Run from `sis-06/` with Python 3.10 or later. The app binds to loopback and uses the standard library.

```sh
python -B code/app.py --port 8765
```

In another terminal:

```sh
curl -i 'http://127.0.0.1:8765/quote?room=studio&hours=3'
python -B tests/run_cases.py http://127.0.0.1:8765
```

Hall is a valid room with no configured rate. A quote for it exercises the real missing-rate branch.
