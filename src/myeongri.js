/* ===== 명리 정밀 분석: 통근·투간, 억부와 조후 용신, 파·해·원진·귀문, 열두 신살, 그 밖의 신살, 납음과 태원, 세운과 원국의 작용 =====
   전통 명리서(자평진전, 적천수, 궁통보감, 연해자평, 삼명통회)에서 공통으로 쓰는 표를 옮겼다.
   조후 표는 궁통보감 계열 정리(월별·일간별 주용신과 보조)를 따랐고, 학파에 따라 일부 칸이 다르다. 출처는 docs/SOURCES.md. */
/* 조후용신: 일간(갑~계)마다 寅卯辰巳午未申酉戌亥子丑 순서. 첫 글자가 주용신, 나머지가 보조 */
const JOHU_TBL = [
  '丙癸 庚丁 庚丁壬 癸丁 癸丁庚 癸庚 丁戊壬庚 庚丁丙 丁戊己壬癸 庚丁丙 丁庚丙戊 庚丁',
  '丙癸 丙癸 癸丙 癸丙 癸丙 癸甲 丙己癸 丙癸 癸丙丁 丙戊 丙戊 丙戊甲',
  '壬庚 壬庚 壬甲 壬庚 壬庚 壬庚 壬戊 壬癸 甲壬癸 甲庚戊 壬戊己甲辛 壬甲',
  '庚甲 庚甲 甲庚 甲庚 壬癸庚 甲壬 甲丙庚 甲乙丙 甲庚 甲庚癸戊 甲庚丙 甲庚',
  '丙甲癸 丙甲癸 甲丙癸 甲丙癸 壬甲丙 癸丙甲 丙甲癸 丙癸 甲癸丙 甲丙癸 丙甲 丙甲',
  '丙甲癸 丙甲癸 丙癸甲 癸丙 癸丙 癸丙 丙癸甲 丙癸 丙癸 丙甲戊 丙戊甲 丙甲戊',
  '丙甲丁 丁丙戊己 甲丁 壬戊丙 壬癸 壬甲丁 丁甲 丁丙 甲壬 丁丙甲 丁甲丙 丁甲',
  '己壬庚 壬甲 壬甲 壬甲癸 己壬 壬甲 丙壬 壬甲 壬甲 壬丙 丙丁 丙壬',
  '丙庚 戊辛庚 甲庚辛 辛庚 癸庚辛 辛癸甲 戊庚丁 甲庚 甲丙 戊甲 戊丙 丙甲',
  '辛丙 庚辛 丙辛甲 辛庚 庚辛 庚辛 丁甲 辛丙 辛甲壬 庚丁戊 丙辛 丙戊辛'
].map(r => r.split(' '));
const johuOf = (ds, mb) => JOHU_TBL[ds][mod(mb - 2, 12)].split('').map(h => STEMS_H.indexOf(h));
/* 납음오행: 60갑자를 둘씩 묶은 30가지. [한자, 읽기, 영어, 오행] */
const NAPEUM = [['海中金', '해중금', 'Gold in the sea', 3], ['爐中火', '노중화', 'Fire in the furnace', 1], ['大林木', '대림목', 'Wood of the great forest', 0], ['路傍土', '노방토', 'Earth by the roadside', 2], ['劍鋒金', '검봉금', 'Metal of the sword point', 3], ['山頭火', '산두화', 'Fire on the mountain top', 1],
  ['澗下水', '간하수', 'Water in the ravine', 4], ['城頭土', '성두토', 'Earth on the city wall', 2], ['白鑞金', '백랍금', 'White pewter metal', 3], ['楊柳木', '양류목', 'Willow wood', 0], ['泉中水', '천중수', 'Water in the spring', 4], ['屋上土', '옥상토', 'Earth on the roof', 2],
  ['霹靂火', '벽력화', 'Thunderbolt fire', 1], ['松柏木', '송백목', 'Pine and cypress wood', 0], ['長流水', '장류수', 'Long flowing water', 4], ['沙中金', '사중금', 'Gold in the sand', 3], ['山下火', '산하화', 'Fire below the mountain', 1], ['平地木', '평지목', 'Wood of the plain', 0],
  ['壁上土', '벽상토', 'Earth on the wall', 2], ['金箔金', '금박금', 'Gold leaf metal', 3], ['覆燈火', '복등화', 'Lamp fire', 1], ['天河水', '천하수', 'Water of the heavenly river', 4], ['大驛土', '대역토', 'Earth of the great post road', 2], ['釵釧金', '차천금', 'Hairpin metal', 3],
  ['桑柘木', '상자목', 'Mulberry wood', 0], ['大溪水', '대계수', 'Water of the great stream', 4], ['沙中土', '사중토', 'Earth in the sand', 2], ['天上火', '천상화', 'Fire in the sky', 1], ['石榴木', '석류목', 'Pomegranate wood', 0], ['大海水', '대해수', 'Water of the great sea', 4]];
