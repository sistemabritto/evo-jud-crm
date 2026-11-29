// The Docker image bakes VITE_*_PLACEHOLDER strings into the bundle and the
// entrypoint swaps them for the container env at startup. A variable the
// deploy does not set keeps the placeholder text, which is truthy, so a plain
// `a || b` fallback never reaches `b` (that left the live updates socket
// pointing at "VITE_WS_URL_PLACEHOLDER"). Treat those as unset.
export const runtimeEnvUrl = (value: string | undefined | null): string => {
  if (!value) return '';
  const trimmed = value.trim();
  if (!trimmed || trimmed.includes('_PLACEHOLDER')) return '';
  return trimmed;
};
