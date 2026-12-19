import { describe, expect, it } from "vitest";
import { detectMetadataHeuristic } from "../lib/detectMetadata";

describe("detectMetadataHeuristic", () => {
  it("detects subject and explicit class level when stated in the note", () => {
    const res = detectMetadataHeuristic(
      "Class: Primary 4\nTopic: Road safety. Look left and right before crossing. Use the zebra crossing."
    );
    expect(res.subject).toBe("Civic Education");
    expect(res.classLevel).toBe("Primary 4");
    expect(res.classDetected).toBe(true);
  });

  it("normalizes Basic and JSS class labels", () => {
    expect(detectMetadataHeuristic("Basic 5 Mathematics: Adding fractions.").classLevel).toBe(
      "Primary 5"
    );
    expect(detectMetadataHeuristic("JSS 2 Science: Photosynthesis in green leaves.").classLevel).toBe(
      "JSS 2"
    );
  });

  it("returns classDetected=false when no class is stated in the uploaded note", () => {
    const res = detectMetadataHeuristic(
      "Plants need water, sunlight and air to grow. Roots take in water. Leaves make food using sunlight."
    );
    expect(res.subject).toBe("Basic Science and Technology");
    expect(res.classLevel).toBeNull();
    expect(res.classDetected).toBe(false);
  });
});
