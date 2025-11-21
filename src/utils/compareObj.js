export default function compareObj(actualObj, changedObj) {
  const result = {};
  const allKeys = new Set([
    ...Object.keys(actualObj || {}),
    ...Object.keys(changedObj || {}),
  ]);

  for (const key of allKeys) {
    if (actualObj[key] !== changedObj[key]) {
      if ([undefined, null].includes(changedObj[key])) {
        continue;
      }
      result[key] = changedObj[key];
    }
  }
  return result;
}