const gz60 = (s, b) => { for (let i = 0; i < 60; i++) if (i % 10 === s && i % 12 === b) return i; return 0; };
const napeumOf = (s, b) => NAPEUM[Math.floor(gz60(s, b) / 2)];
/* 지지끼리의 관계 */
const MR_PAIR = (list, a, b) => list.some(p => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a));
const MR_PA = [[0, 9], [1, 4], [2, 11], [3, 6], [5, 8], [7, 10]], MR_WONJIN = [[0, 7], [1, 6], [2, 9], [3, 8], [4, 11], [5, 10]], MR_GWIMUN = [[0, 9], [1, 6], [2, 7], [3, 8], [4, 11], [5, 10]];
const mrChung = (a, b) => mod(a - b, 12) === 6, mrHap = (a, b) => a !== b && (a + b) % 12 === 1, mrHae = (a, b) => a !== b && (a + b) % 12 === 7;
const MR_REL = T({
  pa: ['파', '깨뜨림', '다 되어 가던 일이 마무리에서 틀어지기 쉽습니다. 약속과 계약은 끝까지 확인하세요.'],
  hae: ['해', '서로 해침', '가까운 사이에서 섭섭함이 쌓입니다. 믿는 사람일수록 돈과 일의 선을 그어 두세요.'],
  wonjin: ['원진', '이유 없는 미움', '까닭 없이 서로 거슬리고 멀어졌다 가까워졌다를 되풀이합니다. 거리를 조금 두면 편해집니다.'],
  gwimun: ['귀문', '예민한 감각', '감각과 직관이 남달리 예민합니다. 깊이 파고드는 일에는 재능이지만 생각이 많아 잠을 설치기 쉽습니다.']
}, {
  pa: ['break', 'break each other', 'Things nearly finished tend to go wrong at the closing stage. Check promises and contracts to the end.'],
  hae: ['harm', 'harm each other', 'Hurt feelings build up between people who are close. The more you trust someone, the clearer the line on money and work should be.'],
  wonjin: ['resentment', 'grate without cause', 'You rub each other the wrong way for no reason and keep drifting apart and back. A little distance makes it easier.'],
  gwimun: ['ghost gate', 'sharpen the senses', 'Your senses and intuition are unusually sharp. A gift for deep work, though a busy mind can cost you sleep.']
});
/* 열두 신살: 년지가 속한 삼합의 첫 글자(생지)에서 세어 간다 */
const SINSAL12 = T([
  ['지살', '새 터전을 여는 자리입니다. 이사, 전직, 새 출발과 인연이 있습니다.'], ['년살', '사람을 끄는 매력의 자리입니다. 인기가 따르고 이성 문제도 따릅니다.'], ['월살', '기운이 마르는 자리입니다. 일이 한 번씩 막히니 쉬어 가며 해야 합니다.'],
  ['망신살', '속이 드러나는 자리입니다. 구설과 체면 손상을 조심하되, 숨김없는 솔직함이 무기가 되기도 합니다.'], ['장성살', '한가운데서 이끄는 자리입니다. 주도권을 잡고 책임을 맡습니다.'], ['반안살', '말안장에 앉은 자리입니다. 안정과 승진, 편안한 대접을 뜻합니다.'],
  ['역마살', '움직이는 자리입니다. 이동, 출장, 해외와 인연이 깊습니다.'], ['육해살', '오래 끄는 자리입니다. 지병과 묵은 문제를 조심하고, 눈치가 빠른 장점이 있습니다.'], ['화개살', '덮개를 씌운 자리입니다. 예술, 학문, 종교와 인연이 있고 혼자 있는 시간이 필요합니다.'],
  ['겁살', '빼앗고 빼앗기는 자리입니다. 경쟁과 손실을 조심하되, 큰 결단의 힘이 있습니다.'], ['재살', '갇히는 자리입니다. 다툼과 송사를 조심하고, 꾀와 순발력이 좋습니다.'], ['천살', '하늘의 일이 닿는 자리입니다. 내 힘으로 어쩔 수 없는 변수가 생기니 겸손이 약입니다.']
], [
  ['Jisal (ground star)', 'The seat that opens new ground: moving house, changing jobs, new starts.'], ['Nyeonsal (charm star)', 'The seat of drawing people. Popularity follows, and so do romantic complications.'], ['Wolsal (dry star)', 'The seat where energy runs dry. Things stall now and then, so pace yourself.'],
  ['Mangsin (exposure star)', 'The seat where what is inside shows. Watch gossip and loss of face; frankness can also be your weapon.'], ['Jangseong (general star)', 'The seat of leading from the center. You take the initiative and the responsibility.'], ['Banan (saddle star)', 'The seat in the saddle: stability, promotion and comfortable treatment.'],
  ['Yeokma (post-horse star)', 'The seat that moves: travel, business trips and ties abroad.'], ['Yukhae (lingering star)', 'The seat of things that drag on. Watch chronic issues; quick perception is the upside.'], ['Hwagae (canopy star)', 'The seat under a canopy: art, study and religion, and a need for time alone.'],
  ['Geopsal (robbery star)', 'The seat of taking and being taken from. Watch rivalry and loss; it also gives the force for big decisions.'], ['Jaesal (confinement star)', 'The seat of being hemmed in. Watch disputes and lawsuits; wit and quick reactions are strong.'], ['Cheonsal (heaven star)', 'The seat touched by heaven. Factors beyond your power arise, so humility is the remedy.']
]);
/* 그 밖의 신살 */
const MR_STAR = T({
  cheondeok: ['천덕귀인', '하늘의 덕', '큰 어려움이 와도 뜻밖의 도움으로 가볍게 넘어갑니다. 덕을 베풀수록 복이 커집니다.'],
  woldeok: ['월덕귀인', '달의 덕', '주변의 인심을 얻고 흉한 일이 누그러집니다. 윗사람과 어머니 쪽 복이 있습니다.'],
  taegeuk: ['태극귀인', '처음과 끝이 좋은 별', '시작한 일을 끝까지 이루는 힘이 있고 늦게라도 복을 받습니다.'],
  hakdang: ['학당귀인', '배움의 별', '배우는 일에 총명하고 가르치는 일과도 인연이 있습니다.'],
  geumyeo: ['금여', '금수레', '점잖고 귀한 대접을 받으며 좋은 배우자와 인연이 있습니다.'],
  amnok: ['암록', '숨은 녹', '어려울 때 드러나지 않게 돕는 손길이 있고 숨은 수입이 따릅니다.'],
  geonnok: ['건록', '스스로 서는 녹', '제 힘으로 벌어 먹는 자립의 별입니다. 몸이 건강하고 일복이 있습니다.'],
  cheonui: ['천의성', '고치는 별', '사람을 살피고 고치는 일, 의료·상담·돌봄과 인연이 있습니다.'],
  hongyeom: ['홍염살', '붉은 매력', '은근하고 강한 매력이 있어 이성의 호감을 삽니다. 감정에 휩쓸리지 않게 조심하세요.'],
  hyeonchim: ['현침살', '바늘 끝', '날카롭고 정밀합니다. 의료, 기술, 글, 침과 칼을 쓰는 일에 맞고 말이 뾰족해지기 쉽습니다.'],
  gosin: ['고신살', '홀로 서는 별', '혼자 해내는 힘이 강한 대신 외로움을 탑니다. 가까운 사람과 떨어져 지내는 시기가 있습니다.'],
  gwasuk: ['과숙살', '홀로 지키는 별', '독립심이 강하고 혼자 꾸려 가는 시기가 있습니다. 마음을 나눌 사람을 곁에 두세요.'],
  cheonra: ['천라지망', '하늘과 땅의 그물', '일이 묶여 답답한 때가 있습니다. 법, 의료, 종교, 상담처럼 남의 묶인 것을 풀어 주는 일에는 오히려 맞습니다.'],
  samgi: ['삼기귀인', '세 가지 기이한 글자', '재주와 포부가 남다르고 평범한 길보다 특별한 길을 갑니다.']
}, {
  cheondeok: ['Heavenly virtue noble', 'virtue of heaven', 'Even in serious trouble, unexpected help lets you pass lightly. The more good you do, the more it grows.'],
  woldeok: ['Monthly virtue noble', 'virtue of the moon', 'You win goodwill and misfortune softens. There is luck through seniors and the mother\'s side.'],
  taegeuk: ['Taiji noble', 'good beginnings and endings', 'You have the strength to finish what you begin, and good fortune arrives even if late.'],
  hakdang: ['Study hall noble', 'star of learning', 'Bright at learning, with a tie to teaching as well.'],
  geumyeo: ['Golden carriage', 'golden carriage', 'You are treated with respect and have a tie to a good spouse.'],
  amnok: ['Hidden salary', 'hidden support', 'A quiet hand helps in hard times, and hidden income follows.'],
  geonnok: ['Established salary', 'standing by yourself', 'The star of earning your own living. Good health and plenty of work.'],
  cheonui: ['Heavenly doctor', 'healing star', 'A tie to work that examines and mends people: medicine, counseling, care.'],
  hongyeom: ['Red flame', 'red charm', 'A quiet, strong charm that wins affection. Take care not to be swept by feeling.'],
  hyeonchim: ['Hanging needle', 'needle point', 'Sharp and precise. Suited to medicine, technology, writing and work with needles or blades; words can turn pointed.'],
  gosin: ['Lonely star', 'standing alone', 'Strong at managing alone, and prone to loneliness. There are periods living apart from those close to you.'],
  gwasuk: ['Solitary star', 'keeping alone', 'Strongly independent, with periods of running things by yourself. Keep someone to share your heart with.'],
  cheonra: ['Heaven and earth net', 'net of heaven and earth', 'There are times when things feel tied up. It suits work that unties others: law, medicine, religion, counseling.'],
  samgi: ['Three wonders noble', 'three rare characters', 'Unusual talent and ambition, and a path more special than ordinary.']
});
/* ===== 실전 간명에서 널리 쓰는 틀: 물상, 병약·통관, 일주, 근묘화실, 개운 =====
   특정 역술인의 글이나 감명 자료를 옮긴 것이 아니라, 여러 학파가 공통으로 가르치는 방법을 이 앱의 말로 풀어 쓴 것이다. */
