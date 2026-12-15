const {test}=require('node:test');
const assert=require('node:assert/strict');
const {boot,plain}=require('./helpers/counter-app.cjs');

const saved=(lang='en',count=7)=>({lang,counters:[{id:'a',name:'Apples',count,createdAt:10,updatedAt:20}],haptics:false,wake:false,preferencesVersion:2,undo:[]});

test('increment and decrement update the existing card without losing keyboard focus',()=>{
  const app=boot(saved()),card=app.cards()[0],increment=card.querySelector('[data-action="increment"]');
  increment.focus();
  app.clickCard('a','increment');app.clickCard('a','increment');
  assert.equal(app.state.counters[0].count,9);
  assert.equal(app.cards()[0],card,'the card should not be replaced for individual counts');
  assert.equal(app.document.activeElement,increment);
  assert.equal(card.querySelector('.counter-value').textContent,'9');
  assert.equal(app.el('totalCount').textContent,9);
  app.clickCard('a','decrement');
  assert.equal(app.state.counters[0].count,8);
  assert.equal(app.document.activeElement,increment);
  assert.equal(card.querySelector('.counter-value').textContent,'8');
  app.undo();
  assert.equal(app.state.counters[0].count,9);
  assert.equal(app.document.activeElement.dataset.action,'increment','Undo should restore the focused control');
});

test('Focus keyboard handler leaves Enter/Space on buttons to native activation',()=>{
  const app=boot(saved());
  app.openFocus('a');
  for(const id of ['focusTap','focusMinus','focusUndo','focusLock','focusExit']){
    for(const key of ['Enter',' ']){
      const event=app.document.dispatch('keydown',{key,target:app.el(id)});
      assert.equal(event.defaultPrevented,undefined,`${id} ${key} must keep the native button action`);
      assert.equal(app.state.counters[0].count,7);
    }
  }
  const key=app.document.dispatch('keydown',{key:'Enter',target:app.document.body});
  assert.equal(key.defaultPrevented,true,'Enter outside focused buttons can still count');
  assert.equal(app.state.counters[0].count,8);
  app.el('focusMinus').dispatch('click');assert.equal(app.state.counters[0].count,7);
  app.el('focusUndo').dispatch('click');assert.equal(app.state.counters[0].count,8);
  app.el('focusLock').dispatch('click');assert.equal(app.state.focusLocked,true);
  app.el('focusExit').dispatch('click');assert.equal(app.state.focusId,null);
});

test('dialog autofocus cannot steal input after the user moves to the numeric field',()=>{
  const app=boot(saved(),{deferFrames:true});
  app.openCounterDialog('a');
  assert.equal(app.document.activeElement,app.el('counterName'));
  app.el('initialCount').focus();
  app.flushFrames();
  assert.equal(app.document.activeElement,app.el('initialCount'));
  app.cancel();
});

test('confirmation autofocus cannot override a new focus owner after opening',async()=>{
  const app=boot(saved(),{deferFrames:true});
  const pending=app.resetCounter('a');
  assert.equal(app.document.activeElement,app.el('appConfirmCancel'));
  app.el('appConfirmOk').focus();
  app.flushFrames();
  assert.equal(app.document.activeElement,app.el('appConfirmOk'));
  app.el('appConfirmCancel').dispatch('click');
  await pending;
});

test('storage write failures remain visible across language switches',()=>{
  const app=boot(saved(),{storageFails:true});
  app.changeCount('a',1);
  assert.equal(app.state.counters[0].count,8);
  assert.equal(app.state.storageFailed,true);
  assert.match(app.el('saveStatus').textContent,/cannot be saved/i);
  assert.equal(app.el('saveStatus').classList.contains('storage-warning'),true);
  app.el('languageButton').dispatch('click');
  assert.match(app.el('saveStatus').textContent,/保存できません/);
  assert.equal(app.el('saveStatus').classList.contains('storage-warning'),true);
});
test('storage read failures show a warning on the initial page',()=>{
  const app=boot(null,{storageReadFails:true,language:'ja'});
  assert.equal(app.state.storageFailed,true);
  assert.match(app.el('saveStatus').textContent,/保存できません/);
  assert.equal(app.state.counters.length,1);
});

