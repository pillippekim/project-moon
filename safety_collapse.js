// 2026-11-26 설비 점검 완료 시 점검 섹션 접기 (전 공정 작업일지 공통)
//  · #safetyStatus 글자가 '점검 완료'로 바뀌는 순간 #safetySection 의 첫 번째 자식(머리글)만 남기고 나머지를 숨김 → 화면이 짧아져 작업 입력이 바로 보임
//  · 머리글을 누르면 다시 펼쳐서 판정을 고칠 수 있고, 다시 누르면 접힘. 점검이 '진행 중'으로 돌아가면(설비/날짜 변경) 자동으로 펼쳐짐
//  · 페이지 코드는 건드리지 않음: <script src="safety_collapse.js"> 한 줄만 추가하면 동작
//  · 2026-12-18 '눌러서 펼치기/접기' 문구 i18n(한·인니·영): localStorage.hkht_lang 을 직접 읽어 i18n.js 로드 순서와 무관. setLanguage() 뒤에도 바로 갱신
(function () {
  var CSS = '#safetySection.sc-collapsed > *:not(:first-child){display:none !important}'
    + '#safetySection.sc-done > :first-child{background:#059669 !important;background-image:none !important;cursor:pointer}'
    + '#safetySection .sc-hint{font-size:12px;font-weight:600;opacity:.92;margin-left:10px;white-space:nowrap}';
  function init() {
    var sec = document.getElementById('safetySection'), st = document.getElementById('safetyStatus');
    if (!sec || !st) return;
    var head = sec.firstElementChild; if (!head) return;
    var style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
    var hint = document.createElement('span'); hint.className = 'sc-hint'; head.appendChild(hint);
    var manual = null;   // null=자동, true=사용자가 접음, false=사용자가 펼침
    var HINT = { expand: { ko: '▸ 눌러서 펼치기', id: '▸ Ketuk untuk buka', en: '▸ Tap to expand' },
                 collapse: { ko: '▾ 접기', id: '▾ Tutup', en: '▾ Collapse' } };
    function lang() { try { return localStorage.getItem('hkht_lang') || 'ko'; } catch (e) { return 'ko'; } }
    function hintText(k) { var m = HINT[k], l = lang(); return m[l] || m.ko; }
    function isDone() { return /점검 완료|Completed|Selesai|Đã kiểm tra/.test(st.textContent || ''); }   // 2026-12-23 크로스: 베트남어(vi) 추가
    function apply() {
      var d = isDone(), c = d && (manual === null ? true : manual);
      sec.classList.toggle('sc-done', d); sec.classList.toggle('sc-collapsed', c);
      hint.textContent = d ? (c ? hintText('expand') : hintText('collapse')) : '';
    }
    head.addEventListener('click', function (e) {
      if (!isDone()) return;
      if (e.target.closest && e.target.closest('button,input,select,textarea,a,label')) return;
      manual = !sec.classList.contains('sc-collapsed'); apply();
    });
    new MutationObserver(function () { manual = null; apply(); }).observe(st, { childList: true, characterData: true, subtree: true });
    window.safetyCollapse = { expand: function () { manual = false; apply(); }, collapse: function () { manual = true; apply(); }, refresh: function () { manual = null; apply(); } };
    // 언어 바꾸면(i18n.js setLanguage) 접힘 상태는 그대로 두고 문구만 다시 그림
    if (typeof window.setLanguage === 'function' && !window.setLanguage.__scWrapped) {
      var origSetLanguage = window.setLanguage;
      window.setLanguage = function () { var r = origSetLanguage.apply(this, arguments); apply(); return r; };
      window.setLanguage.__scWrapped = true;
    }
    apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