const MS_STEM = T(['곧게 뻗는 큰 나무', '덩굴과 화초', '하늘의 해', '등불과 촛불', '큰 산', '논밭의 흙', '무쇠와 바위', '보석과 칼날', '큰 강과 바다', '비와 이슬'],
  ['a tall straight tree', 'vines and flowers', 'the sun in the sky', 'a lamp or candle flame', 'a great mountain', 'the soil of fields', 'raw iron and rock', 'a jewel or fine blade', 'a great river or sea', 'rain and dew']);
const MS_MONTH = T(['한겨울 깊은 밤', '땅이 꽁꽁 언 늦겨울', '찬 기운이 남은 이른 봄 새벽', '꽃이 피는 봄 한가운데', '비에 젖은 늦봄의 들', '볕이 뜨거워지는 초여름', '한여름 대낮', '땅이 메마른 늦여름', '바람이 서늘해지는 초가을', '서리 내리는 가을 한가운데', '낙엽 진 늦가을의 마른 산', '찬물이 불어나는 초겨울'],
  ['the deep night of midwinter', 'late winter with the ground frozen hard', 'an early spring dawn that is still cold', 'the middle of spring in bloom', 'a rain-soaked field in late spring', 'early summer as the sun grows hot', 'high noon in midsummer', 'late summer with the ground parched', 'early autumn as the wind cools', 'mid-autumn under frost', 'a dry mountain in late autumn', 'early winter as cold water rises']);
