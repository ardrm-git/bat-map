/* CI check: the committed data.json must be exactly what build-data.js generates.
 * `updated` is ignored, because the generator stamps it with the day it runs.
 * Usage: node build/check-built.js <freshly built data.json> */
var path = require('path');
var fresh = require(path.resolve(process.argv[2]));
var committed = require(path.join(__dirname, '..', 'data.json'));
delete fresh.updated; delete committed.updated;
var bad = Object.keys(Object.assign({}, fresh, committed)).filter(function(k){
  return JSON.stringify(fresh[k]) !== JSON.stringify(committed[k]);
});
if (bad.length) {
  console.log('FAIL  data.json does not match build/build-data.js in: ' + bad.join(', '));
  console.log('      Edit build/build-data.js and run `node build/build-data.js`; never edit data.json by hand.');
  process.exit(1);
}
console.log('OK    data.json matches build/build-data.js');