test('last counter replacement stays translated after language changes and Undo',async()=>{
  const app=boot(saved('en',3));
  const pending=app.deleteCounter('a');app.el('appConfirmOk').dispatch('click');await pending;
  assert.equal(app.state.counters.length,1);
  assert.equal(app.state.counters[0].name,'');
  assert.equal(app.effectiveName(app.state.counters[0]),'Counter 1');
  app.el('languageButton').dispatch('click');
  assert.equal(app.effectiveName(app.state.counters[0]),'カウンター 1');
  app.undo();
  assert.deepEqual(plain(app.state.counters),saved('en',3).counters);
});

test('all modal close controls and Focus exit have localized accessible names',()=>{
  for(const lang of ['en','ja']){
    const app=boot(saved(lang));
    const close=lang==='ja'?'閉じる':'Close';
    for(const id of ['counterDialog','actionDialog','settingsDialog','helpDialog']){
      const button=app.document.querySelectorAll('[data-close-dialog]').find(el=>el.dataset.closeDialog===id&&el.dataset.i18nAria);
      assert.ok(button,id+' close control');
      assert.equal(button['aria-label'],close);
    }
    assert.equal(app.el('appConfirmClose')['aria-label'],close);
    assert.equal(app.el('focusExit')['aria-label'],lang==='ja'?'集中モードを終了':'Exit Focus mode');
  }
});

const mockSentinel=()=>({released:false,callbacks:[],release(){this.released=true;for(const cb of this.callbacks)cb();return Promise.resolve()},addEventListener(name,callback){if(name==='release')this.callbacks.push(callback)}});

test('a pending Wake Lock is released if Focus closes before acquisition resolves',async()=>{
  let resolve;
  const wakeLock={request:()=>new Promise(r=>{resolve=r})};
  const data=saved();data.wake=true;
  const app=boot(data,{wakeLock});
  app.openFocus('a');assert.equal(typeof resolve,'function');
  app.closeFocus();
  const stale=mockSentinel();resolve(stale);
  await Promise.resolve();await Promise.resolve();await Promise.resolve();
  assert.equal(stale.released,true,'stale acquired lock must be released');
  assert.equal(app.state.wakeLock,null);
  assert.equal(app.el('focusWakeIndicator').classList.contains('active'),false);
});

test('an old Wake Lock request cannot override the next Focus session',async()=>{
  const requests=[];
  const wakeLock={request:()=>new Promise(r=>requests.push(r))};
  const data=saved();data.wake=true;
  const app=boot(data,{wakeLock});
  app.openFocus('a');app.closeFocus();app.openFocus('a');
  assert.equal(requests.length,2);
  const current=mockSentinel(),stale=mockSentinel();
  requests[1](current);await Promise.resolve();
  requests[0](stale);await Promise.resolve();await Promise.resolve();
  assert.equal(stale.released,true);
  assert.equal(current.released,false);
  assert.equal(app.state.wakeLock,current);
  app.closeFocus();assert.equal(current.released,true);
});

test('Focus only signals +1 for accepted taps, never when already at the upper limit',()=>{
  const app=boot(saved('en',999999));
  app.openFocus('a');
  const tap=()=>app.el('focusTap').dispatch('click');
  tap();
  assert.equal(app.el('focusPlus').classList.contains('show'),false);
  assert.equal(app.el('toast').textContent,'Count limit reached');
  assert.deepEqual(app.stored(),saved('en',999999));
  app.el('focusMinus').dispatch('click');
  tap();
  assert.equal(app.el('focusPlus').classList.contains('show'),true);
  tap();
  assert.equal(app.el('focusPlus').classList.contains('show'),false);
  assert.equal(app.state.undo.length,2);
  assert.equal(app.state.counters[0].count,999999);
});

