var pe=Object.defineProperty;var je=Object.getOwnPropertyDescriptor;var De=(o,e)=>{for(var t in e)pe(o,t,{get:e[t],enumerable:!0})};var q=(o,e,t,r)=>{for(var n=r>1?void 0:r?je(e,t):e,a=o.length-1,i;a>=0;a--)(i=o[a])&&(n=(r?i(e,t,n):i(n))||n);return r&&n&&pe(e,t,n),n};var L=window,z=L.ShadowRoot&&(L.ShadyCSS===void 0||L.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,J=Symbol(),ve=new WeakMap,C=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==J)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(z&&e===void 0){let r=t!==void 0&&t.length===1;r&&(e=ve.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&ve.set(t,e))}return e}toString(){return this.cssText}},j=o=>new C(typeof o=="string"?o:o+"",void 0,J),Z=(o,...e)=>{let t=o.length===1?o[0]:e.reduce(((r,n,a)=>r+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+o[a+1]),o[0]);return new C(t,o,J)},Q=(o,e)=>{z?o.adoptedStyleSheets=e.map((t=>t instanceof CSSStyleSheet?t:t.styleSheet)):e.forEach((t=>{let r=document.createElement("style"),n=L.litNonce;n!==void 0&&r.setAttribute("nonce",n),r.textContent=t.cssText,o.appendChild(r)}))},D=z?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(let r of e.cssRules)t+=r.cssText;return j(t)})(o):o;var X,I=window,me=I.trustedTypes,Ie=me?me.emptyScript:"",ge=I.reactiveElementPolyfillSupport,ee={toAttribute(o,e){switch(e){case Boolean:o=o?Ie:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},fe=(o,e)=>e!==o&&(e==e||o==o),Y={attribute:!0,type:String,converter:ee,reflect:!1,hasChanged:fe},te="finalized",m=class extends HTMLElement{constructor(){super(),this._$Ei=new Map,this.isUpdatePending=!1,this.hasUpdated=!1,this._$El=null,this._$Eu()}static addInitializer(e){var t;this.finalize(),((t=this.h)!==null&&t!==void 0?t:this.h=[]).push(e)}static get observedAttributes(){this.finalize();let e=[];return this.elementProperties.forEach(((t,r)=>{let n=this._$Ep(r,t);n!==void 0&&(this._$Ev.set(n,r),e.push(n))})),e}static createProperty(e,t=Y){if(t.state&&(t.attribute=!1),this.finalize(),this.elementProperties.set(e,t),!t.noAccessor&&!this.prototype.hasOwnProperty(e)){let r=typeof e=="symbol"?Symbol():"__"+e,n=this.getPropertyDescriptor(e,r,t);n!==void 0&&Object.defineProperty(this.prototype,e,n)}}static getPropertyDescriptor(e,t,r){return{get(){return this[t]},set(n){let a=this[e];this[t]=n,this.requestUpdate(e,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)||Y}static finalize(){if(this.hasOwnProperty(te))return!1;this[te]=!0;let e=Object.getPrototypeOf(this);if(e.finalize(),e.h!==void 0&&(this.h=[...e.h]),this.elementProperties=new Map(e.elementProperties),this._$Ev=new Map,this.hasOwnProperty("properties")){let t=this.properties,r=[...Object.getOwnPropertyNames(t),...Object.getOwnPropertySymbols(t)];for(let n of r)this.createProperty(n,t[n])}return this.elementStyles=this.finalizeStyles(this.styles),!0}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let n of r)t.unshift(D(n))}else e!==void 0&&t.push(D(e));return t}static _$Ep(e,t){let r=t.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}_$Eu(){var e;this._$E_=new Promise((t=>this.enableUpdating=t)),this._$AL=new Map,this._$Eg(),this.requestUpdate(),(e=this.constructor.h)===null||e===void 0||e.forEach((t=>t(this)))}addController(e){var t,r;((t=this._$ES)!==null&&t!==void 0?t:this._$ES=[]).push(e),this.renderRoot!==void 0&&this.isConnected&&((r=e.hostConnected)===null||r===void 0||r.call(e))}removeController(e){var t;(t=this._$ES)===null||t===void 0||t.splice(this._$ES.indexOf(e)>>>0,1)}_$Eg(){this.constructor.elementProperties.forEach(((e,t)=>{this.hasOwnProperty(t)&&(this._$Ei.set(t,this[t]),delete this[t])}))}createRenderRoot(){var e;let t=(e=this.shadowRoot)!==null&&e!==void 0?e:this.attachShadow(this.constructor.shadowRootOptions);return Q(t,this.constructor.elementStyles),t}connectedCallback(){var e;this.renderRoot===void 0&&(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$ES)===null||e===void 0||e.forEach((t=>{var r;return(r=t.hostConnected)===null||r===void 0?void 0:r.call(t)}))}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$ES)===null||e===void 0||e.forEach((t=>{var r;return(r=t.hostDisconnected)===null||r===void 0?void 0:r.call(t)}))}attributeChangedCallback(e,t,r){this._$AK(e,r)}_$EO(e,t,r=Y){var n;let a=this.constructor._$Ep(e,r);if(a!==void 0&&r.reflect===!0){let i=(((n=r.converter)===null||n===void 0?void 0:n.toAttribute)!==void 0?r.converter:ee).toAttribute(t,r.type);this._$El=e,i==null?this.removeAttribute(a):this.setAttribute(a,i),this._$El=null}}_$AK(e,t){var r;let n=this.constructor,a=n._$Ev.get(e);if(a!==void 0&&this._$El!==a){let i=n.getPropertyOptions(a),c=typeof i.converter=="function"?{fromAttribute:i.converter}:((r=i.converter)===null||r===void 0?void 0:r.fromAttribute)!==void 0?i.converter:ee;this._$El=a,this[a]=c.fromAttribute(t,i.type),this._$El=null}}requestUpdate(e,t,r){let n=!0;e!==void 0&&(((r=r||this.constructor.getPropertyOptions(e)).hasChanged||fe)(this[e],t)?(this._$AL.has(e)||this._$AL.set(e,t),r.reflect===!0&&this._$El!==e&&(this._$EC===void 0&&(this._$EC=new Map),this._$EC.set(e,r))):n=!1),!this.isUpdatePending&&n&&(this._$E_=this._$Ej())}async _$Ej(){this.isUpdatePending=!0;try{await this._$E_}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var e;if(!this.isUpdatePending)return;this.hasUpdated,this._$Ei&&(this._$Ei.forEach(((n,a)=>this[a]=n)),this._$Ei=void 0);let t=!1,r=this._$AL;try{t=this.shouldUpdate(r),t?(this.willUpdate(r),(e=this._$ES)===null||e===void 0||e.forEach((n=>{var a;return(a=n.hostUpdate)===null||a===void 0?void 0:a.call(n)})),this.update(r)):this._$Ek()}catch(n){throw t=!1,this._$Ek(),n}t&&this._$AE(r)}willUpdate(e){}_$AE(e){var t;(t=this._$ES)===null||t===void 0||t.forEach((r=>{var n;return(n=r.hostUpdated)===null||n===void 0?void 0:n.call(r)})),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$Ek(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$E_}shouldUpdate(e){return!0}update(e){this._$EC!==void 0&&(this._$EC.forEach(((t,r)=>this._$EO(r,this[r],t))),this._$EC=void 0),this._$Ek()}updated(e){}firstUpdated(e){}};m[te]=!0,m.elementProperties=new Map,m.elementStyles=[],m.shadowRootOptions={mode:"open"},ge?.({ReactiveElement:m}),((X=I.reactiveElementVersions)!==null&&X!==void 0?X:I.reactiveElementVersions=[]).push("1.6.3");var re,K=window,k=K.trustedTypes,be=k?k.createPolicy("lit-html",{createHTML:o=>o}):void 0,oe="$lit$",_=`lit$${(Math.random()+"").slice(9)}$`,qe="?"+_,Ke=`<${qe}>`,A=document,N=()=>A.createComment(""),T=o=>o===null||typeof o!="object"&&typeof o!="function",ke=Array.isArray,Be=o=>ke(o)||typeof o?.[Symbol.iterator]=="function",ne=`[ 	
\f\r]`,P=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_e=/-->/g,ye=/>/g,$=RegExp(`>|${ne}(?:([^\\s"'>=/]+)(${ne}*=${ne}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),$e=/'/g,xe=/"/g,Se=/^(?:script|style|textarea|title)$/i,Ee=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),g=Ee(1),st=Ee(2),w=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Ae=new WeakMap,x=A.createTreeWalker(A,129,null,!1);function Ce(o,e){if(!Array.isArray(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return be!==void 0?be.createHTML(e):e}var Ve=(o,e)=>{let t=o.length-1,r=[],n,a=e===2?"<svg>":"",i=P;for(let c=0;c<t;c++){let s=o[c],l,u,h=-1,p=0;for(;p<s.length&&(i.lastIndex=p,u=i.exec(s),u!==null);)p=i.lastIndex,i===P?u[1]==="!--"?i=_e:u[1]!==void 0?i=ye:u[2]!==void 0?(Se.test(u[2])&&(n=RegExp("</"+u[2],"g")),i=$):u[3]!==void 0&&(i=$):i===$?u[0]===">"?(i=n??P,h=-1):u[1]===void 0?h=-2:(h=i.lastIndex-u[2].length,l=u[1],i=u[3]===void 0?$:u[3]==='"'?xe:$e):i===xe||i===$e?i=$:i===_e||i===ye?i=P:(i=$,n=void 0);let v=i===$&&o[c+1].startsWith("/>")?" ":"";a+=i===P?s+Ke:h>=0?(r.push(l),s.slice(0,h)+oe+s.slice(h)+_+v):s+_+(h===-2?(r.push(void 0),c):v)}return[Ce(o,a+(o[t]||"<?>")+(e===2?"</svg>":"")),r]},O=class o{constructor({strings:e,_$litType$:t},r){let n;this.parts=[];let a=0,i=0,c=e.length-1,s=this.parts,[l,u]=Ve(e,t);if(this.el=o.createElement(l,r),x.currentNode=this.el.content,t===2){let h=this.el.content,p=h.firstChild;p.remove(),h.append(...p.childNodes)}for(;(n=x.nextNode())!==null&&s.length<c;){if(n.nodeType===1){if(n.hasAttributes()){let h=[];for(let p of n.getAttributeNames())if(p.endsWith(oe)||p.startsWith(_)){let v=u[i++];if(h.push(p),v!==void 0){let ze=n.getAttribute(v.toLowerCase()+oe).split(_),M=/([.?@])?(.*)/.exec(v);s.push({type:1,index:a,name:M[2],strings:ze,ctor:M[1]==="."?ae:M[1]==="?"?se:M[1]==="@"?le:E})}else s.push({type:6,index:a})}for(let p of h)n.removeAttribute(p)}if(Se.test(n.tagName)){let h=n.textContent.split(_),p=h.length-1;if(p>0){n.textContent=k?k.emptyScript:"";for(let v=0;v<p;v++)n.append(h[v],N()),x.nextNode(),s.push({type:2,index:++a});n.append(h[p],N())}}}else if(n.nodeType===8)if(n.data===qe)s.push({type:2,index:a});else{let h=-1;for(;(h=n.data.indexOf(_,h+1))!==-1;)s.push({type:7,index:a}),h+=_.length-1}a++}}static createElement(e,t){let r=A.createElement("template");return r.innerHTML=e,r}};function S(o,e,t=o,r){var n,a,i,c;if(e===w)return e;let s=r!==void 0?(n=t._$Co)===null||n===void 0?void 0:n[r]:t._$Cl,l=T(e)?void 0:e._$litDirective$;return s?.constructor!==l&&((a=s?._$AO)===null||a===void 0||a.call(s,!1),l===void 0?s=void 0:(s=new l(o),s._$AT(o,t,r)),r!==void 0?((i=(c=t)._$Co)!==null&&i!==void 0?i:c._$Co=[])[r]=s:t._$Cl=s),s!==void 0&&(e=S(o,s._$AS(o,e.values),s,r)),e}var ie=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){var t;let{el:{content:r},parts:n}=this._$AD,a=((t=e?.creationScope)!==null&&t!==void 0?t:A).importNode(r,!0);x.currentNode=a;let i=x.nextNode(),c=0,s=0,l=n[0];for(;l!==void 0;){if(c===l.index){let u;l.type===2?u=new R(i,i.nextSibling,this,e):l.type===1?u=new l.ctor(i,l.name,l.strings,this,e):l.type===6&&(u=new ce(i,this,e)),this._$AV.push(u),l=n[++s]}c!==l?.index&&(i=x.nextNode(),c++)}return x.currentNode=A,a}v(e){let t=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,t),t+=r.strings.length-2):r._$AI(e[t])),t++}},R=class o{constructor(e,t,r,n){var a;this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=r,this.options=n,this._$Cp=(a=n?.isConnected)===null||a===void 0||a}get _$AU(){var e,t;return(t=(e=this._$AM)===null||e===void 0?void 0:e._$AU)!==null&&t!==void 0?t:this._$Cp}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=S(this,e,t),T(e)?e===d||e==null||e===""?(this._$AH!==d&&this._$AR(),this._$AH=d):e!==this._$AH&&e!==w&&this._(e):e._$litType$!==void 0?this.g(e):e.nodeType!==void 0?this.$(e):Be(e)?this.T(e):this._(e)}k(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}$(e){this._$AH!==e&&(this._$AR(),this._$AH=this.k(e))}_(e){this._$AH!==d&&T(this._$AH)?this._$AA.nextSibling.data=e:this.$(A.createTextNode(e)),this._$AH=e}g(e){var t;let{values:r,_$litType$:n}=e,a=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=O.createElement(Ce(n.h,n.h[0]),this.options)),n);if(((t=this._$AH)===null||t===void 0?void 0:t._$AD)===a)this._$AH.v(r);else{let i=new ie(a,this),c=i.u(this.options);i.v(r),this.$(c),this._$AH=i}}_$AC(e){let t=Ae.get(e.strings);return t===void 0&&Ae.set(e.strings,t=new O(e)),t}T(e){ke(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,r,n=0;for(let a of e)n===t.length?t.push(r=new o(this.k(N()),this.k(N()),this,this.options)):r=t[n],r._$AI(a),n++;n<t.length&&(this._$AR(r&&r._$AB.nextSibling,n),t.length=n)}_$AR(e=this._$AA.nextSibling,t){var r;for((r=this._$AP)===null||r===void 0||r.call(this,!1,!0,t);e&&e!==this._$AB;){let n=e.nextSibling;e.remove(),e=n}}setConnected(e){var t;this._$AM===void 0&&(this._$Cp=e,(t=this._$AP)===null||t===void 0||t.call(this,e))}},E=class{constructor(e,t,r,n,a){this.type=1,this._$AH=d,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=a,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=d}get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(e,t=this,r,n){let a=this.strings,i=!1;if(a===void 0)e=S(this,e,t,0),i=!T(e)||e!==this._$AH&&e!==w,i&&(this._$AH=e);else{let c=e,s,l;for(e=a[0],s=0;s<a.length-1;s++)l=S(this,c[r+s],t,s),l===w&&(l=this._$AH[s]),i||(i=!T(l)||l!==this._$AH[s]),l===d?e=d:e!==d&&(e+=(l??"")+a[s+1]),this._$AH[s]=l}i&&!n&&this.j(e)}j(e){e===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},ae=class extends E{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===d?void 0:e}},We=k?k.emptyScript:"",se=class extends E{constructor(){super(...arguments),this.type=4}j(e){e&&e!==d?this.element.setAttribute(this.name,We):this.element.removeAttribute(this.name)}},le=class extends E{constructor(e,t,r,n,a){super(e,t,r,n,a),this.type=5}_$AI(e,t=this){var r;if((e=(r=S(this,e,t,0))!==null&&r!==void 0?r:d)===w)return;let n=this._$AH,a=e===d&&n!==d||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==d&&(n===d||a);a&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var t,r;typeof this._$AH=="function"?this._$AH.call((r=(t=this.options)===null||t===void 0?void 0:t.host)!==null&&r!==void 0?r:this.element,e):this._$AH.handleEvent(e)}},ce=class{constructor(e,t,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){S(this,e)}};var we=K.litHtmlPolyfillSupport;we?.(O,R),((re=K.litHtmlVersions)!==null&&re!==void 0?re:K.litHtmlVersions=[]).push("2.8.0");var Pe=(o,e,t)=>{var r,n;let a=(r=t?.renderBefore)!==null&&r!==void 0?r:e,i=a._$litPart$;if(i===void 0){let c=(n=t?.renderBefore)!==null&&n!==void 0?n:null;a._$litPart$=i=new R(e.insertBefore(N(),c),c,void 0,t??{})}return i._$AI(o),i};var de,ue;var y=class extends m{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e,t;let r=super.createRenderRoot();return(e=(t=this.renderOptions).renderBefore)!==null&&e!==void 0||(t.renderBefore=r.firstChild),r}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Pe(t,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)===null||e===void 0||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)===null||e===void 0||e.setConnected(!1)}render(){return w}};y.finalized=!0,y._$litElement$=!0,(de=globalThis.litElementHydrateSupport)===null||de===void 0||de.call(globalThis,{LitElement:y});var Ne=globalThis.litElementPolyfillSupport;Ne?.({LitElement:y});((ue=globalThis.litElementVersions)!==null&&ue!==void 0?ue:globalThis.litElementVersions=[]).push("3.3.3");var Te=j(`/* Aquarium Studio 0.2.0. Layout and device behavior stay with each component. */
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
`);function Oe(o,e){typeof e=="boolean"?o.setAttribute("data-aquarium-theme",e?"dark":"light"):o.removeAttribute("data-aquarium-theme")}var Re=o=>e=>typeof e=="function"?((t,r)=>(customElements.define(t,r),r))(o,e):((t,r)=>{let{kind:n,elements:a}=r;return{kind:n,elements:a,finisher(i){customElements.define(t,i)}}})(o,e);var Fe=(o,e)=>e.kind==="method"&&e.descriptor&&!("value"in e.descriptor)?{...e,finisher(t){t.createProperty(e.key,o)}}:{kind:"field",key:Symbol(),placement:"own",descriptor:{},originalKey:e.key,initializer(){typeof e.initializer=="function"&&(this[e.key]=e.initializer.call(this))},finisher(t){t.createProperty(e.key,o)}},Ge=(o,e,t)=>{e.constructor.createProperty(t,o)};function B(o){return(e,t)=>t!==void 0?Ge(o,e,t):Fe(o,e)}function V(o){return B({...o,state:!0})}var he,Ht=((he=window.HTMLSlotElement)===null||he===void 0?void 0:he.prototype.assignedElements)!=null?(o,e)=>o.assignedElements(e):(o,e)=>o.assignedNodes(e).filter((t=>t.nodeType===Node.ELEMENT_NODE));var H={};De(H,{default:()=>Xe,editor:()=>Je,scene_card:()=>Ze,schedule_card:()=>Qe});var Je={entity:"Scene selection entity",entity_helper:"The select.*_scene_selection entity for the tank this card should control.",device_id:"Light or pump device",device_id_helper:"Any one light or pump in the schedule group this card should show -- never the Tank device itself."},Ze={title:"Scene",running_normal_schedule:"Running the normal schedule.",active_suffix:"active",remaining_suffix:"remaining",normal_schedule_tile:"Normal schedule",entity_not_found:"Entity not found:"},Qe={loading:"Loading\u2026",device_not_found:"This device could not be found.",no_tank_found:"This device isn't linked to a Mobius tank.",group_not_found:"Couldn't find this device's own schedule group.",light_title:"Light Schedule",pump_title:"Pump Schedule",lunar_phases_active:"Lunar phases active",lunar_enable:"Enable moon cycle tracking",lunar_disable:"Disable moon cycle tracking",moon_phase_new:"New Moon",moon_phase_waxing_crescent:"Waxing Crescent",moon_phase_waxing_gibbous:"Waxing Gibbous",moon_phase_full:"Full Moon",moon_phase_waning_gibbous:"Waning Gibbous",moon_phase_waning_crescent:"Waning Crescent",scene_running_instead:"is running instead of the schedule",remaining_suffix:"remaining",speed_not_reliable:"speed (flow reading not reliable on this device)",no_flow_data:"No flow or speed data available.",currently_running:"Currently running",edit_schedule:"Edit schedule",is_unavailable:"is unavailable.",are_unavailable:"are unavailable.",no_channel_data:"No channel data available -- every light in this group is currently unavailable.",overall_intensity:"Overall intensity",loading_history:"Loading history\u2026",no_history_yet:"No history recorded yet today.",back:"Back",period_day:"Day",period_night:"Night",period_sunrise:"Sunrise",period_sunset:"Sunset",time:"Time",period:"Period",mode:"Mode",cancel:"Cancel",save:"Save",parent_pump:"Parent pump",no_other_pumps:"No other pumps found on this tank.",anti_sync:"Anti-Sync",ecosmart_back:"EcoSmart Back",reverse_hint:"A negative value reverses rotation direction, on pumps that support it.",schedule_saved:"Schedule saved.",saving_schedule:"Saving\u2026",save_schedule:"Save schedule to device",app_cache_note:"The Mobius app keeps its own copy of the schedule and won't show changes made here. To bring it up to date, download the .mob file after saving and import it in the app.",mixed_channels_note:"These lights don't all have the same channels; each is sent only the channels it has.",add_point:"Add point",delete:"Delete",variance_none:"None",variance_low:"Low",variance_medium:"Medium",variance_high:"High",download_mob:"Download .mob",exporting_mob:"Exporting\u2026",load_mob:"Load .mob",importing_mob:"Loading\u2026",mob_wrong_extension:"Please choose a .mob file.",mob_invalid_json:"This file doesn't look like a valid .mob file.",seconds_unit:"s"},Xe={editor:Je,scene_card:Ze,schedule_card:Qe};var Ye={en:H};function Ue(o,e){let t=e.split(".").reduce((r,n)=>r&&typeof r=="object"?r[n]:void 0,o);return typeof t=="string"?t:void 0}function f(o,e){let t=(e||(typeof navigator<"u"?navigator.language:"en")).split("-")[0].toLowerCase(),r=Ye[t]??H;return Ue(r,o)??Ue(H,o)??o}function He(o){let e=Math.floor(o/60),t=o%60;return`${e}:${String(t).padStart(2,"0")}`}function Me(o,e=Date.now()){let t=typeof o.ends_at=="string"?Date.parse(o.ends_at):NaN;if(!Number.isNaN(t))return Math.max(0,Math.round((t-e)/1e3));let r=o.duration_remaining_seconds;return typeof r=="number"?r:void 0}var F=class{constructor(e){this._host=e}sync(e){e&&this._handle===void 0?this._handle=setInterval(()=>this._host.requestUpdate(),1e3):e||this.stop()}stop(){this._handle!==void 0&&(clearInterval(this._handle),this._handle=void 0)}};var G="None",et={sunrise:"mdi:weather-sunset-up",sunset:"mdi:weather-sunset-down",feed:"mdi:food-drumstick",feeding:"mdi:food-drumstick",storm:"mdi:weather-lightning-rainy",moon:"mdi:weather-night",moonlit:"mdi:weather-night",clean:"mdi:broom","water change":"mdi:water-sync",cloud:"mdi:weather-cloudy","color cycle":"mdi:palette",disco:"mdi:party-popper"},tt="mdi:bookmark-outline";function Le(o){let e=o.toLowerCase();for(let[t,r]of Object.entries(et))if(e.includes(t))return r;return tt}var b=class extends y{constructor(){super(...arguments);this._countdown=new F(this)}disconnectedCallback(){super.disconnectedCallback(),this._countdown.stop()}setConfig(t){if(!t||!t.entity)throw new Error('vectra-studio-scene-card: "entity" is required (a select.*_scene_selection entity)');this._config=t}getCardSize(){return 3}getGridOptions(){return{rows:3,columns:6,min_rows:3}}static getStubConfig(t,r){return{entity:(r||[]).find(a=>a.startsWith("select.")&&a.includes("scene"))||""}}static getConfigForm(){return{schema:[{name:"entity",required:!0,selector:{entity:{domain:"select"}}}],computeLabel:t=>t.name==="entity"?f("editor.entity"):void 0,computeHelper:t=>t.name==="entity"?f("editor.entity_helper"):void 0}}get _stateObj(){return this.hass&&this._config?this.hass.states[this._config.entity]:void 0}async _selectOption(t){let r=this._stateObj;if(!(!r||this._pendingOption!=null)){this._pendingOption=t,this._activationError=void 0;try{await this.hass.callService("select","select_option",{entity_id:r.entity_id,option:t})}catch(n){this._activationError=n instanceof Error?n.message:String(n)}finally{this._pendingOption=void 0}}}_renderTile(t,r){let n=t===this._pendingOption,a=t===G?"mdi:calendar-clock":Le(t),i=t===G?f("scene_card.normal_schedule_tile",this.hass?.locale?.language):t;return g`
      <button
        class="tile ${r?"active":""}"
        ?disabled=${this._pendingOption!=null}
        @click=${()=>this._selectOption(t)}
        title=${i}
      >
        ${r&&!n?g`<ha-icon class="check" icon="mdi:check-circle"></ha-icon>`:d}
        <ha-icon icon=${n?"mdi:loading":a} class=${n?"spin":""}></ha-icon>
        <span>${i}</span>
      </button>
    `}render(){if(Oe(this,this.hass?.themes?.darkMode),!this._config)return d;let t=this.hass?.locale?.language,r=this._stateObj;if(!r)return g`
        <ha-card>
          <div class="warning">
            ${f("scene_card.entity_not_found",t)} <code>${this._config.entity}</code>
          </div>
        </ha-card>
      `;let n=r.state,a=r.attributes.options||[G],i=n!==G?n:null,c=i?Me(r.attributes):void 0;return this._countdown.sync(!!i&&!!r.attributes.ends_at),g`
      <ha-card>
        <div class="header">
          <div class="title">${r.attributes.friendly_name||f("scene_card.title",t)}</div>
        </div>
        ${i?g`
                <div class="status active">
                  <ha-icon icon=${Le(i)}></ha-icon>
                  <div class="status-text">
                    <div class="status-main">${i} ${f("scene_card.active_suffix",t)}</div>
                    ${c!=null&&c>0?g`<div class="status-sub">
                            ${He(c)} ${f("scene_card.remaining_suffix",t)}
                          </div>`:d}
                  </div>
                </div>
              `:g`<div class="status">${f("scene_card.running_normal_schedule",t)}</div>`}
        ${this._activationError?g`<div class="activation-error">${this._activationError}</div>`:d}
        <div class="tiles">${a.map(s=>this._renderTile(s,s===n))}</div>
      </ha-card>
    `}};b.styles=Z`
    ha-card {
      padding: 16px;
    }
    .header {
      margin-bottom: 12px;
    }
    .title {
      font-size: 1.2em;
      font-weight: 500;
      color: var(--primary-text-color);
    }
    .status {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 10px;
      margin-bottom: 14px;
      font-size: 0.9em;
      color: var(--secondary-text-color);
    }
    .status.active {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
      color: var(--primary-text-color);
    }
    .status.active ha-icon {
      color: var(--primary-color);
    }
    .status-main {
      font-weight: 500;
    }
    .status-sub {
      font-size: 0.85em;
      color: var(--secondary-text-color);
    }
    .warning {
      padding: 12px;
      color: var(--error-color, #db4437);
    }
    .tiles {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
    }
    .tile {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
      width: 84px;
      height: 84px;
      border-radius: 12px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color);
      color: var(--primary-text-color);
      cursor: pointer;
      font-family: inherit;
      font-size: 0.75em;
      padding: 0 6px;
      position: relative;
      box-sizing: border-box;
    }
    .tile:hover {
      border-color: var(--primary-color);
    }
    .tile.active {
      border-color: var(--primary-color);
      border-width: 1.5px;
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
      color: var(--primary-color);
      font-weight: 500;
    }
    .tile ha-icon {
      --mdc-icon-size: 22px;
    }
    .tile:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .tile ha-icon.spin {
      animation: mobius-scene-spin 1s linear infinite;
    }
    @keyframes mobius-scene-spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }
    .activation-error {
      margin: -4px 0 10px;
      padding: 8px 10px;
      border-radius: 8px;
      background: rgba(219, 68, 55, 0.1);
      color: var(--error-color, #db4437);
      font-size: 0.85em;
    }
    .tile .check {
      position: absolute;
      top: 4px;
      right: 4px;
      --mdc-icon-size: 16px;
      color: var(--primary-color);
      background: var(--card-background-color);
      border-radius: 50%;
    }
    .tile span {
      text-align: center;
      line-height: 1.15;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }
    ${Te}
  `,q([B({attribute:!1})],b.prototype,"hass",2),q([V()],b.prototype,"_config",2),q([V()],b.prototype,"_pendingOption",2),q([V()],b.prototype,"_activationError",2),b=q([Re("vectra-studio-scene-card")],b);window.customCards=window.customCards||[];window.customCards.push({type:"vectra-studio-scene-card",name:"Mobius Scene",description:"Activate a Mobius tank's scenes, or resume its normal schedule.",preview:!1});export{b as MobiusSceneCard};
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
