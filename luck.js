/* 소도운명 — 1년 신수 · 당사주 · 매화역수 (계산과 풀이 글) */
(function (root) {
  const GAN = '甲乙丙丁戊己庚辛壬癸', ZHI = '子丑寅卯辰巳午未申酉戌亥';
  const EL = ['木', '火', '土', '金', '水'];
  const ganEl = g => EL[Math.floor(GAN.indexOf(g) / 2)];
  const ganYang = g => GAN.indexOf(g) % 2 === 0;
  const ZHI_MAIN = '癸己甲乙戊丙丁己庚辛戊壬'; // 지지의 정기(본기)
  const TTI = { 子: '쥐', 丑: '소', 寅: '호랑이', 卯: '토끼', 辰: '용', 巳: '뱀', 午: '말', 未: '양', 申: '원숭이', 酉: '닭', 戌: '개', 亥: '돼지' };

  /* ---------- 십신 ---------- */
  function tenGod(me, other) {
    const a = EL.indexOf(ganEl(me)), b = EL.indexOf(ganEl(other)), same = ganYang(me) === ganYang(other);
    const d = (b - a + 5) % 5;
    return [['비견', '겁재'], ['식신', '상관'], ['편재', '정재'], ['편관', '정관'], ['편인', '정인']][d][same ? 0 : 1];
  }
  const TEN = {
    비견: { k: '독립·동료', g: '친구·동료·형제의 도움을 받아 스스로 일어서는 해입니다. 자기 사업이나 독립을 꾀하기 좋습니다.', b: '경쟁자가 늘고 고집이 세져 다툼이 생기기 쉽습니다. 돈을 빌려주거나 동업은 신중히 하십시오.' },
    겁재: { k: '경쟁·도전', g: '경쟁 속에서 오히려 힘이 붙어 큰 도전을 이겨 내는 해입니다.', b: '재물이 새어 나가기 쉽습니다. 보증, 투기, 무리한 투자는 피하십시오.' },
    식신: { k: '재능·풍요', g: '먹고 사는 일이 넉넉해지고 재능과 솜씨가 빛을 봅니다. 건강도 좋아지는 편입니다.', b: '편안함에 젖어 게을러지기 쉽고, 먹고 마시는 일로 건강을 해칠 수 있습니다.' },
    상관: { k: '표현·변화', g: '말솜씨와 재주로 이름을 알리고 새로운 길을 여는 해입니다.', b: '말 한마디로 윗사람과 부딪치기 쉽습니다. 직장 문제와 구설을 조심하십시오.' },
    편재: { k: '큰 재물·사업', g: '큰돈이 들어올 기회와 사업을 넓힐 기회가 옵니다. 활동이 넓어집니다.', b: '욕심이 커져 무리하기 쉽습니다. 투기와 큰 지출은 한 번 더 따져 보십시오.' },
    정재: { k: '안정 수입', g: '성실한 만큼 꼬박꼬박 재물이 모이는 해입니다. 저축과 살림이 안정됩니다.', b: '돈 걱정이 많아지고 지출이 늘 수 있으니 계획을 세워 쓰십시오.' },
    편관: { k: '책임·압박', g: '어려운 일을 맡아 해내며 권위와 지위가 올라가는 해입니다.', b: '압박과 스트레스가 커지고 건강·사고를 조심해야 합니다. 무리하지 마십시오.' },
    정관: { k: '명예·승진', g: '승진, 합격, 명예가 따르는 해입니다. 결혼과 좋은 인연도 기대할 수 있습니다.', b: '규칙과 책임에 묶여 답답할 수 있습니다. 원칙을 지키면 탈이 없습니다.' },
    편인: { k: '공부·특기', g: '특별한 공부나 기술, 영적인 일에서 깨달음을 얻는 해입니다.', b: '생각이 많아지고 계획이 자주 바뀝니다. 한 가지에 집중하십시오.' },
    정인: { k: '문서·도움', g: '문서, 계약, 시험, 집과 관련한 일이 잘 풀리고 어른의 도움을 받습니다.', b: '남에게 기대는 마음이 커질 수 있습니다. 스스로 움직여야 결실이 납니다.' },
  };

  /* ---------- 지지 관계 ---------- */
  const pairIn = (L, a, b) => L.some(p => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a));
  const YUKHAP = ['子丑', '寅亥', '卯戌', '辰酉', '巳申', '午未'], CHUNG = ['子午', '丑未', '寅申', '卯酉', '辰戌', '巳亥'];
  const WONJIN = ['子未', '丑午', '寅酉', '卯申', '辰亥', '巳戌'], SAMHAP = ['申子辰', '亥卯未', '寅午戌', '巳酉丑'];
  const HYUNG = ['寅巳', '巳申', '丑戌', '戌未', '子卯'];
  const ZANG = { 子: '癸', 丑: '癸辛己', 寅: '戊丙甲', 卯: '乙', 辰: '乙癸戊', 巳: '戊庚丙', 午: '丙己丁', 未: '丁乙己', 申: '戊壬庚', 酉: '辛', 戌: '辛丁戊', 亥: '戊甲壬' };
  const zhyung = (a, b) => pairIn(HYUNG, a, b);
  function zrel(a, b) {
    if (pairIn(CHUNG, a, b)) return '충';
    if (pairIn(YUKHAP, a, b)) return '육합';
    if (a !== b && SAMHAP.some(g => g.includes(a) && g.includes(b))) return '삼합';
    if (pairIn(WONJIN, a, b)) return '원진';
    return '';
  }
  // 삼재: 띠 묶음별 들·눌·날삼재
  const SAMJAE = { 申子辰: '寅卯辰', 亥卯未: '巳午未', 寅午戌: '申酉戌', 巳酉丑: '亥子丑' };
  function samjae(birthZ, yearZ) {
    const g = Object.keys(SAMJAE).find(k => k.includes(birthZ)); const yrs = SAMJAE[g]; const i = yrs.indexOf(yearZ);
    return i < 0 ? null : ['들삼재 (삼재가 들어오는 해)', '눌삼재 (삼재가 머무는 해)', '날삼재 (삼재가 나가는 해)'][i];
  }

  function favor(el, sj) {
    if (el === sj.yong) return 22; if (el === sj.hee) return 14; if (sj.lack.includes(el)) return 8;
    if (el === sj.gi) return -20; if (sj.much.includes(el)) return -8; return 0;
  }
  function scoreGZ(gz, sj) {
    const g = gz[0], z = gz[1], dz = sj.pillars[2].gz[1];
    let s = 55 + favor(ganEl(g), sj) * 0.9 + favor(ganEl(ZHI_MAIN[ZHI.indexOf(z)]), sj) * 1.1;
    const r = zrel(z, dz); if (r === '충') s -= 10; if (r === '육합' || r === '삼합') s += 7; if (r === '원진') s -= 5;
    return Math.max(8, Math.min(96, Math.round(s)));
  }
  const stars = s => s >= 80 ? 5 : s >= 66 ? 4 : s >= 50 ? 3 : s >= 36 ? 2 : 1;
  const GRADE = ['', '조심하는 때', '아쉬운 때', '보통인 때', '좋은 때', '아주 좋은 때'];

  /* ---------- 하루 일진 · 한 주 운세 ---------- */
  const HOUR_TXT = ['자시 23:30~01:30', '축시 01:30~03:30', '인시 03:30~05:30', '묘시 05:30~07:30', '진시 07:30~09:30', '사시 09:30~11:30', '오시 11:30~13:30', '미시 13:30~15:30', '신시 15:30~17:30', '유시 17:30~19:30', '술시 19:30~21:30', '해시 21:30~23:30'];
  function iljin(sj, L, y, m, d) {
    const sol = L.Solar.fromYmd(y, m, d), gz = sol.getLunar().getDayInGanZhi();
    const me = sj.pillars[2].gz[0], dz = sj.pillars[2].gz[1], yz = sj.pillars[0].gz[1];
    let s = scoreGZ(gz, sj); const notes = []; const r = zrel(gz[1], dz);
    if (r === '충') notes.push({ t: '일지를 충하는 날', d: '계획이 틀어지거나 가까운 사람과 부딪치기 쉽습니다. 큰 결정과 계약은 하루 미루십시오.', bad: 1 });
    if (zhyung(gz[1], dz)) { s -= 6; notes.push({ t: '일지를 형하는 날', d: '다치거나 말다툼하기 쉽습니다. 칼·운전·계단을 조심하고 말을 아끼십시오.', bad: 1 }); }
    if (r === '원진') notes.push({ t: '원진의 날', d: '괜히 서운하고 예민해지기 쉽습니다. 오해가 생기지 않게 말을 부드럽게 하십시오.', bad: 1 });
    if (r === '육합' || r === '삼합') notes.push({ t: '일지와 합하는 날', d: '사람과 잘 어울리고 약속·계약·만남이 순조롭습니다.' });
    if (yz !== dz && zrel(gz[1], yz) === '충') notes.push({ t: '부모 자리를 충하는 날', d: '부모님·윗사람과 관련된 일로 신경 쓸 일이 생기기 쉽습니다. 안부 전화를 드리십시오.', bad: 1 });
    const SAMx = ['寅巳申', '丑戌未'].find(t => t.includes(gz[1]) && [...t].every(c => sj.pillars.some(p => p.gz && p.gz[1] === c) || c === gz[1]));
    if (SAMx) { s -= 8; notes.push({ t: '삼형의 날', d: '사고·다툼·몸 탈이 나기 쉬운 날입니다. 무리한 일정과 위험한 일은 피하십시오.', bad: 1 }); }
    const hours = ZHI.split('').map((z, i) => ({ i, f: favor(ganEl(ZHI_MAIN[i]), sj) - (zrel(z, dz) === '충' ? 15 : 0) + (zrel(z, dz) === '육합' ? 4 : 0) }))
      .filter(h => h.f > 0).sort((a, b) => b.f - a.f).slice(0, 2).sort((a, b) => a.i - b.i).map(h => HOUR_TXT[h.i]);
    s = Math.max(8, Math.min(96, Math.round(s)));
    return { y, m, d, wd: '일월화수목금토'[sol.getWeek()], gz, tg: tenGod(me, gz[0]), tgZ: tenGod(me, ZHI_MAIN[ZHI.indexOf(gz[1])]), s, st: stars(s), notes, hours };
  }
  function week(sj, L, y, m, d) {
    const out = []; let sol = L.Solar.fromYmd(y, m, d);
    for (let i = 0; i < 7; i++) { const x = sol.next(i); out.push(iljin(sj, L, x.getYear(), x.getMonth(), x.getDay())); }
    return out;
  }

  /* ---------- 1년 신수 ---------- */
  function sinsu(sj, year, L) {
    const yl = L.Solar.fromYmd(year, 6, 1).getLunar(), ygz = yl.getYearInGanZhiExact();
    const me = sj.pillars[2].gz[0], g = ygz[0], z = ygz[1];
    const tgG = tenGod(me, g), tgZ = tenGod(me, ZHI_MAIN[ZHI.indexOf(z)]);
    let score = scoreGZ(ygz, sj);
    const fG = favor(ganEl(g), sj), fZ = favor(ganEl(ZHI_MAIN[ZHI.indexOf(z)]), sj);
    const rel = [];
    const dz = sj.pillars[2].gz[1], bz = sj.pillars[0].gz[1];
    const rd = zrel(z, dz), rb = zrel(z, bz);
    if (rd === '충') rel.push('올해 지지가 일지(나와 배우자 자리)를 충합니다. 이사·이직·이동 등 큰 변동이 생기기 쉽고, 부부 사이 다툼을 조심하십시오.');
    if (rd === '육합' || rd === '삼합') {
      const LH = { 子丑: '土', 寅亥: '木', 卯戌: '火', 辰酉: '金', 巳申: '水', 午未: '火' }, SH = { 申子辰: '水', 亥卯未: '木', 寅午戌: '火', 巳酉丑: '金' };
      const NZ = sj.pillars.filter(p => p.gz).map(p => p.gz[1]);
      const full = Object.keys(SH).find(t => t.includes(z) && [...t].every(c => c === z || NZ.includes(c)));
      const hel = full ? SH[full] : rd === '육합' ? LH[Object.keys(LH).find(k => k.includes(z) && k.includes(dz))] : SH[Object.keys(SH).find(t => t.includes(z) && t.includes(dz))];
      if (hel && favor(hel, sj) < 0) rel.push(`올해 지지가 일지와 합을 이루지만, 그 합이 나에게 부담인 ${hel} 기운${full ? `(${full} 삼합)` : ''}으로 뭉칩니다. 겉으로는 일이 엮이고 사람이 모여도 실속은 압박·지출·손해로 돌아오기 쉬우니 사업 자금과 보증을 특히 조심하십시오.`);
      else rel.push('올해 지지가 일지와 합을 이룹니다. 좋은 인연을 만나거나 가정에 화합과 경사가 있습니다.');
    }
    if (rd === '원진') rel.push('올해 지지가 일지와 원진입니다. 가까운 사람과 서운함이 쌓이지 않도록 대화를 자주 하십시오.');
    if (rb === '충' || (bz !== dz && zhyung(z, bz))) rel.push('올해 지지가 부모 자리(태어난 해)를 충·형합니다. 부모님·집안 어른의 건강에 큰 탈이 나거나 이별할 일이 생기기 쉬우니, 부모님 건강을 꼭 살피십시오.');
    if (zhyung(z, dz)) { score -= 6; rel.push('올해 지지가 일지(나와 배우자 자리)를 형합니다. 몸을 다치거나 수술할 일, 가족의 건강 문제가 생기기 쉽습니다. 운전·계단·칼 같은 안전과 건강검진을 챙기십시오.'); }
    { const mz = sj.pillars[1].gz[1]; if (mz !== dz && (zrel(z, mz) === '충' || zhyung(z, mz))) rel.push('올해 지지가 삶의 터전(월지)을 흔듭니다. 이사·이직·이민 같은 큰 이동이 생기기 쉬운 해입니다.'); }
    if (rb === '육합' || rb === '삼합') rel.push('띠와 올해가 합을 이루어 주변의 도움을 받기 쉽습니다.');
    const sj3 = samjae(bz, z);
    if (sj3) { score -= 10; for (let i = rel.length - 1; i >= 0; i--) if (/경사|도움을 받기 쉽/.test(rel[i])) rel.splice(i, 1); rel.push('삼재 기간이라 이동이 잦고, 자잘하게 다치거나 몸에 탈이 나기 쉽습니다. 큰일은 서두르지 말고 건강과 안전을 먼저 챙기십시오.'); }
    score = Math.max(5, Math.min(96, Math.round(score))); const good = score >= 55;
    const months = [];
    for (let i = 0; i < 12; i++) {
      const m = i + 2, yy = m > 12 ? year + 1 : year, mm = m > 12 ? m - 12 : m;
      const mgz = L.Solar.fromYmd(yy, mm, 15).getLunar().getMonthInGanZhiExact();
      const s = Math.round(scoreGZ(mgz, sj) * 0.75 + score * 0.25);
      const tg = tenGod(me, mgz[0]), r = zrel(mgz[1], dz);
      months.push({ n: i + 1, solar: `양력 ${mm}월`, gz: mgz, s, st: stars(s), tg, k: TEN[tg].k, note: r === '충' ? '변동·다툼 조심' : (r === '육합' || r === '삼합') ? '인연·화합' : r === '원진' ? '서운함 조심' : '' });
    }
    return { year, ygz, tti: TTI[z], tgG, tgZ, score, st: stars(score), grade: GRADE[stars(score)],
      themeG: (fG >= 0 ? TEN[tgG].g : TEN[tgG].b), themeZ: (fZ >= 0 ? TEN[tgZ].g : TEN[tgZ].b), good, rel, samjae: sj3, months };
  }

  /* ---------- 당사주 ---------- */
  const STARS = [
    ['천귀성', '貴', 2, '귀한 별', '총명하고 품위가 있어 윗사람의 도움과 명예가 따릅니다. 어디서나 대접받는 귀한 운입니다.'],
    ['천액성', '厄', 0, '액운의 별', '고생과 장애가 따르기 쉬우나, 참고 견디면 단단해져 뒤에 복이 옵니다. 건강과 사고를 조심하십시오.'],
    ['천권성', '權', 2, '권세의 별', '남을 이끄는 힘과 추진력이 있어 책임 있는 자리에 오릅니다. 권위와 명예가 따릅니다.'],
    ['천파성', '破', 0, '깨뜨림의 별', '변동과 이별, 재물 손해가 잦기 쉬우니 서두르지 말고 꾸준히 지켜 가는 것이 좋습니다.'],
    ['천간성', '奸', 1, '꾀의 별', '재치와 수완이 뛰어나 장사와 사업에 능합니다. 잔꾀보다 신용을 지키면 크게 됩니다.'],
    ['천문성', '文', 2, '학문의 별', '글과 공부, 예술에 재능이 있어 학문과 문서로 이름을 얻습니다.'],
    ['천복성', '福', 2, '복의 별', '타고난 복이 많아 의식주가 넉넉하고 재물이 따릅니다. 인복도 좋습니다.'],
    ['천역성', '驛', 1, '역마의 별', '이동과 여행, 해외와 인연이 깊습니다. 바쁘게 움직이는 가운데 기회를 잡습니다.'],
    ['천고성', '孤', 0, '고독의 별', '홀로 서는 힘은 강하나 외로움을 타기 쉽습니다. 종교·수행·전문 분야와 인연이 있습니다.'],
    ['천인성', '刃', 0, '칼날의 별', '결단력이 강해 기술·의료·군경 등에서 두각을 냅니다. 다툼과 다침을 조심하십시오.'],
    ['천예성', '藝', 2, '재주의 별', '손재주와 예능, 기술이 뛰어나 재주로 이름을 얻고 생활합니다.'],
    ['천수성', '壽', 2, '장수의 별', '몸이 건강하고 오래 살며 마음이 넉넉해 말년이 평안합니다.'],
  ];
  const PERIOD = [['초년운', '생년', '0~20세'], ['청년운', '생월', '20~40세'], ['중년운', '생일', '40~60세'], ['말년운', '생시', '60세 이후']];
  function dangsaju(lunarY, lunarM, lunarD, hourIdx) { // lunarY: 띠 지지 글자
    const p0 = ZHI.indexOf(lunarY), p1 = (p0 + lunarM - 1) % 12, p2 = (p1 + lunarD - 1) % 12;
    const ps = [p0, p1, p2]; if (hourIdx != null) ps.push((p2 + hourIdx) % 12);
    return ps.map((p, i) => ({ period: PERIOD[i], star: STARS[p] }));
  }

  /* ---------- 매화역수 ---------- */
  // 선천팔괘 수: 1乾 2兌 3離 4震 5巽 6坎 7艮 8坤, 효는 아래에서 위로 (1 양, 0 음)
  const TRI = {
    1: { n: '건', h: '乾', s: '하늘', el: '金', l: [1, 1, 1] }, 2: { n: '태', h: '兌', s: '연못', el: '金', l: [1, 1, 0] },
    3: { n: '리', h: '離', s: '불', el: '火', l: [1, 0, 1] }, 4: { n: '진', h: '震', s: '우레', el: '木', l: [1, 0, 0] },
    5: { n: '손', h: '巽', s: '바람', el: '木', l: [0, 1, 1] }, 6: { n: '감', h: '坎', s: '물', el: '水', l: [0, 1, 0] },
    7: { n: '간', h: '艮', s: '산', el: '土', l: [0, 0, 1] }, 8: { n: '곤', h: '坤', s: '땅', el: '土', l: [0, 0, 0] },
  };
  const triOf = l => +Object.keys(TRI).find(k => TRI[k].l.join('') === l.join(''));
  // [상괘, 하괘, 이름, 한자, 등급(2길 1평 0흉), 풀이]
  const HEX = [
    [1, 1, '중천건', '乾爲天', 2, '하늘처럼 굳세게 나아가면 크게 형통합니다. 다만 교만은 경계하십시오.'],
    [8, 8, '중지곤', '坤爲地', 2, '땅처럼 받아들이고 따르면 길합니다. 앞서기보다 뒤에서 돕는 것이 좋습니다.'],
    [6, 4, '수뢰둔', '水雷屯', 0, '일의 시작이라 어려움이 많습니다. 서두르지 말고 도와줄 사람을 구하십시오.'],
    [7, 6, '산수몽', '山水蒙', 1, '아직 어둡고 모르는 때입니다. 배우고 묻는 자세면 차츰 밝아집니다.'],
    [6, 1, '수천수', '水天需', 1, '기다릴 때입니다. 때가 오면 이루어지니 조급해하지 마십시오.'],
    [1, 6, '천수송', '天水訟', 0, '다툼과 소송의 기운입니다. 끝까지 싸우기보다 중간에서 화해하는 것이 좋습니다.'],
    [8, 6, '지수사', '地水師', 1, '무리를 이끄는 때입니다. 바른 명분과 믿을 만한 사람이 있어야 이깁니다.'],
    [6, 8, '수지비', '水地比', 2, '사람들과 가까이 화합하니 길합니다. 망설이면 기회를 놓칩니다.'],
    [5, 1, '풍천소축', '風天小畜', 1, '조금씩 쌓이는 때입니다. 큰일보다 작은 준비에 힘쓰십시오.'],
    [1, 2, '천택리', '天澤履', 1, '호랑이 꼬리를 밟듯 조심해서 나아가면 탈이 없습니다.'],
    [8, 1, '지천태', '地天泰', 2, '하늘과 땅이 통하는 태평한 때입니다. 하는 일이 순조롭습니다.'],
    [1, 8, '천지비', '天地否', 0, '위아래가 막혀 통하지 않는 때입니다. 참고 때를 기다리십시오.'],
    [1, 3, '천화동인', '天火同人', 2, '뜻이 같은 사람과 함께하면 크게 이룹니다.'],
    [3, 1, '화천대유', '火天大有', 2, '크게 가지는 때입니다. 재물과 성과가 풍성합니다.'],
    [8, 7, '지산겸', '地山謙', 2, '겸손하면 끝까지 길합니다. 낮출수록 높아집니다.'],
    [4, 8, '뇌지예', '雷地豫', 2, '기쁨이 오는 때입니다. 미리 준비하면 더 좋습니다.'],
    [2, 4, '택뢰수', '澤雷隨', 1, '때와 사람을 잘 따르면 길합니다. 고집을 버리십시오.'],
    [7, 5, '산풍고', '山風蠱', 0, '묵은 문제가 썩어 있는 때입니다. 바로잡으면 다시 살아납니다.'],
    [8, 2, '지택림', '地澤臨', 2, '좋은 일이 다가오는 때입니다. 적극적으로 나서십시오.'],
    [5, 8, '풍지관', '風地觀', 1, '나서기보다 살펴보는 때입니다. 상황을 잘 보고 움직이십시오.'],
    [3, 4, '화뢰서합', '火雷噬嗑', 1, '가로막은 것을 깨물어 없애야 통합니다. 분명하게 처리하십시오.'],
    [7, 3, '산화비', '山火賁', 1, '겉을 꾸미는 때입니다. 작은 일은 길하나 큰일은 실속을 보십시오.'],
    [7, 8, '산지박', '山地剝', 0, '깎여 나가는 때입니다. 움직이지 말고 지키십시오.'],
    [8, 4, '지뢰복', '地雷復', 2, '다시 돌아오고 회복되는 때입니다. 새로 시작하기 좋습니다.'],
    [1, 4, '천뢰무망', '天雷无妄', 1, '거짓 없이 바르게 하면 길하고, 욕심을 부리면 탈이 납니다.'],
    [7, 1, '산천대축', '山天大畜', 2, '크게 쌓는 때입니다. 실력과 재물을 모으면 큰일을 합니다.'],
    [7, 4, '산뢰이', '山雷頤', 1, '몸과 마음을 기르는 때입니다. 말과 먹는 것을 조심하십시오.'],
    [2, 5, '택풍대과', '澤風大過', 0, '짐이 너무 무거운 때입니다. 무리하지 말고 덜어내십시오.'],
    [6, 6, '중수감', '坎爲水', 0, '험한 일이 겹치는 때입니다. 믿음을 지키며 차분히 건너십시오.'],
    [3, 3, '중화리', '離爲火', 1, '밝게 빛나는 때입니다. 바른 사람에게 붙으면 길합니다.'],
    [2, 7, '택산함', '澤山咸', 2, '마음이 서로 통하는 때입니다. 인연과 혼사에 좋습니다.'],
    [4, 5, '뇌풍항', '雷風恒', 2, '변함없이 꾸준하면 길합니다. 하던 일을 지키십시오.'],
    [1, 7, '천산둔', '天山遯', 0, '물러설 때입니다. 한발 물러나야 몸을 지킵니다.'],
    [4, 1, '뇌천대장', '雷天大壯', 1, '기운이 크게 왕성합니다. 힘을 믿고 함부로 나서지는 마십시오.'],
    [3, 8, '화지진', '火地晉', 2, '해가 떠오르듯 나아가는 때입니다. 승진과 발전이 있습니다.'],
    [8, 3, '지화명이', '地火明夷', 0, '밝음이 가려진 때입니다. 드러내지 말고 속으로 지키십시오.'],
    [5, 3, '풍화가인', '風火家人', 2, '집안이 화목한 때입니다. 가정과 안을 먼저 챙기십시오.'],
    [3, 2, '화택규', '火澤睽', 0, '뜻이 서로 어긋나는 때입니다. 작은 일은 되나 큰일은 어렵습니다.'],
    [6, 7, '수산건', '水山蹇', 0, '앞에 험한 산과 물이 있는 때입니다. 도와줄 사람을 찾으십시오.'],
    [4, 6, '뇌수해', '雷水解', 2, '어려움이 풀리는 때입니다. 빨리 움직이면 길합니다.'],
    [7, 2, '산택손', '山澤損', 1, '덜어내는 때입니다. 지금 덜어내면 뒤에 더해집니다.'],
    [5, 4, '풍뢰익', '風雷益', 2, '더해지는 때입니다. 일을 벌이기 좋고 이익이 있습니다.'],
    [2, 1, '택천쾌', '澤天夬', 1, '결단할 때입니다. 분명하게 끊되 지나치지 마십시오.'],
    [1, 5, '천풍구', '天風姤', 1, '뜻밖의 만남이 있는 때입니다. 사람을 잘 가려 사귀십시오.'],
    [2, 8, '택지췌', '澤地萃', 2, '사람과 재물이 모이는 때입니다. 모임과 행사에 좋습니다.'],
    [8, 5, '지풍승', '地風升', 2, '차근차근 올라가는 때입니다. 승진과 성장이 있습니다.'],
    [2, 6, '택수곤', '澤水困', 0, '곤궁한 때입니다. 말보다 행동으로 견디면 벗어납니다.'],
    [6, 5, '수풍정', '水風井', 1, '우물처럼 변함없이 베푸는 때입니다. 기본을 지키십시오.'],
    [2, 3, '택화혁', '澤火革', 1, '바꾸어야 할 때입니다. 때가 무르익으면 변화가 길합니다.'],
    [3, 5, '화풍정', '火風鼎', 2, '새 솥을 거는 때입니다. 새로 세우고 자리 잡기 좋습니다.'],
    [4, 4, '중뢰진', '震爲雷', 1, '우레처럼 놀랄 일이 있으나, 침착하면 오히려 웃게 됩니다.'],
    [7, 7, '중산간', '艮爲山', 1, '멈출 때입니다. 움직이지 말고 제자리를 지키십시오.'],
    [5, 7, '풍산점', '風山漸', 2, '차례차례 나아가는 때입니다. 서두르지 않으면 이룹니다.'],
    [4, 2, '뇌택귀매', '雷澤歸妹', 0, '순서가 어긋나기 쉬운 때입니다. 일을 바르게 처리하십시오.'],
    [4, 3, '뇌화풍', '雷火豐', 2, '풍성한 때입니다. 가득 차면 기우니 나누십시오.'],
    [3, 7, '화산려', '火山旅', 1, '나그네처럼 떠도는 때입니다. 작은 일에 만족하십시오.'],
    [5, 5, '중풍손', '巽爲風', 1, '바람처럼 부드럽게 따르면 길합니다.'],
    [2, 2, '중택태', '兌爲澤', 2, '기쁜 일이 겹치는 때입니다. 말과 웃음으로 사람을 얻습니다.'],
    [5, 6, '풍수환', '風水渙', 1, '흩어지는 때입니다. 마음을 모으면 어려움이 풀립니다.'],
    [6, 2, '수택절', '水澤節', 1, '절제할 때입니다. 알맞게 줄이면 탈이 없습니다.'],
    [5, 2, '풍택중부', '風澤中孚', 2, '진심이 통하는 때입니다. 믿음으로 대하면 이룹니다.'],
    [4, 7, '뇌산소과', '雷山小過', 1, '작은 일은 되고 큰일은 안 되는 때입니다. 낮추십시오.'],
    [6, 3, '수화기제', '水火既濟', 1, '이미 이룬 때입니다. 이룬 뒤를 조심해야 오래갑니다.'],
    [3, 6, '화수미제', '火水未濟', 1, '아직 이루지 못한 때입니다. 끝까지 신중하면 이룹니다.'],
  ];
  const hexOf = (up, lo) => HEX.find(h => h[0] === up && h[1] === lo);
  const linesOf = (up, lo) => TRI[lo].l.concat(TRI[up].l);
  const mod = (n, m) => { const r = n % m; return r === 0 ? m : r; };
  function maehwa(upN, loN, moveN) {
    const up = mod(upN, 8), lo = mod(loN, 8), mv = mod(moveN, 6);
    const L0 = linesOf(up, lo);
    const hoLo = triOf([L0[1], L0[2], L0[3]]), hoUp = triOf([L0[2], L0[3], L0[4]]);
    const L2 = L0.slice(); L2[mv - 1] = 1 - L2[mv - 1];
    const bLo = triOf(L2.slice(0, 3)), bUp = triOf(L2.slice(3));
    const cheIsUp = mv <= 3; // 동효가 있는 괘가 용
    const che = cheIsUp ? up : lo, yong = cheIsUp ? lo : up;
    const ce = TRI[che].el, ye = TRI[yong].el;
    const gen = (a, b) => EL[(EL.indexOf(a) + 1) % 5] === b, ctl = (a, b) => EL[(EL.indexOf(a) + 2) % 5] === b;
    const relCY = (c, y) => c === y ? ['비화', 2, '체와 용이 같은 기운이라 순조롭고 길합니다.']
      : gen(y, c) ? ['용생체', 2, '일이 나를 도와주니 크게 길합니다. 뜻밖의 도움과 이익이 있습니다.']
      : ctl(c, y) ? ['체극용', 2, '내가 일을 다스리니 길합니다. 노력하면 뜻대로 됩니다.']
      : gen(c, y) ? ['체생용', 1, '내가 일에 힘을 쏟아야 하니 수고와 지출이 따릅니다. 작게 이룹니다.']
      : ['용극체', 0, '일이 나를 누르니 불리합니다. 무리하지 말고 때를 기다리십시오.'];
    const main = relCY(ce, ye);
    const sub = (u, l) => { const e1 = TRI[u].el, e2 = TRI[l].el; return [e1, e2].map(e => e === ce ? 1 : gen(e, ce) ? 2 : ctl(e, ce) ? 0 : 1).reduce((a, b) => a + b, 0); };
    const hoG = sub(hoUp, hoLo), bG = TRI[cheIsUp ? bLo : bUp] ? relCY(ce, TRI[cheIsUp ? bLo : bUp].el) : main;
    return { up, lo, mv, che: cheIsUp ? '상괘' : '하괘', cheT: TRI[che], yongT: TRI[yong], main,
      ben: { up, lo, L: L0, hex: hexOf(up, lo) }, ho: { up: hoUp, lo: hoLo, L: linesOf(hoUp, hoLo), hex: hexOf(hoUp, hoLo), g: hoG >= 3 ? 2 : hoG >= 2 ? 1 : 0 },
      byun: { up: bUp, lo: bLo, L: L2, hex: hexOf(bUp, bLo), rel: bG } };
  }

  /* ---------- 특별 신호 ---------- */
  const GWIMUN = ['子酉', '丑午', '寅未', '卯申', '辰亥', '巳戌'];
  const GANCHUNG = ['甲庚', '乙辛', '丙壬', '丁癸'];
  const HWAGAE = { 寅: '戌', 午: '戌', 戌: '戌', 申: '辰', 子: '辰', 辰: '辰', 巳: '丑', 酉: '丑', 丑: '丑', 亥: '未', 卯: '未', 未: '未' };
  const elIdx = e => EL.indexOf(e);
  function natalSignals(sj) {
    const P = sj.pillars.filter(p => p.gz), Z = P.map(p => p.gz[1]), me = sj.pillars[2].gz[0], dz = sj.pillars[2].gz[1];
    const out = [];
    const inEl = EL[(elIdx(ganEl(me)) + 4) % 5], noIn = sj.cnt[inEl] === 0;
    if (sj.gwanCnt >= 3) out.push({ k: '칠살이 강한 사주', hard: '나를 누르는 기운(편관·칠살)이 셋 이상으로 강합니다. 젊어서 시련과 압박을 크게 겪으며 단련되고, 영적으로 몹시 민감해 신병이나 종교·수행과의 깊은 인연으로 나타나기 쉽습니다. 군인·경찰·경비·보안처럼 규율 있는 일과도 잘 맞으며, 이 기운을 다스리면 남을 지키고 이끄는 힘이 됩니다.' + (noIn ? ' 다만 이 압박을 받아 줄 기운(인성)이 없어 마음의 짐을 풀 곳이 부족하니, 불안·우울·공황에 약할 수 있습니다. 밤낮이 바뀌는 생활을 피하고 마음을 털어놓을 사람을 곁에 두십시오.' : ''), soft: '나를 단련시키는 기운이 강한 사주입니다. 젊어서 시련을 겪으며 단단해지고, 영적인 감각이 뛰어나 종교나 수행과 인연이 깊습니다.' });
    const WHEN = ['어려서부터', '청년기에', '평생, 특히 중년에', '말년에'], POS = ['년지', '월지', '일지', '시지'];
    const at = test => sj.pillars.map((p, i) => p.gz && test(p.gz[1], i) ? i : -1).filter(i => i >= 0);
    const hg = new Set([HWAGAE[sj.pillars[0].gz[1]], HWAGAE[dz]]);
    const hgAt = at((z, i) => hg.has(z) && !(i === 0 && HWAGAE[z] === z && !Z.slice(1).includes(z)));
    if (hgAt.length) out.push({ k: '화개살(華蓋)', hard: `화개살(${hgAt.map(i => POS[i]).join('·')})이 있어 종교·철학·예술과 인연이 깊습니다. ${hgAt.map(i => WHEN[i]).join(', ')} 홀로 깊이 파고들며 세속보다 정신세계에서 길을 찾는 경우가 많습니다.`, soft: '종교·철학·예술과 인연이 깊고, 마음공부에서 길을 찾는 사주입니다.' });
    const tmAt = at(z => z === '戌' || z === '亥');
    if (tmAt.length) out.push({ k: '천문성(天門星)', hard: `천문성(${tmAt.map(i => POS[i] + ' ' + sj.pillars[i].gz[1]).join('·')})이 있어 영적 감각이 뛰어나고 기도·종교·명상과 인연이 깊습니다. ${tmAt.map(i => WHEN[i]).join(', ')} 영적인 일에 마음이 끌리고, 그 길에서 마음의 평안을 얻습니다.`, soft: `영적 감각이 뛰어나 ${tmAt.map(i => WHEN[i]).join(', ')} 기도나 마음공부에서 평안을 얻는 사주입니다.` });
    const gm = []; for (let i = 0; i < Z.length; i++) for (let j = i + 1; j < Z.length; j++) if (pairIn(GWIMUN, Z[i], Z[j])) gm.push(Z[i] + Z[j]);
    if (gm.length) out.push({ k: '귀문관살(鬼門關煞)', hard: `귀문관살(${gm.join(', ')})이 있어 직감과 영감이 뛰어나고 몹시 예민합니다. 신기(神氣)와 연관이 깊으며, 마음이 지치면 불면·신경 쇠약으로 나타나기 쉽습니다.`, soft: '직감과 영감이 뛰어나고 감수성이 예민한 사주입니다. 마음의 휴식을 꼭 챙기십시오.' });
    [[1, '월간', '청년기'], [3, '시간', '말년']].forEach(([i, nm, when]) => { const p = sj.pillars[i]; if (p.gz && pairIn(GANCHUNG, me, p.gz[0])) out.push({ k: `일간 충 (${nm})`, hard: `${nm} ${p.gz[0]}이(가) 일간 ${me}을(를) 정면으로 충합니다. ${when}에 삶을 뒤흔드는 큰 변화나 충격을 겪기 쉽습니다.`, soft: `${when}에 삶의 방향이 크게 바뀌는 변화가 있기 쉽습니다.` }); });
    Z.forEach((z, i) => { if (i === 2) return; const r = zrel(z, dz); if (r === '충' || r === '원진') out.push({ k: `배우자 자리 ${r}`, hard: `일지(배우자 자리) ${dz}가 ${['년지', '월지', '', '시지'][i]} ${z}와 ${r}입니다. 부부 사이에 갈등이 생기기 쉬우니 서로 이해하려는 노력이 특히 필요합니다.`, soft: '부부 사이에 서로를 이해하려는 노력이 특히 필요한 사주입니다.' }); });
    if (noIn) out.push({ k: '어머니 별(인성)이 없는 사주', hard: `어머니와 도움의 별인 인성(${inEl})이 사주에 하나도 없습니다. 어머니와 일찍 떨어지거나 어머니의 건강·삶을 걱정할 일이 많기 쉽고, 어려서부터 기댈 곳 없이 스스로 버텨야 하는 일이 많습니다. 공부·자격증·좋은 스승처럼 나를 받쳐 줄 것을 일부러 곁에 두면 좋습니다.`, soft: '스스로 버티는 힘이 강한 사주입니다. 공부와 좋은 스승처럼 나를 받쳐 줄 것을 곁에 두면 좋습니다.' });
    const pc = [0, 1].filter(i => { if (!sj.pillars[i].gz) return false; const t = tenGod(sj.pillars[2].gz[0], sj.pillars[i].gz[0]); return t === '편관' || (t === '정관' && !sj.strong); });
    if (pc.length) out.push({ k: '부모 자리에 관살', hard: `부모 자리(${pc.map(i => ['년주', '월주'][i]).join('·')})에 나를 누르는 기운(관살)이 앉아 있습니다. 부모님이나 윗사람이 엄하거나 기대가 커서 어려서부터 부딪치기 쉽고, 특히 엄했던 쪽(흔히 아버지)에 대한 원망과 그리움이 섞인 애증이 오래 남기 쉽습니다. 부모와 적당히 거리를 두고 스스로 서면 오히려 마음이 편해지는 사주입니다.`, soft: '부모님의 기대와 엄함 속에서 자라, 스스로 서면서 더 단단해지는 사주입니다.' });
    const YM = { 申: '寅', 子: '寅', 辰: '寅', 寅: '申', 午: '申', 戌: '申', 巳: '亥', 酉: '亥', 丑: '亥', 亥: '巳', 卯: '巳', 未: '巳' };
    const ym = new Set([YM[sj.pillars[0].gz[1]], YM[dz]]); const ymAt = at((z, i) => ym.has(z) && i !== 2 || (i === 2 && YM[sj.pillars[0].gz[1]] === z));
    if (ymAt.length) out.push({ k: '역마살(驛馬)', hard: `역마살(${ymAt.map(i => POS[i]).join('·')})이 있어 한곳에 머물기보다 움직이며 사는 기운이 있습니다. 운전·운송·출장·무역·외근처럼 이동이 많은 일과 인연이 깊고, 이사나 해외와의 인연도 잦은 편입니다.`, soft: '움직이며 일하는 기운이 있어 이동이 많은 일과 잘 맞습니다.' });
    const SAM3 = ['寅巳申', '丑戌未'].filter(t => [...t].every(c => Z.includes(c)));
    if (SAM3.length) out.push({ k: '삼형살(三刑殺)', hard: `${SAM3.join('·')} 세 글자가 모두 있어 서로 해치는 기운이 가장 강한 삼형살이 완성된 사주입니다. 삶의 굴곡이 크고, 큰 병·수술·사고·송사나 신병 같은 시련을 겪기 쉽습니다. 이 기운을 다루는 의료·법·군경·종교의 길과 인연이 깊으며, 대운에서 이 글자를 다시 건드리는 시기를 특히 조심해야 합니다.`, soft: '굴곡을 이겨 내며 강해지는 사주입니다. 몸과 마음을 늘 살피십시오.' });
    if (sj.gender === 'f' && spouseWeak(sj)) { const gw = EL[(elIdx(ganEl(me)) + 3) % 5]; out.push({ k: '남편 인연이 약한 사주', hard: `남편의 별인 관성(${gw})은 ${sj.cnt[gw] ? '하나뿐인데' : '없는데'} 나와 같은 기운(비겁)이 많아, 한 남편을 여럿이 나누는 형상입니다. 남편이 밖으로 돌거나 외도로 속을 썩이기 쉽고, 늦게 결혼하거나 혼자 지내는 경우도 있습니다. 생활력이 강해 집안 경제를 내가 끌고 가기 쉬우니 내 재산과 일은 스스로 지키십시오.`, soft: '생활력이 강해 집안을 이끄는 사주입니다. 내 재산과 일은 스스로 지키십시오.' }); }
    if (sj.gender === 'm' && spouseWeak(sj)) { const i = elIdx(ganEl(me)), jae = EL[(i + 2) % 5]; out.push({ k: '배우자 인연이 늦거나 약한 사주', hard: `아내의 별인 재성(${jae})이 ${sj.cnt[jae] ? '하나뿐인데 나를 누르는 기운(관살)을 키우는 데 기운을 빼앗겨' : '사주에 없어'} 배우자 인연이 늦거나 약한 사주입니다. 늦게 결혼하거나 혼자 지내는 기간이 길기 쉽고, 결혼해도 서로 기대기 어려워 각자의 몫을 지키는 관계가 편합니다. 서두르기보다 마음이 맞는 사람을 천천히 살피십시오.`, soft: '인연을 서두르기보다 천천히 살필수록 좋은 사주입니다.' }); }
    if (gwanMix(sj)) out.push({ k: '관살혼잡 (남편 인연)', hard: '남편의 별이 정관과 편관으로 섞여 있습니다(관살혼잡). 남편 인연이 한 번에 순탄하기 어렵고, 남편의 건강이나 떨어져 지냄 같은 큰 변화를 겪기 쉬운 사주입니다. 남편의 건강을 늘 살피고, 스스로 설 수 있는 힘을 길러 두면 좋습니다.', soft: '부부가 서로의 건강과 마음을 특히 잘 챙겨야 하는 사주입니다. 스스로 설 수 있는 힘을 길러 두면 좋습니다.' });
    const cb = childBond(sj), star = `자녀의 별(${sj.gender === 'f' ? '여자는 식상' : '남자는 관성'}, ${childEl(sj)})`;
    if (cb && cb.lv === 'none') out.push({ k: '자녀 인연이 약한 사주', hard: `${star}이 ${cb.why} 자녀 인연이 약한 사주입니다. 자녀를 두기 어렵거나 늦게·적게 두기 쉽고, 두더라도 떨어져 살거나 마음이 잘 통하지 않아 자녀 덕(효도·도움)을 보기 어렵습니다. 대신 제자·후배·아랫사람을 기르고 돕는 일에서 큰 보람을 찾으며, 노후는 스스로 준비해 두시면 좋습니다.`, soft: '아랫사람을 기르고 돕는 일에서 큰 보람을 찾는 사주입니다. 노후는 스스로 준비해 두시면 든든합니다.' });
    if (cb && cb.lv === 'deok') out.push({ k: '자녀 덕이 약한 사주', hard: `${star}이 ${cb.why} 자녀는 두지만 자녀 덕이 약한 사주입니다. 자녀가 일찍 독립하거나 멀리 떨어져 살기 쉽고, 마음이 잘 통하지 않거나 자녀 걱정이 따르기 쉽습니다. 말년에 자녀의 효도와 도움을 크게 기대하기 어려우니, 노후는 스스로 준비해 두시면 좋습니다.`, soft: '자녀가 일찍 독립해 각자의 삶을 사는 사주입니다. 자녀에게 기대기보다 노후를 스스로 준비해 두시면 든든합니다.' });
    return out;
  }
  // 여자 사주: 천간과 지지 본기에 정관·편관이 함께 있으면 관살혼잡
  function gwanMix(sj) {
    if (sj.gender !== 'f') return false;
    const me = sj.pillars[2].gz[0], tg = new Set();
    sj.pillars.forEach((p, i) => { if (!p.gz) return; if (i !== 2) tg.add(tenGod(me, p.gz[0])); tg.add(tenGod(me, ZHI_MAIN[ZHI.indexOf(p.gz[1])])); });
    return tg.has('정관') && tg.has('편관');
  }
  // 남자 배우자 인연: 아내의 별(재성)이 없거나, 하나뿐인데 관살이 셋 이상이면 늦거나 약함
  function spouseWeak(sj) {
    if (!sj || !sj.gender) return false;
    const i = elIdx(ganEl(sj.pillars[2].gz[0])), jae = EL[(i + 2) % 5], gw = EL[(i + 3) % 5];
    if (sj.gender === 'f') return sj.cnt[EL[i]] >= 3 && sj.cnt[gw] <= 1; // 여자: 비겁이 많고 남편 별이 하나 이하
    return sj.cnt[jae] === 0 || (sj.cnt[jae] <= 1 && sj.cnt[gw] >= 3);
  }
  /* 자녀 인연: 여자 = 식상, 남자 = 관성 */
  function childEl(sj) { const i = elIdx(ganEl(sj.pillars[2].gz[0])); return sj.gender === 'f' ? EL[(i + 1) % 5] : sj.gender === 'm' ? EL[(i + 3) % 5] : null; }
  // 자녀 인연 단계: 'none' 인연 약함 / 'deok' 자녀는 두나 덕이 약함 / null 보통
  function childBond(sj) {
    const ce = childEl(sj); if (!ce) return null;
    const killer = EL[(elIdx(ce) + 3) % 5];
    if (sj.pillars[1].gz && ganEl(ZHI_MAIN[ZHI.indexOf(sj.pillars[1].gz[1])]) === ce) return null; // 태어난 달(월지)에 있으면 힘이 셈(득령)
    if (sj.cnt[ce] >= 1 && sj.cnt[ce] <= 1 && sj.cnt[killer] >= 3) return { lv: 'none', why: '하나뿐인데 다른 기운에 눌려 있어' };
    if (sj.cnt[ce] > 0) return null;
    let come = false;
    if (sj.daeun && sj.daeun.list) { const by = sj.solar[0]; come = sj.daeun.list.some(d => { const a = d.y - by; return a + 9 >= 15 && a <= 45 && (ganEl(d.gz[0]) === ce || [...ZANG[d.gz[1]]].some(g => ganEl(g) === ce)); }); }
    return come ? { lv: 'deok', why: '사주에는 없고 운에서만 들어와' } : { lv: 'none', why: '없고 운에서도 잘 들어오지 않아' };
  }
  function childWeak(sj) { const b = childBond(sj); return b && b.lv === 'none' ? b.why : null; }
  const isChildStar = (gender, tg) => gender === 'f' ? ['식신', '상관'].includes(tg) : gender === 'm' ? ['편관', '정관'].includes(tg) : false;
  function childMode(sj, tg) { if (!sj || !sj.gender) return 'mix'; const b = childBond(sj); if (b && b.lv === 'none') return 'none'; if (tg && !isChildStar(sj.gender, tg)) return 'none'; return b ? 'deok' : 'keep'; }
  // 대운 점수 = 기본 점수 + 사건 신호 감점
  function daeunEval(sj, gz, age) {
    const kid = age != null && age < 20;
    const me = sj.pillars[2].gz[0], meEl = ganEl(me), dz = sj.pillars[2].gz[1], Z = sj.pillars.filter(p => p.gz).map(p => p.gz[1]);
    let s = scoreGZ(gz, sj); const sig = []; const s0 = s;
    const gwanEl = EL[(elIdx(meEl) + 3) % 5];
    if (ganEl(gz[0]) === gwanEl && sj.gwanCnt >= 3) { s -= 8; sig.push(kid ? { hard: '누르는 기운(관살)이 더해져 잔병치레가 잦거나 엄한 환경에서 마음고생을 하기 쉽습니다. 아이의 건강과 마음을 잘 살펴야 합니다.', soft: '건강과 마음을 잘 보살펴야 하는 시기입니다.' } : { hard: '누르는 기운(관살)이 더해져 시련과 압박이 커집니다. 건강과 신병을 조심해야 합니다.', soft: '책임과 부담이 커지는 시기입니다. 건강을 잘 챙기십시오.' }); }
    const r = zrel(gz[1], dz);
    if (kid) {
      const meI = elIdx(meEl), who = new Set();
      sj.pillars.forEach((p, i) => { if (!p.gz || (zrel(gz[1], p.gz[1]) !== '충' && !zhyung(gz[1], p.gz[1]))) return; const e = ganEl(ZHI_MAIN[ZHI.indexOf(p.gz[1])]); if (e === EL[(meI + 2) % 5]) who.add('아버지'); if (e === EL[(meI + 4) % 5]) who.add('어머니'); });
      const hitAny = sj.pillars.some(p => p.gz && (zrel(gz[1], p.gz[1]) === '충' || zhyung(gz[1], p.gz[1])));
      if (hitAny && r !== '충') { s -= 4; sig.push({ hard: `이사·이민 같은 큰 이동이나 집안의 변화가 생기기 쉽습니다.${who.size ? ` 특히 ${[...who].join('·')}와의 인연에 큰 변화(떨어져 지냄·이별·사별)가 생기기 쉬우니 마음을 써야 합니다.` : ' 부모님과 떨어져 지내거나 다른 어른의 손에 자라는 경우도 있습니다.'}`, soft: '집안에 이사나 큰 변화가 있는 시기입니다.' }); }
      if (r === '충') { s -= 6; sig.push({ hard: `가정 자리(일지)를 충하여 이사·이민 같은 큰 이동이나 가족과의 이별이 생기기 쉽습니다.${who.size ? ` 특히 ${[...who].join('·')}와의 인연에 큰 변화(떨어져 지냄·이별·사별)가 생기기 쉽습니다.` : ''}`, soft: '집안에 이사나 큰 변화가 있는 시기입니다.' }); }
    }
    if (!kid && r === '충') { s -= 6; sig.push({ hard: '배우자 자리를 충하여 이사·이별·부부 갈등 같은 큰 변동이 생기기 쉽습니다.', soft: '가정과 생활에 변화가 많은 시기입니다.' }); }
    if (r === '원진') { s -= 6; sig.push(kid ? { hard: '일지(가정 자리)와 원진이라 부모님이나 가족과 서운함이 쌓이고, 마음 둘 곳을 찾아 외로움을 타기 쉽습니다.', soft: '가족과 마음을 많이 나누어야 하는 시기입니다.' } : { hard: (spouseWeak(sj) ? '배우자 자리와 원진이라 이성·배우자와의 관계에 이유 모를 서운함과 엇갈림이 쌓이기 쉽습니다.' : '배우자 자리와 원진이라 부부 사이에 이유 모를 서운함과 갈등이 쌓이기 쉽습니다.') + '', soft: '가까운 사이일수록 대화를 자주 나누어야 할 시기입니다.' }); }
    if (!kid) {
      const meI = elIdx(meEl), jaeEl = EL[(meI + 2) % 5], tgS = tenGod(me, gz[0]);
      const hy = zhyung(gz[1], dz);
      if (hy) { s -= 6; sig.push({ hard: '일지(나와 배우자의 자리)를 형(刑)하여 본인이나 배우자의 몸에 탈이 나거나 수술·다치는 일이 생기기 쉽고, 부부 사이도 날카로워지기 쉽습니다.', soft: '나와 가족의 건강을 잘 살펴야 하는 시기입니다.' }); }
      const yz = sj.pillars[0].gz[1];
      if (yz !== dz && (zrel(gz[1], yz) === '충' || zhyung(gz[1], yz))) { s -= 3; sig.push({ hard: '부모 자리(년지)를 충·형하는 운이라 부모님의 건강에 큰 탈이 나거나 부모님과 이별할 일이 생기기 쉽고, 부모님을 모시는 책임이 내게 오기 쉽습니다. 부모님 건강검진을 꼭 챙기십시오.', soft: '부모님의 건강을 특히 잘 살펴야 하는 시기입니다.' }); }
      const mz = sj.pillars[1].gz[1];
      if (mz !== dz && (zrel(gz[1], mz) === '충' || zhyung(gz[1], mz))) { s -= 2; sig.push({ hard: '삶의 터전(월지)이 움직여 이사·이민·직장 이동 같은 큰 이동이 생기기 쉽습니다.', soft: '이사나 이동 같은 큰 변화가 있기 쉬운 시기입니다.' }); }
      if ((tgS === '겁재' || tgS === '비견') && sj.cnt[jaeEl] >= 1) { s -= tgS === '겁재' ? 12 : 4; sig.push({ hard: tgS === '겁재' ? '겁재(재물을 빼앗는 기운)가 들어와 동업·보증·돈거래로 재물을 잃고 빚이 늘기 쉽습니다. 큰돈은 남과 섞지 말고 혼자 관리하십시오.' : '나와 같은 기운이 들어와 동업이나 돈거래에서 손해를 보기 쉽습니다. 계약은 꼼꼼히 하십시오.', soft: '동업이나 돈거래는 특히 신중해야 하는 시기입니다.' }); }
      if (sj.gender === 'f' && (tgS === '겁재' || tgS === '비견' || tgS === '상관') && (hy || r === '충')) { s -= 8; sig.push({ hard: '여자에게 이 운은 남편의 자리를 흔듭니다. 남편의 건강과 인연에 큰 변화가 오기 쉬우니 남편의 몸을 특히 잘 살피십시오.', soft: '배우자의 건강을 특히 잘 챙겨야 하는 시기입니다.' }); }
    }
    { const tg0 = tenGod(me, gz[0]);
      if (!sj.strong && (tg0 === '식신' || tg0 === '상관') && sj.gwanCnt >= 3) { s -= sj.label === '신약' ? 6 : 3; sig.push({ hard: kid ? '나를 누르던 기운(칠살)을 식신·상관이 눌러 주는 운이라, 엄한 환경에 맞서 자기 목소리를 내기 시작합니다. 다만 몸과 마음은 고될 수 있습니다.' : '나를 누르던 기운(칠살)을 식신·상관이 눌러 주는 운(제살)이라, 부모·윗사람·조직의 압박에서 벗어나 독립하며 숨통이 트이기 쉽습니다. 다만 기운이 많이 쓰이니 몸은 고될 수 있어 건강을 챙기십시오.', soft: '압박에서 벗어나 내 길을 찾아가는 시기입니다. 건강은 챙기십시오.' }); }
      else if (!sj.strong && (tg0 === '식신' || tg0 === '상관')) { s -= sj.label === '신약' ? 12 : 6; sig.push(kid ? { hard: '약한 기운이 밖으로 많이 빠져나가는 운이라 몸과 마음이 쉽게 지치고, 환경이 거칠어 마음고생을 하기 쉽습니다. 아이를 따뜻하게 지켜 주어야 합니다.', soft: '몸과 마음을 따뜻하게 보살펴야 하는 시기입니다.' } : { hard: '약한 기운이 밖으로 많이 빠져나가는 운이라 몸과 마음이 쉽게 지칩니다. 무리하면 큰 병이나 수술로 이어지기 쉬우니 건강을 먼저 챙기십시오.', soft: '무리하지 말고 건강을 먼저 챙겨야 하는 시기입니다.' }); }
      if (!kid && !sj.strong && tg0 === '편재') sig.push({ hard: '힘이 약한 데 큰돈의 기운이 들어와, 투기·도박·경마·복권 같은 한탕에 기대기 쉽습니다. 땀 흘려 버는 돈만 믿으십시오.', soft: '큰돈 욕심을 내려놓고 꾸준한 수입을 지켜야 하는 시기입니다.', bad: 1 }); }
    { const NZ = sj.pillars.filter(p => p.gz).map(p => p.gz[1]);
      const hit = ['寅巳申', '丑戌未'].find(t => t.includes(gz[1]) && [...t].every(c => NZ.includes(c) || c === gz[1]));
      if (hit) { s -= 18; sig.push(kid ? { hard: `대운이 ${hit} 삼형을 이루어 집안에 큰 시련이 닥치기 쉽습니다. 부모님과의 이별, 큰 병이나 사고로 어린 마음에 깊은 상처가 남기 쉬우니 곁에서 잘 지켜 주어야 합니다.`, soft: '아이를 곁에서 각별히 지켜 주어야 하는 시기입니다.' } : { hard: `대운이 ${hit} 삼형을 이루어 일생에서 손꼽히는 큰 시련이 오기 쉽습니다. 큰 병·수술·사고, 가족과의 이별, 송사, 신병 같은 일이 생기기 쉬우니 건강검진과 안전을 특히 챙기십시오.`, soft: '몸과 안전을 각별히 챙겨야 하는 시기입니다.' }); } }
    const grp = SAMHAP.find(g => g.includes(gz[1]));
    const meet = grp ? [...new Set(Z.concat(gz[1]).filter(z => grp.includes(z)))].length : 0;
    const grpEl = grp ? { 申子辰: '水', 亥卯未: '木', 寅午戌: '火', 巳酉丑: '金' }[grp] : null;
    if (meet >= 3 && grpEl === meEl) { s -= 12; sig.push(kid ? { hard: '나와 같은 기운(비겁)이 크게 뭉쳐 형제·친구와 경쟁이 많고, 집안 형편이 어려워지거나 아버지와 인연이 약해지기 쉽습니다.', soft: '형제·친구와 부딪치기 쉽고 집안 형편에 마음을 써야 하는 시기입니다.' } : { hard: sj.gender === 'f' ? '나와 같은 기운(비겁)이 크게 뭉쳐 경쟁자가 늘고 재물이 흩어지기 쉽습니다. 남편을 두고 경쟁하는 사람이 생기거나 남편과의 인연이 흔들리기 쉬우니 부부 사이를 잘 살펴야 합니다.' : '나와 같은 기운(비겁)이 크게 뭉쳐 재물과 아내를 두고 다투는 형국(군겁쟁재)입니다. 재물 손실이나 부부 이별을 조심해야 합니다.', soft: '주변에 경쟁이 많아지고 재물 관리에 특히 신경 써야 할 시기입니다.' }); }
    if (meet >= 3 && grpEl === EL[(elIdx(meEl) + 3) % 5]) { s -= 8; sig.push(kid ? { hard: '나를 누르는 기운이 크게 뭉쳐 몸이 약하거나 집안의 엄한 분위기로 힘든 시절을 보내기 쉽습니다.', soft: '건강과 마음을 잘 보살펴야 하는 시기입니다.' } : { hard: '나를 누르는 기운이 크게 뭉쳐 큰 압박과 시련이 옵니다.', soft: '큰 책임을 감당해야 하는 시기입니다.' }); }
    if (ganEl(gz[0]) === sj.yong && sig.length) sig.push({ hard: `다만 천간에 용신(${sj.yong})이 들어와 시련을 이겨 낼 길도 함께 열립니다.`, soft: '어려움 속에서도 이겨 낼 길이 열립니다.' });
    if (s0 - s >= 18) s = Math.min(s, 50);
    for (let i = sig.length - 1; i >= 0; i--) if (sig[i].bad && s >= 55) sig.splice(i, 1); // 큰 사건 신호가 겹치면 좋은 기운이어도 힘든 시기로 봅니다
    return { s: Math.max(5, Math.min(96, Math.round(s))), sig };
  }
  root.Luck = { iljin, week, spouseWeak, childBond, childWeak, childMode, isChildStar, natalSignals, daeunEval, favor, scoreGZ, ZHI_MAIN, ganEl, tenGod, TEN, zrel, samjae, sinsu, STARS, PERIOD, dangsaju, TRI, HEX, maehwa, TTI, stars };
})(typeof window !== "undefined" ? window : globalThis);
