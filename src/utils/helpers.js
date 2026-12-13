export function publicAsset(path) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}

export function formatCount(value) {
  return new Intl.NumberFormat("en-US").format(value);
}
