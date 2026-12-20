/* ===== 심층 타로: 켈틱 크로스 열 장 (유료, 한 번 뽑은 판마다 결제) =====
   오늘의 운세 타로(세 장, 광고)는 ui2.js. 여기서는 질문을 정하고 열 장을 직접 뽑아 자리별 풀이와 판 전체 분석을 본다.
   자료: tarot-data.js(한국어), en-tarot.js(영어). 뽑은 판은 기기에만 저장한다(mw-tdeep). */
const TD_POS = T(
  ['지금 상황', '가로막는 것', '뿌리', '지나가는 일', '머리 위', '다가오는 일', '나의 태도', '주변 환경', '바람과 두려움', '결과'],
  ['The present', 'What crosses you', 'The root', 'What is passing', 'What crowns you', 'What is coming', 'Yourself', 'Your surroundings', 'Hopes and fears', 'The outcome']);
const TD_POS_D = T([
  '질문의 한가운데입니다. 지금 내가 서 있는 자리를 보여 줍니다.',
  '지금 상황 위에 가로놓인 카드입니다. 걸림돌이거나 넘어야 할 과제입니다. 이 자리는 방향을 따지지 않고 읽습니다.',
  '일의 밑바닥에 깔린 원인입니다. 스스로 잘 의식하지 못하는 바탕입니다.',
  '최근까지 영향을 주었고 이제 물러나는 일입니다.',
  '머리로 바라보는 목표, 지금 기대할 수 있는 가장 좋은 모습입니다.',
  '몇 주에서 몇 달 안에 다가오는 일입니다.',
  '이 문제를 대하는 나의 모습과 태도입니다.',
  '주변 사람과 환경이 이 일에 주는 영향입니다.',
  '속으로 바라는 것이자 두려워하는 것입니다. 둘은 자주 같은 카드로 나옵니다.',
  '지금 흐름대로 갔을 때 닿는 곳입니다. 정해진 결말이 아니라 방향입니다.'
], [
  'The heart of the question: where you stand right now.',
  'The card laid across the present: an obstacle or the task to get past. This position is read without regard to direction.',
  'The cause lying underneath, a foundation you may not be fully aware of.',
  'What influenced you until recently and is now receding.',
  'The goal you hold in mind, the best you can expect at this point.',
  'What approaches within weeks to a few months.',
  'How you appear and behave in this matter.',
  'The influence of the people and setting around you.',
  'What you secretly hope for and what you fear. The two often show up as one card.',
  'Where the present course leads. A direction, not a fixed ending.'
]);
/* 자리마다 좋은 기운일 때와 어려운 기운일 때의 머리말 */
const TD_LEAD = T([
  ['지금 발판이 든든합니다. 이 힘을 그대로 쓰면 됩니다.', '지금 서 있는 자리가 편치 않습니다. 이것부터 인정하고 시작해야 합니다.'],
  ['넘어야 할 것이 나쁜 일은 아닙니다. 좋은 것도 지나치면 길을 막습니다.', '이것이 가장 큰 걸림돌입니다. 피하지 말고 정면으로 다뤄야 풀립니다.'],
  ['바탕은 건강합니다. 문제의 뿌리가 깊지 않습니다.', '오래 쌓인 것이 밑에 깔려 있습니다. 겉만 고쳐서는 다시 돌아옵니다.'],
  ['좋았던 시기가 물러나고 있습니다. 그때의 방식에 기대지 마세요.', '힘들던 일이 빠져나가는 중입니다. 더 붙잡지 않아도 됩니다.'],
  ['바라보는 방향이 좋습니다. 손이 닿는 곳에 있습니다.', '머릿속 목표가 걱정에 물들어 있습니다. 목표부터 다시 잡아야 합니다.'],
  ['곧 반가운 흐름이 들어옵니다. 받을 준비를 해 두세요.', '곧 한 번 고비가 옵니다. 미리 알고 맞으면 작게 지나갑니다.'],
  ['내 태도가 힘이 됩니다. 지금처럼 하면 됩니다.', '내 태도가 일을 무겁게 하고 있습니다. 여기가 가장 바꾸기 쉬운 곳입니다.'],
  ['주변이 돕습니다. 도움을 청해도 좋습니다.', '주변이 편들어 주지 않습니다. 기대를 낮추고 내 몫에 집중하세요.'],
  ['바라는 것이 건강합니다. 두려움보다 기대가 큽니다.', '바람보다 두려움이 큽니다. 걱정이 실제보다 부풀어 있습니다.'],
  ['이 흐름대로 가면 좋은 곳에 닿습니다.', '이대로 가면 결과가 아쉽습니다. 지금 방식을 바꿀 이유가 충분합니다.']
], [
  ['Your footing is solid. Use this strength as it is.', 'Where you stand is uncomfortable. Admit that first and start from there.'],
  ['What you must get past is not a bad thing. Even a good thing blocks the road when there is too much of it.', 'This is the main obstacle. It only loosens when you deal with it head on.'],
  ['The foundation is healthy. The root of the matter is not deep.', 'Something built up over time lies underneath. Fixing only the surface brings it back.'],
  ['A good period is receding. Do not lean on how things worked then.', 'A hard matter is draining away. You no longer need to hold it.'],
  ['You are looking in a good direction, and it is within reach.', 'The goal in your head is colored by worry. Reset the goal first.'],
  ['A welcome current arrives soon. Be ready to receive it.', 'A hurdle comes soon. Knowing it in advance makes it pass smaller.'],
  ['Your attitude is a strength. Keep doing what you are doing.', 'Your attitude is making this heavier. This is the easiest place to change.'],
  ['Your surroundings help. It is fine to ask.', 'Your surroundings are not on your side. Lower expectations and focus on your own part.'],
  ['What you hope for is healthy. Expectation outweighs fear.', 'Fear outweighs hope. The worry is larger than the reality.'],
  ['Followed as it is, this course arrives somewhere good.', 'Left as it is, the result disappoints. You have every reason to change the approach now.']
]);
/* 질문 주제와 카드 슈트가 만났을 때: [연애·관계, 재물, 일·진로] × [완드, 컵, 소드, 펜타클] */
const TD_TOPIC_SUIT = T({
  love: ['연애 질문에 의욕과 행동의 카드가 나왔습니다. 마음보다 누가 먼저 움직이느냐가 이 자리의 열쇠입니다.', '연애 질문에 감정의 카드가 나왔습니다. 이 자리는 마음 그대로를 말해 줍니다.', '연애 질문에 생각과 말의 카드가 나왔습니다. 감정보다 오간 말과 판단이 이 자리를 움직입니다.', '연애 질문에 돈과 생활의 카드가 나왔습니다. 마음보다 시간, 돈, 생활 조건이 이 자리의 열쇠입니다.'],
  money: ['재물 질문에 의욕의 카드가 나왔습니다. 돈보다 일을 벌이는 힘과 추진이 먼저입니다.', '재물 질문에 감정의 카드가 나왔습니다. 기분과 관계가 돈의 판단에 섞여 있습니다.', '재물 질문에 판단의 카드가 나왔습니다. 계산, 계약, 정보가 이 자리의 열쇠입니다.', '재물 질문에 돈의 카드가 나왔습니다. 이 자리는 실제 돈의 흐름을 그대로 말해 줍니다.'],
  work: ['일 질문에 의욕의 카드가 나왔습니다. 이 자리는 일의 추진력을 그대로 말해 줍니다.', '일 질문에 감정의 카드가 나왔습니다. 성과보다 사람 사이와 일에 대한 마음이 이 자리를 움직입니다.', '일 질문에 판단의 카드가 나왔습니다. 결정, 소통, 갈등이 이 자리의 열쇠입니다.', '일 질문에 현실의 카드가 나왔습니다. 보수, 실력, 실제 성과가 이 자리의 열쇠입니다.']
}, {
  love: ['A card of drive in a love question. Who moves first matters more here than what is felt.', 'A card of feeling in a love question. This position speaks the heart as it is.', 'A card of thought and words in a love question. What was said and judged moves this position more than emotion.', 'A card of money and daily life in a love question. Time, money and living conditions are the key here.'],
  money: ['A card of drive in a money question. The energy to start things comes before the money.', 'A card of feeling in a money question. Mood and relationships are mixed into the money decision.', 'A card of judgment in a money question. Calculation, contracts and information are the key here.', 'A card of money in a money question. This position shows the actual flow of money.'],
  work: ['A card of drive in a work question. This position shows the momentum of the work itself.', 'A card of feeling in a work question. People and how you feel about the work move this position more than results.', 'A card of judgment in a work question. Decisions, communication and conflict are the key here.', 'A card of practical matters in a work question. Pay, skill and real results are the key here.']
});
const TD_SUIT_DOM = T([
  '완드가 많습니다. 이 일은 의욕과 행동, 일의 추진이 중심입니다. 생각보다 움직임이 답입니다.',
  '컵이 많습니다. 이 일은 감정과 관계가 중심입니다. 사실보다 마음이 결과를 좌우합니다.',
  '소드가 많습니다. 이 일은 생각과 말, 갈등이 중심입니다. 걱정이 실제보다 커져 있는지 보세요.',
  '펜타클이 많습니다. 이 일은 돈과 생활, 실제 조건이 중심입니다. 천천히 쌓는 방식이 맞습니다.'
], [
  'Wands dominate. This matter turns on drive and action. Moving answers it better than thinking.',
  'Cups dominate. This matter turns on feeling and relationships. The heart decides more than the facts.',
  'Swords dominate. This matter turns on thought, words and conflict. Check whether worry has outgrown reality.',
  'Pentacles dominate. This matter turns on money, daily life and real conditions. Building slowly suits it.'
]);
const TD_SUIT_MISS = T([
  '완드가 한 장도 없습니다. 하려는 의욕이나 실행이 빠져 있습니다.',
  '컵이 한 장도 없습니다. 이 일에서 감정이 빠져 있거나 마음을 돌보지 않고 있습니다.',
  '소드가 한 장도 없습니다. 냉정한 판단과 솔직한 대화가 빠져 있습니다.',
  '펜타클이 한 장도 없습니다. 돈, 시간, 몸 같은 현실 조건을 따져 보지 않았습니다.'
], [
  'No Wands at all. The will to act, or the action itself, is missing.',
  'No Cups at all. Feeling is absent from this matter, or the heart is not being looked after.',
  'No Swords at all. Cool judgment and frank talk are missing.',
  'No Pentacles at all. Practical conditions such as money, time and health have not been weighed.'
]);
const TD_NUM = T(
  ['시작과 씨앗', '둘 사이의 선택과 균형', '첫 성과와 함께함', '안정과 멈춤', '갈등과 흔들림', '주고받음과 회복', '시험과 돌아봄', '움직임과 숙련', '결실 직전', '한 주기의 끝'],
  ['beginnings and seeds', 'choice and balance between two', 'first results and togetherness', 'stability and pause', 'conflict and upheaval', 'exchange and recovery', 'testing and reflection', 'movement and mastery', 'the eve of fruition', 'the end of a cycle']);
