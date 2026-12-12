/* 소도 이름감명 계산 엔진 — 사주(만세력), 원획법 수리, 발음·자원오행, 음양 */
(function (root) {
  const EL = ['木', '火', '土', '金', '水'];
  const ELK = { 木: '목', 火: '화', 土: '토', 金: '금', 水: '수' };
  const GAN = '甲乙丙丁戊己庚辛壬癸', GANK = '갑을병정무기경신임계';
  const ZHI = '子丑寅卯辰巳午未申酉戌亥', ZHIK = '자축인묘진사오미신유술해';
  const GAN_EL = '木木火火土土金金水水';
  const ZHI_EL = '水土木木土火火土金金土水';
  const gen = e => EL[(EL.indexOf(e) + 1) % 5];   // e가 생하는 것
  const ctl = e => EL[(EL.indexOf(e) + 2) % 5];   // e가 극하는 것
  const mother = e => EL[(EL.indexOf(e) + 4) % 5]; // e를 생하는 것

  /* ---------- 자원오행: 부수 기준, 없으면 획수 기준 ---------- */
  const RAD_EL = {};
  const put = (s, e) => { for (const c of s) RAD_EL[c] = e; };
  put('木竹艸禾米糸麻麥黍瓜片爿韭生豆耒屮戶門衣巾文香', '木');
  put('火日心馬鳥隹羽赤黑目見人飛', '火');
  put('土山石田阜里厂艮黃牛羊瓦缶邑', '土');
  put('金玉刀斤戈矛矢貝酉革辛白皿殳言車', '金');
  put('水雨冫巛魚子谷月黽', '水');
  const strokeEl = n => EL[Math.floor(((n % 10 || 10) - 1) / 2)];

  /* ---------- 발음오행 ---------- */
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  function soundEl(syl, std) {
    const code = syl.charCodeAt(0) - 0xAC00;
    if (code < 0 || code > 11171) return null;
    const c = CHO[Math.floor(code / 588)];
    if ('ㄱㄲㅋ'.includes(c)) return '木';
    if ('ㄴㄷㄸㄹㅌ'.includes(c)) return '火';
    if ('ㅅㅆㅈㅉㅊ'.includes(c)) return '金';
    if ('ㅁㅂㅃㅍ'.includes(c)) return std === 'unhae' ? '水' : '土';
    if ('ㅇㅎ'.includes(c)) return std === 'unhae' ? '土' : '水';
    return null;
  }

  /* ---------- 81수리 (원형이정) ---------- */
  // [격 이름, 등급 2=길 1=반길 0=흉, 풀이]
  const SURI = [null,
    ['기본격', 2, '만물의 시작, 건강·명예·부귀를 얻는 으뜸 수입니다.'],
    ['분리격', 0, '분리와 불안정, 고독과 풍파가 따르기 쉽습니다.'],
    ['명예격', 2, '지혜와 결단력으로 명예와 성공을 이룹니다.'],
    ['부정격', 0, '파괴와 고난, 일이 쉽게 흩어지는 수입니다.'],
    ['정성격', 2, '음양이 조화되어 복과 장수를 누립니다.'],
    ['계성격', 2, '덕이 두텁고 가문을 이어 번영합니다.'],
    ['독립격', 2, '강한 의지와 독립심으로 뜻을 이룹니다.'],
    ['개물격', 2, '꾸준한 노력으로 크게 발전합니다.'],
    ['궁박격', 0, '재능은 있으나 곤궁과 풍파가 많습니다.'],
    ['공허격', 0, '노력에 비해 결실이 비어 허망합니다.'],
    ['신성격', 2, '새로운 기운으로 재건하여 번창합니다.'],
    ['박약격', 0, '의지가 약하고 고립되기 쉽습니다.'],
    ['총명격', 2, '총명하고 재치 있어 지혜로 성공합니다.'],
    ['이산격', 0, '가족과 재물이 흩어지기 쉽습니다.'],
    ['통솔격', 2, '덕망과 통솔력으로 윗사람의 도움을 받습니다.'],
    ['덕망격', 2, '인덕이 있어 주위의 신망을 얻습니다.'],
    ['용진격', 2, '굳센 의지로 난관을 뚫고 나아갑니다.'],
    ['발전격', 2, '뜻한 바를 끈기 있게 이루어 발전합니다.'],
    ['고난격', 0, '재능은 있으나 장애와 고난이 많습니다.'],
    ['허망격', 0, '일이 쉽게 무너지고 허망합니다.'],
    ['두령격', 2, '우두머리 기운, 독립하여 크게 성공합니다.'],
    ['중절격', 0, '중도에 좌절하고 힘이 약해집니다.'],
    ['공명격', 2, '왕성한 기운으로 공명을 떨칩니다.'],
    ['입신격', 2, '자수성가하여 재물과 지위를 얻습니다.'],
    ['안전격', 2, '재치와 성실로 안정된 성공을 이룹니다.'],
    ['영웅격', 1, '영웅의 기상이나 기복과 파란이 있습니다.'],
    ['중단격', 0, '중도에 꺾이고 비난을 받기 쉽습니다.'],
    ['파란격', 0, '파란과 이별이 많아 불안정합니다.'],
    ['성공격', 2, '지모가 뛰어나 뜻한 바를 성취합니다.'],
    ['부몽격', 1, '길흉이 엇갈려 성패가 뜬구름 같습니다.'],
    ['융창격', 2, '지혜와 덕으로 크게 번창합니다.'],
    ['순풍격', 2, '순풍에 돛 단 듯 귀인의 도움을 받습니다.'],
    ['왕성격', 2, '기세가 왕성하여 크게 이름을 떨칩니다.'],
    ['파멸격', 0, '뜻밖의 재난과 파멸을 주의해야 합니다.'],
    ['평범격', 2, '온화하고 평안하여 안정된 삶입니다.'],
    ['의협격', 0, '의협심은 강하나 풍파가 잦습니다.'],
    ['인덕격', 2, '성실하고 인덕이 있어 크게 성공합니다.'],
    ['복록격', 1, '학문과 예술로 복을 얻으나 큰 권세는 약합니다.'],
    ['안락격', 2, '부귀와 영화를 누리는 안락한 수입니다.'],
    ['무상격', 0, '변화가 많고 성패가 무상합니다.'],
    ['대공격', 2, '덕망과 실력으로 큰 공을 세웁니다.'],
    ['고행격', 0, '재주는 많으나 고생이 따릅니다.'],
    ['성쇠격', 0, '겉은 화려하나 속은 허약합니다.'],
    ['마장격', 0, '일마다 장애가 많아 고단합니다.'],
    ['대지격', 2, '큰 뜻을 품고 순조롭게 이룹니다.'],
    ['부지격', 0, '기반이 약해 고난이 따릅니다.'],
    ['출세격', 2, '귀인의 도움으로 크게 출세합니다.'],
    ['유덕격', 2, '지혜와 덕을 겸비해 존경받습니다.'],
    ['은퇴격', 0, '길흉이 반복되어 안정이 어렵습니다.'],
    ['부몽격', 0, '성패가 엇갈리고 말년이 약합니다.'],
    ['춘추격', 1, '성할 때와 쇠할 때가 번갈아 옵니다.'],
    ['약진격', 2, '선견지명으로 크게 도약합니다.'],
    ['내허격', 0, '겉은 좋으나 속이 비어 있습니다.'],
    ['무공격', 0, '노력해도 공이 드러나지 않습니다.'],
    ['미달격', 0, '겉보기와 달리 뜻을 이루기 어렵습니다.'],
    ['한탄격', 0, '의지가 약하고 한탄할 일이 생깁니다.'],
    ['노력격', 2, '꾸준한 노력으로 결국 성공합니다.'],
    ['후복격', 2, '초반 고생 뒤 늦게 복이 옵니다.'],
    ['불우격', 0, '때를 만나지 못하고 불우합니다.'],
    ['재난격', 0, '방향을 잃고 재난이 따릅니다.'],
    ['영화격', 2, '재물과 명예를 함께 얻습니다.'],
    ['고독격', 0, '쇠퇴하고 고독하기 쉽습니다.'],
    ['길상격', 2, '만사가 순조롭고 길합니다.'],
    ['침체격', 0, '기운이 막히고 침체됩니다.'],
    ['휘양격', 2, '만사가 뜻대로 되어 빛납니다.'],
    ['쇠망격', 0, '신용을 잃고 쇠퇴하기 쉽습니다.'],
    ['영달격', 2, '가정과 사업이 함께 번영합니다.'],
    ['명지격', 2, '사리에 밝아 뜻을 이룹니다.'],
    ['종말격', 0, '불안과 곤궁이 따릅니다.'],
    ['공허격', 0, '공허하고 쓸쓸한 기운입니다.'],
    ['만달격', 1, '길흉이 함께하나 노력하면 이룹니다.'],
    ['상반격', 0, '길흉이 반반, 후반이 약합니다.'],
    ['평길격', 1, '큰 성공은 없으나 평안합니다.'],
    ['우매격', 0, '무능하여 고생이 따릅니다.'],
    ['적시격', 1, '때를 지키면 평안합니다.'],
    ['선곤격', 0, '이별과 곤란이 따릅니다.'],
    ['전후격', 1, '전반과 후반의 운이 엇갈립니다.'],
    ['선길격', 1, '초반은 좋으나 후반이 약합니다.'],
    ['종극격', 0, '힘이 다해 막히기 쉽습니다.'],
    ['종결격', 0, '일이 끝을 맺지 못하고 흩어집니다.'],
    ['환원격', 2, '처음으로 돌아가 다시 번영합니다.'],
  ];
  const suri = n => { while (n > 81) n -= 80; return n; };

  /* ---------- 서머타임 자동 판정 ---------- */
  const nthSun = (y, m, n) => { const d = new Date(Date.UTC(y, m - 1, 1)); const f = (7 - d.getUTCDay()) % 7 + 1; return f + 7 * (n - 1); };
  const lastSun = (y, m) => { const last = new Date(Date.UTC(y, m, 0)); return last.getUTCDate() - last.getUTCDay(); };
  function autoDst(region, y, m, d) {
    const v = m * 100 + d;
    if (region === 'KR') {
      if (y === 1987 || y === 1988) return v >= 500 + nthSun(y, 5, 2) && v < 1000 + nthSun(y, 10, 2);
      return false;
    }
    if (region === 'US') {
      if (y >= 2007) return v >= 300 + nthSun(y, 3, 2) && v < 1100 + nthSun(y, 11, 1);
      if (y >= 1987) return v >= 400 + nthSun(y, 4, 1) && v < 1000 + lastSun(y, 10);
      if (y >= 1967) return v >= 400 + lastSun(y, 4) && v < 1000 + lastSun(y, 10);
    }
    return false;
  }
  function koreaTz(y, m, d) { const v = y * 10000 + m * 100 + d; return (v >= 19540321 && v < 19610810) ? 8.5 : 9; }

  /* ---------- 사주 ---------- */
  function saju(o, L) {
    // o: {cal, y, m, d, leap, timeKnown, hh, mm, lon, tz, dst, sect}
    let y = o.y, m = o.m, d = o.d;
    if (o.cal === 'lunar') {
      const s = L.Lunar.fromYmd(y, o.leap ? -m : m, d).getSolar();
      y = s.getYear(); m = s.getMonth(); d = s.getDay();
    }
    const byBranch = o.branch != null;              // 12지 시로 직접 고른 경우
    if (byBranch) o.timeKnown = true;
    const hh = byBranch ? o.branch * 2 : o.timeKnown ? o.hh : 12, mm = byBranch ? 0 : o.timeKnown ? o.mm : 0;
    const clock = Date.UTC(y, m - 1, d, hh, mm);
    const MIN = 60000;
    const utc = clock - (o.tz * 60 + (o.dst ? 60 : 0)) * MIN;
    const bj = new Date(utc + 8 * 60 * MIN);                       // 절기 판정(중국 기준시)
    const corr = byBranch ? 0 : Math.round((o.lon - o.tz * 15) * 4);
    const ts = byBranch ? new Date(clock) : new Date(clock - (o.dst ? 60 : 0) * MIN + corr * MIN); // 진태양시
    const f = t => L.Solar.fromYmdHms(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate(), t.getUTCHours(), t.getUTCMinutes(), 0).getLunar().getEightChar();
    const ecYM = f(bj);
    const ecDT = o.timeKnown ? f(ts) : f(new Date(Date.UTC(y, m - 1, d, 12, 0)));
    ecYM.setSect(o.sect || 1); ecDT.setSect(o.sect || 1);
    const p = [
      { k: '년주', gz: ecYM.getYear() }, { k: '월주', gz: ecYM.getMonth() },
      { k: '일주', gz: ecDT.getDay() }, { k: '시주', gz: o.timeKnown ? ecDT.getTime() : null },
    ];
    const cnt = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
    const chars = [];
    p.forEach((x, i) => {
      if (!x.gz) return;
      const g = x.gz[0], z = x.gz[1];
      x.ge = GAN_EL[GAN.indexOf(g)]; x.ze = ZHI_EL[ZHI.indexOf(z)];
      x.gk = GANK[GAN.indexOf(g)]; x.zk = ZHIK[ZHI.indexOf(z)];
      cnt[x.ge]++; cnt[x.ze]++;
      chars.push({ el: x.ge, w: i === 2 ? 0 : 1, self: i === 2 });
      chars.push({ el: x.ze, w: i === 1 ? 3 : i === 2 ? 1.5 : 1 });
    });
    const me = p[2].ge, mom = mother(me);
    let sup = 0, tot = 0;
    chars.forEach(c => { if (c.self) return; tot += c.w; if (c.el === me || c.el === mom) sup += c.w; });
    const ratio = sup / tot;
    const strong = ratio >= 0.5;
    let yong, hee, gi;
    const gwan = EL[(EL.indexOf(me) + 3) % 5]; // 일간을 극하는 오행(관성)
    if (!strong) { yong = mom; hee = me; gi = gwan; }               // 신약: 인성·비겁으로 돕고 관성을 꺼림
    else if (cnt[me] >= cnt[mom]) { yong = gwan; hee = ctl(me); gi = mom; } // 비겁이 많으면 관성으로 다스림
    else { yong = ctl(me); hee = gen(me); gi = mom; }               // 인성이 많으면 재성으로 덜어냄
    const lack = EL.filter(e => cnt[e] === 0), much = EL.filter(e => cnt[e] >= 3);
    // 정밀 보정: 관살 과다, 조후
    let method = '억부';
    const killer = e => EL[(EL.indexOf(e) + 3) % 5]; // e를 극하는 오행
    const mz = p[1].gz[1];
    if (cnt[gwan] >= 3) {
      if (ratio >= 0.4) { yong = gen(me); hee = me; gi = killer(yong); method = '식상제살'; }
      else { yong = mom; hee = me; gi = killer(yong); method = '인성화살'; }
    } else if ('亥子丑'.includes(mz) && cnt['火'] === 0) { yong = '火'; hee = '木'; gi = '水'; method = '조후'; }
    else if ('巳午未'.includes(mz) && cnt['水'] === 0) { yong = '水'; hee = '金'; gi = '土'; method = '조후'; }
    if (hee === yong) hee = mom === yong ? me : mom;
    const label = ratio >= 0.62 ? '신강' : ratio >= 0.5 ? '약간 신강' : ratio >= 0.38 ? '약간 신약' : '신약';
    let daeun = null;
    if (o.gender === 'm' || o.gender === 'f') {
      try { const yun = ecYM.getYun(o.gender === 'm' ? 1 : 0, o.sect || 1); daeun = { fwd: yun.isForward(), list: yun.getDaYun(10).slice(1).map(dd => ({ gz: dd.getGanZhi(), y: dd.getStartYear() })) }; } catch (e) { daeun = null; }
    }
    return { method, gwanCnt: cnt[gwan], daeun, gender: o.gender || '', solar: [y, m, d], corr, byBranch, pillars: p, cnt, me, ratio, strong, label, yong, hee, gi, lack, much, timeKnown: o.timeKnown };
  }

  /* ---------- 이름 감명 ---------- */
  const relation = (a, b) => a === b ? '같음' : gen(a) === b ? '상생' : gen(b) === a ? '상생' : ctl(a) === b || ctl(b) === a ? '상극' : '';
  function analyze(sur, giv, sj, std) {
    const all = sur.concat(giv);
    const S = sur.reduce((a, c) => a + c.won, 0), G = giv.map(c => c.won);
    let won, hyung, ee, jung;
    if (G.length === 1) { won = G[0]; hyung = S + G[0]; ee = S; jung = S + G[0]; }
    else { won = G.reduce((a, b) => a + b, 0); hyung = S + G[0]; ee = S + G.slice(1).reduce((a, b) => a + b, 0); jung = S + won; }
    const gyeok = [
      ['원격', '초년운 (0~20세)', won], ['형격', '청년운 (20~40세)', hyung],
      ['이격', '중년운 (40~60세)', ee], ['정격', '말년·총운 (60세~)', jung],
    ].map(([k, t, n]) => { const s = suri(n); return { k, t, n, s, name: SURI[s][0], g: SURI[s][1], desc: SURI[s][2] }; });
    const sound = all.map(c => soundEl(c.hg, std));
    const flow = [];
    for (let i = 0; i < sound.length - 1; i++) flow.push(relation(sound[i], sound[i + 1]));
    const yy = all.map(c => c.won % 2 ? '양' : '음');
    const mixed = new Set(yy).size > 1;
    // 점수
    let suriPt = gyeok.reduce((a, g) => a + (g.g === 2 ? 10 : g.g === 1 ? 6 : 0), 0);   // 40
    const soundPt = flow.length ? flow.reduce((a, r) => a + (r === '상생' ? 1 : r === '같음' ? 0.6 : r === '' ? 0.5 : 0), 0) / flow.length * 20 : 10; // 20
    const yyPt = mixed ? 10 : 0;                                                         // 10
    let jaPt = null, jaNotes = [];
    if (sj) {
      let sum = 0;
      giv.forEach(c => {
        let v = 0.5, why = '중립';
        if (c.el === sj.yong) { v = 1; why = '용신'; }
        else if (c.el === sj.hee) { v = 0.85; why = '희신'; }
        else if (sj.lack.includes(c.el)) { v = 0.75; why = '부족 오행 보완'; }
        else if (c.el === sj.gi) { v = 0.1; why = '기신'; }
        else if (sj.much.includes(c.el)) { v = 0.25; why = '이미 많은 오행'; }
        sum += v; jaNotes.push({ c, why, v });
      });
      jaPt = sum / giv.length * 30;                                                       // 30
    }
    const raw = suriPt + soundPt + yyPt + (jaPt ?? 0);
    const total = Math.round(sj ? raw : raw / 70 * 100);
    return { gyeok, sound, flow, yy, mixed, suriPt, soundPt, yyPt, jaPt, jaNotes, total };
  }

  const SI = ZHI.split('').map((z, i) => ({ z, k: ZHIK[i] + '시', from: ((i * 2 + 23) % 24), to: (i * 2 + 1) }));
  const branchOfMin = min => Math.floor((((min + 60) % 1440) + 1440) % 1440 / 120);
  /* ---------- 한글 획수 (교과서 필순 기준) ---------- */
  const CHO_S = [1, 2, 1, 2, 4, 3, 3, 4, 8, 2, 4, 1, 2, 4, 3, 2, 3, 4, 3];
  const JUNG_S = [2, 3, 3, 4, 2, 3, 3, 4, 2, 4, 5, 3, 3, 2, 4, 5, 3, 3, 1, 2, 1];
  const JONG_S = [0, 1, 2, 3, 1, 3, 4, 2, 3, 4, 6, 7, 5, 6, 7, 6, 3, 4, 6, 2, 4, 1, 2, 3, 2, 3, 4, 3];
  function hangulStrokes(syl) {
    const k = syl.charCodeAt(0) - 0xAC00; if (k < 0 || k > 11171) return 0;
    return CHO_S[Math.floor(k / 588)] + JUNG_S[Math.floor((k % 588) / 28)] + JONG_S[k % 28];
  }
  const api = { hangulStrokes, SI, branchOfMin, ZHIK, EL, ELK, GAN, ZHI, RAD_EL, strokeEl, soundEl, SURI, suri, autoDst, koreaTz, saju, analyze, relation };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Engine = api;
})(this);
