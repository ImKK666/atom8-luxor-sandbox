// Atom8 part-spec computation executed inside a Luxor Agent Cloud Sandbox.
// The Python program below runs in the sandbox, not on the CI runner.
import { LuxorSandbox, stdoutText } from "@luxorai/sandbox";

const python = [
  "import math, json, platform, socket",
  "# Atom8 flange example: 120 mm OD, 50 mm bore, 22 mm thick, 6x dia11 holes on PCD 100",
  "od, bore, thick, pcd, hole_d, n = 120.0, 50.0, 22.0, 100.0, 11.0, 6",
  "holes = [[round(pcd/2*math.cos(math.radians(60*i)), 3), round(pcd/2*math.sin(math.radians(60*i)), 3)] for i in range(n)]",
  "edge_outer = od/2 - pcd/2 - hole_d/2",
  "edge_bore = pcd/2 - hole_d/2 - bore/2",
  "area = math.pi/4*(od**2 - bore**2 - n*hole_d**2)",
  "mass_kg = area * thick * 7.85e-6",
  "spec = {",
  "  'part': 'Atom8 flange', 'outer_diameter_mm': od, 'bore_mm': bore,",
  "  'thickness_mm': thick, 'bolt_holes': f'{n}x dia{hole_d:g} on PCD {pcd:g}',",
  "  'hole_centres_xy_mm': holes,",
  "  'min_edge_distance_outer_mm': edge_outer,",
  "  'min_edge_distance_bore_mm': edge_bore,",
  "  'edge_distance_ok': edge_outer >= 1.5*hole_d and edge_bore >= 1.5*hole_d,",
  "  'net_face_area_mm2': round(area, 2), 'steel_mass_kg': round(mass_kg, 3),",
  "  'computed_on_host': socket.gethostname(), 'python': platform.python_version(),",
  "}",
  "print('Atom8 flange spec computed inside Luxor Sandbox:')",
  "print(json.dumps(spec, indent=2))",
].join("\n");

const sandbox = new LuxorSandbox();
const session = await sandbox.createAndWait({ name: "atom8-flange-spec" });
try {
  console.log("Luxor sandbox session created:", session.id);
  const result = await session.exec("python3", { args: ["-c", python] });
  console.log(stdoutText(result));
  if (result.exitCode !== 0) {
    console.error("Sandbox command failed with exit code", result.exitCode);
    process.exitCode = 1;
  }
} finally {
  await session.close();
  console.log("Luxor sandbox session closed.");
}
