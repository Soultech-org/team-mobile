const { mergeSettings } = require("./settings");

describe("settings", () => {
  test("returns defaults when given no overrides", () => {
    expect(mergeSettings()).toEqual({
      theme: "system",
      pushEnabled: true,
      analyticsEnabled: false,
      reducedMotion: false,
    });
  });

  test("rejects an invalid theme", () => {
    expect(() => mergeSettings({ theme: "neon" })).toThrow("invalid theme");
  });

  test("can enable reduced motion", () => {
    expect(mergeSettings({ reducedMotion: true }).reducedMotion).toBe(true);
  });
});