test('holding the Focus lock shortcut cannot immediately unlock and resume counting',()=>{
  const app=boot(saved());
  app.openFocus('a');
  const key=repeat=>app.document.dispatch('keydown',{key:'l',repeat,target:app.document.activeElement});
  key(false);key(true);
  app.el('focusTap').dispatch('click');
  assert.equal(app.state.focusLocked,true);
  assert.deepEqual(app.stored(),saved());
  key(false);
  app.el('focusTap').dispatch('click');
  assert.equal(app.state.counters[0].count,8);
});

test('reset confirmation and announcements keep dollar signs and placeholders in user names literal',async()=>{
  const name='$& $$ {count} {position}';
  const data=saved();data.counters[0].name=name;
  const app=boot(data);
  app.clickCard('a','increment');app.flushTimers();
  assert.equal(app.el('appLive').textContent,name+': 8');
  const pending=app.resetCounter('a');
  assert.equal(app.el('appConfirmMessage').textContent,'Reset “'+name+'” from 8 to 0. You can Undo afterward.');
  app.el('appConfirmCancel').dispatch('click');await pending;
  assert.equal(app.state.counters[0].count,8);
});

test('replacement counter keeps its localized name when moved, reloaded and restored',async()=>{
  const app=boot(saved());
  const pending=app.deleteCounter('a');app.el('appConfirmOk').dispatch('click');await pending;
  const id=app.state.counters[0].id;
  app.openCounterDialog();app.el('counterName').value='Pears';app.submit();
  app.move(id,1);
  assert.match(app.summaryText(),/Pears: 0\nCounter 1: 0/);
  const restored=boot(app.stored());
  restored.el('languageButton').dispatch('click');
  restored.openFocus(id);
  assert.equal(restored.el('focusName').textContent,'カウンター 1');
  restored.closeFocus();restored.undo();restored.undo();restored.undo();
  assert.deepEqual(plain(restored.state.counters),saved().counters);
});

test('a queued close from the previous dialog does not turn a fresh edit into Add',()=>{
  const app=boot(saved());
  app.openCounterDialog();app.cancel();
  app.openCounterDialog('a');
  app.el('counterDialog').dispatch('close');
  app.el('counterName').value='Updated';app.el('initialCount').value='17';app.submit();
  assert.equal(app.state.counters.length,1);
  assert.equal(app.state.counters[0].count,17);
  assert.equal(app.state.counters[0].name,'Updated');
  app.undo();assert.deepEqual(plain(app.state.counters),saved().counters);
});

test('a valid pre-preferences save retains counters and Undo history, with haptics off',()=>{
  const legacy=saved('ja',42);
  delete legacy.preferencesVersion;legacy.haptics=true;
  legacy.undo=[saved('ja',41).counters,saved('ja',40).counters];
  const app=boot(legacy);
  assert.deepEqual(app.stored(),legacy);
  assert.equal(app.state.haptics,false);
  assert.equal(app.state.storageFailed,false);
  app.clickCard('a','increment');
  assert.equal(app.stored().counters[0].count,43);
  assert.deepEqual(app.stored().undo,[...legacy.undo,legacy.counters]);
  const restored=boot(app.stored());
  for (const expected of [legacy.counters,...legacy.undo.slice().reverse()]) {
    restored.undo();assert.deepEqual(restored.stored().counters,expected);
  }
});

test('malformed data cannot disable valid counters or overwrite the original record',()=>{
  const data=saved('zz',42);
  data.counters=[null,{...data.counters[0],count:'42'}, {...data.counters[0],count:5,name:'Pears'}];
  data.undo=[null,[null],{length:1}];
  const app=boot(data);
  assert.equal(app.state.lang,'en');
  assert.equal(app.cards().length,2);
  assert.equal(app.state.undo.length,0);
  assert.equal(app.el('undoButton').disabled,true);
  const [first,second]=app.cards().map(card=>card.dataset.id);
  assert.notEqual(first,second);
  app.clickCard(first,'increment');app.clickCard(second,'decrement');
  assert.deepEqual(plain(app.state.counters.map(c=>c.count)),[43,4]);
  app.undo();assert.deepEqual(plain(app.state.counters.map(c=>c.count)),[43,5]);
  app.el('languageButton').dispatch('click');
  assert.equal(app.el('saveStatus').classList.contains('storage-warning'),true);
  assert.match(app.el('saveStatus').textContent,/保存されません/);
  assert.deepEqual(app.stored(),data);
});

