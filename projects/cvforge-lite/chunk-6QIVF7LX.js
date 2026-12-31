import{a as b,b as J,c as W,f as Y,g as Z,h as ee,l as te,m as ie,n as ne,p as I,q as L}from"./chunk-JDBCZ4UQ.js";import{$a as U,Ba as H,Bb as P,E as $,G as _,I as k,Ia as E,Ja as y,Ka as M,L as K,La as N,Na as R,Oa as O,P as h,Ta as g,U as j,Ua as u,V,Wa as Q,Xb as S,Y as z,ab as m,ca as s,da as G,i as v,jb as X,k as C,kb as x,lb as T,o as F,ra as f,u as A,w as B,y as q,yb as d}from"./chunk-3B72OTRT.js";function oe(i){return` ${i.toLowerCase().match(/[\p{L}\p{N}]+/gu)?.join(" ")??""} `}function se(i,l){let e=l.map(t=>({mark:t,text:oe(t.claim)})).filter(({text:t})=>t.trim().length>0);return i.map(t=>{let n=oe(`${t.text} ${t.aside}`),a=e.filter(({text:r})=>n.includes(r)||r.includes(n));return a.length===0?{block:t,state:null,proofs:[]}:{block:t,state:a.every(({mark:r})=>r.proof!==null)?"proven":"unproven",proofs:a.flatMap(({mark:r})=>r.proof?[r.proof]:[])}})}function de(i,l){if(i&1&&(g(0,"span",3),x(1),u()),i&2){let e=m().$implicit;f(),T(e.block.aside)}}function le(i,l){if(i&1){let e=Q();g(0,"button",7),U("click",function(){j(e);let n=m().$index,a=m();return V(a.toggle(n))}),x(1," Prouv\xE9 "),u()}if(i&2){let e=m().$index,t=m();E("aria-expanded",t.isOpen(e))}}function ce(i,l){i&1&&(g(0,"span",5),x(1,"Sans preuve"),u())}function pe(i,l){if(i&1&&(g(0,"p"),x(1),u()),i&2){let e=l.$implicit;f(),T(e)}}function ue(i,l){if(i&1&&(g(0,"div",6),R(1,pe,2,1,"p",null,N),u()),i&2){let e=m().$implicit;f(),O(e.proofs)}}function fe(i,l){if(i&1&&(g(0,"div",1)(1,"p",2)(2,"span"),x(3),u(),y(4,de,2,1,"span",3),u(),y(5,le,2,1,"button",4)(6,ce,2,0,"span",5),y(7,ue,3,0,"div",6),u()),i&2){let e=l.$implicit,t=l.$index,n=m();X("line k-"+e.block.kind),E("data-state",e.state),f(3),T(e.block.text),f(),M(e.block.aside?4:-1),f(),M(e.state==="proven"?5:e.state==="unproven"?6:-1),f(2),M(e.state==="proven"&&n.isOpen(t)?7:-1)}}var ye=(()=>{class i{blocks=P.required();marks=P([]);initiallyOpen=P(null);rows=d(()=>se(this.blocks(),this.marks()));toggled=s(void 0);open=d(()=>{let e=this.toggled();return e===void 0?this.initiallyOpen():e});isOpen(e){return this.open()===e}toggle(e){this.toggled.set(this.isOpen(e)?null:e)}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=H({type:i,selectors:[["cvforge-cv-sheet"]],inputs:{blocks:[1,"blocks"],marks:[1,"marks"],initiallyOpen:[1,"initiallyOpen"]},decls:2,vars:0,consts:[[1,"line",3,"class"],[1,"line"],[1,"content"],[1,"aside"],["type","button",1,"tab"],[1,"tab"],[1,"proof"],["type","button",1,"tab",3,"click"]],template:function(t,n){t&1&&R(0,fe,8,7,"div",0,N),t&2&&O(n.rows())},styles:['[_nghost-%COMP%]{--tab-out: 14px;display:block;background:var(--card);box-shadow:var(--sheet-shadow);--pad: 34px;padding:var(--pad) var(--pad) calc(var(--pad) + 8px);font-size:13.5px;line-height:1.45}.line[_ngcontent-%COMP%]{position:relative}.content[_ngcontent-%COMP%]{margin:0;display:flex;justify-content:space-between;gap:14px;overflow-wrap:anywhere}.aside[_ngcontent-%COMP%]{flex:none;color:var(--muted);font-weight:400;font-size:.92em}.k-name[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]{font-size:1.95em;font-weight:650;line-height:1.15}.k-headline[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]{font-size:1.12em;margin-top:3px}.k-contact[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]{color:var(--muted);font-size:.93em;margin-top:3px}.k-section[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]{font-weight:650;font-size:1.06em;margin:1.35em 0 .5em;padding-bottom:3px;border-bottom:1px solid var(--line)}.k-entry[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]{font-weight:650;margin-top:.65em}.k-bullet[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]{padding-left:1.1em;margin-top:2px}.k-bullet[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]:before{content:"";position:absolute;left:.3em;top:.62em;width:4px;height:4px;border-radius:50%;background:var(--muted)}.k-text[_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]{margin-top:3px}[data-state][_ngcontent-%COMP%]   .content[_ngcontent-%COMP%]{background:var(--mark-soft);box-shadow:0 0 0 3px var(--mark-soft);padding-right:92px}[data-state=proven][_ngcontent-%COMP%]{--mark: var(--ok);--mark-soft: var(--ok-soft)}[data-state=unproven][_ngcontent-%COMP%]{--mark: var(--warn);--mark-soft: var(--warn-soft)}.tab[_ngcontent-%COMP%]{position:absolute;top:-3px;right:calc(-1 * var(--pad) - var(--tab-out));min-width:92px;padding:4px 10px;border:0;border-radius:0 3px 3px 0;background:var(--mark);color:#fff;font:600 12px/1.35 var(--sans);text-align:left}button.tab[_ngcontent-%COMP%]{cursor:pointer}button.tab[_ngcontent-%COMP%]:before{content:"";position:absolute;inset:-10px 0}.proof[_ngcontent-%COMP%]{margin:7px 0 10px;padding:9px 12px;border-left:3px solid var(--mark);background:var(--mark-soft);font-size:.96em}.proof[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;overflow-wrap:anywhere}.proof[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] + p[_ngcontent-%COMP%]{margin-top:6px}@media(max-width:640px){[_nghost-%COMP%]{--tab-out: 6px;--pad: 20px;font-size:13px}}'],changeDetection:0})}return i})();var D={dev:{offer:`D\xE9veloppeur Fullstack Angular / Spring Boot (H/F) - CDI, Caen
Nous recherchons un d\xE9veloppeur fullstack pour renforcer notre \xE9quipe produit.

Vos missions :
- D\xE9velopper de nouvelles fonctionnalit\xE9s en Angular et TypeScript
- Concevoir des API en Spring Boot avec PostgreSQL
- \xC9crire des tests unitaires et participer aux revues de code
- D\xE9ployer avec Docker, Kubernetes et GitLab CI

Profil :
- Vous ma\xEEtrisez Angular, Spring Boot et PostgreSQL
- Vous connaissez Docker ; Kubernetes est un plus
- Vous travaillez en m\xE9thode agile Scrum
Angular et Spring Boot sont au coeur de notre stack.`,cv:`Lina Carvalho - D\xE9veloppeuse Fullstack
Caen \xB7 lina.carvalho@mail.fr \xB7 github.com/linacarvalho

EXP\xC9RIENCE
D\xE9veloppeuse fullstack - Atelier Num\xE9rique (2023-2026)
- D\xE9veloppement d'un dashboard de supervision en Angular et TypeScript
- API REST en Spring Boot, base PostgreSQL, conteneurisation Docker
- Tests unitaires (JUnit, Jasmine), revues de code, m\xE9thode Scrum

D\xE9veloppeuse junior - WebFabrik (2022-2023)
- Sites e-commerce, int\xE9gration responsive, corrections de bugs

FORMATION
Titre professionnel Concepteur D\xE9veloppeur d'Applications (2022)`,linkedin:`Lina Carvalho
D\xE9veloppeuse Fullstack \xB7 Caen

Exp\xE9rience
D\xE9veloppeuse fullstack - Atelier Num\xE9rique (2023 - aujourd'hui)
Angular, TypeScript, Spring Boot et PostgreSQL au quotidien. Mise en place du
d\xE9ploiement continu avec GitLab CI/CD et orchestration des conteneurs sous Kubernetes.

Comp\xE9tences
Angular \xB7 TypeScript \xB7 Spring Boot \xB7 PostgreSQL \xB7 Docker \xB7 Kubernetes \xB7 GitLab CI/CD \xB7 Scrum`,adapted:`Lina Carvalho - D\xE9veloppeuse Fullstack
Caen \xB7 lina.carvalho@mail.fr \xB7 github.com/linacarvalho

EXP\xC9RIENCE
D\xE9veloppeuse fullstack - Atelier Num\xE9rique (2023-2026)
- API REST en Spring Boot, base PostgreSQL, conteneurisation Docker
- D\xE9veloppement d'un dashboard de supervision en Angular et TypeScript
- Mise en place du d\xE9ploiement continu avec GitLab CI/CD
- Orchestration des conteneurs sous Kubernetes
- Tests unitaires (JUnit, Jasmine), revues de code, m\xE9thode Scrum

D\xE9veloppeuse junior - WebFabrik (2022-2023)
- Sites e-commerce, int\xE9gration responsive, corrections de bugs

FORMATION
Titre professionnel Concepteur D\xE9veloppeur d'Applications (2022)`,proofs:["Exemple : j'ai \xE9crit le pipeline de l'\xE9quipe (build, tests, livraison) et sa documentation."]},gestion:{offer:`Assistant administratif et commercial (H/F) - CDI, Rouen
PME du secteur logistique, nous recherchons un assistant polyvalent.

Vos missions :
- Facturation et \xE9tablissement des devis clients
- Relances des impay\xE9s et suivi des r\xE8glements
- Mise \xE0 jour du CRM et des tableaux de bord Excel (tableaux crois\xE9s dynamiques)
- Accueil t\xE9l\xE9phonique, gestion des plannings

Profil :
- Vous ma\xEEtrisez Excel et les tableaux crois\xE9s dynamiques
- Une premi\xE8re exp\xE9rience en facturation est exig\xE9e
- La connaissance d'un CRM et d'un ERP est un plus`,cv:`Karim Bensa\xEFd - Assistant de gestion
Rouen \xB7 k.bensaid@mail.fr

EXP\xC9RIENCE
Assistant de gestion - Transports Lemaire (2021-2026)
- Facturation clients et fournisseurs, \xE9tablissement des devis
- Relances clients et suivi des r\xE8glements
- Saisie comptable dans l'ERP Sage, rapprochements bancaires
- Accueil t\xE9l\xE9phonique et gestion du courrier

FORMATION
BTS Gestion de la PME (2019)`,linkedin:`Karim Bensa\xEFd
Assistant de gestion \xB7 Rouen

Exp\xE9rience
Assistant de gestion - Transports Lemaire (2021 - aujourd'hui)
Facturation, devis et relances clients. Gestion d'un CRM (HubSpot) pour le suivi
commercial. Reporting via tableaux crois\xE9s dynamiques sous Excel. \xC9laboration des
plannings de tourn\xE9es.

Comp\xE9tences
Facturation \xB7 Devis \xB7 Relances \xB7 Sage \xB7 CRM HubSpot \xB7 Excel \xB7 Tableaux crois\xE9s dynamiques \xB7 Plannings`,adapted:`Karim Bensa\xEFd - Assistant de gestion
Rouen \xB7 k.bensaid@mail.fr

EXP\xC9RIENCE
Assistant de gestion - Transports Lemaire (2021-2026)
- Facturation clients et fournisseurs, \xE9tablissement des devis
- Relances des impay\xE9s et suivi des r\xE8glements
- Suivi commercial dans le CRM HubSpot, tableaux crois\xE9s dynamiques sous Excel
- Accueil t\xE9l\xE9phonique, \xE9laboration des plannings de tourn\xE9es
- Saisie comptable dans l'ERP Sage, rapprochements bancaires

FORMATION
BTS Gestion de la PME (2019)`,proofs:["Exemple : je suivais les impay\xE9s chaque semaine, dans un tableau partag\xE9 avec la comptable."]}};var ae=40,me="L'analyse n'a pas abouti. R\xE9essaie dans un instant.",he="Le PDF n'a pas pu \xEAtre cr\xE9\xE9. R\xE9essaie dans un instant.",ge="Le PDF est t\xE9l\xE9charg\xE9, mais le suivi de candidature n'a pas pu \xEAtre cr\xE9\xE9. R\xE9essaie le t\xE9l\xE9chargement.",ve="Le statut n'a pas pu \xEAtre enregistr\xE9. R\xE9essaie.",Ie=(()=>{class i{offers=h(Y);variants=h(Z);applications=h(ee);cv=h(te);profile=h(W);destroyRef=h(z);constructor(){G(()=>{this.cvText(),this.adaptedText(),this.exportReady.set(!1)}),this.restoreDraft(),this.keepDraft()}step=s(1);offerText=s("");cvText=s("");linkedinText=s("");offer=s(null);analysis=s(null);busy=s(!1);error=s(null);adaptedText=s("");confirmedAdditions=s(new Set);additions=s([]);additionProofs=s(new Map);exampleProofs=s([]);provenCount=d(()=>this.additions().filter((e,t)=>this.additionProofs().has(t)).length);marks=d(()=>this.additions().map((e,t)=>({claim:e,proof:this.additionProofs().get(t)?.text??null})));exportReady=s(!1);variant=s(null);application=s(null);exportBusy=s(!1);exportNotice=s(null);trackNotice=s(null);offerId=null;diffSignature=null;variantText=null;offerReady=d(()=>this.offerText().trim().length>=ae);cvReady=d(()=>this.cvText().trim().length>=ae);canAnalyse=d(()=>this.offerReady()&&this.cvReady());hasUnsavedWork=d(()=>(this.offerText().trim().length>0||this.adaptedText().trim().length>0)&&this.application()===null);draftPending=s(!1);lockedReason(e){return(e===2||e===3)&&!this.analysis()?"Commence par comparer ton CV \xE0 l'offre (\xE9tape 1).":e===4&&!this.adaptedText().trim()?"Adapte d'abord ton CV (\xE9tape 3).":e===5&&!this.exportReady()?"Confirme d'abord chaque ajout dans l'Avant / Apr\xE8s (\xE9tape 4).":null}goTo(e){this.lockedReason(e)===null&&(e===3&&!this.adaptedText().trim()&&this.adaptedText.set(this.cvText()),this.setStep(e))}reset(){this.cvText.set(""),this.newApplication()}newApplication(){this.offerText.set(""),this.linkedinText.set(""),this.offer.set(null),this.analysis.set(null),this.busy.set(!1),this.error.set(null),this.adaptedText.set(""),this.clearConfirmations(),this.exampleProofs.set([]),this.exportReady.set(!1),this.variant.set(null),this.application.set(null),this.exportBusy.set(!1),this.exportNotice.set(null),this.trackNotice.set(null),this.offerId=null,this.diffSignature=null,this.variantText=null,this.setStep(1)}setStep(e){this.step.set(e),window.scrollTo({top:0})}downloadPdf(){let e=this.offer();if(!e||this.exportBusy()||!this.exportReady())return;this.exportBusy.set(!0),this.exportNotice.set(null);let t=this.adaptedText(),n=this.variant(),a=n&&this.variantText===t?C(n):this.offers.generateVariant(e.id,{adapted_text:t,additions:this.additions().map((o,p)=>({text:o,proof_id:this.additionProofs().get(p)?.id??null}))}),r=!1;a.pipe(k(o=>{this.variant.set(o),this.variantText=t}),_(o=>this.variants.pdf(o.id).pipe(F(p=>({variant:o,blob:p})))),_(({variant:o,blob:p})=>{ie(p,`cv-adapte-${ne(e.title,"offre")}.pdf`),r=!0;let c=this.application();return c?.variant_id===o.id?C(c):c?this.applications.update(c.id,{variant_id:o.id}):this.applications.create({offer_id:e.id,variant_id:o.id})}),b(this.destroyRef)).subscribe({next:o=>{this.application.set(o),this.exportBusy.set(!1),this.saveDraft(),this.exportNotice.set(I("PDF t\xE9l\xE9charg\xE9. Il est dans tes t\xE9l\xE9chargements."))},error:o=>{let p=r?ge:he;this.exportNotice.set(L(S(o,p))),this.exportBusy.set(!1)}})}setApplicationStatus(e){let t=this.application();return t?(this.trackNotice.set(null),this.applications.update(t.id,{status:e}).pipe(k({next:n=>{this.application.set(n),this.trackNotice.set(I("Suivi enregistr\xE9."))},error:n=>this.trackNotice.set(L(S(n,ve)))}))):v}liveMatch(e){return this.offerId?this.offers.matching(this.offerId,{text:e}):v}buildPrompt(e){return this.offerId?this.offers.copilotPrompt(this.offerId,{text:this.cvText(),kind:e}):v}adaptWithApi(e){return this.offerId?this.offers.adapt(this.offerId,{text:this.cvText(),kind:e}):v}syncDiffSignature(){let e=`${this.cvText()}\0${this.adaptedText()}`;e!==this.diffSignature&&(this.diffSignature=e,this.clearConfirmations())}toggleConfirmation(e){let t=new Set(this.confirmedAdditions());t.has(e)?t.delete(e):t.add(e),this.confirmedAdditions.set(t)}linkProof(e,t){let n=new Map(this.additionProofs());t?n.set(e,t):n.delete(e),this.additionProofs.set(n)}preview(e){return this.cv.preview(e)}tryExample(e){this.reset(),this.loadSample(e),this.adaptedText.set(D[e].adapted),this.exampleProofs.set(D[e].proofs),this.analyse()}resume(){this.analysis()||!this.canAnalyse()||this.analyse(this.adaptedText().trim()?3:2)}loadSample(e){let t=D[e];this.offerText.set(t.offer),this.cvText.set(t.cv),this.linkedinText.set(t.linkedin)}analyse(e=2){if(!this.canAnalyse()||this.busy())return;this.application()&&this.offer()?.raw_text!==this.offerText()&&(this.offerId=null,this.variant.set(null),this.application.set(null),this.adaptedText.set("")),this.busy.set(!0),this.error.set(null),(this.offerId?this.offers.update(this.offerId,{raw_text:this.offerText()}):this.offers.create({raw_text:this.offerText()})).pipe(_(n=>{this.offerId=n.id,this.offer.set(n);let a=this.linkedinText().trim();return A({cv:this.offers.matching(n.id,{text:this.cvText()}),linkedin:a?this.offers.matching(n.id,{text:a}):C(null)})}),b(this.destroyRef)).subscribe({next:({cv:n,linkedin:a})=>{this.analysis.set(this.combine(n,a)),this.busy.set(!1),this.setStep(e)},error:n=>{this.error.set(S(n,me)),this.busy.set(!1)}})}clearConfirmations(){this.confirmedAdditions.set(new Set),this.additions.set([]),this.additionProofs.set(new Map)}restoreDraft(){A({draft:this.cv.draft(),profile:this.profile.get()}).pipe(B(()=>v),b(this.destroyRef)).subscribe(({draft:e,profile:t})=>{this.offerText()||this.cvText()||this.adaptedText()||(this.offerText.set(e.offer_text),this.cvText.set(e.cv_text||(t.raw_import_text??"")),this.linkedinText.set(e.linkedin_text),this.adaptedText.set(e.adapted_text))})}keepDraft(){J(this.draft).pipe($(1),k(()=>this.draftPending.set(!0)),q(600),b()).subscribe(()=>this.saveDraft())}saveDraft(){this.cv.saveDraft(this.draft()).pipe(b(this.destroyRef)).subscribe({next:()=>this.draftPending.set(!1),error:()=>this.draftPending.set(!0)})}draft=d(()=>{let e=this.application()!==null;return{offer_text:e?"":this.offerText(),cv_text:this.cvText(),linkedin_text:e?"":this.linkedinText(),adapted_text:e?"":this.adaptedText()}});combine(e,t){let n=new Set((t?.keywords??[]).filter(o=>o.covered).map(o=>o.keyword)),a=e.keywords.map(o=>({keyword:o.keyword,frequency:o.frequency,bucket:o.covered?"cv":n.has(o.keyword)?"linkedin":"none"})),r=null;if(t){let o=a.reduce((c,w)=>c+w.frequency,0),p=a.filter(c=>c.bucket!=="none").reduce((c,w)=>c+w.frequency,0);r=o?Math.round(100*p/o):0}return{scoreCv:e.score,scorePotential:r,hasLinkedin:t!==null,keywords:a}}static \u0275fac=function(t){return new(t||i)};static \u0275prov=K({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})();export{ye as a,D as b,Ie as c};
