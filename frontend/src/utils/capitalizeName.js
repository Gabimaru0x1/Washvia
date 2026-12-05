export function capitalizeName(name = "") {
  return name.replace(
    /(^|[\s'-])(\p{L})/gu,
    (_match, separator, letter) => `${separator}${letter.toUpperCase()}`,
  );
}
