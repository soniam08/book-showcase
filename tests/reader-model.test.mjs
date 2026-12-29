import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { getEdition, pageLayout, pageLabel, manualTarget } from '../reader-model.mjs';

for (const [id,count] of [['otono',11],['primavera',11],['diario-es',9],['diario-en',9]]) {
  test(id + ': only genuine sample paths and valid assets', () => {
    const config = getEdition(id);
    assert.equal(config.pages.length, count);
    assert.equal(new Set(config.pages).size,count);
    for(const src of [config.cover,...config.pages,config.backCover]) {
      assert(existsSync(new URL('../' + src, import.meta.url)), 'missing image: ' + src);
    }
    assert(config.amazon.startsWith('https://www.amazon.'));
  });
  test(id + ': single and spread labels, no public endpaper in manual navigation', () => {
    assert.equal(pageLabel(0,'portrait',count),'Portada · '+count+' muestras');
    assert.equal(pageLabel(1,'landscape',count),'Muestras 1–2 de '+count);
    assert.equal(pageLabel(count,'landscape',count),'Muestra '+count+' de '+count);
    const {backIndex}=pageLayout(count);
    assert.equal(manualTarget(count,1,count),backIndex);
    assert.equal(manualTarget(backIndex,-1,count),count);
    assert.equal(pageLabel(backIndex,'landscape',count),'Contraportada · '+count+' muestras');
    assert.equal(manualTarget(0,-1,count),0);
    assert.equal(manualTarget(backIndex,1,count),backIndex);
  });
}
test('unknown edition falls back to Autumn safely',()=>assert.equal(getEdition('__proto__').id,'otono'));
