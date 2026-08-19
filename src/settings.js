const DEFAULTS = {
  theme: "system",
  pushEnabled: true,
  analyticsEnabled: false,
  locale: "en",
};

const LOCALES = ["en", "hr", "de"];

function mergeSettings(overrides = {}) {
  const next = { ...DEFAULTS, ...overrides };
  if (!["system", "light", "dark"].includes(next.theme)) {
    throw new Error("invalid theme");
  }
  if (!LOCALES.includes(next.locale)) {
    throw new Error("invalid locale");
  }
  return next;
}

module.exports = { DEFAULTS, LOCALES, mergeSettings };
