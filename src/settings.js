const DEFAULTS = {
  theme: "system",
  pushEnabled: true,
  analyticsEnabled: false,
  reducedMotion: false,
};

function mergeSettings(overrides = {}) {
  const next = { ...DEFAULTS, ...overrides };
  if (!["system", "light", "dark"].includes(next.theme)) {
    throw new Error("invalid theme");
  }
  return next;
}

module.exports = { DEFAULTS, mergeSettings };
