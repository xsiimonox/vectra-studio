var Ee=Object.defineProperty;var st=Object.getOwnPropertyDescriptor;var ct=(r,t)=>{for(var e in t)Ee(r,e,{get:t[e],enumerable:!0})};var f=(r,t,e,n)=>{for(var i=n>1?void 0:n?st(t,e):t,a=r.length-1,o;a>=0;a--)(o=r[a])&&(i=(n?o(t,e,i):o(i))||i);return n&&i&&Ee(t,e,i),i};var j=window,W=j.ShadowRoot&&(j.ShadyCSS===void 0||j.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ne=Symbol(),Pe=new WeakMap,I=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==ne)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(W&&t===void 0){let n=e!==void 0&&e.length===1;n&&(t=Pe.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&Pe.set(e,t))}return t}toString(){return this.cssText}},B=r=>new I(typeof r=="string"?r:r+"",void 0,ne),ie=(r,...t)=>{let e=r.length===1?r[0]:t.reduce(((n,i,a)=>n+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[a+1]),r[0]);return new I(e,r,ne)},re=(r,t)=>{W?r.adoptedStyleSheets=t.map((e=>e instanceof CSSStyleSheet?e:e.styleSheet)):t.forEach((e=>{let n=document.createElement("style"),i=j.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=e.cssText,r.appendChild(n)}))},G=W?r=>r:r=>r instanceof CSSStyleSheet?(t=>{let e="";for(let n of t.cssRules)e+=n.cssText;return B(e)})(r):r;var ae,V=window,Ae=V.trustedTypes,lt=Ae?Ae.emptyScript:"",Te=V.reactiveElementPolyfillSupport,se={toAttribute(r,t){switch(t){case Boolean:r=r?lt:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,t){let e=r;switch(t){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},qe=(r,t)=>t!==r&&(t==t||r==r),oe={attribute:!0,type:String,converter:se,reflect:!1,hasChanged:qe},ce="finalized",w=class extends HTMLElement{constructor(){super(),this._$Ei=new Map,this.isUpdatePending=!1,this.hasUpdated=!1,this._$El=null,this._$Eu()}static addInitializer(t){var e;this.finalize(),((e=this.h)!==null&&e!==void 0?e:this.h=[]).push(t)}static get observedAttributes(){this.finalize();let t=[];return this.elementProperties.forEach(((e,n)=>{let i=this._$Ep(n,e);i!==void 0&&(this._$Ev.set(i,n),t.push(i))})),t}static createProperty(t,e=oe){if(e.state&&(e.attribute=!1),this.finalize(),this.elementProperties.set(t,e),!e.noAccessor&&!this.prototype.hasOwnProperty(t)){let n=typeof t=="symbol"?Symbol():"__"+t,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){let a=this[t];this[e]=i,this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)||oe}static finalize(){if(this.hasOwnProperty(ce))return!1;this[ce]=!0;let t=Object.getPrototypeOf(this);if(t.finalize(),t.h!==void 0&&(this.h=[...t.h]),this.elementProperties=new Map(t.elementProperties),this._$Ev=new Map,this.hasOwnProperty("properties")){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...Object.getOwnPropertySymbols(e)];for(let i of n)this.createProperty(i,e[i])}return this.elementStyles=this.finalizeStyles(this.styles),!0}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let i of n)e.unshift(G(i))}else t!==void 0&&e.push(G(t));return e}static _$Ep(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}_$Eu(){var t;this._$E_=new Promise((e=>this.enableUpdating=e)),this._$AL=new Map,this._$Eg(),this.requestUpdate(),(t=this.constructor.h)===null||t===void 0||t.forEach((e=>e(this)))}addController(t){var e,n;((e=this._$ES)!==null&&e!==void 0?e:this._$ES=[]).push(t),this.renderRoot!==void 0&&this.isConnected&&((n=t.hostConnected)===null||n===void 0||n.call(t))}removeController(t){var e;(e=this._$ES)===null||e===void 0||e.splice(this._$ES.indexOf(t)>>>0,1)}_$Eg(){this.constructor.elementProperties.forEach(((t,e)=>{this.hasOwnProperty(e)&&(this._$Ei.set(e,this[e]),delete this[e])}))}createRenderRoot(){var t;let e=(t=this.shadowRoot)!==null&&t!==void 0?t:this.attachShadow(this.constructor.shadowRootOptions);return re(e,this.constructor.elementStyles),e}connectedCallback(){var t;this.renderRoot===void 0&&(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(t=this._$ES)===null||t===void 0||t.forEach((e=>{var n;return(n=e.hostConnected)===null||n===void 0?void 0:n.call(e)}))}enableUpdating(t){}disconnectedCallback(){var t;(t=this._$ES)===null||t===void 0||t.forEach((e=>{var n;return(n=e.hostDisconnected)===null||n===void 0?void 0:n.call(e)}))}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$EO(t,e,n=oe){var i;let a=this.constructor._$Ep(t,n);if(a!==void 0&&n.reflect===!0){let o=(((i=n.converter)===null||i===void 0?void 0:i.toAttribute)!==void 0?n.converter:se).toAttribute(e,n.type);this._$El=t,o==null?this.removeAttribute(a):this.setAttribute(a,o),this._$El=null}}_$AK(t,e){var n;let i=this.constructor,a=i._$Ev.get(t);if(a!==void 0&&this._$El!==a){let o=i.getPropertyOptions(a),c=typeof o.converter=="function"?{fromAttribute:o.converter}:((n=o.converter)===null||n===void 0?void 0:n.fromAttribute)!==void 0?o.converter:se;this._$El=a,this[a]=c.fromAttribute(e,o.type),this._$El=null}}requestUpdate(t,e,n){let i=!0;t!==void 0&&(((n=n||this.constructor.getPropertyOptions(t)).hasChanged||qe)(this[t],e)?(this._$AL.has(t)||this._$AL.set(t,e),n.reflect===!0&&this._$El!==t&&(this._$EC===void 0&&(this._$EC=new Map),this._$EC.set(t,n))):i=!1),!this.isUpdatePending&&i&&(this._$E_=this._$Ej())}async _$Ej(){this.isUpdatePending=!0;try{await this._$E_}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var t;if(!this.isUpdatePending)return;this.hasUpdated,this._$Ei&&(this._$Ei.forEach(((i,a)=>this[a]=i)),this._$Ei=void 0);let e=!1,n=this._$AL;try{e=this.shouldUpdate(n),e?(this.willUpdate(n),(t=this._$ES)===null||t===void 0||t.forEach((i=>{var a;return(a=i.hostUpdate)===null||a===void 0?void 0:a.call(i)})),this.update(n)):this._$Ek()}catch(i){throw e=!1,this._$Ek(),i}e&&this._$AE(n)}willUpdate(t){}_$AE(t){var e;(e=this._$ES)===null||e===void 0||e.forEach((n=>{var i;return(i=n.hostUpdated)===null||i===void 0?void 0:i.call(n)})),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$Ek(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$E_}shouldUpdate(t){return!0}update(t){this._$EC!==void 0&&(this._$EC.forEach(((e,n)=>this._$EO(n,this[n],e))),this._$EC=void 0),this._$Ek()}updated(t){}firstUpdated(t){}};w[ce]=!0,w.elementProperties=new Map,w.elementStyles=[],w.shadowRootOptions={mode:"open"},Te?.({ReactiveElement:w}),((ae=V.reactiveElementVersions)!==null&&ae!==void 0?ae:V.reactiveElementVersions=[]).push("1.6.3");var le,K=window,T=K.trustedTypes,Me=T?T.createPolicy("lit-html",{createHTML:r=>r}):void 0,ue="$lit$",$=`lit$${(Math.random()+"").slice(9)}$`,De="?"+$,dt=`<${De}>`,P=document,H=()=>P.createComment(""),C=r=>r===null||typeof r!="object"&&typeof r!="function",Oe=Array.isArray,ut=r=>Oe(r)||typeof r?.[Symbol.iterator]=="function",de=`[ 	
\f\r]`,R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ne=/-->/g,Le=/>/g,S=RegExp(`>|${de}(?:([^\\s"'>=/]+)(${de}*=${de}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ie=/'/g,Re=/"/g,Fe=/^(?:script|style|textarea|title)$/i,ze=r=>(t,...e)=>({_$litType$:r,strings:t,values:e}),d=ze(1),Y=ze(2),A=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),He=new WeakMap,E=P.createTreeWalker(P,129,null,!1);function Ue(r,t){if(!Array.isArray(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Me!==void 0?Me.createHTML(t):t}var ht=(r,t)=>{let e=r.length-1,n=[],i,a=t===2?"<svg>":"",o=R;for(let c=0;c<e;c++){let s=r[c],u,p,v=-1,m=0;for(;m<s.length&&(o.lastIndex=m,p=o.exec(s),p!==null);)m=o.lastIndex,o===R?p[1]==="!--"?o=Ne:p[1]!==void 0?o=Le:p[2]!==void 0?(Fe.test(p[2])&&(i=RegExp("</"+p[2],"g")),o=S):p[3]!==void 0&&(o=S):o===S?p[0]===">"?(o=i??R,v=-1):p[1]===void 0?v=-2:(v=o.lastIndex-p[2].length,u=p[1],o=p[3]===void 0?S:p[3]==='"'?Re:Ie):o===Re||o===Ie?o=S:o===Ne||o===Le?o=R:(o=S,i=void 0);let b=o===S&&r[c+1].startsWith("/>")?" ":"";a+=o===R?s+dt:v>=0?(n.push(u),s.slice(0,v)+ue+s.slice(v)+$+b):s+$+(v===-2?(n.push(void 0),c):b)}return[Ue(r,a+(r[e]||"<?>")+(t===2?"</svg>":"")),n]},D=class r{constructor({strings:t,_$litType$:e},n){let i;this.parts=[];let a=0,o=0,c=t.length-1,s=this.parts,[u,p]=ht(t,e);if(this.el=r.createElement(u,n),E.currentNode=this.el.content,e===2){let v=this.el.content,m=v.firstChild;m.remove(),v.append(...m.childNodes)}for(;(i=E.nextNode())!==null&&s.length<c;){if(i.nodeType===1){if(i.hasAttributes()){let v=[];for(let m of i.getAttributeNames())if(m.endsWith(ue)||m.startsWith($)){let b=p[o++];if(v.push(m),b!==void 0){let y=i.getAttribute(b.toLowerCase()+ue).split($),x=/([.?@])?(.*)/.exec(b);s.push({type:1,index:a,name:x[2],strings:y,ctor:x[1]==="."?pe:x[1]==="?"?me:x[1]==="@"?ge:M})}else s.push({type:6,index:a})}for(let m of v)i.removeAttribute(m)}if(Fe.test(i.tagName)){let v=i.textContent.split($),m=v.length-1;if(m>0){i.textContent=T?T.emptyScript:"";for(let b=0;b<m;b++)i.append(v[b],H()),E.nextNode(),s.push({type:2,index:++a});i.append(v[m],H())}}}else if(i.nodeType===8)if(i.data===De)s.push({type:2,index:a});else{let v=-1;for(;(v=i.data.indexOf($,v+1))!==-1;)s.push({type:7,index:a}),v+=$.length-1}a++}}static createElement(t,e){let n=P.createElement("template");return n.innerHTML=t,n}};function q(r,t,e=r,n){var i,a,o,c;if(t===A)return t;let s=n!==void 0?(i=e._$Co)===null||i===void 0?void 0:i[n]:e._$Cl,u=C(t)?void 0:t._$litDirective$;return s?.constructor!==u&&((a=s?._$AO)===null||a===void 0||a.call(s,!1),u===void 0?s=void 0:(s=new u(r),s._$AT(r,e,n)),n!==void 0?((o=(c=e)._$Co)!==null&&o!==void 0?o:c._$Co=[])[n]=s:e._$Cl=s),s!==void 0&&(t=q(r,s._$AS(r,t.values),s,n)),t}var he=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){var e;let{el:{content:n},parts:i}=this._$AD,a=((e=t?.creationScope)!==null&&e!==void 0?e:P).importNode(n,!0);E.currentNode=a;let o=E.nextNode(),c=0,s=0,u=i[0];for(;u!==void 0;){if(c===u.index){let p;u.type===2?p=new O(o,o.nextSibling,this,t):u.type===1?p=new u.ctor(o,u.name,u.strings,this,t):u.type===6&&(p=new ve(o,this,t)),this._$AV.push(p),u=i[++s]}c!==u?.index&&(o=E.nextNode(),c++)}return E.currentNode=P,a}v(t){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}},O=class r{constructor(t,e,n,i){var a;this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=i,this._$Cp=(a=i?.isConnected)===null||a===void 0||a}get _$AU(){var t,e;return(e=(t=this._$AM)===null||t===void 0?void 0:t._$AU)!==null&&e!==void 0?e:this._$Cp}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=q(this,t,e),C(t)?t===h||t==null||t===""?(this._$AH!==h&&this._$AR(),this._$AH=h):t!==this._$AH&&t!==A&&this._(t):t._$litType$!==void 0?this.g(t):t.nodeType!==void 0?this.$(t):ut(t)?this.T(t):this._(t)}k(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}$(t){this._$AH!==t&&(this._$AR(),this._$AH=this.k(t))}_(t){this._$AH!==h&&C(this._$AH)?this._$AA.nextSibling.data=t:this.$(P.createTextNode(t)),this._$AH=t}g(t){var e;let{values:n,_$litType$:i}=t,a=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=D.createElement(Ue(i.h,i.h[0]),this.options)),i);if(((e=this._$AH)===null||e===void 0?void 0:e._$AD)===a)this._$AH.v(n);else{let o=new he(a,this),c=o.u(this.options);o.v(n),this.$(c),this._$AH=o}}_$AC(t){let e=He.get(t.strings);return e===void 0&&He.set(t.strings,e=new D(t)),e}T(t){Oe(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,i=0;for(let a of t)i===e.length?e.push(n=new r(this.k(H()),this.k(H()),this,this.options)):n=e[i],n._$AI(a),i++;i<e.length&&(this._$AR(n&&n._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){var n;for((n=this._$AP)===null||n===void 0||n.call(this,!1,!0,e);t&&t!==this._$AB;){let i=t.nextSibling;t.remove(),t=i}}setConnected(t){var e;this._$AM===void 0&&(this._$Cp=t,(e=this._$AP)===null||e===void 0||e.call(this,t))}},M=class{constructor(t,e,n,i,a){this.type=1,this._$AH=h,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=a,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=h}get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(t,e=this,n,i){let a=this.strings,o=!1;if(a===void 0)t=q(this,t,e,0),o=!C(t)||t!==this._$AH&&t!==A,o&&(this._$AH=t);else{let c=t,s,u;for(t=a[0],s=0;s<a.length-1;s++)u=q(this,c[n+s],e,s),u===A&&(u=this._$AH[s]),o||(o=!C(u)||u!==this._$AH[s]),u===h?t=h:t!==h&&(t+=(u??"")+a[s+1]),this._$AH[s]=u}o&&!i&&this.j(t)}j(t){t===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},pe=class extends M{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===h?void 0:t}},pt=T?T.emptyScript:"",me=class extends M{constructor(){super(...arguments),this.type=4}j(t){t&&t!==h?this.element.setAttribute(this.name,pt):this.element.removeAttribute(this.name)}},ge=class extends M{constructor(t,e,n,i,a){super(t,e,n,i,a),this.type=5}_$AI(t,e=this){var n;if((t=(n=q(this,t,e,0))!==null&&n!==void 0?n:h)===A)return;let i=this._$AH,a=t===h&&i!==h||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==h&&(i===h||a);a&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var e,n;typeof this._$AH=="function"?this._$AH.call((n=(e=this.options)===null||e===void 0?void 0:e.host)!==null&&n!==void 0?n:this.element,t):this._$AH.handleEvent(t)}},ve=class{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){q(this,t)}};var Ce=K.litHtmlPolyfillSupport;Ce?.(D,O),((le=K.litHtmlVersions)!==null&&le!==void 0?le:K.litHtmlVersions=[]).push("2.8.0");var je=(r,t,e)=>{var n,i;let a=(n=e?.renderBefore)!==null&&n!==void 0?n:t,o=a._$litPart$;if(o===void 0){let c=(i=e?.renderBefore)!==null&&i!==void 0?i:null;a._$litPart$=o=new O(t.insertBefore(H(),c),c,void 0,e??{})}return o._$AI(r),o};var fe,_e;var k=class extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t,e;let n=super.createRenderRoot();return(t=(e=this.renderOptions).renderBefore)!==null&&t!==void 0||(e.renderBefore=n.firstChild),n}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=je(e,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),(t=this._$Do)===null||t===void 0||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this._$Do)===null||t===void 0||t.setConnected(!1)}render(){return A}};k.finalized=!0,k._$litElement$=!0,(fe=globalThis.litElementHydrateSupport)===null||fe===void 0||fe.call(globalThis,{LitElement:k});var We=globalThis.litElementPolyfillSupport;We?.({LitElement:k});((_e=globalThis.litElementVersions)!==null&&_e!==void 0?_e:globalThis.litElementVersions=[]).push("3.3.3");var Be=B(`/* Aquarium Studio 0.2.0. Layout and device behavior stay with each component. */
:host {
  --aq-background:#f3f7f8;--aq-surface:#ffffff;--aq-text:#17323a;--aq-muted:#526970;
  --aq-accent:#087b85;--aq-on-accent:#ffffff;--aq-border:#d4e1e5;
  --aq-success:#176b50;--aq-warning:#805000;--aq-danger:#b52e43;
  color-scheme:light;
}
@media(prefers-color-scheme:dark){:host(:not([data-aquarium-theme="light"])) {
  --aq-background:#0b151b;--aq-surface:#12232c;--aq-text:#eaf3f5;--aq-muted:#a1b4bc;
  --aq-accent:#59d6cf;--aq-on-accent:#0b151b;--aq-border:#34505c;
  --aq-success:#76d5b0;--aq-warning:#f5c56b;--aq-danger:#ff9bab;color-scheme:dark;
}}
:host([data-aquarium-theme="dark"]) {
  --aq-background:#0b151b;--aq-surface:#12232c;--aq-text:#eaf3f5;--aq-muted:#a1b4bc;
  --aq-accent:#59d6cf;--aq-on-accent:#0b151b;--aq-border:#34505c;
  --aq-success:#76d5b0;--aq-warning:#f5c56b;--aq-danger:#ff9bab;color-scheme:dark;
}
:host {
  --aq-bg:var(--primary-background-color,var(--aq-background));
  --aq-card:var(--card-background-color,var(--aq-surface));
  --aq-fg:var(--primary-text-color,var(--aq-text));
  --aq-secondary:var(--secondary-text-color,var(--aq-muted));
  --reef:var(--aq-accent);--ink:var(--aq-fg);--text:var(--aq-fg);
  --muted:var(--aq-secondary);--sub:var(--aq-secondary);--blue:var(--aq-accent);
  --line:var(--aq-border);--card:var(--aq-card);
  display:block;color:var(--aq-fg);background:var(--aq-bg);
  font:400 16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
}
*{box-sizing:border-box}
.app,main{background:var(--aq-bg)}
header,.head{background:var(--aq-bg);border-color:var(--aq-border);color:var(--aq-fg)}
main{max-width:1280px;margin-inline:auto}
h1{font-size:clamp(30px,4vw,44px);line-height:1.15;letter-spacing:-.035em;font-weight:650}
h2,.card h2,.box h2,.panel h2{font-size:18px;line-height:1.35;letter-spacing:-.015em;font-weight:650}
h3{font-size:15px}.eyebrow,.brand small{color:var(--aq-accent);font-size:13px;letter-spacing:.1em}
p,small,footer,.muted,.subtle,.intro,.section-note,.hero-caption,
.metric small,.metric-head,.metric-foot,.value small,.metric .value small,
.toolbar label,.field,.range,.range-label,.active-scene,.chart h3 small,
.dial small,.dial-inner small,.range-row small,.mode-note span,.firmware-lamp dt{
  color:var(--aq-secondary);font-size:13px;line-height:1.5;
}
.card,.panel,.box,.metric,.editor,article,ha-card,.control-tile,.summary,.transfer-card{
  color:var(--aq-fg);background:var(--aq-card);border:1px solid var(--aq-border);
  border-radius:16px;box-shadow:none;backdrop-filter:none;
}
.metric:before{background:var(--aq-accent)}
.value,.aq-value,.dial b,.dial-value,.summary-number{color:var(--aq-fg);font-variant-numeric:tabular-nums;font-weight:650}
.value{font-size:36px;letter-spacing:-.025em}.summary .eyebrow{color:var(--aq-accent)}.summary .subtle{color:var(--aq-secondary)}
button,select,input:not([type=range]):not([type=checkbox]):not([type=radio]){
  min-height:44px;border:1px solid var(--aq-border);border-radius:10px;
  background:var(--aq-card);color:var(--aq-fg);font:inherit;padding:10px 14px;
}
button{font-size:14px;font-weight:600;box-shadow:none}
button:hover:enabled{background:var(--aq-bg);border-color:var(--aq-accent);transform:none}
button.primary,.tabs button[aria-pressed=true],.tabs .selected,.period .active{
  color:var(--aq-on-accent);background:var(--aq-accent);border-color:var(--aq-accent);box-shadow:none;
}
button.primary:hover:enabled{color:var(--aq-on-accent);background:var(--aq-accent)}
.secondary,.tabs,.period{background:var(--aq-bg);border-color:var(--aq-border)}
.tabs button{color:var(--aq-secondary);background:transparent}
.tabs button[aria-pressed=true],.tabs button.selected{color:var(--aq-on-accent);background:var(--aq-accent)}
nav{border-color:var(--aq-border)}nav .active{color:var(--aq-accent);border-color:var(--aq-accent)}
.point-list button[aria-pressed=true]{background:var(--aq-bg);color:var(--aq-accent);border-color:var(--aq-accent)}
button:disabled,select:disabled,input:disabled{opacity:.55;cursor:not-allowed}
:focus-visible,input:focus-visible,select:focus-visible,button:focus-visible,summary:focus-visible{
  outline:3px solid var(--aq-accent);outline-offset:3px;
}
input[type=range]{accent-color:var(--c,var(--aq-accent));min-height:44px}
:host(jebao-studio-panel) input[type=range]{height:44px;background:transparent}
:host(jebao-studio-panel) input[type=range]::-webkit-slider-runnable-track{height:5px;border-radius:8px;background:linear-gradient(90deg,var(--aq-accent) var(--value),var(--aq-border) var(--value))}
:host(jebao-studio-panel) input[type=range]::-webkit-slider-thumb{margin-top:-7.5px}
:host(jebao-studio-panel) input[type=range]::-moz-range-track{height:5px;border-radius:8px;background:var(--aq-border)}
input[type=checkbox],input[type=radio]{accent-color:var(--aq-accent)}
.control-label,.range-label,.mode-picker{color:var(--aq-fg)}
.control-label output,.control-label>span:last-child{color:var(--aq-accent)}
.pill,.tag,.badge,.status,.mode-note,.studio-item,.metric,.entity-code,details,.group-member{
  background:var(--aq-card);border-color:var(--aq-border);color:var(--aq-fg);
}
.pill.live,.status,.mode-note strong,.entity-code{color:var(--aq-accent)}
.group-member:has(:checked){background:var(--aq-bg);border-color:var(--aq-accent)}
.notice,.offline-note,.update-note,.empty{background:var(--aq-bg);border-color:var(--aq-border);color:var(--aq-secondary)}
.notice:not(:empty){background:var(--aq-bg);border-color:var(--aq-warning);color:var(--aq-warning)}
.danger,.destructive,.error,.notice.error,.log .error{background:var(--aq-card);color:var(--aq-danger);border-color:var(--aq-danger)}
.disabled-note,.log .warning{color:var(--aq-warning)!important}
.dial{background:conic-gradient(from 225deg,var(--aq-accent) calc(var(--level)*2.7deg),var(--aq-border) 0deg,var(--aq-border) 270deg,transparent 270deg)}
.dial:before{background:var(--aq-card)}.track{background:var(--aq-border)}
.grid line{stroke:var(--aq-border)}.grid text,.axis text{fill:var(--aq-secondary)}
.range,.legend,.log time,.firmware-lamp summary small{font-size:13px;color:var(--aq-secondary)}
.log,.log li,.control-area,.mode-picker,.chart,.edit-grid,.slider,.save-actions,.firmware-lamp .fw-detail{border-color:var(--aq-border)}
.transfer-overlay{background:color-mix(in srgb,var(--aq-background) 88%,transparent)}
.transfer-card p{color:var(--aq-secondary)}.transfer-spinner{border-color:var(--aq-border);border-top-color:var(--aq-accent)}
.empty-chart,.bottom p,.bottom small,.wave-note,footer,.field,.check,.device label,.toolbar label{font-size:13px}
summary{min-height:44px;align-content:center;color:var(--aq-fg)}
details.actions{display:block}
@media(max-width:599px){main{padding-inline:16px}.card,.panel,.box,.metric,.editor,article{padding:16px;border-radius:16px}.form-grid{grid-template-columns:minmax(0,1fr)}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
`);function Ge(r,t){typeof t=="boolean"?r.setAttribute("data-aquarium-theme",t?"dark":"light"):r.removeAttribute("data-aquarium-theme")}var Ve=r=>t=>typeof t=="function"?((e,n)=>(customElements.define(e,n),n))(r,t):((e,n)=>{let{kind:i,elements:a}=n;return{kind:i,elements:a,finisher(o){customElements.define(e,o)}}})(r,t);var mt=(r,t)=>t.kind==="method"&&t.descriptor&&!("value"in t.descriptor)?{...t,finisher(e){e.createProperty(t.key,r)}}:{kind:"field",key:Symbol(),placement:"own",descriptor:{},originalKey:t.key,initializer(){typeof t.initializer=="function"&&(this[t.key]=t.initializer.call(this))},finisher(e){e.createProperty(t.key,r)}},gt=(r,t,e)=>{t.constructor.createProperty(e,r)};function X(r){return(t,e)=>e!==void 0?gt(r,t,e):mt(r,t)}function _(r){return X({...r,state:!0})}var be,pn=((be=window.HTMLSlotElement)===null||be===void 0?void 0:be.prototype.assignedElements)!=null?(r,t)=>r.assignedElements(t):(r,t)=>r.assignedNodes(t).filter((e=>e.nodeType===Node.ELEMENT_NODE));var Ke,N;(function(r){r.language="language",r.system="system",r.comma_decimal="comma_decimal",r.decimal_comma="decimal_comma",r.space_comma="space_comma",r.none="none"})(Ke||(Ke={})),(function(r){r.language="language",r.system="system",r.am_pm="12",r.twenty_four="24"})(N||(N={}));var vt=function(r){if(r.time_format===N.language||r.time_format===N.system){var t=r.time_format===N.language?r.language:void 0,e=new Date().toLocaleString(t);return e.includes("AM")||e.includes("PM")}return r.time_format===N.am_pm};var Ye=function(r,t){return ft(t).format(r)},ft=function(r){return new Intl.DateTimeFormat(r.language,{hour:"numeric",minute:"2-digit",hour12:vt(r)})};var z={};ct(z,{default:()=>xt,editor:()=>_t,scene_card:()=>bt,schedule_card:()=>yt});var _t={entity:"Scene selection entity",entity_helper:"The select.*_scene_selection entity for the tank this card should control.",device_id:"Light or pump device",device_id_helper:"Any one light or pump in the schedule group this card should show -- never the Tank device itself."},bt={title:"Scene",running_normal_schedule:"Running the normal schedule.",active_suffix:"active",remaining_suffix:"remaining",normal_schedule_tile:"Normal schedule",entity_not_found:"Entity not found:"},yt={loading:"Loading\u2026",device_not_found:"This device could not be found.",no_tank_found:"This device isn't linked to a Mobius tank.",group_not_found:"Couldn't find this device's own schedule group.",light_title:"Light Schedule",pump_title:"Pump Schedule",lunar_phases_active:"Lunar phases active",lunar_enable:"Enable moon cycle tracking",lunar_disable:"Disable moon cycle tracking",moon_phase_new:"New Moon",moon_phase_waxing_crescent:"Waxing Crescent",moon_phase_waxing_gibbous:"Waxing Gibbous",moon_phase_full:"Full Moon",moon_phase_waning_gibbous:"Waning Gibbous",moon_phase_waning_crescent:"Waning Crescent",scene_running_instead:"is running instead of the schedule",remaining_suffix:"remaining",speed_not_reliable:"speed (flow reading not reliable on this device)",no_flow_data:"No flow or speed data available.",currently_running:"Currently running",edit_schedule:"Edit schedule",is_unavailable:"is unavailable.",are_unavailable:"are unavailable.",no_channel_data:"No channel data available -- every light in this group is currently unavailable.",overall_intensity:"Overall intensity",loading_history:"Loading history\u2026",no_history_yet:"No history recorded yet today.",back:"Back",period_day:"Day",period_night:"Night",period_sunrise:"Sunrise",period_sunset:"Sunset",time:"Time",period:"Period",mode:"Mode",cancel:"Cancel",save:"Save",parent_pump:"Parent pump",no_other_pumps:"No other pumps found on this tank.",anti_sync:"Anti-Sync",ecosmart_back:"EcoSmart Back",reverse_hint:"A negative value reverses rotation direction, on pumps that support it.",schedule_saved:"Schedule saved.",saving_schedule:"Saving\u2026",save_schedule:"Save schedule to device",app_cache_note:"The Mobius app keeps its own copy of the schedule and won't show changes made here. To bring it up to date, download the .mob file after saving and import it in the app.",mixed_channels_note:"These lights don't all have the same channels; each is sent only the channels it has.",add_point:"Add point",delete:"Delete",variance_none:"None",variance_low:"Low",variance_medium:"Medium",variance_high:"High",download_mob:"Download .mob",exporting_mob:"Exporting\u2026",load_mob:"Load .mob",importing_mob:"Loading\u2026",mob_wrong_extension:"Please choose a .mob file.",mob_invalid_json:"This file doesn't look like a valid .mob file.",seconds_unit:"s"},xt={editor:_t,scene_card:bt,schedule_card:yt};var wt={en:z};function Xe(r,t){let e=t.split(".").reduce((n,i)=>n&&typeof n=="object"?n[i]:void 0,r);return typeof e=="string"?e:void 0}function l(r,t){let e=(t||(typeof navigator<"u"?navigator.language:"en")).split("-")[0].toLowerCase(),n=wt[e]??z;return Xe(n,r)??Xe(z,r)??r}function Je(r){let t=Math.floor(r/60),e=r%60;return`${t}:${String(e).padStart(2,"0")}`}function Ze(r,t=Date.now()){let e=typeof r.ends_at=="string"?Date.parse(r.ends_at):NaN;if(!Number.isNaN(e))return Math.max(0,Math.round((e-t)/1e3));let n=r.duration_remaining_seconds;return typeof n=="number"?n:void 0}var Z=class{constructor(t){this._host=t}sync(t){t&&this._handle===void 0?this._handle=setInterval(()=>this._host.requestUpdate(),1e3):t||this.stop()}stop(){this._handle!==void 0&&(clearInterval(this._handle),this._handle=void 0)}};function $t(r){return r.length<=1?r[0]||"":r.length===2?`${r[0]} and ${r[1]}`:`${r.slice(0,-1).join(", ")}, and ${r[r.length-1]}`}var Q=600,ee=200,kt={coolwhite:"#d6ecff",blue:"#2f6fed",royalblue:"#4169e1",green:"#43a047",red:"#e53935",uv:"#9400d3",warmwhite:"#ffe0b2",violet:"#8a2be2",deepblue:"#1a237e",deepred:"#b71c1c",neutralwhite:"#f5f5dc",yellow:"#fdd835",amber:"#ffb300",farred:"#4a0000",moonlight:"#7986cb",moonlightwhite:"#c5cae9",moonlightblue:"#5c6bc0",cyan:"#00bcd4",lime:"#c0ca33",blueandwhite:"#90a4ae",redandwhite:"#ef9a9a",uv_plus:"#7b1fa2",white:"#e0e0e0"},Qe=["#4fc3f7","#ff8a65","#aed581","#ba68c8","#ffd54f"];function U(r){let t=kt[r.toLowerCase()];if(t)return t;let e=0;for(let n=0;n<r.length;n++)e=e*31+r.charCodeAt(n)>>>0;return Qe[e%Qe.length]}var St=new Set(["Time","StartTime","EndTime","BigTime","OnTime","OffTime"]);function te(r,t,e){return Math.min(e,Math.max(t,r))}function ye(r){return"mode"in r}function et(r){return(r&6)===6?"sunrise":(r&10)===10?"sunset":r&2?"night":"day"}function Et(r,t){let e=t?.locale?.language;switch(r){case"mdi:moon-new":return l("schedule_card.moon_phase_new",e);case"mdi:moon-waxing-crescent":return l("schedule_card.moon_phase_waxing_crescent",e);case"mdi:moon-waxing-gibbous":return l("schedule_card.moon_phase_waxing_gibbous",e);case"mdi:moon-full":return l("schedule_card.moon_phase_full",e);case"mdi:moon-waning-gibbous":return l("schedule_card.moon_phase_waning_gibbous",e);case"mdi:moon-waning-crescent":return l("schedule_card.moon_phase_waning_crescent",e);default:return""}}function tt(r){switch(r){case"sunrise":return l("schedule_card.period_sunrise");case"sunset":return l("schedule_card.period_sunset");case"night":return l("schedule_card.period_night");default:return l("schedule_card.period_day")}}function Pt(r){let t=Math.floor(r/60),e=r%60;return`${t}:${String(e).padStart(2,"0")}`}function At(r){let t=r.locale?.time_format;if(t==="12hour"||t==="am_pm"||t==="12")return!0;if(t==="24hour"||t==="24")return!1;let e=t==="language"?r.locale?.language:void 0;return new Intl.DateTimeFormat(e,{hour:"numeric"}).resolvedOptions().hour12??!1}function nt(r){let t=Number(r);return Number.isFinite(t)?String(Math.round(t)):r}function L(r){return r instanceof Error?r.message:String(r)}function xe(r){return!!r&&r.state!=="unavailable"&&r.state!=="unknown"}function it(r,t){return t?Ye(r,t):`${r.getHours()}:${String(r.getMinutes()).padStart(2,"0")}`}function we(r){return Object.entries(r.channel_entity_ids??{}).filter(t=>!!t[1])}function $e(){return Date.now()-1440*60*1e3}function Tt(r,t,e){let n=[],i=new Date(r);for(i.setMinutes(0,0,0);i.getTime()<r||i.getHours()%e!==0;)i.setHours(i.getHours()+1);for(;i.getTime()<=t;)n.push(i.getTime()),i.setHours(i.getHours()+e);return n}var rt=["Sinusoidal","Logarithmic","Linear"],qt={day:1,night:3,sunrise:7,sunset:11};function ke(r,t){return r!=="Sync"?r:t===180?"AntiSync":"Sync"}function at(r){return r==="AntiSync"?l("schedule_card.anti_sync"):r==="EcoSmartBack"?l("schedule_card.ecosmart_back"):r}function Mt(r){return r.flatMap(t=>t==="Sync"?["Sync","AntiSync"]:[t])}var g=class extends k{constructor(){super(...arguments);this._loading=!1;this._pendingLunarToggle=!1;this._channelHistoryByEntity={};this._historyLoading=!1;this._view="glance";this._scheduleLoading=!1;this._schedulePoints=[];this._savingSchedule=!1;this._saveScheduleSucceeded=!1;this._exportingMob=!1;this._importingMob=!1;this._editingIndex=null;this._isNewPoint=!1;this._otherPumps=[];this._countdown=new Z(this)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._historyRefreshHandle),this._countdown.stop()}setConfig(e){if(!e||!e.device_id)throw new Error('vectra-studio-schedule-card: "device_id" is required (a light or pump device, never the Tank itself)');this._config=e,this._resolvedFor=void 0,this._group=void 0,this._error=void 0}getCardSize(){return this._group?.kind==="light"?6:4}getGridOptions(){return this._group?.kind==="light"?{columns:12,rows:7,min_columns:4,max_columns:12,min_rows:5,max_rows:10}:{columns:6,rows:4,min_columns:3,max_columns:12,min_rows:3,max_rows:6}}static getStubConfig(){return{device_id:""}}static getConfigForm(){return{schema:[{name:"device_id",required:!0,selector:{device:{integration:"vectra_studio"}}}],computeLabel:e=>e.name==="device_id"?l("editor.device_id"):void 0,computeHelper:e=>e.name==="device_id"?l("editor.device_id_helper"):void 0}}willUpdate(){!this.hass||!this._config||this._resolvedFor!==this._config.device_id&&this._resolveGroup()}async _resolveGroup(){let e=this._config.device_id;this._resolvedFor=e,this._loading=!0,this._error=void 0;try{let n=this.hass.devices?.[e];if(!n)throw new Error(l("schedule_card.device_not_found"));let i=n.via_device_id;if(!i)throw new Error(l("schedule_card.no_tank_found"));let a=await this.hass.callWS({type:"vectra_studio/resolve_schedule_groups",device_id:i}),o=a.groups.find(c=>c.members.some(s=>s.device_id===e));if(!o)throw new Error(l("schedule_card.group_not_found"));this._group=o,this._otherPumps=a.groups.filter(c=>c.kind==="pump").flatMap(c=>c.members).filter(c=>c.device_id!==e),clearInterval(this._historyRefreshHandle),o.kind==="light"&&(this._fetchChannelHistory(o),this._historyRefreshHandle=setInterval(()=>this._fetchChannelHistory(o),g.HISTORY_REFRESH_INTERVAL_MS))}catch(n){this._error=L(n),this._group=void 0}finally{this._loading=!1}}async _fetchChannelHistory(e){let n=e.members.flatMap(i=>Object.values(i.channel_entity_ids??{})).filter(i=>!!i);if(n.length!==0){this._historyLoading=!0;try{let i=await this.hass.callWS({type:"history/history_during_period",start_time:new Date($e()).toISOString(),entity_ids:n,no_attributes:!0,minimal_response:!0}),a={};for(let[o,c]of Object.entries(i))a[o]=c.map(s=>({t:(s.lu??s.lc??0)*1e3,v:Number(s.s)})).filter(s=>Number.isFinite(s.v));this._channelHistoryByEntity=a}catch{this._channelHistoryByEntity={}}finally{this._historyLoading=!1}}}_finishEditing(e){e&&this._isNewPoint&&this._editingIndex!=null&&(this._schedulePoints=this._schedulePoints.filter((n,i)=>i!==this._editingIndex)),this._editingIndex=null,this._workingPoint=void 0,this._isNewPoint=!1}_closeEdit(){this._finishEditing(!0),this._view="glance",this._saveScheduleError=void 0,this._saveScheduleSucceeded=!1}_startEditingPoint(e){this._editingIndex=e,this._isNewPoint=!1;let n=this._schedulePoints[e];this._workingPoint=ye(n)?{...n,params:{...n.params}}:{...n,channels:{...n.channels}}}_cancelEditingPoint(){this._finishEditing(!0)}_saveEditingPoint(){if(this._editingIndex==null||!this._workingPoint)return;let e=[...this._schedulePoints];e[this._editingIndex]=this._workingPoint,this._schedulePoints=e,this._finishEditing(!1)}_deleteEditingPoint(){this._editingIndex!=null&&(this._schedulePoints=this._schedulePoints.filter((e,n)=>n!==this._editingIndex),this._finishEditing(!1))}_updateWorkingPointTime(e){this._workingPoint&&(this._workingPoint={...this._workingPoint,time_minutes:e})}_updateWorkingPointPeriod(e){this._workingPoint&&(this._workingPoint={...this._workingPoint,flags:qt[e]})}_updateWorkingPumpMode(e){let n=this._workingPoint;if(!n||!this._group)return;let i=e==="AntiSync"?"Sync":e,a=e==="AntiSync"?180:i==="Sync"||i==="EcoSmartBack"?0:void 0,o=this._group.mode_params?.[i]??[],c={};for(let s of o)s==="PhaseShift"&&a!==void 0?c[s]=a:s in n.params?c[s]=n.params[s]:s==="RampType"?c[s]=rt[0]:s==="ParentSerial"?c[s]=this._otherPumps[0]?.serial??"":c[s]=this._defaultParamValue(i,s);this._workingPoint={...n,mode:i,params:c}}_updateWorkingPumpParam(e,n){let i=this._workingPoint;i&&(this._workingPoint={...i,params:{...i.params,[e]:n}})}async _openEdit(){this._view="edit",this._scheduleLoading=!0,this._scheduleError=void 0;try{let e=await this.hass.callWS({type:"vectra_studio/read_schedule_group",device_id:this._config.device_id});this._schedulePoints=e.points}catch(e){this._scheduleError=L(e),this._schedulePoints=[]}finally{this._scheduleLoading=!1}}async _saveScheduleToDevice(){this._savingSchedule=!0,this._saveScheduleError=void 0,this._saveScheduleSucceeded=!1;try{let e=this._schedulePoints.map(n=>ye(n)?{...n,flags:1}:n);await this.hass.callService("vectra_studio","write_schedule_group",{device_id:this._config.device_id,points:e}),this._saveScheduleSucceeded=!0,setTimeout(()=>{this._saveScheduleSucceeded=!1},4e3)}catch(e){this._saveScheduleError=L(e)}finally{this._savingSchedule=!1}}async _exportMob(){this._exportingMob=!0,this._mobError=void 0;try{let e=await this.hass.callWS({type:"vectra_studio/export_schedule_group_mob",device_id:this._config.device_id}),n=new Blob([JSON.stringify(e.mob,null,2)],{type:"application/json"}),i=URL.createObjectURL(n),a=document.createElement("a");a.href=i,a.download=`${this._config.device_id}.mob`,a.click(),URL.revokeObjectURL(i)}catch(e){this._mobError=L(e)}finally{this._exportingMob=!1}}_triggerMobFilePicker(){this._mobError=void 0,this.shadowRoot?.querySelector(".mob-file-input")?.click()}async _handleMobFileSelected(e){let n=e.target,i=n.files?.[0];if(n.value="",!!i){if(!i.name.toLowerCase().endsWith(".mob")){this._mobError=l("schedule_card.mob_wrong_extension");return}this._importingMob=!0,this._mobError=void 0;try{let a=await i.text(),o;try{o=JSON.parse(a)}catch{throw new Error(l("schedule_card.mob_invalid_json"))}let c=await this.hass.callWS({type:"vectra_studio/parse_schedule_mob",device_id:this._config.device_id,mob:o});this._schedulePoints=c.points,this._finishEditing(!1)}catch(a){this._mobError=L(a)}finally{this._importingMob=!1}}}_activeSceneState(e){let n=e?.scene_entity_id?this.hass.states[e.scene_entity_id]:void 0;return n&&n.state!=="None"&&n.state!=="unavailable"?n:void 0}_renderSceneBanner(){let e=this._activeSceneState(this._group);if(this._countdown.sync(!!e?.attributes.ends_at),!e)return h;let n=Ze(e.attributes);return d`
      <div class="scene-banner">
        <ha-icon icon="mdi:auto-mode"></ha-icon>
        <span>
          <strong>${e.state}</strong> ${l("schedule_card.scene_running_instead")}
          ${n!=null&&n>0?d`(${Je(n)} ${l("schedule_card.remaining_suffix")})`:h}
        </span>
      </div>
    `}_showMoreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_currentModeText(e,n){let i=this._activeSceneState(e);if(i)return i.state;if(!n)return;let a=n.attributes,o=at(ke(n.state,a.PhaseShift)),c=a.ParentSerial;if(c){let s=this._otherPumps.find(u=>u.serial===c);if(s)return`${o} (${s.name})`}return o}_renderReading(e,n,i){return d`
      <div
        class="reading reading-clickable"
        role="button"
        tabindex="0"
        @click=${()=>this._showMoreInfo(e)}
        @keydown=${a=>{(a.key==="Enter"||a.key===" ")&&this._showMoreInfo(e)}}
      >
        <span class="reading-value">${n}</span>
        <span class="reading-unit">${i}</span>
      </div>
    `}_renderPumpGlance(){let e=this._group,n=e.members[0],i=n.flow_entity_id?this.hass.states[n.flow_entity_id]:void 0,a=n.speed_entity_id?this.hass.states[n.speed_entity_id]:void 0,o=n.mode_entity_id?this.hass.states[n.mode_entity_id]:void 0,c=xe(i),s=xe(a);return d`
      <ha-card>
        <div class="header">
          <div>
            <div class="title">${l("schedule_card.pump_title")}</div>
            <div class="subtitle">${n.name}</div>
          </div>
        </div>
        ${this._renderSceneBanner()}
        ${c?this._renderReading(n.flow_entity_id,nt(i.state),i.attributes.unit_of_measurement):s?this._renderReading(n.speed_entity_id,`${nt(a.state)}%`,l("schedule_card.speed_not_reliable")):d`<div class="reading-missing">${l("schedule_card.no_flow_data")}</div>`}
        ${o?d`
                <div class="current-mode">
                  ${l("schedule_card.currently_running")}
                  <strong>${this._currentModeText(e,o)}</strong>
                </div>
              `:h}
        <button class="edit-button" @click=${()=>this._openEdit()}>${l("schedule_card.edit_schedule")}</button>
      </ha-card>
    `}_pickAvailableLightMember(){let e=this._group,n=[],i;for(let a of e.members){let c=(a.channel_entity_ids?Object.values(a.channel_entity_ids):[]).find(p=>p!=null),s=c?this.hass.states[c]:void 0;xe(s)?i||(i=a):n.push(a.name)}return{member:i,unavailableNames:n}}_handleIntensityChange(e,n){this._pendingIntensityPercent=e,clearTimeout(this._intensityDebounceHandle),this._intensityDebounceHandle=setTimeout(()=>{this.hass.callService("vectra_studio","set_schedule_intensity",{device_id:n,intensity:e}).finally(()=>{this._pendingIntensityPercent=void 0})},1200)}_handleChartMouseMove(e){let n=e.currentTarget.getBoundingClientRect();this._chartHoverFraction=Math.max(0,Math.min(1,(e.clientX-n.left)/n.width))}_handleChartMouseLeave(){this._chartHoverFraction=void 0}_renderChartHoverOverlay(e){if(this._chartHoverFraction===void 0)return h;let n=we(e),i=$e()+this._chartHoverFraction*24*60*60*1e3,a=n.map(([c,s])=>{let u=this._channelHistoryByEntity[s];if(!u||u.length===0)return null;let p=u.reduce((v,m)=>Math.abs(m.t-i)<Math.abs(v.t-i)?m:v);return{channelName:c,value:Math.round(p.v)}}).filter(c=>c!==null);if(a.length===0)return h;let o=it(new Date(i),this.hass?.locale);return d`
      <div class="chart-hover-line" style="left: ${this._chartHoverFraction*100}%"></div>
      <div class="chart-hover-time" style="left: ${this._chartHoverFraction*100}%">${o}</div>
      <div class="chart-tooltip" style="left: ${this._chartHoverFraction*100}%">
        ${a.map(c=>d`
            <div class="chart-tooltip-row">
              <span class="chart-tooltip-swatch" style="background: ${U(c.channelName)}"></span>
              <span class="chart-tooltip-name">${c.channelName}</span>
              <span class="chart-tooltip-value">${c.value}%</span>
            </div>
          `)}
      </div>
    `}_renderChartLegend(e){let n=we(e).map(([i])=>i);return n.length===0?h:d`
      <div class="chart-legend">
        ${n.map(i=>d`
            <span class="chart-legend-item">
              <span class="chart-legend-swatch" style="background: ${U(i)}"></span>
              ${i}
            </span>
          `)}
      </div>
    `}_renderChannelChart(e){if(this._historyLoading)return d`<div class="chart-status">${l("schedule_card.loading_history")}</div>`;let n=this.hass?.locale?.language,i=`${e.device_id}|${n}`;if(i===this._lastChartKey&&this._channelHistoryByEntity===this._lastChartHistoryRef)return this._lastChartResult;let a=this._computeChannelChart(e);return this._lastChartKey=i,this._lastChartHistoryRef=this._channelHistoryByEntity,this._lastChartResult=a,a}_computeChannelChart(e){let n=we(e);if(n.length===0)return d`<div class="chart-status">${l("schedule_card.no_channel_data")}</div>`;let i=$e(),a=1440*60*1e3,o=m=>(m-i)/a*Q,c=m=>ee-Math.max(0,Math.min(100,m))/100*ee,s=Date.now(),u=n.map(([m,b])=>{let y=this._channelHistoryByEntity[b];if(!y||y.length===0)return h;let x=y[y.length-1],ot=(s>x.t?[...y,{t:s,v:x.v}]:y).map(Se=>`${o(Se.t).toFixed(1)},${c(Se.v).toFixed(1)}`).join(" ");return Y`<polyline points=${ot} fill="none" stroke=${U(m)} stroke-width="2" />`}).filter(m=>m!==h);if(u.length===0)return d`<div class="chart-status">${l("schedule_card.no_history_yet")}</div>`;let p=this.hass?.locale,v=Tt(i,s,6);return d`
      <svg class="chart" viewBox="0 0 ${Q} ${ee}" preserveAspectRatio="none">
        ${[0,50,100].map(m=>Y`
            <line x1="0" x2=${Q} y1=${c(m)} y2=${c(m)} class="chart-gridline-h" />
          `)}
        ${v.map(m=>Y`
            <line x1=${o(m)} x2=${o(m)} y1="0" y2=${ee} class="chart-gridline" />
          `)}
        ${u}
      </svg>
      <div class="chart-hour-labels">
        ${v.map(m=>d`<span class="chart-hour-label" style="left: ${o(m)/Q*100}%"
              >${it(new Date(m),p)}</span
            >`)}
      </div>
    `}_lunarState(){let{member:e}=this._pickAvailableLightMember(),n=(this._group?.members??[]).map(c=>c.lunar_switch_entity_id).filter(c=>!!c),i=e?.lunar_switch_entity_id,a=e?.schedule_intensity_entity_id,o=a?this.hass.states[a]?.attributes.moon_phase_icon:void 0;return{entityIds:n,available:!!i,on:!!i&&this.hass.states[i]?.state==="on",phaseIcon:o}}async _setLunar(e,n){if(!(this._pendingLunarToggle||e.length===0)){this._pendingLunarToggle=!0,this._lunarToggleError=void 0;try{await this.hass.callService("switch",n?"turn_on":"turn_off",{entity_id:e})}catch(i){this._lunarToggleError=L(i)}finally{this._pendingLunarToggle=!1}}}_renderLightGlance(){let e=this._group,{member:n,unavailableNames:i}=this._pickAvailableLightMember(),a=n?.schedule_intensity_entity_id,o=a?this.hass.states[a]:void 0,c=o?Math.round(Number(o.state)):void 0,s=this._pendingIntensityPercent??c,u=this._lunarState();return d`
      <ha-card>
        <div class="header">
          <div>
            <div class="title">${l("schedule_card.light_title")}</div>
            <div class="subtitle">${e.members.map(p=>p.name).join(" + ")}</div>
          </div>
          ${u.on?d`<span
                  class="moon-indicator"
                  title=${u.phaseIcon?Et(u.phaseIcon,this.hass):l("schedule_card.lunar_phases_active")}
                >
                  <ha-icon icon=${u.phaseIcon??"mdi:moon-waning-crescent"}></ha-icon>
                </span>`:h}
        </div>
        ${this._renderSceneBanner()}
        ${i.length>0?d`
                <div class="unavailable-note">
                  ${$t(i)}
                  ${i.length===1?l("schedule_card.is_unavailable"):l("schedule_card.are_unavailable")}
                </div>
              `:h}
        ${n?d`
                <div class="chart-wrapper">
                  <div class="chart-y-axis">
                    <span>100%</span>
                    <span>50%</span>
                    <span>0%</span>
                  </div>
                  <div
                    class="chart-container"
                    @mousemove=${this._handleChartMouseMove}
                    @mouseleave=${this._handleChartMouseLeave}
                  >
                    ${this._renderChannelChart(n)} ${this._renderChartHoverOverlay(n)}
                  </div>
                </div>
                ${this._renderChartLegend(n)}
              `:d`<div class="reading-missing">${l("schedule_card.no_channel_data")}</div>`}
        ${s!=null?d`
                <div class="intensity-row">
                  <div class="intensity-label">
                    <span>${l("schedule_card.overall_intensity")}</span>
                    <span>${s}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    .value=${String(s)}
                    @input=${p=>this._handleIntensityChange(Number(p.target.value),this._config.device_id)}
                  />
                </div>
              `:h}
        <button class="edit-button" @click=${()=>this._openEdit()}>${l("schedule_card.edit_schedule")}</button>
      </ha-card>
    `}_renderLunarToggle(){let e=this._lunarState();if(!e.available)return h;let n=l(e.on?"schedule_card.lunar_disable":"schedule_card.lunar_enable");return d`<button
      class="header-icon-button moon-toggle ${e.on?"on":""}"
      ?disabled=${this._pendingLunarToggle}
      title=${n}
      aria-label=${n}
      @click=${()=>this._setLunar(e.entityIds,!e.on)}
    >
      <ha-icon
        icon=${this._pendingLunarToggle?"mdi:loading":e.on?e.phaseIcon??"mdi:moon-waning-crescent":"mdi:moon-new"}
        class=${this._pendingLunarToggle?"spin":""}
      ></ha-icon>
    </button>`}_renderEditShell(e){return d`
      <ha-card>
        <div class="edit-header">
          <button
            class="back-button"
            title=${l("schedule_card.back")}
            aria-label=${l("schedule_card.back")}
            @click=${()=>this._closeEdit()}
          >
            <ha-icon icon="mdi:arrow-left"></ha-icon>
          </button>
          <div class="title">${l("schedule_card.edit_schedule")}</div>
          ${this._group?.kind==="light"?this._renderLunarToggle():h}
          <button
            class="header-icon-button"
            ?disabled=${this._importingMob||this._editingIndex!=null}
            title=${l("schedule_card.load_mob")}
            aria-label=${l("schedule_card.load_mob")}
            @click=${()=>this._triggerMobFilePicker()}
          >
            <ha-icon
              icon=${this._importingMob?"mdi:loading":"mdi:upload"}
              class=${this._importingMob?"spin":""}
            ></ha-icon>
          </button>
          <button
            class="header-icon-button"
            ?disabled=${this._exportingMob||this._editingIndex!=null}
            title=${l("schedule_card.download_mob")}
            aria-label=${l("schedule_card.download_mob")}
            @click=${()=>this._exportMob()}
          >
            <ha-icon
              icon=${this._exportingMob?"mdi:loading":"mdi:download"}
              class=${this._exportingMob?"spin":""}
            ></ha-icon>
          </button>
          <input
            type="file"
            class="mob-file-input"
            accept=".mob"
            style="display: none"
            @change=${n=>this._handleMobFileSelected(n)}
          />
        </div>
        ${this._mobError?d`<div class="save-schedule-error">${this._mobError}</div>`:h}
        ${this._lunarToggleError?d`<div class="save-schedule-error">${this._lunarToggleError}</div>`:h}
        ${e}
      </ha-card>
    `}_renderSaveScheduleControls(){return d`
      ${this._saveScheduleError?d`<div class="save-schedule-error">${this._saveScheduleError}</div>`:h}
      ${this._saveScheduleSucceeded?d`<div class="save-schedule-success">${l("schedule_card.schedule_saved")}</div>`:h}
      <button
        class="save-schedule-button"
        ?disabled=${this._savingSchedule||this._editingIndex!=null}
        @click=${()=>this._saveScheduleToDevice()}
      >
        ${this._savingSchedule?l("schedule_card.saving_schedule"):l("schedule_card.save_schedule")}
      </button>
      <div class="app-cache-note">
        <ha-icon icon="mdi:information-outline"></ha-icon>
        <span>${l("schedule_card.app_cache_note")}</span>
      </div>
      ${this._group?.mixed_channels?d`<div class="app-cache-note">
              <ha-icon icon="mdi:information-outline"></ha-icon>
              <span>${l("schedule_card.mixed_channels_note")}</span>
            </div>`:h}
    `}_renderScheduleEditView(e,n){return this._scheduleError?this._renderEditShell(d`<div class="warning">${this._scheduleError}</div>`):this._scheduleLoading?this._renderEditShell(d`<div class="loading">${l("schedule_card.loading")}</div>`):this._renderEditShell(d`
      <div class="point-list">
        ${this._schedulePoints.map((i,a)=>this._editingIndex===a?e():this._renderPointRow(i,a))}
      </div>
      <button class="add-point-button" ?disabled=${this._editingIndex!=null} @click=${n}>
        ${l("schedule_card.add_point")}
      </button>
      ${this._renderSaveScheduleControls()}
    `)}_renderPumpEditView(){return this._renderScheduleEditView(()=>this._renderPumpPointEditForm(),()=>this._addPumpPoint())}_renderPointRow(e,n){let i=et(e.flags);return d`
      <button class="point-row" @click=${()=>this._startEditingPoint(n)}>
        <span class="point-time">${Pt(e.time_minutes)}</span>
        ${ye(e)?d`<span class="point-mode">${e.mode}</span>`:d`${this._renderLightChannelBars(e)}
                <span class="point-period period-${i}">${tt(i)}</span>`}
      </button>
    `}_renderLightChannelBars(e){return d`
      <span class="point-channel-bars">
        ${Object.entries(e.channels).map(([n,i])=>{let a=Math.max(0,Math.min(100,i));return d`
            <span
              class="point-channel-bar"
              title="${n}: ${Math.round(a)}%"
              style="height: ${Math.max(3,a/100*18)}px; background: ${U(n)}; opacity: ${.5+.5*(a/100)}"
            ></span>
          `})}
      </span>
    `}_renderTimeField(e){let n=Math.floor(e.time_minutes/60),i=e.time_minutes%60,a=At(this.hass),o=a?n%12===0?12:n%12:n,c=n<12?"AM":"PM",s=u=>{let p=u.target.closest(".time-fields"),v=p.querySelector(".time-hour"),m=p.querySelector(".time-minute"),b=p.querySelector(".time-ampm"),y=Number(v.value),x=Number(m.value);a&&(y=y%12,b?.value==="PM"&&(y+=12)),this._updateWorkingPointTime(y*60+x)};return d`
      <label>
        ${l("schedule_card.time")}
        <span class="time-fields">
          <input
            class="time-hour"
            type="number"
            min=${a?1:0}
            max=${a?12:23}
            .value=${String(o)}
            @change=${s}
          />
          <span class="time-colon">:</span>
          <input
            class="time-minute"
            type="number"
            min="0"
            max="59"
            .value=${String(i).padStart(2,"0")}
            @change=${s}
          />
          ${a?d`<select class="time-ampm" .value=${c} @change=${s}>
                  <option value="AM" ?selected=${c==="AM"}>AM</option>
                  <option value="PM" ?selected=${c==="PM"}>PM</option>
                </select>`:h}
        </span>
      </label>
    `}_renderTimeOnlyField(e){return d` <div class="edit-row">${this._renderTimeField(e)}</div> `}_renderTimeAndPeriodFields(e){let n=et(e.flags);return d`
      <div class="edit-row">
        ${this._renderTimeField(e)}
        <label>
          ${l("schedule_card.period")}
          <select
            class="period-select"
            .value=${n}
            @change=${i=>this._updateWorkingPointPeriod(i.target.value)}
          >
            ${["day","night","sunrise","sunset"].map(i=>d`<option value=${i} ?selected=${i===n}>${tt(i)}</option>`)}
          </select>
        </label>
      </div>
    `}_renderEditActions(){return d`
      <div class="edit-actions">
        <button class="cancel-button" @click=${()=>this._cancelEditingPoint()}>
          ${l("schedule_card.cancel")}
        </button>
        <button class="delete-point-button" @click=${()=>this._deleteEditingPoint()}>
          ${l("schedule_card.delete")}
        </button>
        <button class="save-point-button" @click=${()=>this._saveEditingPoint()}>
          ${l("schedule_card.save")}
        </button>
      </div>
    `}_addPumpPoint(){let e=this._group?.modes?.[0];if(!e)return;let n={time_minutes:0,flags:1,mode:e,params:{}};this._schedulePoints=[...this._schedulePoints,n],this._startEditingPoint(this._schedulePoints.length-1),this._isNewPoint=!0,this._updateWorkingPumpMode(ke(e,void 0))}_renderPumpPointEditForm(){let e=this._workingPoint,n=this._group?.modes??[],i=Mt(n),a=ke(e.mode,e.params.PhaseShift),o=(this._group?.mode_params?.[e.mode]??[]).filter(c=>c!=="PhaseShift");return d`
      <div class="point-edit-form">
        ${this._renderTimeOnlyField(e)}
        <label class="mode-label">
          ${l("schedule_card.mode")}
          <select
            .value=${a}
            @change=${c=>this._updateWorkingPumpMode(c.target.value)}
          >
            ${i.map(c=>d`<option value=${c} ?selected=${c===a}>${at(c)}</option>`)}
          </select>
        </label>
        ${o.map(c=>this._renderPumpParamInput(c,e.params[c]))} ${this._renderEditActions()}
      </div>
    `}_paramRange(e){let n=this._workingPoint;return n?this._group?.param_ranges?.[n.mode]?.[e]:void 0}_defaultParamValue(e,n){let i=this._group?.param_ranges?.[e]?.[n];return i?n==="MaxSpeed"||n==="MinSpeed"?te(500,i.min,i.max):i.min:0}_renderPumpParamInput(e,n){if(e==="RampType")return d`
        <label class="param-label">
          ${e}
          <select
            .value=${String(n)}
            @change=${o=>this._updateWorkingPumpParam(e,o.target.value)}
          >
            ${rt.map(o=>d`<option value=${o} ?selected=${o===n}>${o}</option>`)}
          </select>
        </label>
      `;if(e==="ParentSerial")return d`
        <label class="param-label">
          ${l("schedule_card.parent_pump")}
          ${this._otherPumps.length===0?d`<div class="no-other-pumps">${l("schedule_card.no_other_pumps")}</div>`:d`
                  <select
                    .value=${String(n??"")}
                    @change=${o=>this._updateWorkingPumpParam(e,o.target.value)}
                  >
                    ${this._otherPumps.map(o=>d`<option value=${o.serial} ?selected=${o.serial===n}>${o.name}</option>`)}
                  </select>
                `}
        </label>
      `;if(e==="Variance"){let o=[[l("schedule_card.variance_none"),0],[l("schedule_card.variance_low"),200],[l("schedule_card.variance_medium"),550],[l("schedule_card.variance_high"),850]],c=(()=>{let s=Number(n??0);return s===0?o[0][0]:s<400?o[1][0]:s<700?o[2][0]:o[3][0]})();return d`
        <label class="param-label">
          ${e}
          <select
            .value=${c}
            @change=${s=>{let u=o.find(p=>p[0]===s.target.value);u&&this._updateWorkingPumpParam(e,u[1])}}
          >
            ${o.map(([s])=>d`<option value=${s} ?selected=${s===c}>${s}</option>`)}
          </select>
        </label>
      `}let i=e==="MaxSpeed"||e==="MinSpeed",a=this._paramRange(e);if(i){let o=this._group?.members?.[0]?.supports_reverse===!0,c=Number(n??0),s=Math.sign(c)*Math.round(Math.abs(c)/10),u=a?a.min/10:0,p=a?a.max/10:100;return d`
        <label class="param-label">
          ${e} (%)
          <input
            type="number"
            min=${o?-p:u}
            max=${p}
            step="1"
            .value=${String(s)}
            title=${o?l("schedule_card.reverse_hint"):h}
            @change=${v=>{let m=v.target,b=Number(m.value);!o&&b<0&&(b=Math.abs(b));let y=te(Math.round(Math.abs(b)),u,p),x=(b<0?-1:1)*y;m.value=String(x),this._updateWorkingPumpParam(e,x*10)}}
          />
          ${o?d`<span class="field-hint">${l("schedule_card.reverse_hint")}</span>`:h}
        </label>
      `}if(St.has(e)){let o=Number(n??0)/1e3;return d`
        <label class="param-label">
          ${e} (${l("schedule_card.seconds_unit")})
          <input
            type="number"
            min=${a?a.min/1e3:0}
            max=${a?a.max/1e3:h}
            step=${a?a.step/1e3:"any"}
            .value=${String(o)}
            @change=${c=>{let s=c.target,u=Math.round(Number(s.value)*1e3);a&&(u=te(Math.round(u/a.step)*a.step,a.min,a.max)),s.value=String(u/1e3),this._updateWorkingPumpParam(e,u)}}
          />
        </label>
      `}return d`
      <label class="param-label">
        ${e}
        <input
          type="number"
          min=${a?a.min:h}
          max=${a?a.max:h}
          step=${a?a.step:h}
          .value=${String(n??0)}
          @change=${o=>{let c=o.target,s=Number(c.value);a&&(s=te(s,a.min,a.max)),c.value=String(s),this._updateWorkingPumpParam(e,s)}}
        />
      </label>
    `}_renderLightEditView(){return this._renderScheduleEditView(()=>this._renderLightPointEditForm(),()=>this._addLightPoint())}_addLightPoint(){let e=this._group?.channels??[];if(e.length===0)return;let n={time_minutes:0,flags:1,channels:Object.fromEntries(e.map(i=>[i,0]))};this._schedulePoints=[...this._schedulePoints,n],this._startEditingPoint(this._schedulePoints.length-1),this._isNewPoint=!0}_updateWorkingLightChannel(e,n){let i=this._workingPoint;i&&(this._workingPoint={...i,channels:{...i.channels,[e]:n}})}_renderLightPointEditForm(){let e=this._workingPoint,n=this._group?.channels??[];return d`
      <div class="point-edit-form">
        ${this._renderTimeAndPeriodFields(e)}
        ${n.map(i=>{let a=e.channels[i]??0;return d`
            <label class="channel-slider-label">
              <span class="channel-slider-name" style="color: ${U(i)}">${i}</span>
              <span class="channel-slider-value">${a}%</span>
              <input
                type="range"
                min="0"
                max="100"
                .value=${String(a)}
                @input=${o=>this._updateWorkingLightChannel(i,Number(o.target.value))}
              />
            </label>
          `})}
        ${this._renderEditActions()}
      </div>
    `}render(){return Ge(this,this.hass?.themes?.darkMode),this._config?this._error?d`
        <ha-card>
          <div class="warning">${this._error}</div>
        </ha-card>
      `:this._loading||!this._group?d`
        <ha-card>
          <div class="loading">${l("schedule_card.loading")}</div>
        </ha-card>
      `:this._view==="edit"?this._group.kind==="pump"?this._renderPumpEditView():this._renderLightEditView():this._group.kind==="pump"?this._renderPumpGlance():this._renderLightGlance():h}};g.HISTORY_REFRESH_INTERVAL_MS=300*1e3,g.styles=ie`
    ha-card {
      padding: 16px;
    }
    .header {
      margin-bottom: 4px;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 8px;
    }
    .moon-indicator {
      display: flex;
      flex-shrink: 0;
      padding: 4px;
      color: var(--primary-color);
    }
    .moon-indicator ha-icon {
      --mdc-icon-size: 22px;
    }
    .moon-toggle {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      border: none;
      background: none;
      cursor: pointer;
      padding: 4px;
      color: var(--secondary-text-color);
      border-radius: 50%;
    }
    .moon-toggle:hover {
      background: rgba(0, 0, 0, 0.05);
    }
    .moon-toggle:disabled {
      cursor: default;
      opacity: 0.6;
    }
    .moon-toggle.on {
      color: var(--primary-color);
    }
    .moon-toggle ha-icon {
      --mdc-icon-size: 22px;
    }
    .moon-toggle ha-icon.spin {
      animation: mobius-spin 1s linear infinite;
    }
    .activation-error {
      margin: 4px 0 10px;
      padding: 8px 10px;
      border-radius: 8px;
      background: rgba(219, 68, 55, 0.1);
      color: var(--error-color, #db4437);
      font-size: 0.85em;
    }
    .title {
      font-size: 1.2em;
      font-weight: 500;
      color: var(--primary-text-color);
    }
    .subtitle {
      font-size: 0.9em;
      color: var(--secondary-text-color);
      margin-bottom: 8px;
    }
    .warning {
      padding: 12px 0;
      color: var(--error-color, #db4437);
    }
    .loading {
      padding: 12px 0;
      color: var(--secondary-text-color);
    }
    .scene-banner {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 8px;
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
      font-size: 0.85em;
      color: var(--primary-text-color);
      margin-bottom: 12px;
    }
    .scene-banner ha-icon {
      color: var(--primary-color);
      --mdc-icon-size: 18px;
      flex-shrink: 0;
    }
    .reading {
      display: flex;
      align-items: baseline;
      gap: 8px;
      margin: 4px 0 6px 0;
    }
    .reading-clickable {
      cursor: pointer;
      border-radius: 8px;
      padding: 2px 6px;
      margin-left: -6px;
    }
    .reading-clickable:hover,
    .reading-clickable:focus-visible {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
      outline: none;
    }
    .reading-value {
      font-size: 2.2em;
      font-weight: 300;
      color: var(--primary-text-color);
    }
    .reading-unit {
      font-size: 0.85em;
      color: var(--secondary-text-color);
    }
    .reading-missing {
      padding: 12px 0;
      color: var(--secondary-text-color);
      font-size: 0.9em;
    }
    .current-mode {
      font-size: 0.85em;
      color: var(--secondary-text-color);
      margin-bottom: 14px;
    }
    .edit-button {
      width: 100%;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.05));
      border: 1px solid var(--divider-color);
      border-radius: 10px;
      padding: 10px 0;
      color: var(--primary-text-color);
      font-family: inherit;
      font-size: 0.9em;
      font-weight: 500;
      cursor: pointer;
    }
    .edit-button:hover {
      border-color: var(--primary-color);
    }
    .edit-header {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-bottom: 14px;
    }
    .edit-header .title {
      flex: 1;
      margin: 0 8px;
    }
    .header-icon-button {
      display: flex;
      align-items: center;
      justify-content: center;
      background: none;
      border: none;
      color: var(--primary-text-color);
      cursor: pointer;
      padding: 6px;
      border-radius: 50%;
    }
    .header-icon-button:last-of-type {
      margin-right: -6px;
    }
    .header-icon-button:hover {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
    }
    .header-icon-button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .header-icon-button ha-icon {
      --mdc-icon-size: 20px;
    }
    .header-icon-button ha-icon.spin {
      animation: mobius-spin 1s linear infinite;
    }
    @keyframes mobius-spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }
    .back-button {
      display: flex;
      align-items: center;
      justify-content: center;
      background: none;
      border: none;
      color: var(--primary-color);
      cursor: pointer;
      padding: 6px;
      margin: -6px;
      border-radius: 50%;
    }
    .back-button:hover {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
    }
    .back-button ha-icon {
      --mdc-icon-size: 22px;
    }
    .point-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .point-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      border-radius: 8px;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
      font-size: 0.9em;
      width: 100%;
      border: none;
      color: inherit;
      font-family: inherit;
      cursor: pointer;
      text-align: left;
    }
    .point-row:hover {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
    }
    .point-edit-form {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 12px;
      border-radius: 8px;
      border: 1px solid var(--primary-color);
      background: var(--card-background-color);
    }
    .edit-row {
      display: flex;
      gap: 10px;
    }
    .edit-row label,
    .mode-label,
    .param-label {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 0.8em;
      color: var(--secondary-text-color);
      flex: 1;
    }
    .field-hint {
      font-size: 0.85em;
      font-style: italic;
      color: var(--secondary-text-color);
    }
    .no-other-pumps {
      font-size: 0.95em;
      color: var(--error-color, #db4437);
      padding: 4px 0;
    }
    .edit-row input,
    .edit-row select,
    .mode-label select,
    .param-label input,
    .param-label select {
      padding: 6px 8px;
      border-radius: 6px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color);
      color: var(--primary-text-color);
      font-family: inherit;
      font-size: 1em;
    }
    .time-fields {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .time-fields .time-hour,
    .time-fields .time-minute {
      width: 3em;
      text-align: center;
    }
    .time-colon {
      color: var(--secondary-text-color);
    }
    .edit-actions {
      display: flex;
      gap: 8px;
      margin-top: 4px;
    }
    .cancel-button,
    .delete-point-button,
    .save-point-button {
      flex: 1;
      padding: 8px 0;
      border-radius: 8px;
      font-family: inherit;
      font-size: 0.9em;
      font-weight: 500;
      cursor: pointer;
    }
    .cancel-button {
      background: none;
      border: 1px solid var(--divider-color);
      color: var(--primary-text-color);
    }
    .delete-point-button {
      background: none;
      border: 1px solid var(--error-color, #db4437);
      color: var(--error-color, #db4437);
    }
    .save-point-button {
      background: var(--primary-color);
      border: none;
      color: var(--text-primary-color, #fff);
    }
    .add-point-button {
      width: 100%;
      margin-top: 10px;
      padding: 10px 0;
      border-radius: 10px;
      border: 1px dashed var(--divider-color);
      background: none;
      color: var(--primary-color);
      font-family: inherit;
      font-size: 0.9em;
      font-weight: 500;
      cursor: pointer;
    }
    .add-point-button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .app-cache-note {
      display: flex;
      gap: 6px;
      align-items: flex-start;
      margin: 8px 16px 4px;
      color: var(--secondary-text-color);
      font-size: 0.8em;
      line-height: 1.35;
    }
    .app-cache-note ha-icon {
      --mdc-icon-size: 16px;
      flex-shrink: 0;
    }
    .save-schedule-button {
      width: 100%;
      margin-top: 14px;
      padding: 12px 0;
      border-radius: 10px;
      border: none;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font-family: inherit;
      font-size: 0.95em;
      font-weight: 500;
      cursor: pointer;
    }
    .save-schedule-button:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .save-schedule-error {
      margin-top: 12px;
      padding: 10px;
      border-radius: 8px;
      background: rgba(219, 68, 55, 0.1);
      color: var(--error-color, #db4437);
      font-size: 0.9em;
    }
    .save-schedule-success {
      margin-top: 12px;
      padding: 10px;
      border-radius: 8px;
      background: rgba(67, 160, 71, 0.1);
      color: #43a047;
      font-size: 0.9em;
    }
    .point-time {
      font-variant-numeric: tabular-nums;
      color: var(--primary-text-color);
      font-weight: 500;
      min-width: 44px;
    }
    .channel-slider-label {
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      gap: 4px 8px;
      font-size: 0.85em;
    }
    .channel-slider-name {
      font-weight: 500;
    }
    .channel-slider-value {
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
      text-align: right;
    }
    .channel-slider-label input[type="range"] {
      grid-column: 1 / -1;
      width: 100%;
      accent-color: var(--primary-color);
    }
    .point-period {
      font-size: 0.8em;
      padding: 2px 8px;
      border-radius: 10px;
      background: var(--divider-color);
      color: var(--secondary-text-color);
    }
    .point-period.period-night {
      background: #37474f;
      color: #e0e0e0;
    }
    .point-period.period-sunrise {
      background: #ffcc80;
      color: #5d4037;
    }
    .point-period.period-sunset {
      background: #ff8a65;
      color: #4e342e;
    }
    .point-mode {
      color: var(--secondary-text-color);
      margin-left: auto;
    }
    .point-channel-bars {
      display: flex;
      align-items: flex-end;
      gap: 3px;
      height: 18px;
      flex: 1;
      margin-left: 8px;
    }
    .point-channel-bar {
      width: 7px;
      border-radius: 2px;
    }
    .unavailable-note {
      font-size: 0.8em;
      color: var(--secondary-text-color);
      margin-bottom: 8px;
    }
    .intensity-row {
      margin-bottom: 14px;
    }
    .intensity-label {
      display: flex;
      justify-content: space-between;
      font-size: 0.85em;
      color: var(--secondary-text-color);
      margin-bottom: 4px;
    }
    .intensity-row input[type="range"] {
      width: 100%;
      accent-color: var(--primary-color);
    }
    .chart {
      width: 100%;
      height: auto;
      margin-bottom: 12px;
    }
    .chart-wrapper {
      display: flex;
      gap: 6px;
    }
    .chart-y-axis {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 0 0 18px 0;
      font-size: 11px;
      color: var(--secondary-text-color);
      text-align: right;
      min-width: 30px;
    }
    .chart-container {
      position: relative;
      flex: 1;
      min-width: 0;
    }
    .chart-hover-line {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 1px;
      background: var(--primary-text-color);
      opacity: 0.3;
      pointer-events: none;
      transform: translateX(-50%);
    }
    .chart-hover-time {
      position: absolute;
      bottom: -18px;
      transform: translateX(-50%);
      font-size: 11px;
      font-weight: 500;
      color: var(--primary-text-color);
      background: var(--card-background-color);
      padding: 1px 5px;
      border-radius: 4px;
      border: 1px solid var(--divider-color);
      pointer-events: none;
      white-space: nowrap;
      z-index: 1;
    }
    .chart-tooltip {
      position: absolute;
      bottom: 100%;
      margin-bottom: 6px;
      transform: translateX(-50%);
      background: var(--card-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      padding: 6px 8px;
      font-size: 0.78em;
      pointer-events: none;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
      white-space: nowrap;
      z-index: 2;
    }
    .chart-tooltip-row {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .chart-tooltip-swatch {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      flex-shrink: 0;
    }
    .chart-tooltip-name {
      flex: 1;
    }
    .chart-tooltip-value {
      font-variant-numeric: tabular-nums;
      font-weight: 500;
    }
    .chart-legend {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      margin: 10px 0 12px;
      font-size: 0.78em;
      color: var(--secondary-text-color);
    }
    .chart-legend-item {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .chart-legend-swatch {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      display: inline-block;
    }
    .chart-gridline {
      stroke: var(--divider-color);
      stroke-width: 1;
    }
    .chart-gridline-h {
      stroke: var(--divider-color);
      stroke-width: 1;
      opacity: 0.5;
    }
    .chart-hour-labels {
      position: relative;
      height: 16px;
      margin-top: 2px;
    }
    .chart-hour-label {
      position: absolute;
      transform: translateX(-50%);
      font-size: 11px;
      color: var(--secondary-text-color);
      white-space: nowrap;
    }
    .chart-status {
      padding: 24px 0;
      text-align: center;
      color: var(--secondary-text-color);
      font-size: 0.85em;
    }
    ${Be}
  `,f([X({attribute:!1})],g.prototype,"hass",2),f([_()],g.prototype,"_config",2),f([_()],g.prototype,"_group",2),f([_()],g.prototype,"_error",2),f([_()],g.prototype,"_loading",2),f([_()],g.prototype,"_pendingIntensityPercent",2),f([_()],g.prototype,"_pendingLunarToggle",2),f([_()],g.prototype,"_lunarToggleError",2),f([_()],g.prototype,"_channelHistoryByEntity",2),f([_()],g.prototype,"_historyLoading",2),f([_()],g.prototype,"_chartHoverFraction",2),f([_()],g.prototype,"_view",2),f([_()],g.prototype,"_scheduleLoading",2),f([_()],g.prototype,"_scheduleError",2),f([_()],g.prototype,"_schedulePoints",2),f([_()],g.prototype,"_savingSchedule",2),f([_()],g.prototype,"_saveScheduleError",2),f([_()],g.prototype,"_saveScheduleSucceeded",2),f([_()],g.prototype,"_exportingMob",2),f([_()],g.prototype,"_importingMob",2),f([_()],g.prototype,"_mobError",2),f([_()],g.prototype,"_editingIndex",2),f([_()],g.prototype,"_workingPoint",2),f([_()],g.prototype,"_isNewPoint",2),f([_()],g.prototype,"_otherPumps",2),g=f([Ve("vectra-studio-schedule-card")],g);window.customCards=window.customCards||[];window.customCards.push({type:"vectra-studio-schedule-card",name:"Mobius Schedule",description:"View and edit a Mobius light or pump schedule.",preview:!1});export{g as MobiusScheduleCard};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
