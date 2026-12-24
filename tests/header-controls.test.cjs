const { test } = require('node:test');
const assert = require('node:assert/strict');
const { boot } = require('./helpers/counter-app.cjs');

const expected = {
  ja: { language: 'EN', switchLabel: '英語に切り替え', help: '使い方と注意事項', close: '閉じる', privacy: '完全ローカル処理' },
  en: { language: 'JA', switchLabel: 'Switch to Japanese', help: 'How to use & notes', close: 'Close', privacy: 'Fully local processing' },
};
const closeButton = app => app.document.querySelectorAll('[data-close-dialog]').find(el => el.dataset.closeDialog === 'helpDialog');

function assertLanguage(app, lang) {
  const copy = expected[lang];
  assert.equal(app.document.documentElement.lang, lang);
  assert.equal(app.el('languageButton').textContent, copy.language);
  for (const attr of ['aria-label', 'title']) {
    assert.equal(app.el('languageButton')[attr], copy.switchLabel);
    assert.equal(app.el('helpButton')[attr], copy.help);
  }
  assert.equal(closeButton(app)['aria-label'], copy.close);
  assert.equal(app.translated('localOnly'), copy.privacy);
}

for (const language of ['ja-JP', 'en-US']) {
  test(`header language and Help labels follow ${language}, repeated toggles, and saved preference`, () => {
    const app = boot(undefined, { language });
    let lang = language.startsWith('ja') ? 'ja' : 'en';
    for (let i = 0; i < 5; i++) {
      assertLanguage(app, lang);
      app.el('helpButton').dispatch('click');
      assert.equal(app.el('helpDialog').open, true);
      closeButton(app).dispatch('click');
      assert.equal(app.el('helpDialog').open, false);
      app.el('languageButton').dispatch('click');
      lang = lang === 'ja' ? 'en' : 'ja';
    }
    assertLanguage(boot(app.stored(), { language }), lang);
  });
}

test('Japanese header subtitle uses the requested punctuation', () => {
  const app = boot(undefined, { language: 'ja' });
  assert.equal(app.translated('brandMeta'), '画面をタップしてすぐ数える');
  assert.doesNotMatch(app.translated('brandMeta'), /、/);
});

test('Help close label follows the current language', () => {
  const app = boot(undefined, { language: 'ja' });
  assert.equal(closeButton(app)['aria-label'], '閉じる');
  app.el('languageButton').dispatch('click');
  assert.equal(closeButton(app)['aria-label'], 'Close');
});

test('Help title is localized on initial load in each language', () => {
  for (const language of ['ja', 'en']) {
    const app = boot(undefined, { language });
    assert.equal(app.el('helpButton').title, expected[language].help);
  }
});

test('About and the desktop footer use the build metadata through language changes', () => {
  const app = boot(undefined, { language: 'ja' });
  for (const label of ['アプリ情報', 'About this app']) {
    app.el('helpButton').dispatch('click');
    assert.equal(app.translated('buildInfo'), label);
    assert.equal(app.el('buildVersion').textContent, '7.8.9');
    assert.equal(app.el('builtAt').textContent, '2026-05-18 07:08 UTC');
    assert.equal(app.el('footerVersion').textContent, 'v7.8.9');
    closeButton(app).dispatch('click');
    app.el('languageButton').dispatch('click');
  }
});

test('the English summary tracks a single counter, an addition, and Undo', () => {
  const app = boot(undefined, { language: 'en' });
  assert.equal(app.translated('countersLabel'), 'Counter');
  app.el('addButton').dispatch('click');
  app.el('counterName').value = 'Second';
  app.submit();
  assert.equal(app.translated('countersLabel'), 'Counters');
  app.undo();
  assert.equal(app.translated('countersLabel'), 'Counter');
  app.el('languageButton').dispatch('click');
  assert.equal(app.translated('countersLabel'), 'カウンター');
});
