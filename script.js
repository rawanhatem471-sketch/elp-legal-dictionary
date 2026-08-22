const terms = [
  {
    id:"legal-entity", ar:"الكيان القانوني", en:"Legal Entity", category:"Commercial Law",
    short:"A person or organization recognized by law as an independent unit with legal rights and obligations.",
    full:"A natural or legal person recognized by law as an independent entity with its own legal rights and obligations. Depending on its legal nature, it may enter into contracts, hold rights, assume obligations, conduct legal and financial activities, and participate in legal transactions and proceedings.",
    keywords:["طبيعة العمل","Nature of business","نوع النشاط","Type of activity"],
    related:["commerce","company","registration"]
  },
  {
    id:"tax-card", ar:"رقم البطاقة الضريبية", en:"Tax Card Number", category:"Commercial Law",
    short:"A unique identification number issued by the tax authority to identify a taxpayer and track tax obligations.",
    full:"A unique identification number issued by the tax authority to individuals or companies registered for tax purposes. It is used to identify the taxpayer and track tax obligations and taxable financial transactions, including dealings with tax authorities, tax returns, payments, and procedures connected with taxable activity or income.",
    keywords:["الرقم الضريبي","Tax number","معرف الضرائب","Tax ID"],
    related:["tax-authority","transactions","obligations"]
  },
  {
    id:"contract", ar:"العقد", en:"Contract", category:"Civil Law",
    short:"An agreement between parties that creates, changes, or ends legal obligations.",
    full:"A legally recognized agreement between two or more parties that establishes obligations or rights according to applicable law. Its effect depends on the parties, subject matter, required formalities, and the rules governing the agreement.",
    keywords:["اتفاق","Agreement","التزام","Obligation"],
    related:["legal-entity","liability","registration"]
  },
  {
    id:"registration", ar:"التسجيل", en:"Registration", category:"Commercial Law",
    short:"The formal recording of a person, entity, right, or activity with a competent authority.",
    full:"A formal administrative or legal process through which specified information, rights, activities, or entities are recorded with a competent authority. Registration may establish, evidence, or facilitate recognition of a legal status depending on the applicable rules.",
    keywords:["قيد","Record","سجل","Register"],
    related:["legal-entity","tax-card","company"]
  },
  {
    id:"liability", ar:"المسؤولية القانونية", en:"Legal Liability", category:"Civil Law",
    short:"The legal responsibility for an act, omission, damage, or obligation under applicable law.",
    full:"A legal responsibility that may arise when a person or entity is required by law to answer for an act, omission, damage, or breach of an obligation. The consequences depend on the applicable legal rules and circumstances.",
    keywords:["مسؤولية","Responsibility","تعويض","Compensation"],
    related:["contract","legal-entity","obligations"]
  },
  {
    id:"power-of-attorney", ar:"التوكيل", en:"Power of Attorney", category:"Procedural Law",
    short:"A legal authorization allowing one person to act on behalf of another within specified powers.",
    full:"A legal authorization by which one person grants another person authority to perform specified acts or represent them within the scope of the authorization. The extent and effect of the authority depend on its wording and applicable law.",
    keywords:["وكالة","Agency","تفويض","Authorization"],
    related:["legal-entity","contract","registration"]
  },
  {
    id:"plaintiff", ar:"المدعي", en:"Plaintiff", category:"Procedural Law",
    short:"The party who brings a civil or other legal claim before a competent court.",
    full:"The party who initiates a legal proceeding by presenting a claim or seeking a remedy before a competent court or authority. The precise terminology and procedural role can vary according to the type of proceeding.",
    keywords:["صاحب الدعوى","Claimant","دعوى","Claim"],
    related:["defendant","judgment","evidence"]
  },
  {
    id:"defendant", ar:"المدعى عليه", en:"Defendant", category:"Procedural Law",
    short:"The party against whom a legal claim or proceeding is brought.",
    full:"The party named in a legal proceeding against whom a claim, request, or allegation is made. The defendant may respond to the claim and exercise procedural rights available under the applicable rules.",
    keywords:["طرف الدعوى","Party","رد","Response"],
    related:["plaintiff","judgment","evidence"]
  },
  {
    id:"evidence", ar:"الدليل", en:"Evidence", category:"Procedural Law",
    short:"Information or material presented to support or challenge a fact or legal claim.",
    full:"Information, documents, testimony, or other admissible material used in a legal proceeding to establish, support, or challenge facts relevant to the dispute. Rules on admissibility and weight depend on the applicable procedure.",
    keywords:["إثبات","Proof","مستند","Document"],
    related:["plaintiff","defendant","judgment"]
  },
  {
    id:"judgment", ar:"الحكم القضائي", en:"Judgment", category:"Procedural Law",
    short:"A formal decision issued by a competent court resolving a matter before it.",
    full:"A formal decision issued by a competent court in a proceeding. A judgment may determine rights, obligations, claims, or other matters placed before the court, subject to applicable procedural and substantive rules.",
    keywords:["قرار قضائي","Court decision","قضاء","Court"],
    related:["plaintiff","defendant","evidence"]
  },
  {
    id:"tax-authority", ar:"الجهاز الضريبي", en:"Tax Authority", category:"Tax Law",
    short:"The competent public authority responsible for administering and enforcing tax rules.",
    full:"The competent public authority responsible for administering tax legislation, receiving required filings, collecting taxes, and carrying out tax-related procedures within its legal mandate.",
    keywords:["الضرائب","Tax administration","مصلحة الضرائب","Tax office"],
    related:["tax-card","transactions","obligations"]
  },
  {
    id:"obligations", ar:"الالتزامات", en:"Obligations", category:"Civil Law",
    short:"Legal duties that require a person or entity to perform, give, or refrain from an act.",
    full:"Legal duties owed by one party to another or imposed by law. An obligation may require a person or entity to give something, perform an act, or refrain from an act, with consequences determined by applicable law.",
    keywords:["واجبات","Duties","حق","Right"],
    related:["contract","liability","legal-entity"]
  },

  {
    id:"delegation", ar:"التفويض", en:"Delegation", category:"Administrative Law",
    short:"The assignment of specific tasks or responsibilities to another party while the delegating party retains ultimate responsibility.",
    full:"The act of assigning another party, such as an employee, agent, or subcontractor, to perform specific tasks, duties, or responsibilities on behalf of the delegating party, while the delegating party retains ultimate responsibility and accountability for the delegated work.",
    keywords:["الإنابة","Authorization","التكليف","Assignment"],
    related:["power-of-attorney","obligations","legal-entity"]
  },
  {
    id:"quality-control", ar:"مراقبة الجودة", en:"Quality Control", category:"Commercial Law",
    short:"The process of checking whether work complies with specified contractual standards and requirements.",
    full:"The process of verifying that completed work complies with the specifications and standards set out in a contract through inspections, testing, and other control procedures, including identifying and addressing defects or non-compliance.",
    keywords:["ضبط الجودة","Quality Assurance","التأكد من الجودة","Quality Verification"],
    related:["contract","obligations","registration"]
  },
  {
    id:"termination", ar:"فسخ العقد", en:"Termination", category:"Civil Law",
    short:"The legal ending of a contract before its full execution, according to the contract and applicable law.",
    full:"The legal ending of a contract before its full execution, whether by agreement of the parties or because of a breach of contractual obligations, in accordance with the terms of the contract and applicable law.",
    keywords:["إنهاء العقد","Contract Termination","إنهاء التعاقد","Termination of Agreement"],
    related:["contract","liability","obligations"]
  },
  {
    id:"commercial-agent", ar:"وكيل تجاري", en:"Commercial Agent", category:"Commercial Law",
    short:"An agent who represents a principal in commercial transactions, including sales and purchases.",
    full:"A person or entity acting on behalf of a principal in commercial transactions, such as negotiating or carrying out sales and purchases, within the authority granted to the agent.",
    keywords:["وكالة تجارية","Commercial Agency","سمسار","Broker"],
    related:["contract","power-of-attorney","legal-entity"]
  },
  {
    id:"duty-to-notify", ar:"واجب الإخطار", en:"Duty to Notify", category:"Commercial Law",
    short:"An obligation to inform the relevant party of important information related to a legal or commercial relationship.",
    full:"An obligation of a party, such as an agent, to inform the other party of important information relevant to the legal or commercial relationship, subject to the applicable agreement and legal rules.",
    keywords:["الشفافية","Transparency","الإفصاح","Disclosure"],
    related:["commercial-agent","obligations","contract"]
  },
  {
    id:"confidentiality", ar:"السرية", en:"Confidentiality", category:"Civil Law",
    short:"The obligation to protect confidential information from unauthorized disclosure or use.",
    full:"An obligation to keep confidential information protected from unauthorized disclosure or use. The scope of confidentiality may depend on the agreement, the nature of the information, and applicable law.",
    keywords:["واجب الولاء","Duty of Loyalty","علاقة محل الثقة","Fiduciary Relationship"],
    related:["contract","obligations","commercial-agent"]
  },
  {
    id:"contract-term", ar:"مدة العقد", en:"Contract Term", category:"Civil Law",
    short:"The period during which a contract remains valid and its obligations apply.",
    full:"The period during which a contract remains in force and the rights and obligations established by it generally apply, subject to its terms and applicable law.",
    keywords:["تجديد العقد","Contract Renewal","انتهاء العقد","Contract Expiration","مدة الالتزام","Obligation Period"],
    related:["contract","termination","obligations"]
  },
  {
    id:"competent-jurisdiction", ar:"الاختصاص القضائي", en:"Competent Jurisdiction", category:"Administrative Law",
    short:"The court or judicial authority legally competent to hear a particular dispute.",
    full:"The court or judicial authority that has legal competence to hear and determine a particular dispute, based on applicable rules governing jurisdiction and the subject matter or circumstances of the case.",
    keywords:["النزاع القضائي","Legal Dispute","مكان التقاضي","Litigation Venue","التحكيم الدولي","International Arbitration"],
    related:["plaintiff","defendant","judgment"]
  }
];

