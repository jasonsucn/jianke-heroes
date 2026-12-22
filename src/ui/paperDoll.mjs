import{SLOT_NAMES as c}from"../core/data.mjs";import{escapeHtml as d}from"./icons.mjs";function p(i,s,a){const o=t=>`doll-part doll-part-${t}${a===t?" is-selected":""}${s[t]?"":" is-empty"}`,e=t=>`<title>${c[t]}\uFF1A${s[t]?`${d(s[t].name)}${s[t].upgrade?` +${s[t].upgrade}`:""}`:"\u672A\u88C5\u5907"}</title>`,r=t=>`data-action="gear-slot" data-slot="${t}" data-testid="doll-part-${t}"`,l=/^#[0-9a-f]{3,8}$/i.test(i.color||"")?i.color:"#c89352";return`<svg class="paper-doll-svg" viewBox="0 0 260 430" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${d(i.name)}\u88C5\u5907\u4EBA\u5F62" style="--hero-color:${l}">
  <defs>
    <linearGradient id="pd-steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c2d0df"/><stop offset=".32" stop-color="#657b96"/><stop offset=".72" stop-color="#34465d"/><stop offset="1" stop-color="#172334"/></linearGradient>
    <linearGradient id="pd-steel-soft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7389a3"/><stop offset="1" stop-color="#26364a"/></linearGradient>
    <linearGradient id="pd-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0c7"/><stop offset=".38" stop-color="#e1b777"/><stop offset=".72" stop-color="#a87840"/><stop offset="1" stop-color="#5e3d1d"/></linearGradient>
    <linearGradient id="pd-weapon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1f7fd"/><stop offset=".4" stop-color="#9bb0c8"/><stop offset=".72" stop-color="#4e657f"/><stop offset="1" stop-color="#26384d"/></linearGradient>
    <linearGradient id="pd-shield" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3d5372"/><stop offset=".52" stop-color="#1d2b42"/><stop offset="1" stop-color="#0b1321"/></linearGradient>
    <radialGradient id="pd-aura" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="${l}" stop-opacity=".34"/><stop offset=".5" stop-color="${l}" stop-opacity=".12"/><stop offset="1" stop-color="${l}" stop-opacity="0"/></radialGradient>
    <linearGradient id="pd-cape" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${l}" stop-opacity=".55"/><stop offset="1" stop-color="${l}" stop-opacity=".14"/></linearGradient>
  </defs>
  <g class="doll-aura" aria-hidden="true">
    <ellipse cx="130" cy="218" rx="116" ry="202" fill="url(#pd-aura)"/>
    <ellipse cx="130" cy="218" rx="95" ry="182" fill="none" stroke="#e3c187" stroke-opacity=".22" stroke-width="1" stroke-dasharray="3 8"/>
    <ellipse cx="130" cy="218" rx="78" ry="158" fill="none" stroke="#e3c187" stroke-opacity=".1" stroke-width="1"/>
    <path d="M35 92 L39 98 L35 104 L31 98 Z M225 86 L229 92 L225 98 L221 92 Z M38 344 L42 350 L38 356 L34 350 Z M224 332 L228 338 L224 344 L220 338 Z" fill="#f0cf96" opacity=".5"/>
    <path d="M130 10 L133 18 L130 26 L127 18 Z" fill="#f0cf96" opacity=".55"/>
  </g>
  <g class="doll-base" aria-hidden="true">
    <path d="M98 104 Q60 190 54 354 L94 334 L130 382 L166 334 L206 354 Q200 190 162 104 Z" fill="url(#pd-cape)" stroke="#e0b978" stroke-opacity=".5" stroke-width="1.3"/>
    <path d="M106 236 L106 338 L123 338 L125 236 Z" fill="#1a2637" stroke="#0b111a" stroke-width="1.5"/>
    <path d="M154 236 L136 236 L135 338 L154 338 Z" fill="#1a2637" stroke="#0b111a" stroke-width="1.5"/>
    <path d="M111 258 L111 328 M149 258 L149 328" fill="none" stroke="#d6b176" stroke-opacity=".42" stroke-width="1.3"/>
    <path d="M98 120 Q79 150 74 196 L70 242 L86 247 L92 196 L105 151 Z" fill="url(#pd-steel-soft)" stroke="#0b111a" stroke-width="1.6"/>
    <path d="M162 120 Q181 150 186 196 L190 242 L174 247 L168 196 L155 151 Z" fill="url(#pd-steel-soft)" stroke="#0b111a" stroke-width="1.6"/>
    <path d="M88 182 L99 186 M172 182 L181 186" fill="none" stroke="#e0b978" stroke-opacity=".56" stroke-width="1.3"/>
  </g>
  <g class="${o("boots")}" ${r("boots")}>${e("boots")}
    <path d="M101 333 L126 333 L128 375 Q113 386 93 381 L96 353 Z" fill="url(#pd-steel)" stroke="#0c131d" stroke-width="2"/>
    <path d="M159 333 L134 333 L132 375 Q147 386 167 381 L164 353 Z" fill="url(#pd-steel)" stroke="#0c131d" stroke-width="2"/>
    <path d="M96 350 L127 350 M164 350 L133 350" fill="none" stroke="#e2b97a" stroke-width="1.6"/>
    <path d="M92 380 Q112 386 129 376 M131 376 Q148 386 168 380" fill="none" stroke="#e6bf83" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M109 337 L109 344 M146 337 L146 344" stroke="#e6bf83" stroke-width="1.6" stroke-linecap="round"/>
    <rect class="doll-hit" x="88" y="325" width="86" height="68"/>
  </g>
  <g class="${o("weapon")}" ${r("weapon")}>${e("weapon")}
    <rect class="doll-hit" x="16" y="42" width="78" height="364"/>
    <path d="M52 82 L56 398" fill="none" stroke="#8c6944" stroke-width="7" stroke-linecap="round"/>
    <path d="M52 82 L56 398" fill="none" stroke="#e0b978" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M45 96 Q50 62 55 40 Q62 62 71 93 L65 103 L49 102 Z" fill="url(#pd-weapon)" stroke="#fff0c7" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M50 104 Q24 107 17 137 Q38 125 54 129 Z" fill="url(#pd-weapon)" stroke="#f2d49d" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M55 110 Q79 114 83 141 Q65 131 55 134 Z" fill="url(#pd-weapon)" stroke="#f2d49d" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M46 150 L61 150 M46 160 L61 160 M47 170 L60 170" stroke="#f0cc90" stroke-width="2" stroke-linecap="round"/>
    <circle cx="54" cy="140" r="5" fill="url(#pd-gold)" stroke="#fff0c7" stroke-width="1"/>
    <path d="M47 386 L61 386" stroke="#e0b978" stroke-width="4" stroke-linecap="round"/>
  </g>
  <g class="${o("chest")}" ${r("chest")}>${e("chest")}
    <path d="M101 106 Q130 91 159 106 L168 158 L162 219 Q130 236 98 219 L92 158 Z" fill="url(#pd-steel)" stroke="#0c131d" stroke-width="2.2"/>
    <path d="M104 111 Q130 99 156 111 L152 137 Q130 126 108 137 Z" fill="#0c1523" fill-opacity=".55" stroke="#e2b97a" stroke-width="1.5"/>
    <path d="M130 135 L130 218" fill="none" stroke="#d6b176" stroke-opacity=".75" stroke-width="1.5"/>
    <path d="M106 162 Q130 173 154 162 M106 184 Q130 195 154 184" fill="none" stroke="#e2b97a" stroke-opacity=".55" stroke-width="1.4"/>
    <path d="M101 207 Q130 220 159 207" fill="none" stroke="#f0cc90" stroke-width="2"/>
    <path d="M94 224 Q130 240 166 224 L170 244 Q130 262 90 244 Z" fill="#2d2622" stroke="#c49a5e" stroke-width="1.6"/>
    <rect x="118" y="230" width="24" height="19" rx="4" fill="url(#pd-gold)" stroke="#fff0c7" stroke-width="1"/>
    <circle cx="130" cy="239" r="4" fill="#1b140c"/>
    <circle cx="130" cy="166" r="10" fill="#0c1523" stroke="#e6bc7e" stroke-width="2"/>
    <path d="M130 157 L133 163 L140 164 L135 169 L136 176 L130 173 L124 176 L125 169 L120 164 L127 163 Z" fill="url(#pd-gold)"/>
    <path d="M100 111 Q83 107 79 128 L90 149 Q99 141 106 139 Z" fill="url(#pd-steel)" stroke="#e2b97a" stroke-width="1.5"/>
    <path d="M160 111 Q177 107 181 128 L170 149 Q161 141 154 139 Z" fill="url(#pd-steel)" stroke="#e2b97a" stroke-width="1.5"/>
    <path d="M83 127 L91 131 M177 127 L169 131" stroke="#e2b97a" stroke-width="1.8" stroke-linecap="round"/>
    <rect class="doll-hit" x="82" y="96" width="96" height="160"/>
  </g>
  <g class="${o("offhand")}" ${r("offhand")}>${e("offhand")}
    <path d="M181 152 Q204 139 231 151 L233 204 Q231 246 206 271 Q184 247 179 205 Z" fill="url(#pd-shield)" stroke="#edca8f" stroke-width="2.6"/>
    <path d="M188 159 Q205 149 224 158 L225 204 Q223 240 206 260 Q190 241 186 205 Z" fill="none" stroke="#edca8f" stroke-opacity=".42" stroke-width="1.2"/>
    <path d="M206 172 L211 190 L226 191 L214 203 L218 221 L206 210 L194 221 L198 203 L186 191 L201 190 Z" fill="url(#pd-gold)" stroke="#fff0c7" stroke-width=".8"/>
    <circle cx="206" cy="196" r="4" fill="#fff4d0"/>
    <path d="M182 178 L229 178" stroke="#edca8f" stroke-opacity=".45" stroke-width="1"/>
    <path class="doll-hit" d="M179 145 Q204 133 234 147 L236 205 Q232 248 206 273 Q181 248 177 206 Z"/>
  </g>
  <g class="${o("helm")}" ${r("helm")}>${e("helm")}
    <rect class="doll-hit" x="94" y="10" width="74" height="106"/>
    <path d="M104 84 Q104 44 130 36 Q156 44 156 84 L153 101 Q130 114 107 101 Z" fill="url(#pd-steel)" stroke="#0b121e" stroke-width="2.2"/>
    <path d="M105 63 Q120 49 130 50 Q140 49 155 63" fill="none" stroke="#f0cc90" stroke-width="2"/>
    <path d="M112 77 Q130 69 148 77 L147 89 Q130 97 113 89 Z" fill="#07101a" stroke="#e2b97a" stroke-width="1.5"/>
    <circle cx="121" cy="83" r="2.8" fill="#ffe9b0"/><circle cx="139" cy="83" r="2.8" fill="#ffe9b0"/>
    <path d="M130 36 Q127 17 146 10 Q163 5 171 20 Q155 17 149 31 Q146 37 144 45 Z" fill="var(--hero-color)" stroke="#e7c288" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M110 100 L130 113 L150 100" fill="none" stroke="#e7c288" stroke-width="2" stroke-linejoin="round"/>
    <path d="M130 37 L130 65" fill="none" stroke="#e7c288" stroke-width="2" stroke-linecap="round"/>
    <path d="M108 69 L112 69 M148 69 L152 69" stroke="#e7c288" stroke-width="2"/>
  </g>
  <g class="${o("amulet")}" ${r("amulet")}>${e("amulet")}
    <path d="M109 106 Q130 128 151 106" fill="none" stroke="#e6bc7e" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M130 116 L142 134 L130 156 L118 134 Z" fill="var(--hero-color)" stroke="#ffe5ad" stroke-width="2" stroke-linejoin="round"/>
    <path d="M130 122 L136 134 L130 147 L124 134 Z" fill="#08111d" fill-opacity=".56"/>
    <circle cx="130" cy="134" r="3.2" fill="#ffeab3"/>
    <circle class="doll-hit" cx="130" cy="136" r="25"/>
  </g>
  <g class="${o("ring")}" ${r("ring")}>${e("ring")}
    <ellipse cx="212" cy="298" rx="16" ry="14" fill="none" stroke="url(#pd-gold)" stroke-width="4.5"/>
    <ellipse cx="212" cy="298" rx="16" ry="14" fill="none" stroke="#fff0c7" stroke-opacity=".55" stroke-width="1"/>
    <path d="M212 272 L224 288 L212 304 L200 288 Z" fill="var(--hero-color)" stroke="#ffe5ad" stroke-width="2" stroke-linejoin="round"/>
    <path d="M212 279 L218 288 L212 297 L206 288 Z" fill="#fff0c7" fill-opacity=".65"/>
    <path d="M212 255 L212 264 M198 260 L202 266 M226 260 L222 266" stroke="#ffe5ad" stroke-width="1.5" stroke-linecap="round" opacity=".75"/>
    <circle class="doll-hit" cx="212" cy="292" r="27"/>
  </g>
</svg>`}var k=p;export{k as default,p as renderPaperDollSvg};
