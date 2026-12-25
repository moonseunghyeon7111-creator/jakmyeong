// 소도운명 — 굿 택일 (생기복덕 · 복단일 · 손 있는 날), 이사방위, 그해 정보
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
  const son = d => d % 10 !== 0 && d % 10 !== 9; // 손 있는 날 (음력 끝자리 9·0은 손 없는 날)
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

  /* ---------- 이사방위 (구궁) ---------- */
  // 순서대로 1~9. g: 2 길 · 1 평 · 0 흉. 징파는 표마다 △·×가 달라 표시 없이 '피함 권함'으로만 둡니다
  const STAR = [null,
    { k: '천록', hj: '天祿', g: 2, d: '관록과 식록이 이른다' }, { k: '안손', hj: '眼損', g: 0, d: '안질과 손재수가 이른다' }, { k: '식신', hj: '食神', g: 2, d: '재수가 좋고 사업이 흥왕한다' },
    { k: '징파', hj: '徵破', g: 1, nomark: 1, d: '손재수 있고 사업이 잘 안된다' }, { k: '오귀', hj: '五鬼', g: 1, d: '질병과 상서롭지 못한 일이 생긴다' }, { k: '합식', hj: '合食', g: 2, d: '재물이 늘고 만사대길하다' },
    { k: '진귀', hj: '進鬼', g: 1, d: '질병과 손재가 이른다' }, { k: '관인', hj: '官印', g: 2, d: '관직을 얻거나 관직이 영전된다' }, { k: '퇴식', hj: '退食', g: 0, d: '재산이 점차 줄어든다' }];
  const GUNG = [null, '북', '서남', '동', '동남', '중앙', '서북', '서', '동북', '남'];
  const w9 = v => ((v - 1) % 9 + 9) % 9 + 1;
  // 가운데 별: 남자는 나이+2, 여자는 나이+1. 별은 중앙→서북→서→동북→남→북→서남→동→동남으로 돕니다. 몸진방은 가운데 별 번호의 궁입니다
  function isa(age, sex) {
    const c = w9(age + (sex === 'm' ? 2 : 1)), out = {};
    for (let p = 1; p <= 9; p++) out[GUNG[p]] = { ...STAR[w9(c + p - 5)], mom: p === c };
    return out;
  }

  /* ---------- 그해 정보 (연령표) ---------- */
  const NAP = '해중금 노중화 대림목 노방토 검봉금 산두화 간하수 성두토 백납금 양류목 천중수 옥상토 벽력화 송백목 장류수 사중금 산하화 평지목 벽상토 금박금 복등화 천하수 대역토 차천금 상자목 대계수 사중토 천상화 석류목 대해수'.split(' ');
  const yearGz = y => { const i = (((y - 4) % 60) + 60) % 60; return G[i % 10] + Z[i % 12]; };
  const napeum = g => { for (let i = 0; i < 60; i++) if (G[i % 10] + Z[i % 12] === g) return NAP[i >> 1]; return ''; };
  const ZD = { 子: '북', 丑: '동북', 寅: '동북', 卯: '동', 辰: '동남', 巳: '동남', 午: '남', 未: '서남', 申: '서남', 酉: '서', 戌: '서북', 亥: '서북' };
  // 삼살은 12지 세 칸(한 칸 30도)입니다. zs: 칸마다 방위와 나침반 각도
  const ZK = '자축인묘진사오미신유술해';
  const zBang = z => { const i = Z.indexOf(z), a = (i * 30 + 345) % 360; return { z, name: `${ZK[i]}(${z})방`, dir: ZD[z], deg: `${a}~${(a + 30) % 360}도` }; };
  const samsal = (dir, zs, deg) => ({ dir, deg, zs: [...zs].map(zBang) });
  const SAMSAL = { 남: samsal('남', '巳午未', '135~225도'), 서: samsal('서', '申酉戌', '225~315도'), 북: samsal('북', '亥子丑', '315~45도'), 동: samsal('동', '寅卯辰', '45~135도') };
  const pickZ = (z, m) => m[Object.keys(m).find(k => k.includes(z))];
  function yearDirs(y) {
    const z = yearGz(y)[1], i = Z.indexOf(z), at = k => Z[(i + k + 12) % 12];
    return [
      { k: '대장군', dir: pickZ(z, { 亥子丑: '서', 寅卯辰: '북', 巳午未: '동', 申酉戌: '남' }), d: '그쪽으로 집을 고치거나 크게 손대는 일을 꺼리는 방위' },
      { k: '삼살', ...SAMSAL[pickZ(z, { 申子辰: '남', 亥卯未: '서', 寅午戌: '북', 巳酉丑: '동' })], d: '이사와 큰일을 꺼리는 방위' },
      { k: '상문', dir: ZD[at(2)], z: at(2), d: '초상집 출입을 조심하는 방위' },
      { k: '조객', dir: ZD[at(-2)], z: at(-2), d: '문상과 병문안을 조심하는 방위' }];
  }
  const ageIn = (birthN, y) => { const a = lunar(birthN); return a ? y - a.y + 1 : null; };
  const newYear = y => y >= Y0 && y <= Y1 ? rec(y).start : null;

  return { STAR, GUNG, isa, yearGz, napeum, yearDirs, ageIn, newYear, num, ymd, lunar, fromLunar, gz, base, saenggi, INFO, xiu, bokdan, son, ageOn, day, find, Y0, Y1 };
})();
if (typeof module !== 'undefined') module.exports = Taegil;