const MS_ROLE = T(['곁에서 함께 버텨 줄 것', '내 힘을 쏟아 낼 곳', '내가 다루고 거둘 대상', '나를 다듬어 쓸모 있게 만드는 것', '나를 살리고 길러 주는 것'], ['something to stand beside you', 'somewhere to pour your strength', 'something for you to work and harvest', 'something that shapes you into use', 'something that feeds and raises you']);
const GAEUN = T([
  ['초록과 파랑', '동쪽', '3과 8', '봄과 아침', '교육, 출판, 기획, 의류, 나무와 식물을 다루는 일', '걷기, 식물 가꾸기, 미루던 일을 새로 시작하기'],
  ['빨강과 주황', '남쪽', '2와 7', '여름과 한낮', '방송, 홍보, 디자인, 전기, 요식', '햇볕 쬐기, 사람 앞에 나서서 말하기, 감정을 표현하기'],
  ['노랑과 갈색', '사는 곳의 중심', '5와 10', '환절기', '부동산, 건설, 농업, 중개, 상담', '제때 먹기, 정리 정돈, 약속을 꼭 지키기'],
  ['흰색과 은색', '서쪽', '4와 9', '가을과 저녁', '금융, 기계, 법, 의료, 군인과 경찰', '결단하고 버리기, 운동으로 몸을 단련하기'],
  ['검정과 남색', '북쪽', '1과 6', '겨울과 밤', '무역, 유통, 연구, 수산, 정보 기술', '잠을 충분히 자기, 물 가까이 지내기, 기록하고 공부하기']
], [
  ['green and blue', 'the east', '3 and 8', 'spring and morning', 'education, publishing, planning, clothing, work with wood and plants', 'walking, tending plants, starting what you put off'],
  ['red and orange', 'the south', '2 and 7', 'summer and midday', 'broadcasting, publicity, design, electricity, food service', 'getting sunlight, speaking in front of people, expressing feeling'],
  ['yellow and brown', 'the center of where you live', '5 and 10', 'the turn of the seasons', 'real estate, construction, farming, brokerage, counseling', 'eating on time, tidying, keeping promises'],
  ['white and silver', 'the west', '4 and 9', 'autumn and evening', 'finance, machinery, law, medicine, military and police', 'deciding and discarding, training the body'],
  ['black and navy', 'the north', '1 and 6', 'winter and night', 'trade, distribution, research, fisheries, information technology', 'sleeping enough, staying near water, recording and studying']
]);
function myeongriSchool(it) {
  const sj = S.saju, P = sj.P, keys = sj.keys, ds = P.day.s, me = sj.me, mb = P.month.b, need = sj.need, hee = mod(need - 1, 5), gi = mod(need + 3, 5), jm = johuOf(ds, mb)[0], o = { top: [], end: [] };
  /* 물상: 계절 속의 일간을 그림으로 */
  o.top.push(it(T('한 폭의 그림으로 본 내 사주', 'Your chart as a picture'), T('내 사주는 <b>' + MS_MONTH[mb] + '에 놓인 ' + MS_STEM[ds] + '</b>입니다. 이 그림에 가장 필요한 것은 ' + MS_STEM[jm] + '입니다. 나에게는 ' + MS_ROLE[mod(stemEl(jm) - me, 5)] + '입니다. ', 'Your chart is <b>' + MS_STEM[ds] + ' set in ' + MS_MONTH[mb] + '</b>. What this picture needs most is ' + MS_STEM[jm] + ': for you, ' + MS_ROLE[mod(stemEl(jm) - me, 5)] + '. ') +
    (keys.some(k => P[k].s === jm) ? T('그것이 이미 사주 겉에 드러나 있어 그림이 살아 있습니다.', 'It already shows on the surface of your chart, so the picture is alive.') : keys.some(k => HIDDEN[P[k].b].includes(jm)) ? T('그것이 사주 속에 숨어 있어, 운에서 끌어내 줄 때 그림이 살아납니다.', 'It lies hidden inside your chart, and the picture comes alive when luck draws it out.') : T('그것이 사주에 없어, 사람과 환경에서 빌려 와야 합니다. 아래 「기운을 보태는 법」을 보세요.', 'It is absent from your chart, so you borrow it from people and surroundings. See the section on adding energy below.')),
    T('물상: ' + P.month.branchH + '월의 ' + P.day.stemH + ', 조후 ' + STEMS_H[jm], 'Imagery: ' + P.day.stemH + ' in the ' + P.month.branchH + ' month, climate stem ' + STEMS_H[jm])));
  /* 병약과 통관 */
  const sh = sj.amt.map(a => a / sj.tot), top = sh.indexOf(Math.max.apply(null, sh)), ill = mod(me + top, 5), med = mod(ill + 3, 5);
  let t = '';
  if (sh[top] >= 0.38) t += T('사주에서 가장 무거운 기운은 ' + EL[ill] + '(' + Math.round(sh[top] * 100) + '%)입니다. 지나친 이 기운이 병이고, 이를 다스리는 ' + EL[med] + ' 기운이 약입니다. ' + (sj.count[med] > 0 ? '약이 사주 안에 있어 병을 스스로 다스릴 수 있습니다.' : '약이 사주 안에 없어, ' + EL[med] + ' 기운이 오는 운에 일이 풀립니다.'), 'The heaviest energy in your chart is ' + EL[ill] + ' (' + Math.round(sh[top] * 100) + '%). In excess it is the illness, and ' + EL[med] + ', which governs it, is the medicine. ' + (sj.count[med] > 0 ? 'The medicine is inside your chart, so you can manage the illness yourself.' : 'The medicine is not in your chart, so things loosen in years that bring ' + EL[med] + '.'));
  const ord = sh.map((v, i) => [v, mod(me + i, 5)]).sort((a, b) => b[0] - a[0]);
  if (ord[1][0] >= 0.27) { const a = ord[0][1], b = ord[1][1], hit = mod(a + 2, 5) === b ? mod(a + 1, 5) : mod(b + 2, 5) === a ? mod(b + 1, 5) : -1;
    if (hit >= 0) t += (t ? ' ' : '') + T('또 ' + EL[a] + '와 ' + EL[b] + ' 두 기운이 맞서 있습니다. 둘 사이에 다리를 놓는 ' + EL[hit] + ' 기운이 들어오면 싸움이 흐름으로 바뀝니다.', 'Also, ' + EL[a] + ' and ' + EL[b] + ' stand against each other. When ' + EL[hit] + ', which bridges the two, comes in, the fight turns into a flow.'); }
  if (t) o.top.push(it(T('사주의 병과 약', 'The illness and the medicine of the chart'), t, T('병약용신 · 통관용신', 'Illness-medicine and bridging elements')));
  /* 일주 깊이 보기 */
  const dg = mod(P.day.bEl - me, 5), us = S.ni.us('day'), hid = HIDDEN[P.day.b];
  const SEAT = T(['같은 기운 위에 앉았습니다. 자기 뜻이 분명하고 배우자와는 친구처럼 지내되 서로 지지 않으려 합니다.', '내가 낳는 기운 위에 앉았습니다. 표현과 재주가 몸에 붙어 있고, 배우자를 챙기고 돌보는 쪽입니다.', '내가 다루는 기운 위에 앉았습니다. 현실 감각과 살림 솜씨가 있고, 배우자 복과 재물 인연이 가깝습니다.', '나를 다듬는 기운 위에 앉았습니다. 스스로에게 엄격하고 책임감이 강하며, 배우자가 기준이 분명한 사람이기 쉽습니다.', '나를 낳는 기운 위에 앉았습니다. 생각이 깊고 받는 복이 있으며, 배우자에게 의지하고 배우는 관계가 됩니다.'],
    ['You sit on your own element: clear in your will, and with a spouse you are like friends who each dislike losing.', 'You sit on the element you produce: expression and skill come naturally, and you are the one who looks after your spouse.', 'You sit on the element you manage: a practical, capable householder, close to spouse luck and to money.', 'You sit on the element that shapes you: strict with yourself and responsible, likely with a spouse of firm standards.', 'You sit on the element that produces you: thoughtful and well supported, in a bond where you lean on and learn from your spouse.']);
  o.end.push(it(T('일주 깊이 보기: ' + P.day.stemH + P.day.branchH, 'Your day pillar in depth: ' + P.day.stemH + P.day.branchH), T('일간의 모습(' + MS_STEM[ds] + ')이 ' + BRANCHES[P.day.b] + '(' + P.day.branchH + ') 위에 앉았습니다. ', 'This is ' + MS_STEM[ds] + ' seated on ' + BRANCHES[P.day.b] + ' (' + P.day.branchH + '). ') + SEAT[dg] + ' ' +
    T('앉은 자리의 기운은 ' + US_NAME[us] + '입니다. ' + US_TXT[us] + '. 일지 속에는 ' + hid.map(s => STEMS_H[s] + '(' + G(tenGod(ds, s)) + ')').join(', ') + '이 들어 있어, 겉으로 보이지 않는 속마음과 배우자의 모습을 이룹니다.', 'The seat carries the stage ' + US_NAME[us] + ': ' + US_TXT[us] + '. Inside the day branch lie ' + hid.map(s => STEMS_H[s] + ' (' + G(tenGod(ds, s)) + ')').join(', ') + ', which make up your unseen inner mind and the picture of your spouse.'),
    T('일주론: 일지 ' + G(P.day.bGod) + ', 십이운성 ' + US_NAME[us], 'Day pillar: branch ' + G(P.day.bGod) + ', stage ' + US_NAME[us])));
  /* 근묘화실: 네 기둥을 인생의 네 시기로 */
  const ERA = T({ year: ['뿌리 · 0~15세', '집안과 어린 시절'], month: ['싹 · 16~30세', '부모 곁을 떠나 사회에 나서는 때'], day: ['꽃 · 31~45세', '가정을 이루고 한창 일하는 때'], hour: ['열매 · 46세 이후', '거두고 물려주는 때'] },
    { year: ['Root · age 0–15', 'family and childhood'], month: ['Sprout · age 16–30', 'leaving your parents and entering society'], day: ['Flower · age 31–45', 'building a home and working at full strength'], hour: ['Fruit · age 46 on', 'harvesting and handing on'] });
  const era = keys.map(k => {
    const els = (k === 'day' ? [] : [P[k].sEl]).concat([P[k].bEl]), sc = els.filter(e => e === need || e === hee).length - els.filter(e => e === gi).length;
    return '<b>' + ERA[k][0] + '</b> ' + T(ERA[k][1] + '입니다. ' + (k === 'day' ? '' : '겉으로는 ' + GROUP_PLAIN[mod(P[k].sEl - me, 5)] + ', ') + '속으로는 ' + GROUP_PLAIN[mod(P[k].bEl - me, 5)] + ' 쪽 일이 흐르는 시기입니다. ', ERA[k][1].charAt(0).toUpperCase() + ERA[k][1].slice(1) + '. ' + (k === 'day' ? '' : 'On the surface, ' + GROUP_PLAIN[mod(P[k].sEl - me, 5)] + '; ') + (k === 'day' ? 'Underneath, ' : 'underneath, ') + GROUP_PLAIN[mod(P[k].bEl - me, 5)] + '. ') +
      (sc > 0 ? T('나에게 필요한 기운이 이 자리에 있어 수월하게 풀리는 때입니다.', 'The energy you need sits here, so this stretch goes smoothly.') : sc < 0 ? T('조심할 기운이 이 자리에 있어 애쓴 만큼 더디게 풀리는 때입니다. 이 시기의 고생은 다음 시기의 밑천이 됩니다.', 'The energy to watch sits here, so progress is slow for the effort. The hardship of this stretch becomes capital for the next.') : T('크게 돕지도 막지도 않아, 대운의 흐름에 따라 달라지는 때입니다.', 'It neither helps nor blocks much, so this stretch depends on the ten-year cycles.'));
  });
  o.end.push(it(T('네 기둥으로 본 인생의 네 시기', 'Four pillars as four seasons of life'), era.join('<br>') + (P.hour ? '' : T('<br>태어난 시를 모르면 열매의 시기는 볼 수 없습니다.', '<br>Without a birth hour, the fruit season cannot be read.')), T('근묘화실(根苗花實): 년주·월주·일주·시주', 'Root, sprout, flower, fruit: year, month, day and hour pillars')));
  /* 개운: 필요한 기운을 생활에서 보태는 법 */
  const g = GAEUN[need], g2 = GAEUN[hee];
  o.end.push(it(T('기운을 보태는 법', 'How to add the energy you need'), T('나에게 필요한 ' + EL[need] + ' 기운은 생활에서 이렇게 보탭니다. 색은 ' + g[0] + ', 방향은 ' + g[1] + ', 숫자는 ' + g[2] + ', 힘이 붙는 때는 ' + g[3] + '입니다. 맞는 일은 ' + g[4] + '이고, 좋은 습관은 ' + g[5] + '입니다. 이를 돕는 ' + EL[hee] + ' 기운의 색인 ' + g2[0] + '을 곁들여도 좋습니다. 반대로 ' + EL[gi] + ' 기운의 색인 ' + GAEUN[gi][0] + '은 중요한 날에는 줄이세요.', 'Add the ' + EL[need] + ' you need in daily life like this. Colors: ' + g[0] + '. Direction: ' + g[1] + '. Numbers: ' + g[2] + '. You gain strength in ' + g[3] + '. Suitable work: ' + g[4] + '. Good habits: ' + g[5] + '. You can add ' + g2[0] + ', the colors of its helper ' + EL[hee] + '. On important days, use less of ' + GAEUN[gi][0] + ', the colors of ' + EL[gi] + '.'),
    T('개운법: 용신 ' + EL_H[need] + ', 희신 ' + EL_H[hee] + ', 기신 ' + EL_H[gi] + '의 오행 배속', 'Remedies: five-element correspondences of the useful ' + EL_H[need] + ', helper ' + EL_H[hee] + ' and adverse ' + EL_H[gi])));
  return o;
}
function myeongriHTML() {
  const sj = S.saju, P = sj.P, keys = sj.keys, ds = P.day.s, me = sj.me, mb = P.month.b, yb = P.year.b, out = [];
  const it = (t, x, w) => '<div class="it"><b>' + t + '</b><p>' + x + '</p>' + (w ? '<p class="why">' + T('명리 근거: ', 'Basis: ') + w + '</p>' : '') + '</div>';
  const seat = k => PW(PNAME2[k] + '지'), seatS = k => PW(PNAME2[k] + '간'), bH = k => P[k].branchH;
  const stems = keys.map(k => P[k].s), brs = keys.map(k => P[k].b);
  /* 1. 뿌리와 세력 */
  const roots = [], seals = [];
  keys.forEach(k => { const h = HIDDEN[P[k].b]; h.forEach((s, i) => { const lv = i === h.length - 1 ? T('본기', 'main') : i === 0 ? T('여기', 'residual') : T('중기', 'middle'); if (stemEl(s) === me) roots.push([k, s, lv, i === h.length - 1]); else if (stemEl(s) === mod(me - 1, 5)) seals.push([k, s, lv]); }); });
  const strongRoot = roots.filter(r => r[3]).length, b = sj.basis;
  let t = roots.length ? T('일간(' + P.day.stemH + ')은 ' + roots.map(r => seat(r[0]) + ' ' + bH(r[0]) + ' 속 ' + STEMS_H[r[1]] + '(' + r[2] + ')').join(', ') + '에 뿌리를 내렸습니다. ' + (strongRoot ? '본기에 내린 뿌리가 있어 쉽게 흔들리지 않습니다.' : '뿌리가 얕아 운의 도움을 받을 때 힘이 납니다.'), 'Your day stem ' + P.day.stemH + ' is rooted in ' + roots.map(r => STEMS_H[r[1]] + ' (' + r[2] + ') inside ' + seat(r[0]) + ' ' + bH(r[0])).join(', ') + '. ' + (strongRoot ? 'With a root in a main hidden stem, it is not easily shaken.' : 'The roots are shallow, so strength comes when luck supports you.'))
    : T('일간(' + P.day.stemH + ')과 같은 기운이 지지 어디에도 없습니다. 뿌리 없이 떠 있는 모양이라 혼자 버티기보다 흐름을 타는 편이 낫습니다.', 'No branch holds the same element as your day stem ' + P.day.stemH + '. It floats without a root, so riding the current works better than standing alone.');
  t += T(' 태어난 달의 기운은 ' + (b.ryeong ? '내 편(득령)' : '내 편이 아니고(실령)') + ', 앉은 자리는 ' + (b.ji ? '나를 받쳐 주며(득지)' : '나를 받쳐 주지 않으며(실지)') + ', 주변 글자는 ' + (b.se ? '내 편이 많습니다(득세).' : '내 편이 적습니다(실세).'), ' The month you were born in is ' + (b.ryeong ? 'on your side' : 'not on your side') + ', the seat you sit on ' + (b.ji ? 'supports you' : 'does not support you') + ', and the surrounding characters are ' + (b.se ? 'mostly with you.' : 'mostly not with you.'));
  if (sj.ratio < 0.18 && !strongRoot) t += T(' 나를 돕는 힘이 매우 약하고 뿌리도 없어, 강한 세력을 따라가는 종격(從格)으로 볼 여지가 있습니다. 이 경우에는 나를 돕는 기운보다 사주를 이끄는 가장 강한 기운을 따르는 것이 좋습니다.', ' Support for you is very weak and there is no firm root, so the chart may be read as a following structure. In that case, following the strongest energy in the chart works better than strengthening yourself.');
  else if (sj.ratio > 0.85) t += T(' 사주가 거의 내 편 한 기운으로 쏠려 있어 전왕(專旺)에 가깝습니다. 이 기운을 누르기보다 흘려보내는 쪽이 낫습니다.', ' The chart leans almost wholly to your own side, close to a single-force structure. Letting that force flow out works better than pressing it down.');
  const hollow = keys.filter(k => k !== 'day' && !brs.some(x => HIDDEN[x].some(s => stemEl(s) === P[k].sEl)));
  if (hollow.length) t += T(' ' + hollow.map(k => seatS(k) + '(' + P[k].stemH + ')').join(', ') + '은 지지에 뿌리가 없어 겉으로 드러난 만큼 실속이 따르지 않습니다.', ' ' + hollow.map(k => seatS(k) + ' ' + P[k].stemH).join(', ') + ' has no root in the branches, so its substance is thinner than its appearance.');
  out.push(it(T('나의 뿌리와 세력', 'Your roots and support'), t, T('통근 ' + roots.length + '곳(본기 ' + strongRoot + '), 인성 뿌리 ' + seals.length + '곳, 돕는 힘 ' + Math.round(sj.ratio * 100) + '%', roots.length + ' roots (' + strongRoot + ' main), ' + seals.length + ' resource roots, support ' + Math.round(sj.ratio * 100) + '%')));
  /* 2. 용신: 억부와 조후 */
  const need = sj.need, hee = mod(need - 1, 5), gi = mod(need + 3, 5), jh = johuOf(ds, mb), jm = jh[0];
  const where = s => stems.includes(s) ? T('천간에 드러나 있습니다', 'shows among the heavenly stems') : brs.some(x => HIDDEN[x].includes(s)) ? T('지지 속에 숨어 있습니다', 'is hidden inside a branch') : T('없습니다', 'is absent');
  const has = s => stems.includes(s) || brs.some(x => HIDDEN[x].includes(s)), cold = [11, 0, 1].includes(mb), hot = [5, 6, 7].includes(mb), same = stemEl(jm) === need;
  t = T('힘의 균형으로 보면(억부) 나에게 필요한 기운은 <b>' + EL[need] + '(' + EL_H[need] + ')</b>입니다. 이 기운을 낳아 주는 ' + EL[hee] + '(' + EL_H[hee] + ')도 반갑고, 이 기운을 누르는 ' + EL[gi] + '(' + EL_H[gi] + ')는 조심할 기운입니다. ', 'By balance of strength, the energy you need is <b>' + EL[need] + ' (' + EL_H[need] + ')</b>. ' + EL[hee] + ' (' + EL_H[hee] + '), which produces it, is also welcome, and ' + EL[gi] + ' (' + EL_H[gi] + '), which presses it down, is the one to watch. ');
  t += T('계절로 보면(조후) ' + P.month.branchH + '월에 태어난 ' + P.day.stemH + ' 일간의 주용신은 <b>' + STEMS_H[jm] + '</b>' + (jh.length > 1 ? ', 보조는 ' + jh.slice(1).map(s => STEMS_H[s]).join('·') : '') + '입니다. 내 사주에 주용신(' + STEMS_H[jm] + ')은 ' + where(jm) + '.', 'By season, a ' + P.day.stemH + ' day stem born in the ' + P.month.branchH + ' month uses <b>' + STEMS_H[jm] + '</b> first' + (jh.length > 1 ? ' and ' + jh.slice(1).map(s => STEMS_H[s]).join(', ') + ' next' : '') + '. In your chart ' + STEMS_H[jm] + ' ' + where(jm) + '.');
  if (!has(jm)) { const alt = jh.slice(1).filter(has); t += alt.length ? T(' 대신 보조 글자(' + alt.map(s => STEMS_H[s]).join('·') + ')가 있어 모자람을 덜어 줍니다.', ' Instead, ' + alt.map(s => STEMS_H[s]).join(', ') + ' is present and eases the lack.') : T(' ' + EL[stemEl(jm)] + ' 기운이 들어오는 운에 이 모자람이 채워집니다.', ' The lack is filled in years when ' + EL[stemEl(jm)] + ' energy arrives.'); }
  t += same ? T(' 두 기준이 같은 기운을 가리켜 용신이 뚜렷합니다. ' + EL[need] + ' 기운이 오는 해가 가장 좋은 때입니다.', ' Both measures point to the same energy, so your useful element is clear. Years bringing ' + EL[need] + ' are your best.')
    : (cold || hot) ? T(' 두 기준이 서로 다른 기운을 가리킵니다. ' + (cold ? '추운' : '더운') + ' 계절에 태어났으므로 계절을 맞추는 ' + EL[stemEl(jm)] + ' 기운을 먼저 챙기고, 그다음에 ' + EL[need] + ' 기운을 봅니다.', ' The two measures point to different energies. Born in a ' + (cold ? 'cold' : 'hot') + ' season, look first to ' + EL[stemEl(jm)] + ', which corrects the climate, and then to ' + EL[need] + '.')
    : T(' 두 기준이 서로 다른 기운을 가리킵니다. 봄가을에 태어나 계절이 치우치지 않았으므로 힘의 균형을 맞추는 ' + EL[need] + ' 기운을 먼저 보고, ' + EL[stemEl(jm)] + ' 기운을 보조로 씁니다.', ' The two measures point to different energies. Born in spring or autumn, where the climate is not extreme, look first to ' + EL[need] + ' for balance, with ' + EL[stemEl(jm)] + ' as support.');
  out.push(it(T('나에게 필요한 기운을 두 가지 기준으로 보기', 'The energy you need, by two measures'), t, T('억부용신 ' + EL_H[need] + ', 희신 ' + EL_H[hee] + ', 기신 ' + EL_H[gi] + ' · 조후용신 ' + jh.map(s => STEMS_H[s]).join('') + ' (궁통보감 계열, 학파에 따라 다름)', 'Balance element ' + EL_H[need] + ', helper ' + EL_H[hee] + ', adverse ' + EL_H[gi] + ' · climate stems ' + jh.map(s => STEMS_H[s]).join('') + ' (Qiongtong Baojian tradition; schools differ)')));
  /* 3. 천간합이 실제로 변하는가 */
  const HWA = [2, 3, 4, 0, 1];
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    const a = P[keys[i]].s, c = P[keys[j]].s; if (mod(a - c, 10) !== 5) continue;
    const e = HWA[Math.min(a, c) % 5], ok = P.month.bEl === e;
    out.push(it(T(P[keys[i]].stemH + '·' + P[keys[j]].stemH + ' 합', 'The bond of ' + P[keys[i]].stemH + ' and ' + P[keys[j]].stemH), ok ? T('두 글자가 합해 ' + EL[e] + ' 기운으로 바뀔 조건을 갖췄습니다. 태어난 달이 ' + EL[e] + '의 계절이라 합이 실제 힘을 냅니다. 사주에 ' + EL[e] + ' 기운이 하나 더 있는 셈입니다.', 'The two can transform into ' + EL[e] + '. Your birth month belongs to ' + EL[e] + ', so the bond has real force: in effect your chart holds one more ' + EL[e] + '.') : T('두 글자가 서로 묶이지만 ' + EL[e] + ' 기운으로 바뀌지는 않습니다. 묶인 글자는 제 일을 절반만 합니다.', 'The two are tied but do not transform into ' + EL[e] + '. A tied character does only half its work.'), P[keys[i]].stemH + P[keys[j]].stemH + T(' 합' + (ok ? '화 ' : '(합이불화) ') + EL_H[e], ok ? ' bond transforming to ' + EL_H[e] : ' bond without transformation')));
  }
  /* 4. 파·해·원진·귀문 */
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    const a = P[keys[i]].b, c = P[keys[j]].b, kinds = [];
    if (MR_PAIR(MR_PA, a, c)) kinds.push('pa'); if (mrHae(a, c)) kinds.push('hae'); if (MR_PAIR(MR_WONJIN, a, c)) kinds.push('wonjin'); if (MR_PAIR(MR_GWIMUN, a, c) && Math.abs(i - j) === 1) kinds.push('gwimun');
    kinds.forEach(kd => out.push(it(T(PSHORT[keys[i]] + ' 자리와 ' + PSHORT[keys[j]] + ' 자리: ' + MR_REL[kd][1], 'The ' + PSHORT[keys[i]] + ' seat and the ' + PSHORT[keys[j]] + ' seat ' + MR_REL[kd][1]), MR_REL[kd][2], seat(keys[i]) + ' ' + bH(keys[i]) + ' · ' + seat(keys[j]) + ' ' + bH(keys[j]) + ' ' + MR_REL[kd][0])));
  }
  /* 5. 열두 신살 */
  const base = [8, 5, 2, 11][yb % 4], s12 = keys.filter(k => k !== 'year').map(k => [k, mod(P[k].b - base, 12)]);
  out.push(it(T('열두 신살로 본 자리의 성격', 'The twelve stars by seat'), s12.map(([k, n]) => '<b>' + PSHORT[k] + T(' 자리', ' seat') + '</b> ' + SINSAL12[n][0] + ': ' + SINSAL12[n][1]).join('<br>'), T('년지 ', 'From the year branch ') + P.year.branchH + T(' 기준 · ', ' · ') + s12.map(([k, n]) => seat(k) + ' ' + bH(k) + ' ' + SINSAL12[n][0]).join(', ')));
  /* 6. 그 밖의 신살 */
  const st = [], addS = (id, w) => st.push([id, w]);
  const CD = [['b', 5], ['s', 6], ['s', 3], ['b', 8], ['s', 8], ['s', 7], ['b', 11], ['s', 0], ['s', 9], ['b', 2], ['s', 2], ['s', 1]][mb];   // 천덕: 월지 子~亥 순
  if (CD[0] === 's' ? stems.includes(CD[1]) : brs.includes(CD[1])) addS('cheondeok', P.month.branchH + T('월의 천덕 ', ' month · ') + (CD[0] === 's' ? STEMS_H[CD[1]] : BRANCHES_H[CD[1]]));
  const WD = [8, 6, 2, 0][mb % 4]; if (stems.includes(WD)) addS('woldeok', P.month.branchH + T('월의 월덕 ', ' month · ') + STEMS_H[WD]);
  const TG = [[0, 6], [0, 6], [3, 9], [3, 9], [4, 10, 1, 7], [4, 10, 1, 7], [2, 11], [2, 11], [5, 8], [5, 8]][ds], tg = keys.filter(k => TG.includes(P[k].b)); if (tg.length) addS('taegeuk', tg.map(k => seat(k) + ' ' + bH(k)).join(', '));
  const one = (id, target) => { const f = keys.filter(k => P[k].b === target); if (f.length) addS(id, f.map(k => seat(k) + ' ' + bH(k)).join(', ')); };
  one('hakdang', [11, 6, 2, 9, 2, 9, 5, 0, 8, 3][ds]); one('geumyeo', [4, 5, 7, 8, 7, 8, 10, 11, 1, 2][ds]); one('amnok', [11, 10, 8, 7, 8, 7, 5, 4, 2, 1][ds]); one('geonnok', [2, 3, 5, 6, 5, 6, 8, 9, 11, 0][ds]);
  one('hongyeom', [6, 6, 2, 7, 4, 4, 10, 9, 0, 8][ds]);
  { const f = keys.filter(k => k !== 'month' && P[k].b === mod(mb - 1, 12)); if (f.length) addS('cheonui', f.map(k => seat(k) + ' ' + bH(k)).join(', ')); }
  { const n = keys.filter(k => [0, 7].includes(P[k].s)).length + keys.filter(k => [3, 6, 8, 7].includes(P[k].b)).length; if (n >= 3 || [0, 7].includes(ds) && [3, 6, 8, 7].includes(P.day.b)) addS('hyeonchim', T('甲·辛·卯·午·申·未 ' + n + '자', n + ' of 甲 辛 卯 午 申 未')); }
  { const g = [[2, 3, 4], [5, 6, 7], [8, 9, 10], [11, 0, 1]].findIndex(x => x.includes(yb)), go = [5, 8, 11, 2][g], gw = [1, 4, 7, 10][g], oth = keys.filter(k => k !== 'year'); const f1 = oth.filter(k => P[k].b === go), f2 = oth.filter(k => P[k].b === gw);
    if (f1.length) addS('gosin', f1.map(k => seat(k) + ' ' + bH(k)).join(', ')); if (f2.length) addS('gwasuk', f2.map(k => seat(k) + ' ' + bH(k)).join(', ')); }
  if ((brs.includes(4) && brs.includes(5)) || (brs.includes(10) && brs.includes(11))) addS('cheonra', brs.includes(10) && brs.includes(11) ? '戌亥' : '辰巳');
  if ([[0, 4, 6], [1, 2, 3], [8, 9, 7]].some(g => g.every(s => stems.includes(s)))) addS('samgi', T('천간 세 글자', 'three heavenly stems'));
  if (st.length) st.forEach(([id, w]) => out.push(it(EN ? MR_STAR[id][0] : MR_STAR[id][1], MR_STAR[id][2], (EN ? '' : MR_STAR[id][0] + ' · ') + w)));
  /* 7. 납음과 태원 */
  const np = keys.map(k => [k, napeumOf(P[k].s, P[k].b)]), dn = napeumOf(ds, P.day.b), ts = mod(P.month.s + 1, 10), tb = mod(mb + 3, 12);
  out.push(it(T('기둥마다의 소리 오행(납음)', 'The sounding element of each pillar'), T('납음은 간지 한 쌍이 내는 기운을 사물에 빗댄 옛 분류입니다. 내 일주 ' + P.day.stemH + P.day.branchH + '는 <b>' + dn[1] + '(' + dn[0] + ')</b>, ' + EL[dn[3]] + ' 기운입니다. ', 'The sounding element is an old classification that likens each stem-branch pair to a thing in nature. Your day pillar ' + P.day.stemH + P.day.branchH + ' is <b>' + dn[2] + ' (' + dn[0] + ')</b>, of ' + EL[dn[3]] + '. ') +
    np.filter(x => x[0] !== 'day').map(x => PW(PNAME2[x[0]] + '주') + ' ' + P[x[0]].stemH + P[x[0]].branchH + ' ' + (EN ? x[1][2] : x[1][1])).join(', ') + T('. 잉태된 달을 뜻하는 태원은 ' + STEMS_H[ts] + BRANCHES_H[tb] + '입니다. 타고난 바탕과 조상에게서 받은 기운을 볼 때 씁니다.', '. Your conception pillar is ' + STEMS_H[ts] + BRANCHES_H[tb] + ', read for inborn foundation and what was received from ancestors.'),
    T('납음오행 · 태원(월간 다음 천간, 월지에서 세 번째 지지)', 'Sounding elements · conception pillar (next stem after the month stem, third branch from the month branch)')));
  /* 8. 올해와 내년의 간지가 원국에 닿는 곳 */
  const yNow = new Date().getFullYear(), isHy = typeof isHyeong === 'function' ? isHyeong : () => false;
  [yNow, yNow + 1].forEach(yr => {
    const yp = yearPillar(yr, ds), L = [];
    keys.forEach(k => {
      const a = yp.b, c = P[k].b, sn = PSHORT[k] + T(' 자리', ' seat');
      if (mrChung(a, c)) L.push(T(sn + '와 부딪힙니다(충). 그 영역에 이동과 변동이 생깁니다.', 'It collides with the ' + sn + ' (clash): movement and change in that area.'));
      if (mrHap(a, c)) L.push(T(sn + '와 묶입니다(합). 그 영역에 새 인연과 약속이 생깁니다.', 'It bonds with the ' + sn + ': new ties and commitments in that area.'));
      if (isHy(a, c) && a !== c) L.push(T(sn + '와 삐걱거립니다(형). 조정할 일, 서류와 건강을 챙기세요.', 'It grates on the ' + sn + ' (friction): adjustments to make; mind paperwork and health.'));
      if (mrHae(a, c) || MR_PAIR(MR_WONJIN, a, c)) L.push(T(sn + '와 서운함이 생기기 쉽습니다(해·원진). 가까운 사이일수록 말을 아끼세요.', 'Hurt feelings come easily with the ' + sn + ' (harm, resentment): go gently with those close to you.'));
      if (mod(yp.s - P[k].s, 10) === 5) L.push(T(seatS(k) + '(' + P[k].stemH + ')과 합합니다. ' + (k === 'day' ? '마음이 한쪽으로 끌리는 해입니다.' : PSHORT[k] + ' 쪽 일이 묶입니다.'), 'Its stem bonds with ' + seatS(k) + ' ' + P[k].stemH + '. ' + (k === 'day' ? 'A year your heart is drawn one way.' : 'Matters of the ' + PSHORT[k] + ' seat get tied up.')));
      if (Math.abs(yp.s - P[k].s) === 6 && Math.min(yp.s, P[k].s) < 4) { L.push(T(seatS(k) + '(' + P[k].stemH + ')과 부딪힙니다. 생각과 방침이 바뀌는 해입니다.', 'Its stem clashes with ' + seatS(k) + ' ' + P[k].stemH + '. A year when thinking and plans change.')); }
    });
    out.push(it(T(yr + '년(' + yp.stemH + yp.branchH + ')이 내 사주에 닿는 곳', 'Where ' + yr + ' (' + yp.stemH + yp.branchH + ') touches your chart'), L.length ? L.join(' ') : T('원국과 크게 부딪히거나 묶이는 곳이 없어 조용히 지나가는 해입니다.', 'It neither collides with nor bonds to your chart in a major way: a quiet year.'), yp.stemH + yp.branchH + T('년과 원국의 합·충·형·해', ' year against the natal chart: bonds, clashes, friction, harm')));
  });
  const sc = myeongriSchool(it); out.unshift.apply(out, sc.top); out.push.apply(out, sc.end);
  return learnHTML() + '<div class="block" id="s-mr"><h3>' + T('명리 정밀 분석', 'Classical analysis in detail') + '</h3><p class="note">' + T('옛 명리서에서 공통으로 쓰는 기준으로 사주를 한 번 더 뜯어본 것입니다. 「명리 근거 보기」를 켜면 한자 용어가 함께 나옵니다.', 'Your chart examined once more by the standards the classical texts share. Turn on the basis view to see the technical terms.') + '</p><div class="read">' + out.join('') + '</div></div>';
}