const state = {
  query:"",
  category:"All",
  letter:"All",
  sort:"az",
  lang:"en",
  current:null
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function normalize(v){
  return String(v).toLocaleLowerCase("ar-EG").normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
}

function getCategories(){
  return ["All", ...new Set(terms.map(t=>t.category))];
}

function saveRecent(id){
  if(!id) return;

  let list = JSON.parse(localStorage.getItem("elpRecent") || "[]");
  list = [id, ...list.filter(x=>x!==id)].slice(0,8);
  localStorage.setItem("elpRecent", JSON.stringify(list));
}

function getRecent(){
  return JSON.parse(localStorage.getItem("elpRecent") || "[]")
    .map(id=>terms.find(t=>t.id===id))
    .filter(Boolean);
}

function getFavorites(){
  const ids = JSON.parse(localStorage.getItem("elpFavorites") || "[]");
  return ids.map(id=>terms.find(t=>t.id===id)).filter(Boolean);
}

function isFavorite(id){
  return getFavorites().some(t=>t.id===id);
}

function toggleFavorite(id){
  let ids = JSON.parse(localStorage.getItem("elpFavorites") || "[]");
  ids = ids.includes(id) ? ids.filter(x=>x!==id) : [id,...ids];

  localStorage.setItem("elpFavorites", JSON.stringify(ids));

  renderResults();
  renderFeatured();
  renderRecent();
  renderFavorites();

  if(state.current) renderDetail(state.current);
}

function card(t){
  return `<article class="term-card">
    <div class="term-top">
      <div>
        <div class="term-ar" dir="rtl">${t.ar}</div>
        <div class="term-en">${t.en}</div>
      </div>
      <span class="category-pill">${t.category}</span>
    </div>

    <p class="term-short">${t.short}</p>

    <div class="card-actions">
      <button class="open-term" data-open="${t.id}">View full definition →</button>
      <button class="star ${isFavorite(t.id) ? "saved":""}" data-fav="${t.id}" title="Save term">
        ${isFavorite(t.id) ? "★":"☆"}
      </button>
    </div>
  </article>`;
}

function bindCards(){
  $$("[data-open]").forEach(btn=>{
    btn.onclick=()=>openTerm(btn.dataset.open);
  });

  $$("[data-fav]").forEach(btn=>{
    btn.onclick=()=>toggleFavorite(btn.dataset.fav);
  });
}

function renderCategoryCards(){
  const labels = [
    ["Commercial Law","01","Companies, registration & business"],
    ["Civil Law","02","Contracts, duties & liability"],
    ["Procedural Law","03","Claims, courts & evidence"],
    ["Tax Law","04","Tax administration & obligations"],
    ["Administrative Law","05","Public administration & authority"]
  ];

  $("#categoryCards").innerHTML = labels.map(([name,note,desc])=>`
    <div class="category-card" data-category-card="${name}">
      <div class="category-icon">${note}</div>
      <h3>${name}</h3>
      <p>${desc}</p>
    </div>
  `).join("");

  $$("[data-category-card]").forEach(c=>c.onclick=()=>{
    state.category=c.dataset.categoryCard;
    state.letter="All";
    state.query="";
    $("#searchInput").value="";
    location.hash="dictionary";
    renderFilters();
    renderResults();
  });
}

function renderFeatured(){
  $("#featuredTerms").innerHTML = terms.slice(0,3).map(card).join("");
  bindCards();
}

function renderFilters(){
  $("#categoryFilters").innerHTML = getCategories().map(c=>
    `<button class="cat-btn ${state.category===c?"active":""}" data-cat="${c}">${c}</button>`
  ).join("");

  $$("[data-cat]").forEach(b=>b.onclick=()=>{
    state.category=b.dataset.cat;
    state.letter="All";
    renderFilters();
    renderResults();
  });

  const letters = [
    "All",
    "ا","ب","ت","ث","ج","ح","خ",
    "د","ذ","ر","ز","س","ش","ص","ض",
    "ط","ظ","ع","غ","ف","ق","ك","ل",
    "م","ن","ه","و","ي"
  ];

  $("#alphabet").innerHTML = letters.map(l=>
    `<button class="letter-btn ${state.letter===l?"active":""}" data-letter="${l}">${l}</button>`
  ).join("");

  $$("[data-letter]").forEach(b=>b.onclick=()=>{
    state.letter=b.dataset.letter;
    renderAlphabet();
    renderResults();
  });
}

function renderAlphabet(){
  $$(".letter-btn").forEach(b=>{
    b.classList.toggle("active",b.dataset.letter===state.letter);
  });
}

function matchesLetter(t){
  if(state.letter==="All") return true;

  return normalize(t.ar).startsWith(normalize(state.letter));
}

function filteredTerms(){
  const q=normalize(state.query);

  let list=terms.filter(t=>{
    const hay=[
      t.ar,
      t.en,
      t.short,
      t.full,
      ...t.keywords
    ].map(normalize).join(" ");

    return (!q || hay.includes(q)) &&
      (state.category==="All" || t.category===state.category) &&
      matchesLetter(t);
  });

  list.sort((a,b)=>{
    const x=a.en.toLowerCase();
    const y=b.en.toLowerCase();

    return state.sort==="az"
      ? x.localeCompare(y)
      : y.localeCompare(x);
  });

  return list;
}

function similarTerms(q){
  const nq=normalize(q);

  if(!nq) return [];

  const tokens=nq.split(/\s+/).filter(Boolean);

  return terms.map(t=>{
    const hay=normalize([
      t.ar,
      t.en,
      ...t.keywords
    ].join(" "));

    let score=0;

    tokens.forEach(tok=>{
      if(hay.includes(tok)) score+=2;
    });

    if(normalize(t.en).startsWith(nq)) score+=3;

    return {t,score};
  })
  .filter(x=>x.score>0)
  .sort((a,b)=>b.score-a.score)
  .slice(0,4)
  .map(x=>x.t);
}

function renderResults(){
  const list=filteredTerms();

  $("#resultCount").textContent=
    `${list.length} term${list.length===1?"":"s"}`;

  $("#activeFilterText").textContent=[
    state.category!=="All"?state.category:"",
    state.letter!=="All"?`Letter ${state.letter}`:"",
    state.query?`Search: "${state.query}"`:""
  ]
  .filter(Boolean)
  .join(" • ");

  $("#resultsGrid").innerHTML=list.map(card).join("");

  bindCards();

  const exact=terms.some(t=>
    normalize(t.en)===normalize(state.query) ||
    normalize(t.ar)===normalize(state.query)
  );

  const box=$("#noExactMatch");

  if(state.query && !exact){

    const similar=similarTerms(state.query);

    if(similar.length){

      box.classList.remove("hidden");

      box.innerHTML=`
        <strong>No exact match found.</strong>
        <span>
          Here are some terms that may be related to
          “${escapeHtml(state.query)}”:
          ${similar.map(t=>
            `<button class="related-link" data-open="${t.id}">
              ${escapeHtml(t.en)}
            </button>`
          ).join(" ")}
        </span>
      `;

      $$("[data-open]",box).forEach(b=>
        b.onclick=()=>openTerm(b.dataset.open)
      );

    }else if(!list.length){

      box.classList.remove("hidden");

      box.innerHTML=`
        <strong>No exact match found.</strong>
        <span>
          We could not find a close demo term for
          “${escapeHtml(state.query)}”.
          Try another keyword or browse by category.
        </span>
      `;

    }else{
      box.classList.add("hidden");
    }

  }else{
    box.classList.add("hidden");
  }
}

function escapeHtml(s){
  return String(s).replace(
    /[&<>"']/g,
    c=>({
      "&":"&amp;",
      "<":"&lt;",
      ">":"&gt;",
      "\"":"&quot;",
      "'":"&#039;"
    }[c])
  );
}

function openTerm(id){
  const t=terms.find(x=>x.id===id);

  if(!t) return;

  state.current=t;

  saveRecent(id);

  renderDetail(t);

  location.hash="details";

  renderRecent();
}

function renderDetail(t){

  const related=t.related
    .map(id=>terms.find(x=>x.id===id))
    .filter(Boolean);

  $("#detailContent").innerHTML=`
    <article class="detail-shell">

      <div class="detail-hero">

        <div class="detail-category">
          ${t.category.toUpperCase()}
        </div>

        <h1 class="detail-title" dir="rtl">
          ${t.ar}
        </h1>

        <div class="detail-english">
          ${t.en}
        </div>

        <div class="detail-actions">

          <button data-fav="${t.id}">
            ${isFavorite(t.id)?"★ Saved":"☆ Save term"}
          </button>

          <button id="printBtn">
            Print
          </button>

        </div>

      </div>

      <div class="detail-body">

        <div class="definition-tabs">

          <button class="tab active" data-tab="simple">
            Simple Definition
          </button>

          <button class="tab" data-tab="expanded">
            Expanded Definition
          </button>

        </div>

        <div id="definitionText" class="definition">
          ${t.short}
        </div>

        <div class="detail-columns">

          <div>

            <div class="info-section">

              <h3>
                Keywords & synonyms
              </h3>

              <div class="keyword-list">
                ${t.keywords.map(k=>
                  `<span class="keyword">${k}</span>`
                ).join("")}
              </div>

            </div>

            <div class="info-section" style="margin-top:25px">

              <h3>
                Related legal terms
              </h3>

              <div class="related-list">

                ${related.map(r=>
                  `<button class="related-link" data-open="${r.id}">
                    ${r.ar} · ${r.en}
                  </button>`
                ).join("")}

              </div>

            </div>

          </div>

          <div class="info-section">

            <h3>
              ELP connection
            </h3>

            <p class="term-short">
              Related ELP content can be connected here in a future integrated version.
            </p>

          </div>

        </div>

        <div class="disclaimer">
          Prototype content only. Definitions are demo material for training and should not be presented as authoritative legal advice.
        </div>

      </div>

    </article>
  `;

  $$("[data-fav]",$("#detailContent")).forEach(b=>{
    b.onclick=()=>toggleFavorite(b.dataset.fav);
  });

  $("#printBtn").onclick=()=>window.print();

  $$("[data-tab]").forEach(tab=>{
    tab.onclick=()=>{

      $$("[data-tab]").forEach(x=>
        x.classList.remove("active")
      );

      tab.classList.add("active");

      const el=$("#definitionText");

      el.classList.remove("arabic");

      el.textContent=
        tab.dataset.tab==="simple"
          ? t.short
          : t.full;
    };
  });

  $$("[data-open]",$("#detailContent")).forEach(b=>{
    b.onclick=()=>openTerm(b.dataset.open);
  });
}

function renderRecent(){

  const list=getRecent();

  $("#recentGrid").innerHTML=list.map(card).join("");

  $("#emptyRecent").classList.toggle(
    "hidden",
    list.length>0
  );

  bindCards();
}

function renderFavorites(){

  const list=getFavorites();

  $("#favoritesGrid").innerHTML=list.map(card).join("");

  $("#emptyFavorites").classList.toggle(
    "hidden",
    list.length>0
  );

  bindCards();
}

function navigate(){

  const hash=
    location.hash.replace("#","") || "home";

  $$(".page-section").forEach(s=>{
    s.classList.toggle(
      "active",
      s.id===hash
    );
  });

  $$(".main-nav a").forEach(a=>{
    a.classList.toggle(
      "active",
      a.dataset.nav===hash
    );
  });

  if(hash==="dictionary"){
    renderFilters();
    renderResults();
  }

  if(hash==="recent"){
    renderRecent();
  }

  if(hash==="favorites"){
    renderFavorites();
  }

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });
}