const TD_RANK_ADV = T([
  ['온 기회를 미루지 말고 이번 주 안에 시작하세요.', '시작이 왜 막히는지부터 확인하세요.'],
  ['둘 중 무엇이 먼저인지 정하세요.', '양쪽을 다 잡으려 하지 말고 하나를 내려놓으세요.'],
  ['혼자 하지 말고 함께할 사람을 찾으세요.', '역할과 기대를 다시 맞추세요.'],
  ['지금 가진 것을 지키며 잠시 숨을 고르세요.', '편안함이 발목을 잡는지 보세요.'],
  ['이기려 하지 말고 잃지 않을 방법을 찾으세요.', '지난 다툼을 털고 다시 손을 내미세요.'],
  ['받은 만큼 돌려주세요. 주고받음이 흐름을 만듭니다.', '지난 일에서 눈을 떼고 지금을 보세요.'],
  ['조급해하지 말고 지금 방식을 점검하세요.', '지킬 것과 버릴 것을 나눠 적으세요.'],
  ['지금 속도를 유지하며 꾸준히 가세요.', '방식을 바꿔 보세요. 같은 노력으로는 같은 결과가 납니다.'],
  ['거의 다 왔습니다. 끝까지 가세요.', '쉬어야 끝낼 수 있습니다. 하루를 비우세요.'],
  ['매듭을 짓고 다음 판을 준비하세요.', '짐을 나누세요. 혼자 다 질 필요가 없습니다.'],
  ['배우는 자세로 작게 해 보세요.', '기본부터 다시 다지세요.'],
  ['움직이세요. 지금은 행동할 때입니다.', '속도를 늦추고 한 번 더 확인하세요.'],
  ['넉넉하게 품되 내 중심을 지키세요.', '남의 감정과 내 감정 사이에 선을 그으세요.'],
  ['책임지고 결정하세요. 이끌 자리에 있습니다.', '혼자 정하지 말고 다른 의견을 들으세요.']
], [
  ['Do not put off the chance. Start within the week.', 'First find out why the start is blocked.'],
  ['Decide which of the two comes first.', 'Stop trying to hold both. Put one down.'],
  ['Do not go alone. Find someone to do it with.', 'Realign roles and expectations.'],
  ['Keep what you have and catch your breath.', 'Check whether comfort is holding you back.'],
  ['Do not try to win. Find a way not to lose.', 'Shake off the last quarrel and offer your hand.'],
  ['Give back as much as you received. Exchange makes the flow.', 'Take your eyes off the past and look at now.'],
  ['Do not rush. Review how you are doing it.', 'Write what to keep and what to drop.'],
  ['Hold this pace and keep going.', 'Change the method. The same effort gives the same result.'],
  ['You are nearly there. Go to the end.', 'You can only finish after rest. Clear a day.'],
  ['Tie the knot and prepare the next round.', 'Share the load. You need not carry it all.'],
  ['Try it small, as a learner.', 'Go back and firm up the basics.'],
  ['Move. This is a time to act.', 'Slow down and check once more.'],
  ['Hold others generously but keep your center.', 'Draw a line between their feelings and yours.'],
  ['Take responsibility and decide. You are in a place to lead.', 'Do not decide alone. Hear another view.']
]);
const TD_WEL = T(['불', '물', '공기', '흙'], ['Fire', 'Water', 'Air', 'Earth']);
/* 황금새벽회(Golden Dawn)의 데칸 대응: 2~10번 카드는 황도 열두 별자리를 열흘씩 나눈 36데칸에 하나씩 놓인다. 행성은 칼데아 순서. */
const TD_SIGN = T(['양자리', '황소자리', '쌍둥이자리', '게자리', '사자자리', '처녀자리', '천칭자리', '전갈자리', '사수자리', '염소자리', '물병자리', '물고기자리'], ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces']);
const TD_PLANET = T(['토성', '목성', '화성', '태양', '금성', '수성', '달'], ['Saturn', 'Jupiter', 'Mars', 'the Sun', 'Venus', 'Mercury', 'the Moon']);
const TD_SIGN_START = [[3, 21], [4, 20], [5, 21], [6, 21], [7, 23], [8, 23], [9, 23], [10, 23], [11, 22], [12, 22], [1, 20], [2, 19]];
const TD_SUIT_SIGNS = [[0, 4, 8], [3, 7, 11], [6, 10, 2], [9, 1, 5]];   // 완드 양·사자·사수, 컵 게·전갈·물고기, 소드 천칭·물병·쌍둥이, 펜타클 염소·황소·처녀
const TD_MAJOR_SIGN = { 4: 0, 5: 1, 6: 2, 7: 3, 8: 4, 9: 5, 11: 6, 13: 7, 14: 8, 15: 9, 17: 10, 18: 11 };
function tdSpan(sign, dec) {   // 별자리(또는 그 안의 데칸)가 차지하는 날짜
  const st = TD_SIGN_START[sign], a = new Date(2027, st[0] - 1, st[1] + (dec < 0 ? 0 : dec * 10)), b = new Date(a.getTime()); b.setDate(b.getDate() + (dec < 0 ? 29 : 9));
  const f = d => T((d.getMonth() + 1) + '월 ' + d.getDate() + '일', ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()] + ' ' + d.getDate());
  return f(a) + '~' + f(b);
}
function tdAstro(i) {   // 카드의 점성 대응과 시기. 없으면 null
  if (i < 22) { const sg = TD_MAJOR_SIGN[i]; return sg === undefined ? null : { name: TD_SIGN[sg], when: tdSpan(sg, -1) }; }
  const s = Math.floor((i - 22) / 14), r = (i - 22) % 14; if (r < 1 || r > 9) return null;
  const dec = (r - 1) % 3, sg = TD_SUIT_SIGNS[s][Math.floor((r - 1) / 3)], pl = (2 + sg * 3 + dec) % 7;   // 양자리 첫 데칸이 화성
  return { name: T(TD_SIGN[sg] + '의 ' + TD_PLANET[pl], TD_PLANET[pl].replace(/^the /, '') + ' in ' + TD_SIGN[sg]), when: tdSpan(sg, dec) };
}

