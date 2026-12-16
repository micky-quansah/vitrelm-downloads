(()=>{const y=Object.freeze([{days:91,rate:4.81},{days:182,rate:6.71},{days:364,rate:9.84}]),h={annualRate:9.84,monthlyPayment:3e3,target:2e6},A=[{key:"annualRate",label:"Annual interest rate",min:3,max:30,step:.01},{key:"monthlyPayment",label:"Monthly investment",min:500,max:2e4,step:100},{key:"target",label:"Target amount",min:5e5,max:1e7,step:1e5}],o=t=>`GH\u20B5${new Intl.NumberFormat("en-GH",{maximumFractionDigits:0}).format(t)}`,x=(t,e=1)=>t>=1e6?`GH\u20B5${(t/1e6).toFixed(e)}M`:t>=1e3?`GH\u20B5${Number((t/1e3).toFixed(e))}K`:o(t),$=t=>`${Math.floor(t/12)}y ${t%12}mo`,S=t=>t<=240?"You beat the 20-year mark!":t<=300?"Close \u2014 consider a small top-up to hit 20 years.":"More than 25 years \u2014 try increasing your monthly amount.";function F(t,e,a){return e===0?t*a:t*Math.expm1(a*Math.log1p(e))/e}function w({annualRate:t,monthlyPayment:e,target:a}){if(![t,e,a].every(Number.isFinite)||t<0||e<0||a<=0)throw new RangeError("Use a non-negative rate and payment, and a positive target.");const i=t/100/12,r=Math.expm1(12*Math.log1p(i)),l=Math.ceil((i===0?a/1200:a*i/Math.expm1(1200*Math.log1p(i)))/100)*100,d=e>0?a*i/e:1/0,s=e===0?1/0:i===0||d===0?a/e:Math.log1p(d)/Math.log1p(i),b=Math.round(s),m=Number.isFinite(s)&&Math.abs(s-b)<1e-10?Math.max(1,b):Math.max(1,Math.ceil(s)),c=!Number.isFinite(m)||m>1200,u=c?1200:m,g=c?null:e*m,p=c?null:F(e,i,m),M=c?null:Math.max(0,p-g),f=Array.from({length:u+1},(H,n)=>({month:n,principal:e*n,value:F(e,i,n)}));return{months:c?1/0:m,impossible:c,horizon:u,monthlyRate:i,effectiveAnnualRate:r,principal:g,interest:M,closingBalance:p,minimumMonthlyPayment:l,points:f,warning:c||m>300}}function R(t,e){const m=Math.max(e,t.points.at(-1).value)*1.08,c=n=>98+n/t.horizon*640,u=n=>282-n/m*260,g=t.points.map((n,T)=>`${T?"L":"M"}${c(n.month).toFixed(2)},${u(n.value).toFixed(2)}`).join(" "),p=t.points.at(-1),M=t.horizon<=96?1:t.horizon<=240?2:t.horizon<=480?5:10,f=[];for(let n=0;n*12<=t.horizon;n+=M)f.push(`<text x="${c(n*12)}" y="307" text-anchor="middle">${n}</text>`);const H=Array.from({length:5},(n,T)=>{const v=m*T/4;return`<line class="tbill-gridline" x1="98" x2="738" y1="${u(v)}" y2="${u(v)}" />
        <text x="86" y="${u(v)+5}" text-anchor="end">${x(v)}</text>`}).join("");return`<figure class="tbill-chart">
      <figcaption><h4>How your investment grows</h4><span>${t.impossible?"100-year projection limit":`Target reached in ${$(t.months)}`}</span></figcaption>
      <div class="tbill-legend" aria-label="Chart legend">
        <span><i class="tbill-swatch tbill-portfolio"></i>Portfolio value</span>
        <span><i class="tbill-swatch tbill-principal"></i>Total invested</span>
        <span><i class="tbill-swatch tbill-target"></i>Target amount</span>
      </div>
      <div class="tbill-chart-scroll" tabindex="0" role="region" aria-label="Investment growth chart; scroll horizontally on small screens">
        <svg viewBox="0 0 760 340" role="img" aria-labelledby="tbillChartTitle tbillChartDescription">
          <title id="tbillChartTitle">Portfolio value, contributions, and target over time</title>
          <desc id="tbillChartDescription">Monthly contributions grow from zero to ${o(p.value)} over ${$(t.horizon)}. Total invested is ${o(p.principal)}. The horizontal target is ${o(e)}.</desc>
          ${H}
          <path class="tbill-area" d="${g} L${c(p.month)},282 L98,282 Z" />
          <path class="tbill-portfolio" d="${g}" />
          <path class="tbill-principal" d="M98,282 L${c(p.month)},${u(p.principal)}" />
          <path class="tbill-target" d="M98,${u(e)} H738" />
          ${f.join("")}
          <text x="${836/2}" y="331" text-anchor="middle">Time in years</text>
        </svg>
      </div>
    </figure>`}function N(t,e){return e.impossible?`At ${o(t.monthlyPayment)}/month and ${t.annualRate.toFixed(2)}%, ${o(t.target)} cannot be reached within this calculator\u2019s 100-year limit. Increase your monthly investment to at least ${o(e.minimumMonthlyPayment)} (rounded up to the nearest GH\u20B5100) to reach it within 100 years, lower your target, or explore a higher assumed rate. Future rates are not guaranteed.`:`Investing ${o(t.monthlyPayment)}/month at ${t.annualRate.toFixed(2)}% reaches ${x(t.target,2)} in ${$(e.months)}. You put in ${o(e.principal)} cash and earn ${x(e.interest,2)} interest, bringing the balance to ${o(e.closingBalance)}. ${S(e.months)}`}function C(t,e){const a=w(t),i=l=>e?"\u2022\u2022\u2022\u2022":l===null?"\u2014":o(l),r=(l,d,s,b="")=>`<article class="tbill-kpi ${b}"><h4>${l}</h4><strong>${d}</strong><p>${s}</p></article>`;return`<div class="tbill-kpis">
      ${r("Years to target",a.impossible?"\u221E":$(a.months),a.impossible?"Beyond the 100-year limit":a.warning?"More than 25 years":"With the same payment every month",a.warning?"tbill-warning":"tbill-hero")}
      ${r("Total invested",i(a.principal),a.impossible?"No target date within 100 years":"Your actual cash contributions")}
      ${r("Interest earned",i(a.interest),"Closing balance minus total invested")}
      ${r("Effective annual rate",`${(a.effectiveAnnualRate*100).toFixed(2)}%`,"Compounded monthly")}
    </div>
    ${a.impossible?`<p class="tbill-limit tbill-warning">Minimum monthly investment for a 100-year horizon: <strong>${i(a.minimumMonthlyPayment)}</strong></p>`:""}
    ${e?'<p class="tbill-private">Show amounts to view the growth chart and your investment summary.</p>':R(a,t.target)}`}function z(){return`<section class="panel tbill-calculator" id="tbillCalculator" aria-labelledby="tbillHeading">
      <div class="tbill-heading"><div><p class="eyebrow">Fixed monthly investing</p><h3 id="tbillHeading">Ghana T-Bill Goal Calculator</h3></div><span class="tag blue">Monthly reinvestment model</span></div>
      <p class="tbill-intro">Choose a monthly amount and see how long it could take to reach your goal.</p>
      <div class="tbill-layout">
        <div class="tbill-controls">
          <fieldset class="tbill-tenors"><legend>T-bill tenor</legend><div class="tbill-pills">
            ${y.map(({days:t,rate:e})=>`<button type="button" class="tbill-pill" data-tbill-preset="${t}" aria-pressed="${h.annualRate===e}"><span>${t===364?"\u2605 ":""}${t}-day T-bill</span><strong>${e.toFixed(2)}%</strong>${t===364?"<small>Recommended</small>":""}</button>`).join("")}
          </div></fieldset>
          <p class="tbill-rate-note" id="tbillRateNote">April 2026 presets \xB7 rates change weekly. Moving the rate slider uses a custom rate unless it matches a preset.</p>
          ${A.map(({key:t,label:e,min:a,max:i,step:r})=>`<div class="tbill-slider-field"><label for="tbill-${t}">${e}</label><output id="tbill-${t}-value" for="tbill-${t}"></output>
            <input id="tbill-${t}" data-tbill-field="${t}" type="range" min="${a}" max="${i}" step="${r}" value="${h[t]}" ${t==="annualRate"?'aria-describedby="tbillRateNote"':""} />
            <div class="tbill-range"><span>${t==="annualRate"?`${a}%`:o(a)}</span><span>${t==="annualRate"?`${i}%`:o(i)}</span></div></div>`).join("")}
        </div>
        <div class="tbill-results"><div id="tbillResults"></div><p id="tbillSummary" class="tbill-summary" role="status" aria-live="polite" aria-atomic="true"></p></div>
      </div>
      <footer class="tbill-assumptions"><h4>Assumptions &amp; rate information</h4><ul>
        <li>The same fixed monthly payment is made from month 1 to the final month, at each month\u2019s end.</li>
        <li>Full reinvestment of maturity proceeds at each rollover; no withdrawals.</li>
        <li>364-day bill recommended for annual rollovers: the highest rate among these April 2026 presets.</li>
        <li>T-bill returns are currently tax-free for individuals in Ghana. <a href="https://gra.gov.gh/portfolio/withholding-tax/" target="_blank" rel="noopener noreferrer">GRA tax guidance</a>.</li>
        <li>Bank of Ghana auction presets, April 2026. Rates change weekly. Update rates from <a href="https://www.bog.gov.gh/treasury-and-the-markets/treasury-bill-rates/" target="_blank" rel="noopener noreferrer">Bank of Ghana</a> before each production release.</li>
      </ul><p>This is a projection using annual rate \xF7 12, held constant and compounded monthly. Actual T-bills mature at their stated tenor; future rollover rates and returns may differ. Fees and inflation are excluded. The final month may exceed the target; interest shown includes growth above the target.</p></footer>
    </section>`}function G(t,{privateMode:e=!1}={}){if(!t)return;const a=()=>{A.forEach(({key:l})=>{const d=t.querySelector(`#tbill-${l}`),s=l==="annualRate"?`${h[l].toFixed(2)}%`:e?"Hidden amount":o(h[l]);d.value=h[l],d.setAttribute("aria-valuetext",s),t.querySelector(`#tbill-${l}-value`).textContent=s}),t.querySelectorAll("[data-tbill-preset]").forEach(l=>{const d=y.find(({days:s})=>s===Number(l.dataset.tbillPreset));l.setAttribute("aria-pressed",String(d.rate===h.annualRate))}),t.querySelector("#tbillResults").innerHTML=C(h,e);const i=w(h),r=t.querySelector("#tbillSummary");r.className=`tbill-summary ${i.warning?"tbill-warning":""}`,r.textContent=e?i.impossible?"The target is beyond the 100-year limit. Show amounts to see the minimum monthly investment.":S(i.months):N(h,i)};t.querySelectorAll("[data-tbill-field]").forEach(i=>i.addEventListener("input",()=>{h[i.dataset.tbillField]=Number(i.value),a()})),t.querySelectorAll("[data-tbill-preset]").forEach(i=>i.addEventListener("click",()=>{h.annualRate=y.find(({days:r})=>r===Number(i.dataset.tbillPreset)).rate,a()})),a()}globalThis.PFASTBill=Object.freeze({calculate:w,markup:z,mount:G,summaryText:N,chartMarkup:R})})();
