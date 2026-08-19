const DEFAULTS = {
  theme: "system",
  pushEnabled: true,
  analyticsEnabled: false,
};

function mergeSettings(overrides = {}) {
  const next = { ...DEFAULTS, ...overrides };
  if (!["system", "light", "dark"].includes(next.theme)) {
    throw new Error("invalid theme");
  }
  return next;
}

function withHaptics(settings, hapticEnabled) {
  return { ...settings, hapticEnabled: Boolean(hapticEnabled) };
}

module.exports = { DEFAULTS, mergeSettings, withHaptics };
