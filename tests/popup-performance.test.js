const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
const popupScript = fs.readFileSync(path.join(root, 'neat.js'), 'utf8');

test('bookmark icons use the local Chrome favicon cache', function(){
	assert.ok(manifest.permissions.includes('favicon'));
	assert.match(popupScript, /chrome\.runtime\.getURL\('\/_favicon\/\?pageUrl='/);
	assert.doesNotMatch(popupScript, /google\.com\/s2\/favicons/);
});

test('popup startup does not fetch the complete bookmark tree', function(){
	assert.match(popupScript, /chrome\.bookmarks\.getChildren\('0'/);
	assert.doesNotMatch(popupScript, /chrome\.bookmarks\.getTree\(/);
});

test('search batches parent-folder lookups', function(){
	assert.match(popupScript, /chrome\.bookmarks\.get\(parentIds,/);
	assert.doesNotMatch(popupScript, /chrome\.bookmarks\.get\(parentId,/);
	assert.match(popupScript, /setTimeout\(function\(\)\{[\s\S]*chrome\.bookmarks\.search\(value,[\s\S]*\}, 80\)/);
});
