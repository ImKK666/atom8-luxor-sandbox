# Atom8 x Luxor Sandbox

Atom8 CAD part-spec computation executed in a **Luxor Agent Cloud Sandbox** (Merry Shipmas sponsor proof).

- `run.mjs` uses the `@luxorai/sandbox` SDK (`LuxorSandbox`, `createAndWait`, `session.exec`) to create a sandbox session named `atom8-flange-spec` and run a Python program **inside the sandbox**.
- The program computes an Atom8 flange spec: 120 mm OD, 50 mm bore, 22 mm thick, 6x dia11 holes on PCD 100 - hole centres, minimum edge distances, net face area and steel mass.
- The API key is supplied only via the `LUXOR_API_KEY` GitHub Actions secret; it is not in this repository.

## Verified run

- Workflow run: https://github.com/ImKK666/atom8-luxor-sandbox/actions/runs/49204007125
- Luxor sandbox session created: `01a2728c-35ab-750a-8d58-3798a71d909a`
- Output printed from inside the sandbox (host `atom8-flange-spec`, Python 3.12.3): min edge distance 4.5 mm outer / 14.5 mm bore, net face area 8775.87 mm2, steel mass 1.516 kg, then `Luxor sandbox session closed.`

Atom8 demo: https://cad.92.run - Website: https://vibemkr.cv
