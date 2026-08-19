const { mergeSettings } = require("./settings");

describe("settings", () => {
  test("returns defaults when given no overrides", () => {
    expect(mergeSettings()).toEqual({
      theme: "system",
      pushEnabled: true,
      analyticsEnabled: false,
    });
  });

  test("rejects an invalid theme", () => {
    expect(() => mergeSettings({ theme: "neon" })).toThrow("invalid theme");
  });
});