const tdGet = () => { const s = store.get('mw-tdeep'); return s && Array.isArray(s.hist) ? s : { cur: null, hist: [] }; };
const tdSet = s => store.set('mw-tdeep', s);
const tdOpen = sp => store.get('mw-review') === true || Access.has('t:' + sp.id);
function tdCard(p) {   // 뽑은 한 장의 풀이 재료
  const i = p.i, rev = p.rev, c = DECK[i];
  if (i < 22) {
    const m = TD_MAJOR[i], e = EN_TD_MAJOR[i];
    return { c, rev, major: true, wel: m[3], val: rev ? m[5] : m[4], kw: EN ? e[rev ? 1 : 0] : m[rev ? 1 : 0], kwo: EN ? e[rev ? 0 : 1] : m[rev ? 0 : 1], astro: EN ? e[2] : m[2],
      text: EN ? e[rev ? 4 : 3] : m[rev ? 7 : 6], dom: { love: EN ? e[5] : m[8], work: EN ? e[6] : m[9], money: EN ? e[7] : m[10] }, adv: EN ? e[rev ? 9 : 8] : m[rev ? 12 : 11] };
  }
  const s = Math.floor((i - 22) / 14), r = (i - 22) % 14, m = TD_MINOR[s][r], e = EN_TD_MINOR[s][r], v = m[2];
  return { c, rev, major: false, suit: s, rank: r, wel: s, val: rev ? (v < 0 ? 0 : -1) : v, kw: EN ? e[rev ? 1 : 0] : m[rev ? 1 : 0], kwo: EN ? e[rev ? 0 : 1] : m[rev ? 0 : 1],
    text: EN ? e[rev ? 3 : 2] : m[rev ? 4 : 3], adv: TD_RANK_ADV[r][rev ? 1 : 0] };
}
function tdTopicLine(k, topic) {
  if (topic === 'all') return '';
  const tn = TOPICS[topic];
  if (k.major) return k.rev
    ? T(tn + '에서는 ' + k.kw.split('·')[0] + ' 쪽으로 나타나기 쉽습니다. 바로 선 카드였다면 이런 흐름이었을 것입니다: ' + k.dom[topic], 'In ' + tn.toLowerCase() + ' this tends to show as ' + k.kw.split(',')[0] + '. Upright, the card would have read: ' + k.dom[topic])
    : k.dom[topic];
  return TD_TOPIC_SUIT[topic][k.suit];
}
function tdItem(sp, n, K) {
  const k = K[n], lead = k.val === 0 ? '' : TD_LEAD[n][k.val < 0 ? 1 : 0], tl = tdTopicLine(k, sp.topic);
  return '<div class="it"><b class="c' + k.c.el + '">' + (n + 1) + '. ' + TD_POS[n] + ' · ' + esc(k.c.name) + '</b>' + (n === 1 ? '' : dirTag(k.rev)) +
    '<p class="note">' + TD_POS_D[n] + '</p>' +
    '<p class="fm"><b>' + T('열쇳말', 'Keywords') + '</b> ' + k.kw + (k.major ? ' · <b>' + T('별', 'Star') + '</b> ' + k.astro + ' (' + TD_WEL[k.wel] + ')' : tdAstro(sp.picks[n].i) ? ' · <b>' + T('별', 'Star') + '</b> ' + tdAstro(sp.picks[n].i).name : '') + '</p>' +
    '<p>' + k.text + '</p>' + (lead ? '<p>' + lead + '</p>' : '') + (tl ? '<p>' + tl + '</p>' : '') + '</div>';
}
/* 원소 궁합: 같은 원소는 강해지고, 불-공기와 물-흙은 돕고, 불-물과 공기-흙은 부딪친다 */
function tdDignity(a, b) { if (a === b) return 0; const s = [a, b].sort().join(''); return s === '02' || s === '13' ? 1 : s === '01' || s === '23' ? 3 : 2; }
function tdAnalysis(sp, K) {
  const P = [], add = (h, t) => P.push('<div class="it"><b>' + h + '</b><p>' + t + '</p></div>');
  const maj = K.filter(k => k.major).length, rev = K.filter((k, n) => k.rev && n !== 1).length, court = K.filter(k => !k.major && k.rank >= 10).length;
  const sc = [0, 0, 0, 0]; K.forEach(k => { if (!k.major) sc[k.suit]++; });
  const SN = SUITS.map(s => EN ? s[1] : s[0]);
  /* 1. 카드 구성 */
  let t = T('메이저 ' + maj + '장, 마이너 ' + (10 - maj) + '장(' + SN.map((s, i) => s + ' ' + sc[i]).join(', ') + '), 역방향 ' + rev + '장, 인물 카드 ' + court + '장입니다. ', 'Major ' + maj + ', Minor ' + (10 - maj) + ' (' + SN.map((s, i) => s + ' ' + sc[i]).join(', ') + '), reversed ' + rev + ', court cards ' + court + '. ');
  t += maj >= 5 ? T('메이저가 절반 이상입니다. 내 뜻만으로 움직이는 일이 아니라 인생의 큰 흐름이 걸린 문제입니다. 결과를 억지로 바꾸기보다 흐름을 읽고 타는 것이 맞습니다.', 'Half or more are Major cards. This is not moved by your will alone; a larger current of life is involved. Read the current and ride it instead of forcing the result.')
    : maj >= 3 ? T('메이저가 적당히 섞였습니다. 중요한 고비이지만 내 선택으로 바꿀 여지도 충분합니다.', 'A fair share of Major cards. It is an important turn, with real room for your own choices.')
    : maj >= 1 ? T('메이저가 적습니다. 운명적인 사건보다 일상의 선택과 태도가 결과를 만듭니다.', 'Few Major cards. Everyday choices and attitude shape the result more than fate does.')
    : T('메이저가 한 장도 없습니다. 이 일은 온전히 내 손안에 있고, 지금의 작은 행동들로 충분히 바뀝니다.', 'No Major cards at all. This matter is fully in your hands and can change through small actions now.');
  add(T('카드 구성', 'Makeup of the spread'), t);
  /* 2. 슈트 */
  const mx = Math.max.apply(null, sc), dom = sc.indexOf(mx); t = '';
  if (mx >= 3 && sc.filter(x => x === mx).length === 1) t += TD_SUIT_DOM[dom] + ' ';
  sc.forEach((x, i) => { if (x === 0 && !K.some(k => k.major && k.wel === i)) t += TD_SUIT_MISS[i] + ' '; });
  if (!t) t = T('네 슈트가 고르게 나왔습니다. 의욕, 감정, 판단, 현실이 한쪽으로 쏠리지 않았습니다.', 'The four suits are evenly spread. Drive, feeling, judgment and practicality are not lopsided.');
  add(T('무엇이 많고 무엇이 없는가', 'What is abundant and what is missing'), t.trim());
  /* 3. 역방향과 인물 */
  t = rev >= 5 ? T('역방향이 절반 이상입니다. 일이 바깥이 아니라 안에서 막혀 있습니다. 상황을 바꾸기 전에 내 마음과 태도부터 풀어야 합니다.', 'Half or more are reversed. The block is inside, not outside. Loosen your own mind and attitude before changing the situation.')
    : rev === 0 ? T('역방향이 한 장도 없습니다. 기운이 막힘없이 드러나 있어 일이 보이는 그대로 흘러갑니다.', 'Nothing is reversed. The energies are out in the open and things run as they appear.')
    : T('역방향이 ' + rev + '장입니다. 그 자리에서만 기운이 늦거나 안으로 향해 있습니다.', rev + ' reversed. Only in those positions is the energy delayed or turned inward.');
  if (court >= 3) t += T(' 인물 카드가 ' + court + '장이나 됩니다. 여러 사람이 얽혀 있어 혼자 정할 수 있는 일이 아닙니다. 누가 어떤 자리에 있는지 살펴보세요.', ' There are ' + court + ' court cards. Several people are involved and this cannot be settled alone. Look at who stands where.');
  add(T('방향과 사람', 'Direction and people'), t);
  /* 4. 되풀이되는 숫자 */
  const nc = {}; K.forEach(k => { if (!k.major && k.rank < 10) nc[k.rank] = (nc[k.rank] || 0) + 1; });
  const rp = Object.keys(nc).filter(r => nc[r] >= 2);
  if (rp.length) add(T('되풀이되는 숫자', 'Repeating numbers'), rp.map(r => T('숫자 ' + (r == 0 ? '에이스' : +r + 1) + '가 ' + nc[r] + '번 나왔습니다. ' + TD_NUM[r] + '이 이 판의 주제로 거듭 강조됩니다.', (r == 0 ? 'Aces appear' : 'The number ' + (+r + 1) + ' appears') + ' ' + nc[r] + ' times. The theme of ' + TD_NUM[r] + ' is stressed across this spread.')).join(' '));
  /* 5. 십자: 지금 상황과 가로막는 것 */
  const dg = tdDignity(K[0].wel, K[1].wel);
  add(T('한가운데의 십자', 'The central cross'), T('지금 상황은 ' + esc(K[0].c.name) + '(' + TD_WEL[K[0].wel] + '), 그 위에 가로놓인 것은 ' + esc(K[1].c.name) + '(' + TD_WEL[K[1].wel] + ')입니다. ', 'The present is ' + esc(K[0].c.name) + ' (' + TD_WEL[K[0].wel] + '), and across it lies ' + esc(K[1].c.name) + ' (' + TD_WEL[K[1].wel] + '). ') +
    [T('두 카드가 같은 원소입니다. 문제와 상황이 한 덩어리라, 하나를 풀면 다른 하나도 같이 풀립니다.', 'Both share one element. Problem and situation are one piece: solve one and the other follows.'),
     T('두 원소가 서로를 돕습니다. 가로막는 것이 사실은 나를 밀어 주는 과제입니다. 피하지 말고 타고 넘으세요.', 'The two elements support each other. What crosses you is really a task that pushes you on. Do not avoid it; ride over it.'),
     T('두 원소가 서로 무난합니다. 걸림돌이 크지 않으니 순서만 잘 잡으면 됩니다.', 'The two elements are neutral to each other. The obstacle is not large; getting the order right is enough.'),
     T('두 원소가 정면으로 부딪칩니다. 지금 방식으로는 걸림돌을 넘기 어렵습니다. 접근 자체를 바꿔야 합니다.', 'The two elements clash head on. The obstacle is hard to pass by your current method. The approach itself has to change.')][dg]);
  /* 6. 시간의 흐름 */
  const p = K[3].val, n = K[0].val, f = K[5].val, o = K[9].val;
  t = (p < 0 && n >= 0 ? T('힘들던 시기를 이미 빠져나오는 중입니다. ', 'You are already coming out of a hard period. ') : p > 0 && n < 0 ? T('전에 통하던 것이 지금은 통하지 않습니다. ', 'What worked before no longer works. ') : '') +
    (o > n ? T('지금보다 결과가 좋습니다. 흐름이 올라가는 쪽입니다.', 'The outcome is better than the present. The current is rising.')
      : o < n ? T('지금보다 결과가 처집니다. 그대로 두면 내려가는 흐름이니 방식을 바꿔야 합니다.', 'The outcome is weaker than the present. Left alone the current falls, so the approach must change.')
      : o > 0 ? T('지금의 좋은 흐름이 끝까지 이어집니다.', 'The present good current holds to the end.')
      : o < 0 ? T('지금의 어려움이 그대로 이어집니다. 기다린다고 풀리지 않으니 먼저 움직여야 합니다.', 'The present difficulty continues. Waiting will not solve it; you have to move first.')
      : T('큰 오르내림 없이 지금과 비슷하게 갑니다.', 'It continues much as now, without large swings.')) +
    (f < 0 && o > 0 ? T(' 가까운 앞날에 고비가 한 번 있지만 끝은 좋습니다. 중간에 그만두지 마세요.', ' A hurdle comes soon, but the end is good. Do not quit midway.') : f > 0 && o < 0 ? T(' 초반은 순조롭지만 끝이 약합니다. 좋을 때 마무리를 준비하세요.', ' The early part goes smoothly but the end is weak. Prepare the finish while it is good.') : '');
  add(T('지나온 일에서 결과까지', 'From the past to the outcome'), T(esc(K[3].c.name) + ' → ' + esc(K[0].c.name) + ' → ' + esc(K[5].c.name) + ' → ' + esc(K[9].c.name) + ' 순서로 흐릅니다. ', 'It runs ' + esc(K[3].c.name) + ' → ' + esc(K[0].c.name) + ' → ' + esc(K[5].c.name) + ' → ' + esc(K[9].c.name) + '. ') + t);
  /* 7. 머리와 뿌리 */
  const h = K[4].val, r = K[2].val;
  add(T('겉마음과 속마음', 'Conscious aim and hidden root'), h >= 0 && r >= 0 ? T('머리로 바라는 것과 밑바닥의 바탕이 같은 쪽을 봅니다. 속이 편하니 추진해도 흔들리지 않습니다.', 'What you aim for and what lies underneath face the same way. With no inner conflict, you can push ahead steadily.')
    : h >= 0 ? T('목표는 밝은데 밑바탕에 풀리지 않은 것이 있습니다. 뿌리 자리의 카드가 말하는 문제를 먼저 다뤄야 목표에 닿습니다.', 'The aim is bright, but something unresolved lies underneath. Deal with what the root card says first, and the aim comes within reach.')
    : r >= 0 ? T('바탕은 튼튼한데 머릿속이 걱정으로 흐립니다. 실제 상황은 생각보다 낫습니다.', 'The base is sound, but the mind is clouded with worry. The real situation is better than you think.')
    : T('겉마음도 속마음도 무겁습니다. 지금은 결과를 재촉하기보다 스스로를 돌보는 것이 먼저입니다.', 'Both the aim and the root are heavy. For now, looking after yourself comes before pressing for a result.'));
  /* 8. 나와 주변 */
  const me = K[6].val, en = K[7].val;
  add(T('나와 주변', 'You and your surroundings'), me >= 0 && en >= 0 ? T('나도 준비됐고 주변도 돕습니다. 도움을 청하고 함께 가세요.', 'You are ready and your surroundings help. Ask for support and go together.')
    : me >= 0 ? T('나는 준비됐지만 주변이 따라 주지 않습니다. 설득에 힘을 빼지 말고 내가 할 수 있는 것부터 하세요.', 'You are ready, but your surroundings are not with you. Do not spend yourself persuading; start with what you can do.')
    : en >= 0 ? T('주변은 도울 준비가 됐는데 내가 움츠려 있습니다. 내민 손을 잡으세요.', 'Your surroundings are ready to help while you hold back. Take the offered hand.')
    : T('나도 지쳤고 주변도 편치 않습니다. 일을 키우지 말고 범위를 줄여 버티는 것이 낫습니다.', 'You are tired and your surroundings are uneasy. Do not enlarge the matter; shrink the scope and hold on.'));
  /* 9. 바람·두려움과 결과 */
  const hf = K[8].val;
  add(T('두려움은 현실이 되는가', 'Does the fear come true'), hf < 0 && o > 0 ? T('두려워하는 일은 일어나지 않습니다. 걱정이 결과보다 훨씬 어둡습니다.', 'What you fear does not happen. The worry is far darker than the outcome.')
    : hf < 0 && o < 0 ? T('두려워하던 쪽으로 흘러가고 있습니다. 걱정만 하지 말고 그 일이 일어났을 때의 대비를 지금 하세요.', 'Things are drifting toward what you fear. Do not only worry; prepare now for that case.')
    : hf >= 0 && o < 0 ? T('기대가 결과보다 높습니다. 기대를 현실에 맞춰야 실망이 작아집니다.', 'Your hopes are higher than the outcome. Match expectation to reality and the disappointment shrinks.')
    : T('바라는 것과 결과가 같은 쪽입니다. 기대해도 좋습니다.', 'What you hope for and the outcome point the same way. You may look forward to it.'));
  /* 10. 사주와 겹쳐 읽기 */
  if (!S.user.example && S.saju) {
    const sj = S.saju, tot = sp.picks.reduce((a, q, n) => a + link(DECK[q.i], n !== 1 && q.rev).score, 0), hit = sp.picks.filter(q => DECK[q.i].el === sj.need).length, tn = tone(tot > 4 ? 3 : tot < -4 ? -1 : tot > 0 ? 0 : -1);
    add(T('내 사주와 겹쳐 읽기', 'Read against your saju'), T('내 사주에 필요한 기운은 ' + EL[sj.need] + '(' + EL_H[sj.need] + ')입니다. 열 장 가운데 ' + hit + '장이 이 기운을 가져왔습니다. ', 'The energy your saju needs is ' + EL[sj.need] + ' (' + EL_H[sj.need] + '). Of the ten cards, ' + hit + ' bring it. ') +
      (hit >= 3 ? T('카드가 나에게 모자란 것을 채워 주는 판입니다. ', 'This spread supplies what you lack. ') : hit === 0 ? T('필요한 기운이 판에 보이지 않습니다. 색, 방향, 사람으로 그 기운을 따로 보태세요. ', 'The energy you need does not appear in the spread. Add it separately through color, direction and people. ') : '') +
      T('사주와 겹쳐 보면 지금은 <b>' + tn[0] + '</b>입니다. ', 'Read with your saju, this is <b>' + tn[0] + '</b>. ') + tn[1]);
  }
  /* 시기와 숨은 조언 */
  const w6 = tdAstro(sp.picks[5].i), w10 = tdAstro(sp.picks[9].i);
  if (w6 || w10) add(T('때를 짚어 보면', 'A hint of timing'), (w6 ? T('다가오는 일의 카드(' + esc(K[5].c.name) + ')는 ' + w6.name + '에 놓인 카드로, ' + w6.when + ' 무렵을 가리킵니다. ', 'The card for what is coming, ' + esc(K[5].c.name) + ', sits at ' + w6.name + ', pointing to around ' + w6.when + '. ') : '') + (w10 ? T('결과의 카드(' + esc(K[9].c.name) + ')는 ' + w10.name + '에 놓인 카드로, ' + w10.when + ' 무렵입니다. ', 'The outcome card, ' + esc(K[9].c.name) + ', sits at ' + w10.name + ', around ' + w10.when + '. ') : '') + T('카드와 별자리의 대응으로 짚은 것이라 참고로만 보세요.', 'This comes from the card-to-zodiac correspondences, so treat it as a hint only.'));
  let qs = sp.picks.reduce((a, q) => a + (q.i < 22 ? q.i : (q.i - 22) % 14 < 10 ? (q.i - 22) % 14 + 1 : 0), 0); while (qs > 21) qs = String(qs).split('').reduce((a, d) => a + +d, 0);
  const qc = tdCard({ i: qs, rev: false });
  add(T('판의 숨은 조언', 'The hidden counsel of the spread'), T('열 장의 숫자를 모두 더해 줄이면 ' + qs + ', <b>' + esc(qc.c.name) + '</b> 카드가 됩니다. 판 전체가 한마디로 건네는 말입니다. ', 'The numbers of the ten cards add and reduce to ' + qs + ', the card <b>' + esc(qc.c.name) + '</b>: what the whole spread says in one word. ') + qc.adv);
  /* 11. 결론과 실천 */
  const score = 3 * o + 2 * f + n + 0.5 * (K[2].val + K[3].val + K[4].val + K[6].val + K[7].val + K[8].val);
  const vd = score >= 7 ? T(['밀고 나가도 좋습니다', '판 전체가 좋은 쪽을 가리킵니다. 망설이던 일이라면 지금 움직여도 됩니다.'], ['You can go ahead', 'The whole spread points the good way. If you were hesitating, you can move now.'])
    : score >= 2 ? T(['조건을 맞추면 됩니다', '대체로 좋지만 걸리는 자리가 있습니다. 아래 실천을 지키면 좋은 쪽으로 갑니다.'], ['It works if the conditions are met', 'Mostly good, with a few sticking points. Keep the actions below and it goes the good way.'])
    : score > -3 ? T(['아직 정해지지 않았습니다', '좋은 것과 어려운 것이 섞여 있습니다. 결과는 지금부터의 선택에 달렸습니다.'], ['It is not yet decided', 'Good and difficult are mixed. The result depends on choices from here.'])
    : score > -7 ? T(['방식을 바꿔야 합니다', '이대로는 아쉬운 결과가 납니다. 내 태도 자리와 가로막는 자리부터 손보세요.'], ['The approach has to change', 'As it stands, the result disappoints. Start with the card for yourself and the card that crosses you.'])
    : T(['지금은 물러서 지킬 때입니다', '판 전체가 무겁습니다. 일을 벌이지 말고 손실을 줄이며 때를 기다리세요.'], ['A time to step back and hold', 'The whole spread is heavy. Start nothing new; cut losses and wait for the turn.']);
  P.push('<div class="panel block sum"><p><b>' + T('결론: ', 'Conclusion: ') + vd[0] + '</b></p><p>' + vd[1] + '</p><p>' + T('결과 자리의 카드는 「이대로 가면」의 모습입니다. 가장 바꾸기 쉬운 것은 7번 자리, 나의 태도입니다.', 'The outcome card shows what happens if nothing changes. The easiest thing to change is position 7, yourself.') + '</p>' +
    '<p><b>' + T('지금 할 일 세 가지', 'Three things to do now') + '</b></p><ol><li>' + T('걸림돌(' + esc(K[1].c.name) + '): ', 'For the obstacle (' + esc(K[1].c.name) + '): ') + tdCard({ i: sp.picks[1].i, rev: K[1].val >= 0 }).adv + '</li><li>' + T('내 태도(' + esc(K[6].c.name) + '): ', 'For yourself (' + esc(K[6].c.name) + '): ') + K[6].adv + '</li><li>' + T('결과(' + esc(K[9].c.name) + '): ', 'For the outcome (' + esc(K[9].c.name) + '): ') + K[9].adv + '</li></ol></div>');
  return P.join('');
}
function tdCross(sp) {
  const cell = n => '<div class="tc p' + (n + 1) + '"><span class="tn">' + (n + 1) + '</span>' + cardHTML({ c: DECK[sp.picks[n].i], rev: n !== 1 && sp.picks[n].rev }, true, 'tabindex="-1"') + '</div>';
  return '<div class="tcross"><div class="tc-x">' + [4, 3, 0, 1, 5, 2].map(cell).join('') + '</div><div class="tc-s">' + [9, 8, 7, 6].map(cell).join('') + '</div></div>';
}
function tdSpreadHTML(sp) {
  const K = sp.picks.map((q, n) => tdCard({ i: q.i, rev: n !== 1 && q.rev })), open = tdOpen(sp);
  const head = '<p class="kv">' + sp.d + ' · <b>' + TOPICS[sp.topic] + '</b>' + (sp.q ? ' · ' + esc(sp.q) : '') + '</p>';
  const rest = '<div class="read">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => tdItem(sp, n, K)).join('') + '</div><h3 style="margin-top:22px">' + T('판 전체 읽기', 'Reading the whole spread') + '</h3><div class="read">' + tdAnalysis(sp, K) + '</div>';
  return head + tdCross(sp) + '<div class="read" style="margin-top:16px">' + tdItem(sp, 0, K) + '</div>' +
    (open ? rest : '<div class="lock locked"><div class="inner">' + rest + '</div><div class="gate">' + TIER.paid + '<span>' + T('나머지 아홉 자리 풀이와 판 전체 분석, 결론과 할 일', 'The other nine positions, the whole-spread analysis, the conclusion and what to do') + '</span><button class="goldbtn" type="button" data-pay="tarot">' + T(Pay.price() + '에 열기', 'Open for ' + Pay.price()) + '</button></div></div>') +
    '<p class="note" style="margin-top:14px">' + T('같은 질문을 되풀이해 뽑으면 풀이가 흐려집니다. 상황이 바뀐 뒤에 다시 뽑으세요.', 'Drawing again on the same question blurs the reading. Draw again after the situation has changed.') + '</p>' +
    '<button type="button" class="chip" data-td="new" style="margin-top:8px">' + T('새 질문으로 다시 뽑기', 'Draw again with a new question') + '</button>';
}
function deepSlot() {
  const v = $('v-tarot'); if (!v) return;
  const st = tdGet(); let sp = S.tview ? st.hist.find(x => x.id === S.tview) : st.cur, h;
  if (S.tview && !sp) { S.tview = null; sp = st.cur; }
  if (sp && sp.picks.length === 10 && tdOpen(sp) && !st.hist.some(x => x.id === sp.id)) { st.hist.unshift(sp); st.hist = st.hist.slice(0, 20); tdSet(st); }
  if (S.tview) h = '<button type="button" class="chip" data-td="back">' + T('← 돌아가기', '← Back') + '</button>' + tdSpreadHTML(sp);
  else if (!sp) {
    const tp = S.ttopic || 'all';
    h = '<p>' + T('한 가지 질문을 정하고 열 장을 직접 뽑습니다. 타로에서 가장 널리 쓰는 켈틱 크로스 배열로, 지금 상황과 걸림돌, 원인, 지나온 일과 다가올 일, 나와 주변, 속마음, 결과까지 열 자리를 읽습니다.', 'Set one question and draw ten cards yourself. This is the Celtic Cross, the most widely used tarot spread: the present, the obstacle, the root, past and near future, yourself and your surroundings, hopes and fears, and the outcome.') + '</p>' +
      '<div class="chips" style="margin:12px 0">' + Object.keys(TOPICS).map(k => '<button type="button" class="chip' + (k === tp ? ' on' : '') + '" data-td="topic:' + k + '">' + TOPICS[k] + '</button>').join('') + '</div>' +
      '<input id="tdQ" type="text" maxlength="60" placeholder="' + T('질문을 적으세요 (예: 올해 이직해도 될까요)', 'Write your question (e.g. Should I change jobs this year)') + '" value="' + esc(S.tq || '') + '" style="width:100%">' +
      '<button type="button" class="goldbtn" data-td="shuffle" style="display:block;width:100%;margin-top:12px">' + T('카드 섞고 뽑기', 'Shuffle and draw') + '</button>' +
      '<p class="note" style="margin-top:8px">' + T('뽑기와 첫 자리 풀이는 무료입니다. 나머지 아홉 자리와 판 전체 분석은 ' + Pay.price() + '에 엽니다.', 'Drawing and the first position are free. The other nine positions and the whole-spread analysis open for ' + Pay.price() + '.') + '</p>';
  } else if (sp.picks.length < 10) {
    const n = sp.picks.length;
    h = '<p class="kv"><b>' + TOPICS[sp.topic] + '</b>' + (sp.q ? ' · ' + esc(sp.q) : '') + '</p><p>' + T('질문을 떠올리며 마음이 가는 카드를 한 장씩 고르세요. ', 'Hold the question in mind and pick the cards you are drawn to, one at a time. ') + '<b>' + n + ' / 10</b> · ' + T((n + 1) + '번째: ' + TD_POS[n], 'Card ' + (n + 1) + ': ' + TD_POS[n]) + '</p>' +
      '<div class="tpool">' + sp.pool.map((q, k) => { const at = sp.sel.indexOf(k); return '<div class="tc">' + (at >= 0 ? '<span class="tn">' + (at + 1) + '</span>' : '') + cardHTML({ c: DECK[q.i], rev: q.rev }, false, at >= 0 ? 'tabindex="-1" disabled' : 'data-td="pick:' + k + '"', at >= 0) + '</div>'; }).join('') + '</div>';
  } else h = tdSpreadHTML(sp);
  const hist = !S.tview && st.hist.length ? '<h3 style="margin-top:24px">' + T('열어 본 타로', 'Readings you opened') + '</h3><div class="chips">' + st.hist.map(x => '<button type="button" class="chip" data-td="hist:' + x.id + '">' + x.d + ' · ' + TOPICS[x.topic] + (x.q ? ' · ' + esc(x.q.slice(0, 14)) : '') + '</button>').join('') + '</div>' : '';
  const box = document.createElement('div'); box.className = 'block'; box.id = 'tdeep';
  box.innerHTML = '<h2>' + T('심층 타로', 'In-depth tarot') + TIER.paid + '</h2><h3>' + T('켈틱 크로스 열 장으로 한 가지 질문을 깊이 봅니다', 'One question read in depth with the ten-card Celtic Cross') + '</h3>' + h + hist;
  v.appendChild(box);
}
const _renderTarot = renderTarot;
renderTarot = function () { _renderTarot(); deepSlot(); };
document.addEventListener('click', e => {
  const t = e.target.closest('[data-td]'); if (!t) return;
  const a = t.dataset.td.split(':'), st = tdGet(), q = $('tdQ'); if (q) S.tq = q.value.trim();
  if (a[0] === 'topic') S.ttopic = a[1];
  else if (a[0] === 'shuffle') {
    const idx = DECK.map((_, i) => i); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    const d = new Date();
    st.cur = { id: Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36), d: d.getFullYear() + '.' + (d.getMonth() + 1) + '.' + d.getDate(), topic: S.ttopic || 'all', q: S.tq || '', pool: idx.slice(0, 24).map(i => ({ i, rev: Math.random() < 0.3 })), sel: [], picks: [] };
    tdSet(st);
  } else if (a[0] === 'pick') {
    const sp = st.cur, k = +a[1]; if (!sp || sp.sel.includes(k) || sp.sel.length >= 10) return;
    sp.sel.push(k); sp.picks.push(sp.pool[k]); tdSet(st);
    if (sp.sel.length === 10) fx.burst(t, 80);
  } else if (a[0] === 'new') { st.cur = null; S.tq = ''; tdSet(st); }
  else if (a[0] === 'hist') S.tview = a[1];
  else if (a[0] === 'back') S.tview = null;
  renderTarot();
  if (a[0] === 'hist' || a[0] === 'back' || a[0] === 'new' || (a[0] === 'pick' && st.cur && st.cur.sel.length === 10)) { const b = $('tdeep'); if (b) b.scrollIntoView({ block: 'start' }); }
});