$("#heroSearchForm").onsubmit=e=>{

  e.preventDefault();

  state.query=$("#heroSearch").value.trim();

  state.category="All";
  state.letter="All";

  $("#searchInput").value=state.query;

  if(state.query){

    const found=terms.find(t=>
      normalize(t.en)===normalize(state.query) ||
      normalize(t.ar)===normalize(state.query)
    );

    if(found){
      saveRecent(found.id);
    }
  }

  location.hash="dictionary";

  renderFilters();
  renderResults();
};

$("#searchInput").oninput=e=>{
  state.query=e.target.value;
  renderResults();
};

$("#sortSelect").onchange=e=>{
  state.sort=e.target.value;
  renderResults();
};

$("#clearFilters").onclick=()=>{

  state.query="";
  state.category="All";
  state.letter="All";

  $("#searchInput").value="";

  renderFilters();
  renderResults();
};

$$(".hint").forEach(h=>h.onclick=()=>{

  $("#heroSearch").value=h.dataset.search;

  state.query=h.dataset.search;
  state.category="All";
  state.letter="All";

  $("#searchInput").value=state.query;

  location.hash="dictionary";

  renderFilters();
  renderResults();
});

$("#backToResults").onclick=()=>{
  location.hash="dictionary";
};

$("#themeBtn").onclick=()=>{

  document.body.classList.toggle("dark");

  localStorage.setItem(
    "elpTheme",
    document.body.classList.contains("dark")
      ? "dark"
      : "light"
  );
};

if(localStorage.getItem("elpTheme")==="dark"){
  document.body.classList.add("dark");
}

window.addEventListener("hashchange",navigate);

renderCategoryCards();
renderFeatured();
renderFilters();
renderResults();
renderRecent();
renderFavorites();
navigate();