test('skip unusable undo snapshots as a whole; preserve original data when current counts are malformed',()=>{
  const data=saved('en',42);
  data.counters.push({...data.counters[0],id:'b',count:'not a number'});
  data.undo=[saved('en',41).counters,[...saved('en',40).counters,null]];
  const app=boot(data);
  assert.equal(app.summaryText(),'Tap Counter summary\n\nApples: 42\n\nTotal: 42');
  assert.equal(app.state.undo.length,1);
  app.undo();
  assert.deepEqual(plain(app.state.counters),saved('en',41).counters);
  assert.deepEqual(app.stored(),data);
  assert.match(app.el('saveStatus').textContent,/will not be saved/);
});

test('a failed initial read or a newer preferences version never loses the original data',()=>{
  for(const [data,options] of [[saved(),{storageReadFails:true}],[{...saved(),preferencesVersion:3},{}]]){
    const app=boot(data,options);
    app.clickCard(app.cards()[0].dataset.id,'increment');
    assert.equal(app.el('saveStatus').classList.contains('storage-warning'),true);
    assert.deepEqual(app.stored(),data);
  }
});

test('holding Enter on the lock control prevents repeats without swallowing the initial activation',()=>{
  const app=boot(saved());
  app.openFocus('a');
  const lock=app.el('focusLock');lock.focus();
  const enter=repeat=>app.document.dispatch('keydown',{key:'Enter',repeat,target:lock});
  assert.equal(enter(false).defaultPrevented,undefined);
  lock.dispatch('click');
  assert.equal(enter(true).defaultPrevented,true);
  assert.equal(app.state.focusLocked,true);
  assert.equal(enter(false).defaultPrevented,undefined);
});

test('whitespace-only names trigger native feedback inside the dialog',()=>{
  const {html}=require('./helpers/counter-app.cjs');
  const pattern=html.match(/<input id="counterName"[^>]*pattern="([^"]+)"/)?.[1];
  assert.ok(pattern);
  const valid=new RegExp('^(?:'+pattern+')$','u');
  assert.equal(valid.test('　 \t'),false);
  assert.equal(valid.test('　愛知　'),true);
});

for(const initial of [null,saved()])test('a stale tab cannot erase counts, edits, or history via preferences or Focus, even without storage events ('+(initial?'existing':'new')+')',()=>{
  const app=boot(initial);
  const newer=saved('en',42);
  newer.counters.push({...newer.counters[0],id:'b',name:'Vehicles',count:17});
  newer.undo=[saved('en',41).counters];
  app.replaceStored(newer);
  app.el('languageButton').dispatch('click');
  assert.deepEqual(app.stored(),newer);
  assert.match(app.el('saveStatus').textContent,/再読み込み/);
  app.openFocus(app.cards()[0].dataset.id);
  app.el('focusTap').dispatch('click');
  assert.match(app.el('focusMeta').textContent,/未保存/);
  app.el('focusUndo').dispatch('click');
  app.closeFocus();
  assert.deepEqual(app.stored(),newer);
  const restored=boot(app.stored());
  assert.equal(restored.state.storageFailed,false);
  assert.deepEqual(plain(restored.state.counters),newer.counters);
  restored.undo();assert.deepEqual(restored.stored().counters,newer.undo[0]);
});

test('external clearing does not let the old tab resurrect saved counts',()=>{
  const app=boot(saved());
  app.replaceStored(null);
  app.clickCard('a','increment');
  assert.equal(app.stored(),null);
  assert.match(app.el('saveStatus').textContent,/reload/i);
});
