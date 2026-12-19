const nonblank = value => typeof value === 'string' && value.trim().length > 0;
const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
const evidence = value => nonblank(value?.source) && nonblank(value?.reviewer) && validDate(value?.reviewedOn);

/** Offline candidates only; this is not service-area verification. */
export function validateLocations(database, sitemap) {
  if (!nonblank(database?.source) || !Array.isArray(database?.locations)) return ['Location database requires source and locations'];
  const paths = new Set((sitemap?.records ?? []).filter(p => p.category === 'location').map(p => p.paths?.en).filter(Boolean));
  const errors = [], ids = new Set(), names = new Set();
  for (const location of database.locations) {
    const normalized = typeof location.name === 'string' ? location.name.trim().toLowerCase().replace(/\s+/g, ' ') : '';
    if (!nonblank(location.id) || ids.has(location.id)) errors.push(`Duplicate or missing location id: ${location.id}`);
    ids.add(location.id);
    if (!normalized || names.has(normalized)) errors.push(`Duplicate or missing location name: ${location.name}`);
    names.add(normalized);
    if (!['kuala-lumpur', 'selangor', 'putrajaya'].includes(location.planningGroup)) errors.push(`${location.id}: invalid planning group`);
    if (!Array.isArray(location.relatedExisting)) errors.push(`${location.id}: relatedExisting must be an array`);
    else {
      if (new Set(location.relatedExisting).size !== location.relatedExisting.length) errors.push(`${location.id}: duplicate route reference`);
      for (const path of location.relatedExisting) if (!paths.has(path)) errors.push(`${location.id}: unknown area route ${path}`);
      if (location.mappingStatus === 'not_mapped' && location.relatedExisting.length) errors.push(`${location.id}: not_mapped has routes`);
      if (location.mappingStatus === 'review_required' && !location.relatedExisting.length) errors.push(`${location.id}: review_required needs a route`);
    }
    if (!['review_required', 'not_mapped'].includes(location.mappingStatus)) errors.push(`${location.id}: invalid mapping status`);
    if (!['unverified', 'confirmed', 'not_served'].includes(location.coverageStatus)) errors.push(`${location.id}: invalid coverage status`);
    if (location.coverageStatus !== 'unverified' && !evidence(location.coverageEvidence)) errors.push(`${location.id}: coverage decision requires source, reviewer and date`);
    if (!Array.isArray(location.notes)) errors.push(`${location.id}: notes must be an array`);
    if (location.administrativeFact && (!nonblank(location.administrativeFact.value) || !/^https:\/\//.test(location.administrativeFact.source ?? '') || !validDate(location.administrativeFact.observedOn))) errors.push(`${location.id}: administrative fact needs https source and date`);
  }
  return errors;
}
export function summarizeLocations(database) {
  const locations = database.locations;
  return { locations:locations.length, withRelatedRoutes:locations.filter(l => l.relatedExisting.length).length, ambiguousMappings:locations.filter(l => l.relatedExisting.length > 1).length, coverageUnverified:locations.filter(l => l.coverageStatus === 'unverified').length, coverageConfirmed:locations.filter(l => l.coverageStatus === 'confirmed').length, coverageNotServed:locations.filter(l => l.coverageStatus === 'not_served').length };
}
