function t(t,e,s,i){var r,o=arguments.length,a=o<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,s):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(t,e,s,i);else for(var n=t.length-1;n>=0;n--)(r=t[n])&&(a=(o<3?r(a):o>3?r(e,s,a):r(e,s))||a);return o>3&&a&&Object.defineProperty(e,s,a),a}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=globalThis,s=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),r=new WeakMap;let o=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(s&&void 0===t){const s=void 0!==e&&1===e.length;s&&(t=r.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&r.set(e,t))}return t}toString(){return this.cssText}};const a=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new o(s,t,i)},n=s?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:d,defineProperty:l,getOwnPropertyDescriptor:h,getOwnPropertyNames:c,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,b=globalThis,g=b.trustedTypes,_=g?g.emptyScript:"",f=b.reactiveElementPolyfillSupport,v=(t,e)=>t,y={toAttribute(t,e){switch(e){case Boolean:t=t?_:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},m=(t,e)=>!d(t,e),x={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:m};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),b.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=x){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&l(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:r}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const o=i?.call(this);r?.call(this,e),this.requestUpdate(t,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??x}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const t=this.properties,e=[...c(t),...p(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,i)=>{if(s)t.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const s of i){const i=document.createElement("style"),r=e.litNonce;void 0!==r&&i.setAttribute("nonce",r),i.textContent=s.cssText,t.appendChild(i)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const r=(void 0!==s.converter?.toAttribute?s.converter:y).toAttribute(e,s.type);this._$Em=t,null==r?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:y;this._$Em=i;const o=r.fromAttribute(e,t.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(t,e,s,i=!1,r){if(void 0!==t){const o=this.constructor;if(!1===i&&(r=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??m)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:r},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==r||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[v("elementProperties")]=new Map,$[v("finalized")]=new Map,f?.({ReactiveElement:$}),(b.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const k=globalThis,w=t=>t,S=k.trustedTypes,A=S?S.createPolicy("lit-html",{createHTML:t=>t}):void 0,E="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,D="?"+C,M=`<${D}>`,T=document,P=()=>T.createComment(""),U=t=>null===t||"object"!=typeof t&&"function"!=typeof t,z=Array.isArray,O="[ \t\n\f\r]",F=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,H=/-->/g,N=/>/g,R=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),j=/'/g,B=/"/g,L=/^(?:script|style|textarea|title)$/i,q=(t=>(e,...s)=>({_$litType$:t,strings:e,values:s}))(1),I=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),V=new WeakMap,J=T.createTreeWalker(T,129);function X(t,e){if(!z(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(e):e}const K=(t,e)=>{const s=t.length-1,i=[];let r,o=2===e?"<svg>":3===e?"<math>":"",a=F;for(let e=0;e<s;e++){const s=t[e];let n,d,l=-1,h=0;for(;h<s.length&&(a.lastIndex=h,d=a.exec(s),null!==d);)h=a.lastIndex,a===F?"!--"===d[1]?a=H:void 0!==d[1]?a=N:void 0!==d[2]?(L.test(d[2])&&(r=RegExp("</"+d[2],"g")),a=R):void 0!==d[3]&&(a=R):a===R?">"===d[0]?(a=r??F,l=-1):void 0===d[1]?l=-2:(l=a.lastIndex-d[2].length,n=d[1],a=void 0===d[3]?R:'"'===d[3]?B:j):a===B||a===j?a=R:a===H||a===N?a=F:(a=R,r=void 0);const c=a===R&&t[e+1].startsWith("/>")?" ":"";o+=a===F?s+M:l>=0?(i.push(n),s.slice(0,l)+E+s.slice(l)+C+c):s+C+(-2===l?e:c)}return[X(t,o+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class Y{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let r=0,o=0;const a=t.length-1,n=this.parts,[d,l]=K(t,e);if(this.el=Y.createElement(d,s),J.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=J.nextNode())&&n.length<a;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(E)){const e=l[o++],s=i.getAttribute(t).split(C),a=/([.?@])?(.*)/.exec(e);n.push({type:1,index:r,name:a[2],strings:s,ctor:"."===a[1]?et:"?"===a[1]?st:"@"===a[1]?it:tt}),i.removeAttribute(t)}else t.startsWith(C)&&(n.push({type:6,index:r}),i.removeAttribute(t));if(L.test(i.tagName)){const t=i.textContent.split(C),e=t.length-1;if(e>0){i.textContent=S?S.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],P()),J.nextNode(),n.push({type:2,index:++r});i.append(t[e],P())}}}else if(8===i.nodeType)if(i.data===D)n.push({type:2,index:r});else{let t=-1;for(;-1!==(t=i.data.indexOf(C,t+1));)n.push({type:7,index:r}),t+=C.length-1}r++}}static createElement(t,e){const s=T.createElement("template");return s.innerHTML=t,s}}function Z(t,e,s=t,i){if(e===I)return e;let r=void 0!==i?s._$Co?.[i]:s._$Cl;const o=U(e)?void 0:e._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),void 0===o?r=void 0:(r=new o(t),r._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=r:s._$Cl=r),void 0!==r&&(e=Z(t,r._$AS(t,e.values),r,i)),e}class G{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??T).importNode(e,!0);J.currentNode=i;let r=J.nextNode(),o=0,a=0,n=s[0];for(;void 0!==n;){if(o===n.index){let e;2===n.type?e=new Q(r,r.nextSibling,this,t):1===n.type?e=new n.ctor(r,n.name,n.strings,this,t):6===n.type&&(e=new rt(r,this,t)),this._$AV.push(e),n=s[++a]}o!==n?.index&&(r=J.nextNode(),o++)}return J.currentNode=T,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),U(t)?t===W||null==t||""===t?(this._$AH!==W&&this._$AR(),this._$AH=W):t!==this._$AH&&t!==I&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>z(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==W&&U(this._$AH)?this._$AA.nextSibling.data=t:this.T(T.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=Y.createElement(X(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new G(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=V.get(t.strings);return void 0===e&&V.set(t.strings,e=new Y(t)),e}k(t){z(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const r of t)i===e.length?e.push(s=new Q(this.O(P()),this.O(P()),this,this.options)):s=e[i],s._$AI(r),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=w(t).nextSibling;w(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,r){this.type=1,this._$AH=W,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=W}_$AI(t,e=this,s,i){const r=this.strings;let o=!1;if(void 0===r)t=Z(this,t,e,0),o=!U(t)||t!==this._$AH&&t!==I,o&&(this._$AH=t);else{const i=t;let a,n;for(t=r[0],a=0;a<r.length-1;a++)n=Z(this,i[s+a],e,a),n===I&&(n=this._$AH[a]),o||=!U(n)||n!==this._$AH[a],n===W?t=W:t!==W&&(t+=(n??"")+r[a+1]),this._$AH[a]=n}o&&!i&&this.j(t)}j(t){t===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===W?void 0:t}}class st extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==W)}}class it extends tt{constructor(t,e,s,i,r){super(t,e,s,i,r),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??W)===I)return;const s=this._$AH,i=t===W&&s!==W||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==W&&(s===W||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class rt{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}}const ot=k.litHtmlPolyfillSupport;ot?.(Y,Q),(k.litHtmlVersions??=[]).push("3.3.2");const at=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class nt extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let r=i._$litPart$;if(void 0===r){const t=s?.renderBefore??null;i._$litPart$=r=new Q(e.insertBefore(P(),t),t,void 0,s??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}}nt._$litElement$=!0,nt.finalized=!0,at.litElementHydrateSupport?.({LitElement:nt});const dt=at.litElementPolyfillSupport;dt?.({LitElement:nt}),(at.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const lt={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:m},ht=(t=lt,e,s)=>{const{kind:i,metadata:r}=s;let o=globalThis.litPropertyMetadata.get(r);if(void 0===o&&globalThis.litPropertyMetadata.set(r,o=new Map),"setter"===i&&((t=Object.create(t)).wrapped=!0),o.set(s.name,t),"accessor"===i){const{name:i}=s;return{set(s){const r=e.get.call(this);e.set.call(this,s),this.requestUpdate(i,r,t,!0,s)},init(e){return void 0!==e&&this.C(i,void 0,t,e),e}}}if("setter"===i){const{name:i}=s;return function(s){const r=this[i];e.call(this,s),this.requestUpdate(i,r,t,!0,s)}}throw Error("Unsupported decorator location: "+i)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ct(t){return(e,s)=>"object"==typeof s?ht(t,e,s):((t,e,s)=>{const i=e.hasOwnProperty(s);return e.constructor.createProperty(s,t),i?Object.getOwnPropertyDescriptor(e,s):void 0})(t,e,s)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function pt(t){return ct({...t,state:!0,attribute:!1})}const ut=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],bt=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];function gt(t){return Math.round(5*(t-32)/9*10)/10}function _t(t,e){return e?function(t){return Math.round(9*t/5+32)}(t):Math.round(t)}function ft(t,e){return e?gt(t):t}function vt(t){const e=15*t,s=Math.floor(e/60),i=s>=12?"pm":"am";return`${0===s?12:s>12?s-12:s}:${String(e%60).padStart(2,"0")} ${i}`}function yt(t){const e=15*t;return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}function mt(t){const[e,s]=t.split(":").map(Number);return Math.round((60*e+s)/15)}function xt(t){return JSON.parse(JSON.stringify(t))}let $t=class extends nt{constructor(){super(...arguments),this._schedule=null,this._originalSchedule=null,this._scheduleEnabled=!0,this._currentDay=0,this._selectedSlot=null,this._editDraft=null,this._pendingDays=new Set,this._useFahrenheit=!0,this._loading=!1,this._saving=!1,this._error=null,this._showCopyModal=!1,this._copyTargets=new Set,this._toastMessage=null}setConfig(t){if(!t.entity)throw new Error("daikinone-schedule-card: 'entity' is required");this._config=t}getCardSize(){return 6}static getStubConfig(){return{entity:"climate.daikin_thermostat"}}updated(t){if(t.has("hass")&&this.hass){const t="°C"!==this.hass.config.unit_system.temperature;t!==this._useFahrenheit&&(this._useFahrenheit=t),this._schedule||this._loadSchedule()}}async _loadSchedule(){if(this.hass&&this._config){this._loading=!0,this._error=null;try{const t=await this.hass.callWS({type:"daikinone/get_schedule",entity_id:this._config.entity});this._schedule=t.schedule,this._originalSchedule=xt(t.schedule),this._scheduleEnabled=t.enabled}catch(t){this._error=`Failed to load schedule: ${t.message}`}finally{this._loading=!1}}}async _saveSchedule(){if(this.hass&&this._config&&this._schedule){this._saving=!0;try{await this.hass.callService("daikinone","set_schedule",{entity_id:this._config.entity,schedule:this._schedule,enabled:this._scheduleEnabled}),this._originalSchedule=xt(this._schedule),this._updatePendingDays(),this._showToast("Schedule saved to thermostat")}catch(t){this._error=`Failed to save: ${t.message}`}finally{this._saving=!1}}}_updatePendingDays(){const t=new Set;if(this._schedule&&this._originalSchedule)for(let e=0;e<7;e++)this._isDayChanged(e)&&t.add(e);this._pendingDays=t}_isDayChanged(t){if(!this._schedule||!this._originalSchedule)return!1;const e=this._originalSchedule[t].filter(t=>t.enabled),s=this._schedule[t].filter(t=>t.enabled);return e.length!==s.length||s.some((t,s)=>{const i=e[s];return i.label!==t.label||i.time!==t.time||Math.abs(i.hsp-t.hsp)>.4||Math.abs(i.csp-t.csp)>.4})}_isSlotPending(t,e){if(!this._schedule||!this._originalSchedule)return!1;const s=this._originalSchedule[t].filter(t=>t.enabled),i=this._schedule[t].filter(t=>t.enabled);if(e>=s.length)return!0;const r=s[e],o=i[e];return!r||!o||(r.label!==o.label||r.time!==o.time||Math.abs(r.hsp-o.hsp)>.4||Math.abs(r.csp-o.csp)>.4)}_showToast(t){clearTimeout(this._toastTimer),this._toastMessage=t,this._toastTimer=setTimeout(()=>{this._toastMessage=null},2200)}_tempLimits(){return this._useFahrenheit?{heatMin:50,heatMax:85,coolMin:60,coolMax:95,gap:2}:{heatMin:10,heatMax:29,coolMin:16,coolMax:35,gap:1}}_switchDay(t){this._selectedSlot=null,this._editDraft=null,this._currentDay=t}_selectSlot(t){if(!this._schedule)return;const e=this._schedule[this._currentDay].filter(t=>t.enabled)[t];this._selectedSlot=t,this._editDraft={label:e.label,time:e.time,hsp:e.hsp,csp:e.csp}}_cancelEdit(){this._selectedSlot=null,this._editDraft=null}_onEditLabel(t){this._editDraft&&(this._editDraft={...this._editDraft,label:t.target.value})}_onEditTime(t){this._editDraft&&(this._editDraft={...this._editDraft,time:mt(t.target.value)})}_stepTemp(t,e){if(!this._editDraft)return;const s=this._tempLimits(),i=this._useFahrenheit,r=this._editDraft;if("heat"===t){let t=_t(r.hsp,i)+e;t=Math.max(s.heatMin,Math.min(s.heatMax,t)),t=Math.min(t,_t(r.csp,i)-s.gap),this._editDraft={...r,hsp:ft(t,i)}}else{let t=_t(r.csp,i)+e;t=Math.max(s.coolMin,Math.min(s.coolMax,t)),t=Math.max(t,_t(r.hsp,i)+s.gap),this._editDraft={...r,csp:ft(t,i)}}}_updateSlot(){if(null===this._selectedSlot||!this._editDraft||!this._schedule)return;const t=this._schedule[this._currentDay].filter(t=>t.enabled)[this._selectedSlot];t.label=this._editDraft.label.trim()||t.label,t.time=this._editDraft.time,t.hsp=this._editDraft.hsp,t.csp=this._editDraft.csp,this._schedule[this._currentDay].sort((t,e)=>t.time-e.time),this._selectedSlot=null,this._editDraft=null,this._updatePendingDays(),this._showToast("Slot updated"),this.requestUpdate("_schedule")}_removeSlot(){if(null===this._selectedSlot||!this._schedule)return;const t=this._schedule[this._currentDay].filter(t=>t.enabled);if(t.length<=1)return void this._showToast("Cannot remove the last slot");const e=t[this._selectedSlot];if(e.isNew){const t=this._schedule[this._currentDay].indexOf(e);this._schedule[this._currentDay].splice(t,1)}else e.enabled=!1;this._selectedSlot=null,this._editDraft=null,this._updatePendingDays(),this._showToast("Slot removed"),this.requestUpdate("_schedule")}_addSlot(){if(!this._schedule)return;const t=this._schedule[this._currentDay].filter(t=>t.enabled),e=t.at(-1),s={label:"New slot",time:e?Math.min(e.time+8,95):64,hsp:e?e.hsp:gt(68),csp:e?e.csp:gt(74),enabled:!0,isNew:!0};this._schedule[this._currentDay].push(s),this._schedule[this._currentDay].sort((t,e)=>t.time-e.time),this._updatePendingDays();const i=this._schedule[this._currentDay].filter(t=>t.enabled).indexOf(s);this._selectSlot(i),this.requestUpdate("_schedule")}_discardAll(){this._originalSchedule&&(this._schedule=xt(this._originalSchedule),this._selectedSlot=null,this._editDraft=null,this._updatePendingDays(),this._showToast("All changes discarded"))}_toggleSchedule(){this._scheduleEnabled=!this._scheduleEnabled}_toggleUnits(){this._useFahrenheit=!this._useFahrenheit}_showCopy(){this._copyTargets=new Set,this._showCopyModal=!0}_hideCopy(){this._showCopyModal=!1}_toggleCopyTarget(t){const e=new Set(this._copyTargets);e.has(t)?e.delete(t):e.add(t),this._copyTargets=e}_confirmCopy(){if(!this._schedule)return;const t=xt(this._schedule[this._currentDay]);for(const e of this._copyTargets)this._schedule[e]=xt(t);const e=this._copyTargets.size;this._hideCopy(),this._updatePendingDays(),this._showToast(`${bt[this._currentDay]} copied to ${e} day${1!==e?"s":""}`),this.requestUpdate("_schedule")}render(){if(!this._config)return W;if(this._loading)return q`<ha-card><div class="status-msg">Loading schedule…</div></ha-card>`;if(this._error)return q`<ha-card><div class="status-msg error">${this._error}</div></ha-card>`;if(!this._schedule)return q`<ha-card><div class="status-msg">Connecting…</div></ha-card>`;const t=this.hass?.states[this._config.entity],e=this._config.title??t?.attributes.friendly_name??this._config.entity,s=this._schedule[this._currentDay].filter(t=>t.enabled);return q`
      <ha-card>
        ${this._renderHeader(e)}
        ${this._pendingDays.size>0?this._renderSaveBar():W}
        ${this._renderDayTabs()}
        ${this._renderDayToolbar(s)}
        ${this._renderTimeline(s)}
        ${null!==this._selectedSlot&&this._editDraft?this._renderEditPanel(s):W}
        ${this._showCopyModal?this._renderCopyModal():W}
        ${this._toastMessage?q`<div class="toast">${this._toastMessage}</div>`:W}
      </ha-card>
    `}_renderHeader(t){const e=this._useFahrenheit?"°F":"°C";return q`
      <div class="card-header">
        <div class="card-title">${t}</div>
        <div class="header-actions">
          <button class="btn-unit" @click=${this._toggleUnits}>${e}</button>
          <div class="schedule-status" @click=${this._toggleSchedule}>
            <div class="status-dot ${this._scheduleEnabled?"on":"off"}"></div>
            <span>${this._scheduleEnabled?"Schedule on":"Schedule off"}</span>
          </div>
        </div>
      </div>
    `}_renderSaveBar(){const t=this._pendingDays.size,e=[...this._pendingDays].map(t=>ut[t]).join(", ");return q`
      <div class="save-bar">
        <div class="save-bar-text">
          <div class="save-bar-dot"></div>
          <span>${t} day${1!==t?"s":""} with unsaved changes (${e})</span>
        </div>
        <div class="save-bar-actions">
          <button class="btn-bar" @click=${this._discardAll}>Discard all</button>
          <button class="btn-bar btn-bar-primary" ?disabled=${this._saving} @click=${this._saveSchedule}>
            ${this._saving?"Saving…":`Save ${t} day${1!==t?"s":""} to thermostat`}
          </button>
        </div>
      </div>
    `}_renderDayTabs(){return q`
      <div class="days-tabs">
        ${ut.map((t,e)=>q`
          <div
            class="day-tab ${e===this._currentDay?"active":""} ${this._pendingDays.has(e)?"has-pending":""}"
            @click=${()=>this._switchDay(e)}
          >${t}<div class="pending-dot"></div></div>
        `)}
      </div>
    `}_renderDayToolbar(t){return q`
      <div class="day-toolbar">
        <span class="day-info">
          ${bt[this._currentDay]} — ${t.length} slot${1!==t.length?"s":""}
        </span>
        <button class="btn-copy" @click=${this._showCopy}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="9" width="13" height="13" rx="2"/>
            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
          </svg>
          Copy to…
        </button>
      </div>
    `}_renderTimeline(t){return q`
      <div class="timeline">
        ${t.map((t,e)=>{const s=this._isSlotPending(this._currentDay,e),i=this._selectedSlot===e;return q`
            <div class="slot-row">
              <div class="time-label">${vt(t.time)}</div>
              <div
                class="slot-block ${function(t){const e=t.toLowerCase();return e.includes("awake")||e.includes("morning")||e.includes("wake")?"slot-awake":e.includes("away")||e.includes("out")||e.includes("work")&&!e.includes("home")&&!e.includes("wfh")?"slot-away":e.includes("wfh")||e.includes("work from home")||e.includes("home office")?"slot-wfh":e.includes("home")||e.includes("evening")||e.includes("back")?"slot-home":e.includes("sleep")||e.includes("night")||e.includes("bed")?"slot-sleep":"slot-default"}(t.label)} ${i?"selected":""} ${s?"pending-edit":""}"
                @click=${()=>this._selectSlot(e)}
              >
                <div class="slot-name">
                  ${t.label}
                  ${s?q`<span class="edited-badge">edited</span>`:W}
                </div>
                <div class="slot-temps">
                  <span class="slot-temp heat">Heat ${_t(t.hsp,this._useFahrenheit)}°</span>
                  <span class="slot-temp cool">Cool ${_t(t.csp,this._useFahrenheit)}°</span>
                </div>
              </div>
            </div>
          `})}
        ${t.length<6?q`
          <div class="slot-row">
            <div class="time-label"></div>
            <div class="slot-add" @click=${this._addSlot}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Add slot
            </div>
          </div>
        `:W}
      </div>
    `}_renderEditPanel(t){const e=this._editDraft,s=this._originalSchedule?.[this._currentDay].filter(t=>t.enabled)[this._selectedSlot],i=this._tempLimits(),r=this._useFahrenheit,o=r?"°F":"°C",a=_t(e.hsp,r),n=_t(e.csp,r),d=s?_t(s.hsp,r):a,l=s?_t(s.csp,r):n;yt(s?s.time:e.time);const h=s?.label??e.label,c=e.label!==h,p=e.time!==(s?.time??e.time),u=a!==d,b=n!==l;return q`
      <div class="edit-panel">
        <div class="edit-header">
          <div class="edit-title">Editing — ${t[this._selectedSlot]?.label??"slot"}</div>
        </div>
        <div class="edit-grid">
          <div class="edit-field">
            <span class="edit-label">Label</span>
            <input class="edit-input ${c?"changed":""}"
              type="text" .value=${e.label} @input=${this._onEditLabel}>
            ${c?q`<span class="was-value">was ${h}</span>`:W}
          </div>
          <div class="edit-field">
            <span class="edit-label">Start time</span>
            <input class="edit-input ${p?"changed":""}"
              type="time" step="900" .value=${yt(e.time)} @input=${this._onEditTime}>
            ${p?q`<span class="was-value">was ${vt(s.time)}</span>`:W}
          </div>
          <div class="edit-field">
            <span class="edit-label">Heat (${o})</span>
            <div class="stepper ${u?"changed":""}">
              <button class="stepper-btn" @click=${()=>this._stepTemp("heat",-1)}
                ?disabled=${a<=i.heatMin} aria-label="decrease heat">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
              <span class="stepper-value">${a}</span>
              <button class="stepper-btn" @click=${()=>this._stepTemp("heat",1)}
                ?disabled=${a>=n-i.gap} aria-label="increase heat">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
            </div>
            ${u?q`<span class="was-value">was ${d}${o}</span>`:W}
          </div>
          <div class="edit-field">
            <span class="edit-label">Cool (${o})</span>
            <div class="stepper ${b?"changed":""}">
              <button class="stepper-btn" @click=${()=>this._stepTemp("cool",-1)}
                ?disabled=${n<=a+i.gap} aria-label="decrease cool">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
              <span class="stepper-value">${n}</span>
              <button class="stepper-btn" @click=${()=>this._stepTemp("cool",1)}
                ?disabled=${n>=i.coolMax} aria-label="increase cool">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
            </div>
            ${b?q`<span class="was-value">was ${l}${o}</span>`:W}
          </div>
        </div>
        <div class="edit-actions">
          <button class="btn btn-danger" @click=${this._removeSlot}
            ?disabled=${t.length<=1}>Remove slot</button>
          <div style="display:flex;gap:8px">
            <button class="btn" @click=${this._cancelEdit}>Cancel</button>
            <button class="btn btn-primary" @click=${this._updateSlot}>Update slot</button>
          </div>
        </div>
      </div>
    `}_renderCopyModal(){const t=this._copyTargets.size;return q`
      <div class="modal-backdrop" @click=${t=>{t.target===t.currentTarget&&this._hideCopy()}}>
        <div class="modal">
          <div class="modal-title">Copy ${bt[this._currentDay]} to…</div>
          <div class="modal-sub">Selected days will be completely replaced</div>
          <div class="day-checkboxes">
            ${bt.map((t,e)=>q`
              <div
                class="day-check ${e===this._currentDay?"disabled":""} ${this._copyTargets.has(e)?"checked":""}"
                @click=${()=>e!==this._currentDay&&this._toggleCopyTarget(e)}
              >
                <div class="check-box"><div class="check-mark"></div></div>
                ${t}
              </div>
            `)}
          </div>
          <div class="warn-note">Changes are staged until you save to thermostat.</div>
          <div class="modal-actions">
            <button class="btn" @click=${this._hideCopy}>Cancel</button>
            <button class="btn btn-primary" ?disabled=${0===t} @click=${this._confirmCopy}>
              ${0===t?"Copy":1===t?"Copy to 1 day":`Copy to ${t} days`}
            </button>
          </div>
        </div>
      </div>
    `}static{this.styles=a`
    :host {
      --dko-border: rgba(0,0,0,0.1);
      --dko-border-hover: rgba(0,0,0,0.2);
      --dko-text-primary: #1a1a18;
      --dko-text-secondary: #6b6b66;
      --dko-text-tertiary: #9b9b94;
      --dko-blue: #185FA5;
      --dko-blue-light: #E6F1FB;
      --dko-blue-mid: #378ADD;
      --dko-blue-dark: #0C447C;
      --dko-amber: #BA7517;
      --dko-amber-light: #FAEEDA;
      --dko-amber-dark: #633806;
      --dko-red: #A32D2D;
      --dko-red-light: #FCEBEB;
      --dko-green: #1D9E75;
      --dko-bg: #f5f4f0;
      --dko-surface: #ffffff;
      --dko-r-sm: 6px;
      --dko-r-md: 8px;
      --dko-r-lg: 12px;
      display: block;
      font-size: 14px;
      font-family: system-ui, sans-serif;
      color: var(--dko-text-primary);
    }

    ha-card { overflow: hidden; }

    .status-msg {
      padding: 24px;
      text-align: center;
      color: var(--dko-text-secondary);
    }
    .status-msg.error { color: var(--dko-red); }

    /* Header */
    .card-header {
      padding: 14px 16px;
      border-bottom: 0.5px solid var(--dko-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .card-title { font-size: 15px; font-weight: 500; }
    .header-actions { display: flex; align-items: center; gap: 8px; }

    .btn-unit {
      font-size: 12px;
      padding: 4px 10px;
      border-radius: var(--dko-r-sm);
      cursor: pointer;
      border: 0.5px solid rgba(0,0,0,0.2);
      background: transparent;
      color: var(--dko-text-secondary);
      font-family: inherit;
    }
    .btn-unit:hover { background: var(--dko-bg); }

    .schedule-status {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: var(--dko-text-secondary);
      cursor: pointer;
      padding: 4px 8px;
      border-radius: var(--dko-r-sm);
      border: 0.5px solid var(--dko-border);
      user-select: none;
    }
    .schedule-status:hover { background: var(--dko-bg); }
    .status-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .status-dot.on { background: var(--dko-green); }
    .status-dot.off { background: var(--dko-text-tertiary); }

    /* Save bar */
    .save-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 16px;
      background: var(--dko-amber-light);
      border-bottom: 0.5px solid #EF9F27;
      gap: 12px;
      flex-wrap: wrap;
    }
    .save-bar-text {
      font-size: 12px;
      color: var(--dko-amber-dark);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .save-bar-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--dko-amber); flex-shrink: 0; }
    .save-bar-actions { display: flex; gap: 6px; flex-shrink: 0; }

    .btn-bar {
      font-size: 12px;
      padding: 4px 12px;
      border-radius: var(--dko-r-sm);
      cursor: pointer;
      border: 0.5px solid var(--dko-amber);
      background: transparent;
      color: var(--dko-amber-dark);
      font-family: inherit;
    }
    .btn-bar:hover { background: rgba(186,117,23,0.1); }
    .btn-bar-primary { background: var(--dko-blue); color: var(--dko-blue-light); border-color: var(--dko-blue); }
    .btn-bar-primary:hover { background: var(--dko-blue-dark); }
    .btn-bar:disabled { opacity: 0.6; cursor: default; }

    /* Day tabs */
    .days-tabs {
      display: flex;
      border-bottom: 0.5px solid var(--dko-border);
      overflow-x: auto;
      scrollbar-width: none;
    }
    .days-tabs::-webkit-scrollbar { display: none; }

    .day-tab {
      padding: 9px 4px;
      font-size: 12px;
      color: var(--dko-text-secondary);
      cursor: pointer;
      border-bottom: 2px solid transparent;
      margin-bottom: -0.5px;
      flex: 1;
      text-align: center;
      position: relative;
      user-select: none;
      white-space: nowrap;
      min-width: 44px;
      font-family: inherit;
    }
    .day-tab:hover:not(.active) { background: var(--dko-bg); }
    .day-tab.active { color: var(--dko-text-primary); font-weight: 500; border-bottom-color: var(--dko-blue-mid); }

    .pending-dot {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: var(--dko-amber);
      position: absolute;
      top: 7px;
      right: 6px;
      display: none;
    }
    .day-tab.has-pending .pending-dot { display: block; }

    /* Day toolbar */
    .day-toolbar {
      padding: 9px 16px;
      border-bottom: 0.5px solid var(--dko-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .day-info { font-size: 12px; color: var(--dko-text-secondary); }

    .btn-copy {
      font-size: 12px;
      padding: 5px 10px;
      border-radius: var(--dko-r-sm);
      cursor: pointer;
      border: 0.5px solid var(--dko-border-hover);
      background: var(--dko-surface);
      color: var(--dko-text-primary);
      display: flex;
      align-items: center;
      gap: 5px;
      font-family: inherit;
    }
    .btn-copy:hover { background: var(--dko-bg); }

    /* Timeline */
    .timeline { padding: 14px 16px; display: flex; flex-direction: column; gap: 7px; }

    .slot-row {
      display: grid;
      grid-template-columns: 54px 1fr;
      gap: 8px;
      align-items: start;
    }
    .time-label {
      font-size: 11px;
      color: var(--dko-text-tertiary);
      padding-top: 10px;
      text-align: right;
      padding-right: 8px;
      font-family: monospace;
      white-space: nowrap;
    }
    .slot-block {
      border-radius: var(--dko-r-md);
      padding: 9px 12px;
      cursor: pointer;
      border: 1.5px solid transparent;
      transition: border-color 0.1s;
    }
    .slot-block:hover { border-color: rgba(0,0,0,0.15); }
    .slot-block.selected { border-color: var(--dko-blue-mid) !important; }
    .slot-block.pending-edit { border-color: var(--dko-amber) !important; }
    .slot-block.selected.pending-edit { border-color: var(--dko-blue-mid) !important; box-shadow: 0 0 0 1px var(--dko-amber); }

    .slot-name {
      font-size: 12px;
      font-weight: 500;
      margin-bottom: 3px;
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .slot-temps { display: flex; gap: 12px; flex-wrap: wrap; }
    .slot-temp { font-size: 11px; font-family: monospace; }
    .heat { color: #993C1D; }
    .cool { color: var(--dko-blue); }

    .edited-badge {
      font-size: 10px;
      background: var(--dko-amber-light);
      color: #854F0B;
      padding: 1px 5px;
      border-radius: 3px;
      font-weight: 400;
      font-family: inherit;
    }

    /* Slot color coding */
    .slot-awake   { background: #FAECE7; }
    .slot-away    { background: #F1EFE8; }
    .slot-wfh     { background: #EAF3DE; }
    .slot-home    { background: #E6F1FB; }
    .slot-sleep   { background: #EEEDFE; }
    .slot-default { background: #F1EFE8; }

    .slot-add {
      border: 1px dashed var(--dko-border-hover);
      border-radius: var(--dko-r-md);
      padding: 7px 12px;
      display: flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      color: var(--dko-text-secondary);
      font-size: 12px;
    }
    .slot-add:hover { background: var(--dko-bg); }

    /* Edit panel */
    .edit-panel {
      border-top: 0.5px solid var(--dko-border);
      padding: 13px 16px;
      background: var(--dko-bg);
    }
    .edit-header { margin-bottom: 12px; }
    .edit-title {
      font-size: 11px;
      font-weight: 500;
      color: var(--dko-text-secondary);
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .edit-grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr 1fr 1fr;
      gap: 10px;
    }
    @media (max-width: 480px) {
      .edit-grid { grid-template-columns: 1fr 1fr; }
    }
    .edit-field { display: flex; flex-direction: column; gap: 4px; }
    .edit-label { font-size: 11px; color: var(--dko-text-secondary); }

    .edit-input {
      font-size: 13px;
      padding: 6px 8px;
      border: 0.5px solid var(--dko-border-hover);
      border-radius: var(--dko-r-sm);
      background: var(--dko-surface);
      color: var(--dko-text-primary);
      width: 100%;
      font-family: inherit;
      box-sizing: border-box;
    }
    .edit-input:focus { outline: none; border-color: var(--dko-blue-mid); box-shadow: 0 0 0 2px rgba(55,138,221,0.15); }
    .edit-input.changed { border-color: var(--dko-amber); background: #FFFDF7; }
    .edit-input.changed:focus { box-shadow: 0 0 0 2px rgba(186,117,23,0.15); }

    .stepper {
      display: flex;
      align-items: center;
      border: 0.5px solid var(--dko-border-hover);
      border-radius: var(--dko-r-sm);
      background: var(--dko-surface);
      overflow: hidden;
      height: 34px;
    }
    .stepper.changed { border-color: var(--dko-amber); background: #FFFDF7; }
    .stepper-btn {
      width: 34px;
      height: 34px;
      flex-shrink: 0;
      border: none;
      background: transparent;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--dko-text-secondary);
      padding: 0;
    }
    .stepper-btn:hover:not(:disabled) { background: var(--dko-bg); color: var(--dko-text-primary); }
    .stepper-btn:disabled { opacity: 0.3; cursor: default; }
    .stepper-value {
      flex: 1;
      text-align: center;
      font-size: 15px;
      font-weight: 500;
      font-family: monospace;
      user-select: none;
    }
    .was-value { font-size: 10px; color: var(--dko-text-tertiary); font-family: monospace; min-height: 14px; }

    .edit-actions {
      display: flex;
      gap: 8px;
      margin-top: 12px;
      justify-content: space-between;
      align-items: center;
    }

    .btn {
      font-size: 12px;
      padding: 6px 14px;
      border-radius: var(--dko-r-sm);
      cursor: pointer;
      border: 0.5px solid var(--dko-border-hover);
      background: var(--dko-surface);
      color: var(--dko-text-primary);
      font-family: inherit;
    }
    .btn:hover { background: var(--dko-bg); }
    .btn:disabled { opacity: 0.4; cursor: default; }
    .btn-primary { background: var(--dko-blue); color: var(--dko-blue-light); border-color: var(--dko-blue); }
    .btn-primary:hover { background: var(--dko-blue-dark); }
    .btn-danger { color: var(--dko-red); border-color: transparent; background: transparent; }
    .btn-danger:hover:not(:disabled) { background: var(--dko-red-light); }

    /* Copy modal */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.4);
      z-index: 100;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .modal {
      background: var(--dko-surface);
      border-radius: var(--dko-r-lg);
      border: 0.5px solid var(--dko-border);
      padding: 20px;
      width: 100%;
      max-width: 340px;
      animation: modal-in 0.15s ease;
    }
    @keyframes modal-in {
      from { transform: scale(0.96); opacity: 0; }
      to   { transform: scale(1);    opacity: 1; }
    }
    .modal-title { font-size: 14px; font-weight: 500; margin-bottom: 3px; }
    .modal-sub { font-size: 12px; color: var(--dko-text-secondary); margin-bottom: 14px; }

    .day-checkboxes {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 7px;
      margin-bottom: 12px;
    }
    .day-check {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 7px 10px;
      border-radius: var(--dko-r-sm);
      border: 0.5px solid var(--dko-border);
      cursor: pointer;
      font-size: 13px;
      user-select: none;
    }
    .day-check:hover:not(.disabled) { background: var(--dko-bg); }
    .day-check.checked { border-color: var(--dko-blue-mid); background: var(--dko-blue-light); color: var(--dko-blue-dark); }
    .day-check.disabled { opacity: 0.35; pointer-events: none; }

    .check-box {
      width: 14px;
      height: 14px;
      border-radius: 3px;
      border: 1.5px solid var(--dko-border-hover);
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .day-check.checked .check-box { background: var(--dko-blue); border-color: var(--dko-blue); }
    .check-mark {
      width: 8px;
      height: 4px;
      border-left: 1.5px solid white;
      border-bottom: 1.5px solid white;
      transform: rotate(-45deg) translate(0, -1px);
      display: none;
    }
    .day-check.checked .check-mark { display: block; }

    .warn-note {
      font-size: 11px;
      color: var(--dko-amber-dark);
      margin-bottom: 14px;
      padding: 7px 10px;
      background: var(--dko-amber-light);
      border-radius: var(--dko-r-sm);
    }
    .modal-actions { display: flex; gap: 8px; justify-content: flex-end; }

    /* Toast */
    .toast {
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      background: #1a1a18;
      color: white;
      font-size: 13px;
      padding: 10px 18px;
      border-radius: 99px;
      z-index: 300;
      white-space: nowrap;
      animation: toast-in 0.25s ease;
    }
    @keyframes toast-in {
      from { transform: translateX(-50%) translateY(40px); opacity: 0; }
      to   { transform: translateX(-50%) translateY(0);    opacity: 1; }
    }
  `}};t([ct({attribute:!1})],$t.prototype,"hass",void 0),t([pt()],$t.prototype,"_config",void 0),t([pt()],$t.prototype,"_schedule",void 0),t([pt()],$t.prototype,"_originalSchedule",void 0),t([pt()],$t.prototype,"_scheduleEnabled",void 0),t([pt()],$t.prototype,"_currentDay",void 0),t([pt()],$t.prototype,"_selectedSlot",void 0),t([pt()],$t.prototype,"_editDraft",void 0),t([pt()],$t.prototype,"_pendingDays",void 0),t([pt()],$t.prototype,"_useFahrenheit",void 0),t([pt()],$t.prototype,"_loading",void 0),t([pt()],$t.prototype,"_saving",void 0),t([pt()],$t.prototype,"_error",void 0),t([pt()],$t.prototype,"_showCopyModal",void 0),t([pt()],$t.prototype,"_copyTargets",void 0),t([pt()],$t.prototype,"_toastMessage",void 0),$t=t([(t=>(e,s)=>{void 0!==s?s.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)})("daikinone-schedule-card")],$t);export{$t as DaikinOneScheduleCard};
