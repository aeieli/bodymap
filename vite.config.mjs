// Keep the BP checker in the browser bundle. Pages already carry their localized band labels.
// Project just the rule and display order out of each reading file, so the browser can classify offline
// without downloading whole medical records or repeating the rule on every HTML page.
export default {
  plugins: [{
    name: 'bodymap-blood-pressure-rule',
    enforce: 'pre',
    transform(json, id) {
      if (!id.endsWith('/vitals.json?bp-rule')) return;
      const readings = JSON.parse(json);
      const bp = Array.isArray(readings) ? readings.find((v) => v.id === 'blood-pressure') : readings['blood-pressure'];
      if (!bp?.bpRule) throw new Error(`Missing blood pressure rule in ${id}`);
      const guide = { rule: bp.bpRule, bandIds: bp.bands.map((b) => b.id) };
      return { code: `export default ${JSON.stringify(guide)};`, map: null };
    },
  }],
};
