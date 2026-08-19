const { mergeSettings } = require("./settings");

describe("settings", () => {
  test("returns defaults when given no overrides", () => {
    expect(mergeSettings()).toEqual({
      theme: "system",
      pushEnabled: true,
      analyticsEnabled: false,
      locale: "en",
    });
  });

  test("rejects an invalid theme", () => {
    expect(() => mergeSettings({ theme: "neon" })).toThrow("invalid theme");
  });

  test("accepts a supported locale", () => {
    expect(mergeSettings({ locale: "hr" }).locale).toBe("hr");
  });
});