/* ===== 내 삶으로 다듬는 사주: 지나온 해를 직접 평가하면, 두 용신 기준 가운데 내 삶에 더 맞았던 쪽에 무게를 싣는다 =====
   기록과 계산은 이 기기 안에서만 한다(mw-fb). 서버로 보내지 않는다. */
const fbAll = () => store.get('mw-fb') || {};
const fbMine = () => fbAll()[profileKey(S.user)] || {};
function yearSign(yr, mode) {   // mode 0: 억부 기준, 1: 조후 기준. 그 해의 간지가 좋은 기운이면 +, 조심할 기운이면 -
  const sj = S.saju, yp = yearPillar(yr, sj.P.day.s), base = mode ? stemEl(johuOf(sj.P.day.s, sj.P.month.b)[0]) : sj.need;
  return [yp.sEl, yp.bEl].reduce((a, e) => a + (e === base || e === mod(base - 1, 5) ? 1 : e === mod(base + 3, 5) ? -1 : 0), 0);
}
function learnState() {
  const fb = fbMine(), ys = Object.keys(fb).map(Number), n = ys.length, acc = [0, 0];
  ys.forEach(y => [0, 1].forEach(m => { const s = Math.sign(yearSign(y, m)), r = fb[y]; acc[m] += r === s ? 1 : (r === 0 || s === 0) ? 0.5 : 0; }));
  const w = n && acc[0] + acc[1] > 0 ? acc[0] / (acc[0] + acc[1]) : 0.5;
  return { fb, n, acc, w };
}
function learnHTML() {
  const sj = S.saju, yNow = new Date().getFullYear(), by = sj.by, L = learnState(), from = Math.max(by + 12, yNow - 12), rows = [];
  if (S.user.example || from > yNow - 1) return '';
  const BT = T(['힘들었다', '보통', '좋았다'], ['Hard', 'So-so', 'Good']);
  for (let y = yNow - 1; y >= from; y--) { const yp = yearPillar(y, sj.P.day.s), cur = L.fb[y];
    rows.push('<div class="fbrow"><span>' + y + ' · ' + T((y - by) + '세', 'age ' + (y - by)) + ' <small>' + yp.stemH + yp.branchH + '</small></span><span class="chips">' + [-1, 0, 1].map(v => '<button type="button" class="chip' + (cur === v ? ' on' : '') + '" data-fb="' + y + ':' + v + '">' + BT[v + 1] + '</button>').join('') + '</span></div>'); }
  let res;
  if (L.n < 5) res = '<p class="note">' + T('다섯 해 이상 고르면 내 삶에 맞춘 풀이가 열립니다. 지금 ' + L.n + '해를 골랐습니다.', 'Rate five or more years to open the reading fitted to your life. You have rated ' + L.n + '.') + '</p>';
  else {
    const pa = Math.round(L.acc[0] / L.n * 100), pb = Math.round(L.acc[1] / L.n * 100), same = stemEl(johuOf(sj.P.day.s, sj.P.month.b)[0]) === sj.need;
    const which = same ? T('두 기준이 같은 기운을 가리켜, 내 기록과는 ' + pa + '% 맞았습니다.', 'Both measures point to the same energy and matched ' + pa + '% of your record.')
      : Math.abs(pa - pb) < 10 ? T('힘의 균형 기준은 ' + pa + '%, 계절 기준은 ' + pb + '% 맞았습니다. 두 기준이 비슷하게 맞아 반반으로 봅니다.', 'The balance measure matched ' + pa + '% and the climate measure ' + pb + '%. They fit about equally, so both are weighed evenly.')
      : pa > pb ? T('힘의 균형 기준이 ' + pa + '%로, 계절 기준(' + pb + '%)보다 내 삶에 더 잘 맞았습니다. 앞으로의 해는 이 기준에 무게를 더 실어 봅니다.', 'The balance measure matched ' + pa + '%, better than the climate measure (' + pb + '%). The years ahead are weighed more by it.')
      : T('계절 기준이 ' + pb + '%로, 힘의 균형 기준(' + pa + '%)보다 내 삶에 더 잘 맞았습니다. 앞으로의 해는 이 기준에 무게를 더 실어 봅니다.', 'The climate measure matched ' + pb + '%, better than the balance measure (' + pa + '%). The years ahead are weighed more by it.');
    const nx = []; for (let y = yNow; y <= yNow + 5; y++) { const v = L.w * yearSign(y, 0) + (1 - L.w) * yearSign(y, 1), yp = yearPillar(y, sj.P.day.s);
      nx.push('<div class="mo"><b>' + y + '</b><span class="tag g' + (v > 0.4 ? 0 : v < -0.4 ? 2 : 1) + '">' + (v > 0.4 ? T('밀어도 좋은 해', 'Push') : v < -0.4 ? T('지키는 해', 'Hold') : T('다듬는 해', 'Refine')) + '</span><small>' + yp.stemH + yp.branchH + '</small></div>'); }
    res = '<div class="panel block"><p>' + which + '</p><p class="note">' + T('맞은 비율이 낮다면 사주가 내 삶을 잘 설명하지 못한 것입니다. 그럴 때는 풀이보다 내 경험을 믿으세요.', 'If the match is low, the chart has not explained your life well. In that case trust your experience over the reading.') + '</p></div><h3>' + T('내 기록으로 다듬은 앞으로 6년', 'The next six years, fitted to your record') + '</h3><div class="months">' + nx.join('') + '</div>';
  }
  return '<div class="block" id="s-learn"><h3>' + T('내 삶으로 다듬는 사주', 'A reading that learns from your life') + '</h3><p class="note">' + T('지나온 해가 실제로 어땠는지 골라 주세요. 고를수록 두 가지 용신 기준 가운데 내 삶에 더 맞는 쪽을 찾아 앞으로의 풀이를 다듬습니다. 기록은 이 기기에만 저장됩니다.', 'Tell us how past years actually went. The more you rate, the better the app finds which of the two measures fits your life and refines the years ahead. Your record stays on this device.') + '</p><div class="fbs">' + rows.join('') + '</div>' + res + '</div>';
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-fb]'); if (!t) return;
  const a = t.dataset.fb.split(':'), all = fbAll(), k = profileKey(S.user), mine = all[k] || {};
  if (mine[a[0]] === +a[1]) delete mine[a[0]]; else mine[a[0]] = +a[1];
  all[k] = mine; store.set('mw-fb', all);
  const old = $('s-learn'); if (old) { const tmp = document.createElement('div'); tmp.innerHTML = learnHTML(); if (tmp.firstChild) old.replaceWith(tmp.firstChild); }
});
