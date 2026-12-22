import{BOSSES as $,BOSS_POOLS as u,HEROES as n,HERO_IDS as e,THEMES as p}from"../core/data.mjs";import{escapeHtml as s}from"./icons.mjs";const h={cathedral:{badge:"\u539F\u7248\u57FA\u51C6",tagline:"B \u5957\u5723\u5802 \xB7 \u73AB\u7470\u7A97\u4E0E\u70DB\u6D77"},mycelium:{badge:"\u65B0 \xB7 01",tagline:"\u5DE8\u83C7\u6BCD\u6811 \xB7 \u83CC\u5149\u53E4\u6797"},toyworks:{badge:"\u65B0 \xB7 02",tagline:"\u79EF\u6728\u7194\u7089 \xB7 \u53D1\u6761\u5382\u623F"},carnival:{badge:"\u65B0 \xB7 03",tagline:"\u8840\u6708\u5927\u5E10 \xB7 \u6728\u9A6C\u4E0E\u6469\u5929\u8F6E"},frost:{badge:"\u65B0 \xB7 04",tagline:"\u51B0\u6676\u738B\u5BAB \xB7 \u6781\u5149\u51B0\u6E56"},sunken:{badge:"\u65B0 \xB7 05",tagline:"\u503E\u659C\u6C89\u949F \xB7 \u73CA\u745A\u5723\u57CE"},pumpkin:{badge:"\u65B0 \xB7 06",tagline:"\u5357\u74DC\u706F\u738B \xB7 \u9B42\u706F\u5893\u56ED"},astral:{badge:"\u65B0 \xB7 07",tagline:"\u6D51\u5929\u661F\u73AF \xB7 \u6D6E\u7A7A\u4E66\u5854"}};function v({selectedHero:o="maoxiong",inTestMode:c=!1}={}){const d=(Array.isArray(e)&&e.length?e:Object.keys(n)).filter(a=>n[a]).map(a=>{const t=n[a];return`<button type="button" class="test-hero${a===o?" selected":""}" data-action="test-pick-hero" data-hero="${s(a)}" style="--hero-tint:${s(t.color||"#d8b477")}" aria-pressed="${a===o}"><i class="test-hero-dot" aria-hidden="true"></i><strong>${s(t.name)}</strong><small>${s(t.role||t.title||"")}</small></button>`}).join(""),g=p.map((a,t)=>{const l=h[a.id]||{badge:`\u573A\u666F ${String(t).padStart(2,"0")}`,tagline:""},r=(u?.[a.id]||[]).map(i=>$?.[i]?.name||i),b=r.length?`Boss \u6C60\uFF1A${r.join(" / ")}`:"",m=(a.landmarks||[]).join(" \xB7 ");return`<button type="button" class="map-card${a.id==="cathedral"?" is-grand":""}" data-action="test-enter-map" data-theme="${s(a.id)}" style="--map-accent:${s(a.accent||"#d8b477")};--map-color:${s(a.color||"#d8b477")};--map-ground:${s(a.ground||"#10151f")}" aria-label="\u8FDB\u5165 ${s(a.name)} \u6D4B\u8BD5\u573A\u666F">
      <span class="map-thumb"><img src="./assets/ui/maps/${s(a.id)}.jpg" alt="" draggable="false" loading="lazy"><span class="map-badge">${s(l.badge)}</span><span class="map-go">\u8FDB\u5165\u573A\u666F <i>\u203A</i></span></span>
      <span class="map-body">
        <span class="map-title"><strong>${s(a.name)}</strong><em>${s(l.tagline)}</em></span>
        <span class="map-desc">${s(m)}</span>
        <span class="map-pool">${s(b)}</span>
      </span>
    </button>`}).join("");return`<div class="test-inner">
    <header class="test-head">
      <div class="test-heading">
        <p class="test-eyebrow">TEST MODE <i>\xB7</i> \u5E7B\u5883\u5DE1\u793C</p>
        <h2>\u573A\u666F\u76F4\u9009 <span>\u6D4B\u8BD5\u6A21\u5F0F</span></h2>
        <p class="test-desc">\u76F4\u63A5\u8FDB\u5165\u4EFB\u610F\u5730\u56FE\u573A\u666F\uFF1A\u5C0F\u602A\u3001\u5B88\u536B\u4E0E Boss \u6B63\u5E38\u5237\u65B0\uFF0C\u53EF\u968F\u65F6\u6682\u505C\u5207\u6362\u5730\u56FE\u3002\u6D4B\u8BD5\u8FC7\u7A0B<strong>\u4E0D\u5199\u5165\u6B63\u5F0F\u5B58\u6863</strong>\uFF0C\u4E0D\u4F1A\u8986\u76D6\u4F60\u7684\u8FDC\u5F81\u8FDB\u5EA6\u3002</p>
      </div>
      <button type="button" class="test-back" data-action="test-back"><span>\u2039</span> \u8FD4\u56DE</button>
    </header>
    <section class="test-heroes" aria-label="\u9009\u62E9\u8BD5\u73A9\u82F1\u96C4">
      <span class="test-label">\u8BD5\u73A9\u82F1\u96C4</span>
      <div class="test-hero-list">${d}</div>
      <span class="test-state"><i></i>${c?"\u6D4B\u8BD5\u6A21\u5F0F\u8FDB\u884C\u4E2D \xB7 \u53EF\u968F\u65F6\u5207\u6362\u5730\u56FE":"\u6D4B\u8BD5\u6A21\u5F0F \xB7 \u4E0D\u4F1A\u4FDD\u5B58\u8FDB\u5EA6"}</span>
    </section>
    <div class="test-grid" role="group" aria-label="\u9009\u62E9\u8981\u8FDB\u5165\u7684\u5730\u56FE\u573A\u666F">${g}</div>
    <footer class="test-foot"><span>\u5171 ${p.length} \u5F20\u79D8\u5883\u5730\u56FE \xB7 \u89D2\u8272\u4E3A Lv.1 \u8BD5\u73A9\u72B6\u6001\uFF08\u6280\u80FD\u5168\u53EF\u7528\uFF09</span><span>\u8FDB\u5165\u540E\u6309 Esc / \u53F3\u4E0A\u6682\u505C <b>\u2192</b> \u5207\u6362\u5730\u56FE / \u9000\u51FA\u6D4B\u8BD5</span></footer>
  </div>`}export{v as renderTestMapSelect};
