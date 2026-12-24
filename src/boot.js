/* ===== 시작 ===== */
shuffle(); fillForm(); renderAll(); route(); celebrate();
/* 언어 바꾸기 단추 */
(() => { const b = document.createElement('button'); b.className = 'ghost'; b.type = 'button'; b.id = 'langBtn'; b.textContent = EN ? '한국어' : 'English'; b.lang = EN ? 'ko' : 'en'; b.onclick = () => setLang(EN ? 'ko' : 'en'); $('codeBtn').insertAdjacentElement('afterend', b); b.hidden = !EN_READY; })();
Pay.init();
Ads.init();
if (NATIVE && window.CapSystemBars) window.CapSystemBars.setStyle({ style: 'DARK' }).catch(() => {});   // 어두운 배경에 밝은 상태바 글자
/* 광고 없는 판(아이폰): 안내문에서 광고 이야기를 빼고, "광고 보고 보기" 줄을 무료로 바꾼다 */
if (ADS_OFF) {
  const g = document.querySelector('ol.guide');
  if (g) g.innerHTML = [['를 누르면 광고를 본 뒤 오늘의 운세가', '를 누르면 오늘의 운세가'], ['오늘의 운세 타로는 광고를 한 번 보면 총운', '오늘의 운세 타로는 총운'], ['운세를 광고 한 번으로 봅니다', '운세를 봅니다'],
    ['; it opens after one ad.', ' to open it.'], ['tarot: after one ad, flip', 'tarot: flip'], [', opened with one ad.', '.']].reduce((h, r) => h.split(r[0]).join(r[1]), g.innerHTML);
  const tb = document.querySelector('table.tiers');
  if (tb) tb.innerHTML = [['. 각각 광고 한 번에 그날 하루 열립니다', ''], ['. 오늘의 운세와 타로, 별자리도 광고 없이 봅니다', ''], ['. One ad opens each for the day', ''], ['. Daily fortune, tarot and astrology open without ads', '']].reduce((h, r) => h.split(r[0]).join(r[1]), tb.innerHTML);
  document.querySelectorAll('table.tiers .tier.ad').forEach(e => { e.className = 'tier free'; e.textContent = T('무료', 'Free'); });
}
