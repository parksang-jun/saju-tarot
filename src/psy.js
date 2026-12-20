/* ===== 성격 검사와 사주를 겹쳐 읽기: ① 사주가 본 나 ② 내가 답한 나 ③ 함께 읽은 풀이 =====
   검사는 성격 5요인(외향성, 성실성, 개방성, 친화성, 정서 안정)을 두 문항씩 묻는 열 문항. 문항은 이 앱에서 새로 썼고 임상 검사가 아니다.
   육신 비율로 다섯 요인을 어림하는 식도 이 앱의 작업 기준이며 검증된 대응이 아니다. 답은 기기에만 저장한다(mw-psy). */
const PSY_Q = T([
  ['처음 보는 사람에게도 먼저 말을 거는 편이다', 0, 1], ['여럿이 어울릴 때보다 혼자 있을 때 힘이 난다', 0, -1],
  ['할 일은 미리 계획하고 끝까지 해낸다', 1, 1], ['정리와 마감을 자주 미룬다', 1, -1],
  ['새로운 생각과 낯선 경험이 반갑다', 2, 1], ['익숙한 방식이 편하고 바꾸는 것이 싫다', 2, -1],
  ['상대의 사정을 먼저 헤아리고 양보하는 편이다', 3, 1], ['옳다고 생각하면 부딪히더라도 말한다', 3, -1],
  ['큰일이 생겨도 금방 마음을 가라앉힌다', 4, 1], ['작은 일에도 걱정이 오래 간다', 4, -1]
], [
  ['I start conversations even with people I have just met', 0, 1], ['I gain energy alone more than in a group', 0, -1],
  ['I plan ahead and finish what I start', 1, 1], ['I often put off tidying and deadlines', 1, -1],
  ['New ideas and unfamiliar experiences are welcome', 2, 1], ['I prefer familiar ways and dislike changing them', 2, -1],
  ['I consider the other person first and tend to yield', 3, 1], ['If I think I am right, I say so even if it causes a clash', 3, -1],
  ['Even when something big happens, I calm down quickly', 4, 1], ['Small things keep me worried for a long time', 4, -1]
]);
const PSY_NAME = T(['사람과 어울리는 힘', '계획하고 지키는 힘', '새것을 받아들이는 힘', '남을 헤아리는 힘', '마음이 흔들리지 않는 힘'], ['Sociability', 'Planning and follow-through', 'Openness to the new', 'Consideration for others', 'Steadiness of mind']);
const PSY_SHORT = T(['외향', '성실', '개방', '친화', '안정'], ['Social', 'Order', 'Open', 'Kind', 'Calm']);
/* 사주가 본 나: [높음, 가운데, 낮음] */
const PSY_SAJU = T([
  ['표현하고 나서는 기운이 넉넉합니다. 사람 속에서 힘을 얻고 먼저 움직이는 사주입니다.', '나설 때와 물러설 때를 가리는 사주입니다. 필요하면 어울리고 필요하면 혼자 있습니다.', '안으로 모으는 기운이 큽니다. 깊이 생각하고 조용히 준비하는 사주입니다.'],
  ['규칙과 책임의 기운이 뚜렷합니다. 정해진 것을 지키고 끝을 보는 사주입니다.', '틀과 자유가 섞인 사주입니다. 중요한 일은 지키고 나머지는 흘려보냅니다.', '틀보다 흐름을 따르는 사주입니다. 그때그때 떠오르는 대로 움직일 때 힘이 납니다.'],
  ['새것을 궁리하고 배우는 기운이 넉넉합니다. 한곳에 머물기보다 넓혀 가는 사주입니다.', '새것과 익숙한 것을 고루 쓰는 사주입니다.', '검증된 것을 지키는 사주입니다. 한 가지를 깊게 파는 쪽이 맞습니다.'],
  ['받아들이고 품는 기운이 큽니다. 다투기보다 맞춰 주는 사주입니다.', '맞출 때와 맞설 때를 가리는 사주입니다.', '내 뜻이 분명한 사주입니다. 지지 않으려는 마음과 독립심이 강합니다.'],
  ['기운이 한쪽으로 치우치지 않아 쉽게 흔들리지 않는 사주입니다.', '보통 때는 차분하고, 운이 바뀌는 때에 마음이 출렁이는 사주입니다.', '기운의 기울기가 커서 마음이 예민하게 움직이는 사주입니다. 감수성이 깊다는 뜻이기도 합니다.']
], [
  ['The energy to express and step forward is ample. A chart that gains strength among people and moves first.', 'A chart that knows when to step forward and when to step back, mixing with people or staying alone as needed.', 'The inward-gathering energy is large. A chart that thinks deeply and prepares quietly.'],
  ['The energy of rules and duty is clear. A chart that keeps to what is set and sees things through.', 'A chart mixing structure and freedom: it keeps what matters and lets the rest go.', 'A chart that follows flow over structure. You are strongest moving as things come to you.'],
  ['The energy to explore and learn is ample. A chart that widens its ground more than it stays put.', 'A chart that uses the new and the familiar evenly.', 'A chart that keeps to what is proven. Going deep on one thing suits it.'],
  ['The energy to accept and hold others is large. A chart that adjusts more than it fights.', 'A chart that knows when to adjust and when to stand firm.', 'A chart with a clear will of its own, strong in independence and dislike of losing.'],
  ['The energies do not lean far to one side, so this chart is not easily shaken.', 'Usually calm, with a mind that swells when luck changes.', 'The tilt of energies is large, so the mind moves sensitively. It also means deep feeling.']
]);
/* 내가 답한 나: [높음, 가운데, 낮음] */
const PSY_SELF = T([
  ['사람을 만나며 힘을 얻는다고 답했습니다.', '어울림과 혼자 있는 시간이 둘 다 필요하다고 답했습니다.', '혼자 있는 시간에서 힘을 얻는다고 답했습니다.'],
  ['계획을 세우고 지키는 편이라고 답했습니다.', '계획은 세우되 형편에 따라 바꾼다고 답했습니다.', '계획보다 그때의 흐름을 따른다고 답했습니다.'],
  ['새로운 것을 반긴다고 답했습니다.', '새것과 익숙한 것을 가리지 않는다고 답했습니다.', '익숙한 방식을 좋아한다고 답했습니다.'],
  ['남을 먼저 헤아리고 양보한다고 답했습니다.', '헤아리되 할 말은 한다고 답했습니다.', '부딪히더라도 내 뜻을 말한다고 답했습니다.'],
  ['마음이 쉽게 가라앉는다고 답했습니다.', '보통은 괜찮지만 큰일에는 흔들린다고 답했습니다.', '걱정이 오래 간다고 답했습니다.']
], [
  ['You said you gain strength from meeting people.', 'You said you need both company and time alone.', 'You said you gain strength from time alone.'],
  ['You said you make plans and keep them.', 'You said you plan but change with circumstances.', 'You said you follow the flow of the moment more than plans.'],
  ['You said you welcome the new.', 'You said you take the new and the familiar alike.', 'You said you prefer familiar ways.'],
  ['You said you consider others first and yield.', 'You said you are considerate but say what you must.', 'You said you speak your mind even at the cost of a clash.'],
  ['You said your mind settles easily.', 'You said you are usually fine but shaken by big events.', 'You said worry stays with you for long.']
]);
/* 함께 읽기: [둘 다 높음, 둘 다 낮음, 사주는 높은데 나는 낮음, 사주는 낮은데 나는 높음] */
const PSY_BOTH = T([
  ['타고난 대로 살고 있습니다. 사람을 만나는 일, 앞에 서는 일에서 운이 열립니다. 다만 혼자 정리하는 시간을 일부러 넣어야 지치지 않습니다.', '타고난 대로 살고 있습니다. 조용히 깊게 파는 일에서 운이 열립니다. 중요한 때 한 번만 나서도 충분합니다.', '나서는 기운을 타고났는데 지금은 안으로 접고 있습니다. 상처나 환경 때문에 눌러 둔 것일 수 있습니다. 작은 모임 하나부터 다시 시작하면 타고난 힘이 돌아옵니다.', '조용한 바탕 위에 스스로 사교성을 길렀습니다. 애써 얻은 힘이라 쓰고 나면 지칩니다. 사람을 만난 날에는 혼자 쉬는 시간을 꼭 두세요.'],
  ['타고난 대로 살고 있습니다. 믿고 맡길 수 있는 사람이라는 평이 재산입니다. 스스로에게 너무 엄격해지지만 않으면 됩니다.', '타고난 대로 살고 있습니다. 틀에 묶이지 않는 일에서 빛납니다. 마감과 돈 문제만큼은 남의 도움이나 도구를 빌리세요.', '지키는 기운을 타고났는데 지금은 풀어져 있습니다. 지쳤거나 목표를 잃은 때입니다. 작은 규칙 하나를 세우면 본래 힘이 살아납니다.', '자유로운 바탕 위에 스스로 규율을 세웠습니다. 책임감으로 버티는 중이니, 일부러 쉬는 날을 정해 두어야 오래 갑니다.'],
  ['타고난 대로 살고 있습니다. 배우고 넓히는 일에서 운이 열립니다. 벌인 것을 하나씩 끝내는 습관만 더하세요.', '타고난 대로 살고 있습니다. 한 우물을 파는 일에서 운이 열립니다. 일 년에 한 번은 낯선 것을 해 보세요.', '넓히는 기운을 타고났는데 지금은 익숙한 곳에 머물러 있습니다. 답답함이 있다면 이것 때문입니다. 새 공부나 여행 하나가 숨통을 틔웁니다.', '지키는 바탕 위에 스스로 호기심을 길렀습니다. 새것을 좇되 돌아올 자리를 지키면 둘 다 얻습니다.'],
  ['타고난 대로 살고 있습니다. 사람이 따르고 도움을 받습니다. 거절하지 못해 손해 보는 일만 조심하세요.', '타고난 대로 살고 있습니다. 혼자 결정하고 책임지는 자리에서 빛납니다. 말의 끝만 부드럽게 다듬으면 적이 줄어듭니다.', '품는 기운을 타고났는데 지금은 날을 세우고 있습니다. 많이 참아 온 뒤의 반동일 수 있습니다. 믿는 사람 한 명에게는 본래 모습을 보여도 됩니다.', '뜻이 강한 바탕 위에 스스로 배려를 익혔습니다. 속으로 삭이는 것이 쌓이지 않게, 불편한 것은 그때그때 말하세요.'],
  ['타고난 대로 살고 있습니다. 위기에 강합니다. 남의 불안을 가볍게 여기지만 않으면 됩니다.', '타고난 대로 살고 있습니다. 예민함은 감각과 공감의 재능입니다. 잠과 몸을 먼저 돌보는 것이 운을 지키는 길입니다.', '흔들리지 않는 바탕인데 지금은 걱정이 많습니다. 타고난 것이 아니라 지금 놓인 상황 때문입니다. 상황이 바뀌면 본래의 차분함이 돌아옵니다.', '예민한 바탕 위에 스스로 마음을 다스리는 법을 익혔습니다. 큰 힘입니다. 괜찮은 척이 길어지지 않게 가끔은 털어놓으세요.']
], [
  ['You live as you were born. Luck opens in meeting people and standing in front. Just put in time alone on purpose so you do not wear out.', 'You live as you were born. Luck opens in quiet, deep work. Stepping forward once at the key moment is enough.', 'You were born to step forward but are folded inward now, perhaps held down by hurt or circumstance. Start again with one small gathering and the inborn strength returns.', 'On a quiet foundation you built sociability yourself. It is earned strength, so it tires you. After a day with people, keep time to rest alone.'],
  ['You live as you were born. Being someone others can rely on is your capital. Just do not grow too strict with yourself.', 'You live as you were born. You shine in work not bound by a frame. For deadlines and money, borrow help or tools.', 'You were born to keep order but are loosened now: tired, or without a goal. Set one small rule and the original strength revives.', 'On a free foundation you built discipline yourself. You are holding on by responsibility, so fix days of rest to last long.'],
  ['You live as you were born. Luck opens in learning and widening. Add only the habit of finishing things one by one.', 'You live as you were born. Luck opens in digging one well. Once a year, try something unfamiliar.', 'You were born to widen but are staying in the familiar now. If you feel stifled, this is why. One new study or trip lets you breathe.', 'On a keeping foundation you grew curiosity yourself. Chase the new while keeping a place to return to, and you gain both.'],
  ['You live as you were born. People follow and help you. Only watch for losses from being unable to refuse.', 'You live as you were born. You shine where you decide and answer alone. Soften the ends of your words and enemies decrease.', 'You were born to hold others but are bristling now, perhaps a rebound after long patience. With one trusted person you can show your original self.', 'On a strong-willed foundation you learned consideration yourself. Say what bothers you as it comes, so it does not pile up inside.'],
  ['You live as you were born. You are strong in a crisis. Just do not make light of other people\'s anxiety.', 'You live as you were born. Sensitivity is a gift of perception and empathy. Looking after sleep and body first is how you keep your luck.', 'Your foundation is steady, yet you worry a lot now. It comes from your present situation, not your nature. When the situation changes, the original calm returns.', 'On a sensitive foundation you learned to manage your mind yourself. That is real strength. Confide sometimes, so that acting fine does not go on too long.']
]);
const psyAll = () => store.get('mw-psy') || {};
const psyMine = () => psyAll()[profileKey(S.user)] || [];
function psySelf(ans) {   // 다섯 요인 점수 1~5
  const s = [[], [], [], [], []]; PSY_Q.forEach((q, i) => s[q[1]].push(q[2] > 0 ? ans[i] : 6 - ans[i]));
  return s.map(x => (x[0] + x[1]) / 2);
}
function psySaju() {     // 육신 비율로 어림한 다섯 요인. 1(높음) 0(가운데) -1(낮음)
  const sj = S.saju, h = sj.amt.map(a => a / sj.tot), lv = (v, b) => v - b > 0.08 ? 1 : v - b < -0.08 ? -1 : 0;
  const stab = 1 - Math.abs(sj.ratio - 0.5) * 2 - Math.max(0, h[3] - 0.3);
  return [lv(h[1] * 1.2 + h[0] * 0.6 + h[2] * 0.4 - h[4] * 0.8, 0.28), lv(h[3] * 1.2 + h[2] * 0.5 - h[1] * 0.5, 0.24), lv(h[1] * 0.9 + h[4] * 0.7 - h[3] * 0.5, 0.22), lv(h[4] * 0.8 + h[2] * 0.3 - h[0] * 0.9, 0.04), stab > 0.7 ? 1 : stab < 0.4 ? -1 : 0];
}
function psyHTML() {
  if (S.user.example) return '';
  const ans = psyMine(), done = ans.length === 10 && ans.every(v => v >= 1), SC = T(['전혀 아니다', '아니다', '보통', '그렇다', '매우 그렇다'], ['Not at all', 'No', 'Neutral', 'Yes', 'Very much']);
  const head = '<h3>' + T('성격 검사와 함께 읽는 사주', 'Your saju read together with a personality check') + '</h3>';
  if (!done || S.psyEdit) {
    const n = ans.filter(v => v >= 1).length;
    return '<div class="block" id="s-psy">' + head + '<p class="note">' + T('열 문항에 답하면 세 가지 풀이가 나옵니다: 사주가 본 나, 내가 답한 나, 둘을 함께 읽은 풀이. 답은 이 기기에만 저장됩니다. 1분쯤 걸립니다.', 'Answer ten items for three readings: you as your saju sees you, you as you answered, and the two read together. Answers stay on this device. It takes about a minute.') + '</p>' +
      '<div class="psyq">' + PSY_Q.map((q, i) => '<div><p>' + (i + 1) + '. ' + q[0] + '</p><div class="chips">' + SC.map((s, v) => '<button type="button" class="chip' + (ans[i] === v + 1 ? ' on' : '') + '" data-psy="' + i + ':' + (v + 1) + '">' + s + '</button>').join('') + '</div></div>').join('') + '</div>' +
      '<p class="note" role="status">' + T(n + ' / 10 문항에 답했습니다.', n + ' of 10 answered.') + '</p>' + (done ? '<button type="button" class="primary" data-psy="done">' + T('결과 보기', 'See the result') + '</button>' : '') + '</div>';
  }
  const me = psySelf(ans), ml = me.map(v => v >= 3.75 ? 1 : v <= 2.5 ? -1 : 0), sl = psySaju(), ix = l => l > 0 ? 0 : l < 0 ? 2 : 1, LV = T(['높음', '가운데', '낮음'], ['high', 'middle', 'low']);
  const bars = '<div class="bars">' + me.map((v, i) => '<div class="bar c' + [1, 2, 0, 4, 3][i] + '"><span>' + PSY_SHORT[i] + '</span><div class="trk"><i style="width:' + Math.round((v - 1) / 4 * 100) + '%"></i></div><b>' + v.toFixed(1) + '</b></div>').join('') + '</div>';
  const self = '<div class="read">' + me.map((v, i) => '<div class="it"><b>' + PSY_NAME[i] + ' · ' + LV[ix(ml[i])] + '</b><p>' + PSY_SELF[i][ix(ml[i])] + '</p></div>').join('') + '</div>';
  const saju = '<div class="read">' + sl.map((l, i) => '<div class="it"><b>' + PSY_NAME[i] + ' · ' + LV[ix(l)] + '</b><p>' + PSY_SAJU[i][ix(l)] + '</p></div>').join('') + '</div>';
  let same = 0; const both = sl.map((l, i) => {
    const d = l - ml[i]; if (d === 0) same++;
    const tx = l === 1 && ml[i] === 1 ? PSY_BOTH[i][0] : l === -1 && ml[i] === -1 ? PSY_BOTH[i][1] : d >= 1 && l >= 0 && ml[i] <= 0 && !(l === 0 && ml[i] === 0) ? PSY_BOTH[i][2] : d <= -1 ? PSY_BOTH[i][3] : T('사주와 내 답이 모두 가운데입니다. 이 면에서는 치우침이 없어 상황에 맞춰 쓰면 됩니다.', 'Both your saju and your answer sit in the middle. With no lean here, use it as each situation calls.');
    return '<div class="it"><b>' + PSY_NAME[i] + ' · ' + T('사주 ' + LV[ix(l)] + ', 나 ' + LV[ix(ml[i])], 'saju ' + LV[ix(l)] + ', you ' + LV[ix(ml[i])]) + '</b><p>' + tx + '</p></div>'; }).join('');
  const sum = same >= 4 ? T('다섯 가지 가운데 ' + same + '가지가 사주와 같습니다. 타고난 대로 살고 있어, 사주 풀이를 거의 그대로 받아들여도 됩니다.', same + ' of the five match your saju. You live as you were born, so you can take the saju reading nearly as it stands.')
    : same >= 2 ? T('다섯 가지 가운데 ' + same + '가지가 사주와 같습니다. 타고난 것과 살면서 만든 것이 섞여 있습니다. 다른 부분이 지금의 나를 설명하는 열쇠입니다.', same + ' of the five match your saju. What you were born with and what you built are mixed. The parts that differ are the key to who you are now.')
    : T('다섯 가지 가운데 ' + same + '가지만 사주와 같습니다. 환경이나 노력으로 타고난 바탕과 다르게 살고 있습니다. 사주 풀이는 「원래의 나」로, 검사 결과는 「지금의 나」로 나눠 읽으세요.', 'Only ' + same + ' of the five match your saju. Through circumstance or effort you live differently from your inborn base. Read the saju as your original self and the check as your present self.');
  const selfBlock = '<h3 style="margin-top:20px">' + T('② 내가 답한 나', '2. You as you answered') + '</h3>' + bars + self;
  const paid = S.premium ? '<h3>' + T('① 사주가 본 나', '1. You as your saju sees you') + '</h3>' + saju + selfBlock + '<h3 style="margin-top:20px">' + T('③ 사주와 검사를 함께 읽기', '3. Saju and the check read together') + '</h3><div class="panel block sum"><p>' + sum + '</p></div><div class="read">' + both + '</div>'
    : selfBlock + '<div class="lock locked" style="margin-top:16px"><div class="inner"><h3>' + T('① 사주가 본 나', '1. You as your saju sees you') + '</h3>' + saju + '</div><div class="gate">' + TIER.paid + '<span>' + T('사주가 본 나, 사주와 검사를 함께 읽은 풀이', 'You as your saju sees you, and the two read together') + '</span><button class="goldbtn" type="button" data-pay="saju">' + T('이 사주 열기', 'Open this saju') + '</button></div></div>';
  return '<div class="block" id="s-psy">' + head + paid +
    '<p class="note" style="margin-top:12px">' + T('성격 검사는 재미와 참고를 위한 것이며 심리 진단이 아닙니다.', 'The personality check is for interest and reference and is not a psychological diagnosis.') + '</p><button type="button" class="chip" data-psy="edit">' + T('다시 답하기', 'Answer again') + '</button></div>';
}
function psySlot() {
  const v = $('v-saju'); if (!v) return; const old = $('s-psy'); if (old) old.remove();
  const h = psyHTML(); if (!h) return; const doc = $('s-doc');
  if (doc) doc.insertAdjacentHTML('beforebegin', h); else v.insertAdjacentHTML('beforeend', h);
}
const _renderSajuPsy = renderSaju;
renderSaju = function () { _renderSajuPsy(); psySlot(); };
document.addEventListener('click', e => {
  const t = e.target.closest('[data-psy]'); if (!t) return;
  const a = t.dataset.psy.split(':'), all = psyAll(), k = profileKey(S.user), mine = (all[k] || []).slice();
  if (a[0] === 'edit') S.psyEdit = true;
  else if (a[0] === 'done') S.psyEdit = false;
  else { mine[+a[0]] = +a[1]; for (let i = 0; i < 10; i++) if (!mine[i]) mine[i] = 0; all[k] = mine; store.set('mw-psy', all); if (!S.psyEdit && mine.every(v => v >= 1)) S.psyEdit = false; }
  const y = window.scrollY; psySlot(); if (a[0] === 'done' || a[0] === 'edit') { const b = $('s-psy'); if (b) b.scrollIntoView({ block: 'start' }); } else window.scrollTo(0, y);
});
