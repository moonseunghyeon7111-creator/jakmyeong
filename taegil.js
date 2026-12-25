// 소도운명 — 굿 택일 (생기복덕 · 복단일 · 손 있는 날)
// 음력은 한국천문연구원 기준 한국 음력 (1900~2049년)
const Taegil = (() => {
  const Y0 = 1900, Y1 = 2049;
  // 한 해 7글자: 설날이 1월 1일에서 며칠 뒤인지(2) + 윤달(1) + 달 크기(4)
  const T = '308096d49004ae3800a572850a4d4600d263400d952440d55430056a32009ad212095d40004ae296149b4800a4d3600d252551b294400b55340056a22212da410095d317095b500049b3800a4b275164b46006a93500ad423416b543002b6320095b222093740004972960c964700e4a3600ea52550da944005b534002b623312ae410092e307192d4900c953800d4a2661b4a4500b69350056d254055b430025d320092d212192b4000a952871a954700b4a3600b552650ad544004db340025b2331257420052b308152b490069538006aa27615aa4500ab535004b624414ae4300a5732005272130d263900d952970d55470056a36009ad265095d45004ae3300a4e2241a4d4100d253081aa94800b543700d6a27612da460095b350049b244149b4300a4b32a164b50006a539006d428616b548002b6360095b26509374500497340064b2230d4a4000ea53080da949005ad38002b6275126e460092e3500c962341c954200d4a3100da52120b55390056c287155b480025d370092d255192b4400a953300b4a223174a4000b553090ab549004ba3800a5b2750a57460052b3500a95244169542006aa3100ad52120ab540004b628614ae4700a5737005272650d264300d9333005aa223156a410096d30b095d49004ae3800a4d2761a4d4500d253400d522351b544200b6a310096d212095b400049b29714974700a4b3600b2525516a544006d43200ada';
  const DAY = 86400000, Z = '子丑寅卯辰巳午未申酉戌亥', G = '甲乙丙丁戊己庚辛壬癸';
  const num = (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / DAY);
  const ymd = n => { const t = new Date(n * DAY); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };
  const rec = y => { const s = T.substr((y - Y0) * 7, 7), leap = parseInt(s[2], 16), k = leap ? 13 : 12, b = parseInt(s.slice(3), 16); return { start: num(y, 1, 1) + +s.slice(0, 2), leap, sizes: Array.from({ length: k }, (_, i) => (b >> (k - 1 - i)) & 1 ? 30 : 29) }; };
  // 양력 날짜번호 → 한국 음력
  function lunar(n) {
    let y = ymd(n)[0]; if (y > Y1 + 1 || y < Y0) return null;
    if (y > Y1 || n < rec(y).start) y--;
    if (y < Y0) return null;
    const r = rec(y); let off = n - r.start;
    for (let i = 0; i < r.sizes.length; i++) {
      if (off < r.sizes[i]) { const leap = !!r.leap && i === r.leap; return { y, m: r.leap && i >= r.leap ? i : i + 1, d: off + 1, leap }; }
      off -= r.sizes[i];
    }
    return null;
  }
  // 한국 음력 → 양력 날짜번호 (없는 날짜면 null)
  function fromLunar(y, m, d, leap) {
    if (y < Y0 || y > Y1 || m < 1 || m > 12 || d < 1) return null;
    const r = rec(y); if (leap && r.leap !== m) return null;
    const i = leap ? m : (r.leap && m > r.leap ? m : m - 1);
    if (d > r.sizes[i]) return null;
    return r.start + r.sizes.slice(0, i).reduce((a, b) => a + b, 0) + d - 1;
  }
  const gz = n => { const i = (((n + 17) % 60) + 60) % 60; return G[i % 10] + Z[i % 12]; }; // 1970-01-01 = 辛巳

  // 팔괘를 아래·가운데·위 효 세 자리로 (1 = 양효)
  const GWAE = { 乾: [1, 1, 1], 兌: [1, 1, 0], 離: [1, 0, 1], 震: [1, 0, 0], 巽: [0, 1, 1], 坎: [0, 1, 0], 艮: [0, 0, 1], 坤: [0, 0, 0] };
  const ZG = { 子: '坎', 丑: '艮', 寅: '艮', 卯: '震', 辰: '巽', 巳: '巽', 午: '離', 未: '坤', 申: '坤', 酉: '兌', 戌: '乾', 亥: '乾' };
  // 본명괘: 남자는 1세 離에서 시작해 2세에 坤을 건너뛰고 바로 돌고, 여자는 1세 坎에서 시작해 거꾸로 돌며 8세에 艮을 건너뜁니다
  const RING = ['離', '坤', '兌', '乾', '坎', '艮', '震', '巽'];
  function base(age, sex) {
    if (sex === 'm') return RING[(age === 1 ? 0 : age) % 8];
    return RING[(((age < 8 ? 5 - age : 4 - age) % 8) + 8) % 8];
  }
  // 一上生氣 二中天宜 三下絶體 四中遊魂 五上禍害 六中福德 七下絶命 八中歸魂
  const STEP = [[2, '생기'], [1, '천의'], [0, '절체'], [1, '유혼'], [2, '화해'], [1, '복덕'], [0, '절명'], [1, '귀혼']];
  const INFO = {
    생기: { hj: '生氣', g: 2, d: '생기가 돋아 크게 길한 날' }, 천의: { hj: '天宜', g: 2, d: '하늘이 도와 몸과 일이 편안해지는 길한 날' }, 복덕: { hj: '福德', g: 2, d: '복과 덕이 따르는 크게 길한 날' },
    절체: { hj: '絶體', g: 1, d: '길하지도 흉하지도 않아 쓸 수 있는 날' }, 유혼: { hj: '遊魂', g: 1, d: '길하지도 흉하지도 않아 쓸 수 있는 날' }, 귀혼: { hj: '歸魂', g: 1, d: '큰 흉은 없으나 되도록 뒤로 미루는 날' },
    화해: { hj: '禍害', g: 0, d: '화가 따른다 하여 피하는 날' }, 절명: { hj: '絶命', g: 0, d: '크게 흉하여 피하는 날' }
  };
  function saenggi(age, sex, zhi) {
    const cur = [...GWAE[base(age, sex)]], tgt = GWAE[ZG[zhi]].join('');
    for (const [i, name] of STEP) { cur[i] ^= 1; if (cur.join('') === tgt) return name; }
  }

  const XIU = '角亢氐房心尾箕斗牛女虛危室壁奎婁胃昴畢觜參井鬼柳星張翼軫';
  const xiu = n => XIU[(((n + 7) % 28) + 28) % 28];
  const BOK = { 子: '虛', 丑: '斗', 寅: '室', 卯: '女', 辰: '箕', 巳: '房', 午: '角', 未: '張', 申: '鬼', 酉: '觜', 戌: '胃', 亥: '壁' };
  const bokdan = n => BOK[gz(n)[1]] === xiu(n);
  const son = d => { const k = d % 10; return k === 0 || k === 9 ? '' : ['동쪽', '남쪽', '서쪽', '북쪽'][(k - 1) >> 1]; };
  const ageOn = (birthN, n) => { const a = lunar(birthN), b = lunar(n); return a && b ? b.y - a.y + 1 : null; };
  const WD = '일월화수목금토';

  function day(people, n) {
    const l = lunar(n); if (!l) return null;
    const g = gz(n), [y, m, d] = ymd(n);
    const who = people.map(p => { const age = ageOn(p.n, n); return { label: p.label, age, k: age > 0 ? saenggi(age, p.sex, g[1]) : null }; });
    if (who.some(w => !w.k)) return null;
    return { n, y, m, d, wd: WD[new Date(n * DAY).getUTCDay()], gz: g, l, who, g: Math.min(...who.map(w => INFO[w.k].g)), bokdan: bokdan(n), son: son(l.d) };
  }
  // 시작일부터 훑어 좋은 날(2) · 쓸 수 있는 날(1) · 표시 없는 날을 가까운 순서로 모읍니다
  function find(people, from, want = 5) {
    const good = [], fair = [], clean = [];
    for (let n = from; n < from + 400; n++) {
      const x = day(people, n); if (!x) continue;
      if (x.g === 2) { if (good.length < want) good.push(x); else if (!x.bokdan && !x.son && clean.length < 3) clean.push(x); }
      else if (x.g === 1 && fair.length < want) fair.push(x);
      if (good.length >= want && fair.length >= want && clean.length >= 3) break;
    }
    const pen = x => (x.bokdan ? 2 : 0) + (x.son ? 1 : 0);
    good.sort((a, b) => pen(a) - pen(b) || a.n - b.n); fair.sort((a, b) => pen(a) - pen(b) || a.n - b.n);
    return { good, fair, clean };
  }
  return { num, ymd, lunar, fromLunar, gz, base, saenggi, INFO, xiu, bokdan, son, ageOn, day, find, Y0, Y1 };
})();
if (typeof module !== 'undefined') module.exports = Taegil;
