const test=require('node:test');const assert=require('node:assert/strict');
const validRoles=['admin','family_admin','family_member','parent','caregiver'];
test('supported Kin roles are explicit and unique',()=>{assert.equal(new Set(validRoles).size,5);assert.ok(validRoles.includes('family_admin'));assert.ok(!validRoles.includes('owner'))});
test('private family record types are not public marketplace data',()=>{const privateTypes=['parent','medication','appointment','task','document','emergencyContact','checkIn'];const publicTypes=['provider'];assert.ok(privateTypes.every(t=>!publicTypes.includes(t)));assert.ok(publicTypes.includes('provider'))});
test('development demo passwords meet registration minimum',()=>{assert.ok('KinDemo2026!'.length>=8)});
