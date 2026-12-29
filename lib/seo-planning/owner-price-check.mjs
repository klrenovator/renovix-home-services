/** Compare a point-in-time owner-sheet snapshot with the local catalogue.
 * Checks IDs and starting amounts only, not commercial scope or current sheet state. */
export function checkOwnerPrices(rows, catalogue) {
 const errors=[];
 if(!Array.isArray(rows) || !(catalogue instanceof Map)) return ['invalid inputs'];
 const ids=new Set();
 for(const row of rows) {
  if(!row || typeof row.id!=='string' || !Number.isFinite(row.startingPrice) || row.startingPrice<0) {errors.push('invalid snapshot row');continue;}
  if(ids.has(row.id)) errors.push(`duplicate snapshot ID: ${row.id}`);
  ids.add(row.id);
  const local=catalogue.get(row.id);
  if(!local) errors.push(`missing catalogue ID: ${row.id}`);
  else if(local.startingPrice!==row.startingPrice) errors.push(`starting price mismatch: ${row.id}`);
 }
 for(const id of catalogue.keys()) if(!ids.has(id)) errors.push(`missing snapshot ID: ${id}`);
 return errors;
}
