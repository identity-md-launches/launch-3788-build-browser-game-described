(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Jg={exports:{}},yu={},jg={exports:{}},at={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var el=Symbol.for("react.element"),sy=Symbol.for("react.portal"),oy=Symbol.for("react.fragment"),ay=Symbol.for("react.strict_mode"),ly=Symbol.for("react.profiler"),cy=Symbol.for("react.provider"),uy=Symbol.for("react.context"),fy=Symbol.for("react.forward_ref"),dy=Symbol.for("react.suspense"),hy=Symbol.for("react.memo"),py=Symbol.for("react.lazy"),Sm=Symbol.iterator;function my(t){return t===null||typeof t!="object"?null:(t=Sm&&t[Sm]||t["@@iterator"],typeof t=="function"?t:null)}var ev={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},tv=Object.assign,nv={};function Po(t,e,n){this.props=t,this.context=e,this.refs=nv,this.updater=n||ev}Po.prototype.isReactComponent={};Po.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Po.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function iv(){}iv.prototype=Po.prototype;function Yh(t,e,n){this.props=t,this.context=e,this.refs=nv,this.updater=n||ev}var qh=Yh.prototype=new iv;qh.constructor=Yh;tv(qh,Po.prototype);qh.isPureReactComponent=!0;var wm=Array.isArray,rv=Object.prototype.hasOwnProperty,$h={current:null},sv={key:!0,ref:!0,__self:!0,__source:!0};function ov(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)rv.call(e,i)&&!sv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:el,type:t,key:s,ref:o,props:r,_owner:$h.current}}function gy(t,e){return{$$typeof:el,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Kh(t){return typeof t=="object"&&t!==null&&t.$$typeof===el}function vy(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Em=/\/+/g;function Gu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?vy(""+t.key):e.toString(36)}function fc(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case el:case sy:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Gu(o,0):i,wm(r)?(n="",t!=null&&(n=t.replace(Em,"$&/")+"/"),fc(r,e,n,"",function(c){return c})):r!=null&&(Kh(r)&&(r=gy(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Em,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",wm(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+Gu(s,a);o+=fc(s,e,n,l,r)}else if(l=my(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+Gu(s,a++),o+=fc(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function fl(t,e,n){if(t==null)return t;var i=[],r=0;return fc(t,i,"","",function(s){return e.call(n,s,r++)}),i}function _y(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var kn={current:null},dc={transition:null},xy={ReactCurrentDispatcher:kn,ReactCurrentBatchConfig:dc,ReactCurrentOwner:$h};function av(){throw Error("act(...) is not supported in production builds of React.")}at.Children={map:fl,forEach:function(t,e,n){fl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return fl(t,function(){e++}),e},toArray:function(t){return fl(t,function(e){return e})||[]},only:function(t){if(!Kh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};at.Component=Po;at.Fragment=oy;at.Profiler=ly;at.PureComponent=Yh;at.StrictMode=ay;at.Suspense=dy;at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=xy;at.act=av;at.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=tv({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=$h.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)rv.call(e,l)&&!sv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:el,type:t.type,key:r,ref:s,props:i,_owner:o}};at.createContext=function(t){return t={$$typeof:uy,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:cy,_context:t},t.Consumer=t};at.createElement=ov;at.createFactory=function(t){var e=ov.bind(null,t);return e.type=t,e};at.createRef=function(){return{current:null}};at.forwardRef=function(t){return{$$typeof:fy,render:t}};at.isValidElement=Kh;at.lazy=function(t){return{$$typeof:py,_payload:{_status:-1,_result:t},_init:_y}};at.memo=function(t,e){return{$$typeof:hy,type:t,compare:e===void 0?null:e}};at.startTransition=function(t){var e=dc.transition;dc.transition={};try{t()}finally{dc.transition=e}};at.unstable_act=av;at.useCallback=function(t,e){return kn.current.useCallback(t,e)};at.useContext=function(t){return kn.current.useContext(t)};at.useDebugValue=function(){};at.useDeferredValue=function(t){return kn.current.useDeferredValue(t)};at.useEffect=function(t,e){return kn.current.useEffect(t,e)};at.useId=function(){return kn.current.useId()};at.useImperativeHandle=function(t,e,n){return kn.current.useImperativeHandle(t,e,n)};at.useInsertionEffect=function(t,e){return kn.current.useInsertionEffect(t,e)};at.useLayoutEffect=function(t,e){return kn.current.useLayoutEffect(t,e)};at.useMemo=function(t,e){return kn.current.useMemo(t,e)};at.useReducer=function(t,e,n){return kn.current.useReducer(t,e,n)};at.useRef=function(t){return kn.current.useRef(t)};at.useState=function(t){return kn.current.useState(t)};at.useSyncExternalStore=function(t,e,n){return kn.current.useSyncExternalStore(t,e,n)};at.useTransition=function(){return kn.current.useTransition()};at.version="18.3.1";jg.exports=at;var ga=jg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yy=ga,My=Symbol.for("react.element"),Sy=Symbol.for("react.fragment"),wy=Object.prototype.hasOwnProperty,Ey=yy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ty={key:!0,ref:!0,__self:!0,__source:!0};function lv(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)wy.call(e,i)&&!Ty.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:My,type:t,key:s,ref:o,props:r,_owner:Ey.current}}yu.Fragment=Sy;yu.jsx=lv;yu.jsxs=lv;Jg.exports=yu;var cv=Jg.exports;const Ay="arcade-sdk",by="arcade-host",uv=2,ed=/^[a-z][a-z0-9-]{1,23}$/,fv=4096;let hc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Tm=!1,td=new Set,nd="",id=null,va=!1,rd=null,aa=!1,pc="",la=null;function rs(t){window.parent!==window&&window.parent.postMessage({ns:Ay,v:uv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==by||e.v!==uv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(td=new Set(e.owned.filter(n=>typeof n=="string"&&ed.test(n))),typeof e.saved=="string"&&e.saved.length<=fv&&(nd=e.saved),aa=e.store===!0,pc=typeof e.coin=="string"&&ed.test(e.coin)?e.coin:"",la==null||la(),la=null):e.type==="continue"&&va&&id?(va=!1,id()):e.type==="pause"&&rd&&rd())});function Ry(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);la=()=>{window.clearTimeout(n),e()},rs({type:"hello"})})}const yn={ready(){Tm||(Tm=!0,rs({type:"ready"}))},gameplayStart(){va=!1,rs({type:"gameplayStart"})},gameOver(t,e){va=!e,rs({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){hc=t},owns(t){return td.has(t)},setOwnedForPreview(t){td=new Set(t.filter(e=>ed.test(e)))},onContinue(t){id=t},onPause(t){rd=t},hasStore(){return aa},hasContinue(){return aa&&pc!==""},openStore(){aa&&rs({type:"store"})},offerContinue(){aa&&pc&&va&&rs({type:"store",item:pc})},loadSaved(){return nd},save(t){t.length>fv||(nd=t,rs({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...hc,stats:{...hc.stats},camera:[...hc.camera]}),writable:!1,configurable:!1});var dv={exports:{}},ai={},hv={exports:{}},pv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(k,H){var Q=k.length;k.push(H);e:for(;0<Q;){var V=Q-1>>>1,de=k[V];if(0<r(de,H))k[V]=H,k[Q]=de,Q=V;else break e}}function n(k){return k.length===0?null:k[0]}function i(k){if(k.length===0)return null;var H=k[0],Q=k.pop();if(Q!==H){k[0]=Q;e:for(var V=0,de=k.length,Te=de>>>1;V<Te;){var j=2*(V+1)-1,ce=k[j],ve=j+1,ge=k[ve];if(0>r(ce,Q))ve<de&&0>r(ge,ce)?(k[V]=ge,k[ve]=Q,V=ve):(k[V]=ce,k[j]=Q,V=j);else if(ve<de&&0>r(ge,Q))k[V]=ge,k[ve]=Q,V=ve;else break e}}return H}function r(k,H){var Q=k.sortIndex-H.sortIndex;return Q!==0?Q:k.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],f=1,h=null,u=3,p=!1,_=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(k){for(var H=n(c);H!==null;){if(H.callback===null)i(c);else if(H.startTime<=k)i(c),H.sortIndex=H.expirationTime,e(l,H);else break;H=n(c)}}function M(k){if(y=!1,x(k),!_)if(n(l)!==null)_=!0,te(w);else{var H=n(c);H!==null&&O(M,H.startTime-k)}}function w(k,H){_=!1,y&&(y=!1,d(S),S=-1),p=!0;var Q=u;try{for(x(H),h=n(l);h!==null&&(!(h.expirationTime>H)||k&&!F());){var V=h.callback;if(typeof V=="function"){h.callback=null,u=h.priorityLevel;var de=V(h.expirationTime<=H);H=t.unstable_now(),typeof de=="function"?h.callback=de:h===n(l)&&i(l),x(H)}else i(l);h=n(l)}if(h!==null)var Te=!0;else{var j=n(c);j!==null&&O(M,j.startTime-H),Te=!1}return Te}finally{h=null,u=Q,p=!1}}var E=!1,g=null,S=-1,L=5,A=-1;function F(){return!(t.unstable_now()-A<L)}function z(){if(g!==null){var k=t.unstable_now();A=k;var H=!0;try{H=g(!0,k)}finally{H?B():(E=!1,g=null)}}else E=!1}var B;if(typeof m=="function")B=function(){m(z)};else if(typeof MessageChannel<"u"){var N=new MessageChannel,K=N.port2;N.port1.onmessage=z,B=function(){K.postMessage(null)}}else B=function(){v(z,0)};function te(k){g=k,E||(E=!0,B())}function O(k,H){S=v(function(){k(t.unstable_now())},H)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(k){k.callback=null},t.unstable_continueExecution=function(){_||p||(_=!0,te(w))},t.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<k?Math.floor(1e3/k):5},t.unstable_getCurrentPriorityLevel=function(){return u},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(k){switch(u){case 1:case 2:case 3:var H=3;break;default:H=u}var Q=u;u=H;try{return k()}finally{u=Q}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(k,H){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var Q=u;u=k;try{return H()}finally{u=Q}},t.unstable_scheduleCallback=function(k,H,Q){var V=t.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?V+Q:V):Q=V,k){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=Q+de,k={id:f++,callback:H,priorityLevel:k,startTime:Q,expirationTime:de,sortIndex:-1},Q>V?(k.sortIndex=Q,e(c,k),n(l)===null&&k===n(c)&&(y?(d(S),S=-1):y=!0,O(M,Q-V))):(k.sortIndex=de,e(l,k),_||p||(_=!0,te(w))),k},t.unstable_shouldYield=F,t.unstable_wrapCallback=function(k){var H=u;return function(){var Q=u;u=H;try{return k.apply(this,arguments)}finally{u=Q}}}})(pv);hv.exports=pv;var Cy=hv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Py=ga,oi=Cy;function ye(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var mv=new Set,Ca={};function Ss(t,e){_o(t,e),_o(t+"Capture",e)}function _o(t,e){for(Ca[t]=e,t=0;t<e.length;t++)mv.add(e[t])}var or=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),sd=Object.prototype.hasOwnProperty,Ly=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Am={},bm={};function Dy(t){return sd.call(bm,t)?!0:sd.call(Am,t)?!1:Ly.test(t)?bm[t]=!0:(Am[t]=!0,!1)}function Iy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Ny(t,e,n,i){if(e===null||typeof e>"u"||Iy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Bn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var xn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){xn[t]=new Bn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];xn[e]=new Bn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){xn[t]=new Bn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){xn[t]=new Bn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){xn[t]=new Bn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){xn[t]=new Bn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){xn[t]=new Bn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){xn[t]=new Bn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){xn[t]=new Bn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Zh=/[\-:]([a-z])/g;function Qh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Zh,Qh);xn[e]=new Bn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Zh,Qh);xn[e]=new Bn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Zh,Qh);xn[e]=new Bn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){xn[t]=new Bn(t,1,!1,t.toLowerCase(),null,!1,!1)});xn.xlinkHref=new Bn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){xn[t]=new Bn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Jh(t,e,n,i){var r=xn.hasOwnProperty(e)?xn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Ny(e,n,r,i)&&(n=null),i||r===null?Dy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var ur=Py.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,dl=Symbol.for("react.element"),Qs=Symbol.for("react.portal"),Js=Symbol.for("react.fragment"),jh=Symbol.for("react.strict_mode"),od=Symbol.for("react.profiler"),gv=Symbol.for("react.provider"),vv=Symbol.for("react.context"),ep=Symbol.for("react.forward_ref"),ad=Symbol.for("react.suspense"),ld=Symbol.for("react.suspense_list"),tp=Symbol.for("react.memo"),xr=Symbol.for("react.lazy"),_v=Symbol.for("react.offscreen"),Rm=Symbol.iterator;function zo(t){return t===null||typeof t!="object"?null:(t=Rm&&t[Rm]||t["@@iterator"],typeof t=="function"?t:null)}var zt=Object.assign,Vu;function ca(t){if(Vu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Vu=e&&e[1]||""}return`
`+Vu+t}var Wu=!1;function Xu(t,e){if(!t||Wu)return"";Wu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Wu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?ca(t):""}function Uy(t){switch(t.tag){case 5:return ca(t.type);case 16:return ca("Lazy");case 13:return ca("Suspense");case 19:return ca("SuspenseList");case 0:case 2:case 15:return t=Xu(t.type,!1),t;case 11:return t=Xu(t.type.render,!1),t;case 1:return t=Xu(t.type,!0),t;default:return""}}function cd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Js:return"Fragment";case Qs:return"Portal";case od:return"Profiler";case jh:return"StrictMode";case ad:return"Suspense";case ld:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case vv:return(t.displayName||"Context")+".Consumer";case gv:return(t._context.displayName||"Context")+".Provider";case ep:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case tp:return e=t.displayName||null,e!==null?e:cd(t.type)||"Memo";case xr:e=t._payload,t=t._init;try{return cd(t(e))}catch{}}return null}function Fy(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return cd(e);case 8:return e===jh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Br(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function xv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Oy(t){var e=xv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function hl(t){t._valueTracker||(t._valueTracker=Oy(t))}function yv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=xv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Uc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function ud(t,e){var n=e.checked;return zt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Cm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Br(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Mv(t,e){e=e.checked,e!=null&&Jh(t,"checked",e,!1)}function fd(t,e){Mv(t,e);var n=Br(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?dd(t,e.type,n):e.hasOwnProperty("defaultValue")&&dd(t,e.type,Br(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Pm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function dd(t,e,n){(e!=="number"||Uc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ua=Array.isArray;function uo(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Br(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function hd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ye(91));return zt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Lm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ye(92));if(ua(n)){if(1<n.length)throw Error(ye(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Br(n)}}function Sv(t,e){var n=Br(e.value),i=Br(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Dm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function wv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function pd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?wv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var pl,Ev=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(pl=pl||document.createElement("div"),pl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=pl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Pa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var _a={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},zy=["Webkit","ms","Moz","O"];Object.keys(_a).forEach(function(t){zy.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),_a[e]=_a[t]})});function Tv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||_a.hasOwnProperty(t)&&_a[t]?(""+e).trim():e+"px"}function Av(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Tv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var ky=zt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function md(t,e){if(e){if(ky[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ye(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ye(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ye(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ye(62))}}function gd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var vd=null;function np(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var _d=null,fo=null,ho=null;function Im(t){if(t=il(t)){if(typeof _d!="function")throw Error(ye(280));var e=t.stateNode;e&&(e=Tu(e),_d(t.stateNode,t.type,e))}}function bv(t){fo?ho?ho.push(t):ho=[t]:fo=t}function Rv(){if(fo){var t=fo,e=ho;if(ho=fo=null,Im(t),e)for(t=0;t<e.length;t++)Im(e[t])}}function Cv(t,e){return t(e)}function Pv(){}var Yu=!1;function Lv(t,e,n){if(Yu)return t(e,n);Yu=!0;try{return Cv(t,e,n)}finally{Yu=!1,(fo!==null||ho!==null)&&(Pv(),Rv())}}function La(t,e){var n=t.stateNode;if(n===null)return null;var i=Tu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ye(231,e,typeof n));return n}var xd=!1;if(or)try{var ko={};Object.defineProperty(ko,"passive",{get:function(){xd=!0}}),window.addEventListener("test",ko,ko),window.removeEventListener("test",ko,ko)}catch{xd=!1}function By(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(f){this.onError(f)}}var xa=!1,Fc=null,Oc=!1,yd=null,Hy={onError:function(t){xa=!0,Fc=t}};function Gy(t,e,n,i,r,s,o,a,l){xa=!1,Fc=null,By.apply(Hy,arguments)}function Vy(t,e,n,i,r,s,o,a,l){if(Gy.apply(this,arguments),xa){if(xa){var c=Fc;xa=!1,Fc=null}else throw Error(ye(198));Oc||(Oc=!0,yd=c)}}function ws(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Dv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Nm(t){if(ws(t)!==t)throw Error(ye(188))}function Wy(t){var e=t.alternate;if(!e){if(e=ws(t),e===null)throw Error(ye(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Nm(r),t;if(s===i)return Nm(r),e;s=s.sibling}throw Error(ye(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(ye(189))}}if(n.alternate!==i)throw Error(ye(190))}if(n.tag!==3)throw Error(ye(188));return n.stateNode.current===n?t:e}function Iv(t){return t=Wy(t),t!==null?Nv(t):null}function Nv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Nv(t);if(e!==null)return e;t=t.sibling}return null}var Uv=oi.unstable_scheduleCallback,Um=oi.unstable_cancelCallback,Xy=oi.unstable_shouldYield,Yy=oi.unstable_requestPaint,qt=oi.unstable_now,qy=oi.unstable_getCurrentPriorityLevel,ip=oi.unstable_ImmediatePriority,Fv=oi.unstable_UserBlockingPriority,zc=oi.unstable_NormalPriority,$y=oi.unstable_LowPriority,Ov=oi.unstable_IdlePriority,Mu=null,Vi=null;function Ky(t){if(Vi&&typeof Vi.onCommitFiberRoot=="function")try{Vi.onCommitFiberRoot(Mu,t,void 0,(t.current.flags&128)===128)}catch{}}var Ni=Math.clz32?Math.clz32:Jy,Zy=Math.log,Qy=Math.LN2;function Jy(t){return t>>>=0,t===0?32:31-(Zy(t)/Qy|0)|0}var ml=64,gl=4194304;function fa(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function kc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=fa(a):(s&=o,s!==0&&(i=fa(s)))}else o=n&~r,o!==0?i=fa(o):s!==0&&(i=fa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ni(e),r=1<<n,i|=t[n],e&=~r;return i}function jy(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function eM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Ni(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=jy(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Md(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function zv(){var t=ml;return ml<<=1,!(ml&4194240)&&(ml=64),t}function qu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function tl(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ni(e),t[e]=n}function tM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ni(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function rp(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ni(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var At=0;function kv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Bv,sp,Hv,Gv,Vv,Sd=!1,vl=[],Lr=null,Dr=null,Ir=null,Da=new Map,Ia=new Map,wr=[],nM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Fm(t,e){switch(t){case"focusin":case"focusout":Lr=null;break;case"dragenter":case"dragleave":Dr=null;break;case"mouseover":case"mouseout":Ir=null;break;case"pointerover":case"pointerout":Da.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ia.delete(e.pointerId)}}function Bo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=il(e),e!==null&&sp(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function iM(t,e,n,i,r){switch(e){case"focusin":return Lr=Bo(Lr,t,e,n,i,r),!0;case"dragenter":return Dr=Bo(Dr,t,e,n,i,r),!0;case"mouseover":return Ir=Bo(Ir,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Da.set(s,Bo(Da.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ia.set(s,Bo(Ia.get(s)||null,t,e,n,i,r)),!0}return!1}function Wv(t){var e=as(t.target);if(e!==null){var n=ws(e);if(n!==null){if(e=n.tag,e===13){if(e=Dv(n),e!==null){t.blockedOn=e,Vv(t.priority,function(){Hv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function mc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=wd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);vd=i,n.target.dispatchEvent(i),vd=null}else return e=il(n),e!==null&&sp(e),t.blockedOn=n,!1;e.shift()}return!0}function Om(t,e,n){mc(t)&&n.delete(e)}function rM(){Sd=!1,Lr!==null&&mc(Lr)&&(Lr=null),Dr!==null&&mc(Dr)&&(Dr=null),Ir!==null&&mc(Ir)&&(Ir=null),Da.forEach(Om),Ia.forEach(Om)}function Ho(t,e){t.blockedOn===e&&(t.blockedOn=null,Sd||(Sd=!0,oi.unstable_scheduleCallback(oi.unstable_NormalPriority,rM)))}function Na(t){function e(r){return Ho(r,t)}if(0<vl.length){Ho(vl[0],t);for(var n=1;n<vl.length;n++){var i=vl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Lr!==null&&Ho(Lr,t),Dr!==null&&Ho(Dr,t),Ir!==null&&Ho(Ir,t),Da.forEach(e),Ia.forEach(e),n=0;n<wr.length;n++)i=wr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<wr.length&&(n=wr[0],n.blockedOn===null);)Wv(n),n.blockedOn===null&&wr.shift()}var po=ur.ReactCurrentBatchConfig,Bc=!0;function sM(t,e,n,i){var r=At,s=po.transition;po.transition=null;try{At=1,op(t,e,n,i)}finally{At=r,po.transition=s}}function oM(t,e,n,i){var r=At,s=po.transition;po.transition=null;try{At=4,op(t,e,n,i)}finally{At=r,po.transition=s}}function op(t,e,n,i){if(Bc){var r=wd(t,e,n,i);if(r===null)rf(t,e,i,Hc,n),Fm(t,i);else if(iM(r,t,e,n,i))i.stopPropagation();else if(Fm(t,i),e&4&&-1<nM.indexOf(t)){for(;r!==null;){var s=il(r);if(s!==null&&Bv(s),s=wd(t,e,n,i),s===null&&rf(t,e,i,Hc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else rf(t,e,i,null,n)}}var Hc=null;function wd(t,e,n,i){if(Hc=null,t=np(i),t=as(t),t!==null)if(e=ws(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Dv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Hc=t,null}function Xv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(qy()){case ip:return 1;case Fv:return 4;case zc:case $y:return 16;case Ov:return 536870912;default:return 16}default:return 16}}var Ar=null,ap=null,gc=null;function Yv(){if(gc)return gc;var t,e=ap,n=e.length,i,r="value"in Ar?Ar.value:Ar.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return gc=r.slice(t,1<i?1-i:void 0)}function vc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function _l(){return!0}function zm(){return!1}function li(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?_l:zm,this.isPropagationStopped=zm,this}return zt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=_l)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=_l)},persist:function(){},isPersistent:_l}),e}var Lo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},lp=li(Lo),nl=zt({},Lo,{view:0,detail:0}),aM=li(nl),$u,Ku,Go,Su=zt({},nl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Go&&(Go&&t.type==="mousemove"?($u=t.screenX-Go.screenX,Ku=t.screenY-Go.screenY):Ku=$u=0,Go=t),$u)},movementY:function(t){return"movementY"in t?t.movementY:Ku}}),km=li(Su),lM=zt({},Su,{dataTransfer:0}),cM=li(lM),uM=zt({},nl,{relatedTarget:0}),Zu=li(uM),fM=zt({},Lo,{animationName:0,elapsedTime:0,pseudoElement:0}),dM=li(fM),hM=zt({},Lo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),pM=li(hM),mM=zt({},Lo,{data:0}),Bm=li(mM),gM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_M={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function xM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=_M[t])?!!e[t]:!1}function cp(){return xM}var yM=zt({},nl,{key:function(t){if(t.key){var e=gM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=vc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?vM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cp,charCode:function(t){return t.type==="keypress"?vc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?vc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),MM=li(yM),SM=zt({},Su,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hm=li(SM),wM=zt({},nl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cp}),EM=li(wM),TM=zt({},Lo,{propertyName:0,elapsedTime:0,pseudoElement:0}),AM=li(TM),bM=zt({},Su,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),RM=li(bM),CM=[9,13,27,32],up=or&&"CompositionEvent"in window,ya=null;or&&"documentMode"in document&&(ya=document.documentMode);var PM=or&&"TextEvent"in window&&!ya,qv=or&&(!up||ya&&8<ya&&11>=ya),Gm=" ",Vm=!1;function $v(t,e){switch(t){case"keyup":return CM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Kv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var js=!1;function LM(t,e){switch(t){case"compositionend":return Kv(e);case"keypress":return e.which!==32?null:(Vm=!0,Gm);case"textInput":return t=e.data,t===Gm&&Vm?null:t;default:return null}}function DM(t,e){if(js)return t==="compositionend"||!up&&$v(t,e)?(t=Yv(),gc=ap=Ar=null,js=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return qv&&e.locale!=="ko"?null:e.data;default:return null}}var IM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Wm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!IM[t.type]:e==="textarea"}function Zv(t,e,n,i){bv(i),e=Gc(e,"onChange"),0<e.length&&(n=new lp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Ma=null,Ua=null;function NM(t){a_(t,0)}function wu(t){var e=no(t);if(yv(e))return t}function UM(t,e){if(t==="change")return e}var Qv=!1;if(or){var Qu;if(or){var Ju="oninput"in document;if(!Ju){var Xm=document.createElement("div");Xm.setAttribute("oninput","return;"),Ju=typeof Xm.oninput=="function"}Qu=Ju}else Qu=!1;Qv=Qu&&(!document.documentMode||9<document.documentMode)}function Ym(){Ma&&(Ma.detachEvent("onpropertychange",Jv),Ua=Ma=null)}function Jv(t){if(t.propertyName==="value"&&wu(Ua)){var e=[];Zv(e,Ua,t,np(t)),Lv(NM,e)}}function FM(t,e,n){t==="focusin"?(Ym(),Ma=e,Ua=n,Ma.attachEvent("onpropertychange",Jv)):t==="focusout"&&Ym()}function OM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return wu(Ua)}function zM(t,e){if(t==="click")return wu(e)}function kM(t,e){if(t==="input"||t==="change")return wu(e)}function BM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Fi=typeof Object.is=="function"?Object.is:BM;function Fa(t,e){if(Fi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!sd.call(e,r)||!Fi(t[r],e[r]))return!1}return!0}function qm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function $m(t,e){var n=qm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=qm(n)}}function jv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?jv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function e_(){for(var t=window,e=Uc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Uc(t.document)}return e}function fp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function HM(t){var e=e_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&jv(n.ownerDocument.documentElement,n)){if(i!==null&&fp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=$m(n,s);var o=$m(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var GM=or&&"documentMode"in document&&11>=document.documentMode,eo=null,Ed=null,Sa=null,Td=!1;function Km(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Td||eo==null||eo!==Uc(i)||(i=eo,"selectionStart"in i&&fp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Sa&&Fa(Sa,i)||(Sa=i,i=Gc(Ed,"onSelect"),0<i.length&&(e=new lp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=eo)))}function xl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var to={animationend:xl("Animation","AnimationEnd"),animationiteration:xl("Animation","AnimationIteration"),animationstart:xl("Animation","AnimationStart"),transitionend:xl("Transition","TransitionEnd")},ju={},t_={};or&&(t_=document.createElement("div").style,"AnimationEvent"in window||(delete to.animationend.animation,delete to.animationiteration.animation,delete to.animationstart.animation),"TransitionEvent"in window||delete to.transitionend.transition);function Eu(t){if(ju[t])return ju[t];if(!to[t])return t;var e=to[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in t_)return ju[t]=e[n];return t}var n_=Eu("animationend"),i_=Eu("animationiteration"),r_=Eu("animationstart"),s_=Eu("transitionend"),o_=new Map,Zm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function qr(t,e){o_.set(t,e),Ss(e,[t])}for(var ef=0;ef<Zm.length;ef++){var tf=Zm[ef],VM=tf.toLowerCase(),WM=tf[0].toUpperCase()+tf.slice(1);qr(VM,"on"+WM)}qr(n_,"onAnimationEnd");qr(i_,"onAnimationIteration");qr(r_,"onAnimationStart");qr("dblclick","onDoubleClick");qr("focusin","onFocus");qr("focusout","onBlur");qr(s_,"onTransitionEnd");_o("onMouseEnter",["mouseout","mouseover"]);_o("onMouseLeave",["mouseout","mouseover"]);_o("onPointerEnter",["pointerout","pointerover"]);_o("onPointerLeave",["pointerout","pointerover"]);Ss("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ss("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ss("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ss("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ss("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ss("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var da="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),XM=new Set("cancel close invalid load scroll toggle".split(" ").concat(da));function Qm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Vy(i,e,void 0,t),t.currentTarget=null}function a_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Qm(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Qm(r,a,c),s=l}}}if(Oc)throw t=yd,Oc=!1,yd=null,t}function Pt(t,e){var n=e[Pd];n===void 0&&(n=e[Pd]=new Set);var i=t+"__bubble";n.has(i)||(l_(e,t,2,!1),n.add(i))}function nf(t,e,n){var i=0;e&&(i|=4),l_(n,t,i,e)}var yl="_reactListening"+Math.random().toString(36).slice(2);function Oa(t){if(!t[yl]){t[yl]=!0,mv.forEach(function(n){n!=="selectionchange"&&(XM.has(n)||nf(n,!1,t),nf(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[yl]||(e[yl]=!0,nf("selectionchange",!1,e))}}function l_(t,e,n,i){switch(Xv(e)){case 1:var r=sM;break;case 4:r=oM;break;default:r=op}n=r.bind(null,e,n,t),r=void 0,!xd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function rf(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=as(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Lv(function(){var c=s,f=np(n),h=[];e:{var u=o_.get(t);if(u!==void 0){var p=lp,_=t;switch(t){case"keypress":if(vc(n)===0)break e;case"keydown":case"keyup":p=MM;break;case"focusin":_="focus",p=Zu;break;case"focusout":_="blur",p=Zu;break;case"beforeblur":case"afterblur":p=Zu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=km;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=cM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=EM;break;case n_:case i_:case r_:p=dM;break;case s_:p=AM;break;case"scroll":p=aM;break;case"wheel":p=RM;break;case"copy":case"cut":case"paste":p=pM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Hm}var y=(e&4)!==0,v=!y&&t==="scroll",d=y?u!==null?u+"Capture":null:u;y=[];for(var m=c,x;m!==null;){x=m;var M=x.stateNode;if(x.tag===5&&M!==null&&(x=M,d!==null&&(M=La(m,d),M!=null&&y.push(za(m,M,x)))),v)break;m=m.return}0<y.length&&(u=new p(u,_,null,n,f),h.push({event:u,listeners:y}))}}if(!(e&7)){e:{if(u=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",u&&n!==vd&&(_=n.relatedTarget||n.fromElement)&&(as(_)||_[ar]))break e;if((p||u)&&(u=f.window===f?f:(u=f.ownerDocument)?u.defaultView||u.parentWindow:window,p?(_=n.relatedTarget||n.toElement,p=c,_=_?as(_):null,_!==null&&(v=ws(_),_!==v||_.tag!==5&&_.tag!==6)&&(_=null)):(p=null,_=c),p!==_)){if(y=km,M="onMouseLeave",d="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(y=Hm,M="onPointerLeave",d="onPointerEnter",m="pointer"),v=p==null?u:no(p),x=_==null?u:no(_),u=new y(M,m+"leave",p,n,f),u.target=v,u.relatedTarget=x,M=null,as(f)===c&&(y=new y(d,m+"enter",_,n,f),y.target=x,y.relatedTarget=v,M=y),v=M,p&&_)t:{for(y=p,d=_,m=0,x=y;x;x=Ps(x))m++;for(x=0,M=d;M;M=Ps(M))x++;for(;0<m-x;)y=Ps(y),m--;for(;0<x-m;)d=Ps(d),x--;for(;m--;){if(y===d||d!==null&&y===d.alternate)break t;y=Ps(y),d=Ps(d)}y=null}else y=null;p!==null&&Jm(h,u,p,y,!1),_!==null&&v!==null&&Jm(h,v,_,y,!0)}}e:{if(u=c?no(c):window,p=u.nodeName&&u.nodeName.toLowerCase(),p==="select"||p==="input"&&u.type==="file")var w=UM;else if(Wm(u))if(Qv)w=kM;else{w=OM;var E=FM}else(p=u.nodeName)&&p.toLowerCase()==="input"&&(u.type==="checkbox"||u.type==="radio")&&(w=zM);if(w&&(w=w(t,c))){Zv(h,w,n,f);break e}E&&E(t,u,c),t==="focusout"&&(E=u._wrapperState)&&E.controlled&&u.type==="number"&&dd(u,"number",u.value)}switch(E=c?no(c):window,t){case"focusin":(Wm(E)||E.contentEditable==="true")&&(eo=E,Ed=c,Sa=null);break;case"focusout":Sa=Ed=eo=null;break;case"mousedown":Td=!0;break;case"contextmenu":case"mouseup":case"dragend":Td=!1,Km(h,n,f);break;case"selectionchange":if(GM)break;case"keydown":case"keyup":Km(h,n,f)}var g;if(up)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else js?$v(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(qv&&n.locale!=="ko"&&(js||S!=="onCompositionStart"?S==="onCompositionEnd"&&js&&(g=Yv()):(Ar=f,ap="value"in Ar?Ar.value:Ar.textContent,js=!0)),E=Gc(c,S),0<E.length&&(S=new Bm(S,t,null,n,f),h.push({event:S,listeners:E}),g?S.data=g:(g=Kv(n),g!==null&&(S.data=g)))),(g=PM?LM(t,n):DM(t,n))&&(c=Gc(c,"onBeforeInput"),0<c.length&&(f=new Bm("onBeforeInput","beforeinput",null,n,f),h.push({event:f,listeners:c}),f.data=g))}a_(h,e)})}function za(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Gc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=La(t,n),s!=null&&i.unshift(za(t,s,r)),s=La(t,e),s!=null&&i.push(za(t,s,r))),t=t.return}return i}function Ps(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Jm(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=La(n,s),l!=null&&o.unshift(za(n,l,a))):r||(l=La(n,s),l!=null&&o.push(za(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var YM=/\r\n?/g,qM=/\u0000|\uFFFD/g;function jm(t){return(typeof t=="string"?t:""+t).replace(YM,`
`).replace(qM,"")}function Ml(t,e,n){if(e=jm(e),jm(t)!==e&&n)throw Error(ye(425))}function Vc(){}var Ad=null,bd=null;function Rd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Cd=typeof setTimeout=="function"?setTimeout:void 0,$M=typeof clearTimeout=="function"?clearTimeout:void 0,e0=typeof Promise=="function"?Promise:void 0,KM=typeof queueMicrotask=="function"?queueMicrotask:typeof e0<"u"?function(t){return e0.resolve(null).then(t).catch(ZM)}:Cd;function ZM(t){setTimeout(function(){throw t})}function sf(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Na(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Na(e)}function Nr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function t0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Do=Math.random().toString(36).slice(2),Gi="__reactFiber$"+Do,ka="__reactProps$"+Do,ar="__reactContainer$"+Do,Pd="__reactEvents$"+Do,QM="__reactListeners$"+Do,JM="__reactHandles$"+Do;function as(t){var e=t[Gi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[ar]||n[Gi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=t0(t);t!==null;){if(n=t[Gi])return n;t=t0(t)}return e}t=n,n=t.parentNode}return null}function il(t){return t=t[Gi]||t[ar],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function no(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ye(33))}function Tu(t){return t[ka]||null}var Ld=[],io=-1;function $r(t){return{current:t}}function Dt(t){0>io||(t.current=Ld[io],Ld[io]=null,io--)}function Rt(t,e){io++,Ld[io]=t.current,t.current=e}var Hr={},Cn=$r(Hr),$n=$r(!1),ps=Hr;function xo(t,e){var n=t.type.contextTypes;if(!n)return Hr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Kn(t){return t=t.childContextTypes,t!=null}function Wc(){Dt($n),Dt(Cn)}function n0(t,e,n){if(Cn.current!==Hr)throw Error(ye(168));Rt(Cn,e),Rt($n,n)}function c_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ye(108,Fy(t)||"Unknown",r));return zt({},n,i)}function Xc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Hr,ps=Cn.current,Rt(Cn,t),Rt($n,$n.current),!0}function i0(t,e,n){var i=t.stateNode;if(!i)throw Error(ye(169));n?(t=c_(t,e,ps),i.__reactInternalMemoizedMergedChildContext=t,Dt($n),Dt(Cn),Rt(Cn,t)):Dt($n),Rt($n,n)}var ji=null,Au=!1,of=!1;function u_(t){ji===null?ji=[t]:ji.push(t)}function jM(t){Au=!0,u_(t)}function Kr(){if(!of&&ji!==null){of=!0;var t=0,e=At;try{var n=ji;for(At=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}ji=null,Au=!1}catch(r){throw ji!==null&&(ji=ji.slice(t+1)),Uv(ip,Kr),r}finally{At=e,of=!1}}return null}var ro=[],so=0,Yc=null,qc=0,fi=[],di=0,ms=null,er=1,tr="";function ss(t,e){ro[so++]=qc,ro[so++]=Yc,Yc=t,qc=e}function f_(t,e,n){fi[di++]=er,fi[di++]=tr,fi[di++]=ms,ms=t;var i=er;t=tr;var r=32-Ni(i)-1;i&=~(1<<r),n+=1;var s=32-Ni(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,er=1<<32-Ni(e)+r|n<<r|i,tr=s+t}else er=1<<s|n<<r|i,tr=t}function dp(t){t.return!==null&&(ss(t,1),f_(t,1,0))}function hp(t){for(;t===Yc;)Yc=ro[--so],ro[so]=null,qc=ro[--so],ro[so]=null;for(;t===ms;)ms=fi[--di],fi[di]=null,tr=fi[--di],fi[di]=null,er=fi[--di],fi[di]=null}var si=null,ri=null,Nt=!1,Pi=null;function d_(t,e){var n=mi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function r0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,si=t,ri=Nr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,si=t,ri=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ms!==null?{id:er,overflow:tr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=mi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,si=t,ri=null,!0):!1;default:return!1}}function Dd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Id(t){if(Nt){var e=ri;if(e){var n=e;if(!r0(t,e)){if(Dd(t))throw Error(ye(418));e=Nr(n.nextSibling);var i=si;e&&r0(t,e)?d_(i,n):(t.flags=t.flags&-4097|2,Nt=!1,si=t)}}else{if(Dd(t))throw Error(ye(418));t.flags=t.flags&-4097|2,Nt=!1,si=t}}}function s0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;si=t}function Sl(t){if(t!==si)return!1;if(!Nt)return s0(t),Nt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Rd(t.type,t.memoizedProps)),e&&(e=ri)){if(Dd(t))throw h_(),Error(ye(418));for(;e;)d_(t,e),e=Nr(e.nextSibling)}if(s0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ye(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ri=Nr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ri=null}}else ri=si?Nr(t.stateNode.nextSibling):null;return!0}function h_(){for(var t=ri;t;)t=Nr(t.nextSibling)}function yo(){ri=si=null,Nt=!1}function pp(t){Pi===null?Pi=[t]:Pi.push(t)}var eS=ur.ReactCurrentBatchConfig;function Vo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ye(309));var i=n.stateNode}if(!i)throw Error(ye(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(ye(284));if(!n._owner)throw Error(ye(290,t))}return t}function wl(t,e){throw t=Object.prototype.toString.call(e),Error(ye(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function o0(t){var e=t._init;return e(t._payload)}function p_(t){function e(d,m){if(t){var x=d.deletions;x===null?(d.deletions=[m],d.flags|=16):x.push(m)}}function n(d,m){if(!t)return null;for(;m!==null;)e(d,m),m=m.sibling;return null}function i(d,m){for(d=new Map;m!==null;)m.key!==null?d.set(m.key,m):d.set(m.index,m),m=m.sibling;return d}function r(d,m){return d=zr(d,m),d.index=0,d.sibling=null,d}function s(d,m,x){return d.index=x,t?(x=d.alternate,x!==null?(x=x.index,x<m?(d.flags|=2,m):x):(d.flags|=2,m)):(d.flags|=1048576,m)}function o(d){return t&&d.alternate===null&&(d.flags|=2),d}function a(d,m,x,M){return m===null||m.tag!==6?(m=hf(x,d.mode,M),m.return=d,m):(m=r(m,x),m.return=d,m)}function l(d,m,x,M){var w=x.type;return w===Js?f(d,m,x.props.children,M,x.key):m!==null&&(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===xr&&o0(w)===m.type)?(M=r(m,x.props),M.ref=Vo(d,m,x),M.return=d,M):(M=Ec(x.type,x.key,x.props,null,d.mode,M),M.ref=Vo(d,m,x),M.return=d,M)}function c(d,m,x,M){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=pf(x,d.mode,M),m.return=d,m):(m=r(m,x.children||[]),m.return=d,m)}function f(d,m,x,M,w){return m===null||m.tag!==7?(m=fs(x,d.mode,M,w),m.return=d,m):(m=r(m,x),m.return=d,m)}function h(d,m,x){if(typeof m=="string"&&m!==""||typeof m=="number")return m=hf(""+m,d.mode,x),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case dl:return x=Ec(m.type,m.key,m.props,null,d.mode,x),x.ref=Vo(d,null,m),x.return=d,x;case Qs:return m=pf(m,d.mode,x),m.return=d,m;case xr:var M=m._init;return h(d,M(m._payload),x)}if(ua(m)||zo(m))return m=fs(m,d.mode,x,null),m.return=d,m;wl(d,m)}return null}function u(d,m,x,M){var w=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return w!==null?null:a(d,m,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case dl:return x.key===w?l(d,m,x,M):null;case Qs:return x.key===w?c(d,m,x,M):null;case xr:return w=x._init,u(d,m,w(x._payload),M)}if(ua(x)||zo(x))return w!==null?null:f(d,m,x,M,null);wl(d,x)}return null}function p(d,m,x,M,w){if(typeof M=="string"&&M!==""||typeof M=="number")return d=d.get(x)||null,a(m,d,""+M,w);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case dl:return d=d.get(M.key===null?x:M.key)||null,l(m,d,M,w);case Qs:return d=d.get(M.key===null?x:M.key)||null,c(m,d,M,w);case xr:var E=M._init;return p(d,m,x,E(M._payload),w)}if(ua(M)||zo(M))return d=d.get(x)||null,f(m,d,M,w,null);wl(m,M)}return null}function _(d,m,x,M){for(var w=null,E=null,g=m,S=m=0,L=null;g!==null&&S<x.length;S++){g.index>S?(L=g,g=null):L=g.sibling;var A=u(d,g,x[S],M);if(A===null){g===null&&(g=L);break}t&&g&&A.alternate===null&&e(d,g),m=s(A,m,S),E===null?w=A:E.sibling=A,E=A,g=L}if(S===x.length)return n(d,g),Nt&&ss(d,S),w;if(g===null){for(;S<x.length;S++)g=h(d,x[S],M),g!==null&&(m=s(g,m,S),E===null?w=g:E.sibling=g,E=g);return Nt&&ss(d,S),w}for(g=i(d,g);S<x.length;S++)L=p(g,d,S,x[S],M),L!==null&&(t&&L.alternate!==null&&g.delete(L.key===null?S:L.key),m=s(L,m,S),E===null?w=L:E.sibling=L,E=L);return t&&g.forEach(function(F){return e(d,F)}),Nt&&ss(d,S),w}function y(d,m,x,M){var w=zo(x);if(typeof w!="function")throw Error(ye(150));if(x=w.call(x),x==null)throw Error(ye(151));for(var E=w=null,g=m,S=m=0,L=null,A=x.next();g!==null&&!A.done;S++,A=x.next()){g.index>S?(L=g,g=null):L=g.sibling;var F=u(d,g,A.value,M);if(F===null){g===null&&(g=L);break}t&&g&&F.alternate===null&&e(d,g),m=s(F,m,S),E===null?w=F:E.sibling=F,E=F,g=L}if(A.done)return n(d,g),Nt&&ss(d,S),w;if(g===null){for(;!A.done;S++,A=x.next())A=h(d,A.value,M),A!==null&&(m=s(A,m,S),E===null?w=A:E.sibling=A,E=A);return Nt&&ss(d,S),w}for(g=i(d,g);!A.done;S++,A=x.next())A=p(g,d,S,A.value,M),A!==null&&(t&&A.alternate!==null&&g.delete(A.key===null?S:A.key),m=s(A,m,S),E===null?w=A:E.sibling=A,E=A);return t&&g.forEach(function(z){return e(d,z)}),Nt&&ss(d,S),w}function v(d,m,x,M){if(typeof x=="object"&&x!==null&&x.type===Js&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case dl:e:{for(var w=x.key,E=m;E!==null;){if(E.key===w){if(w=x.type,w===Js){if(E.tag===7){n(d,E.sibling),m=r(E,x.props.children),m.return=d,d=m;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===xr&&o0(w)===E.type){n(d,E.sibling),m=r(E,x.props),m.ref=Vo(d,E,x),m.return=d,d=m;break e}n(d,E);break}else e(d,E);E=E.sibling}x.type===Js?(m=fs(x.props.children,d.mode,M,x.key),m.return=d,d=m):(M=Ec(x.type,x.key,x.props,null,d.mode,M),M.ref=Vo(d,m,x),M.return=d,d=M)}return o(d);case Qs:e:{for(E=x.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){n(d,m.sibling),m=r(m,x.children||[]),m.return=d,d=m;break e}else{n(d,m);break}else e(d,m);m=m.sibling}m=pf(x,d.mode,M),m.return=d,d=m}return o(d);case xr:return E=x._init,v(d,m,E(x._payload),M)}if(ua(x))return _(d,m,x,M);if(zo(x))return y(d,m,x,M);wl(d,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,m!==null&&m.tag===6?(n(d,m.sibling),m=r(m,x),m.return=d,d=m):(n(d,m),m=hf(x,d.mode,M),m.return=d,d=m),o(d)):n(d,m)}return v}var Mo=p_(!0),m_=p_(!1),$c=$r(null),Kc=null,oo=null,mp=null;function gp(){mp=oo=Kc=null}function vp(t){var e=$c.current;Dt($c),t._currentValue=e}function Nd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function mo(t,e){Kc=t,mp=oo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Yn=!0),t.firstContext=null)}function _i(t){var e=t._currentValue;if(mp!==t)if(t={context:t,memoizedValue:e,next:null},oo===null){if(Kc===null)throw Error(ye(308));oo=t,Kc.dependencies={lanes:0,firstContext:t}}else oo=oo.next=t;return e}var ls=null;function _p(t){ls===null?ls=[t]:ls.push(t)}function g_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,_p(e)):(n.next=r.next,r.next=n),e.interleaved=n,lr(t,i)}function lr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var yr=!1;function xp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function v_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ir(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Ur(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,yt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,lr(t,n)}return r=i.interleaved,r===null?(e.next=e,_p(i)):(e.next=r.next,r.next=e),i.interleaved=e,lr(t,n)}function _c(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,rp(t,n)}}function a0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Zc(t,e,n,i){var r=t.updateQueue;yr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var f=t.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==o&&(a===null?f.firstBaseUpdate=c:a.next=c,f.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,f=c=l=null,a=s;do{var u=a.lane,p=a.eventTime;if((i&u)===u){f!==null&&(f=f.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=t,y=a;switch(u=e,p=n,y.tag){case 1:if(_=y.payload,typeof _=="function"){h=_.call(p,h,u);break e}h=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=y.payload,u=typeof _=="function"?_.call(p,h,u):_,u==null)break e;h=zt({},h,u);break e;case 2:yr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,u=r.effects,u===null?r.effects=[a]:u.push(a))}else p={eventTime:p,lane:u,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(c=f=p,l=h):f=f.next=p,o|=u;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;u=a,a=u.next,u.next=null,r.lastBaseUpdate=u,r.shared.pending=null}}while(!0);if(f===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);vs|=o,t.lanes=o,t.memoizedState=h}}function l0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ye(191,r));r.call(i)}}}var rl={},Wi=$r(rl),Ba=$r(rl),Ha=$r(rl);function cs(t){if(t===rl)throw Error(ye(174));return t}function yp(t,e){switch(Rt(Ha,e),Rt(Ba,t),Rt(Wi,rl),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:pd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=pd(e,t)}Dt(Wi),Rt(Wi,e)}function So(){Dt(Wi),Dt(Ba),Dt(Ha)}function __(t){cs(Ha.current);var e=cs(Wi.current),n=pd(e,t.type);e!==n&&(Rt(Ba,t),Rt(Wi,n))}function Mp(t){Ba.current===t&&(Dt(Wi),Dt(Ba))}var Ut=$r(0);function Qc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var af=[];function Sp(){for(var t=0;t<af.length;t++)af[t]._workInProgressVersionPrimary=null;af.length=0}var xc=ur.ReactCurrentDispatcher,lf=ur.ReactCurrentBatchConfig,gs=0,Ot=null,nn=null,fn=null,Jc=!1,wa=!1,Ga=0,tS=0;function Mn(){throw Error(ye(321))}function wp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Fi(t[n],e[n]))return!1;return!0}function Ep(t,e,n,i,r,s){if(gs=s,Ot=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,xc.current=t===null||t.memoizedState===null?sS:oS,t=n(i,r),wa){s=0;do{if(wa=!1,Ga=0,25<=s)throw Error(ye(301));s+=1,fn=nn=null,e.updateQueue=null,xc.current=aS,t=n(i,r)}while(wa)}if(xc.current=jc,e=nn!==null&&nn.next!==null,gs=0,fn=nn=Ot=null,Jc=!1,e)throw Error(ye(300));return t}function Tp(){var t=Ga!==0;return Ga=0,t}function Bi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?Ot.memoizedState=fn=t:fn=fn.next=t,fn}function xi(){if(nn===null){var t=Ot.alternate;t=t!==null?t.memoizedState:null}else t=nn.next;var e=fn===null?Ot.memoizedState:fn.next;if(e!==null)fn=e,nn=t;else{if(t===null)throw Error(ye(310));nn=t,t={memoizedState:nn.memoizedState,baseState:nn.baseState,baseQueue:nn.baseQueue,queue:nn.queue,next:null},fn===null?Ot.memoizedState=fn=t:fn=fn.next=t}return fn}function Va(t,e){return typeof e=="function"?e(t):e}function cf(t){var e=xi(),n=e.queue;if(n===null)throw Error(ye(311));n.lastRenderedReducer=t;var i=nn,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var f=c.lane;if((gs&f)===f)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var h={lane:f,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Ot.lanes|=f,vs|=f}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Fi(i,e.memoizedState)||(Yn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Ot.lanes|=s,vs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function uf(t){var e=xi(),n=e.queue;if(n===null)throw Error(ye(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Fi(s,e.memoizedState)||(Yn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function x_(){}function y_(t,e){var n=Ot,i=xi(),r=e(),s=!Fi(i.memoizedState,r);if(s&&(i.memoizedState=r,Yn=!0),i=i.queue,Ap(w_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||fn!==null&&fn.memoizedState.tag&1){if(n.flags|=2048,Wa(9,S_.bind(null,n,i,r,e),void 0,null),hn===null)throw Error(ye(349));gs&30||M_(n,e,r)}return r}function M_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function S_(t,e,n,i){e.value=n,e.getSnapshot=i,E_(e)&&T_(t)}function w_(t,e,n){return n(function(){E_(e)&&T_(t)})}function E_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Fi(t,n)}catch{return!0}}function T_(t){var e=lr(t,1);e!==null&&Ui(e,t,1,-1)}function c0(t){var e=Bi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Va,lastRenderedState:t},e.queue=t,t=t.dispatch=rS.bind(null,Ot,t),[e.memoizedState,t]}function Wa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function A_(){return xi().memoizedState}function yc(t,e,n,i){var r=Bi();Ot.flags|=t,r.memoizedState=Wa(1|e,n,void 0,i===void 0?null:i)}function bu(t,e,n,i){var r=xi();i=i===void 0?null:i;var s=void 0;if(nn!==null){var o=nn.memoizedState;if(s=o.destroy,i!==null&&wp(i,o.deps)){r.memoizedState=Wa(e,n,s,i);return}}Ot.flags|=t,r.memoizedState=Wa(1|e,n,s,i)}function u0(t,e){return yc(8390656,8,t,e)}function Ap(t,e){return bu(2048,8,t,e)}function b_(t,e){return bu(4,2,t,e)}function R_(t,e){return bu(4,4,t,e)}function C_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function P_(t,e,n){return n=n!=null?n.concat([t]):null,bu(4,4,C_.bind(null,e,t),n)}function bp(){}function L_(t,e){var n=xi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&wp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function D_(t,e){var n=xi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&wp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function I_(t,e,n){return gs&21?(Fi(n,e)||(n=zv(),Ot.lanes|=n,vs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Yn=!0),t.memoizedState=n)}function nS(t,e){var n=At;At=n!==0&&4>n?n:4,t(!0);var i=lf.transition;lf.transition={};try{t(!1),e()}finally{At=n,lf.transition=i}}function N_(){return xi().memoizedState}function iS(t,e,n){var i=Or(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},U_(t))F_(e,n);else if(n=g_(t,e,n,i),n!==null){var r=Fn();Ui(n,t,i,r),O_(n,e,i)}}function rS(t,e,n){var i=Or(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(U_(t))F_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Fi(a,o)){var l=e.interleaved;l===null?(r.next=r,_p(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=g_(t,e,r,i),n!==null&&(r=Fn(),Ui(n,t,i,r),O_(n,e,i))}}function U_(t){var e=t.alternate;return t===Ot||e!==null&&e===Ot}function F_(t,e){wa=Jc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function O_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,rp(t,n)}}var jc={readContext:_i,useCallback:Mn,useContext:Mn,useEffect:Mn,useImperativeHandle:Mn,useInsertionEffect:Mn,useLayoutEffect:Mn,useMemo:Mn,useReducer:Mn,useRef:Mn,useState:Mn,useDebugValue:Mn,useDeferredValue:Mn,useTransition:Mn,useMutableSource:Mn,useSyncExternalStore:Mn,useId:Mn,unstable_isNewReconciler:!1},sS={readContext:_i,useCallback:function(t,e){return Bi().memoizedState=[t,e===void 0?null:e],t},useContext:_i,useEffect:u0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,yc(4194308,4,C_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return yc(4194308,4,t,e)},useInsertionEffect:function(t,e){return yc(4,2,t,e)},useMemo:function(t,e){var n=Bi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Bi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=iS.bind(null,Ot,t),[i.memoizedState,t]},useRef:function(t){var e=Bi();return t={current:t},e.memoizedState=t},useState:c0,useDebugValue:bp,useDeferredValue:function(t){return Bi().memoizedState=t},useTransition:function(){var t=c0(!1),e=t[0];return t=nS.bind(null,t[1]),Bi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ot,r=Bi();if(Nt){if(n===void 0)throw Error(ye(407));n=n()}else{if(n=e(),hn===null)throw Error(ye(349));gs&30||M_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,u0(w_.bind(null,i,s,t),[t]),i.flags|=2048,Wa(9,S_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Bi(),e=hn.identifierPrefix;if(Nt){var n=tr,i=er;n=(i&~(1<<32-Ni(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Ga++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=tS++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},oS={readContext:_i,useCallback:L_,useContext:_i,useEffect:Ap,useImperativeHandle:P_,useInsertionEffect:b_,useLayoutEffect:R_,useMemo:D_,useReducer:cf,useRef:A_,useState:function(){return cf(Va)},useDebugValue:bp,useDeferredValue:function(t){var e=xi();return I_(e,nn.memoizedState,t)},useTransition:function(){var t=cf(Va)[0],e=xi().memoizedState;return[t,e]},useMutableSource:x_,useSyncExternalStore:y_,useId:N_,unstable_isNewReconciler:!1},aS={readContext:_i,useCallback:L_,useContext:_i,useEffect:Ap,useImperativeHandle:P_,useInsertionEffect:b_,useLayoutEffect:R_,useMemo:D_,useReducer:uf,useRef:A_,useState:function(){return uf(Va)},useDebugValue:bp,useDeferredValue:function(t){var e=xi();return nn===null?e.memoizedState=t:I_(e,nn.memoizedState,t)},useTransition:function(){var t=uf(Va)[0],e=xi().memoizedState;return[t,e]},useMutableSource:x_,useSyncExternalStore:y_,useId:N_,unstable_isNewReconciler:!1};function bi(t,e){if(t&&t.defaultProps){e=zt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Ud(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:zt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Ru={isMounted:function(t){return(t=t._reactInternals)?ws(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Fn(),r=Or(t),s=ir(i,r);s.payload=e,n!=null&&(s.callback=n),e=Ur(t,s,r),e!==null&&(Ui(e,t,r,i),_c(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Fn(),r=Or(t),s=ir(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Ur(t,s,r),e!==null&&(Ui(e,t,r,i),_c(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Fn(),i=Or(t),r=ir(n,i);r.tag=2,e!=null&&(r.callback=e),e=Ur(t,r,i),e!==null&&(Ui(e,t,i,n),_c(e,t,i))}};function f0(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Fa(n,i)||!Fa(r,s):!0}function z_(t,e,n){var i=!1,r=Hr,s=e.contextType;return typeof s=="object"&&s!==null?s=_i(s):(r=Kn(e)?ps:Cn.current,i=e.contextTypes,s=(i=i!=null)?xo(t,r):Hr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Ru,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function d0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Ru.enqueueReplaceState(e,e.state,null)}function Fd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},xp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=_i(s):(s=Kn(e)?ps:Cn.current,r.context=xo(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Ud(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Ru.enqueueReplaceState(r,r.state,null),Zc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function wo(t,e){try{var n="",i=e;do n+=Uy(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function ff(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Od(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var lS=typeof WeakMap=="function"?WeakMap:Map;function k_(t,e,n){n=ir(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){tu||(tu=!0,qd=i),Od(t,e)},n}function B_(t,e,n){n=ir(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Od(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Od(t,e),typeof i!="function"&&(Fr===null?Fr=new Set([this]):Fr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function h0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new lS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=SS.bind(null,t,e,n),e.then(t,t))}function p0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function m0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ir(-1,1),e.tag=2,Ur(n,e,1))),n.lanes|=1),t)}var cS=ur.ReactCurrentOwner,Yn=!1;function Nn(t,e,n,i){e.child=t===null?m_(e,null,n,i):Mo(e,t.child,n,i)}function g0(t,e,n,i,r){n=n.render;var s=e.ref;return mo(e,r),i=Ep(t,e,n,i,s,r),n=Tp(),t!==null&&!Yn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,cr(t,e,r)):(Nt&&n&&dp(e),e.flags|=1,Nn(t,e,i,r),e.child)}function v0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Up(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,H_(t,e,s,i,r)):(t=Ec(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Fa,n(o,i)&&t.ref===e.ref)return cr(t,e,r)}return e.flags|=1,t=zr(s,i),t.ref=e.ref,t.return=e,e.child=t}function H_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Fa(s,i)&&t.ref===e.ref)if(Yn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Yn=!0);else return e.lanes=t.lanes,cr(t,e,r)}return zd(t,e,n,i,r)}function G_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Rt(lo,ti),ti|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Rt(lo,ti),ti|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Rt(lo,ti),ti|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Rt(lo,ti),ti|=i;return Nn(t,e,r,n),e.child}function V_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function zd(t,e,n,i,r){var s=Kn(n)?ps:Cn.current;return s=xo(e,s),mo(e,r),n=Ep(t,e,n,i,s,r),i=Tp(),t!==null&&!Yn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,cr(t,e,r)):(Nt&&i&&dp(e),e.flags|=1,Nn(t,e,n,r),e.child)}function _0(t,e,n,i,r){if(Kn(n)){var s=!0;Xc(e)}else s=!1;if(mo(e,r),e.stateNode===null)Mc(t,e),z_(e,n,i),Fd(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=_i(c):(c=Kn(n)?ps:Cn.current,c=xo(e,c));var f=n.getDerivedStateFromProps,h=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&d0(e,o,i,c),yr=!1;var u=e.memoizedState;o.state=u,Zc(e,i,o,r),l=e.memoizedState,a!==i||u!==l||$n.current||yr?(typeof f=="function"&&(Ud(e,n,f,i),l=e.memoizedState),(a=yr||f0(e,n,a,i,u,l,c))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,v_(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:bi(e.type,a),o.props=c,h=e.pendingProps,u=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=_i(l):(l=Kn(n)?ps:Cn.current,l=xo(e,l));var p=n.getDerivedStateFromProps;(f=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||u!==l)&&d0(e,o,i,l),yr=!1,u=e.memoizedState,o.state=u,Zc(e,i,o,r);var _=e.memoizedState;a!==h||u!==_||$n.current||yr?(typeof p=="function"&&(Ud(e,n,p,i),_=e.memoizedState),(c=yr||f0(e,n,c,i,u,_,l)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,_,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,_,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),o.props=i,o.state=_,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return kd(t,e,n,i,s,r)}function kd(t,e,n,i,r,s){V_(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&i0(e,n,!1),cr(t,e,s);i=e.stateNode,cS.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=Mo(e,t.child,null,s),e.child=Mo(e,null,a,s)):Nn(t,e,a,s),e.memoizedState=i.state,r&&i0(e,n,!0),e.child}function W_(t){var e=t.stateNode;e.pendingContext?n0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&n0(t,e.context,!1),yp(t,e.containerInfo)}function x0(t,e,n,i,r){return yo(),pp(r),e.flags|=256,Nn(t,e,n,i),e.child}var Bd={dehydrated:null,treeContext:null,retryLane:0};function Hd(t){return{baseLanes:t,cachePool:null,transitions:null}}function X_(t,e,n){var i=e.pendingProps,r=Ut.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Rt(Ut,r&1),t===null)return Id(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Lu(o,i,0,null),t=fs(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Hd(n),e.memoizedState=Bd,t):Rp(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return uS(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=zr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=zr(a,s):(s=fs(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Hd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Bd,i}return s=t.child,t=s.sibling,i=zr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Rp(t,e){return e=Lu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function El(t,e,n,i){return i!==null&&pp(i),Mo(e,t.child,null,n),t=Rp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function uS(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=ff(Error(ye(422))),El(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Lu({mode:"visible",children:i.children},r,0,null),s=fs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Mo(e,t.child,null,o),e.child.memoizedState=Hd(o),e.memoizedState=Bd,s);if(!(e.mode&1))return El(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ye(419)),i=ff(s,i,void 0),El(t,e,o,i)}if(a=(o&t.childLanes)!==0,Yn||a){if(i=hn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,lr(t,r),Ui(i,t,r,-1))}return Np(),i=ff(Error(ye(421))),El(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=wS.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,ri=Nr(r.nextSibling),si=e,Nt=!0,Pi=null,t!==null&&(fi[di++]=er,fi[di++]=tr,fi[di++]=ms,er=t.id,tr=t.overflow,ms=e),e=Rp(e,i.children),e.flags|=4096,e)}function y0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Nd(t.return,e,n)}function df(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Y_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Nn(t,e,i.children,n),i=Ut.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&y0(t,n,e);else if(t.tag===19)y0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Rt(Ut,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Qc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),df(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Qc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}df(e,!0,n,null,s);break;case"together":df(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Mc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function cr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),vs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ye(153));if(e.child!==null){for(t=e.child,n=zr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=zr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function fS(t,e,n){switch(e.tag){case 3:W_(e),yo();break;case 5:__(e);break;case 1:Kn(e.type)&&Xc(e);break;case 4:yp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Rt($c,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Rt(Ut,Ut.current&1),e.flags|=128,null):n&e.child.childLanes?X_(t,e,n):(Rt(Ut,Ut.current&1),t=cr(t,e,n),t!==null?t.sibling:null);Rt(Ut,Ut.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Y_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Rt(Ut,Ut.current),i)break;return null;case 22:case 23:return e.lanes=0,G_(t,e,n)}return cr(t,e,n)}var q_,Gd,$_,K_;q_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Gd=function(){};$_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,cs(Wi.current);var s=null;switch(n){case"input":r=ud(t,r),i=ud(t,i),s=[];break;case"select":r=zt({},r,{value:void 0}),i=zt({},i,{value:void 0}),s=[];break;case"textarea":r=hd(t,r),i=hd(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Vc)}md(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ca.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ca.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Pt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};K_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Wo(t,e){if(!Nt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Sn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function dS(t,e,n){var i=e.pendingProps;switch(hp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Sn(e),null;case 1:return Kn(e.type)&&Wc(),Sn(e),null;case 3:return i=e.stateNode,So(),Dt($n),Dt(Cn),Sp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Sl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Pi!==null&&(Zd(Pi),Pi=null))),Gd(t,e),Sn(e),null;case 5:Mp(e);var r=cs(Ha.current);if(n=e.type,t!==null&&e.stateNode!=null)$_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ye(166));return Sn(e),null}if(t=cs(Wi.current),Sl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Gi]=e,i[ka]=s,t=(e.mode&1)!==0,n){case"dialog":Pt("cancel",i),Pt("close",i);break;case"iframe":case"object":case"embed":Pt("load",i);break;case"video":case"audio":for(r=0;r<da.length;r++)Pt(da[r],i);break;case"source":Pt("error",i);break;case"img":case"image":case"link":Pt("error",i),Pt("load",i);break;case"details":Pt("toggle",i);break;case"input":Cm(i,s),Pt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Pt("invalid",i);break;case"textarea":Lm(i,s),Pt("invalid",i)}md(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Ml(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Ml(i.textContent,a,t),r=["children",""+a]):Ca.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Pt("scroll",i)}switch(n){case"input":hl(i),Pm(i,s,!0);break;case"textarea":hl(i),Dm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Vc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=wv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Gi]=e,t[ka]=i,q_(t,e,!1,!1),e.stateNode=t;e:{switch(o=gd(n,i),n){case"dialog":Pt("cancel",t),Pt("close",t),r=i;break;case"iframe":case"object":case"embed":Pt("load",t),r=i;break;case"video":case"audio":for(r=0;r<da.length;r++)Pt(da[r],t);r=i;break;case"source":Pt("error",t),r=i;break;case"img":case"image":case"link":Pt("error",t),Pt("load",t),r=i;break;case"details":Pt("toggle",t),r=i;break;case"input":Cm(t,i),r=ud(t,i),Pt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=zt({},i,{value:void 0}),Pt("invalid",t);break;case"textarea":Lm(t,i),r=hd(t,i),Pt("invalid",t);break;default:r=i}md(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Av(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Ev(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Pa(t,l):typeof l=="number"&&Pa(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ca.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Pt("scroll",t):l!=null&&Jh(t,s,l,o))}switch(n){case"input":hl(t),Pm(t,i,!1);break;case"textarea":hl(t),Dm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Br(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?uo(t,!!i.multiple,s,!1):i.defaultValue!=null&&uo(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Vc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Sn(e),null;case 6:if(t&&e.stateNode!=null)K_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ye(166));if(n=cs(Ha.current),cs(Wi.current),Sl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Gi]=e,(s=i.nodeValue!==n)&&(t=si,t!==null))switch(t.tag){case 3:Ml(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ml(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Gi]=e,e.stateNode=i}return Sn(e),null;case 13:if(Dt(Ut),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Nt&&ri!==null&&e.mode&1&&!(e.flags&128))h_(),yo(),e.flags|=98560,s=!1;else if(s=Sl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ye(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ye(317));s[Gi]=e}else yo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Sn(e),s=!1}else Pi!==null&&(Zd(Pi),Pi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ut.current&1?rn===0&&(rn=3):Np())),e.updateQueue!==null&&(e.flags|=4),Sn(e),null);case 4:return So(),Gd(t,e),t===null&&Oa(e.stateNode.containerInfo),Sn(e),null;case 10:return vp(e.type._context),Sn(e),null;case 17:return Kn(e.type)&&Wc(),Sn(e),null;case 19:if(Dt(Ut),s=e.memoizedState,s===null)return Sn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Wo(s,!1);else{if(rn!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Qc(t),o!==null){for(e.flags|=128,Wo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Rt(Ut,Ut.current&1|2),e.child}t=t.sibling}s.tail!==null&&qt()>Eo&&(e.flags|=128,i=!0,Wo(s,!1),e.lanes=4194304)}else{if(!i)if(t=Qc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Wo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Nt)return Sn(e),null}else 2*qt()-s.renderingStartTime>Eo&&n!==1073741824&&(e.flags|=128,i=!0,Wo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=qt(),e.sibling=null,n=Ut.current,Rt(Ut,i?n&1|2:n&1),e):(Sn(e),null);case 22:case 23:return Ip(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ti&1073741824&&(Sn(e),e.subtreeFlags&6&&(e.flags|=8192)):Sn(e),null;case 24:return null;case 25:return null}throw Error(ye(156,e.tag))}function hS(t,e){switch(hp(e),e.tag){case 1:return Kn(e.type)&&Wc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return So(),Dt($n),Dt(Cn),Sp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Mp(e),null;case 13:if(Dt(Ut),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ye(340));yo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Dt(Ut),null;case 4:return So(),null;case 10:return vp(e.type._context),null;case 22:case 23:return Ip(),null;case 24:return null;default:return null}}var Tl=!1,An=!1,pS=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function ao(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Wt(t,e,i)}else n.current=null}function Vd(t,e,n){try{n()}catch(i){Wt(t,e,i)}}var M0=!1;function mS(t,e){if(Ad=Bc,t=e_(),fp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,f=0,h=t,u=null;t:for(;;){for(var p;h!==n||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)u=h,h=p;for(;;){if(h===t)break t;if(u===n&&++c===r&&(a=o),u===s&&++f===i&&(l=o),(p=h.nextSibling)!==null)break;h=u,u=h.parentNode}h=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(bd={focusedElem:t,selectionRange:n},Bc=!1,Oe=e;Oe!==null;)if(e=Oe,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Oe=t;else for(;Oe!==null;){e=Oe;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var y=_.memoizedProps,v=_.memoizedState,d=e.stateNode,m=d.getSnapshotBeforeUpdate(e.elementType===e.type?y:bi(e.type,y),v);d.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ye(163))}}catch(M){Wt(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,Oe=t;break}Oe=e.return}return _=M0,M0=!1,_}function Ea(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Vd(e,n,s)}r=r.next}while(r!==i)}}function Cu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Wd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Z_(t){var e=t.alternate;e!==null&&(t.alternate=null,Z_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Gi],delete e[ka],delete e[Pd],delete e[QM],delete e[JM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Q_(t){return t.tag===5||t.tag===3||t.tag===4}function S0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Q_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Xd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Vc));else if(i!==4&&(t=t.child,t!==null))for(Xd(t,e,n),t=t.sibling;t!==null;)Xd(t,e,n),t=t.sibling}function Yd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Yd(t,e,n),t=t.sibling;t!==null;)Yd(t,e,n),t=t.sibling}var gn=null,Ci=!1;function fr(t,e,n){for(n=n.child;n!==null;)J_(t,e,n),n=n.sibling}function J_(t,e,n){if(Vi&&typeof Vi.onCommitFiberUnmount=="function")try{Vi.onCommitFiberUnmount(Mu,n)}catch{}switch(n.tag){case 5:An||ao(n,e);case 6:var i=gn,r=Ci;gn=null,fr(t,e,n),gn=i,Ci=r,gn!==null&&(Ci?(t=gn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):gn.removeChild(n.stateNode));break;case 18:gn!==null&&(Ci?(t=gn,n=n.stateNode,t.nodeType===8?sf(t.parentNode,n):t.nodeType===1&&sf(t,n),Na(t)):sf(gn,n.stateNode));break;case 4:i=gn,r=Ci,gn=n.stateNode.containerInfo,Ci=!0,fr(t,e,n),gn=i,Ci=r;break;case 0:case 11:case 14:case 15:if(!An&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Vd(n,e,o),r=r.next}while(r!==i)}fr(t,e,n);break;case 1:if(!An&&(ao(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Wt(n,e,a)}fr(t,e,n);break;case 21:fr(t,e,n);break;case 22:n.mode&1?(An=(i=An)||n.memoizedState!==null,fr(t,e,n),An=i):fr(t,e,n);break;default:fr(t,e,n)}}function w0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new pS),e.forEach(function(i){var r=ES.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Si(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:gn=a.stateNode,Ci=!1;break e;case 3:gn=a.stateNode.containerInfo,Ci=!0;break e;case 4:gn=a.stateNode.containerInfo,Ci=!0;break e}a=a.return}if(gn===null)throw Error(ye(160));J_(s,o,r),gn=null,Ci=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Wt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)j_(e,t),e=e.sibling}function j_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Si(e,t),Oi(t),i&4){try{Ea(3,t,t.return),Cu(3,t)}catch(y){Wt(t,t.return,y)}try{Ea(5,t,t.return)}catch(y){Wt(t,t.return,y)}}break;case 1:Si(e,t),Oi(t),i&512&&n!==null&&ao(n,n.return);break;case 5:if(Si(e,t),Oi(t),i&512&&n!==null&&ao(n,n.return),t.flags&32){var r=t.stateNode;try{Pa(r,"")}catch(y){Wt(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Mv(r,s),gd(a,o);var c=gd(a,s);for(o=0;o<l.length;o+=2){var f=l[o],h=l[o+1];f==="style"?Av(r,h):f==="dangerouslySetInnerHTML"?Ev(r,h):f==="children"?Pa(r,h):Jh(r,f,h,c)}switch(a){case"input":fd(r,s);break;case"textarea":Sv(r,s);break;case"select":var u=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?uo(r,!!s.multiple,p,!1):u!==!!s.multiple&&(s.defaultValue!=null?uo(r,!!s.multiple,s.defaultValue,!0):uo(r,!!s.multiple,s.multiple?[]:"",!1))}r[ka]=s}catch(y){Wt(t,t.return,y)}}break;case 6:if(Si(e,t),Oi(t),i&4){if(t.stateNode===null)throw Error(ye(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){Wt(t,t.return,y)}}break;case 3:if(Si(e,t),Oi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Na(e.containerInfo)}catch(y){Wt(t,t.return,y)}break;case 4:Si(e,t),Oi(t);break;case 13:Si(e,t),Oi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Lp=qt())),i&4&&w0(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(An=(c=An)||f,Si(e,t),An=c):Si(e,t),Oi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!f&&t.mode&1)for(Oe=t,f=t.child;f!==null;){for(h=Oe=f;Oe!==null;){switch(u=Oe,p=u.child,u.tag){case 0:case 11:case 14:case 15:Ea(4,u,u.return);break;case 1:ao(u,u.return);var _=u.stateNode;if(typeof _.componentWillUnmount=="function"){i=u,n=u.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(y){Wt(i,n,y)}}break;case 5:ao(u,u.return);break;case 22:if(u.memoizedState!==null){T0(h);continue}}p!==null?(p.return=u,Oe=p):T0(h)}f=f.sibling}e:for(f=null,h=t;;){if(h.tag===5){if(f===null){f=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Tv("display",o))}catch(y){Wt(t,t.return,y)}}}else if(h.tag===6){if(f===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(y){Wt(t,t.return,y)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;f===h&&(f=null),h=h.return}f===h&&(f=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Si(e,t),Oi(t),i&4&&w0(t);break;case 21:break;default:Si(e,t),Oi(t)}}function Oi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Q_(n)){var i=n;break e}n=n.return}throw Error(ye(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Pa(r,""),i.flags&=-33);var s=S0(t);Yd(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=S0(t);Xd(t,a,o);break;default:throw Error(ye(161))}}catch(l){Wt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function gS(t,e,n){Oe=t,ex(t)}function ex(t,e,n){for(var i=(t.mode&1)!==0;Oe!==null;){var r=Oe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Tl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||An;a=Tl;var c=An;if(Tl=o,(An=l)&&!c)for(Oe=r;Oe!==null;)o=Oe,l=o.child,o.tag===22&&o.memoizedState!==null?A0(r):l!==null?(l.return=o,Oe=l):A0(r);for(;s!==null;)Oe=s,ex(s),s=s.sibling;Oe=r,Tl=a,An=c}E0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Oe=s):E0(t)}}function E0(t){for(;Oe!==null;){var e=Oe;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:An||Cu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!An)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:bi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&l0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}l0(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var f=c.memoizedState;if(f!==null){var h=f.dehydrated;h!==null&&Na(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ye(163))}An||e.flags&512&&Wd(e)}catch(u){Wt(e,e.return,u)}}if(e===t){Oe=null;break}if(n=e.sibling,n!==null){n.return=e.return,Oe=n;break}Oe=e.return}}function T0(t){for(;Oe!==null;){var e=Oe;if(e===t){Oe=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Oe=n;break}Oe=e.return}}function A0(t){for(;Oe!==null;){var e=Oe;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Cu(4,e)}catch(l){Wt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Wt(e,r,l)}}var s=e.return;try{Wd(e)}catch(l){Wt(e,s,l)}break;case 5:var o=e.return;try{Wd(e)}catch(l){Wt(e,o,l)}}}catch(l){Wt(e,e.return,l)}if(e===t){Oe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Oe=a;break}Oe=e.return}}var vS=Math.ceil,eu=ur.ReactCurrentDispatcher,Cp=ur.ReactCurrentOwner,vi=ur.ReactCurrentBatchConfig,yt=0,hn=null,jt=null,_n=0,ti=0,lo=$r(0),rn=0,Xa=null,vs=0,Pu=0,Pp=0,Ta=null,Xn=null,Lp=0,Eo=1/0,Ji=null,tu=!1,qd=null,Fr=null,Al=!1,br=null,nu=0,Aa=0,$d=null,Sc=-1,wc=0;function Fn(){return yt&6?qt():Sc!==-1?Sc:Sc=qt()}function Or(t){return t.mode&1?yt&2&&_n!==0?_n&-_n:eS.transition!==null?(wc===0&&(wc=zv()),wc):(t=At,t!==0||(t=window.event,t=t===void 0?16:Xv(t.type)),t):1}function Ui(t,e,n,i){if(50<Aa)throw Aa=0,$d=null,Error(ye(185));tl(t,n,i),(!(yt&2)||t!==hn)&&(t===hn&&(!(yt&2)&&(Pu|=n),rn===4&&Er(t,_n)),Zn(t,i),n===1&&yt===0&&!(e.mode&1)&&(Eo=qt()+500,Au&&Kr()))}function Zn(t,e){var n=t.callbackNode;eM(t,e);var i=kc(t,t===hn?_n:0);if(i===0)n!==null&&Um(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Um(n),e===1)t.tag===0?jM(b0.bind(null,t)):u_(b0.bind(null,t)),KM(function(){!(yt&6)&&Kr()}),n=null;else{switch(kv(i)){case 1:n=ip;break;case 4:n=Fv;break;case 16:n=zc;break;case 536870912:n=Ov;break;default:n=zc}n=lx(n,tx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function tx(t,e){if(Sc=-1,wc=0,yt&6)throw Error(ye(327));var n=t.callbackNode;if(go()&&t.callbackNode!==n)return null;var i=kc(t,t===hn?_n:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=iu(t,i);else{e=i;var r=yt;yt|=2;var s=ix();(hn!==t||_n!==e)&&(Ji=null,Eo=qt()+500,us(t,e));do try{yS();break}catch(a){nx(t,a)}while(!0);gp(),eu.current=s,yt=r,jt!==null?e=0:(hn=null,_n=0,e=rn)}if(e!==0){if(e===2&&(r=Md(t),r!==0&&(i=r,e=Kd(t,r))),e===1)throw n=Xa,us(t,0),Er(t,i),Zn(t,qt()),n;if(e===6)Er(t,i);else{if(r=t.current.alternate,!(i&30)&&!_S(r)&&(e=iu(t,i),e===2&&(s=Md(t),s!==0&&(i=s,e=Kd(t,s))),e===1))throw n=Xa,us(t,0),Er(t,i),Zn(t,qt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ye(345));case 2:os(t,Xn,Ji);break;case 3:if(Er(t,i),(i&130023424)===i&&(e=Lp+500-qt(),10<e)){if(kc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Fn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Cd(os.bind(null,t,Xn,Ji),e);break}os(t,Xn,Ji);break;case 4:if(Er(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Ni(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=qt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*vS(i/1960))-i,10<i){t.timeoutHandle=Cd(os.bind(null,t,Xn,Ji),i);break}os(t,Xn,Ji);break;case 5:os(t,Xn,Ji);break;default:throw Error(ye(329))}}}return Zn(t,qt()),t.callbackNode===n?tx.bind(null,t):null}function Kd(t,e){var n=Ta;return t.current.memoizedState.isDehydrated&&(us(t,e).flags|=256),t=iu(t,e),t!==2&&(e=Xn,Xn=n,e!==null&&Zd(e)),t}function Zd(t){Xn===null?Xn=t:Xn.push.apply(Xn,t)}function _S(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Fi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Er(t,e){for(e&=~Pp,e&=~Pu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ni(e),i=1<<n;t[n]=-1,e&=~i}}function b0(t){if(yt&6)throw Error(ye(327));go();var e=kc(t,0);if(!(e&1))return Zn(t,qt()),null;var n=iu(t,e);if(t.tag!==0&&n===2){var i=Md(t);i!==0&&(e=i,n=Kd(t,i))}if(n===1)throw n=Xa,us(t,0),Er(t,e),Zn(t,qt()),n;if(n===6)throw Error(ye(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,os(t,Xn,Ji),Zn(t,qt()),null}function Dp(t,e){var n=yt;yt|=1;try{return t(e)}finally{yt=n,yt===0&&(Eo=qt()+500,Au&&Kr())}}function _s(t){br!==null&&br.tag===0&&!(yt&6)&&go();var e=yt;yt|=1;var n=vi.transition,i=At;try{if(vi.transition=null,At=1,t)return t()}finally{At=i,vi.transition=n,yt=e,!(yt&6)&&Kr()}}function Ip(){ti=lo.current,Dt(lo)}function us(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,$M(n)),jt!==null)for(n=jt.return;n!==null;){var i=n;switch(hp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Wc();break;case 3:So(),Dt($n),Dt(Cn),Sp();break;case 5:Mp(i);break;case 4:So();break;case 13:Dt(Ut);break;case 19:Dt(Ut);break;case 10:vp(i.type._context);break;case 22:case 23:Ip()}n=n.return}if(hn=t,jt=t=zr(t.current,null),_n=ti=e,rn=0,Xa=null,Pp=Pu=vs=0,Xn=Ta=null,ls!==null){for(e=0;e<ls.length;e++)if(n=ls[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}ls=null}return t}function nx(t,e){do{var n=jt;try{if(gp(),xc.current=jc,Jc){for(var i=Ot.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Jc=!1}if(gs=0,fn=nn=Ot=null,wa=!1,Ga=0,Cp.current=null,n===null||n.return===null){rn=1,Xa=e,jt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=_n,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,f=a,h=f.tag;if(!(f.mode&1)&&(h===0||h===11||h===15)){var u=f.alternate;u?(f.updateQueue=u.updateQueue,f.memoizedState=u.memoizedState,f.lanes=u.lanes):(f.updateQueue=null,f.memoizedState=null)}var p=p0(o);if(p!==null){p.flags&=-257,m0(p,o,a,s,e),p.mode&1&&h0(s,c,e),e=p,l=c;var _=e.updateQueue;if(_===null){var y=new Set;y.add(l),e.updateQueue=y}else _.add(l);break e}else{if(!(e&1)){h0(s,c,e),Np();break e}l=Error(ye(426))}}else if(Nt&&a.mode&1){var v=p0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),m0(v,o,a,s,e),pp(wo(l,a));break e}}s=l=wo(l,a),rn!==4&&(rn=2),Ta===null?Ta=[s]:Ta.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=k_(s,l,e);a0(s,d);break e;case 1:a=l;var m=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Fr===null||!Fr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=B_(s,a,e);a0(s,M);break e}}s=s.return}while(s!==null)}sx(n)}catch(w){e=w,jt===n&&n!==null&&(jt=n=n.return);continue}break}while(!0)}function ix(){var t=eu.current;return eu.current=jc,t===null?jc:t}function Np(){(rn===0||rn===3||rn===2)&&(rn=4),hn===null||!(vs&268435455)&&!(Pu&268435455)||Er(hn,_n)}function iu(t,e){var n=yt;yt|=2;var i=ix();(hn!==t||_n!==e)&&(Ji=null,us(t,e));do try{xS();break}catch(r){nx(t,r)}while(!0);if(gp(),yt=n,eu.current=i,jt!==null)throw Error(ye(261));return hn=null,_n=0,rn}function xS(){for(;jt!==null;)rx(jt)}function yS(){for(;jt!==null&&!Xy();)rx(jt)}function rx(t){var e=ax(t.alternate,t,ti);t.memoizedProps=t.pendingProps,e===null?sx(t):jt=e,Cp.current=null}function sx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=hS(n,e),n!==null){n.flags&=32767,jt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{rn=6,jt=null;return}}else if(n=dS(n,e,ti),n!==null){jt=n;return}if(e=e.sibling,e!==null){jt=e;return}jt=e=t}while(e!==null);rn===0&&(rn=5)}function os(t,e,n){var i=At,r=vi.transition;try{vi.transition=null,At=1,MS(t,e,n,i)}finally{vi.transition=r,At=i}return null}function MS(t,e,n,i){do go();while(br!==null);if(yt&6)throw Error(ye(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ye(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(tM(t,s),t===hn&&(jt=hn=null,_n=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Al||(Al=!0,lx(zc,function(){return go(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=vi.transition,vi.transition=null;var o=At;At=1;var a=yt;yt|=4,Cp.current=null,mS(t,n),j_(n,t),HM(bd),Bc=!!Ad,bd=Ad=null,t.current=n,gS(n),Yy(),yt=a,At=o,vi.transition=s}else t.current=n;if(Al&&(Al=!1,br=t,nu=r),s=t.pendingLanes,s===0&&(Fr=null),Ky(n.stateNode),Zn(t,qt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(tu)throw tu=!1,t=qd,qd=null,t;return nu&1&&t.tag!==0&&go(),s=t.pendingLanes,s&1?t===$d?Aa++:(Aa=0,$d=t):Aa=0,Kr(),null}function go(){if(br!==null){var t=kv(nu),e=vi.transition,n=At;try{if(vi.transition=null,At=16>t?16:t,br===null)var i=!1;else{if(t=br,br=null,nu=0,yt&6)throw Error(ye(331));var r=yt;for(yt|=4,Oe=t.current;Oe!==null;){var s=Oe,o=s.child;if(Oe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Oe=c;Oe!==null;){var f=Oe;switch(f.tag){case 0:case 11:case 15:Ea(8,f,s)}var h=f.child;if(h!==null)h.return=f,Oe=h;else for(;Oe!==null;){f=Oe;var u=f.sibling,p=f.return;if(Z_(f),f===c){Oe=null;break}if(u!==null){u.return=p,Oe=u;break}Oe=p}}}var _=s.alternate;if(_!==null){var y=_.child;if(y!==null){_.child=null;do{var v=y.sibling;y.sibling=null,y=v}while(y!==null)}}Oe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Oe=o;else e:for(;Oe!==null;){if(s=Oe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ea(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Oe=d;break e}Oe=s.return}}var m=t.current;for(Oe=m;Oe!==null;){o=Oe;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,Oe=x;else e:for(o=m;Oe!==null;){if(a=Oe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Cu(9,a)}}catch(w){Wt(a,a.return,w)}if(a===o){Oe=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Oe=M;break e}Oe=a.return}}if(yt=r,Kr(),Vi&&typeof Vi.onPostCommitFiberRoot=="function")try{Vi.onPostCommitFiberRoot(Mu,t)}catch{}i=!0}return i}finally{At=n,vi.transition=e}}return!1}function R0(t,e,n){e=wo(n,e),e=k_(t,e,1),t=Ur(t,e,1),e=Fn(),t!==null&&(tl(t,1,e),Zn(t,e))}function Wt(t,e,n){if(t.tag===3)R0(t,t,n);else for(;e!==null;){if(e.tag===3){R0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Fr===null||!Fr.has(i))){t=wo(n,t),t=B_(e,t,1),e=Ur(e,t,1),t=Fn(),e!==null&&(tl(e,1,t),Zn(e,t));break}}e=e.return}}function SS(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Fn(),t.pingedLanes|=t.suspendedLanes&n,hn===t&&(_n&n)===n&&(rn===4||rn===3&&(_n&130023424)===_n&&500>qt()-Lp?us(t,0):Pp|=n),Zn(t,e)}function ox(t,e){e===0&&(t.mode&1?(e=gl,gl<<=1,!(gl&130023424)&&(gl=4194304)):e=1);var n=Fn();t=lr(t,e),t!==null&&(tl(t,e,n),Zn(t,n))}function wS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),ox(t,n)}function ES(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ye(314))}i!==null&&i.delete(e),ox(t,n)}var ax;ax=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||$n.current)Yn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Yn=!1,fS(t,e,n);Yn=!!(t.flags&131072)}else Yn=!1,Nt&&e.flags&1048576&&f_(e,qc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Mc(t,e),t=e.pendingProps;var r=xo(e,Cn.current);mo(e,n),r=Ep(null,e,i,t,r,n);var s=Tp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Kn(i)?(s=!0,Xc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,xp(e),r.updater=Ru,e.stateNode=r,r._reactInternals=e,Fd(e,i,t,n),e=kd(null,e,i,!0,s,n)):(e.tag=0,Nt&&s&&dp(e),Nn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Mc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=AS(i),t=bi(i,t),r){case 0:e=zd(null,e,i,t,n);break e;case 1:e=_0(null,e,i,t,n);break e;case 11:e=g0(null,e,i,t,n);break e;case 14:e=v0(null,e,i,bi(i.type,t),n);break e}throw Error(ye(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),zd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),_0(t,e,i,r,n);case 3:e:{if(W_(e),t===null)throw Error(ye(387));i=e.pendingProps,s=e.memoizedState,r=s.element,v_(t,e),Zc(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=wo(Error(ye(423)),e),e=x0(t,e,i,n,r);break e}else if(i!==r){r=wo(Error(ye(424)),e),e=x0(t,e,i,n,r);break e}else for(ri=Nr(e.stateNode.containerInfo.firstChild),si=e,Nt=!0,Pi=null,n=m_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(yo(),i===r){e=cr(t,e,n);break e}Nn(t,e,i,n)}e=e.child}return e;case 5:return __(e),t===null&&Id(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Rd(i,r)?o=null:s!==null&&Rd(i,s)&&(e.flags|=32),V_(t,e),Nn(t,e,o,n),e.child;case 6:return t===null&&Id(e),null;case 13:return X_(t,e,n);case 4:return yp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Mo(e,null,i,n):Nn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),g0(t,e,i,r,n);case 7:return Nn(t,e,e.pendingProps,n),e.child;case 8:return Nn(t,e,e.pendingProps.children,n),e.child;case 12:return Nn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Rt($c,i._currentValue),i._currentValue=o,s!==null)if(Fi(s.value,o)){if(s.children===r.children&&!$n.current){e=cr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ir(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var f=c.pending;f===null?l.next=l:(l.next=f.next,f.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Nd(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ye(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Nd(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Nn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,mo(e,n),r=_i(r),i=i(r),e.flags|=1,Nn(t,e,i,n),e.child;case 14:return i=e.type,r=bi(i,e.pendingProps),r=bi(i.type,r),v0(t,e,i,r,n);case 15:return H_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),Mc(t,e),e.tag=1,Kn(i)?(t=!0,Xc(e)):t=!1,mo(e,n),z_(e,i,r),Fd(e,i,r,n),kd(null,e,i,!0,t,n);case 19:return Y_(t,e,n);case 22:return G_(t,e,n)}throw Error(ye(156,e.tag))};function lx(t,e){return Uv(t,e)}function TS(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mi(t,e,n,i){return new TS(t,e,n,i)}function Up(t){return t=t.prototype,!(!t||!t.isReactComponent)}function AS(t){if(typeof t=="function")return Up(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ep)return 11;if(t===tp)return 14}return 2}function zr(t,e){var n=t.alternate;return n===null?(n=mi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Ec(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Up(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Js:return fs(n.children,r,s,e);case jh:o=8,r|=8;break;case od:return t=mi(12,n,e,r|2),t.elementType=od,t.lanes=s,t;case ad:return t=mi(13,n,e,r),t.elementType=ad,t.lanes=s,t;case ld:return t=mi(19,n,e,r),t.elementType=ld,t.lanes=s,t;case _v:return Lu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case gv:o=10;break e;case vv:o=9;break e;case ep:o=11;break e;case tp:o=14;break e;case xr:o=16,i=null;break e}throw Error(ye(130,t==null?t:typeof t,""))}return e=mi(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function fs(t,e,n,i){return t=mi(7,t,i,e),t.lanes=n,t}function Lu(t,e,n,i){return t=mi(22,t,i,e),t.elementType=_v,t.lanes=n,t.stateNode={isHidden:!1},t}function hf(t,e,n){return t=mi(6,t,null,e),t.lanes=n,t}function pf(t,e,n){return e=mi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function bS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=qu(0),this.expirationTimes=qu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Fp(t,e,n,i,r,s,o,a,l){return t=new bS(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=mi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},xp(s),t}function RS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Qs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function cx(t){if(!t)return Hr;t=t._reactInternals;e:{if(ws(t)!==t||t.tag!==1)throw Error(ye(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Kn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ye(171))}if(t.tag===1){var n=t.type;if(Kn(n))return c_(t,n,e)}return e}function ux(t,e,n,i,r,s,o,a,l){return t=Fp(n,i,!0,t,r,s,o,a,l),t.context=cx(null),n=t.current,i=Fn(),r=Or(n),s=ir(i,r),s.callback=e??null,Ur(n,s,r),t.current.lanes=r,tl(t,r,i),Zn(t,i),t}function Du(t,e,n,i){var r=e.current,s=Fn(),o=Or(r);return n=cx(n),e.context===null?e.context=n:e.pendingContext=n,e=ir(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Ur(r,e,o),t!==null&&(Ui(t,r,o,s),_c(t,r,o)),o}function ru(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function C0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Op(t,e){C0(t,e),(t=t.alternate)&&C0(t,e)}function CS(){return null}var fx=typeof reportError=="function"?reportError:function(t){console.error(t)};function zp(t){this._internalRoot=t}Iu.prototype.render=zp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ye(409));Du(t,e,null,null)};Iu.prototype.unmount=zp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;_s(function(){Du(null,t,null,null)}),e[ar]=null}};function Iu(t){this._internalRoot=t}Iu.prototype.unstable_scheduleHydration=function(t){if(t){var e=Gv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<wr.length&&e!==0&&e<wr[n].priority;n++);wr.splice(n,0,t),n===0&&Wv(t)}};function kp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Nu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function P0(){}function PS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=ru(o);s.call(c)}}var o=ux(e,i,t,0,null,!1,!1,"",P0);return t._reactRootContainer=o,t[ar]=o.current,Oa(t.nodeType===8?t.parentNode:t),_s(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=ru(l);a.call(c)}}var l=Fp(t,0,!1,null,null,!1,!1,"",P0);return t._reactRootContainer=l,t[ar]=l.current,Oa(t.nodeType===8?t.parentNode:t),_s(function(){Du(e,l,n,i)}),l}function Uu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=ru(o);a.call(l)}}Du(e,o,t,r)}else o=PS(n,e,t,r,i);return ru(o)}Bv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=fa(e.pendingLanes);n!==0&&(rp(e,n|1),Zn(e,qt()),!(yt&6)&&(Eo=qt()+500,Kr()))}break;case 13:_s(function(){var i=lr(t,1);if(i!==null){var r=Fn();Ui(i,t,1,r)}}),Op(t,1)}};sp=function(t){if(t.tag===13){var e=lr(t,134217728);if(e!==null){var n=Fn();Ui(e,t,134217728,n)}Op(t,134217728)}};Hv=function(t){if(t.tag===13){var e=Or(t),n=lr(t,e);if(n!==null){var i=Fn();Ui(n,t,e,i)}Op(t,e)}};Gv=function(){return At};Vv=function(t,e){var n=At;try{return At=t,e()}finally{At=n}};_d=function(t,e,n){switch(e){case"input":if(fd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Tu(i);if(!r)throw Error(ye(90));yv(i),fd(i,r)}}}break;case"textarea":Sv(t,n);break;case"select":e=n.value,e!=null&&uo(t,!!n.multiple,e,!1)}};Cv=Dp;Pv=_s;var LS={usingClientEntryPoint:!1,Events:[il,no,Tu,bv,Rv,Dp]},Xo={findFiberByHostInstance:as,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},DS={bundleType:Xo.bundleType,version:Xo.version,rendererPackageName:Xo.rendererPackageName,rendererConfig:Xo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ur.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Iv(t),t===null?null:t.stateNode},findFiberByHostInstance:Xo.findFiberByHostInstance||CS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bl.isDisabled&&bl.supportsFiber)try{Mu=bl.inject(DS),Vi=bl}catch{}}ai.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=LS;ai.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!kp(e))throw Error(ye(200));return RS(t,e,null,n)};ai.createRoot=function(t,e){if(!kp(t))throw Error(ye(299));var n=!1,i="",r=fx;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Fp(t,1,!1,null,null,n,!1,i,r),t[ar]=e.current,Oa(t.nodeType===8?t.parentNode:t),new zp(e)};ai.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ye(188)):(t=Object.keys(t).join(","),Error(ye(268,t)));return t=Iv(e),t=t===null?null:t.stateNode,t};ai.flushSync=function(t){return _s(t)};ai.hydrate=function(t,e,n){if(!Nu(e))throw Error(ye(200));return Uu(null,t,e,!0,n)};ai.hydrateRoot=function(t,e,n){if(!kp(t))throw Error(ye(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=fx;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=ux(e,null,t,1,n??null,r,!1,s,o),t[ar]=e.current,Oa(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Iu(e)};ai.render=function(t,e,n){if(!Nu(e))throw Error(ye(200));return Uu(null,t,e,!1,n)};ai.unmountComponentAtNode=function(t){if(!Nu(t))throw Error(ye(40));return t._reactRootContainer?(_s(function(){Uu(null,null,t,!1,function(){t._reactRootContainer=null,t[ar]=null})}),!0):!1};ai.unstable_batchedUpdates=Dp;ai.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Nu(n))throw Error(ye(200));if(t==null||t._reactInternals===void 0)throw Error(ye(38));return Uu(t,e,n,!1,i)};ai.version="18.3.1-next-f1338f8080-20240426";function dx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(dx)}catch(t){console.error(t)}}dx(),dv.exports=ai;var IS=dv.exports,hx,L0=IS;hx=L0.createRoot,L0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bp="187",NS=0,D0=1,US=2,Tc=1,px=2,ha=3,xs=0,bn=1,hi=2,ds=0,ba=1,Gr=2,I0=3,N0=4,FS=5,Ks=100,OS=101,zS=102,kS=103,BS=104,HS=200,GS=201,VS=202,WS=203,mx=204,gx=205,XS=206,YS=207,qS=208,$S=209,KS=210,ZS=211,QS=212,JS=213,jS=214,Qd=0,Jd=1,jd=2,Ya=3,eh=4,th=5,nh=6,ih=7,vx=0,e1=1,t1=2,rr=0,Hp=1,Gp=2,Vp=3,Fu=4,Wp=5,Xp=6,Yp=7,_x=300,To=301,qa=302,mf=303,gf=304,ys=1e3,nr=1001,rh=1002,vn=1003,n1=1004,Rl=1005,qn=1006,vf=1007,Rr=1008,ii=1009,xx=1010,yx=1011,$a=1012,qp=1013,Xi=1014,Li=1015,On=1016,$p=1017,Kp=1018,Ao=1020,Mx=35902,Sx=35899,wx=1021,Ex=1022,Di=1023,Vr=1026,Cr=1027,Zp=1028,Qp=1029,Ms=1030,Jp=1031,jp=1033,Ac=33776,bc=33777,Rc=33778,Cc=33779,sh=35840,oh=35841,ah=35842,lh=35843,ch=36196,uh=37492,fh=37496,dh=37488,hh=37489,su=37490,ph=37491,mh=37808,gh=37809,vh=37810,_h=37811,xh=37812,yh=37813,Mh=37814,Sh=37815,wh=37816,Eh=37817,Th=37818,Ah=37819,bh=37820,Rh=37821,Ch=36492,Ph=36494,Lh=36495,Dh=36283,Ih=36284,ou=36285,Nh=36286,i1=3200,Uh=0,r1=1,Tr="",Vn="srgb",au="srgb-linear",lu="linear",wt="srgb",_f=7680,s1=519,o1=512,a1=513,l1=514,Tx=515,c1=516,u1=517,Ax=518,bx=519,Rx=35044,Pc=35048,U0="300 es",Ii=2e3,Ka=2001;function f1(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function cu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function d1(){const t=cu("canvas");return t.style.display="block",t}const F0={};function uu(...t){const e="THREE."+t.shift();console.log(e,...t)}function Cx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ke(...t){t=Cx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function xt(...t){t=Cx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Lc(...t){const e=t.join(" ");e in F0||(F0[e]=!0,Ke(...t))}function h1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const p1={[Qd]:Qd,[jd]:nh,[eh]:eh,[Ya]:th,[Jd]:Jd,[nh]:jd,[ih]:ih,[th]:Ya};class Es{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xf=Math.PI/180,Fh=180/Math.PI;function Ts(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[t&255]+wn[t>>8&255]+wn[t>>16&255]+wn[t>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[n&63|128]+wn[n>>8&255]+"-"+wn[n>>16&255]+wn[n>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function dt(t,e,n){return Math.max(e,Math.min(n,t))}function m1(t,e){return(t%e+e)%e}function yf(t,e,n){return(1-n)*t+n*e}function g1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Ou(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Px(t,e){if(e.constructor===Float32Array)return t;const n=Ou(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Lx(t,e){if(e.constructor===Float32Array)return t;const n=Ou(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const _m=class _m{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_m.prototype.isVector2=!0;let ke=_m;class As{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],f=i[r+2],h=i[r+3],u=s[o+0],p=s[o+1],_=s[o+2],y=s[o+3];if(h!==y||l!==u||c!==p||f!==_){let v=l*u+c*p+f*_+h*y;v<0&&(u=-u,p=-p,_=-_,y=-y,v=-v);let d=1-a;if(v<.9995){const m=Math.acos(v),x=Math.sin(m);d=Math.sin(d*m)/x,a=Math.sin(a*m)/x,l=l*d+u*a,c=c*d+p*a,f=f*d+_*a,h=h*d+y*a}else{l=l*d+u*a,c=c*d+p*a,f=f*d+_*a,h=h*d+y*a;const m=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=m,c*=m,f*=m,h*=m}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],f=i[r+3],h=s[o],u=s[o+1],p=s[o+2],_=s[o+3];return e[n]=a*_+f*h+l*p-c*u,e[n+1]=l*_+f*u+c*h-a*p,e[n+2]=c*_+f*p+a*u-l*h,e[n+3]=f*_-a*h-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(r/2),h=a(s/2),u=l(i/2),p=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=u*f*h+c*p*_,this._y=c*p*h-u*f*_,this._z=c*f*_+u*p*h,this._w=c*f*h-u*p*_;break;case"YXZ":this._x=u*f*h+c*p*_,this._y=c*p*h-u*f*_,this._z=c*f*_-u*p*h,this._w=c*f*h+u*p*_;break;case"ZXY":this._x=u*f*h-c*p*_,this._y=c*p*h+u*f*_,this._z=c*f*_+u*p*h,this._w=c*f*h-u*p*_;break;case"ZYX":this._x=u*f*h-c*p*_,this._y=c*p*h+u*f*_,this._z=c*f*_-u*p*h,this._w=c*f*h+u*p*_;break;case"YZX":this._x=u*f*h+c*p*_,this._y=c*p*h+u*f*_,this._z=c*f*_-u*p*h,this._w=c*f*h-u*p*_;break;case"XZY":this._x=u*f*h-c*p*_,this._y=c*p*h-u*f*_,this._z=c*f*_+u*p*h,this._w=c*f*h+u*p*_;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],f=n[6],h=n[10],u=i+a+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(f-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+o*a+r*c-s*l,this._y=r*f+o*l+s*a-i*c,this._z=s*f+o*c+i*l-r*a,this._w=o*f-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const xm=class xm{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(O0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(O0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),f=2*(a*n-s*r),h=2*(s*i-o*n);return this.x=n+l*c+o*h-a*f,this.y=i+l*f+a*c-s*h,this.z=r+l*h+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this.z=dt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this.z=dt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mf.copy(this).projectOnVector(e),this.sub(Mf)}reflect(e){return this.sub(Mf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xm.prototype.isVector3=!0;let $=xm;const Mf=new $,O0=new As,ym=class ym{constructor(e,n,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],p=i[5],_=i[8],y=r[0],v=r[3],d=r[6],m=r[1],x=r[4],M=r[7],w=r[2],E=r[5],g=r[8];return s[0]=o*y+a*m+l*w,s[3]=o*v+a*x+l*E,s[6]=o*d+a*M+l*g,s[1]=c*y+f*m+h*w,s[4]=c*v+f*x+h*E,s[7]=c*d+f*M+h*g,s[2]=u*y+p*m+_*w,s[5]=u*v+p*x+_*E,s[8]=u*d+p*M+_*g,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return n*o*f-n*a*c-i*s*f+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,u=a*l-f*s,p=c*s-o*l,_=n*h+i*u+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=h*y,e[1]=(r*c-f*i)*y,e[2]=(a*i-r*o)*y,e[3]=u*y,e[4]=(f*n-r*l)*y,e[5]=(r*s-a*n)*y,e[6]=p*y,e[7]=(i*l-c*n)*y,e[8]=(o*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return Lc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sf.makeScale(e,n)),this}rotate(e){return Lc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sf.makeRotation(-e)),this}translate(e,n){return Lc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ym.prototype.isMatrix3=!0;let tt=ym;const Sf=new tt,z0=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),k0=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function v1(){const t={enabled:!0,workingColorSpace:au,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=vo(r.r),r.g=vo(r.g),r.b=vo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Tr?lu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[au]:{primaries:e,whitePoint:i,transfer:lu,toXYZ:z0,fromXYZ:k0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:z0,fromXYZ:k0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),t}const ut=v1();function sr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function vo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ls;class _1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ls===void 0&&(Ls=cu("canvas")),Ls.width=e.width,Ls.height=e.height;const r=Ls.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ls}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=cu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=sr(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(sr(n[i]/255)*255):n[i]=sr(n[i]);return{data:n,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let x1=0;class em{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(wf(r[o].image)):s.push(wf(r[o]))}else s=wf(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function wf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?_1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let y1=0;const Ef=new $;class Rn extends Es{constructor(e=Rn.DEFAULT_IMAGE,n=Rn.DEFAULT_MAPPING,i=nr,r=nr,s=qn,o=Rr,a=Di,l=ii,c=Rn.DEFAULT_ANISOTROPY,f=Tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=Ts(),this.name="",this.source=new em(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ef).x}get height(){return this.source.getSize(Ef).y}get depth(){return this.source.getSize(Ef).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Ke(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ke(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_x)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ys:e.x=e.x-Math.floor(e.x);break;case nr:e.x=e.x<0?0:1;break;case rh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ys:e.y=e.y-Math.floor(e.y);break;case nr:e.y=e.y<0?0:1;break;case rh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=_x;Rn.DEFAULT_ANISOTROPY=1;const Mm=class Mm{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],p=l[5],_=l[9],y=l[2],v=l[6],d=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-y)<.01&&Math.abs(_-v)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+y)<.1&&Math.abs(_+v)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(c+1)/2,M=(p+1)/2,w=(d+1)/2,E=(f+u)/4,g=(h+y)/4,S=(_+v)/4;return x>M&&x>w?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=E/i,s=g/i):M>w?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=g/s,r=S/s),this.set(i,r,s,n),this}let m=Math.sqrt((v-_)*(v-_)+(h-y)*(h-y)+(u-f)*(u-f));return Math.abs(m)<.001&&(m=1),this.x=(v-_)/m,this.y=(h-y)/m,this.z=(u-f)/m,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this.z=dt(this.z,e.z,n.z),this.w=dt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this.z=dt(this.z,e,n),this.w=dt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mm.prototype.isVector4=!0;let Ft=Mm;class M1 extends Es{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ft(0,0,e,n),this.scissorTest=!1,this.viewport=new Ft(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Rn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new em(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends M1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Dx extends Rn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class S1 extends Rn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const xu=class xu{constructor(e,n,i,r,s,o,a,l,c,f,h,u,p,_,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,f,h,u,p,_,y,v)}set(e,n,i,r,s,o,a,l,c,f,h,u,p,_,y,v){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=f,d[10]=h,d[14]=u,d[3]=p,d[7]=_,d[11]=y,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ds.setFromMatrixColumn(e,0).length(),s=1/Ds.setFromMatrixColumn(e,1).length(),o=1/Ds.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=o*f,p=o*h,_=a*f,y=a*h;n[0]=l*f,n[4]=-l*h,n[8]=c,n[1]=p+_*c,n[5]=u-y*c,n[9]=-a*l,n[2]=y-u*c,n[6]=_+p*c,n[10]=o*l}else if(e.order==="YXZ"){const u=l*f,p=l*h,_=c*f,y=c*h;n[0]=u+y*a,n[4]=_*a-p,n[8]=o*c,n[1]=o*h,n[5]=o*f,n[9]=-a,n[2]=p*a-_,n[6]=y+u*a,n[10]=o*l}else if(e.order==="ZXY"){const u=l*f,p=l*h,_=c*f,y=c*h;n[0]=u-y*a,n[4]=-o*h,n[8]=_+p*a,n[1]=p+_*a,n[5]=o*f,n[9]=y-u*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const u=o*f,p=o*h,_=a*f,y=a*h;n[0]=l*f,n[4]=_*c-p,n[8]=u*c+y,n[1]=l*h,n[5]=y*c+u,n[9]=p*c-_,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,_=a*l,y=a*c;n[0]=l*f,n[4]=y-u*h,n[8]=_*h+p,n[1]=h,n[5]=o*f,n[9]=-a*f,n[2]=-c*f,n[6]=p*h+_,n[10]=u-y*h}else if(e.order==="XZY"){const u=o*l,p=o*c,_=a*l,y=a*c;n[0]=l*f,n[4]=-h,n[8]=c*f,n[1]=u*h+y,n[5]=o*f,n[9]=p*h-_,n[2]=_*h-p,n[6]=a*f,n[10]=y*h+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(w1,e,E1)}lookAt(e,n,i){const r=this.elements;return jn.subVectors(e,n),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),dr.crossVectors(i,jn),dr.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),dr.crossVectors(i,jn)),dr.normalize(),Cl.crossVectors(jn,dr),r[0]=dr.x,r[4]=Cl.x,r[8]=jn.x,r[1]=dr.y,r[5]=Cl.y,r[9]=jn.y,r[2]=dr.z,r[6]=Cl.z,r[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],p=i[13],_=i[2],y=i[6],v=i[10],d=i[14],m=i[3],x=i[7],M=i[11],w=i[15],E=r[0],g=r[4],S=r[8],L=r[12],A=r[1],F=r[5],z=r[9],B=r[13],N=r[2],K=r[6],te=r[10],O=r[14],k=r[3],H=r[7],Q=r[11],V=r[15];return s[0]=o*E+a*A+l*N+c*k,s[4]=o*g+a*F+l*K+c*H,s[8]=o*S+a*z+l*te+c*Q,s[12]=o*L+a*B+l*O+c*V,s[1]=f*E+h*A+u*N+p*k,s[5]=f*g+h*F+u*K+p*H,s[9]=f*S+h*z+u*te+p*Q,s[13]=f*L+h*B+u*O+p*V,s[2]=_*E+y*A+v*N+d*k,s[6]=_*g+y*F+v*K+d*H,s[10]=_*S+y*z+v*te+d*Q,s[14]=_*L+y*B+v*O+d*V,s[3]=m*E+x*A+M*N+w*k,s[7]=m*g+x*F+M*K+w*H,s[11]=m*S+x*z+M*te+w*Q,s[15]=m*L+x*B+M*O+w*V,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],p=e[14],_=e[3],y=e[7],v=e[11],d=e[15],m=l*p-c*u,x=a*p-c*h,M=a*u-l*h,w=o*p-c*f,E=o*u-l*f,g=o*h-a*f;return n*(y*m-v*x+d*M)-i*(_*m-v*w+d*E)+r*(_*x-y*w+d*g)-s*(_*M-y*E+v*g)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return n*(o*f-a*c)-i*(s*f-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],p=e[11],_=e[12],y=e[13],v=e[14],d=e[15],m=n*a-i*o,x=n*l-r*o,M=n*c-s*o,w=i*l-r*a,E=i*c-s*a,g=r*c-s*l,S=f*y-h*_,L=f*v-u*_,A=f*d-p*_,F=h*v-u*y,z=h*d-p*y,B=u*d-p*v,N=m*B-x*z+M*F+w*A-E*L+g*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const K=1/N;return e[0]=(a*B-l*z+c*F)*K,e[1]=(r*z-i*B-s*F)*K,e[2]=(y*g-v*E+d*w)*K,e[3]=(u*E-h*g-p*w)*K,e[4]=(l*A-o*B-c*L)*K,e[5]=(n*B-r*A+s*L)*K,e[6]=(v*M-_*g-d*x)*K,e[7]=(f*g-u*M+p*x)*K,e[8]=(o*z-a*A+c*S)*K,e[9]=(i*A-n*z-s*S)*K,e[10]=(_*E-y*M+d*m)*K,e[11]=(h*M-f*E-p*m)*K,e[12]=(a*L-o*F-l*S)*K,e[13]=(n*F-i*L+r*S)*K,e[14]=(y*x-_*w-v*m)*K,e[15]=(f*w-h*x+u*m)*K,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+i,f*l-r*o,0,c*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,f=o+o,h=a+a,u=s*c,p=s*f,_=s*h,y=o*f,v=o*h,d=a*h,m=l*c,x=l*f,M=l*h,w=i.x,E=i.y,g=i.z;return r[0]=(1-(y+d))*w,r[1]=(p+M)*w,r[2]=(_-x)*w,r[3]=0,r[4]=(p-M)*E,r[5]=(1-(u+d))*E,r[6]=(v+m)*E,r[7]=0,r[8]=(_+x)*g,r[9]=(v-m)*g,r[10]=(1-(u+y))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Ds.set(r[0],r[1],r[2]).length();const a=Ds.set(r[4],r[5],r[6]).length(),l=Ds.set(r[8],r[9],r[10]).length();s<0&&(o=-o),wi.copy(this);const c=1/o,f=1/a,h=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=f,wi.elements[5]*=f,wi.elements[6]*=f,wi.elements[8]*=h,wi.elements[9]*=h,wi.elements[10]*=h,n.setFromRotationMatrix(wi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Ii,l=!1){const c=this.elements,f=2*s/(n-e),h=2*s/(i-r),u=(n+e)/(n-e),p=(i+r)/(i-r);let _,y;if(l)_=s/(o-s),y=o*s/(o-s);else if(a===Ii)_=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Ka)_=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ii,l=!1){const c=this.elements,f=2/(n-e),h=2/(i-r),u=-(n+e)/(n-e),p=-(i+r)/(i-r);let _,y;if(l)_=1/(o-s),y=o/(o-s);else if(a===Ii)_=-2/(o-s),y=-(o+s)/(o-s);else if(a===Ka)_=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};xu.prototype.isMatrix4=!0;let Mt=xu;const Ds=new $,wi=new Mt,w1=new $(0,0,0),E1=new $(1,1,1),dr=new $,Cl=new $,jn=new $,B0=new Mt,H0=new As;class Wr{constructor(e=0,n=0,i=0,r=Wr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],f=r[9],h=r[2],u=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return B0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(B0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return H0.setFromEuler(this),this.setFromQuaternion(H0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wr.DEFAULT_ORDER="XYZ";class tm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let T1=0;const G0=new $,Is=new As,qi=new Mt,Pl=new $,Yo=new $,A1=new $,b1=new As,V0=new $(1,0,0),W0=new $(0,1,0),X0=new $(0,0,1),Y0={type:"added"},R1={type:"removed"},Ns={type:"childadded",child:null},Tf={type:"childremoved",child:null};class en extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const e=new $,n=new Wr,i=new As,r=new $(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new tt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=en.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Is.setFromAxisAngle(e,n),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,n){return Is.setFromAxisAngle(e,n),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(V0,e)}rotateY(e){return this.rotateOnAxis(W0,e)}rotateZ(e){return this.rotateOnAxis(X0,e)}translateOnAxis(e,n){return G0.copy(e).applyQuaternion(this.quaternion),this.position.add(G0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(V0,e)}translateY(e){return this.translateOnAxis(W0,e)}translateZ(e){return this.translateOnAxis(X0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Pl.copy(e):Pl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Yo,Pl,this.up):qi.lookAt(Pl,Yo,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),Is.setFromRotationMatrix(qi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Y0),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(R1),Tf.child=e,this.dispatchEvent(Tf),Tf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Y0),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,e,A1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,b1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}en.DEFAULT_UP=new $(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class dn extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const C1={type:"move"};class Af{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const v=n.getJointPose(y,i),d=this._getHandJoint(c,y);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new dn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Ix={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},Ll={h:0,s:0,l:0};function bf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ge{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ut.workingColorSpace){return this.r=e,this.g=n,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ut.workingColorSpace){if(e=m1(e,1),n=dt(n,0,1),i=dt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=bf(o,s,e+1/3),this.g=bf(o,s,e),this.b=bf(o,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,n=Vn){function i(s){s!==void 0&&parseFloat(s)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Vn){const i=Ix[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=vo(e.r),this.g=vo(e.g),this.b=vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vn){return ut.workingToColorSpace(En.copy(this),e),Math.round(dt(En.r*255,0,255))*65536+Math.round(dt(En.g*255,0,255))*256+Math.round(dt(En.b*255,0,255))}getHexString(e=Vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ut.workingColorSpace){ut.workingToColorSpace(En.copy(this),n);const i=En.r,r=En.g,s=En.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=ut.workingColorSpace){return ut.workingToColorSpace(En.copy(this),n),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Vn){ut.workingToColorSpace(En.copy(this),e);const n=En.r,i=En.g,r=En.b;return e!==Vn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(hr),this.setHSL(hr.h+e,hr.s+n,hr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(hr),e.getHSL(Ll);const i=yf(hr.h,Ll.h,n),r=yf(hr.s,Ll.s,n),s=yf(hr.l,Ll.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new Ge;Ge.NAMES=Ix;class nm{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=n}clone(){return new nm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class im extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wr,this.environmentIntensity=1,this.environmentRotation=new Wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Ei=new $,$i=new $,Rf=new $,Ki=new $,Us=new $,Fs=new $,q0=new $,Cf=new $,Pf=new $,Lf=new $,Df=new Ft,If=new Ft,Nf=new Ft;class pi{constructor(e=new $,n=new $,i=new $){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Ei.subVectors(e,n),r.cross(Ei);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Ei.subVectors(r,n),$i.subVectors(i,n),Rf.subVectors(e,n);const o=Ei.dot(Ei),a=Ei.dot($i),l=Ei.dot(Rf),c=$i.dot($i),f=$i.dot(Rf),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const u=1/h,p=(c*l-a*f)*u,_=(o*f-a*l)*u;return s.set(1-p-_,_,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Df.setScalar(0),If.setScalar(0),Nf.setScalar(0),Df.fromBufferAttribute(e,n),If.fromBufferAttribute(e,i),Nf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Df,s.x),o.addScaledVector(If,s.y),o.addScaledVector(Nf,s.z),o}static isFrontFacing(e,n,i,r){return Ei.subVectors(i,n),$i.subVectors(e,n),Ei.cross($i).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),Ei.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return pi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return pi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Us.subVectors(r,i),Fs.subVectors(s,i),Cf.subVectors(e,i);const l=Us.dot(Cf),c=Fs.dot(Cf);if(l<=0&&c<=0)return n.copy(i);Pf.subVectors(e,r);const f=Us.dot(Pf),h=Fs.dot(Pf);if(f>=0&&h<=f)return n.copy(r);const u=l*h-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),n.copy(i).addScaledVector(Us,o);Lf.subVectors(e,s);const p=Us.dot(Lf),_=Fs.dot(Lf);if(_>=0&&p<=_)return n.copy(s);const y=p*c-l*_;if(y<=0&&c>=0&&_<=0)return a=c/(c-_),n.copy(i).addScaledVector(Fs,a);const v=f*_-p*h;if(v<=0&&h-f>=0&&p-_>=0)return q0.subVectors(s,r),a=(h-f)/(h-f+(p-_)),n.copy(r).addScaledVector(q0,a);const d=1/(v+y+u);return o=y*d,a=u*d,n.copy(i).addScaledVector(Us,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zr{constructor(e=new $(1/0,1/0,1/0),n=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ti.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ti.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Ti.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ti):Ti.fromBufferAttribute(s,o),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Dl.copy(i.boundingBox)),Dl.applyMatrix4(e.matrixWorld),this.union(Dl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),Il.subVectors(this.max,qo),Os.subVectors(e.a,qo),zs.subVectors(e.b,qo),ks.subVectors(e.c,qo),pr.subVectors(zs,Os),mr.subVectors(ks,zs),es.subVectors(Os,ks);let n=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-es.z,es.y,pr.z,0,-pr.x,mr.z,0,-mr.x,es.z,0,-es.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-es.y,es.x,0];return!Uf(n,Os,zs,ks,Il)||(n=[1,0,0,0,1,0,0,0,1],!Uf(n,Os,zs,ks,Il))?!1:(Nl.crossVectors(pr,mr),n=[Nl.x,Nl.y,Nl.z],Uf(n,Os,zs,ks,Il))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zi=[new $,new $,new $,new $,new $,new $,new $,new $],Ti=new $,Dl=new Zr,Os=new $,zs=new $,ks=new $,pr=new $,mr=new $,es=new $,qo=new $,Il=new $,Nl=new $,ts=new $;function Uf(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){ts.fromArray(t,s);const a=r.x*Math.abs(ts.x)+r.y*Math.abs(ts.y)+r.z*Math.abs(ts.z),l=e.dot(ts),c=n.dot(ts),f=i.dot(ts);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const Jt=new $,Ul=new ke;let P1=0;class Qn extends Es{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Rx,this.updateRanges=[],this.gpuType=Li,this.version=0,this._normalizationScale=e!==void 0?Ou(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ul.fromBufferAttribute(this,n),Ul.applyMatrix3(e),this.setXY(n,Ul.x,Ul.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix3(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix4(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyNormalMatrix(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.transformDirection(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Px(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Lx(e,this.array)}}class Nx extends Qn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Ux extends Qn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class ht extends Qn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const L1=new Zr,$o=new $,Ff=new $;class bs{constructor(e=new $,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):L1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$o.subVectors(e,this.center);const n=$o.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector($o,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ff.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($o.copy(e.center).add(Ff)),this.expandByPoint($o.copy(e.center).sub(Ff))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let D1=0;const ui=new Mt,Of=new en,Bs=new $,ei=new Zr,Ko=new Zr,cn=new $;class $t extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(f1(e)?Ux:Nx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,n,i){return ui.makeTranslation(e,n,i),this.applyMatrix4(ui),this}scale(e,n,i){return ui.makeScale(e,n,i),this.applyMatrix4(ui),this}lookAt(e){return Of.lookAt(e),Of.updateMatrix(),this.applyMatrix4(Of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(ei.min,Ko.min),ei.expandByPoint(cn),cn.addVectors(ei.max,Ko.max),ei.expandByPoint(cn)):(ei.expandByPoint(Ko.min),ei.expandByPoint(Ko.max))}ei.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)cn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(cn));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)cn.fromBufferAttribute(a,c),l&&(Bs.fromBufferAttribute(e,c),cn.add(Bs)),r=Math.max(r,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new $,l[L]=new $;const f=new $,h=new $,u=new $,p=new ke,_=new ke,y=new ke,v=new $,d=new $;function m(L,A,F){c[L]=c[A]=c[F]=1,f.fromBufferAttribute(i,L),h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,F),p.fromBufferAttribute(s,L),_.fromBufferAttribute(s,A),y.fromBufferAttribute(s,F),h.sub(f),u.sub(f),_.sub(p),y.sub(p);const z=1/(_.x*y.y-y.x*_.y);isFinite(z)&&(v.copy(h).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(z),d.copy(u).multiplyScalar(_.x).addScaledVector(h,-y.x).multiplyScalar(z),a[L].add(v),a[A].add(v),a[F].add(v),l[L].add(d),l[A].add(d),l[F].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,A=x.length;L<A;++L){const F=x[L],z=F.start,B=F.count;for(let N=z,K=z+B;N<K;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const M=new $,w=new $,E=new $,g=new $;function S(L){E.fromBufferAttribute(r,L),g.copy(E);const A=a[L];M.copy(A),M.sub(E.multiplyScalar(E.dot(A))).normalize(),w.crossVectors(g,A);const z=w.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,z)}for(let L=0,A=i.count;L<A;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Qn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const r=new $,s=new $,o=new $,a=new $,l=new $,c=new $,f=new $,h=new $;if(e)for(let u=0,p=e.count;u<p;u+=3){const _=e.getX(u+0),y=e.getX(u+1),v=e.getX(u+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,y),o.fromBufferAttribute(n,v),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,v),a.add(f),l.add(f),c.add(f),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,p=n.count;u<p;u+=3)r.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)cn.fromBufferAttribute(e,n),cn.normalize(),e.setXYZ(n,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f);let p=0,_=0;for(let y=0,v=l.length;y<v;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*f;for(let d=0;d<f;d++)u[_++]=c[p++]}return new Qn(u,f,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new $t,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let f=0,h=c.length;f<h;f++){const u=c[f],p=e(u,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){const p=c[h];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(n))}const s=e.morphAttributes;for(const c in s){const f=[],h=s[c];for(let u=0,p=h.length;u<p;u++)f.push(h[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class I1{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Rx,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=$0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=$0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function $0(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=Ts()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const Pn=new $;class fu{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Ou(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Pn.fromBufferAttribute(this,n),Pn.applyMatrix4(e),this.setXYZ(n,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Pn.fromBufferAttribute(this,n),Pn.applyNormalMatrix(e),this.setXYZ(n,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Pn.fromBufferAttribute(this,n),Pn.transformDirection(e),this.setXYZ(n,Pn.x,Pn.y,Pn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){uu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new Qn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new fu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){uu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Px(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Lx(e,this.data.array)}}const zf=new $,N1=new $,U1=new tt;class Mr{constructor(e=new $(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=zf.subVectors(i,n).cross(N1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(zf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||U1.getNormalMatrix(e),r=this.coplanarPoint(zf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let F1=0;class Qr extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=ba,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mx,this.blendDst=gx,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=s1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_f,this.stencilZFail=_f,this.stencilZPass=_f,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Ke(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ke(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Mr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Fx extends Qr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Hs;const Zo=new $,Gs=new $,Vs=new $,Ws=new ke,Qo=new ke,Ox=new Mt,Fl=new $,Jo=new $,Ol=new $,K0=new ke,kf=new ke,Z0=new ke;class O1 extends en{constructor(e=new Fx){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new $t;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new I1(n,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new fu(i,3,0,!1)),Hs.setAttribute("uv",new fu(i,2,3,!1))}this.geometry=Hs,this.material=e,this.center=new ke(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Ox.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Vs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;zl(Fl.set(-.5,-.5,0),Vs,o,Gs,r,s),zl(Jo.set(.5,-.5,0),Vs,o,Gs,r,s),zl(Ol.set(.5,.5,0),Vs,o,Gs,r,s),K0.set(0,0),kf.set(1,0),Z0.set(1,1);let a=e.ray.intersectTriangle(Fl,Jo,Ol,!1,Zo);if(a===null&&(zl(Jo.set(-.5,.5,0),Vs,o,Gs,r,s),kf.set(0,1),a=e.ray.intersectTriangle(Fl,Ol,Jo,!1,Zo),a===null))return;const l=e.ray.origin.distanceTo(Zo);l<e.near||l>e.far||n.push({distance:l,point:Zo.clone(),uv:pi.getInterpolation(Zo,Fl,Jo,Ol,K0,kf,Z0,new ke),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function zl(t,e,n,i,r,s){Ws.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(Qo.x=s*Ws.x-r*Ws.y,Qo.y=r*Ws.x+s*Ws.y):Qo.copy(Ws),t.copy(e),t.x+=Qo.x,t.y+=Qo.y,t.applyMatrix4(Ox)}const Qi=new $,Bf=new $,kl=new $,Bl=new $;class zu{constructor(e=new $,n=new $(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Qi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,n),Qi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Bf.copy(e).add(n).multiplyScalar(.5),kl.copy(n).sub(e).normalize(),Bl.copy(this.origin).sub(Bf);const s=e.distanceTo(n)*.5,o=-this.direction.dot(kl),a=Bl.dot(this.direction),l=-Bl.dot(kl),c=Bl.lengthSq(),f=Math.abs(1-o*o);let h,u,p,_;if(f>0)if(h=o*l-a,u=o*a-l,_=s*f,h>=0)if(u>=-_)if(u<=_){const y=1/f;h*=y,u*=y,p=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;else u<=-_?(h=Math.max(0,-(-o*s+a)),u=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c):u<=_?(h=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(h=Math.max(0,-(o*s+a)),u=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c);else u=o>0?-s:s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Bf).addScaledVector(kl,u),p}intersectSphere(e,n){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);const i=Qi.dot(this.direction),r=Qi.dot(Qi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,h=e.x-o.x,u=e.y-o.y,p=e.z-o.z,_=n.x-o.x,y=n.y-o.y,v=n.z-o.z,d=i.x-o.x,m=i.y-o.y,x=i.z-o.z,M=Math.abs(l),w=Math.abs(c),E=Math.abs(f);let g,S,L,A,F,z,B,N,K,te,O,k;if(M>=w&&M>=E?(L=l,z=h,K=_,k=d,l>=0?(g=c,S=f,A=u,F=p,B=y,N=v,te=m,O=x):(g=f,S=c,A=p,F=u,B=v,N=y,te=x,O=m)):w>=E?(L=c,z=u,K=y,k=m,c>=0?(g=f,S=l,A=p,F=h,B=v,N=_,te=x,O=d):(g=l,S=f,A=h,F=p,B=_,N=v,te=d,O=x)):(L=f,z=p,K=v,k=x,f>=0?(g=l,S=c,A=h,F=u,B=_,N=y,te=d,O=m):(g=c,S=l,A=u,F=h,B=y,N=_,te=m,O=d)),L===0)return null;const H=g/L,Q=S/L,V=1/L,de=A-H*z,Te=F-Q*z,j=B-H*K,ce=N-Q*K,ve=te-H*k,ge=O-Q*k,_e=ve*ce-ge*j,Re=de*ge-Te*ve,Ue=j*Te-ce*de;if(r){if(_e<0||Re<0||Ue<0)return null}else if((_e<0||Re<0||Ue<0)&&(_e>0||Re>0||Ue>0))return null;const Ie=_e+Re+Ue;if(Ie===0)return null;const Ve=V*(_e*z+Re*K+Ue*k);return(Ie>0?Ve<0:Ve>0)?null:this.at(Ve/Ie,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xr extends Qr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wr,this.combine=vx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Q0=new Mt,ns=new zu,Hl=new bs,J0=new $,Gl=new $,Vl=new $,Wl=new $,Hf=new $,Xl=new $,j0=new $,Yl=new $;class Ne extends en{constructor(e=new $t,n=new Xr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Xl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=a[l],h=s[l];f!==0&&(Hf.fromBufferAttribute(h,e),o?Xl.addScaledVector(Hf,f):Xl.addScaledVector(Hf.sub(n),f))}n.add(Xl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(s),ns.copy(e.ray).recast(e.near),!(Hl.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Hl,J0)===null||ns.origin.distanceToSquared(J0)>(e.far-e.near)**2))&&(Q0.copy(s).invert(),ns.copy(e.ray).applyMatrix4(Q0),!(i.boundingBox!==null&&ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ns)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=u.length;_<y;_++){const v=u[_],d=o[v.materialIndex],m=Math.max(v.start,p.start),x=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let M=m,w=x;M<w;M+=3){const E=a.getX(M),g=a.getX(M+1),S=a.getX(M+2);r=ql(this,d,e,i,c,f,h,E,g,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const _=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let v=_,d=y;v<d;v+=3){const m=a.getX(v),x=a.getX(v+1),M=a.getX(v+2);r=ql(this,o,e,i,c,f,h,m,x,M),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,y=u.length;_<y;_++){const v=u[_],d=o[v.materialIndex],m=Math.max(v.start,p.start),x=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let M=m,w=x;M<w;M+=3){const E=M,g=M+1,S=M+2;r=ql(this,d,e,i,c,f,h,E,g,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const _=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let v=_,d=y;v<d;v+=3){const m=v,x=v+1,M=v+2;r=ql(this,o,e,i,c,f,h,m,x,M),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function z1(t,e,n,i,r,s,o,a){let l;if(e.side===bn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===xs,a),l===null)return null;Yl.copy(a),Yl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Yl);return c<n.near||c>n.far?null:{distance:c,point:Yl.clone(),object:t}}function ql(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,Gl),t.getVertexPosition(l,Vl),t.getVertexPosition(c,Wl);const f=z1(t,e,n,i,Gl,Vl,Wl,j0);if(f){const h=new $;pi.getBarycoord(j0,Gl,Vl,Wl,h),r&&(f.uv=pi.getInterpolatedAttribute(r,a,l,c,h,new ke)),s&&(f.uv1=pi.getInterpolatedAttribute(s,a,l,c,h,new ke)),o&&(f.normal=pi.getInterpolatedAttribute(o,a,l,c,h,new $),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new $,materialIndex:0};pi.getNormal(Gl,Vl,Wl,u.normal),f.face=u,f.barycoord=h}return f}class rm extends Rn{constructor(e=null,n=1,i=1,r,s,o,a,l,c=vn,f=vn,h,u){super(null,o,a,l,c,f,r,s,h,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class eg extends Qn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Xs=new Mt,tg=new Mt,$l=[],ng=new Zr,k1=new Mt,jo=new Ne,ea=new bs;class Kl extends Ne{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new eg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,k1)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Zr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Xs),ng.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(ng)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new bs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Xs),ea.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(ea)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(i),e.ray.intersectsSphere(ea)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Xs),tg.multiplyMatrices(i,Xs),jo.matrixWorld=tg,jo.raycast(e,$l);for(let o=0,a=$l.length;o<a;o++){const l=$l[o];l.instanceId=s,l.object=this,n.push(l)}$l.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new eg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new rm(new Float32Array(r*this.count),r,this.count,Zp,Li));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const is=new bs,B1=new ke(.5,.5),Zl=new $;class Za{constructor(e=new Mr,n=new Mr,i=new Mr,r=new Mr,s=new Mr,o=new Mr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ii,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],h=s[5],u=s[6],p=s[7],_=s[8],y=s[9],v=s[10],d=s[11],m=s[12],x=s[13],M=s[14],w=s[15];if(r[0].setComponents(c-o,p-f,d-_,w-m).normalize(),r[1].setComponents(c+o,p+f,d+_,w+m).normalize(),r[2].setComponents(c+a,p+h,d+y,w+x).normalize(),r[3].setComponents(c-a,p-h,d-y,w-x).normalize(),i)r[4].setComponents(l,u,v,M).normalize(),r[5].setComponents(c-l,p-u,d-v,w-M).normalize();else if(r[4].setComponents(c-l,p-u,d-v,w-M).normalize(),n===Ii)r[5].setComponents(c+l,p+u,d+v,w+M).normalize();else if(n===Ka)r[5].setComponents(l,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);const n=B1.distanceTo(e.center);return is.radius=.7071067811865476+n,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Zl.x=r.normal.x>0?e.max.x:e.min.x,Zl.y=r.normal.y>0?e.max.y:e.min.y,Zl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Zl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ig=new Mt;class sm{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];ig.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Za),i[r].setFromProjectionMatrix(ig,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Za),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new sm().copy(this)}}class om extends Qr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const du=new $,hu=new $,rg=new Mt,ta=new zu,Ql=new bs,Gf=new $,sg=new $;class zx extends en{constructor(e=new $t,n=new om){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)du.fromBufferAttribute(n,r-1),hu.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=du.distanceTo(hu);e.setAttribute("lineDistance",new ht(i,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(r),Ql.radius+=s,e.ray.intersectsSphere(Ql)===!1)return;rg.copy(r).invert(),ta.copy(e.ray).applyMatrix4(rg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){const p=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let y=p,v=_-1;y<v;y+=c){const d=f.getX(y),m=f.getX(y+1),x=Jl(this,e,ta,l,d,m,y);x&&n.push(x)}if(this.isLineLoop){const y=f.getX(_-1),v=f.getX(p),d=Jl(this,e,ta,l,y,v,_-1);d&&n.push(d)}}else{const p=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let y=p,v=_-1;y<v;y+=c){const d=Jl(this,e,ta,l,y,y+1,y);d&&n.push(d)}if(this.isLineLoop){const y=Jl(this,e,ta,l,_-1,p,_-1);y&&n.push(y)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Jl(t,e,n,i,r,s,o){const a=t.geometry.attributes.position;if(du.fromBufferAttribute(a,r),hu.fromBufferAttribute(a,s),n.distanceSqToSegment(du,hu,Gf,sg)>i)return;Gf.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(Gf);if(!(c<e.near||c>e.far))return{distance:c,point:sg.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}const og=new $,ag=new $;class H1 extends zx{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)og.fromBufferAttribute(n,r),ag.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+og.distanceTo(ag);e.setAttribute("lineDistance",new ht(i,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class G1 extends Qr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const lg=new Mt,Oh=new zu,jl=new bs,ec=new $;class V1 extends en{constructor(e=new $t,n=new G1){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jl.copy(i.boundingSphere),jl.applyMatrix4(r),jl.radius+=s,e.ray.intersectsSphere(jl)===!1)return;lg.copy(r).invert(),Oh.copy(e.ray).applyMatrix4(lg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=u,y=p;_<y;_++){const v=c.getX(_);ec.fromBufferAttribute(h,v),cg(ec,v,l,r,e,n,this)}}else{const u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=u,y=p;_<y;_++)ec.fromBufferAttribute(h,_),cg(ec,_,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function cg(t,e,n,i,r,s,o){const a=Oh.distanceSqToPoint(t);if(a<n){const l=new $;Oh.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class kx extends Rn{constructor(e=[],n=To,i,r,s,o,a,l,c,f){super(e,n,i,r,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bx extends Rn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bo extends Rn{constructor(e,n,i=Xi,r,s,o,a=vn,l=vn,c,f=Vr,h=1){if(f!==Vr&&f!==Cr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:h};super(u,r,s,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new em(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Hx extends bo{constructor(e,n=Xi,i=To,r,s,o=vn,a=vn,l,c=Vr){const f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,n,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Gx extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Tt extends $t{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],f=[],h=[];let u=0,p=0;_("z","y","x",-1,-1,i,n,e,o,s,0),_("z","y","x",1,-1,i,n,-e,o,s,1),_("x","z","y",1,1,e,i,n,r,o,2),_("x","z","y",1,-1,e,i,-n,r,o,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(h,2));function _(y,v,d,m,x,M,w,E,g,S,L){const A=M/g,F=w/S,z=M/2,B=w/2,N=E/2,K=g+1,te=S+1;let O=0,k=0;const H=new $;for(let Q=0;Q<te;Q++){const V=Q*F-B;for(let de=0;de<K;de++){const Te=de*A-z;H[y]=Te*m,H[v]=V*x,H[d]=N,c.push(H.x,H.y,H.z),H[y]=0,H[v]=0,H[d]=E>0?1:-1,f.push(H.x,H.y,H.z),h.push(de/g),h.push(1-Q/S),O+=1}}for(let Q=0;Q<S;Q++)for(let V=0;V<g;V++){const de=u+V+K*Q,Te=u+V+K*(Q+1),j=u+(V+1)+K*(Q+1),ce=u+(V+1)+K*Q;l.push(de,Te,ce),l.push(Te,j,ce),k+=6}a.addGroup(p,k,L),p+=k,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class pu extends $t{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],f=n/2,h=Math.PI/2*e,u=n,p=2*h+u,_=i*2+s,y=r+1,v=new $,d=new $;for(let m=0;m<=_;m++){let x=0,M=0,w=0,E=0;if(m<=i){const L=m/i,A=L*Math.PI/2;M=-f-e*Math.cos(A),w=e*Math.sin(A),E=-e*Math.cos(A),x=L*h}else if(m<=i+s){const L=(m-i)/s;M=-f+L*n,w=e,E=0,x=h+L*u}else{const L=(m-i-s)/i,A=L*Math.PI/2;M=f+e*Math.sin(A),w=e*Math.cos(A),E=e*Math.sin(A),x=h+u+L*h}const g=Math.max(0,Math.min(1,x/p));let S=0;m===0?S=.5/r:m===_&&(S=-.5/r);for(let L=0;L<=r;L++){const A=L/r,F=A*Math.PI*2,z=Math.sin(F),B=Math.cos(F);d.x=-w*B,d.y=M,d.z=w*z,a.push(d.x,d.y,d.z),v.set(-w*B,E,w*z),v.normalize(),l.push(v.x,v.y,v.z),c.push(A+S,g)}if(m>0){const L=(m-1)*y;for(let A=0;A<r;A++){const F=L+A,z=L+A+1,B=m*y+A,N=m*y+A+1;o.push(F,z,B),o.push(z,N,B)}}}this.setIndex(o),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class am extends $t{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],c=new $,f=new ke;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=n;h++,u+=3){const p=i+h/n*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[u]/e+1)/2,f.y=(o[u+1]/e+1)/2,l.push(f.x,f.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new am(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Wn extends $t{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],u=[],p=[];let _=0;const y=[],v=i/2;let d=0;m(),o===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(p,2));function m(){const M=new $,w=new $;let E=0;const g=(n-e)/i;for(let S=0;S<=s;S++){const L=[],A=S/s,F=A*(n-e)+e;for(let z=0;z<=r;z++){const B=z/r,N=B*l+a,K=Math.sin(N),te=Math.cos(N);w.x=F*K,w.y=-A*i+v,w.z=F*te,h.push(w.x,w.y,w.z),M.set(K,g,te).normalize(),u.push(M.x,M.y,M.z),p.push(B,1-A),L.push(_++)}y.push(L)}for(let S=0;S<r;S++)for(let L=0;L<s;L++){const A=y[L][S],F=y[L+1][S],z=y[L+1][S+1],B=y[L][S+1];(e>0||L!==0)&&(f.push(A,F,B),E+=3),(n>0||L!==s-1)&&(f.push(F,z,B),E+=3)}c.addGroup(d,E,0),d+=E}function x(M){const w=_,E=new ke,g=new $;let S=0;const L=M===!0?e:n,A=M===!0?1:-1;for(let z=1;z<=r;z++)h.push(0,v*A,0),u.push(0,A,0),p.push(.5,.5),_++;const F=_;for(let z=0;z<=r;z++){const N=z/r*l+a,K=Math.cos(N),te=Math.sin(N);g.x=L*te,g.y=v*A,g.z=L*K,h.push(g.x,g.y,g.z),u.push(0,A,0),E.x=K*.5+.5,E.y=te*.5*A+.5,p.push(E.x,E.y),_++}for(let z=0;z<r;z++){const B=w+z,N=F+z;M===!0?f.push(N,N+1,B):f.push(N+1,N,B),S+=3}c.addGroup(d,S,M===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ra extends Wn{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ra(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ku extends $t{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),f(),this.setAttribute("position",new ht(s,3)),this.setAttribute("normal",new ht(s.slice(),3)),this.setAttribute("uv",new ht(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const x=new $,M=new $,w=new $;for(let E=0;E<n.length;E+=3)p(n[E+0],x),p(n[E+1],M),p(n[E+2],w),l(x,M,w,m)}function l(m,x,M,w){const E=w+1,g=[];for(let S=0;S<=E;S++){g[S]=[];const L=m.clone().lerp(M,S/E),A=x.clone().lerp(M,S/E),F=E-S;for(let z=0;z<=F;z++)z===0&&S===E?g[S][z]=L:g[S][z]=L.clone().lerp(A,z/F)}for(let S=0;S<E;S++)for(let L=0;L<2*(E-S)-1;L++){const A=Math.floor(L/2);L%2===0?(u(g[S][A+1]),u(g[S+1][A]),u(g[S][A])):(u(g[S][A+1]),u(g[S+1][A+1]),u(g[S+1][A]))}}function c(m){const x=new $;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(m),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function f(){const m=new $;for(let x=0;x<s.length;x+=3){m.x=s[x+0],m.y=s[x+1],m.z=s[x+2];const M=v(m)/2/Math.PI+.5,w=d(m)/Math.PI+.5;o.push(M,1-w)}_(),h()}function h(){for(let m=0;m<o.length;m+=6){const x=o[m+0],M=o[m+2],w=o[m+4],E=Math.max(x,M,w),g=Math.min(x,M,w);E>.9&&g<.1&&(x<.2&&(o[m+0]+=1),M<.2&&(o[m+2]+=1),w<.2&&(o[m+4]+=1))}}function u(m){s.push(m.x,m.y,m.z)}function p(m,x){const M=m*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function _(){const m=new $,x=new $,M=new $,w=new $,E=new ke,g=new ke,S=new ke;for(let L=0,A=0;L<s.length;L+=9,A+=6){m.set(s[L+0],s[L+1],s[L+2]),x.set(s[L+3],s[L+4],s[L+5]),M.set(s[L+6],s[L+7],s[L+8]),E.set(o[A+0],o[A+1]),g.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),w.copy(m).add(x).add(M).divideScalar(3);const F=v(w);y(E,A+0,m,F),y(g,A+2,x,F),y(S,A+4,M,F)}}function y(m,x,M,w){w<0&&m.x===1&&(o[x]=m.x-1),M.x===0&&M.z===0&&(o[x]=w/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function d(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ku(e.vertices,e.indices,e.radius,e.detail)}}class lm extends ku{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new lm(e.radius,e.detail)}}class mu extends ku{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new mu(e.radius,e.detail)}}class Pr extends $t{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,f=l+1,h=e/a,u=n/l,p=[],_=[],y=[],v=[];for(let d=0;d<f;d++){const m=d*u-o;for(let x=0;x<c;x++){const M=x*h-s;_.push(M,-m,0),y.push(0,0,1),v.push(x/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<a;m++){const x=m+c*d,M=m+c*(d+1),w=m+1+c*(d+1),E=m+1+c*d;p.push(x,M,E),p.push(M,w,E)}this.setIndex(p),this.setAttribute("position",new ht(_,3)),this.setAttribute("normal",new ht(y,3)),this.setAttribute("uv",new ht(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Qa extends $t{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],f=[];let h=e;const u=(n-e)/r,p=new $,_=new ke;for(let y=0;y<=r;y++){for(let v=0;v<=i;v++){const d=s+v/i*o;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/n+1)/2,_.y=(p.y/n+1)/2,f.push(_.x,_.y)}h+=u}for(let y=0;y<r;y++){const v=y*(i+1);for(let d=0;d<i;d++){const m=d+v,x=m,M=m+i+1,w=m+i+2,E=m+1;a.push(x,M,E),a.push(M,w,E)}}this.setIndex(a),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class gi extends $t{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const f=[],h=new $,u=new $,p=[],_=[],y=[],v=[];for(let d=0;d<=i;d++){const m=[],x=d/i,M=o+x*a,w=e*Math.cos(M),E=Math.sqrt(e*e-w*w);let g=0;d===0&&o===0?g=.5/n:d===i&&l===Math.PI&&(g=-.5/n);for(let S=0;S<=n;S++){const L=S/n,A=r+L*s;h.x=-E*Math.cos(A),h.y=w,h.z=E*Math.sin(A),_.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),v.push(L+g,1-x),m.push(c++)}f.push(m)}for(let d=0;d<i;d++)for(let m=0;m<n;m++){const x=f[d][m+1],M=f[d][m],w=f[d+1][m],E=f[d+1][m+1];(d!==0||o>0)&&p.push(x,M,E),(d!==i-1||l<Math.PI)&&p.push(M,w,E)}this.setIndex(p),this.setAttribute("position",new ht(_,3)),this.setAttribute("normal",new ht(y,3)),this.setAttribute("uv",new ht(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class cm extends $t{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],f=[],h=[],u=new $,p=new $,_=new $;for(let y=0;y<=i;y++){const v=o+y/i*a;for(let d=0;d<=r;d++){const m=d/r*s;p.x=(e+n*Math.cos(v))*Math.cos(m),p.y=(e+n*Math.cos(v))*Math.sin(m),p.z=n*Math.sin(v),c.push(p.x,p.y,p.z),u.x=e*Math.cos(m),u.y=e*Math.sin(m),_.subVectors(p,u).normalize(),f.push(_.x,_.y,_.z),h.push(d/r),h.push(y/i)}}for(let y=1;y<=i;y++)for(let v=1;v<=r;v++){const d=(r+1)*y+v-1,m=(r+1)*(y-1)+v-1,x=(r+1)*(y-1)+v,M=(r+1)*y+v;l.push(d,m,M),l.push(m,x,M)}this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cm(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ro(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(ug(r))r.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(ug(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Dn(t){const e={};for(let n=0;n<t.length;n++){const i=Ro(t[n]);for(const r in i)e[r]=i[r]}return e}function ug(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function W1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Vx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const Ja={clone:Ro,merge:Dn};var X1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends Qr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X1,this.fragmentShader=Y1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ro(e.uniforms),this.uniformsGroups=W1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(r.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(r.value);break;case"v3":this.uniforms[i].value=new $().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Mt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Wx extends Un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ct extends Qr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class q1 extends Qr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $1 extends Qr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class um extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class Xx extends um{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Vf=new Mt,fg=new $,dg=new $;class Yx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Za,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;fg.setFromMatrixPosition(e.matrixWorld),n.position.copy(fg),dg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(dg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Vf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Vf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Ka||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),n.multiply(Vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const tc=new $,nc=new As,zi=new $;class qx extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tc,nc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,nc,zi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(tc,nc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tc,nc,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const gr=new $,hg=new ke,pg=new ke;class ni extends qx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Fh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fh*2*Math.atan(Math.tan(xf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,n){return this.getViewBounds(e,hg,pg),n.subVectors(pg,hg)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(xf*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class K1 extends Yx{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0}}class pa extends um{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new K1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class fm extends qx{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Z1 extends Yx{constructor(){super(new fm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zh extends um{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Z1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Ys=-90,qs=1;class kh extends en{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ni(Ys,qs,e,n);r.layers=this.layers,this.add(r);const s=new ni(Ys,qs,e,n);s.layers=this.layers,this.add(s);const o=new ni(Ys,qs,e,n);o.layers=this.layers,this.add(o);const a=new ni(Ys,qs,e,n);a.layers=this.layers,this.add(a);const l=new ni(Ys,qs,e,n);l.layers=this.layers,this.add(l);const c=new ni(Ys,qs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(h,u,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Q1 extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class J1{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=j1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function j1(){this._document.hidden===!1&&this.reset()}const mg=new Mt;class ew{constructor(e,n,i=0,r=1/0){this.ray=new zu(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new tm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):xt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return mg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mg),this}intersectObject(e,n=!0,i=[]){return Bh(e,this,i,n),i.sort(gg),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Bh(e[r],this,i,n);return i.sort(gg),i}}function gg(t,e){return t.distance-e.distance}function Bh(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const s=t.children;for(let o=0,a=s.length;o<a;o++)Bh(s[o],e,n,!0)}}function vg(t,e,n,i){const r=tw(i);switch(n){case wx:return t*e;case Zp:return t*e/r.components*r.byteLength;case Qp:return t*e/r.components*r.byteLength;case Ms:return t*e*2/r.components*r.byteLength;case Jp:return t*e*2/r.components*r.byteLength;case Ex:return t*e*3/r.components*r.byteLength;case Di:return t*e*4/r.components*r.byteLength;case jp:return t*e*4/r.components*r.byteLength;case Ac:case bc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Rc:case Cc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case oh:case lh:return Math.max(t,16)*Math.max(e,8)/4;case sh:case ah:return Math.max(t,8)*Math.max(e,8)/2;case ch:case uh:case dh:case hh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case fh:case su:case ph:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case mh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case vh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case _h:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case xh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case yh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case wh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Th:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case bh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Ch:case Ph:case Lh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Dh:case Ih:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ou:case Nh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function tw(t){switch(t){case ii:case xx:return{byteLength:1,components:1};case $a:case yx:case On:return{byteLength:2,components:1};case $p:case Kp:return{byteLength:2,components:4};case Xi:case qp:case Li:return{byteLength:4,components:1};case Mx:case Sx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bp}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $x(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function nw(t){const e=new WeakMap;function n(a,l){const c=a.array,f=a.usage,h=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,f),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const f=l.array,h=l.updateRanges;if(t.bindBuffer(c,a),h.length===0)t.bufferSubData(c,0,f);else{h.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<h.length;p++){const _=h[u],y=h[p];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++u,h[u]=y)}h.length=u+1;for(let p=0,_=h.length;p<_;p++){const y=h[p];t.bufferSubData(c,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var iw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rw=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,sw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ow=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cw=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,uw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fw=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,dw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mw=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gw=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,vw=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,_w=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,xw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ww=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ew=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Aw=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,bw=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Rw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Iw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Uw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fw=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ow=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ww=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yw=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,$w=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Kw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zw=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jw=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,eE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,iE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,sE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,dE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gE=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_E=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,xE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ME=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,SE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,EE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,TE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,AE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,RE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,CE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,PE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,LE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,DE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,NE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,UE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,FE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,OE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,kE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,BE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,HE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,GE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,VE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,WE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,XE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,YE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$E=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,KE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ZE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,QE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,JE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,eT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,uT=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,fT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,dT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,vT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_T=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,MT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ST=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ET=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,TT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,AT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,bT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,LT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,DT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,IT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,NT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,UT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nt={alphahash_fragment:iw,alphahash_pars_fragment:rw,alphamap_fragment:sw,alphamap_pars_fragment:ow,alphatest_fragment:aw,alphatest_pars_fragment:lw,aomap_fragment:cw,aomap_pars_fragment:uw,batching_pars_vertex:fw,batching_vertex:dw,begin_vertex:hw,beginnormal_vertex:pw,bsdfs:mw,iridescence_fragment:gw,bumpmap_pars_fragment:vw,clipping_planes_fragment:_w,clipping_planes_pars_fragment:xw,clipping_planes_pars_vertex:yw,clipping_planes_vertex:Mw,color_fragment:Sw,color_pars_fragment:ww,color_pars_vertex:Ew,color_vertex:Tw,common:Aw,defaultnormal_vertex:bw,displacementmap_pars_vertex:Rw,displacementmap_vertex:Cw,emissivemap_fragment:Pw,emissivemap_pars_fragment:Lw,colorspace_fragment:Dw,colorspace_pars_fragment:Iw,envmap_fragment:Nw,envmap_common_pars_fragment:Uw,envmap_pars_fragment:Fw,envmap_pars_vertex:Ow,envmap_physical_pars_fragment:$w,envmap_vertex:zw,fog_vertex:kw,fog_pars_vertex:Bw,fog_fragment:Hw,fog_pars_fragment:Gw,gradientmap_pars_fragment:Vw,lightmap_pars_fragment:Ww,lights_lambert_fragment:Xw,lights_lambert_pars_fragment:Yw,lights_pars_begin:qw,lights_toon_fragment:Kw,lights_toon_pars_fragment:Zw,lights_phong_fragment:Qw,lights_phong_pars_fragment:Jw,lights_physical_fragment:jw,lights_physical_pars_fragment:eE,lights_fragment_begin:tE,lights_fragment_maps:nE,lights_fragment_end:iE,lightprobes_pars_fragment:rE,logdepthbuf_fragment:sE,logdepthbuf_pars_fragment:oE,logdepthbuf_pars_vertex:aE,logdepthbuf_vertex:lE,map_fragment:cE,map_pars_fragment:uE,map_particle_fragment:fE,map_particle_pars_fragment:dE,metalnessmap_fragment:hE,metalnessmap_pars_fragment:pE,morphinstance_vertex:mE,morphcolor_vertex:gE,morphnormal_vertex:vE,morphtarget_pars_vertex:_E,morphtarget_vertex:xE,normal_fragment_begin:yE,normal_fragment_maps:ME,normal_pars_fragment:SE,normal_pars_vertex:wE,normal_vertex:EE,normalmap_pars_fragment:TE,clearcoat_normal_fragment_begin:AE,clearcoat_normal_fragment_maps:bE,clearcoat_pars_fragment:RE,iridescence_pars_fragment:CE,opaque_fragment:PE,packing:LE,premultiplied_alpha_fragment:DE,project_vertex:IE,dithering_fragment:NE,dithering_pars_fragment:UE,roughnessmap_fragment:FE,roughnessmap_pars_fragment:OE,shadowmap_pars_fragment:zE,shadowmap_pars_vertex:kE,shadowmap_vertex:BE,shadowmask_pars_fragment:HE,skinbase_vertex:GE,skinning_pars_vertex:VE,skinning_vertex:WE,skinnormal_vertex:XE,specularmap_fragment:YE,specularmap_pars_fragment:qE,tonemapping_fragment:$E,tonemapping_pars_fragment:KE,transmission_fragment:ZE,transmission_pars_fragment:QE,uv_pars_fragment:JE,uv_pars_vertex:jE,uv_vertex:eT,worldpos_vertex:tT,background_vert:nT,background_frag:iT,backgroundCube_vert:rT,backgroundCube_frag:sT,cube_vert:oT,cube_frag:aT,depth_vert:lT,depth_frag:cT,distance_vert:uT,distance_frag:fT,equirect_vert:dT,equirect_frag:hT,linedashed_vert:pT,linedashed_frag:mT,meshbasic_vert:gT,meshbasic_frag:vT,meshlambert_vert:_T,meshlambert_frag:xT,meshmatcap_vert:yT,meshmatcap_frag:MT,meshnormal_vert:ST,meshnormal_frag:wT,meshphong_vert:ET,meshphong_frag:TT,meshphysical_vert:AT,meshphysical_frag:bT,meshtoon_vert:RT,meshtoon_frag:CT,points_vert:PT,points_frag:LT,shadow_vert:DT,shadow_frag:IT,sprite_vert:NT,sprite_frag:UT},Le={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Hi={basic:{uniforms:Dn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Dn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Dn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Dn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Dn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ge(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Dn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Dn([Le.points,Le.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Dn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Dn([Le.common,Le.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Dn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Dn([Le.sprite,Le.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Dn([Le.common,Le.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Dn([Le.lights,Le.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Hi.physical={uniforms:Dn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const ic={r:0,b:0,g:0},FT=new Mt,Kx=new tt;Kx.set(-1,0,0,0,1,0,0,0,1);function OT(t,e,n,i,r,s){const o=new Ge(0);let a=r===!0?0:1,l,c,f=null,h=0,u=null;function p(m){let x=m.isScene===!0?m.background:null;if(x&&x.isTexture){const M=m.backgroundBlurriness>0;x=e.get(x,M)}return x}function _(m){let x=!1;const M=p(m);M===null?v(o,a):M&&M.isColor&&(v(M,1),x=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(m,x){const M=p(x);M&&M.isCubeTexture?(c===void 0&&(c=new Ne(new Tt(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Ro(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(FT.makeRotationFromEuler(x.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kx),c.material.toneMapped=ut.getTransfer(M.colorSpace)!==wt,(f!==M||h!==M.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,f=M,h=M.version,u=t.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ne(new Pr(2,2),new Un({name:"BackgroundMaterial",uniforms:Ro(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ut.getTransfer(M.colorSpace)!==wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,f=M,h=M.version,u=t.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,x){m.getRGB(ic,Vx(t)),n.buffers.color.setClear(ic.r,ic.g,ic.b,x,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,x=1){o.set(m),a=x,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,v(o,a)},render:_,addToRenderList:y,dispose:d}}function zT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(F,z,B,N,K){let te=!1;const O=h(F,N,B,z);s!==O&&(s=O,c(s.object)),te=p(F,N,B,K),te&&_(F,N,B,K),K!==null&&e.update(K,t.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,M(F,z,B,N),K!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return t.createVertexArray()}function c(F){return t.bindVertexArray(F)}function f(F){return t.deleteVertexArray(F)}function h(F,z,B,N){const K=N.wireframe===!0;let te=i[z.id];te===void 0&&(te={},i[z.id]=te);const O=F.isInstancedMesh===!0?F.id:0;let k=te[O];k===void 0&&(k={},te[O]=k);let H=k[B.id];H===void 0&&(H={},k[B.id]=H);let Q=H[K];return Q===void 0&&(Q=u(l()),H[K]=Q),Q}function u(F){const z=[],B=[],N=[];for(let K=0;K<n;K++)z[K]=0,B[K]=0,N[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:B,attributeDivisors:N,object:F,attributes:{},index:null}}function p(F,z,B,N){const K=s.attributes,te=z.attributes;let O=0;const k=B.getAttributes();for(const H in k)if(k[H].location>=0){const V=K[H];let de=te[H];if(de===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(de=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(de=F.instanceColor)),V===void 0||V.attribute!==de||de&&V.data!==de.data)return!0;O++}return s.attributesNum!==O||s.index!==N}function _(F,z,B,N){const K={},te=z.attributes;let O=0;const k=B.getAttributes();for(const H in k)if(k[H].location>=0){let V=te[H];V===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(V=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(V=F.instanceColor));const de={};de.attribute=V,V&&V.data&&(de.data=V.data),K[H]=de,O++}s.attributes=K,s.attributesNum=O,s.index=N}function y(){const F=s.newAttributes;for(let z=0,B=F.length;z<B;z++)F[z]=0}function v(F){d(F,0)}function d(F,z){const B=s.newAttributes,N=s.enabledAttributes,K=s.attributeDivisors;B[F]=1,N[F]===0&&(t.enableVertexAttribArray(F),N[F]=1),K[F]!==z&&(t.vertexAttribDivisor(F,z),K[F]=z)}function m(){const F=s.newAttributes,z=s.enabledAttributes;for(let B=0,N=z.length;B<N;B++)z[B]!==F[B]&&(t.disableVertexAttribArray(B),z[B]=0)}function x(F,z,B,N,K,te,O){O===!0?t.vertexAttribIPointer(F,z,B,K,te):t.vertexAttribPointer(F,z,B,N,K,te)}function M(F,z,B,N){y();const K=N.attributes,te=B.getAttributes(),O=z.defaultAttributeValues;for(const k in te){const H=te[k];if(H.location>=0){let Q=K[k];if(Q===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor)),Q!==void 0){const V=Q.normalized,de=Q.itemSize,Te=e.get(Q);if(Te===void 0)continue;const j=Te.buffer,ce=Te.type,ve=Te.bytesPerElement,ge=ce===t.INT||ce===t.UNSIGNED_INT||Q.gpuType===qp;if(Q.isInterleavedBufferAttribute){const _e=Q.data,Re=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Ue=Q.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Ie=0;Ie<H.locationSize;Ie++)d(H.location+Ie,_e.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ie=0;Ie<H.locationSize;Ie++)v(H.location+Ie);t.bindBuffer(t.ARRAY_BUFFER,j);for(let Ie=0;Ie<H.locationSize;Ie++)x(H.location+Ie,de/H.locationSize,ce,V,Re*ve,(Ue+de/H.locationSize*Ie)*ve,ge)}else{if(Q.isInstancedBufferAttribute){for(let _e=0;_e<H.locationSize;_e++)d(H.location+_e,Q.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<H.locationSize;_e++)v(H.location+_e);t.bindBuffer(t.ARRAY_BUFFER,j);for(let _e=0;_e<H.locationSize;_e++)x(H.location+_e,de/H.locationSize,ce,V,de*ve,de/H.locationSize*_e*ve,ge)}}else if(O!==void 0){const V=O[k];if(V!==void 0)switch(V.length){case 2:t.vertexAttrib2fv(H.location,V);break;case 3:t.vertexAttrib3fv(H.location,V);break;case 4:t.vertexAttrib4fv(H.location,V);break;default:t.vertexAttrib1fv(H.location,V)}}}}m()}function w(){L();for(const F in i){const z=i[F];for(const B in z){const N=z[B];for(const K in N){const te=N[K];for(const O in te)f(te[O].object),delete te[O];delete N[K]}}delete i[F]}}function E(F){if(i[F.id]===void 0)return;const z=i[F.id];for(const B in z){const N=z[B];for(const K in N){const te=N[K];for(const O in te)f(te[O].object),delete te[O];delete N[K]}}delete i[F.id]}function g(F){for(const z in i){const B=i[z];for(const N in B){const K=B[N];if(K[F.id]===void 0)continue;const te=K[F.id];for(const O in te)f(te[O].object),delete te[O];delete K[F.id]}}}function S(F){for(const z in i){const B=i[z],N=F.isInstancedMesh===!0?F.id:0,K=B[N];if(K!==void 0){for(const te in K){const O=K[te];for(const k in O)f(O[k].object),delete O[k];delete K[te]}delete B[N],Object.keys(B).length===0&&delete i[z]}}}function L(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:v,disableUnusedAttributes:m}}function kT(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,f){f!==0&&(t.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];n.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function BT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(g){return!(g!==Di&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){const S=g===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==ii&&g!==Li&&!S&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const f=l(c);f!==c&&(Ke("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:M,maxSamples:w,samples:E}}function HT(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Mr,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||i!==0||r;return r=u,i=h.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){n=f(h,u,0)},this.setState=function(h,u,p){const _=h.clippingPlanes,y=h.clipIntersection,v=h.clipShadows,d=t.get(h);if(!r||_===null||_.length===0||s&&!v)s?f(null):c();else{const m=s?0:i,x=m*4;let M=d.clippingState||null;l.value=M,M=f(_,u,x,p);for(let w=0;w!==x;++w)M[w]=n[w];d.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,p,_){const y=h!==null?h.length:0;let v=null;if(y!==0){if(v=l.value,_!==!0||v===null){const d=p+y*4,m=u.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<d)&&(v=new Float32Array(d));for(let x=0,M=p;x!==y;++x,M+=4)o.copy(h[x]).applyMatrix4(m,a),o.normal.toArray(v,M),v[M+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}class dm extends zn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new kx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Tt(5,5,5),s=new Un({name:"CubemapFromEquirect",uniforms:Ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:ds});s.uniforms.tEquirect.value=n;const o=new Ne(r,s),a=n.minFilter;return n.minFilter===Rr&&(n.minFilter=qn),new kh(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const _g=256,GT=3,VT=20,Zx=256,Qx=16,WT=3,XT=new $,YT=new Ge;class ja{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new kh(1,10,null),this._boxMesh=new Ne(new Tt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=XT}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(YT));const v=new kh(i,r,f);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=_,e.background=y,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(_g,g1(e))}_fromTexture(e,n){e.mapping===To||e.mapping===qa?this._setSize(e.image.length===0?_g:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=xg(e,!1,!1),i=Math.log2(e)-GT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===To||e.mapping===qa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qT(),this._integrationMaterial=$T());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Qx);for(let o=0;o<=i;o++){const a=ja.lodToRoughness(o,i);if(o>i-WT)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(Zx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=KT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function xg(t,e,n){return new dm(t,{minFilter:Rr,generateMipmaps:e,type:On,colorSpace:au,depthBuffer:n})}function sl(t,e,n){return new Un({name:t,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:n,side:bn,blending:ds,depthTest:!1,depthWrite:!1})}function qT(){return sl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $T(){return sl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function KT(){return sl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${VT}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function yg(){return sl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Mg(){return sl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ZT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?o(u):s(u)}function s(u){if(u&&u.isTexture){const p=u.mapping;if(p===mf||p===gf)if(e.has(u)){const _=e.get(u).texture;return a(_,u.mapping)}else{const _=u.image;if(_&&_.height>0){const y=new dm(_.height);return y.fromEquirectangularTexture(t,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,_=p===mf||p===gf,y=p===To||p===qa;if(_||y){let v=n.get(u);const d=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new ja(t)),v=_?i.fromEquirectangular(u,v):i.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,n.set(u,v),v.texture;if(v!==void 0)return v.texture;{const m=u.image;return _&&m&&m.height>0||y&&m&&l(m)?(i===null&&(i=new ja(t)),v=_?i.fromEquirectangular(u):i.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,n.set(u,v),u.addEventListener("dispose",f),v.texture):null}}}return u}function a(u,p){return p===mf?u.mapping=To:p===gf&&(u.mapping=qa),u}function l(u){let p=0;const _=6;for(let y=0;y<_;y++)u[y]!==void 0&&p++;return p===_}function c(u){const p=u.target;p.removeEventListener("dispose",c);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function f(u){const p=u.target;p.removeEventListener("dispose",f);const _=n.get(p);_!==void 0&&(n.delete(p),_.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function QT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Lc("WebGLRenderer: "+i+" extension not supported."),r}}}function JT(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const v in _.attributes)e.remove(_.attributes[v]);_.removeEventListener("dispose",a),delete r[_.id],o.unregister(_);const y=s.get(_);y&&(e.remove(y),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function c(_,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),n.memory.geometries++),y}function f(_){const y=_.attributes;for(const v in y)e.update(y[v],t.ARRAY_BUFFER)}function h(_){const y=_.index,v=_.attributes.position;let d=0;if(v===void 0)return;const m=y!==null?y.array.length:v.array.length/3-1,x=v.count>=65535?Ux:Nx,M=new x(Math.ceil(m/3)*6,1),w=M.array;if(y!==null){const g=y.array;d=y.version;for(let S=0,L=0;S<m;S+=3){const A=g[S+0],F=g[S+1],z=g[S+2];w[L++]=A,w[L++]=F,w[L++]=F,w[L++]=z,w[L++]=z,w[L++]=A}}else{d=v.version;for(let g=0,S=0;g<m;g+=3){const L=g+0,A=g+1,F=g+2;w[S++]=L,w[S++]=A,w[S++]=A,w[S++]=F,w[S++]=F,w[S++]=L}}M.version=d;const E=s.get(_);E&&e.remove(E),s.set(_,M)}function u(_){const y=s.get(_);if(y){const v=_.index;v!==null&&y.version<v.version&&h(_)}else h(_);return s.get(_)}function p(){for(const _ in r){const y=r[_].deref();y!==void 0&&l(y)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function jT(t,e,n){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,u){t.drawElements(i,u,s,h*o),n.update(u,i,1)}function c(h,u,p){p!==0&&(t.drawElementsInstanced(i,u,s,h*o,p),n.update(u,i,p))}function f(h,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,h,0,p);let y=0;for(let v=0;v<p;v++)y+=u[v];n.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function eA(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:xt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function tA(t,e,n){const i=new WeakMap,r=new Ft;function s(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let A=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",A)};var p=A;u!==void 0&&u.texture.dispose();const _=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;_===!0&&(M=1),y===!0&&(M=2),v===!0&&(M=3);let w=a.attributes.position.count*M,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const g=new Float32Array(w*E*4*h),S=new Dx(g,w,E,h);S.type=Li,S.needsUpdate=!0;const L=M*4;for(let F=0;F<h;F++){const z=d[F],B=m[F],N=x[F],K=w*E*4*F;for(let te=0;te<z.count;te++){const O=te*L;_===!0&&(r.fromBufferAttribute(z,te),g[K+O+0]=r.x,g[K+O+1]=r.y,g[K+O+2]=r.z,g[K+O+3]=0),y===!0&&(r.fromBufferAttribute(B,te),g[K+O+4]=r.x,g[K+O+5]=r.y,g[K+O+6]=r.z,g[K+O+7]=0),v===!0&&(r.fromBufferAttribute(N,te),g[K+O+8]=r.x,g[K+O+9]=r.y,g[K+O+10]=r.z,g[K+O+11]=N.itemSize===4?r.w:1)}}u={count:h,texture:S,size:new ke(w,E)},i.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let _=0;for(let v=0;v<c.length;v++)_+=c[v];const y=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function nA(t,e,n,i,r){let s=new WeakMap;function o(c){const f=r.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==f&&(e.update(u),s.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return u}function a(){s=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:o,dispose:a}}const iA={[Hp]:"LINEAR_TONE_MAPPING",[Gp]:"REINHARD_TONE_MAPPING",[Vp]:"CINEON_TONE_MAPPING",[Fu]:"ACES_FILMIC_TONE_MAPPING",[Xp]:"AGX_TONE_MAPPING",[Yp]:"NEUTRAL_TONE_MAPPING",[Wp]:"CUSTOM_TONE_MAPPING"};function rA(t,e,n,i,r,s){const o=new zn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const f=new $t;f.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ht([0,2,0,0,2,0],2));const h=new Wx({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ne(f,h),p=new fm(-1,1,1,-1,0,1);let _=null,y=null,v=!1,d,m=null,x=[],M=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let g=0;g<x.length;g++){const S=x[g];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){x=w,M=x.length>0&&x[0].isRenderPass===!0;const E=o.width,g=o.height;x.length>0&&a===null&&(a=new zn(E,g,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new zn(E,g,{type:On,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(L=>L.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new bo(E,g),s===!0&&(c.format=Cr,c.type=Ao)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let L=0;L<x.length;L++){const A=x[L];A.setSize&&A.setSize(E,g),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,E){if(v||w.toneMapping===rr&&x.length===0)return!1;if(m=E,E!==null){const g=E.width,S=E.height;(o.width!==g||o.height!==S)&&this.setSize(g,S)}return M===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=rr,!0},this.hasRenderPass=function(){return M},this.end=function(w,E){w.toneMapping=d,v=!0;let g=o,S=a;for(let L=0;L<x.length;L++){const A=x[L];A.enabled!==!1&&(A.render(w,S,g,E),A.needsSwap!==!1&&(g=S,S=S===a?l:a))}if(_!==w.outputColorSpace||y!==w.toneMapping){_=w.outputColorSpace,y=w.toneMapping,h.defines={},ut.getTransfer(_)===wt&&(h.defines.SRGB_TRANSFER="");const L=iA[y];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(m),w.render(u,p),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}const Jx=new Rn,jx=new bo(1,1),ey=new Hx(1),ty=new Dx,ny=new S1,iy=new kx,Sg=[],wg=[],Eg=new Float32Array(16),Tg=new Float32Array(9),Ag=new Float32Array(4);function Io(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Sg[r];if(s===void 0&&(s=new Float32Array(r),Sg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function sn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function on(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Bu(t,e){let n=wg[e];n===void 0&&(n=new Int32Array(e),wg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function sA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function oA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;t.uniform2fv(this.addr,e),on(n,e)}}function aA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(sn(n,e))return;t.uniform3fv(this.addr,e),on(n,e)}}function lA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;t.uniform4fv(this.addr,e),on(n,e)}}function cA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),on(n,e)}else{if(sn(n,i))return;Ag.set(i),t.uniformMatrix2fv(this.addr,!1,Ag),on(n,i)}}function uA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),on(n,e)}else{if(sn(n,i))return;Tg.set(i),t.uniformMatrix3fv(this.addr,!1,Tg),on(n,i)}}function fA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(sn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),on(n,e)}else{if(sn(n,i))return;Eg.set(i),t.uniformMatrix4fv(this.addr,!1,Eg),on(n,i)}}function dA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function hA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;t.uniform2iv(this.addr,e),on(n,e)}}function pA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(sn(n,e))return;t.uniform3iv(this.addr,e),on(n,e)}}function mA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;t.uniform4iv(this.addr,e),on(n,e)}}function gA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function vA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(sn(n,e))return;t.uniform2uiv(this.addr,e),on(n,e)}}function _A(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(sn(n,e))return;t.uniform3uiv(this.addr,e),on(n,e)}}function xA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(sn(n,e))return;t.uniform4uiv(this.addr,e),on(n,e)}}function Hu(t){return t.version===0&&(t.compareFunction=bx,t.needsUpdate=!0),t}function yA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Hu(jx):s=Jx,n.setTexture2D(e||s,r)}function MA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||ny,r)}function SA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Hu(ey):s=iy,n.setTextureCube(e||s,r)}function wA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||ty,r)}function EA(t){switch(t){case 5126:return sA;case 35664:return oA;case 35665:return aA;case 35666:return lA;case 35674:return cA;case 35675:return uA;case 35676:return fA;case 5124:case 35670:return dA;case 35667:case 35671:return hA;case 35668:case 35672:return pA;case 35669:case 35673:return mA;case 5125:return gA;case 36294:return vA;case 36295:return _A;case 36296:return xA;case 35678:case 36198:case 36298:case 36306:case 35682:return yA;case 35679:case 36299:case 36307:return MA;case 35680:case 36300:case 36308:case 36293:return SA;case 36289:case 36303:case 36311:case 36292:return wA}}function TA(t,e){t.uniform1fv(this.addr,e)}function AA(t,e){const n=Io(e,this.size,2);t.uniform2fv(this.addr,n)}function bA(t,e){const n=Io(e,this.size,3);t.uniform3fv(this.addr,n)}function RA(t,e){const n=Io(e,this.size,4);t.uniform4fv(this.addr,n)}function CA(t,e){const n=Io(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function PA(t,e){const n=Io(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function LA(t,e){const n=Io(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function DA(t,e){t.uniform1iv(this.addr,e)}function IA(t,e){t.uniform2iv(this.addr,e)}function NA(t,e){t.uniform3iv(this.addr,e)}function UA(t,e){t.uniform4iv(this.addr,e)}function FA(t,e){t.uniform1uiv(this.addr,e)}function OA(t,e){t.uniform2uiv(this.addr,e)}function zA(t,e){t.uniform3uiv(this.addr,e)}function kA(t,e){t.uniform4uiv(this.addr,e)}function BA(t,e,n){const i=this.cache,r=e.length,s=Bu(n,r);sn(i,s)||(t.uniform1iv(this.addr,s),on(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=Hu(jx):o=Jx;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function HA(t,e,n){const i=this.cache,r=e.length,s=Bu(n,r);sn(i,s)||(t.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||ny,s[o])}function GA(t,e,n){const i=this.cache,r=e.length,s=Bu(n,r);sn(i,s)||(t.uniform1iv(this.addr,s),on(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=Hu(ey):o=iy;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function VA(t,e,n){const i=this.cache,r=e.length,s=Bu(n,r);sn(i,s)||(t.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||ty,s[o])}function WA(t){switch(t){case 5126:return TA;case 35664:return AA;case 35665:return bA;case 35666:return RA;case 35674:return CA;case 35675:return PA;case 35676:return LA;case 5124:case 35670:return DA;case 35667:case 35671:return IA;case 35668:case 35672:return NA;case 35669:case 35673:return UA;case 5125:return FA;case 36294:return OA;case 36295:return zA;case 36296:return kA;case 35678:case 36198:case 36298:case 36306:case 35682:return BA;case 35679:case 36299:case 36307:return HA;case 35680:case 36300:case 36308:case 36293:return GA;case 36289:case 36303:case 36311:case 36292:return VA}}class XA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=EA(n.type)}}class YA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=WA(n.type)}}class qA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Wf=/(\w+)(\])?(\[|\.)?/g;function bg(t,e){t.seq.push(e),t.map[e.id]=e}function $A(t,e,n){const i=t.name,r=i.length;for(Wf.lastIndex=0;;){const s=Wf.exec(i),o=Wf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){bg(n,c===void 0?new XA(a,t,e):new YA(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new qA(a),bg(n,h)),n=h}}}class Dc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);$A(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Rg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const KA=37297;let ZA=0;function QA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Cg=new tt;function JA(t){ut._getMatrix(Cg,ut.workingColorSpace,t);const e=`mat3( ${Cg.elements.map(n=>n.toFixed(4))} )`;switch(ut.getTransfer(t)){case lu:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Pg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+QA(t.getShaderSource(e),a)}else return s}function jA(t,e){const n=JA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const e2={[Hp]:"Linear",[Gp]:"Reinhard",[Vp]:"Cineon",[Fu]:"ACESFilmic",[Xp]:"AgX",[Yp]:"Neutral",[Wp]:"Custom"};function t2(t,e){const n=e2[e];return n===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const rc=new $;function n2(){ut.getLuminanceCoefficients(rc);const t=rc.x.toFixed(4),e=rc.y.toFixed(4),n=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i2(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function r2(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function s2(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function ma(t){return t!==""}function Lg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const o2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(t){return t.replace(o2,a2)}function a2(t,e){const n=nt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hh(n)}const l2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ig(t){return t.replace(l2,c2)}function c2(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ng(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const u2={[Tc]:"SHADOWMAP_TYPE_PCF",[ha]:"SHADOWMAP_TYPE_VSM"};function f2(t){return u2[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const d2={[qa]:"ENVMAP_MODE_REFRACTION"};function h2(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":d2[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const p2={[vx]:"ENVMAP_BLENDING_MULTIPLY",[e1]:"ENVMAP_BLENDING_MIX",[t1]:"ENVMAP_BLENDING_ADD"};function m2(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":p2[t.combine]||"ENVMAP_BLENDING_NONE"}function g2(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=f2(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=h2(n),h=m2(n),u=i2(n),p=r2(s),_=r.createProgram();let y,v,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(ma).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(ma).join(`
`),v.length>0&&(v+=`
`)):(y=[Ng(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),v=[Ng(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==rr?"#define TONE_MAPPING":"",n.toneMapping!==rr?nt.tonemapping_pars_fragment:"",n.toneMapping!==rr?t2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,jA("linearToOutputTexel",n.outputColorSpace),n2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ma).join(`
`)),o=Hh(o),o=Lg(o,n),o=Dg(o,n),a=Hh(a),a=Lg(a,n),a=Dg(a,n),o=Ig(o),a=Ig(a),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",n.glslVersion===U0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===U0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const m=d+y+o,x=d+v+a,M=Rg(r,r.VERTEX_SHADER,m),w=Rg(r,r.FRAGMENT_SHADER,x);r.attachShader(_,M),r.attachShader(_,w),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function E(A){if(t.debug.checkShaderErrors){const F=r.getProgramInfoLog(_)||"",z=r.getShaderInfoLog(M)||"",B=r.getShaderInfoLog(w)||"",N=F.trim(),K=z.trim(),te=B.trim();let O=!0,k=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(O=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,_,M,w);else{const H=Pg(r,M,"vertex"),Q=Pg(r,w,"fragment");xt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+H+`
`+Q)}else N!==""?Ke("WebGLProgram: Program Info Log:",N):(K===""||te==="")&&(k=!1);k&&(A.diagnostics={runnable:O,programLog:N,vertexShader:{log:K,prefix:y},fragmentShader:{log:te,prefix:v}})}r.deleteShader(M),r.deleteShader(w),g=new Dc(r,_),S=s2(r,_)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(_,KA)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ZA++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=w,this}let v2=0;class _2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new x2(e),n.set(e,i)),i}}class x2{constructor(e){this.id=v2++,this.code=e,this.usedTimes=0}}function y2(t){return t===Ms||t===su||t===ou}function M2(t,e,n,i,r,s){const o=new tm,a=new _2,l=new Set,c=[],f=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,S,L,A,F,z){const B=A.fog,N=F.geometry,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,te=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,O=e.get(g.envMap||K,te),k=u[g.type];let H=i.precision;g.precision!==null&&(H=i.getMaxPrecision(g.precision),H!==g.precision&&Ke("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));const Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,V=Q!==void 0?Q.length:0;let de=0;N.morphAttributes.position!==void 0&&(de=1),N.morphAttributes.normal!==void 0&&(de=2),N.morphAttributes.color!==void 0&&(de=3);let Te,j,ce,ve;if(k){const Se=Hi[k];Te=Se.vertexShader,j=Se.fragmentShader}else{Te=g.vertexShader,j=g.fragmentShader;const Se=a.getVertexShaderStage(g),Be=a.getFragmentShaderStage(g);a.update(g,Se,Be),ce=Se.id,ve=Be.id}const ge=t.getRenderTarget(),_e=t.state.buffers.depth.getReversed(),Re=F.isInstancedMesh===!0,Ue=F.isBatchedMesh===!0,Ie=!!g.map,Ve=!!g.matcap,qe=!!O,We=qe&&O.isPMREMTexture===!0,st=!!g.aoMap,_t=!!g.lightMap,$e=!!g.bumpMap&&g.wireframe===!1,it=!!g.normalMap,kt=!!g.displacementMap,pt=!!g.emissiveMap,Et=!!g.metalnessMap,Xe=!!g.roughnessMap,Bt=g.anisotropy>0,Z=g.clearcoat>0,Ht=g.diffuseRoughness>0,Je=g.dispersion>0,mt=g.retroreflectivity>0,Me=g.iridescence>0,lt=g.sheen>0,Ce=g.transmission>0,ze=Bt&&!!g.anisotropyMap,D=Z&&!!g.clearcoatMap,T=Z&&!!g.clearcoatNormalMap,ee=Z&&!!g.clearcoatRoughnessMap,he=Ht&&!!g.diffuseRoughnessMap,ue=Me&&!!g.iridescenceMap,pe=Me&&!!g.iridescenceThicknessMap,xe=lt&&!!g.sheenColorMap,oe=lt&&!!g.sheenRoughnessMap,I=!!g.specularMap,Y=!!g.specularColorMap,R=!!g.specularIntensityMap,J=Ce&&!!g.transmissionMap,q=Ce&&!!g.thicknessMap,U=!!g.gradientMap,C=!!g.alphaMap,X=g.alphaTest>0,ie=!!g.alphaHash,fe=!!g.extensions;let re=rr;g.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(re=t.toneMapping);const we=We?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,He={shaderID:k,shaderType:g.type,shaderName:g.name,vertexShader:Te,fragmentShader:j,defines:g.defines,customVertexShaderID:ce,customFragmentShaderID:ve,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:Ue,batchingColor:Ue&&F._colorsTexture!==null,instancing:Re,instancingColor:Re&&F.instanceColor!==null,instancingMorph:Re&&F.morphTexture!==null,outputColorSpace:ge===null?t.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ie,matcap:Ve,envMap:qe,envMapMode:qe&&O.mapping,envMapPMREM:We,envMapMaxLod:We?we.length-1:null,envMapSize:We?we[0].width:null,aoMap:st,lightMap:_t,bumpMap:$e,normalMap:it,displacementMap:kt,emissiveMap:pt,normalMapObjectSpace:it&&g.normalMapType===r1,normalMapTangentSpace:it&&g.normalMapType===Uh,packedNormalMap:it&&g.normalMapType===Uh&&y2(g.normalMap.format),metalnessMap:Et,roughnessMap:Xe,anisotropy:Bt,anisotropyMap:ze,clearcoat:Z,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:ee,diffuseRoughness:Ht,diffuseRoughnessMap:he,dispersion:Je,retroreflection:mt,iridescence:Me,iridescenceMap:ue,iridescenceThicknessMap:pe,sheen:lt,sheenColorMap:xe,sheenRoughnessMap:oe,specularMap:I,specularColorMap:Y,specularIntensityMap:R,transmission:Ce,transmissionMap:J,thicknessMap:q,gradientMap:U,opaque:g.transparent===!1&&g.blending===ba&&g.alphaToCoverage===!1,alphaMap:C,alphaTest:X,alphaHash:ie,combine:g.combine,mapUv:Ie&&p(g.map.channel),aoMapUv:st&&p(g.aoMap.channel),lightMapUv:_t&&p(g.lightMap.channel),bumpMapUv:$e&&p(g.bumpMap.channel),normalMapUv:it&&p(g.normalMap.channel),displacementMapUv:kt&&p(g.displacementMap.channel),emissiveMapUv:pt&&p(g.emissiveMap.channel),metalnessMapUv:Et&&p(g.metalnessMap.channel),roughnessMapUv:Xe&&p(g.roughnessMap.channel),anisotropyMapUv:ze&&p(g.anisotropyMap.channel),clearcoatMapUv:D&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:oe&&p(g.sheenRoughnessMap.channel),specularMapUv:I&&p(g.specularMap.channel),specularColorMapUv:Y&&p(g.specularColorMap.channel),specularIntensityMapUv:R&&p(g.specularIntensityMap.channel),transmissionMapUv:J&&p(g.transmissionMap.channel),thicknessMapUv:q&&p(g.thicknessMap.channel),alphaMapUv:C&&p(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(it||Bt),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(Ie||C),fog:!!B,useFog:g.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&it===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_e,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:de,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:z.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:re,decodeVideoTexture:Ie&&g.map.isVideoTexture===!0&&ut.getTransfer(g.map.colorSpace)===wt,decodeVideoTextureEmissive:pt&&g.emissiveMap.isVideoTexture===!0&&ut.getTransfer(g.emissiveMap.colorSpace)===wt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===hi,flipSided:g.side===bn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:fe&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&g.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function y(g){const S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(const L in g.defines)S.push(L),S.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(v(S,g),d(S,g),S.push(t.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function v(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function d(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function m(g){const S=u[g.type];let L;if(S){const A=Hi[S];L=Ja.clone(A.uniforms)}else L=g.uniforms;return L}function x(g,S){let L=f.get(S);return L!==void 0?++L.usedTimes:(L=new g2(t,S,g,r),c.push(L),f.set(S,L)),L}function M(g){if(--g.usedTimes===0){const S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),f.delete(g.cacheKey),g.destroy()}}function w(g){a.remove(g)}function E(){a.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:m,acquireProgram:x,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:E}}function S2(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function w2(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Ug(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Fg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,_,y,v,d){let m=t[e];return m===void 0?(m={id:u.id,object:u,geometry:p,material:_,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:v,group:d},t[e]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=_,m.materialVariant=o(u),m.groupOrder=y,m.renderOrder=u.renderOrder,m.z=v,m.group=d),e++,m}function l(u,p,_,y,v,d,m){m.reversedDepth===!0&&(v=-v);const x=a(u,p,_,y,v,d);_.transmission>0?i.push(x):_.transparent===!0?r.push(x):n.push(x)}function c(u,p,_,y,v,d){const m=a(u,p,_,y,v,d);_.transmission>0?i.unshift(m):_.transparent===!0?r.unshift(m):n.unshift(m)}function f(u,p){n.length>1&&n.sort(u||w2),i.length>1&&i.sort(p||Ug),r.length>1&&r.sort(p||Ug)}function h(){for(let u=e,p=t.length;u<p;u++){const _=t[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:f}}function E2(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Fg,t.set(i,[o])):r>=s.length?(o=new Fg,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function T2(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new $,color:new Ge};break;case"SpotLight":n={position:new $,direction:new $,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new $,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":n={direction:new $,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":n={color:new Ge,position:new $,halfWidth:new $,halfHeight:new $};break}return t[e.id]=n,n}}}function A2(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let b2=0;function R2(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function C2(t){const e=new T2,n=A2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new $);const r=new $,s=new Mt,o=new Mt;function a(c){let f=0,h=0,u=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,_=0,y=0,v=0,d=0,m=0,x=0,M=0,w=0,E=0,g=0,S=0,L=0,A=0;c.sort(R2);for(let z=0,B=c.length;z<B;z++){const N=c[z],K=N.color,te=N.intensity,O=N.distance;let k=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ms?k=N.shadow.map.texture:k=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)f+=K.r*te,h+=K.g*te,u+=K.b*te;else if(N.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(N.sh.coefficients[H],te);A++}else if(N.isSunLight){const H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Q=N.shadow,V=n.get(N);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[_]=V,i.sunShadowMap[_]=k;const de=Q.getViewportCount();for(let Te=0;Te<de;Te++)i.sunShadowMatrix[y+Te]=Q.getMatrix(Te),i.sunShadowCascade[y+Te]=Q._cascadeData[Te];y+=de,_++}i.sun[p]=H,p++}else if(N.isDirectionalLight){const H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Q=N.shadow,V=n.get(N);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,i.directionalShadow[v]=V,i.directionalShadowMap[v]=k,i.directionalShadowMatrix[v]=N.shadow.matrix,w++}i.directional[v]=H,v++}else if(N.isSpotLight){const H=e.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy(K).multiplyScalar(te),H.distance=O,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,i.spot[m]=H;const Q=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,Q.updateMatrices(N),N.castShadow&&L++),i.spotLightMatrix[m]=Q.matrix,N.castShadow){const V=n.get(N);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,i.spotShadow[m]=V,i.spotShadowMap[m]=k,g++}m++}else if(N.isRectAreaLight){const H=e.get(N);H.color.copy(K).multiplyScalar(te),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),i.rectArea[x]=H,x++}else if(N.isPointLight){const H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),H.distance=N.distance,H.decay=N.decay,N.castShadow){const Q=N.shadow,V=n.get(N);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,i.pointShadow[d]=V,i.pointShadowMap[d]=k,i.pointShadowMatrix[d]=N.shadow.matrix,E++}i.point[d]=H,d++}else if(N.isHemisphereLight){const H=e.get(N);H.skyColor.copy(N.color).multiplyScalar(te),H.groundColor.copy(N.groundColor).multiplyScalar(te),i.hemi[M]=H,M++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;const F=i.hash;(F.sunLength!==p||F.directionalLength!==v||F.pointLength!==d||F.spotLength!==m||F.rectAreaLength!==x||F.hemiLength!==M||F.numSunShadows!==_||F.numDirectionalShadows!==w||F.numPointShadows!==E||F.numSpotShadows!==g||F.numSpotMaps!==S||F.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=v,i.spot.length=m,i.rectArea.length=x,i.point.length=d,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=A,F.sunLength=p,F.directionalLength=v,F.pointLength=d,F.spotLength=m,F.rectAreaLength=x,F.hemiLength=M,F.numSunShadows=_,F.numDirectionalShadows=w,F.numPointShadows=E,F.numSpotShadows=g,F.numSpotMaps=S,F.numLightProbes=A,i.version=b2++)}function l(c,f){let h=0,u=0,p=0,_=0,y=0,v=0;const d=f.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){const M=c[m];if(M.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),h++}else if(M.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),u++}else if(M.isSpotLight){const w=i.spot[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),_++}else if(M.isRectAreaLight){const w=i.rectArea[y];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),o.identity(),s.copy(M.matrixWorld),s.premultiply(d),o.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function Og(t){const e=new C2(t),n=[],i=[],r=[];function s(h){f.camera=h,n.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):n.push(h)}function a(h){i.push(h)}function l(){e.setup(n),r.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){e.setupView(n,h)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function P2(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Og(t),e.set(r,[a])):s>=o.length?(a=new Og(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const L2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,I2=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],N2=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],zg=new Mt,na=new $,Xf=new $;function U2(t,e,n){let i=new Za;const r=new ke,s=new ke,o=new Ft,a=new q1,l=new $1,c={},f=n.maxTextureSize,h={[xs]:bn,[bn]:xs,[hi]:hi},u=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:L2,fragmentShader:D2}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const _=new $t;_.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ne(_,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tc;let d=this.type;this.render=function(E,g,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===px&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tc);const L=t.getRenderTarget(),A=t.getActiveCubeFace(),F=t.getActiveMipmapLevel(),z=t.state;z.setBlending(ds),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const B=d!==this.type;B&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(K=>K.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,K=E.length;N<K;N++){const te=E[N],O=te.shadow;if(O===void 0){Ke("WebGLShadowMap:",te,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const k=O.getFrameExtents();r.multiply(k),s.copy(O.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/k.x),r.x=s.x*k.x,O.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/k.y),r.y=s.y*k.y,O.mapSize.y=s.y));const H=t.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||B===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ha){if(te.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new zn(r.x,r.y,{format:Ms,type:On,minFilter:qn,magFilter:qn,generateMipmaps:!1}),O.map.texture.name=te.name+".shadowMap",O.map.depthTexture=new bo(r.x,r.y,Li),O.map.depthTexture.name=te.name+".shadowMapDepth",O.map.depthTexture.format=Vr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=vn,O.map.depthTexture.magFilter=vn}else te.isPointLight?(O.map=new dm(r.x),O.map.depthTexture=new Hx(r.x,Xi)):(O.map=new zn(r.x,r.y),O.map.depthTexture=new bo(r.x,r.y,Xi)),O.map.depthTexture.name=te.name+".shadowMap",O.map.depthTexture.format=Vr,this.type===Tc?(O.map.depthTexture.compareFunction=H?Ax:Tx,O.map.depthTexture.minFilter=qn,O.map.depthTexture.magFilter=qn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=vn,O.map.depthTexture.magFilter=vn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);const Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();te.isPointLight!==!0&&O.updateMatrices(te,S);const V=O.camera.layers.mask&4294967294?O.camera.layers:S.layers;for(let de=0;de<Q;de++){const Te=O.getCamera(de);if(te.isPointLight){const j=O.camera,ce=O.matrix,ve=te.distance||j.far;ve!==j.far&&(j.far=ve,j.updateProjectionMatrix()),na.setFromMatrixPosition(te.matrixWorld),j.position.copy(na),Xf.copy(j.position),Xf.add(I2[de]),j.up.copy(N2[de]),j.lookAt(Xf),j.updateMatrixWorld(),ce.makeTranslation(-na.x,-na.y,-na.z),zg.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),O._frustum.setFromProjectionMatrix(zg,j.coordinateSystem,j.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)t.setRenderTarget(O.map,de),t.clear();else{de===0&&(t.setRenderTarget(O.map),t.clear());const j=O.getViewport(de);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),z.viewport(o)}i=O.getFrustum(de),M(g,S,Te,te,V,this.type)}O.isPointLightShadow!==!0&&this.type===ha&&m(O,S),O.needsUpdate=!1}d=this.type,v.needsUpdate=!1,t.setRenderTarget(L,A,F)};function m(E,g){const S=e.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new zn(r.x,r.y,{format:Ms,type:On}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(g,null,S,u,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(g,null,S,p,y,null)}function x(E,g,S,L){let A=null;const F=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)A=F;else if(A=S.isPointLight===!0?l:a,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const z=A.uuid,B=g.uuid;let N=c[z];N===void 0&&(N={},c[z]=N);let K=N[B];K===void 0&&(K=A.clone(),N[B]=K,g.addEventListener("dispose",w)),A=K}if(A.visible=g.visible,A.wireframe=g.wireframe,L===ha?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:h[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const z=t.properties.get(A);z.light=S}return A}function M(E,g,S,L,A,F){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===ha)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const N=e.update(E),K=E.material;if(Array.isArray(K)){const te=N.groups;for(let O=0,k=te.length;O<k;O++){const H=te[O],Q=K[H.materialIndex];if(Q&&Q.visible){const V=x(E,Q,L,F);E.onBeforeShadow(t,E,g,S,N,V,H),t.renderBufferDirect(S,null,N,V,E,H),E.onAfterShadow(t,E,g,S,N,V,H)}}}else if(K.visible){const te=x(E,K,L,F);E.onBeforeShadow(t,E,g,S,N,te,null),t.renderBufferDirect(S,null,N,te,E,null),E.onAfterShadow(t,E,g,S,N,te,null)}}const B=E.children;for(let N=0,K=B.length;N<K;N++)M(B[N],g,S,L,A,F)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const L=c[S],A=E.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function F2(t,e){function n(){let R=!1;const J=new Ft;let q=null;const U=new Ft(0,0,0,0);return{setMask:function(C){q!==C&&!R&&(t.colorMask(C,C,C,C),q=C)},setLocked:function(C){R=C},setClear:function(C,X,ie,fe,re){re===!0&&(C*=fe,X*=fe,ie*=fe),J.set(C,X,ie,fe),U.equals(J)===!1&&(t.clearColor(C,X,ie,fe),U.copy(J))},reset:function(){R=!1,q=null,U.set(-1,0,0,0)}}}function i(){let R=!1,J=!1,q=null,U=null,C=null;return{setReversed:function(X){if(J!==X){const ie=e.get("EXT_clip_control");X?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),J=X;const fe=C;C=null,this.setClear(fe)}},getReversed:function(){return J},setTest:function(X){X?_e(t.DEPTH_TEST):Re(t.DEPTH_TEST)},setMask:function(X){q!==X&&!R&&(t.depthMask(X),q=X)},setFunc:function(X){if(J&&(X=p1[X]),U!==X){switch(X){case Qd:t.depthFunc(t.NEVER);break;case Jd:t.depthFunc(t.ALWAYS);break;case jd:t.depthFunc(t.LESS);break;case Ya:t.depthFunc(t.LEQUAL);break;case eh:t.depthFunc(t.EQUAL);break;case th:t.depthFunc(t.GEQUAL);break;case nh:t.depthFunc(t.GREATER);break;case ih:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}U=X}},setLocked:function(X){R=X},setClear:function(X){C!==X&&(C=X,J&&(X=1-X),t.clearDepth(X))},reset:function(){R=!1,q=null,U=null,C=null,J=!1}}}function r(){let R=!1,J=null,q=null,U=null,C=null,X=null,ie=null,fe=null,re=null;return{setTest:function(we){R||(we?_e(t.STENCIL_TEST):Re(t.STENCIL_TEST))},setMask:function(we){J!==we&&!R&&(t.stencilMask(we),J=we)},setFunc:function(we,He,Se){(q!==we||U!==He||C!==Se)&&(t.stencilFunc(we,He,Se),q=we,U=He,C=Se)},setOp:function(we,He,Se){(X!==we||ie!==He||fe!==Se)&&(t.stencilOp(we,He,Se),X=we,ie=He,fe=Se)},setLocked:function(we){R=we},setClear:function(we){re!==we&&(t.clearStencil(we),re=we)},reset:function(){R=!1,J=null,q=null,U=null,C=null,X=null,ie=null,fe=null,re=null}}}const s=new n,o=new i,a=new r;let l={};const c=new WeakMap;let f={},h={},u={},p=new WeakMap,_=[],y=null,v=!1,d=null,m=null,x=null,M=null,w=null,E=null,g=null,S=new Ge(0,0,0),L=0,A=!1,F=null,z=null,B=null,N=null,K=null;const te=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,k=0;const H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=k>=1):H.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=k>=2);let Q=null,V={};const de=t.getParameter(t.SCISSOR_BOX),Te=t.getParameter(t.VIEWPORT),j=new Ft().fromArray(de),ce=new Ft().fromArray(Te);function ve(R,J,q,U){const C=new Uint8Array(4),X=t.createTexture();t.bindTexture(R,X),t.texParameteri(R,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(R,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ie=0;ie<q;ie++)R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY?t.texImage3D(J,0,t.RGBA,1,1,U,0,t.RGBA,t.UNSIGNED_BYTE,C):t.texImage2D(J+ie,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,C);return X}const ge={};ge[t.TEXTURE_2D]=ve(t.TEXTURE_2D,t.TEXTURE_2D,1),ge[t.TEXTURE_CUBE_MAP]=ve(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[t.TEXTURE_2D_ARRAY]=ve(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ge[t.TEXTURE_3D]=ve(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(t.DEPTH_TEST),o.setFunc(Ya),$e(!1),it(D0),_e(t.CULL_FACE),st(ds);function _e(R){f[R]!==!0&&(t.enable(R),f[R]=!0)}function Re(R){f[R]!==!1&&(t.disable(R),f[R]=!1)}function Ue(R,J){return u[R]!==J?(t.bindFramebuffer(R,J),u[R]=J,R===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=J),R===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=J),!0):!1}function Ie(R,J){let q=_,U=!1;if(R){q=p.get(J),q===void 0&&(q=[],p.set(J,q));const C=R.textures;if(q.length!==C.length||q[0]!==t.COLOR_ATTACHMENT0){for(let X=0,ie=C.length;X<ie;X++)q[X]=t.COLOR_ATTACHMENT0+X;q.length=C.length,U=!0}}else q[0]!==t.BACK&&(q[0]=t.BACK,U=!0);U&&t.drawBuffers(q)}function Ve(R){return y!==R?(t.useProgram(R),y=R,!0):!1}const qe={[Ks]:t.FUNC_ADD,[OS]:t.FUNC_SUBTRACT,[zS]:t.FUNC_REVERSE_SUBTRACT};qe[kS]=t.MIN,qe[BS]=t.MAX;const We={[HS]:t.ZERO,[GS]:t.ONE,[VS]:t.SRC_COLOR,[mx]:t.SRC_ALPHA,[KS]:t.SRC_ALPHA_SATURATE,[qS]:t.DST_COLOR,[XS]:t.DST_ALPHA,[WS]:t.ONE_MINUS_SRC_COLOR,[gx]:t.ONE_MINUS_SRC_ALPHA,[$S]:t.ONE_MINUS_DST_COLOR,[YS]:t.ONE_MINUS_DST_ALPHA,[ZS]:t.CONSTANT_COLOR,[QS]:t.ONE_MINUS_CONSTANT_COLOR,[JS]:t.CONSTANT_ALPHA,[jS]:t.ONE_MINUS_CONSTANT_ALPHA};function st(R,J,q,U,C,X,ie,fe,re,we){if(R===ds){v===!0&&(Re(t.BLEND),v=!1);return}if(v===!1&&(_e(t.BLEND),v=!0),R!==FS){if(R!==d||we!==A){if((m!==Ks||w!==Ks)&&(t.blendEquation(t.FUNC_ADD),m=Ks,w=Ks),we)switch(R){case ba:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Gr:t.blendFunc(t.ONE,t.ONE);break;case I0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case N0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:xt("WebGLState: Invalid blending: ",R);break}else switch(R){case ba:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Gr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case I0:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case N0:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",R);break}x=null,M=null,E=null,g=null,S.set(0,0,0),L=0,d=R,A=we}return}C=C||J,X=X||q,ie=ie||U,(J!==m||C!==w)&&(t.blendEquationSeparate(qe[J],qe[C]),m=J,w=C),(q!==x||U!==M||X!==E||ie!==g)&&(t.blendFuncSeparate(We[q],We[U],We[X],We[ie]),x=q,M=U,E=X,g=ie),(fe.equals(S)===!1||re!==L)&&(t.blendColor(fe.r,fe.g,fe.b,re),S.copy(fe),L=re),d=R,A=!1}function _t(R,J){R.side===hi?Re(t.CULL_FACE):_e(t.CULL_FACE);let q=R.side===bn;J&&(q=!q),$e(q),R.blending===ba&&R.transparent===!1?st(ds):st(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),s.setMask(R.colorWrite);const U=R.stencilWrite;a.setTest(U),U&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),pt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?_e(t.SAMPLE_ALPHA_TO_COVERAGE):Re(t.SAMPLE_ALPHA_TO_COVERAGE)}function $e(R){F!==R&&(R?t.frontFace(t.CW):t.frontFace(t.CCW),F=R)}function it(R){R!==NS?(_e(t.CULL_FACE),R!==z&&(R===D0?t.cullFace(t.BACK):R===US?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Re(t.CULL_FACE),z=R}function kt(R){R!==B&&(O&&t.lineWidth(R),B=R)}function pt(R,J,q){R?(_e(t.POLYGON_OFFSET_FILL),(N!==J||K!==q)&&(N=J,K=q,o.getReversed()&&(J=-J,q=-q),t.polygonOffset(J,q))):Re(t.POLYGON_OFFSET_FILL)}function Et(R){R?_e(t.SCISSOR_TEST):Re(t.SCISSOR_TEST)}function Xe(R){R===void 0&&(R=t.TEXTURE0+te-1),Q!==R&&(t.activeTexture(R),Q=R)}function Bt(R,J,q){q===void 0&&(Q===null?q=t.TEXTURE0+te-1:q=Q);let U=V[q];U===void 0&&(U={type:void 0,texture:void 0},V[q]=U),(U.type!==R||U.texture!==J)&&(Q!==q&&(t.activeTexture(q),Q=q),t.bindTexture(R,J||ge[R]),U.type=R,U.texture=J)}function Z(){const R=V[Q];R!==void 0&&R.type!==void 0&&(t.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Ht(){try{t.compressedTexImage2D(...arguments)}catch(R){xt("WebGLState:",R)}}function Je(){try{t.compressedTexImage3D(...arguments)}catch(R){xt("WebGLState:",R)}}function mt(){try{t.texSubImage2D(...arguments)}catch(R){xt("WebGLState:",R)}}function Me(){try{t.texSubImage3D(...arguments)}catch(R){xt("WebGLState:",R)}}function lt(){try{t.compressedTexSubImage2D(...arguments)}catch(R){xt("WebGLState:",R)}}function Ce(){try{t.compressedTexSubImage3D(...arguments)}catch(R){xt("WebGLState:",R)}}function ze(){try{t.texStorage2D(...arguments)}catch(R){xt("WebGLState:",R)}}function D(){try{t.texStorage3D(...arguments)}catch(R){xt("WebGLState:",R)}}function T(){try{t.texImage2D(...arguments)}catch(R){xt("WebGLState:",R)}}function ee(){try{t.texImage3D(...arguments)}catch(R){xt("WebGLState:",R)}}function he(R){return h[R]!==void 0?h[R]:t.getParameter(R)}function ue(R,J){h[R]!==J&&(t.pixelStorei(R,J),h[R]=J)}function pe(R){j.equals(R)===!1&&(t.scissor(R.x,R.y,R.z,R.w),j.copy(R))}function xe(R){ce.equals(R)===!1&&(t.viewport(R.x,R.y,R.z,R.w),ce.copy(R))}function oe(R,J){let q=c.get(J);q===void 0&&(q=new WeakMap,c.set(J,q));let U=q.get(R);U===void 0&&(U=t.getUniformBlockIndex(J,R.name),t.uniformBlockBinding(J,U,U),q.set(R,U))}function I(R,J,q){const C=c.get(J).get(R);l[C]!==q&&(t.bindBufferBase(t.UNIFORM_BUFFER,C,q),l[C]=q)}function Y(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},h={},Q=null,V={},u={},l={},p=new WeakMap,_=[],y=null,v=!1,d=null,m=null,x=null,M=null,w=null,E=null,g=null,S=new Ge(0,0,0),L=0,A=!1,F=null,z=null,B=null,N=null,K=null,j.set(0,0,t.canvas.width,t.canvas.height),ce.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:_e,disable:Re,bindFramebuffer:Ue,drawBuffers:Ie,useProgram:Ve,setBlending:st,setMaterial:_t,setFlipSided:$e,setCullFace:it,setLineWidth:kt,setPolygonOffset:pt,setScissorTest:Et,activeTexture:Xe,bindTexture:Bt,unbindTexture:Z,compressedTexImage2D:Ht,compressedTexImage3D:Je,texImage2D:T,texImage3D:ee,pixelStorei:ue,getParameter:he,updateUBOMapping:oe,uniformBlockBinding:I,texStorage2D:ze,texStorage3D:D,texSubImage2D:mt,texSubImage3D:Me,compressedTexSubImage2D:lt,compressedTexSubImage3D:Ce,scissor:pe,viewport:xe,reset:Y}}function O2(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,f=new WeakMap,h=new Set;let u;const p=new WeakMap,_=new Set,y=new FinalizationRegistry(D=>_.delete(D));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(D,T){return v?new OffscreenCanvas(D,T):cu("canvas")}function m(D,T,ee){let he=1;const ue=ze(D);if((ue.width>ee||ue.height>ee)&&(he=ee/Math.max(ue.width,ue.height)),he<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const pe=Math.floor(he*ue.width),xe=Math.floor(he*ue.height);u===void 0&&(u=d(pe,xe));const oe=T?d(pe,xe):u;return oe.width=pe,oe.height=xe,oe.getContext("2d").drawImage(D,0,0,pe,xe),Ke("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+pe+"x"+xe+")."),oe}else return"data"in D&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),D;return D}function x(D){return D.generateMipmaps}function M(D){t.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?t.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(D,T,ee,he,ue,pe=!1){if(D!==null){if(t[D]!==void 0)return t[D];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let xe;he&&(xe=e.get("EXT_texture_norm16"),xe||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=T;if(T===t.RED&&(ee===t.FLOAT&&(oe=t.R32F),ee===t.HALF_FLOAT&&(oe=t.R16F),ee===t.UNSIGNED_BYTE&&(oe=t.R8),ee===t.UNSIGNED_SHORT&&xe&&(oe=xe.R16_EXT),ee===t.SHORT&&xe&&(oe=xe.R16_SNORM_EXT)),T===t.RED_INTEGER&&(ee===t.UNSIGNED_BYTE&&(oe=t.R8UI),ee===t.UNSIGNED_SHORT&&(oe=t.R16UI),ee===t.UNSIGNED_INT&&(oe=t.R32UI),ee===t.BYTE&&(oe=t.R8I),ee===t.SHORT&&(oe=t.R16I),ee===t.INT&&(oe=t.R32I)),T===t.RG&&(ee===t.FLOAT&&(oe=t.RG32F),ee===t.HALF_FLOAT&&(oe=t.RG16F),ee===t.UNSIGNED_BYTE&&(oe=t.RG8),ee===t.UNSIGNED_SHORT&&xe&&(oe=xe.RG16_EXT),ee===t.SHORT&&xe&&(oe=xe.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(ee===t.UNSIGNED_BYTE&&(oe=t.RG8UI),ee===t.UNSIGNED_SHORT&&(oe=t.RG16UI),ee===t.UNSIGNED_INT&&(oe=t.RG32UI),ee===t.BYTE&&(oe=t.RG8I),ee===t.SHORT&&(oe=t.RG16I),ee===t.INT&&(oe=t.RG32I)),T===t.RGB_INTEGER&&(ee===t.UNSIGNED_BYTE&&(oe=t.RGB8UI),ee===t.UNSIGNED_SHORT&&(oe=t.RGB16UI),ee===t.UNSIGNED_INT&&(oe=t.RGB32UI),ee===t.BYTE&&(oe=t.RGB8I),ee===t.SHORT&&(oe=t.RGB16I),ee===t.INT&&(oe=t.RGB32I)),T===t.RGBA_INTEGER&&(ee===t.UNSIGNED_BYTE&&(oe=t.RGBA8UI),ee===t.UNSIGNED_SHORT&&(oe=t.RGBA16UI),ee===t.UNSIGNED_INT&&(oe=t.RGBA32UI),ee===t.BYTE&&(oe=t.RGBA8I),ee===t.SHORT&&(oe=t.RGBA16I),ee===t.INT&&(oe=t.RGBA32I)),T===t.RGB&&(ee===t.UNSIGNED_SHORT&&xe&&(oe=xe.RGB16_EXT),ee===t.SHORT&&xe&&(oe=xe.RGB16_SNORM_EXT),ee===t.UNSIGNED_INT_5_9_9_9_REV&&(oe=t.RGB9_E5),ee===t.UNSIGNED_INT_10F_11F_11F_REV&&(oe=t.R11F_G11F_B10F)),T===t.RGBA){const I=pe?lu:ut.getTransfer(ue);ee===t.FLOAT&&(oe=t.RGBA32F),ee===t.HALF_FLOAT&&(oe=t.RGBA16F),ee===t.UNSIGNED_BYTE&&(oe=I===wt?t.SRGB8_ALPHA8:t.RGBA8),ee===t.UNSIGNED_SHORT&&xe&&(oe=xe.RGBA16_EXT),ee===t.SHORT&&xe&&(oe=xe.RGBA16_SNORM_EXT),ee===t.UNSIGNED_SHORT_4_4_4_4&&(oe=t.RGBA4),ee===t.UNSIGNED_SHORT_5_5_5_1&&(oe=t.RGB5_A1)}return(oe===t.R16F||oe===t.R32F||oe===t.RG16F||oe===t.RG32F||oe===t.RGBA16F||oe===t.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function g(D,T){let ee;return D?T===null||T===Xi||T===Ao?ee=t.DEPTH24_STENCIL8:T===Li?ee=t.DEPTH32F_STENCIL8:T===$a&&(ee=t.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Xi||T===Ao?ee=t.DEPTH_COMPONENT24:T===Li?ee=t.DEPTH_COMPONENT32F:T===$a&&(ee=t.DEPTH_COMPONENT16),ee}function S(D,T){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==vn&&D.minFilter!==qn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function L(D){const T=new WeakRef(D);i.get(D).__ref=T,_.add(T),y.register(D,T,T)}function A(D){const T=i.get(D).__ref;T!==void 0&&(_.delete(T),y.unregister(T))}function F(D){B(D.target)}function z(D){N(D.target)}function B(D){D.removeEventListener("dispose",F),A(D),te(D),D.isVideoTexture&&f.delete(D),D.isHTMLTexture&&h.delete(D)}function N(D){D.removeEventListener("dispose",z),A(D),k(D)}function K(){for(const D of _){const T=D.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):B(T))}_.clear(),h.clear()}function te(D){const T=i.get(D);if(T.__webglInit===void 0)return;const ee=D.source,he=p.get(ee);if(he){const ue=he[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&O(D),Object.keys(he).length===0&&p.delete(ee)}i.remove(D)}function O(D){const T=i.get(D);t.deleteTexture(T.__webglTexture);const ee=D.source,he=p.get(ee);delete he[T.__cacheKey],o.memory.textures--}function k(D){const T=i.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();const ee=D.depthTexture;if(ee&&ee.renderTarget===D&&B(ee),D.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(T.__webglFramebuffer[ue]))for(let pe=0;pe<T.__webglFramebuffer[ue].length;pe++)t.deleteFramebuffer(T.__webglFramebuffer[ue][pe]);else t.deleteFramebuffer(T.__webglFramebuffer[ue]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[ue])}else{if(Array.isArray(T.__webglFramebuffer))for(let ue=0;ue<T.__webglFramebuffer.length;ue++)t.deleteFramebuffer(T.__webglFramebuffer[ue]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ue=0;ue<T.__webglColorRenderbuffer.length;ue++)T.__webglColorRenderbuffer[ue]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[ue]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const he=D.textures;for(let ue=0,pe=he.length;ue<pe;ue++){const xe=i.get(he[ue]);xe.__webglTexture&&(t.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(he[ue])}i.remove(D)}let H=0;function Q(){H=0}function V(){return H}function de(D){H=D}function Te(){const D=H;return D>=r.maxTextures&&Ke("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,D}function j(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function ce(D,T){const ee=i.get(D);if(D.isVideoTexture&&lt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ee.__version!==D.version){const he=D.image;if(he===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(ee,D,T);return}}else D.isExternalTexture&&(ee.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,ee.__webglTexture,t.TEXTURE0+T)}function ve(D,T){const ee=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){_t(ee,D,T);return}else D.isExternalTexture&&(ee.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,ee.__webglTexture,t.TEXTURE0+T)}function ge(D,T){const ee=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){_t(ee,D,T);return}n.bindTexture(t.TEXTURE_3D,ee.__webglTexture,t.TEXTURE0+T)}function _e(D,T){const ee=i.get(D);if(D.version>0&&ee.__version!==D.version){$e(ee,D,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,ee.__webglTexture,t.TEXTURE0+T)}const Re={[ys]:t.REPEAT,[nr]:t.CLAMP_TO_EDGE,[rh]:t.MIRRORED_REPEAT},Ue={[vn]:t.NEAREST,[n1]:t.NEAREST_MIPMAP_NEAREST,[Rl]:t.NEAREST_MIPMAP_LINEAR,[qn]:t.LINEAR,[vf]:t.LINEAR_MIPMAP_NEAREST,[Rr]:t.LINEAR_MIPMAP_LINEAR},Ie={[o1]:t.NEVER,[bx]:t.ALWAYS,[a1]:t.LESS,[Tx]:t.LEQUAL,[l1]:t.EQUAL,[Ax]:t.GEQUAL,[c1]:t.GREATER,[u1]:t.NOTEQUAL};function Ve(D,T){if(T.type===Li&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===qn||T.magFilter===vf||T.magFilter===Rl||T.magFilter===Rr||T.minFilter===qn||T.minFilter===vf||T.minFilter===Rl||T.minFilter===Rr)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(D,t.TEXTURE_WRAP_S,Re[T.wrapS]),t.texParameteri(D,t.TEXTURE_WRAP_T,Re[T.wrapT]),(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)&&t.texParameteri(D,t.TEXTURE_WRAP_R,Re[T.wrapR]),t.texParameteri(D,t.TEXTURE_MAG_FILTER,Ue[T.magFilter]),t.texParameteri(D,t.TEXTURE_MIN_FILTER,Ue[T.minFilter]),T.compareFunction&&(t.texParameteri(D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(D,t.TEXTURE_COMPARE_FUNC,Ie[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vn||T.minFilter!==Rl&&T.minFilter!==Rr||T.type===Li&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");t.texParameterf(D,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function qe(D,T){let ee=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",F),L(T));const he=T.source;let ue=p.get(he);ue===void 0&&(ue={},p.set(he,ue));const pe=j(T);if(pe!==D.__cacheKey){ue[pe]===void 0&&(ue[pe]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),ue[pe].usedTimes++;const xe=ue[D.__cacheKey];xe!==void 0&&(ue[D.__cacheKey].usedTimes--,xe.usedTimes===0&&O(T)),D.__cacheKey=pe,D.__webglTexture=ue[pe].texture}return ee}function We(D,T,ee){return Math.floor(Math.floor(D/ee)/T)}function st(D,T,ee,he){const pe=D.updateRanges;if(pe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,ee,he,T.data);else{pe.sort((R,J)=>R.start-J.start);let xe=0;for(let R=1;R<pe.length;R++){const J=pe[xe],q=pe[R],U=J.start+J.count,C=We(q.start,T.width,4),X=We(J.start,T.width,4);q.start<=U+1&&C===X&&We(q.start+q.count-1,T.width,4)===C?J.count=Math.max(J.count,q.start+q.count-J.start):(++xe,pe[xe]=q)}pe.length=xe+1;const oe=n.getParameter(t.UNPACK_ROW_LENGTH),I=n.getParameter(t.UNPACK_SKIP_PIXELS),Y=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let R=0,J=pe.length;R<J;R++){const q=pe[R],U=Math.floor(q.start/4),C=Math.ceil(q.count/4),X=U%T.width,ie=Math.floor(U/T.width),fe=C,re=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,X),n.pixelStorei(t.UNPACK_SKIP_ROWS,ie),n.texSubImage2D(t.TEXTURE_2D,0,X,ie,fe,re,ee,he,T.data)}D.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,oe),n.pixelStorei(t.UNPACK_SKIP_PIXELS,I),n.pixelStorei(t.UNPACK_SKIP_ROWS,Y)}}function _t(D,T,ee){let he=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=t.TEXTURE_3D);const ue=qe(D,T),pe=T.source;n.bindTexture(he,D.__webglTexture,t.TEXTURE0+ee);const xe=i.get(pe);if(pe.version!==xe.__version||ue===!0){if(n.activeTexture(t.TEXTURE0+ee),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const re=ut.getPrimaries(ut.workingColorSpace),we=T.colorSpace===Tr?null:ut.getPrimaries(T.colorSpace),He=T.colorSpace===Tr||re===we?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let I=m(T.image,!1,r.maxTextureSize);I=Ce(T,I);const Y=s.convert(T.format,T.colorSpace),R=s.convert(T.type);let J=E(T.internalFormat,Y,R,T.normalized,T.colorSpace,T.isVideoTexture);Ve(he,T);let q;const U=T.mipmaps,C=T.isVideoTexture!==!0,X=xe.__version===void 0||ue===!0,ie=pe.dataReady,fe=S(T,I);if(T.isDepthTexture)J=g(T.format===Cr,T.type),X&&(C?n.texStorage2D(t.TEXTURE_2D,1,J,I.width,I.height):n.texImage2D(t.TEXTURE_2D,0,J,I.width,I.height,0,Y,R,null));else if(T.isDataTexture)if(U.length>0){C&&X&&n.texStorage2D(t.TEXTURE_2D,fe,J,U[0].width,U[0].height);for(let re=0,we=U.length;re<we;re++)q=U[re],C?ie&&n.texSubImage2D(t.TEXTURE_2D,re,0,0,q.width,q.height,Y,R,q.data):n.texImage2D(t.TEXTURE_2D,re,J,q.width,q.height,0,Y,R,q.data);T.generateMipmaps=!1}else C?(X&&n.texStorage2D(t.TEXTURE_2D,fe,J,I.width,I.height),ie&&st(T,I,Y,R)):n.texImage2D(t.TEXTURE_2D,0,J,I.width,I.height,0,Y,R,I.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){C&&X&&n.texStorage3D(t.TEXTURE_2D_ARRAY,fe,J,U[0].width,U[0].height,I.depth);for(let re=0,we=U.length;re<we;re++)if(q=U[re],T.format!==Di)if(Y!==null)if(C){if(ie)if(T.layerUpdates.size>0){const He=vg(q.width,q.height,T.format,T.type);for(const Se of T.layerUpdates){const Be=q.data.subarray(Se*He/q.data.BYTES_PER_ELEMENT,(Se+1)*He/q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,re,0,0,Se,q.width,q.height,1,Y,Be)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,re,0,0,0,q.width,q.height,I.depth,Y,q.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,re,J,q.width,q.height,I.depth,0,q.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else C?ie&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,re,0,0,0,q.width,q.height,I.depth,Y,R,q.data):n.texImage3D(t.TEXTURE_2D_ARRAY,re,J,q.width,q.height,I.depth,0,Y,R,q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{C&&X&&n.texStorage2D(t.TEXTURE_2D,fe,J,U[0].width,U[0].height);for(let re=0,we=U.length;re<we;re++)q=U[re],T.format!==Di?Y!==null?C?ie&&n.compressedTexSubImage2D(t.TEXTURE_2D,re,0,0,q.width,q.height,Y,q.data):n.compressedTexImage2D(t.TEXTURE_2D,re,J,q.width,q.height,0,q.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):C?ie&&n.texSubImage2D(t.TEXTURE_2D,re,0,0,q.width,q.height,Y,R,q.data):n.texImage2D(t.TEXTURE_2D,re,J,q.width,q.height,0,Y,R,q.data)}else if(T.isDataArrayTexture)if(C){if(X&&n.texStorage3D(t.TEXTURE_2D_ARRAY,fe,J,I.width,I.height,I.depth),ie)if(T.layerUpdates.size>0){const re=vg(I.width,I.height,T.format,T.type);for(const we of T.layerUpdates){const He=I.data.subarray(we*re/I.data.BYTES_PER_ELEMENT,(we+1)*re/I.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,we,I.width,I.height,1,Y,R,He)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,Y,R,I.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,J,I.width,I.height,I.depth,0,Y,R,I.data);else if(T.isData3DTexture)C?(X&&n.texStorage3D(t.TEXTURE_3D,fe,J,I.width,I.height,I.depth),ie&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,Y,R,I.data)):n.texImage3D(t.TEXTURE_3D,0,J,I.width,I.height,I.depth,0,Y,R,I.data);else if(T.isFramebufferTexture){if(X)if(C)n.texStorage2D(t.TEXTURE_2D,fe,J,I.width,I.height);else{let re=I.width,we=I.height;for(let He=0;He<fe;He++)n.texImage2D(t.TEXTURE_2D,He,J,re,we,0,Y,R,null),re>>=1,we>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const re=t.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),I.parentNode!==re){re.appendChild(I),h.add(T),re.onpaint=we=>{const He=we.changedElements;for(const Se of h)He.includes(Se.image)&&(Se.needsUpdate=!0)},re.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,I);else{const He=t.RGBA,Se=t.RGBA,Be=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,He,Se,Be,I)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(U.length>0){if(C&&X){const re=ze(U[0]);n.texStorage2D(t.TEXTURE_2D,fe,J,re.width,re.height)}for(let re=0,we=U.length;re<we;re++)q=U[re],C?ie&&n.texSubImage2D(t.TEXTURE_2D,re,0,0,Y,R,q):n.texImage2D(t.TEXTURE_2D,re,J,Y,R,q);T.generateMipmaps=!1}else if(C){if(X){const re=ze(I);n.texStorage2D(t.TEXTURE_2D,fe,J,re.width,re.height)}ie&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Y,R,I)}else n.texImage2D(t.TEXTURE_2D,0,J,Y,R,I);x(T)&&T.mipmapsAutoUpdate===!0&&M(he),xe.__version=pe.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function $e(D,T,ee){if(T.image.length!==6)return;const he=qe(D,T),ue=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+ee);const pe=i.get(ue);if(ue.version!==pe.__version||he===!0){n.activeTexture(t.TEXTURE0+ee);const xe=ut.getPrimaries(ut.workingColorSpace),oe=T.colorSpace===Tr?null:ut.getPrimaries(T.colorSpace),I=T.colorSpace===Tr||xe===oe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,I);const Y=T.isCompressedTexture||T.image[0].isCompressedTexture,R=T.image[0]&&T.image[0].isDataTexture,J=[];for(let Se=0;Se<6;Se++)!Y&&!R?J[Se]=m(T.image[Se],!0,r.maxCubemapSize):J[Se]=R?T.image[Se].image:T.image[Se],J[Se]=Ce(T,J[Se]);const q=J[0],U=s.convert(T.format,T.colorSpace),C=s.convert(T.type);let X=E(T.internalFormat,U,C,T.normalized,T.colorSpace);const ie=T.isVideoTexture!==!0,fe=pe.__version===void 0||he===!0,re=ue.dataReady;let we=S(T,q);Ve(t.TEXTURE_CUBE_MAP,T);let He;if(T.isDepthTexture){if(X=g(T.format===Cr,T.type),fe)if(ie)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,X,q.width,q.height);else for(let Se=0;Se<6;Se++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,X,q.width,q.height,0,U,C,null)}else if(Y){ie&&fe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,we,X,q.width,q.height);for(let Se=0;Se<6;Se++){He=J[Se].mipmaps;for(let Be=0;Be<He.length;Be++){const je=He[Be];T.format!==Di?U!==null?ie?re&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Be,0,0,je.width,je.height,U,je.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Be,X,je.width,je.height,0,je.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?re&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Be,0,0,je.width,je.height,U,C,je.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Be,X,je.width,je.height,0,U,C,je.data)}}}else{if(He=T.mipmaps,ie&&fe){He.length>0&&we++;const Se=ze(J[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,we,X,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(R){ie?re&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,J[Se].width,J[Se].height,U,C,J[Se].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,X,J[Se].width,J[Se].height,0,U,C,J[Se].data);for(let Be=0;Be<He.length;Be++){const Ct=He[Be].image[Se].image;ie?re&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Be+1,0,0,Ct.width,Ct.height,U,C,Ct.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Be+1,X,Ct.width,Ct.height,0,U,C,Ct.data)}}else{ie?re&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,U,C,J[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,X,U,C,J[Se]);for(let Be=0;Be<He.length;Be++){const je=He[Be];ie?re&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Be+1,0,0,U,C,je.image[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Be+1,X,U,C,je.image[Se])}}}x(T)&&T.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),pe.__version=ue.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function it(D,T,ee,he,ue,pe){const xe=s.convert(ee.format,ee.colorSpace),oe=s.convert(ee.type),I=E(ee.internalFormat,xe,oe,ee.normalized,ee.colorSpace),Y=i.get(T),R=i.get(ee);if(R.__renderTarget=T,!Y.__hasExternalTextures){const J=Math.max(1,T.width>>pe),q=Math.max(1,T.height>>pe);ue===t.TEXTURE_3D||ue===t.TEXTURE_2D_ARRAY?n.texImage3D(ue,pe,I,J,q,T.depth,0,xe,oe,null):n.texImage2D(ue,pe,I,J,q,0,xe,oe,null)}n.bindFramebuffer(t.FRAMEBUFFER,D),Me(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,he,ue,R.__webglTexture,0,mt(T)):(ue===t.TEXTURE_2D||ue>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,he,ue,R.__webglTexture,pe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function kt(D,T,ee){if(t.bindRenderbuffer(t.RENDERBUFFER,D),T.depthBuffer){const he=T.depthTexture,ue=he&&he.isDepthTexture?he.type:null,pe=g(T.stencilBuffer,ue),xe=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Me(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,mt(T),pe,T.width,T.height):ee?t.renderbufferStorageMultisample(t.RENDERBUFFER,mt(T),pe,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,pe,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,xe,t.RENDERBUFFER,D)}else{const he=T.textures;for(let ue=0;ue<he.length;ue++){const pe=he[ue],xe=s.convert(pe.format,pe.colorSpace),oe=s.convert(pe.type),I=E(pe.internalFormat,xe,oe,pe.normalized,pe.colorSpace);Me(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,mt(T),I,T.width,T.height):ee?t.renderbufferStorageMultisample(t.RENDERBUFFER,mt(T),I,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,I,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function pt(D,T,ee){const he=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ue=i.get(T.depthTexture);ue.__renderTarget=T;const pe=he?T.depthTexture.image[0]:T.depthTexture.image;(!ue.__webglTexture||pe.width!==T.width||pe.height!==T.height)&&(pe.width=T.width,pe.height=T.height,T.depthTexture.needsUpdate=!0),he?_e(T.depthTexture,0):ce(T.depthTexture,0);const xe=ue.__webglTexture,oe=mt(T),I=he?t.TEXTURE_CUBE_MAP_POSITIVE_X+ee:t.TEXTURE_2D,Y=T.depthTexture.format===Cr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Vr)Me(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Y,I,xe,0,oe):t.framebufferTexture2D(t.FRAMEBUFFER,Y,I,xe,0);else if(T.depthTexture.format===Cr)Me(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Y,I,xe,0,oe):t.framebufferTexture2D(t.FRAMEBUFFER,Y,I,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(D){const T=i.get(D),ee=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const he=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){const ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",ue)};he.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=he}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(ee)for(let he=0;he<6;he++)pt(T.__webglFramebuffer[he],D,he);else D.texture.mipmaps.length>0?pt(T.__webglFramebuffer[0],D,0):pt(T.__webglFramebuffer,D,0);else if(ee){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=t.createRenderbuffer(),kt(T.__webglDepthbuffer[he],D,!1);else{const ue=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer[he];t.bindRenderbuffer(t.RENDERBUFFER,pe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ue,t.RENDERBUFFER,pe)}}else if(D.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),kt(T.__webglDepthbuffer,D,!1);else{const ue=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,pe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ue,t.RENDERBUFFER,pe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Xe(D,T,ee){const he=i.get(D);T!==void 0&&it(he.__webglFramebuffer,D,D.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),ee!==void 0&&Et(D)}function Bt(D){const T=D.texture,ee=i.get(D),he=i.get(T);D.addEventListener("dispose",z),L(D);const ue=D.textures,pe=D.isWebGLCubeRenderTarget===!0,xe=ue.length>1;if(xe||(he.__webglTexture===void 0&&(he.__webglTexture=t.createTexture()),he.__version=T.version,o.memory.textures++),pe){ee.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(T.mipmaps.length>0){ee.__webglFramebuffer[oe]=[];for(let I=0;I<T.mipmaps.length;I++)ee.__webglFramebuffer[oe][I]=t.createFramebuffer()}else ee.__webglFramebuffer[oe]=t.createFramebuffer()}else{if(T.mipmaps.length>0){ee.__webglFramebuffer=[];for(let oe=0;oe<T.mipmaps.length;oe++)ee.__webglFramebuffer[oe]=t.createFramebuffer()}else ee.__webglFramebuffer=t.createFramebuffer();if(xe)for(let oe=0,I=ue.length;oe<I;oe++){const Y=i.get(ue[oe]);Y.__webglTexture===void 0&&(Y.__webglTexture=t.createTexture(),o.memory.textures++)}if(D.samples>0&&Me(D)===!1){ee.__webglMultisampledFramebuffer=t.createFramebuffer(),ee.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let oe=0;oe<ue.length;oe++){const I=ue[oe];ee.__webglColorRenderbuffer[oe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,ee.__webglColorRenderbuffer[oe]);const Y=s.convert(I.format,I.colorSpace),R=s.convert(I.type),J=E(I.internalFormat,Y,R,I.normalized,I.colorSpace,D.isXRRenderTarget===!0),q=mt(D);t.renderbufferStorageMultisample(t.RENDERBUFFER,q,J,D.width,D.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+oe,t.RENDERBUFFER,ee.__webglColorRenderbuffer[oe])}t.bindRenderbuffer(t.RENDERBUFFER,null),D.depthBuffer&&(ee.__webglDepthRenderbuffer=t.createRenderbuffer(),kt(ee.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(pe){n.bindTexture(t.TEXTURE_CUBE_MAP,he.__webglTexture),Ve(t.TEXTURE_CUBE_MAP,T);for(let oe=0;oe<6;oe++)if(T.mipmaps.length>0)for(let I=0;I<T.mipmaps.length;I++)it(ee.__webglFramebuffer[oe][I],D,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,I);else it(ee.__webglFramebuffer[oe],D,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);x(T)?M(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(xe){for(let oe=0,I=ue.length;oe<I;oe++){const Y=ue[oe],R=i.get(Y);let J=t.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(J=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(J,R.__webglTexture),Ve(J,Y),it(ee.__webglFramebuffer,D,Y,t.COLOR_ATTACHMENT0+oe,J,0),x(Y)&&M(J)}n.unbindTexture()}else{let oe=t.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oe=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(oe,he.__webglTexture),Ve(oe,T),T.mipmaps.length>0)for(let I=0;I<T.mipmaps.length;I++)it(ee.__webglFramebuffer[I],D,T,t.COLOR_ATTACHMENT0,oe,I);else it(ee.__webglFramebuffer,D,T,t.COLOR_ATTACHMENT0,oe,0);x(T)?M(oe):T.mipmaps.length>0&&t.texParameteri(oe,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}D.depthBuffer&&Et(D)}function Z(D){const T=D.textures;for(let ee=0,he=T.length;ee<he;ee++){const ue=T[ee];if(x(ue)&&ue.mipmapsAutoUpdate===!0){const pe=w(D),xe=i.get(ue).__webglTexture;n.bindTexture(pe,xe),M(pe),n.unbindTexture()}}}const Ht=[];function Je(D){if(D.samples>0){if(Me(D)===!1){const T=D.textures,ee=D.width,he=D.height;let ue=t.COLOR_BUFFER_BIT;const pe=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xe=i.get(D),oe=T.length>1;if(oe)for(let Y=0;Y<T.length;Y++)n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Y=0;Y<T.length;Y++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ue|=t.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ue|=t.STENCIL_BUFFER_BIT)),oe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,xe.__webglColorRenderbuffer[Y]);const R=i.get(T[Y]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,R,0)}t.blitFramebuffer(0,0,ee,he,0,0,ee,he,ue,t.NEAREST),l===!0&&(Ht.length=0,Ht.push(t.COLOR_ATTACHMENT0+Y),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ht.push(pe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ht))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),oe)for(let Y=0;Y<T.length;Y++){n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.RENDERBUFFER,xe.__webglColorRenderbuffer[Y]);const R=i.get(T[Y]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.TEXTURE_2D,R,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){const T=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function mt(D){return Math.min(r.maxSamples,D.samples)}function Me(D){const T=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function lt(D){const T=o.render.frame;f.get(D)!==T&&(f.set(D,T),D.update())}function Ce(D,T){const ee=D.colorSpace,he=D.format,ue=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ee!==au&&ee!==Tr&&(ut.getTransfer(ee)===wt?(he!==Di||ue!==ii)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",ee)),T}function ze(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=Q,this.getTextureUnits=V,this.setTextureUnits=de,this.setTexture2D=ce,this.setTexture2DArray=ve,this.setTexture3D=ge,this.setTextureCube=_e,this.rebindTextures=Xe,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Me,this.dispose=K}function z2(t,e){function n(i,r=Tr){let s;const o=ut.getTransfer(r);if(i===ii)return t.UNSIGNED_BYTE;if(i===$p)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Kp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Mx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Sx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===xx)return t.BYTE;if(i===yx)return t.SHORT;if(i===$a)return t.UNSIGNED_SHORT;if(i===qp)return t.INT;if(i===Xi)return t.UNSIGNED_INT;if(i===Li)return t.FLOAT;if(i===On)return t.HALF_FLOAT;if(i===wx)return t.ALPHA;if(i===Ex)return t.RGB;if(i===Di)return t.RGBA;if(i===Vr)return t.DEPTH_COMPONENT;if(i===Cr)return t.DEPTH_STENCIL;if(i===Zp)return t.RED;if(i===Qp)return t.RED_INTEGER;if(i===Ms)return t.RG;if(i===Jp)return t.RG_INTEGER;if(i===jp)return t.RGBA_INTEGER;if(i===Ac||i===bc||i===Rc||i===Cc)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ac)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ac)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sh||i===oh||i===ah||i===lh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===sh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ah)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ch||i===uh||i===fh||i===dh||i===hh||i===su||i===ph)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ch||i===uh)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===fh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===dh)return s.COMPRESSED_R11_EAC;if(i===hh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===su)return s.COMPRESSED_RG11_EAC;if(i===ph)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mh||i===gh||i===vh||i===_h||i===xh||i===yh||i===Mh||i===Sh||i===wh||i===Eh||i===Th||i===Ah||i===bh||i===Rh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===mh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_h)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Th)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ah)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ch||i===Ph||i===Lh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ch)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ph)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dh||i===Ih||i===ou||i===Nh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Dh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ih)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ou)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ao?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const k2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class H2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Gx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Un({vertexShader:k2,fragmentShader:B2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ne(new Pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class G2 extends Es{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,p=null,_=null;const y=typeof XRWebGLBinding<"u",v=new H2,d={},m=n.getContextAttributes();let x=null,M=null;const w=[],E=[],g=new ke;let S=null,L=null;const A=new ni;A.viewport=new Ft;const F=new ni;F.viewport=new Ft;const z=[A,F],B=new Q1;let N=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ce=w[j];return ce===void 0&&(ce=new Af,w[j]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(j){let ce=w[j];return ce===void 0&&(ce=new Af,w[j]=ce),ce.getGripSpace()},this.getHand=function(j){let ce=w[j];return ce===void 0&&(ce=new Af,w[j]=ce),ce.getHandSpace()};function te(j){const ce=E.indexOf(j.inputSource);if(ce===-1)return;const ve=w[ce];ve!==void 0&&(ve.update(j.inputSource,j.frame,c||o),ve.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){r.removeEventListener("select",te),r.removeEventListener("selectstart",te),r.removeEventListener("selectend",te),r.removeEventListener("squeeze",te),r.removeEventListener("squeezestart",te),r.removeEventListener("squeezeend",te),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",k);for(let j=0;j<w.length;j++){const ce=E[j];ce!==null&&(E[j]=null,w[j].disconnect(ce))}N=null,K=null,v.reset();for(const j in d)delete d[j];if(e.setRenderTarget(x),p=null,u=null,h=null,r=null,M=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),L!==null){const j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",te),r.addEventListener("selectstart",te),r.addEventListener("selectend",te),r.addEventListener("squeeze",te),r.addEventListener("squeezestart",te),r.addEventListener("squeezeend",te),r.addEventListener("end",O),r.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,ge=null,_e=null;m.depth&&(_e=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ve=m.stencil?Cr:Vr,ge=m.stencil?Ao:Xi);const Re={colorFormat:n.RGBA8,depthFormat:_e,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Re),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new zn(u.textureWidth,u.textureHeight,{format:Di,type:ii,depthTexture:new bo(u.textureWidth,u.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ve={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,ve),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new zn(p.framebufferWidth,p.framebufferHeight,{format:Di,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Te.setContext(r),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(j){for(let ce=0;ce<j.removed.length;ce++){const ve=j.removed[ce],ge=E.indexOf(ve);ge>=0&&(E[ge]=null,w[ge].disconnect(ve))}for(let ce=0;ce<j.added.length;ce++){const ve=j.added[ce];let ge=E.indexOf(ve);if(ge===-1){for(let Re=0;Re<w.length;Re++)if(Re>=E.length){E.push(ve),ge=Re;break}else if(E[Re]===null){E[Re]=ve,ge=Re;break}if(ge===-1)break}const _e=w[ge];_e&&_e.connect(ve)}}function H(j,ce){ce===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ce.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let ce=j.near,ve=j.far;v.texture!==null&&(v.depthNear>0&&(ce=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),B.near=F.near=A.near=ce,B.far=F.far=A.far=ve,(N!==B.near||K!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),N=B.near,K=B.far),B.layers.mask=j.layers.mask|6,A.layers.mask=B.layers.mask&-5,F.layers.mask=B.layers.mask&-3;const ge=j.parent,_e=B.cameras;H(B,ge);for(let Re=0;Re<_e.length;Re++)H(_e[Re],ge);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),Q(j,B,ge)};function Q(j,ce,ve){ve===null?j.matrix.copy(ce.matrixWorld):(j.matrix.copy(ve.matrixWorld),j.matrix.invert(),j.matrix.multiply(ce.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ce.projectionMatrix),j.projectionMatrixInverse.copy(ce.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Fh*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(B)},this.getCameraTexture=function(j){return d[j]};let V=null;function de(j,ce){if(f=ce.getViewerPose(c||o),_=ce,f!==null){const ve=f.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ge=!1;ve.length!==B.cameras.length&&(B.cameras.length=0,ge=!0);for(let Ie=0;Ie<ve.length;Ie++){const Ve=ve[Ie];let qe=null;if(p!==null)qe=p.getViewport(Ve);else{const st=h.getViewSubImage(u,Ve);qe=st.viewport,Ie===0&&(e.setRenderTargetTextures(M,st.colorTexture,st.depthStencilTexture),e.setRenderTarget(M))}let We=z[Ie];We===void 0&&(We=new ni,We.layers.enable(Ie),We.viewport=new Ft,z[Ie]=We),We.matrix.fromArray(Ve.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Ve.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(qe.x,qe.y,qe.width,qe.height),Ie===0&&(B.matrix.copy(We.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ge===!0&&B.cameras.push(We)}const _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();const Ie=h.getDepthInformation(ve[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(Ie,r.renderState)}if(_e&&_e.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let Ie=0;Ie<ve.length;Ie++){const Ve=ve[Ie].camera;if(Ve){let qe=d[Ve];qe||(qe=new Gx,d[Ve]=qe);const We=h.getCameraImage(Ve);qe.sourceTexture=We}}}}for(let ve=0;ve<w.length;ve++){const ge=E[ve],_e=w[ve];ge!==null&&_e!==void 0&&_e.update(ge,ce,c||o)}V&&V(j,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),_=null}const Te=new $x;Te.setAnimationLoop(de),this.setAnimationLoop=function(j){V=j},this.dispose=function(){}}}const V2=new Mt,ry=new tt;ry.set(-1,0,0,0,1,0,0,0,1);function W2(t,e){function n(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,Vx(t)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,m,x,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),h(v,d)):d.isMeshPhongMaterial?(s(v,d),f(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),u(v,d),d.isMeshPhysicalMaterial&&p(v,d,M)):d.isMeshMatcapMaterial?(s(v,d),_(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),y(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,m,x):d.isSpriteMaterial?c(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,n(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,n(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===bn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,n(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===bn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,n(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,n(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const m=e.get(d),x=m.envMap,M=m.envMapRotation;x&&(v.envMap.value=x,v.envMapRotation.value.setFromMatrix4(V2.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(ry),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,n(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,m,x){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*m,v.scale.value=x*.5,d.map&&(v.map.value=d.map,n(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,n(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function f(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function h(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function u(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,m){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===bn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,d){d.matcap&&(v.matcap.value=d.matcap)}function y(v,d){const m=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function X2(t,e,n,i){let r={},s={};function o(m,x){const M=x.program;i.uniformBlockBinding(m,M,r[m.id])}function a(m,x){let M=r[m.id];M===void 0&&(_(m),M=l(m),r[m.id]=M,m.addEventListener("dispose",v));const w=x.program;i.updateUBOMapping(m,w);const E=e.render.frame;s[m.id]!==E&&(c(m),s[m.id]=E)}function l(m){const x=t.createBuffer(),M=m.__size,w=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,M,w),t.bindBuffer(t.UNIFORM_BUFFER,null),x}function c(m){const x=r[m.id],M=m.uniforms,w=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let E=0,g=M.length;E<g;E++){const S=M[E];if(Array.isArray(S))for(let L=0,A=S.length;L<A;L++)f(S[L],E,L,w);else f(S,E,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(m,x,M,w){if(u(m,x,M,w)===!0){const E=m.__offset,g=m.value;if(Array.isArray(g)){let S=0;for(let L=0;L<g.length;L++){const A=g[L],F=y(A,!0);h(A,m.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,m.__data)}}function h(m,x,M){typeof m=="number"||typeof m=="boolean"?x[M]=m:m.isMatrix3?(x[M]=m.elements[0],x[M+1]=m.elements[1],x[M+2]=m.elements[2],x[M+3]=0,x[M+4]=m.elements[3],x[M+5]=m.elements[4],x[M+6]=m.elements[5],x[M+7]=0,x[M+8]=m.elements[6],x[M+9]=m.elements[7],x[M+10]=m.elements[8],x[M+11]=0):ArrayBuffer.isView(m)?x.set(m.subarray(0,x.length-M),M):m.toArray(x,M)}function u(m,x,M,w){const E=m.value,g=x+"_"+M;if(Array.isArray(E)){w[g]===void 0&&(w[g]=[]);const S=w[g];let L=!1;for(let A=0;A<E.length;A++)p(E[A],S,A)===!0&&(L=!0);return L}return p(E,w,g)}function p(m,x,M){if(x[M]===void 0)return typeof m=="number"||typeof m=="boolean"?x[M]=m:ArrayBuffer.isView(m)?x[M]=m.slice():x[M]=m.clone(),!0;{const w=x[M];if(typeof m=="number"||typeof m=="boolean"){if(w!==m)return x[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(w.equals(m)===!1)return w.copy(m),!0}}return!1}function _(m){const x=m.uniforms;let M=0;const w=16;for(let g=0,S=x.length;g<S;g++){const L=Array.isArray(x[g])?x[g]:[x[g]];for(let A=0,F=L.length;A<F;A++){const z=L[A],B=Array.isArray(z.value)?z.value:[z.value],N=Array.isArray(x[g])||Array.isArray(z.value);let K=M;for(let O=0,k=B.length;O<k;O++){const H=B[O],Q=y(H,N),V=M%w,de=V%Q.boundary,Te=V+de;M+=de,Te!==0&&w-Te<Q.storage&&(M+=w-Te),O===0&&(K=M),M+=Q.storage}const te=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new te((M-K)/Float32Array.BYTES_PER_ELEMENT),z.__offset=K}}const E=M%w;return E>0&&(M+=w-E),m.__size=M,m.__cache={},this}function y(m,x){const M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",m),x===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(m){const x=m.target;x.removeEventListener("dispose",v),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const m in r)t.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:d}}const Y2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ki=null;function q2(){return ki===null&&(ki=new rm(Y2,16,16,Ms,On),ki.name="DFG_LUT",ki.minFilter=qn,ki.magFilter=qn,ki.wrapS=nr,ki.wrapT=nr,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}class $2{constructor(e={}){const{canvas:n=d1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ii}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;const y=p,v=new Set([jp,Jp,Qp]),d=new Set([ii,Xi,$a,Ao,$p,Kp]),m=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const g=[],S=[];let L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let F=!1,z=null,B=null,N=null,K=null;this._outputColorSpace=Vn;let te=0,O=0,k=null,H=-1,Q=null;const V=new Ft,de=new Ft;let Te=null;const j=new Ge(0);let ce=0,ve=n.width,ge=n.height,_e=1,Re=null,Ue=null;const Ie=new Ft(0,0,ve,ge),Ve=new Ft(0,0,ve,ge);let qe=!1;const We=new Za,st=new sm;let _t=!1,$e=!1;const it=new Mt,kt=new $,pt=new Ft,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function Bt(){return k===null?_e:1}let Z=i;function Ht(b,W){return n.getContext(b,W)}let Je,mt,Me,lt,Ce,ze,D,T,ee,he,ue,pe,xe,oe,I,Y,R,J,q,U,C,X,ie;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Bp}`),n.addEventListener("webglcontextlost",we,!1),n.addEventListener("webglcontextrestored",He,!1),n.addEventListener("webglcontextcreationerror",Se,!1),Z===null){const W="webgl2";if(Z=Ht(W,b),Z===null)throw Ht(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(b){throw n.removeEventListener("webglcontextlost",we,!1),n.removeEventListener("webglcontextrestored",He,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),xt("WebGLRenderer: "+b.message),b}function fe(){Je=new QT(Z),Je.init(),C=new z2(Z,Je),mt=new BT(Z,Je,e,C),Me=new F2(Z,Je),mt.reversedDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),B=Z.createFramebuffer(),N=Z.createFramebuffer(),K=Z.createFramebuffer(),lt=new eA(Z),Ce=new S2,ze=new O2(Z,Je,Me,Ce,mt,C,lt),D=new ZT(A),T=new nw(Z),X=new zT(Z,T),ee=new JT(Z,T,lt,X),he=new nA(Z,ee,T,X,lt),J=new tA(Z,mt,ze),I=new HT(Ce),ue=new M2(A,D,Je,mt,X,I),pe=new W2(A,Ce),xe=new E2,oe=new P2(Je),R=new OT(A,D,Me,he,_,l),Y=new U2(A,he,mt),ie=new X2(Z,lt,mt,Me),q=new kT(Z,Je,lt),U=new jT(Z,Je,lt),lt.programs=ue.programs,A.capabilities=mt,A.extensions=Je,A.properties=Ce,A.renderLists=xe,A.shadowMap=Y,A.state=Me,A.info=lt}y!==ii&&(L=new rA(y,n.width,n.height,a,r,s));const re=new G2(A,Z);this.xr=re,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const b=Je.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Je.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(b){b!==void 0&&(_e=b,this.setSize(ve,ge,!1))},this.getSize=function(b){return b.set(ve,ge)},this.setSize=function(b,W,se=!0){if(re.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=b,ge=W,n.width=Math.floor(b*_e),n.height=Math.floor(W*_e),se===!0&&(n.style.width=b+"px",n.style.height=W+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(ve*_e,ge*_e).floor()},this.setDrawingBufferSize=function(b,W,se){ve=b,ge=W,_e=se,n.width=Math.floor(b*se),n.height=Math.floor(W*se),this.setViewport(0,0,b,W)},this.setEffects=function(b){if(y===ii){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let W=0;W<b.length;W++)if(b[W].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(V)},this.getViewport=function(b){return b.copy(Ie)},this.setViewport=function(b,W,se,P){b.isVector4?Ie.set(b.x,b.y,b.z,b.w):Ie.set(b,W,se,P),Me.viewport(V.copy(Ie).multiplyScalar(Bt()).round())},this.getScissor=function(b){return b.copy(Ve)},this.setScissor=function(b,W,se,P){b.isVector4?Ve.set(b.x,b.y,b.z,b.w):Ve.set(b,W,se,P),Me.scissor(de.copy(Ve).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(b){Me.setScissorTest(qe=b)},this.setOpaqueSort=function(b){Re=b},this.setTransparentSort=function(b){Ue=b},this.getClearColor=function(b){return b.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(b=!0,W=!0,se=!0){let P=0;if(b){let G=!1;if(k!==null){const ne=k.texture.format;G=v.has(ne)}if(G){const ne=k.texture.type,me=d.has(ne),le=R.getClearColor(),ae=R.getClearAlpha(),Ee=le.r,De=le.g,Ye=le.b;me?(m[0]=Ee,m[1]=De,m[2]=Ye,m[3]=ae,Z.clearBufferuiv(Z.COLOR,0,m)):(x[0]=Ee,x[1]=De,x[2]=Ye,x[3]=ae,Z.clearBufferiv(Z.COLOR,0,x))}else P|=Z.COLOR_BUFFER_BIT}W&&(P|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(P|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P!==0&&Z.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),z=b},this.dispose=function(){n.removeEventListener("webglcontextlost",we,!1),n.removeEventListener("webglcontextrestored",He,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),R.dispose(),xe.dispose(),oe.dispose(),ze.dispose(),Ce.dispose(),D.dispose(),he.dispose(),ee.dispose(),X.dispose(),ie.dispose(),ue.dispose(),re.dispose(),re.removeEventListener("sessionstart",Gt),re.removeEventListener("sessionend",rt),ft.stop()};function we(b){b.preventDefault(),uu("WebGLRenderer: Context Lost."),F=!0}function He(){uu("WebGLRenderer: Context Restored."),F=!1;const b=lt.autoReset,W=Y.enabled,se=Y.autoUpdate,P=Y.needsUpdate,G=Y.type;fe(),lt.autoReset=b,Y.enabled=W,Y.autoUpdate=se,Y.needsUpdate=P,Y.type=G}function Se(b){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Be(b){const W=b.target;W.removeEventListener("dispose",Be),je(W)}function je(b){Ct(b),Ce.remove(b)}function Ct(b){const W=Ce.get(b).programs;W!==void 0&&(W.forEach(function(se){ue.releaseProgram(se)}),b.isShaderMaterial&&ue.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,se,P,G,ne){W===null&&(W=Et);const me=G.isMesh&&G.matrixWorld.determinantAffine()<0,le=Rs(b,W,se,P,G);Me.setMaterial(P,me);let ae=se.index,Ee=1;if(P.wireframe===!0){if(ae=ee.getWireframeAttribute(se),ae===void 0)return;Ee=2}const De=se.drawRange,Ye=se.attributes.position;let Ae=De.start*Ee,Ze=(De.start+De.count)*Ee;ne!==null&&(Ae=Math.max(Ae,ne.start*Ee),Ze=Math.min(Ze,(ne.start+ne.count)*Ee)),ae!==null?(Ae=Math.max(Ae,0),Ze=Math.min(Ze,ae.count)):Ye!=null&&(Ae=Math.max(Ae,0),Ze=Math.min(Ze,Ye.count));const ot=Ze-Ae;if(ot<0||ot===1/0)return;X.setup(G,P,le,se,ae);let gt,St=q;if(ae!==null&&(gt=T.get(ae),St=U,St.setIndex(gt)),G.isMesh)P.wireframe===!0?(Me.setLineWidth(P.wireframeLinewidth*Bt()),St.setMode(Z.LINES)):St.setMode(Z.TRIANGLES);else if(G.isLine){let Kt=P.linewidth;Kt===void 0&&(Kt=1),Me.setLineWidth(Kt*Bt()),G.isLineSegments?St.setMode(Z.LINES):G.isLineLoop?St.setMode(Z.LINE_LOOP):St.setMode(Z.LINE_STRIP)}else G.isPoints?St.setMode(Z.POINTS):G.isSprite&&St.setMode(Z.TRIANGLES);if(G.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))St.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Kt=G._multiDrawStarts,Fe=G._multiDrawCounts,ln=G._multiDrawCount,vt=ae?T.get(ae).bytesPerElement:1,tn=Ce.get(P).currentProgram.getUniforms();for(let Zt=0;Zt<ln;Zt++)tn.setValue(Z,"_gl_DrawID",Zt),St.render(Kt[Zt]/vt,Fe[Zt])}else if(G.isInstancedMesh)St.renderInstances(Ae,ot,G.count);else if(se.isInstancedBufferGeometry){const Kt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Fe=Math.min(se.instanceCount,Kt);St.renderInstances(Ae,ot,Fe)}else St.render(Ae,ot)};function Xt(b,W,se,P){z!==null&&b.isNodeMaterial&&z.setObject(P,b),_t===!0&&I.setState(b,se,!1),b.transparent===!0&&b.side===hi&&b.forceSinglePass===!1?(b.side=bn,b.needsUpdate=!0,jr(b,W,P),b.side=xs,b.needsUpdate=!0,jr(b,W,P),b.side=hi):jr(b,W,P)}this.compile=function(b,W,se=null){se===null&&(se=b),z!==null&&z.renderStart(b,W,se),E=oe.get(se),E.init(W),S.push(E),se.traverseVisible(function(G){G.isLight&&G.layers.test(W.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),b!==se&&b.traverseVisible(function(G){G.isLight&&G.layers.test(W.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),z!==null&&z.updateLights(E.state.lightsArray),$e=this.localClippingEnabled,_t=I.init(this.clippingPlanes,$e),_t===!0&&I.setGlobalState(this.clippingPlanes,W),z!==null&&Y.render(E.state.shadowsArray,se,W);const P=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ne=G.material;if(ne)if(Array.isArray(ne))for(let me=0;me<ne.length;me++){const le=ne[me];Xt(le,se,W,G),P.add(le)}else Xt(ne,se,W,G),P.add(ne)}),E=S.pop(),z!==null&&z.renderEnd(),P},this.compileAsync=function(b,W,se=null){const P=this.compile(b,W,se);return new Promise(G=>{function ne(){if(P.forEach(function(me){const ae=Ce.get(me).currentProgram;(ae===void 0||ae.isReady())&&P.delete(me)}),P.size===0){G(b);return}setTimeout(ne,10)}Je.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let an=null;function Hn(b){an&&an(b)}function Gt(){ft.stop()}function rt(){ft.start()}const ft=new $x;ft.setAnimationLoop(Hn),typeof self<"u"&&ft.setContext(self),this.setAnimationLoop=function(b){an=b,re.setAnimationLoop(b),b===null?ft.stop():ft.start()},re.addEventListener("sessionstart",Gt),re.addEventListener("sessionend",rt),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;z!==null&&z.renderStart(b,W);const se=re.enabled===!0&&re.isPresenting===!0,P=L!==null&&(k===null||se)&&L.begin(A,k);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(W),W=re.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,W,k),E=oe.get(b,S.length),E.init(W),E.state.textureUnits=ze.getTextureUnits(),S.push(E),it.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?st.setFromArrayCamera(W):We.setFromProjectionMatrix(it,Ii,W.reversedDepth),$e=this.localClippingEnabled,_t=I.init(this.clippingPlanes,$e),w=xe.get(b,g.length),w.init(),g.push(w),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){const me=A.xr.getDepthSensingMesh();me!==null&&It(me,W,-1/0,A.sortObjects)}It(b,W,0,A.sortObjects),w.finish(),z!==null&&z.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(Re,Ue),Xe=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Xe&&R.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),_t===!0&&I.beginShadows();const G=E.state.shadowsArray;if(Y.render(G,b,W),_t===!0&&I.endShadows(),(P&&L.hasRenderPass())===!1){const me=w.opaque,le=w.transmissive;if(E.setupLights(),W.isArrayCamera){const ae=W.cameras;if(le.length>0)for(let Ee=0,De=ae.length;Ee<De;Ee++){const Ye=ae[Ee];Uo(me,le,b,Ye)}Xe&&R.render(b);for(let Ee=0,De=ae.length;Ee<De;Ee++){const Ye=ae[Ee];yi(w,b,Ye,Ye.viewport)}}else le.length>0&&Uo(me,le,b,W),Xe&&R.render(b),yi(w,b,W)}k!==null&&O===0&&(ze.updateMultisampleRenderTarget(k),ze.updateRenderTargetMipmap(k)),P&&L.end(A),b.isScene===!0&&b.onAfterRender(A,b,W),X.resetDefaultState(),H=-1,Q=null,S.pop(),S.length>0?(E=S[S.length-1],ze.setTextureUnits(E.state.textureUnits),_t===!0&&I.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,z!==null&&z.renderEnd()};function It(b,W,se,P){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)se=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){const me=W.isArrayCamera?st:We;if(!b.frustumCulled||b.intersectsFrustum(me)){P&&pt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(it);const le=he.update(b),ae=b.material;ae.visible&&w.push(b,le,ae,se,pt.z,null,W)}}else if(b.isMesh||b.isLine||b.isPoints){const me=W.isArrayCamera?st:We;if(!b.frustumCulled||b.intersectsFrustum(me)){const le=he.update(b),ae=b.material;if(P&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),pt.copy(b.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),pt.copy(le.boundingSphere.center)),pt.applyMatrix4(b.matrixWorld).applyMatrix4(it)),Array.isArray(ae)){const Ee=le.groups;for(let De=0,Ye=Ee.length;De<Ye;De++){const Ae=Ee[De],Ze=ae[Ae.materialIndex];Ze&&Ze.visible&&w.push(b,le,Ze,se,pt.z,Ae,W)}}else ae.visible&&w.push(b,le,ae,se,pt.z,null,W)}}}const ne=b.children;for(let me=0,le=ne.length;me<le;me++)It(ne[me],W,se,P)}function yi(b,W,se,P){const{opaque:G,transmissive:ne,transparent:me}=b;E.setupLightsView(se),_t===!0&&I.setGlobalState(A.clippingPlanes,se),P&&Me.viewport(V.copy(P)),G.length>0&&Jr(G,W,se),ne.length>0&&Jr(ne,W,se),me.length>0&&Jr(me,W,se),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Uo(b,W,se,P){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[P.id]===void 0){const Ae=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[P.id]=new zn(1,1,{generateMipmaps:!0,type:Ae?On:ii,minFilter:Rr,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const ne=E.state.transmissionRenderTarget[P.id],me=P.viewport||V;ne.setSize(me.z*A.transmissionResolutionScale,me.w*A.transmissionResolutionScale);const le=A.getRenderTarget(),ae=A.getActiveCubeFace(),Ee=A.getActiveMipmapLevel();A.setRenderTarget(ne),A.getClearColor(j),ce=A.getClearAlpha(),ce<1&&A.setClearColor(16777215,.5),A.clear(),Xe&&R.render(se);const De=A.toneMapping;A.toneMapping=rr;const Ye=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),E.setupLightsView(P),_t===!0&&I.setGlobalState(A.clippingPlanes,P),Jr(b,se,P),ze.updateMultisampleRenderTarget(ne),ze.updateRenderTargetMipmap(ne),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ze=0,ot=W.length;Ze<ot;Ze++){const gt=W[Ze],{object:St,geometry:Kt,material:Fe,group:ln}=gt;if(Fe.side===hi&&St.layers.test(P.layers)){const vt=Fe.side;Fe.side=bn,Fe.needsUpdate=!0,ol(St,se,P,Kt,Fe,ln),Fe.side=vt,Fe.needsUpdate=!0,Ae=!0}}Ae===!0&&(ze.updateMultisampleRenderTarget(ne),ze.updateRenderTargetMipmap(ne))}A.setRenderTarget(le,ae,Ee),A.setClearColor(j,ce),Ye!==void 0&&(P.viewport=Ye),A.toneMapping=De}function Jr(b,W,se){const P=W.isScene===!0?W.overrideMaterial:null;for(let G=0,ne=b.length;G<ne;G++){const me=b[G],{object:le,geometry:ae,group:Ee}=me;let De=me.material;De.allowOverride===!0&&P!==null&&(De=P),le.layers.test(se.layers)&&ol(le,W,se,ae,De,Ee)}}function ol(b,W,se,P,G,ne){z!==null&&G.isNodeMaterial&&z.setObject(b,G),b.onBeforeRender(A,W,se,P,G,ne),b.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(A,W,se,P,b,ne),G.transparent===!0&&G.side===hi&&G.forceSinglePass===!1?(G.side=bn,G.needsUpdate=!0,A.renderBufferDirect(se,W,P,G,b,ne),G.side=xs,G.needsUpdate=!0,A.renderBufferDirect(se,W,P,G,b,ne),G.side=hi):A.renderBufferDirect(se,W,P,G,b,ne),b.onAfterRender(A,W,se,P,G,ne)}function al(b){let W=0;for(const se of b)se.texture!==null&&W++;return W}function jr(b,W,se){W.isScene!==!0&&(W=Et);const P=Ce.get(b),G=E.state.lights,ne=E.state.shadowsArray,me=G.state.version,le=ue.getParameters(b,G.state,ne,W,se,E.state.lightProbeGridArray),ae=ue.getProgramCacheKey(le);let Ee=P.programs;P.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?W.environment:null,P.fog=W.fog;const De=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;P.envMap=D.get(b.envMap||P.environment,De),P.envMapRotation=P.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,Ee===void 0&&(b.addEventListener("dispose",Be),Ee=new Map,P.programs=Ee,P.programVariants=new Map);let Ye=Ee.get(ae);if(Ye!==void 0){if(P.currentProgram===Ye&&P.lightsStateVersion===me)return Fo(b,le),Ye}else le.uniforms=ue.getUniforms(b),z!==null&&b.isNodeMaterial&&z.build(b,se,le),b.onBeforeCompile(le,A),Ye=ue.acquireProgram(le,ae),Ee.set(ae,Ye),P.uniforms=le.uniforms;const Ae=P.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ae.clippingPlanes=I.uniform),Fo(b,le),P.needsLights=Yi(b),P.lightsStateVersion=me,P.needsLights&&(Ae.ambientLightColor.value=G.state.ambient,Ae.lightProbe.value=G.state.probe,Ae.sunLights.value=G.state.sun,Ae.sunLightShadows.value=G.state.sunShadow,Ae.directionalLights.value=G.state.directional,Ae.directionalLightShadows.value=G.state.directionalShadow,Ae.spotLights.value=G.state.spot,Ae.spotLightShadows.value=G.state.spotShadow,Ae.rectAreaLights.value=G.state.rectArea,Ae.ltc_1.value=G.state.rectAreaLTC1,Ae.ltc_2.value=G.state.rectAreaLTC2,Ae.pointLights.value=G.state.point,Ae.pointLightShadows.value=G.state.pointShadow,Ae.hemisphereLights.value=G.state.hemi,Ae.sunShadowMatrix.value=G.state.sunShadowMatrix,Ae.sunShadowCascade.value=G.state.sunShadowCascade,Ae.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ae.spotLightMatrix.value=G.state.spotLightMatrix,Ae.spotLightMap.value=G.state.spotLightMap,Ae.pointShadowMatrix.value=G.state.pointShadowMatrix),P.numLightProbeGrids=al(E.state.lightProbeGridArray),P.currentProgram=Ye,P.uniformsList=null,Ye}function ll(b,W,se,P,G){const ne=Ce.get(b),me=ne.currentProgram.id+","+P+","+G;let le=ne.programVariants.get(me);return le===void 0?(le=jr(b,W,se),ne.programVariants.set(me,le)):(ne.currentProgram=le,ne.uniformsList=null,ne.outputColorSpace=P,ne.toneMapping=G),le}function cl(b){if(b.uniformsList===null){const W=b.currentProgram.getUniforms();b.uniformsList=Dc.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function Fo(b,W){const se=Ce.get(b);se.outputColorSpace=W.outputColorSpace,se.batching=W.batching,se.batchingColor=W.batchingColor,se.instancing=W.instancing,se.instancingColor=W.instancingColor,se.instancingMorph=W.instancingMorph,se.skinning=W.skinning,se.morphTargets=W.morphTargets,se.morphNormals=W.morphNormals,se.morphColors=W.morphColors,se.morphTargetsCount=W.morphTargetsCount,se.numClippingPlanes=W.numClippingPlanes,se.numIntersection=W.numClipIntersection,se.vertexAlphas=W.vertexAlphas,se.vertexTangents=W.vertexTangents,se.toneMapping=W.toneMapping}function Rs(b,W,se,P,G){W.isScene!==!0&&(W=Et),ze.resetTextureUnits();const ne=W.fog,me=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?W.environment:null,le=k===null?A.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ut.workingColorSpace,ae=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap,Ee=D.get(P.envMap||me,ae),De=P.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Ye=!!se.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),Ae=!!se.morphAttributes.position,Ze=!!se.morphAttributes.normal,ot=!!se.morphAttributes.color;let gt=rr;P.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(gt=A.toneMapping);const St=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Kt=St!==void 0?St.length:0,Fe=Ce.get(P),ln=E.state.lights;if(_t===!0&&($e===!0||b!==Q)){const Pe=b===Q&&P.id===H;I.setState(P,b,Pe)}let vt=!1,tn=!1;P.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==ln.state.version||G.isBatchedMesh&&Fe.batching===!1||!G.isBatchedMesh&&Fe.batching===!0||G.isBatchedMesh&&Fe.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Fe.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Fe.instancing===!1||!G.isInstancedMesh&&Fe.instancing===!0||G.isSkinnedMesh&&Fe.skinning===!1||!G.isSkinnedMesh&&Fe.skinning===!0||G.isInstancedMesh&&Fe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Fe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Fe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Fe.instancingMorph===!1&&G.morphTexture!==null||Fe.envMap!==Ee||P.fog===!0&&Fe.fog!==ne||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==I.numPlanes||Fe.numIntersection!==I.numIntersection)||Fe.vertexAlphas!==De||Fe.vertexTangents!==Ye||Fe.morphTargets!==Ae||Fe.morphNormals!==Ze||Fe.morphColors!==ot||Fe.morphTargetsCount!==Kt||Fe.numLightProbeGrids!==al(E.state.lightProbeGridArray)?vt=!0:(Fe.outputColorSpace!==le||Fe.toneMapping!==gt)&&(tn=!0):(vt=!0,Fe.__version=P.version);let Zt=Fe.currentProgram;(vt===!0||tn===!0)&&(Zt=tn===!0?ll(P,W,G,le,gt):jr(P,W,G),z&&P.isNodeMaterial&&z.onUpdateProgram(P,Zt,Fe));let Cs=!1,Gn=!1,Mi=!1;const et=Zt.getUniforms(),Qt=Fe.uniforms;if(Me.useProgram(Zt.program)&&(Cs=!0,Gn=!0,Mi=!0),P.id!==H&&(H=P.id,Gn=!0),Cs||Q!==b){Me.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),et.setValue(Z,"projectionMatrix",b.projectionMatrix),et.setValue(Z,"viewMatrix",b.matrixWorldInverse);const Qe=et.map.cameraPosition;Qe!==void 0&&Qe.setValue(Z,kt.setFromMatrixPosition(b.matrixWorld)),mt.logarithmicDepthBuffer&&et.setValue(Z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&et.setValue(Z,"isOrthographic",b.isOrthographicCamera===!0),Q!==b&&(Q=b,Gn=!0,Mi=!0)}if(Fe.needsLights&&(ln.state.sunShadowMap.length>0&&et.setValue(Z,"sunShadowMap",ln.state.sunShadowMap,ze),ln.state.directionalShadowMap.length>0&&et.setValue(Z,"directionalShadowMap",ln.state.directionalShadowMap,ze),ln.state.spotShadowMap.length>0&&et.setValue(Z,"spotShadowMap",ln.state.spotShadowMap,ze),ln.state.pointShadowMap.length>0&&et.setValue(Z,"pointShadowMap",ln.state.pointShadowMap,ze)),G.isSkinnedMesh){et.setOptional(Z,G,"bindMatrix"),et.setOptional(Z,G,"bindMatrixInverse");const Pe=G.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),et.setValue(Z,"boneTexture",Pe.boneTexture,ze))}G.isBatchedMesh&&(et.setOptional(Z,G,"batchingTexture"),et.setValue(Z,"batchingTexture",G._matricesTexture,ze),et.setOptional(Z,G,"batchingIdTexture"),et.setValue(Z,"batchingIdTexture",G._indirectTexture,ze),et.setOptional(Z,G,"batchingColorTexture"),G._colorsTexture!==null&&et.setValue(Z,"batchingColorTexture",G._colorsTexture,ze));const Jn=se.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&J.update(G,se,Zt),(Gn||Fe.receiveShadow!==G.receiveShadow)&&(Fe.receiveShadow=G.receiveShadow,et.setValue(Z,"receiveShadow",G.receiveShadow)),(P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial)&&P.envMap===null&&W.environment!==null&&(Qt.envMapIntensity.value=W.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=q2()),Gn){if(et.setValue(Z,"toneMappingExposure",A.toneMappingExposure),Fe.needsLights&&ul(Qt,Mi),ne&&P.fog===!0&&pe.refreshFogUniforms(Qt,ne),pe.refreshMaterialUniforms(Qt,P,_e,ge,E.state.transmissionRenderTarget[b.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){const Pe=M;let Qe=0;for(const pn of E.state.lightProbeGridArray)pn.texture!==null&&(Pe.textures[Qe]=pn.texture,Pe.min[Qe]=pn.boundingBox.min,Pe.max[Qe]=pn.boundingBox.max,Pe.resolution[Qe]=pn.resolution,Qe++);for(const pn in Pe)Pe[pn].length=Qe;Qt.probesSH.value=Pe.textures,Qt.probesMin.value=Pe.min,Qt.probesMax.value=Pe.max,Qt.probesResolution.value=Pe.resolution}Dc.upload(Z,cl(Fe),Qt,ze)}if(P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(Dc.upload(Z,cl(Fe),Qt,ze),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&et.setValue(Z,"center",G.center),et.setValue(Z,"modelViewMatrix",G.modelViewMatrix),et.setValue(Z,"normalMatrix",G.normalMatrix),et.setValue(Z,"modelMatrix",G.matrixWorld),P.uniformsGroups!==void 0){const Pe=P.uniformsGroups;for(let Qe=0,pn=Pe.length;Qe<pn;Qe++){const bt=Pe[Qe];ie.update(bt,Zt),ie.bind(bt,Zt)}}return Zt}function ul(b,W){b.ambientLightColor.needsUpdate=W,b.lightProbe.needsUpdate=W,b.sunLights.needsUpdate=W,b.sunLightShadows.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function Yi(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(b,W,se){const P=Ce.get(b);P.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1&&(P.__useRenderToTexture=!1),Ce.get(b.texture).__webglTexture=W,Ce.get(b.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:se,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,W){const se=Ce.get(b);se.__webglFramebuffer=W,se.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(b,W=0,se=0){k=b,te=W,O=se;let P=null,G=!1,ne=!1;if(b){const le=Ce.get(b);if(le.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(Z.FRAMEBUFFER,le.__webglFramebuffer),V.copy(b.viewport),de.copy(b.scissor),Te=b.scissorTest,Me.viewport(V),Me.scissor(de),Me.setScissorTest(Te),H=-1;return}else if(le.__webglFramebuffer===void 0)ze.setupRenderTarget(b);else if(le.__hasExternalTextures)ze.rebindTextures(b,Ce.get(b.texture).__webglTexture,Ce.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const De=b.depthTexture;if(le.__boundDepthTexture!==De){if(De!==null&&Ce.has(De)&&(b.width!==De.image.width||b.height!==De.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(b)}}const ae=b.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(ne=!0);const Ee=Ce.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ee[W])?P=Ee[W][se]:P=Ee[W],G=!0):b.samples>0&&ze.useMultisampledRTT(b)===!1?P=Ce.get(b).__webglMultisampledFramebuffer:Array.isArray(Ee)?P=Ee[se]:P=Ee,V.copy(b.viewport),de.copy(b.scissor),Te=b.scissorTest}else V.copy(Ie).multiplyScalar(_e).floor(),de.copy(Ve).multiplyScalar(_e).floor(),Te=qe;if(se!==0&&(P=B),Me.bindFramebuffer(Z.FRAMEBUFFER,P)&&Me.drawBuffers(b,P),Me.viewport(V),Me.scissor(de),Me.setScissorTest(Te),G){const le=Ce.get(b.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+W,le.__webglTexture,se)}else if(ne){const le=W;for(let ae=0;ae<b.textures.length;ae++){const Ee=Ce.get(b.textures[ae]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+ae,Ee.__webglTexture,se,le)}}else if(b!==null&&se!==0){const le=Ce.get(b.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,le.__webglTexture,se)}H=-1};function ci(b){const W=Ce.get(b);return(W.__readFormat!==b.format||W.__readType!==b.type)&&(W.__readFormat=b.format,W.__readType=b.type,W.__formatReadable=mt.textureFormatReadable(b.format),W.__typeReadable=mt.textureTypeReadable(b.type)),W}this.readRenderTargetPixels=function(b,W,se,P,G,ne,me,le=0){if(!(b&&b.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ae=Ce.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&me!==void 0&&(ae=ae[me],Array.isArray(ae)&&(ae=ae[0])),ae){Me.bindFramebuffer(Z.FRAMEBUFFER,ae);try{const Ee=b.textures[le],De=Ee.format,Ye=Ee.type;b.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+le);const Ae=ci(Ee);if(Ae.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-P&&se>=0&&se<=b.height-G&&Z.readPixels(W,se,P,G,C.convert(De),C.convert(Ye),ne)}finally{const Ee=k!==null?Ce.get(k).__webglFramebuffer:null;Me.bindFramebuffer(Z.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(b,W,se,P,G,ne,me,le=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ae=Ce.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&me!==void 0&&(ae=ae[me],Array.isArray(ae)&&(ae=ae[0])),ae)if(W>=0&&W<=b.width-P&&se>=0&&se<=b.height-G){Me.bindFramebuffer(Z.FRAMEBUFFER,ae);const Ee=b.textures[le],De=Ee.format,Ye=Ee.type;b.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+le);const Ae=ci(Ee);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ze),Z.bufferData(Z.PIXEL_PACK_BUFFER,ne.byteLength,Z.STREAM_READ),Z.readPixels(W,se,P,G,C.convert(De),C.convert(Ye),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);const ot=k!==null?Ce.get(k).__webglFramebuffer:null;Me.bindFramebuffer(Z.FRAMEBUFFER,ot);const gt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await h1(Z,gt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ze),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,ne),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Ze),Z.deleteSync(gt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,W=null,se=0){const P=Math.pow(2,-se),G=Math.floor(b.image.width*P),ne=Math.floor(b.image.height*P),me=W!==null?W.x:0,le=W!==null?W.y:0;ze.setTexture2D(b,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,se,0,0,me,le,G,ne),Me.unbindTexture()},this.copyTextureToTexture=function(b,W,se=null,P=null,G=0,ne=0){let me,le,ae,Ee,De,Ye,Ae,Ze,ot;const gt=b.isCompressedTexture?b.mipmaps[ne]:b.image;if(se!==null)me=se.max.x-se.min.x,le=se.max.y-se.min.y,ae=se.isBox3?se.max.z-se.min.z:1,Ee=se.min.x,De=se.min.y,Ye=se.isBox3?se.min.z:0;else{const et=Math.pow(2,-G);me=Math.floor(gt.width*et),le=Math.floor(gt.height*et),b.isDataArrayTexture?ae=gt.depth:b.isData3DTexture?ae=Math.floor(gt.depth*et):ae=1,Ee=0,De=0,Ye=0}P!==null?(Ae=P.x,Ze=P.y,ot=P.z):(Ae=0,Ze=0,ot=0);const St=C.convert(W.format),Kt=C.convert(W.type);let Fe;W.isData3DTexture?(ze.setTexture3D(W,0),Fe=Z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ze.setTexture2DArray(W,0),Fe=Z.TEXTURE_2D_ARRAY):(ze.setTexture2D(W,0),Fe=Z.TEXTURE_2D),Me.activeTexture(Z.TEXTURE0),Me.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,W.flipY),Me.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Me.pixelStorei(Z.UNPACK_ALIGNMENT,W.unpackAlignment);const ln=Me.getParameter(Z.UNPACK_ROW_LENGTH),vt=Me.getParameter(Z.UNPACK_IMAGE_HEIGHT),tn=Me.getParameter(Z.UNPACK_SKIP_PIXELS),Zt=Me.getParameter(Z.UNPACK_SKIP_ROWS),Cs=Me.getParameter(Z.UNPACK_SKIP_IMAGES);Me.pixelStorei(Z.UNPACK_ROW_LENGTH,gt.width),Me.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,gt.height),Me.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ee),Me.pixelStorei(Z.UNPACK_SKIP_ROWS,De),Me.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ye);const Gn=b.isDataArrayTexture||b.isData3DTexture,Mi=W.isDataArrayTexture||W.isData3DTexture;if(b.isDepthTexture){const et=Ce.get(b),Qt=Ce.get(W),Jn=Ce.get(et.__renderTarget),Pe=Ce.get(Qt.__renderTarget);Me.bindFramebuffer(Z.READ_FRAMEBUFFER,Jn.__webglFramebuffer),Me.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Qe=0;Qe<ae;Qe++)Gn&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ce.get(b).__webglTexture,G,Ye+Qe),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ce.get(W).__webglTexture,ne,ot+Qe)),Z.blitFramebuffer(Ee,De,Ee+me,De+le,Ae,Ze,Ae+me,Ze+le,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Me.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Me.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Ce.has(b)){const et=Ce.get(b),Qt=Ce.get(W);Me.bindFramebuffer(Z.READ_FRAMEBUFFER,N),Me.bindFramebuffer(Z.DRAW_FRAMEBUFFER,K);for(let Jn=0;Jn<ae;Jn++)Gn?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,et.__webglTexture,G,Ye+Jn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,et.__webglTexture,G),Mi?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Qt.__webglTexture,ne,ot+Jn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Qt.__webglTexture,ne),G!==0?Z.blitFramebuffer(Ee,De,Ee+me,De+le,Ae,Ze,Ae+me,Ze+le,Z.COLOR_BUFFER_BIT,Z.NEAREST):Mi?Z.copyTexSubImage3D(Fe,ne,Ae,Ze,ot+Jn,Ee,De,me,le):Z.copyTexSubImage2D(Fe,ne,Ae,Ze,Ee,De,me,le);Me.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Me.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Mi?b.isDataTexture||b.isData3DTexture?Z.texSubImage3D(Fe,ne,Ae,Ze,ot,me,le,ae,St,Kt,gt.data):W.isCompressedArrayTexture?Z.compressedTexSubImage3D(Fe,ne,Ae,Ze,ot,me,le,ae,St,gt.data):Z.texSubImage3D(Fe,ne,Ae,Ze,ot,me,le,ae,St,Kt,gt):b.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,ne,Ae,Ze,me,le,St,Kt,gt.data):b.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,ne,Ae,Ze,gt.width,gt.height,St,gt.data):Z.texSubImage2D(Z.TEXTURE_2D,ne,Ae,Ze,me,le,St,Kt,gt);Me.pixelStorei(Z.UNPACK_ROW_LENGTH,ln),Me.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,vt),Me.pixelStorei(Z.UNPACK_SKIP_PIXELS,tn),Me.pixelStorei(Z.UNPACK_SKIP_ROWS,Zt),Me.pixelStorei(Z.UNPACK_SKIP_IMAGES,Cs),ne===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&Z.generateMipmap(Fe),Me.unbindTexture()},this.initRenderTarget=function(b){Ce.get(b).__webglFramebuffer===void 0&&ze.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ze.setTextureCube(b,0):b.isData3DTexture?ze.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ze.setTexture2DArray(b,0):ze.setTexture2D(b,0),Me.unbindTexture()},this.resetState=function(){te=0,O=0,k=null,Me.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),n.unpackColorSpace=ut._getUnpackColorSpace()}}const Ic={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class No{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const K2=new fm(-1,1,1,-1,0,1);class Z2 extends $t{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}}const Q2=new Z2;class hm{constructor(e){this._mesh=new Ne(Q2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,K2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class J2 extends No{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Un?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ja.clone(e.uniforms),this.material=new Un({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new hm(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class kg extends No{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class j2 extends No{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class eb{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new ke);this._width=i.width,this._height=i.height,n=new zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new J2(Ic),this.copyPass.material.blending=ds,this.timer=new J1}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}kg!==void 0&&(o instanceof kg?i=!0:o instanceof j2&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new ke);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class tb extends No{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ge}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const nb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Co extends No{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ke(e.x,e.y):new ke(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new zn(s,o,{type:On,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const h=new zn(s,o,{type:On,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const u=new zn(s,o,{type:On,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),o=Math.round(o/2)}const a=nb;this.highPassUniforms=Ja.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Un({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ke(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ja.clone(Ic.uniforms),this.blendMaterial=new Un({uniforms:this.copyUniforms,vertexShader:Ic.vertexShader,fragmentShader:Ic.fragmentShader,premultipliedAlpha:!0,blending:Gr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new Xr,this._fsQuad=new hm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ke(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Co.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Co.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new Un({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ke(.5,.5)},direction:{value:new ke(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Un({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Co.BlurDirectionX=new ke(1,0);Co.BlurDirectionY=new ke(0,1);const sc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class ib extends No{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ja.clone(sc.uniforms),this.material=new Wx({name:sc.name,uniforms:this.uniforms,vertexShader:sc.vertexShader,fragmentShader:sc.fragmentShader}),this._fsQuad=new hm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Xp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Wp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class rb{constructor(){this.tiles=[],this.debris=[],this.tileHits=0,this.debrisHits=0}build(e,n,i){this.particles=n,this.terrain=i;const r=new Tt(.55,.07,.38),s=new ct({color:10504236,roughness:.7}),o=new Qa(.86,1,40).rotateX(-Math.PI/2);for(let h=0;h<10;h+=1){const u=new Ne(r,s);u.castShadow=!0,u.visible=!1,e.add(u);const p=new Xr({color:16734762,transparent:!0,opacity:0,depthWrite:!1,blending:Gr}),_=new Ne(o,p);_.visible=!1,e.add(_),this.tiles.push({active:!1,x:0,z:0,ground:0,left:0,total:1,mesh:u,ring:_,ringMaterial:p,spin:0})}const a=new Tt(1,.7,1),l=new Wn(.28,.32,2.4,8).rotateZ(Math.PI/2),c=new Wn(.42,.42,.9,12),f=[new ct({color:6965802,roughness:.8}),new ct({color:4864554,roughness:.9}),new ct({color:3824234,roughness:.5,metalness:.3})];for(let h=0;h<12;h+=1){const u=h%3,p=new Ne(u===0?a:u===1?l:c,f[u]);p.castShadow=!0,p.visible=!1,e.add(p),this.debris.push({active:!1,x:0,z:0,vx:0,vz:0,life:0,mesh:p,radius:u===1?1.2:.75,bob:Math.random()*6})}return this}get debrisAfloat(){let e=0;for(const n of this.debris)n.active&&(e+=1);return e}clear(){for(const e of this.tiles)e.active=!1,e.mesh.visible=!1,e.ring.visible=!1;for(const e of this.debris)e.active=!1,e.mesh.visible=!1;this.tileHits=0,this.debrisHits=0}sinkNear(e,n,i){for(const r of this.debris)if(!(!r.active||r.life<=.6)&&Math.hypot(r.x-e,r.z-n)<i)return r.life=.6,r.vx=0,r.vz=0,!0;return!1}dropTile(e,n,i,r){const s=this.tiles.find(o=>!o.active);s&&(s.active=!0,s.x=e,s.z=n,s.ground=this.terrain.groundY(e,n),s.left=i,s.total=i,s.spin=(Math.random()-.5)*14,s.ring.position.set(e,s.ground+.06,n),s.ring.visible=!0,r.sound("tileWarn"))}launch(e,n,i,r,s){const o=this.debris.find(l=>!l.active);if(!o)return!1;const a=Math.hypot(i-e,r-n)||1;return o.active=!0,o.x=e,o.z=n,o.vx=(i-e)/a*s,o.vz=(r-n)/a*s,o.life=22,o.mesh.visible=!0,o.mesh.rotation.set(0,Math.random()*Math.PI,0),!0}update(e,n,i,r,s,o){for(const a of this.tiles){if(!a.active)continue;a.left-=e;const l=1-a.left/a.total;a.ring.scale.setScalar(1.35-l*.55),a.ringMaterial.opacity=.25+l*.7,a.ring.position.y=Math.max(a.ground,i)+.06;const c=Math.min(.6,a.total);if(a.left<c){a.mesh.visible=!0;const f=1-a.left/c;a.mesh.position.set(a.x+(1-f)*1.4,a.ground+.1+(1-f*f)*10,a.z),a.mesh.rotation.set(n*a.spin,n*a.spin*.5,.3)}if(a.left<=0){a.active=!1,a.mesh.visible=!1,a.ring.visible=!1;const f=Math.max(a.ground,i)+.1;this.particles.burst(a.x,f,a.z,22,3.2,2.2,.6,.75,.32,.2,-8),o.sound("tileSmash"),Math.hypot(r.x-a.x,r.z-a.z)<1.25&&r.feet-r.ground<1.3&&o.hurt(s,a.x,a.z,"tile")&&(this.tileHits+=1)}}for(const a of this.debris){if(!a.active)continue;a.life-=e;const l=r.x-a.x,c=r.z-a.z,f=Math.hypot(l,c)||1,h=f<14?.9:.25;a.vx+=l/f*h*e,a.vz+=(c/f*h+.3)*e;const u=Math.hypot(a.vx,a.vz);u>4.2&&(a.vx*=4.2/u,a.vz*=4.2/u);const p=a.x+a.vx*e,_=a.z+a.vz*e;if(this.terrain.groundY(p,_)>i-.2||Math.abs(p)>36||_>27?(a.vx*=-.4,a.vz*=-.4,(this.terrain.groundY(a.x,a.z)>i-.3||u<.3)&&(a.life=Math.min(a.life,.6))):(a.x=p,a.z=_),a.bob+=e,a.mesh.position.set(a.x,i+.12+Math.sin(a.bob*2.4)*.08,a.z),a.mesh.rotation.y+=e*.4,a.mesh.rotation.x=Math.sin(a.bob*1.7)*.12,a.life<=.6&&(a.mesh.position.y-=(.6-Math.max(0,a.life))*1.4),a.life<=0){a.active=!1,a.mesh.visible=!1;continue}const v=r.feet<i+.25,d=Math.hypot(r.x-a.x,r.z-a.z);v&&d<a.radius+.4&&(o.hurt(s*.8,a.x,a.z,"debris")&&(this.debrisHits+=1,o.sound("debrisHit"),this.particles.burst(a.x,i+.2,a.z,18,2.5,1.6,.5,.6,.7,.8,-6)),a.vx=-a.vx*.6+(Math.random()-.5),a.vz=-a.vz*.6)}}}function kr(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function hs(t,e,n,i){const r=new Float32Array(t*t),s=kr(i);let o=.5,a=0,l=e;for(let c=0;c<n;c+=1){const f=new Float32Array(l*l);for(let u=0;u<f.length;u+=1)f[u]=s();const h=t/l;for(let u=0;u<t;u+=1){const p=u/h,_=Math.floor(p)%l,y=(_+1)%l;let v=p-Math.floor(p);v=v*v*(3-2*v);for(let d=0;d<t;d+=1){const m=d/h,x=Math.floor(m)%l,M=(x+1)%l;let w=m-Math.floor(m);w=w*w*(3-2*w);const E=f[_*l+x],g=f[_*l+M],S=f[y*l+x],L=f[y*l+M];r[u*t+d]+=o*(E+(g-E)*w+(S-E)*v+(E-g-S+L)*w*v)}}a+=o,o*=.5,l*=2}for(let c=0;c<r.length;c+=1)r[c]/=a;return r}function gu(t,e,n){const i=new Bx(t);return e&&(i.wrapS=ys,i.wrapT=ys),n&&(i.colorSpace=Vn),i.anisotropy=8,i.needsUpdate=!0,i}function vu(t){return t.getContext("2d")}function sb(t,e){const i=t.canvas2d(512,512),r=vu(i),s=r.createImageData(512,512),o=hs(512,4,6,e),a=hs(512,3,4,e+11),l=hs(512,64,2,e+23);for(let f=0;f<512*512;f+=1){const h=.3+o[f]*1.15+(l[f]-.5)*.5;let u=.4*h,p=.42*h,_=.47*h;const y=Math.min(1,Math.max(0,(a[f]-.54)*7));u+=(.2*h-u)*y*.8,p+=(.33*h-p)*y*.8,_+=(.17*h-_)*y*.8,s.data[f*4]=Math.min(255,u*255),s.data[f*4+1]=Math.min(255,p*255),s.data[f*4+2]=Math.min(255,_*255),s.data[f*4+3]=255}r.putImageData(s,0,0);const c=kr(e+5);r.lineCap="round";for(let f=0;f<14;f+=1){let h=c()*512,u=c()*512,p=c()*Math.PI*2;r.strokeStyle=`rgba(12, 13, 16, ${.35+c()*.4})`,r.lineWidth=.8+c()*1.6,r.beginPath(),r.moveTo(h,u);const _=6+Math.floor(c()*10);for(let y=0;y<_;y+=1)p+=(c()-.5)*1.1,h+=Math.cos(p)*(8+c()*14),u+=Math.sin(p)*(8+c()*14),r.lineTo(h,u);r.stroke()}return gu(i,!0,!0)}function ob(t,e){const s=t.canvas2d(1024,1024),o=vu(s),a=t.canvas2d(1024,1024),l=vu(a),c=kr(e);o.fillStyle="#0d100b",o.fillRect(0,0,1024,1024),l.fillStyle="#000",l.fillRect(0,0,1024,1024);const f=[];for(let w=0;w<8*8;w+=1)f.push([(c()-.5)*128*.4,(c()-.5)*128*.4]);const h=(w,E)=>{const g=f[(E%8+8)%8*8+(w%8+8)%8];return[w*128+g[0],E*128+g[1]]},u=(w,E,g)=>[w[0]+(E[0]-w[0])*g,w[1]+(E[1]-w[1])*g],p=w=>{const E=w.reduce((z,B)=>z+B[0],0)/w.length,g=w.reduce((z,B)=>z+B[1],0)/w.length,S=74+Math.floor(c()*58),L=Math.floor(c()*12)-4,A=140+Math.floor(c()*100),F=.84+c()*.04;for(const z of[o,l]){z.fillStyle=z===o?`rgb(${S+L}, ${S+Math.floor(L/2)}, ${S+5-L})`:`rgb(${A}, ${A}, ${A})`,z.strokeStyle=z.fillStyle,z.lineJoin="round",z.lineWidth=9;for(let B=-1024;B<=1024;B+=1024)for(let N=-1024;N<=1024;N+=1024)z.beginPath(),w.forEach((K,te)=>{const O=E+(K[0]-E)*F+N,k=g+(K[1]-g)*F+B;te===0?z.moveTo(O,k):z.lineTo(O,k)}),z.closePath(),z.fill(),z.stroke()}};for(let w=0;w<8;w+=1)for(let E=0;E<8;E+=1){const g=h(E,w),S=h(E+1,w),L=h(E+1,w+1),A=h(E,w+1),F=c();if(F<.22){const z=.35+c()*.3;p([g,u(g,S,z),u(A,L,z),A]),p([u(g,S,z),S,L,u(A,L,z)])}else if(F<.44){const z=.35+c()*.3;p([g,S,u(S,L,z),u(g,A,z)]),p([u(g,A,z),u(S,L,z),L,A])}else p([g,S,L,A])}const _=o.getImageData(0,0,1024,1024),y=l.getImageData(0,0,1024,1024),v=hs(1024,4,7,e+3),d=hs(1024,5,5,e+17),m=hs(1024,128,2,e+29);for(let w=0;w<1024*1024;w+=1){const E=.9+m[w]*.2,g=(.45+v[w]*1.1)*E,S=_.data[w*4]<40,L=Math.min(1,Math.max(0,(d[w]-(S?.28:.55))*6));let A=_.data[w*4]*g,F=_.data[w*4+1]*g,z=_.data[w*4+2]*g;A+=(40*g-A)*L*.85,F+=(66*g-F)*L*.85,z+=(36*g-z)*L*.85,_.data[w*4]=Math.min(255,A),_.data[w*4+1]=Math.min(255,F),_.data[w*4+2]=Math.min(255,z);const B=Math.min(255,y.data[w*4]*(.6+v[w]*.7)*E+L*40);y.data[w*4]=B,y.data[w*4+1]=B,y.data[w*4+2]=B}const x=new Float32Array(1024*1024);for(let w=0;w<1024*1024;w+=1)x[w]=y.data[w*4];const M=1023;for(let w=0;w<3;w+=1)for(let E=0;E<1024;E+=1)for(let g=0;g<1024;g+=1){const S=E*1024+g;x[S]=(x[S]*2+x[E*1024+(g+1&M)]+x[E*1024+(g-1&M)]+x[(E+1&M)*1024+g]+x[(E-1&M)*1024+g])/6}for(let w=0;w<1024*1024;w+=1)y.data[w*4]=x[w],y.data[w*4+1]=x[w],y.data[w*4+2]=x[w];return o.putImageData(_,0,0),l.putImageData(y,0,0),{map:gu(s,!0,!0),bump:gu(a,!0,!1)}}function ab(t){const n=t.canvas2d(128,128),i=vu(n),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.55)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.12)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),gu(n,!1,!0)}const Yt=5,pm=9,Ri=3,Sr=2,Nc=34,un=27,Tn=7.1,Lt=t=>.6+Sr*t,Yr=t=>un-(pm+Ri)*t,In=t=>Yr(t)-pm,Zs=t=>Yr(t)-pm/2,lb=In(Yt-1)+.6,cb=un-.6;class ub{constructor(){this.openings=[],this.posts=[],this.blocks=[]}build(){for(let e=0;e<Yt-1;e+=1){const n=e%2===0;this.openings.push({band:e,x0:n?27.6:-Nc-1,x1:n?Nc+1:-27.6,open:!0})}return this}terraceAt(e){for(let n=0;n<Yt;n+=1)if(e<=Yr(n)+.001&&e>=In(n)-(n===Yt-1?20:0))return n;return e>Yr(0)?0:-1}bandAt(e){for(let n=0;n<Yt-1;n+=1)if(e<In(n)&&e>In(n)-Ri)return n;return-1}openingAt(e,n){for(const i of this.openings)if(i.open&&i.band===e&&n>i.x0+.35&&n<i.x1-.35)return i;return null}groundY(e,n){if(n>un)return-2.5;const i=this.terraceAt(n);if(i>=0)return Lt(i);const r=this.bandAt(n);if(r<0)return Lt(Yt-1);const s=(In(r)-n)/Ri;return this.openingAt(r,e)?Lt(r)+Sr*Math.min(1,Math.max(0,s)):Lt(r+1)}walkable(e,n,i){if(Math.abs(e)>Nc||n<lb||n>cb)return!1;const r=this.bandAt(n);if(r>=0&&!this.openingAt(r,e))return!1;for(const s of this.posts){const o=e-s.x,a=n-s.z;if(o*o+a*a<(s.r+i)*(s.r+i))return!1}for(const s of this.blocks)if(e>s.x0-i&&e<s.x1+i&&n>s.z0-i&&n<s.z1+i)return!1;return!0}move(e,n,i,r,s,o){if(this.walkable(i,r,s)){o.x=i,o.z=r;return}if(this.walkable(i,n,s)){o.x=i,o.z=n;return}if(this.walkable(e,r,s)){o.x=e,o.z=r;return}o.x=e,o.z=n}reset(){for(const e of this.openings)e.x1-e.x0<6&&(e.open=!1)}}const Gh=4,_u=3,fb=5.2,db=["Chai stall","Spice seller","Mango cart","Noodle stand","Silk bolts","Brass lamps","Marigold stall","Sweet shop","Tea leaves","Fish fry","Bangle seller","Kite maker"],hb=["awning","sandbag","lantern","lantern","awning","sandbag","sandbag","lantern","awning","awning","sandbag","lantern"],pb=[14173487,3116931,14722342,9060256,3960777,13193519,14711334,13778026,5216826,12729131,2981808,14266410],oc=2,vr=46;function mm(t){return t.getContext("2d")}function gm(t,e){const n=new Bx(t);return n.colorSpace=Vn,n.anisotropy=4,n.needsUpdate=!0,n}function mb(t,e,n){const i=t.canvas2d(256,256),r=mm(i),s=kr(n),o=`#${e.getHexString()}`;r.fillStyle="#efe4cf",r.fillRect(0,0,256,256);const a=6+Math.floor(s()*3),l=256/a;for(let f=0;f<a;f+=2)r.fillStyle=o,r.fillRect(f*l,0,l,256);for(let f=0;f<900;f+=1)r.fillStyle=`rgba(20, 16, 12, ${s()*.08})`,r.fillRect(s()*256,s()*256,2+s()*6,1+s()*3);const c=r.createLinearGradient(0,0,0,256);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,0.35)"),r.fillStyle=c,r.fillRect(0,0,256,256),r.fillStyle=o;for(let f=0;f<256;f+=32)r.beginPath(),r.arc(f+16,236,16,0,Math.PI),r.fill();return gm(i)}function Bg(t,e){const n=t.canvas2d(256,256),i=mm(n),r=kr(e),s=["#6b5a4a","#5a6470","#7a5f52","#59604f","#6f6a5c"];i.fillStyle=s[Math.floor(r()*s.length)],i.fillRect(0,0,256,256);for(let o=0;o<1400;o+=1)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,240,220"}, ${r()*.06})`,i.fillRect(r()*256,r()*256,3+r()*12,2+r()*8);for(let o=0;o<2;o+=1)for(let a=0;a<3;a+=1){const l=22+a*78,c=40+o*110,f=r()<.55;if(i.fillStyle="#2a211a",i.fillRect(l-4,c-4,58,76),f){const h=i.createLinearGradient(l,c,l,c+68);h.addColorStop(0,"#ffcf7a"),h.addColorStop(1,"#e08a3a"),i.fillStyle=h}else i.fillStyle="#141820";i.fillRect(l,c,50,68),i.fillStyle="#2a211a",i.fillRect(l+23,c,4,68),i.fillRect(l,c+32,50,4)}return gm(n)}function gb(t){const e=t.canvas2d(64,512),n=mm(e);n.fillStyle="#e9e2d0",n.fillRect(0,0,64,512);for(let i=0;i<16;i+=1)n.fillStyle=i<3?"#c0281e":"#1d1d1d",n.fillRect(0,i*32,i%2===0?64:34,6);return gm(e)}function vb(){const e=hs(256,8,4,77),n=new Uint8Array(256*256*4);for(let r=0;r<256;r+=1)for(let s=0;s<256;s+=1){const o=r*256+s,a=e[r*256+(s+1)%256]-e[r*256+(s+256-1)%256],l=e[(r+1)%256*256+s]-e[(r+256-1)%256*256+s],c=-a*6,f=-l*6,h=Math.hypot(c,f,1);n[o*4]=Math.round((c/h*.5+.5)*255),n[o*4+1]=Math.round((f/h*.5+.5)*255),n[o*4+2]=Math.round((1/h*.5+.5)*255),n[o*4+3]=255}const i=new rm(n,256,256,Di);return i.wrapS=ys,i.wrapT=ys,i.needsUpdate=!0,i}function _b(t,e){const n=new ub().build(),i=t.quality==="high",r=t.quality==="low";e.background=new Ge(659223),e.fog=new nm(725273,r?.03:.024);const s=new Xx(6057878,2234383,.75);e.add(s);const o=new zh(10335464,.65);o.position.set(-18,40,22),o.castShadow=!0;const a=i?2048:1024;o.shadow.mapSize.set(a,a),o.shadow.camera.left=-30,o.shadow.camera.right=30,o.shadow.camera.top=30,o.shadow.camera.bottom=-30,o.shadow.camera.near=1,o.shadow.camera.far=120,o.shadow.bias=-6e-4,o.shadow.normalBias=.05,e.add(o),e.add(o.target);const l=[];for(let I=0;I<(r?3:5);I+=1){const Y=new pa(16752714,0,13,1.6);e.add(Y),l.push(Y)}const c=new pa(16765594,14,9,1.5);e.add(c);const f=ob(t,3);f.map.repeat.set(10,1.2),f.bump.repeat.set(10,1.2);const h=new ct({map:f.map,bumpMap:f.bump,bumpScale:1.2,roughness:.35,metalness:.05,color:10130570}),u=sb(t,9);u.repeat.set(1,1);const p=new ct({map:u,roughness:.55,color:9079952}),_=new ct({color:5978914,roughness:.7}),y=new ct({color:3810838,roughness:.8}),v=new ct({color:9069112,roughness:.6}),d=new ct({color:4860450,roughness:.6,flatShading:!0}),m=new ct({color:11901546,roughness:.95}),x=ab(t);for(let I=0;I<Yt;I+=1){const Y=Yr(I),R=I===Yt-1?-60:In(I),J=Lt(I),q=Y-R,U=new Ne(new Tt(vr*2,J+5,q),h);U.position.set(0,(J-5)/2,(Y+R)/2),U.receiveShadow=!0,e.add(U);const C=new Ne(new Tt(vr*2,.25,.4),p);C.position.set(0,J+.12,Y-.2),C.castShadow=!0,C.receiveShadow=!0,I>0&&e.add(C)}const M=new Ne(new Tt(vr*2,3.4,.8),p);M.position.set(0,Lt(0)-1.6,un+.4),M.receiveShadow=!0,e.add(M);const w=Math.round(vr*2/oc),E=new Tt(oc,1,Ri),g=new Kl(E,p,w*(Yt-1));g.castShadow=!0,g.receiveShadow=!0;const S=new Mt,L=new As,A=new $,F=new $,z=(I,Y)=>{const R=Math.floor(I/w),J=I%w,q=-vr+oc*(J+.5),U=Lt(R+1),C=Lt(R)-.5,X=(U-C)*Y+.001;A.set(q,C+X/2-(1-Y)*.5,In(R)-Ri/2),F.set(1,X,1),S.compose(A,L,F),g.setMatrixAt(I,S)};for(let I=0;I<g.count;I+=1)z(I,1);e.add(g);const B=(I,Y,R)=>{const J=[];for(let q=0;q<w;q+=1){const U=-vr+oc*(q+.5);U>Y&&U<R&&J.push(I*w+q)}return J},N=(I,Y,R,J)=>{const q=new dn,U=R-Y,C=7,X=Lt(I)-.6;for(let ie=0;ie<C;ie+=1){const fe=Lt(I)+(ie+1)/C*Sr,re=new Ne(new Tt(U,fe-X,Ri/C+.02),J);re.position.set((Y+R)/2,(fe+X)/2,In(I)-(ie+.5)*(Ri/C)),re.castShadow=!0,re.receiveShadow=!0,q.add(re)}for(const ie of[Y+.1,R-.1]){const fe=new Ne(new Tt(.12,.12,Math.hypot(Ri,Sr)+.3),y);fe.position.set(ie,Lt(I)+Sr/2+1,In(I)-Ri/2),fe.rotation.x=Math.atan2(Sr,Ri),q.add(fe);for(const re of[In(I)-.1,In(I)-Ri+.1]){const we=new Ne(new Wn(.06,.06,1.1,6),y);we.position.set(ie,(re===In(I)-.1?Lt(I):Lt(I+1))+.55,re),q.add(we)}}return q};for(const I of n.openings){const Y=Math.max(I.x0,-vr),R=Math.min(I.x1,vr);e.add(N(I.band,Y,R,p));for(const J of B(I.band,Y,R))z(J,0)}const K=[],te=[],O=[],k=new mu(.13,0),H=new Kl(k,new ct({roughness:.6}),12*14);H.castShadow=!0;let Q=0;const V=new Wn(.17,.17,.36,10,1);V.scale(1,1,1);const de=new Wn(.07,.07,2.6,6),Te=new gi(.42,10,6);Te.scale(1,.42,.6);const j=kr(41);for(let I=0;I<12;I+=1){const Y=Math.floor(I/3),R=I%3,q=(Y%2===0?[-18,0,16]:[-16,2,18])[R],U=Zs(Y)-1,C=Lt(Y),X=new Ge(pb[I]),ie=hb[I],fe=new dn;fe.position.set(q,C,U),e.add(fe);const re=new Ne(new Tt(3.6,.16,2.6),y);re.position.y=.08,re.receiveShadow=!0,re.castShadow=!0,fe.add(re);for(const rt of[-1.7,1.7])for(const ft of[-1.2,1.2]){const It=new Ne(de,_);It.position.set(rt,1.3,ft),It.castShadow=!0,fe.add(It)}const we=new Ne(new Tt(3.3,.95,.7),_);we.position.set(0,.62,.8),we.castShadow=!0,we.receiveShadow=!0,fe.add(we);const He=new Ne(new Tt(3.2,1.4,.5),y);He.position.set(0,.85,-.95),He.castShadow=!0,fe.add(He);const Se=new Ne(new Tt(3.6,.12,.12),y);Se.position.set(0,2.4,1.2),fe.add(Se);for(let rt=0;rt<14;rt+=1){const ft=rt<9;A.set(q+(ft?-1.35+rt/8*2.7:-1.2+(rt-9)/4*2.4)+(j()-.5)*.12,C+(ft?1.2:1.66),U+(ft?.8+(j()-.5)*.3:-.95)),F.setScalar(.7+j()*.6),S.compose(A,L,F),H.setMatrixAt(Q,S),H.setColorAt(Q,new Ge().setHSL((I*.13+j()*.25)%1,.65,.45)),Q+=1}const Be=new dn;Be.position.set(0,2.7,-1.3);const je=new Ne(new Pr(4,3.2,8,6).rotateX(-Math.PI/2).translate(0,0,1.6),new ct({map:mb(t,X,I*7+3),side:hi,roughness:.75}));je.castShadow=!0,Be.add(je),fe.add(Be);const Ct=new ct({color:2759184,emissive:new Ge(16751162),emissiveIntensity:.3,roughness:.4}),Xt=new Ne(new gi(.2,12,8),Ct);Xt.position.set(0,2.05,1.2),fe.add(Xt);const an=[];if(ie==="sandbag")for(let rt=0;rt<Gh;rt+=1){const ft=new Ne(Te,m);ft.position.set(rt<3?-1+rt*1:0,rt<3?.2+(rt===1?.02:0):.52,1.75),ft.rotation.y=(j()-.5)*.3,ft.castShadow=!0,ft.visible=!1,fe.add(ft),an.push(ft)}const Hn=[];if(ie==="lantern")for(let rt=0;rt<_u;rt+=1){const ft=new ct({color:X,emissive:X,emissiveIntensity:1.6,roughness:.5}),It=new Ne(V,ft);It.position.set(-1.2+rt*1.2,2.05,1.25),It.visible=!1,fe.add(It),Hn.push(It)}let Gt=null;if(Y<Yt-1){Gt={band:Y,x0:q-2,x1:q+2,open:!1},n.openings.push(Gt);const rt=N(Y,q-2,q+2,v);rt.visible=!1,e.add(rt),te.push({opening:Gt,stairs:rt,segments:B(Y,q-2,q+2),band:Y,rise:0})}n.blocks.push({x0:q-1.8,z0:U-1.3,x1:q+1.8,z1:U+1.3}),K.push({index:I,name:db[I],kind:ie,terrace:Y,x:q,z:U,floor:C,color:X,saved:!1,lost:!1,crank:0,bags:0,hung:0,opening:Gt,group:fe,awningPivot:Be,bagMeshes:an,hookLanterns:Hn,glow:Ct,raise:1,sink:0,atRisk:!1})}H.count=Q,H.instanceMatrix.needsUpdate=!0,H.instanceColor&&(H.instanceColor.needsUpdate=!0),e.add(H);for(let I=0;I<Yt-1;I+=1){const Y=I%2===0?8:-7,R=Zs(I)-1.2;O.push({x:Y,z:R,terrace:I,terraceY:Lt(I)}),n.posts.push({x:Y,z:R,r:1});const J=new dn;for(let C=0;C<9;C+=1){const X=C<5?0:C<8?1:2,ie=X===0?C:X===1?C-5:0,fe=X===0?5:X===1?3:1,re=new Ne(Te,m);re.position.set((ie-(fe-1)/2)*.42,.18+X*.3,(j()-.5)*.3),re.rotation.y=Math.PI/2+(j()-.5)*.4,re.castShadow=!0,re.receiveShadow=!0,J.add(re)}J.position.set(Y,Lt(I),R),e.add(J);const q=new Ne(new Wn(.05,.05,2.2,5),y);q.position.set(Y+1.1,Lt(I)+1.1,R),e.add(q);const U=new Ne(new Pr(.7,.45),new ct({color:4161488,emissive:1920922,emissiveIntensity:.8,side:hi}));U.position.set(Y+1.47,Lt(I)+1.95,R),e.add(U)}const ce=[],ve=[];for(const I of K)if(I.kind==="lantern")for(let Y=0;Y<_u;Y+=1){const R=new ct({color:I.color,emissive:I.color,emissiveIntensity:1.8,roughness:.5});ve.push(R);const J=new dn,q=new Ne(V,R);q.castShadow=!0,J.add(q);const U=new Ne(new Wn(.1,.18,.08,10),y);U.position.y=.22,J.add(U);const C=new O1(new Fx({map:x,color:I.color,transparent:!0,opacity:.5,blending:Gr,depthWrite:!1}));C.scale.setScalar(1.4),J.add(C),e.add(J),ce.push({x:0,y:0,z:0,held:!1,gone:!1,mesh:J,home:I.index})}const ge=new gi(.07,6,4),_e=new Xr({color:16777215}),Re=new Kl(ge,_e,900);let Ue=0;const Ie=new ct({color:1710618,emissive:16761466,emissiveIntensity:2.2}),Ve=[];for(let I=0;I<Yt;I+=1){const Y=Lt(I),R=Yr(I)-.6,J=I===Yt-1?[-24,-6,6,24]:[-25,-8,9,25];for(const q of J){if(I===0&&q===9)continue;const U=new Ne(new Wn(.08,.11,4.6,6),y);U.position.set(q,Y+2.3,R),U.castShadow=!0,e.add(U);const C=new Ne(new Tt(.34,.42,.34),Ie);C.position.set(q,Y+4.5,R),e.add(C),n.posts.push({x:q,z:R,r:.25})}for(let q=0;q<3&&Ue<Re.count-40;q+=1){const U=Zs(I)+3.2-q*.4,C=-32+q*3,X=32-q*2,ie=36;for(let fe=0;fe<=ie&&Ue<Re.count;fe+=1){const re=fe/ie;A.set(C+(X-C)*re,Y+4.4-Math.sin(re*Math.PI)*1.1-q*.25,U+Math.sin(re*Math.PI*3)*.6),F.setScalar(1),S.compose(A,L,F),Re.setMatrixAt(Ue,S),Ve.push({x:A.x,y:A.y,z:A.z,k:I+q*.37,sag:Math.sin(re*Math.PI)});const we=[.08,.02,.13,.95,.55][(fe+q)%5];Re.setColorAt(Ue,new Ge().setHSL(we,.9,.62).multiplyScalar(2.2)),Ue+=1}}}Re.count=Ue,Re.instanceMatrix.needsUpdate=!0,Re.instanceColor&&(Re.instanceColor.needsUpdate=!0),e.add(Re);const qe=[0,1,2,3].map(I=>new ct({map:Bg(t,100+I),roughness:.85,emissive:16777215,emissiveMap:Bg(t,100+I),emissiveIntensity:0}));for(const I of qe)I.emissiveIntensity=.35;for(let I=0;I<Yt;I+=1)for(const Y of[-1,1]){if(I===0&&Y===1)continue;const R=6+j()*3,J=4.5+j()*3,q=yb,U=new Ne(new Tt(R,J,q),qe[Math.floor(j()*4)]),C=Y*(Nc+1.2+R/2+.6);U.position.set(C,Lt(I)+J/2,Zs(I)),U.castShadow=!0,U.receiveShadow=!0,e.add(U);const X=new Ne(new Ra(Math.max(R,q)*.75,2.4,4).rotateY(Math.PI/4),d);X.scale.set(R/Math.max(R,q),1,q/Math.max(R,q)),X.position.set(C,Lt(I)+J+1.2,Zs(I)),X.castShadow=!0,e.add(X)}for(let I=0;I<7;I+=1){const Y=7+j()*3,R=6+j()*5,J=-36+I*12+(j()-.5)*2;if(Math.abs(J)<9)continue;const q=new Ne(new Tt(Y,R,7),qe[I%4]);q.position.set(J,Lt(Yt-1)+R/2,In(Yt-1)-5),q.castShadow=!0,e.add(q);const U=new Ne(new Ra(Y*.78,2.6,4).rotateY(Math.PI/4),d);U.position.set(J,Lt(Yt-1)+R+1.3,In(Yt-1)-5),e.add(U)}const We=Lt(Yt-1),st=In(Yt-1)-2,_t=new Ne(new Tt(12,1,6),p);_t.position.set(0,We+.5,st),_t.receiveShadow=!0,e.add(_t);for(const I of[-5,-1.7,1.7,5]){const Y=new Ne(new Wn(.3,.34,4.4,10),new ct({color:10103326,roughness:.5}));Y.position.set(I,We+3.2,st+2.2),Y.castShadow=!0,e.add(Y)}for(let I=0;I<3;I+=1){const Y=9-I*2.4,R=new Ne(new Ra(Y,1.8,4,1,!0).rotateY(Math.PI/4),d);R.scale.set(1,1,.6),R.position.set(0,We+6.2+I*1.7,st),R.castShadow=!0,e.add(R)}const $e=new pa(16747066,22,16,1.6);$e.position.set(0,We+3,st+2.5),e.add($e),n.blocks.push({x0:-6,z0:st-3,x1:6,z1:st+2.6});const it=(I,Y)=>{const R=Math.min(1,Math.max(0,(Y-14)/12));return Math.max(0,Y-16)*.34+R*(Math.sin(I*.11)*1.4+Math.sin(I*.033+1)*3)-2.4},kt=new Ne(new Tt(400,1,60),new ct({color:1709842,roughness:1}));kt.position.set(0,-3,un+30),e.add(kt);const pt=new Pr(240,60,48,12).rotateX(-Math.PI/2),Et=pt.attributes.position;for(let I=0;I<Et.count;I+=1){const Y=Et.getZ(I)+30,R=Et.getX(I);Et.setY(I,it(R,Y))}pt.computeVertexNormals();const Xe=new Ne(pt,new ct({color:1911324,roughness:1}));Xe.position.set(0,0,un+20),Xe.receiveShadow=!0,e.add(Xe);const Bt=new mu(1.8,0),Z=new Kl(Bt,new ct({color:2046498,roughness:.9,flatShading:!0}),60);for(let I=0;I<60;I+=1){const Y=-110+I*3.7+(j()-.5)*3,R=un+26+j()*30,J=it(Y,R-un-20)+.5;A.set(Y,J,R),F.set(1+j(),1.4+j()*1.4,1+j()),S.compose(A,L,F),Z.setMatrixAt(I,S)}e.add(Z);const Ht=41,Je=new dn,mt=new Ne(new Tt(4.2,.5,30),p);mt.position.set(0,Tn+.25,un+13),Je.add(mt);for(const I of[un+4,un+12,un+20]){const Y=new Ne(new Tt(3.6,Tn+3,1.6),p);Y.position.set(0,(Tn-3)/2,I),Y.castShadow=!0,Je.add(Y)}for(let I=0;I<14;I+=1)for(const Y of[-1.95,1.95]){const R=new Ne(new Tt(.18,.8,.18),y);R.position.set(Y,Tn+.9,un+.5+I*2.1),Je.add(R)}for(const I of[un+1,un+13,un+25]){const Y=new Ne(new gi(.25,10,8),Ie);Y.position.set(1.95,Tn+1.6,I),Je.add(Y)}const Me=new Ne(new Tt(.5,Tn+2.5,.12),new ct({map:gb(t),roughness:.6}));Me.position.set(-1.9,(Tn-2.5)/2,un+3.15),Je.add(Me),Je.position.x=Ht,e.add(Je);const lt=new pa(16761466,18,18,1.6);lt.position.set(Ht,Tn+2.2,un+6),e.add(lt);const Ce=vb();Ce.repeat.set(24,24);const ze=new Ne(new Pr(260,200,1,1).rotateX(-Math.PI/2),new ct({color:2897200,roughness:.12,metalness:.35,transparent:!0,opacity:.86,normalMap:Ce,normalScale:new ke(.6,.6),envMap:xb(t),envMapIntensity:r?.6:.9}));ze.position.set(0,0,20),ze.receiveShadow=!0,e.add(ze);let D=0;const T=[],ee=new Mt,he=new Ge(16756832),ue=t.reducedMotion?.3:1,pe=kr(977),xe=(I,Y)=>{const R=K[I.home];let J=R.x,q=R.z+3;for(let U=0;U<60;U+=1){const C=Y()*Math.PI*2,X=(U<40?6:4)+Y()*6,ie=R.x+Math.cos(C)*X,fe=R.z+Math.sin(C)*X;if(!(n.terraceAt(fe)!==R.terrace||!n.walkable(ie,fe,.6))){J=ie,q=fe;break}}I.x=J,I.z=q,I.y=n.groundY(J,q)};return{terrain:n,stalls:K,lanterns:ce,depots:O,lanternGeometry:V,playerLight:c,dropLantern(I,Y,R){const J=ce[I];J.held=!1,J.x=Y,J.z=R,J.y=n.groundY(Y,R)},openShortcut(I){for(const Y of te)Y.opening===I.opening&&(Y.opening.open=!0,Y.stairs.visible=!0)},reset(I){const Y=kr(I);n.reset();for(const R of te){R.rise=0,R.stairs.visible=!1,R.stairs.position.y=-Sr-.5;for(const J of R.segments)z(J,1)}g.instanceMatrix.needsUpdate=!0;for(const R of K){R.saved=!1,R.lost=!1,R.crank=0,R.bags=0,R.hung=0,R.raise=1,R.atRisk=!1,R.sink=0;for(const J of R.bagMeshes)J.visible=!1;for(const J of R.hookLanterns)J.visible=!0;R.group.rotation.set(0,0,0),R.group.position.y=R.floor}for(const R of ce)xe(R,Y),R.held=!1,R.gone=!0,R.mesh.visible=!1},strike(I){if(I.atRisk=!0,I.kind==="awning"&&(I.crank=0),I.kind==="lantern"){for(const Y of I.hookLanterns)Y.visible=!1;for(const Y of ce)Y.home===I.index&&(xe(Y,pe),Y.held=!1,Y.gone=!1)}},setLevel(I){ze.position.y=I},flash(I){D=Math.max(D,I)},flashLevel(){return D},update(I,Y,R,J){D=Math.max(0,D-I*3),s.intensity=.75+D*3.5,o.intensity=.65+D*4,o.position.set(R.x-18,40,R.z+22),o.target.position.set(R.x,0,R.z),Ce.offset.set(Y*.012,Y*.03);for(const C of K){const X=C.lost?0:C.kind==="awning"?C.saved||!C.atRisk?1:C.crank:1;C.raise+=(X-C.raise)*Math.min(1,I*6);const ie=(C.saved?.02:.08)*Math.sin(Y*(3+C.index*.3)+C.index)*(.5+J);C.awningPivot.rotation.x=1.3-C.raise*1+ie+(C.lost?.25:0),C.lost&&(C.sink=Math.min(1,C.sink+I*.5),C.group.rotation.z=C.sink*.09*(C.index%2===0?1:-1));const fe=C.lost?0:C.saved?3.2:.35+.15*Math.sin(Y*9+C.index);C.glow.emissiveIntensity+=(fe-C.glow.emissiveIntensity)*Math.min(1,I*5);for(let re=0;re<C.hookLanterns.length;re+=1){const we=C.hookLanterns[re];we.rotation.z=Math.sin(Y*2.2+re)*.15*(.4+J)}}let q=!1;for(const C of te){if(!C.opening.open||C.rise>=1)continue;C.rise=Math.min(1,C.rise+I*1.4);const X=1-Math.pow(1-C.rise,3);C.stairs.position.y=(-Sr-.5)*(1-X);for(const ie of C.segments)z(ie,1-X);q=!0}q&&(g.instanceMatrix.needsUpdate=!0);for(const C of ce){if(C.mesh.visible=!C.gone,C.gone||C.held)continue;const X=ze.position.y,ie=n.groundY(C.x,C.z);if(X>ie+.15){const fe=C.x+Math.sin(Y*.3+C.home)*.25*I,re=C.z+.35*I;n.walkable(fe,re,.3)&&(C.x=fe,C.z=re),C.y=X+.05+Math.sin(Y*2+C.x)*.05}else C.y=ie+.2;C.mesh.position.set(C.x,C.y+.18,C.z),C.mesh.rotation.z=Math.sin(Y*1.7+C.x)*.2}const U=ue*(.12+J*.35);for(let C=0;C<Ve.length;C+=1){const X=Ve[C],ie=Y*1.3+X.k*1.7;ee.makeTranslation(X.x+Math.sin(ie*.7+X.x*.05)*U*.25*X.sag,X.y+Math.abs(Math.sin(ie))*U*.3*X.sag,X.z+Math.sin(ie)*U*X.sag),Re.setMatrixAt(C,ee)}Re.instanceMatrix.needsUpdate=!0;for(const C of ve)C.emissiveIntensity=1.6+Math.sin(Y*7+C.id)*.25;T.length=0;for(const C of K)C.lost||T.push(C);T.sort((C,X)=>Math.hypot(C.x-R.x,C.z-R.z)-Math.hypot(X.x-R.x,X.z-R.z));for(let C=0;C<l.length;C+=1){const X=l[C],ie=T[C];if(!ie){X.intensity=0;continue}X.position.set(ie.x,ie.floor+2,ie.z+1.6),X.color.copy(ie.color).lerp(he,.6);const fe=ie.saved?26:8+3*Math.sin(Y*11+C);X.intensity+=(fe-X.intensity)*Math.min(1,I*4)}}}}function xb(t){const e=new im,n=new gi(50,32,16),i=[],r=n.getAttribute("position"),s=new Ge(2759962),o=new Ge(329742),a=new Ge;for(let u=0;u<r.count;u+=1){const p=r.getY(u)/50;a.copy(s).lerp(o,Math.min(1,Math.max(0,p*1.8+.1))),i.push(a.r,a.g,a.b)}n.setAttribute("color",new ht(i,3)),e.add(new Ne(n,new Xr({vertexColors:!0,side:bn})));const l=new gi(.9,8,6),c=[new Ge(5,2.6,1),new Ge(4.5,3.4,1.6),new Ge(4,1.4,1.2),new Ge(2.2,3.2,4.5)];for(let u=0;u<64;u+=1){const p=u/64*Math.PI*2+Math.sin(u*12.9898)*.08,_=2+u*7%5*2.2,y=new Ne(l,new Xr({color:c[u%c.length]}));y.position.set(Math.cos(p)*40,_,Math.sin(p)*40),e.add(y)}const f=new ja(t.renderer),h=f.fromScene(e,0,.1,120);return f.dispose(),n.dispose(),l.dispose(),h.texture}const yb=8.4;function Yf(t,e,n){return t?{l:t.left,t:t.top,r:t.right,b:t.bottom}:{l:e,t:n,r:e,b:n}}let Hg=null,ac=null;function Mb(t){if(ac&&t===Hg)return ac;const{width:e,height:n,inset:i,free:r}=t,s=e-i.right,o=Yf(t.objective,i.left,i.top),a=Yf(t.pause,s,i.top),l=Yf(t.actions,s,n-i.bottom);let c=s;for(const h of[t.pause,t.counters])h&&h.top+h.bottom<n&&h.left>o.r&&(c=Math.min(c,h.left));const f=t.shape==="upright";return Hg=t,ac={shape:f?"upright":t.shape==="short"?"side":"wide",touch:t.touch,objective:o,pause:a,buttons:l,clear:{l:r.left+(f?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:o.r+8,t:i.top+8,r:c-8,b:Math.max(i.top+8,r.top)},tight:!f&&t.shape==="short"&&r.bottom-r.top<150},ac}const mn=new $,qf=new $,Sb="600 12px system-ui, -apple-system, Segoe UI, sans-serif",_r=[],ia=[],Gg=4;function wb(t){const e=t.getContext("2d");e&&e.clearRect(0,0,t.width,t.height)}function Eb(t,e,n){const i=t.getContext("2d");if(!i)return;const r=t.width,s=t.height;i.clearRect(0,0,r,s);const o=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.35,r/2,s/2,Math.hypot(r,s)*.56);o.addColorStop(0,"rgba(0, 0, 0, 0)"),o.addColorStop(1,"rgba(0, 0, 0, 0.5)"),i.fillStyle=o,i.fillRect(0,0,r,s);const a=Math.max(0,.55-n.health)/.55,l=n.reducedMotion?.8:.7+.3*Math.sin(n.time*5),c=Math.min(.75,a*.4*l+(n.reducedMotion?0:n.hurt*.5));if(c>.01){const B=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.3,r/2,s/2,Math.hypot(r,s)*.55);B.addColorStop(0,"rgba(190, 30, 20, 0)"),B.addColorStop(1,`rgba(190, 30, 20, ${c.toFixed(3)})`),i.fillStyle=B,i.fillRect(0,0,r,s)}const f=n.camera;f.getWorldDirection(qf);const h=Math.atan2(qf.x,-qf.z),u=Mb(e),p=u.shape!=="wide";let _=Math.min(360,r*.5),y=r/2,v=18;const d=u.slot.r-u.slot.l;u.shape==="wide"?(_=Math.min(360,Math.max(200,d)),y-_/2<u.slot.l+16&&(y=u.slot.l+16+_/2),y+_/2>u.slot.r?(_=Math.min(360,u.clear.r-u.clear.l),y=r/2,v=u.clear.t+10):v=u.slot.t+10):u.shape==="side"&&d>=150?(_=Math.min(360,d),y=(u.slot.l+u.slot.r)/2,v=u.slot.t+10):(_=Math.min(360,u.clear.r-u.clear.l),y=(u.clear.l+u.clear.r)/2,v=u.clear.t+10);const m=u.clear.l,x=u.clear.r,M=Math.max(u.clear.t,v+26),w=Math.max(M+60,u.clear.b);i.font=Sb,i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(8, 12, 20, 0.45)",i.fillRect(y-_/2,v-10,_,20);const E=Math.PI*.6,g=B=>{let N=B-h;for(;N>Math.PI;)N-=Math.PI*2;for(;N<-Math.PI;)N+=Math.PI*2;return Math.abs(N)>E?null:y+N/E*(_/2-8)},S=[["N",0],["E",Math.PI/2],["S",Math.PI],["W",-Math.PI/2]];for(const[B,N]of S){const K=g(N);K!==null&&(i.fillStyle=B==="N"?"rgba(255, 230, 190, 0.95)":"rgba(210, 220, 240, 0.6)",i.fillText(B,K,v))}for(let B=0;B<8;B+=1){const N=g(B/8*Math.PI*2+Math.PI/8);N!==null&&(i.fillStyle="rgba(210, 220, 240, 0.3)",i.fillRect(N-.5,v-4,1,8))}i.fillStyle="rgba(255, 230, 190, 0.9)",i.beginPath(),i.moveTo(y,v+15),i.lineTo(y-5,v+21),i.lineTo(y+5,v+21),i.closePath(),i.fill();const L=p?34:46;_r.length=0;const A=Math.tan(f.fov*Math.PI/360);ia.length=0;for(const B of n.markers){const N=Math.hypot(B.x-n.playerX,B.z-n.playerZ);N>=6&&ia.push(N)}ia.sort((B,N)=>B-N);const F=ia.length>Gg?ia[Gg-1]:1/0;for(const B of n.markers){if(Math.hypot(B.x-n.playerX,B.z-n.playerZ)<6||(mn.set(B.x,B.y,B.z).applyMatrix4(f.matrixWorldInverse),mn.z>=-.1))continue;const N=r/2+mn.x/(-mn.z*A*f.aspect)*(r/2),K=s/2-mn.y/(-mn.z*A)*(s/2);N>m+L&&N<x-L&&K>M+12&&K<w-26&&_r.push(N,K+9,24,16)}const z=(B,N,K,te)=>{for(let O=0;O<_r.length;O+=4)if(Math.abs(_r[O]-B)<_r[O+2]+K&&Math.abs(_r[O+1]-N)<_r[O+3]+te)return!0;return!1};for(const B of n.markers){const N=Math.hypot(B.x-n.playerX,B.z-n.playerZ),K=Math.atan2(B.x-f.position.x,-(B.z-f.position.z)),te=g(K);i.fillStyle=B.color,te!==null&&(i.beginPath(),i.arc(te,v+6,3,0,Math.PI*2),i.fill()),mn.set(B.x,B.y,B.z).applyMatrix4(f.matrixWorldInverse);const O=-mn.z;let k=0,H=0,Q=!1;if(O>.1&&(k=r/2+mn.x/(O*A*f.aspect)*(r/2),H=s/2-mn.y/(O*A)*(s/2),Q=k>m+L&&k<x-L&&H>M+12&&H<w-26),N<6||!Q&&N>F)continue;const V=B.urgent&&!n.reducedMotion?1+.15*Math.sin(n.time*6):1;if(Q){const de=6*V;i.globalAlpha=Math.min(1,.35+N/40),i.beginPath(),i.moveTo(k,H-de),i.lineTo(k+de,H),i.lineTo(k,H+de),i.lineTo(k-de,H),i.closePath(),i.fill(),i.fillStyle="rgba(240, 236, 226, 0.9)",i.fillText(B.label?`${B.label} ${Math.round(N)} m`:`${Math.round(N)} m`,k,H+de+11),i.globalAlpha=1}else{let de=mn.x,Te=-mn.y;O<=.1&&(Te=Math.abs(Te)+Math.abs(mn.z)*.5+.001,Math.abs(de)<.001&&(de=.001));const j=Math.atan2(Te,de),ce=(x-m)/2-L,ve=Math.max(20,(w-M)/2-18),ge=1/Math.max(Math.abs(Math.cos(j))/ce,Math.abs(Math.sin(j))/ve),_e=(m+x)/2+Math.cos(j)*ge;let Re=(M+w)/2+Math.sin(j)*ge;const Ue=`${Math.round(N)} m`,Ie=_e-Math.cos(j)*26,Ve=-Math.sin(j)*20;let qe=!0;{const We=i.measureText(Ue).width/2+3;qe=!1;for(let st=0;st<28&&!qe;st+=1)for(const _t of st===0?[1]:[1,-1]){const $e=Re+_t*st*8;if(!($e<M+10||$e>w-10)&&!(z(_e,$e,13,10)||z(Ie,$e+Ve,We,9))){Re=$e,qe=!0;break}}qe&&_r.push(_e,Re,13,10,Ie,Re+Ve,We,9)}i.save(),i.translate(_e,Re),i.rotate(j),i.beginPath(),i.moveTo(11*V,0),i.lineTo(-6,-7*V),i.lineTo(-2,0),i.lineTo(-6,7*V),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(240, 236, 226, 0.85)",qe&&i.fillText(Ue,Ie,Re+Ve)}}if(n.channel){mn.set(n.channel.x,n.channel.y,n.channel.z).applyMatrix4(f.matrixWorldInverse);const B=-mn.z;if(B>.1){const N=r/2+mn.x/(B*A*f.aspect)*(r/2),K=s/2-mn.y/(B*A)*(s/2);i.lineWidth=5,i.lineCap="round",i.strokeStyle="rgba(10, 14, 22, 0.6)",i.beginPath(),i.arc(N,K,20,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(255, 190, 110, 0.95)",i.beginPath(),i.arc(N,K,20,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,n.channel.progress)),i.stroke()}}}const Tb=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float haze = exp(-0.00055 * mv.z * mv.z);
  vColor = vec4(aColor.rgb, aColor.a * haze);
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.032);
  gl_Position = projectionMatrix * mv;
}`,Ab=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,co=class co{constructor(){this.count=0,this.geometry=new $t}build(e){return this.capacity=e,this.data=new Float32Array(e*co.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new Qn(this.positions,3).setUsage(Pc)),this.geometry.setAttribute("aColor",new Qn(this.colors,4).setUsage(Pc)),this.geometry.setAttribute("aSize",new Qn(this.sizes,1).setUsage(Pc)),this.material=new Un({vertexShader:Tb,fragmentShader:Ab,uniforms:{uScale:{value:600}},blending:Gr,depthWrite:!1,transparent:!0}),this.points=new V1(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0),this}emit(e){if(this.count>=this.capacity)return;const n=this.count*co.STRIDE,i=this.data;i[n]=e.x,i[n+1]=e.y,i[n+2]=e.z,i[n+3]=e.vx,i[n+4]=e.vy,i[n+5]=e.vz,i[n+6]=e.life,i[n+7]=e.life,i[n+8]=e.size,i[n+9]=e.r,i[n+10]=e.g,i[n+11]=e.b,i[n+12]=e.lift??0,i[n+13]=e.drag??0,this.count+=1}burst(e,n,i,r,s,o,a,l,c,f,h=0){for(let u=0;u<r;u+=1){const p=Math.random()*Math.PI*2,_=Math.random()*2-1,y=Math.sqrt(1-_*_),v=s*(.35+Math.random()*.65);this.emit({x:e,y:n,z:i,vx:Math.cos(p)*y*v,vy:_*v*.6+s*.2,vz:Math.sin(p)*y*v,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:c,b:f,lift:h,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,n,i){const r=this.data,s=co.STRIDE;let o=0;for(;o<this.count;){const a=o*s;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const h=this.count*s;if(h!==a)for(let u=0;u<s;u+=1)r[a+u]=r[h+u];continue}const l=Math.max(0,1-r[a+13]*e);r[a+3]*=l,r[a+4]=r[a+4]*l+r[a+12]*e,r[a+5]*=l,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const c=r[a+6]/r[a+7],f=Math.min(1,c*2.5)*Math.min(1,(1-c)*8);this.positions[o*3]=r[a],this.positions[o*3+1]=r[a+1],this.positions[o*3+2]=r[a+2],this.colors[o*4]=r[a+9],this.colors[o*4+1]=r[a+10],this.colors[o*4+2]=r[a+11],this.colors[o*4+3]=f,this.sizes[o]=r[a+8]*(.6+.4*c),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=n/(2*Math.tan(i*Math.PI/360))}};co.STRIDE=14;let Vh=co;function bb(){const t=new dn,e=new dn;t.add(e);const n=new ct({color:15909424,roughness:.35,metalness:.05}),i=new ct({color:2306634,roughness:.8}),r=new ct({color:10119752,roughness:.7}),s=new ct({color:1776411,roughness:.6}),o=new Ne(new pu(.3,.55,4,12),n);o.position.y=1.15,o.castShadow=!0,e.add(o);const a=new Ne(new Wn(.32,.4,.35,12,1,!0),n);a.position.y=.78,a.castShadow=!0,e.add(a);const l=new Ne(new gi(.2,14,10),r);l.position.y=1.72,l.castShadow=!0,e.add(l);const c=new Ne(new gi(.25,14,10,0,Math.PI*2,0,Math.PI*.62),n);c.position.set(0,1.76,-.04),c.rotation.x=-.35,c.castShadow=!0,e.add(c);const f=(m,x,M)=>{const w=new dn,E=new Ne(new pu(m,x,3,8),M);return E.position.y=-x/2-m,E.castShadow=!0,w.add(E),{pivot:w,mesh:E}},h=[-1,1].map(m=>{const x=f(.1,.55,i);x.pivot.position.set(m*.13,.82,0);const M=new Ne(new Tt(.18,.14,.3),s);return M.position.set(0,-.78,.05),x.pivot.add(M),t.add(x.pivot),x.pivot}),u=[-1,1].map(m=>{const x=f(.08,.48,n);return x.pivot.position.set(m*.38,1.42,0),e.add(x.pivot),x.pivot}),p=new Ne(new gi(.42,10,6).scale(1,.45,.62),new ct({color:11901546,roughness:.95}));p.position.set(0,1.62,.02),p.rotation.z=.2,p.castShadow=!0,e.add(p);const _=new dn;_.position.set(.18,1.15,.5),e.add(_);const y=new ct({color:16740416,emissive:16740416,emissiveIntensity:2,roughness:.5}),v=new Ne(new Wn(.17,.17,.36,10),y);_.add(v);let d=0;return{group:t,hand:_,update(m,x){d+=m*(4+x.speed*9)*(x.speed>.05?1:0);const M=Math.sin(d)*.85*Math.min(1,x.speed*1.3);h[0].rotation.x=M,h[1].rotation.x=-M,x.airborne&&(h[0].rotation.x=-.6,h[1].rotation.x=.3);const w=Math.abs(Math.cos(d))*.06*x.speed;if(e.position.y=w-x.wade*.05,e.rotation.x=x.dashing?.45:x.speed*.16+(x.carry==="sandbag"?.12:0),p.visible=x.carry==="sandbag",v.visible=x.carry==="lantern",x.carry==="lantern"&&(y.color.copy(x.carryColour),y.emissive.copy(x.carryColour),v.rotation.x=Math.sin(x.time*6)*.25*x.speed),x.carry==="sandbag")u[0].rotation.x=Math.PI*.92,u[1].rotation.x=Math.PI*.92;else if(x.cranking){const E=x.time*9;u[0].rotation.x=-1.2+Math.sin(E)*.5,u[1].rotation.x=-1.2+Math.cos(E)*.5}else x.carry==="lantern"?(u[0].rotation.x=-M*.8,u[1].rotation.x=-1.1):(u[0].rotation.x=-M*.9,u[1].rotation.x=M*.9);u[0].rotation.z=-.12,u[1].rotation.z=.12}}}const Rb=196,Vg=[0,2,4,7,9,12,14,16,19],Vt=t=>Rb*Math.pow(2,t/12);function Cb(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.gain.value=.9,i.connect(n);const r=e.createConvolver(),s=Math.floor(e.sampleRate*1.6),o=e.createBuffer(2,s,e.sampleRate);for(let O=0;O<2;O+=1){const k=o.getChannelData(O);for(let H=0;H<s;H+=1)k[H]=(Math.random()*2-1)*Math.pow(1-H/s,3)}r.buffer=o;const a=e.createGain();a.gain.value=.25,r.connect(a),a.connect(i);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=l.getChannelData(0);for(let O=0;O<c.length;O+=1)c[O]=Math.random()*2-1;const f=e.createBuffer(1,e.sampleRate*3,e.sampleRate),h=f.getChannelData(0);let u=0;for(let O=0;O<h.length;O+=1)u=(u+.02*(Math.random()*2-1))/1.02,h[O]=u*3.5;const p=O=>{const k=e.createBufferSource();return k.buffer=O,k.loop=!0,k.start(),k},_=e.createBiquadFilter();_.type="highpass",_.frequency.value=3200;const y=e.createBiquadFilter();y.type="bandpass",y.frequency.value=900,y.Q.value=.6;const v=e.createGain();v.gain.value=.1;const d=p(l);d.connect(_),d.connect(y),_.connect(v),y.connect(v),v.connect(i);const m=e.createBiquadFilter();m.type="lowpass",m.frequency.value=300;const x=e.createGain();x.gain.value=.05,p(f).connect(m),m.connect(x),x.connect(i);const M=e.createBiquadFilter();M.type="bandpass",M.frequency.value=500,M.Q.value=1.2;const w=e.createGain();w.gain.value=0,p(l).connect(M),M.connect(w),w.connect(i);const E=e.createGain();E.gain.value=0;const g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=500;for(const O of[Vt(-12),Vt(-5),Vt(-12)*1.004]){const k=e.createOscillator();k.type="sawtooth",k.frequency.value=O,k.connect(g),k.start()}g.connect(E),E.connect(i);const S=(O,k,H,Q,V)=>{O.gain.cancelScheduledValues(k),O.gain.setValueAtTime(1e-4,k),O.gain.linearRampToValueAtTime(H,k+Q),O.gain.exponentialRampToValueAtTime(1e-4,k+Q+V)},L=(O,k,H,Q,V=0,de=0,Te=.3)=>{const j=e.currentTime+de,ce=e.createOscillator();ce.type=k,ce.frequency.setValueAtTime(O,j),V>0&&ce.frequency.exponentialRampToValueAtTime(V,j+H);const ve=e.createGain();if(S(ve,j,Q,.008,H),ce.connect(ve),ve.connect(i),Te>0){const ge=e.createGain();ge.gain.value=Te,ve.connect(ge),ge.connect(r)}ce.start(j),ce.stop(j+H+.1)},A=(O,k,H,Q,V=0,de=0,Te=l)=>{const j=e.currentTime+V,ce=e.createBufferSource();ce.buffer=Te;const ve=e.createBiquadFilter();ve.type=k,ve.frequency.setValueAtTime(H,j),de>0&&ve.frequency.exponentialRampToValueAtTime(de,j+O);const ge=e.createGain();S(ge,j,Q,.005,O),ce.connect(ve),ve.connect(ge),ge.connect(i),ce.start(j,Math.random()*1.5),ce.stop(j+O+.1)},F=(O,k,H=0)=>{const Q=e.currentTime+H,V=e.createOscillator();V.type="sawtooth",V.frequency.value=O;const de=e.createBiquadFilter();de.type="lowpass",de.frequency.setValueAtTime(O*6,Q),de.frequency.exponentialRampToValueAtTime(O*1.2,Q+.4);const Te=e.createGain();S(Te,Q,k,.004,.9),V.connect(de),de.connect(Te),Te.connect(i);const j=e.createGain();j.gain.value=.5,Te.connect(j),j.connect(r),V.start(Q),V.stop(Q+1.1)},z=()=>e.state==="running";let B=0,N=0,K=0;const te={pick:()=>{A(.12,"lowpass",700,.3),L(330,"triangle",.12,.12,440)},place:()=>{A(.22,"lowpass",380,.55,0,120,f),L(120,"sine",.18,.3,70)},hang:()=>{L(Vt(12),"sine",.5,.14),L(Vt(19),"sine",.6,.1,0,.06)},drop:()=>{A(.2,"lowpass",500,.35,0,150)},save:()=>{[0,4,7,12,16].forEach((O,k)=>F(Vt(O+12),.16,k*.07)),L(Vt(24),"sine",1.2,.08,0,.35)},lost:()=>{L(Vt(-12),"triangle",1.6,.22,Vt(-17)),A(1,"lowpass",400,.35,0,90,f)},hit:()=>{L(160,"square",.16,.18,70,0,0),A(.15,"bandpass",1400,.3)},tileWarn:()=>{L(1500,"sine",.08,.05,1100,0,.1)},tileSmash:()=>{A(.3,"highpass",2200,.4),A(.18,"bandpass",900,.3),L(820,"triangle",.06,.08,600)},debrisHit:()=>{A(.35,"lowpass",600,.6,0,100,f),L(95,"sine",.3,.3,50)},splash:()=>{A(.4,"bandpass",1200,.3,0,400)},dash:()=>{A(.28,"bandpass",600,.35,0,2600)},jump:()=>{L(240,"sine",.15,.1,420,0,.1)},land:()=>{A(.1,"lowpass",300,.25)},tick:()=>{A(.03,"bandpass",3e3+Math.random()*400,.25),L(2200,"square",.02,.03,0,0,0)},shortcut:()=>{A(.6,"lowpass",220,.6,0,60,f),[0,.12,.24,.36].forEach((O,k)=>L(180-k*15,"triangle",.12,.2,0,O,.2))},win:()=>{[0,4,7,12,16,19,24].forEach((O,k)=>F(Vt(O+12),.2,k*.11))},lose:()=>{[12,9,7,4,0,-5].forEach((O,k)=>F(Vt(O),.18,k*.2)),A(2.5,"lowpass",300,.4,.2,60,f)},step:()=>{A(.05,"lowpass",900+Math.random()*400,.12)},wade:()=>{A(.18,"bandpass",600+Math.random()*300,.18,0,300)},empty:()=>{L(200,"square",.08,.06,160,0,0)},ready:()=>{L(Vt(19),"sine",.15,.06)},drainOpen:()=>{A(.9,"bandpass",900,.4,0,180),L(520,"sine",.5,.12,140,.05),[0,.1,.2].forEach(O=>L(300+Math.random()*300,"sine",.08,.06,150,O))},clog:()=>{A(.25,"lowpass",300,.5,0,90,f),L(110,"triangle",.25,.18,70)},crackle:()=>{for(let O=0;O<5;O+=1)A(.03,"highpass",4e3+Math.random()*3e3,.18,O*.05+Math.random()*.03)},zap:()=>{A(.5,"highpass",2500,.6,0,800),L(90,"sawtooth",.4,.25,40),L(1800,"square",.15,.08,300)},surge:()=>{L(Vt(-24),"sawtooth",2.4,.18,Vt(-29),0,.3),L(Vt(-17),"sawtooth",2.4,.12,Vt(-22),.15,.3),A(3,"lowpass",200,.7,0,50,f)},chain:()=>{[7,12,16].forEach((O,k)=>F(Vt(O+12),.12,k*.05))},gust:()=>{A(1.4,"bandpass",500,.45,0,1400),A(.9,"lowpass",300,.3,.3,90,f),L(Vt(-5),"triangle",.9,.08,Vt(-10),.1)},shelter:()=>{L(Vt(7),"sine",.6,.07),L(Vt(14),"sine",.7,.05,0,.08)}};return{play(O){z()&&te[O]()},thunder(O,k){z()&&(A(.25,"highpass",1200,.25*k,O),A(3.2,"lowpass",260,.9*k,O+.05,45,f),A(2,"lowpass",140,.6*k,O+.5,40,f))},update(O,k){const H=e.currentTime;if(v.gain.setTargetAtTime(.08+k.storm*.14,H,.5),y.frequency.setTargetAtTime(700+k.storm*600,H,.5),x.gain.setTargetAtTime(.06+k.danger*.3,H,.5),m.frequency.setTargetAtTime(220+k.danger*300,H,.5),w.gain.setTargetAtTime(k.wade*.12,H,.1),E.gain.setTargetAtTime(k.playing?.025+k.danger*.02:.012,H,.6),g.frequency.setTargetAtTime(380+k.danger*600,H,.6),!!z()&&(B-=O,B<=0)){B=k.playing?.36-k.danger*.12:.6,N+=1,N%16===0&&(K+=1);const V=[0,2,4,3,5,4,2,1,0,3,6,5,4,2,3,1],de=V[(N+K*3)%V.length];(k.playing?N%4===3:N%2===1)||F(Vt(Vg[(de+K%2*2)%Vg.length]),k.playing?.07:.045),k.playing&&N%4===0&&A(.12,"lowpass",160,.25+k.danger*.15,0,60,f),k.playing&&k.danger>.5&&N%2===1&&A(.04,"highpass",5e3,.06)}}}}const Pb=2.2,lc=1.4,Wh=4.6;class Lb{constructor(){this.drains=[],this.strike={x:0,z:0,ground:0,left:0,total:1,wet:!1,active:!1},this.posts=[],this.boltLife=0}build(e,n,i){this.particles=n,this.terrain=i;for(let u=0;u<Yt-1;u+=1)for(const p of[-25,-8,9,25])u===0&&p===9||this.posts.push({x:p,z:Yr(u)-.6,y:Lt(u)});const r=new ct({color:2764598,roughness:.45,metalness:.7}),s=new ct({color:4930082,roughness:1}),o=new ct({color:4020774,roughness:.9}),a=new Tt(1.5,.06,.12),l=new Tt(1.8,.08,1.4),c=new Qa(.2,.75,24,1,0,Math.PI*1.6).rotateX(-Math.PI/2),f=[];for(let u=0;u<3;u+=1){const p=Yr(u)-1.7,_=u%2===0?[-16,18,-3,3,-20,14]:[-18,16,2,-2,-12,12];let y=0;for(const v of _){if(y>=2)break;i.walkable(v,p,1.3)&&(f.push([v,p]),y+=1)}}for(const[u,p]of f){const _=i.terraceAt(p),y=i.groundY(u,p),v=new dn;v.position.set(u,y,p);const d=new Ne(l,r);d.position.y=.02,d.receiveShadow=!0,v.add(d);for(let g=0;g<5;g+=1){const S=new Ne(a,r);S.position.set(0,.08,-.5+g*.25),v.add(S)}const m=new ct({color:1717584,emissive:3837183,emissiveIntensity:.6}),x=new Ne(new cm(.95,.05,6,24).rotateX(Math.PI/2),m);x.position.y=.1,v.add(x);const M=new dn;for(let g=0;g<7;g+=1){const S=new Ne(new lm(.22+g%3*.06,0),g%2===0?s:o);S.position.set(Math.cos(g*2.4)*.45,.16+g%2*.08,Math.sin(g*2.4)*.35),S.rotation.set(g,g*.7,0),S.castShadow=!0,M.add(S)}v.add(M);const w=new Xr({color:8374527,transparent:!0,opacity:.5,blending:Gr,depthWrite:!1,side:hi}),E=new Ne(c,w);E.position.y=.14,v.add(E),e.add(v),this.drains.push({x:u,z:p,floor:y,terrace:_,clogged:!1,clear:0,clogIn:30,group:v,pile:M,swirl:E,swirlMaterial:w,glow:m})}this.ringMaterial=new Xr({color:7320831,transparent:!0,opacity:0,blending:Gr,depthWrite:!1}),this.ring=new Ne(new Qa(Wh-.35,Wh,48).rotateX(-Math.PI/2),this.ringMaterial),this.ring.visible=!1,e.add(this.ring),this.boltPositions=new Float32Array(12*3);const h=new $t;return h.setAttribute("position",new Qn(this.boltPositions,3)),this.boltMaterial=new om({color:15134975,transparent:!0,opacity:0,toneMapped:!1}),this.bolt=new zx(h,this.boltMaterial),this.bolt.frustumCulled=!1,this.bolt.visible=!1,e.add(this.bolt),this.light=new pa(9225471,0,16,1.4),e.add(this.light),this}working(e){let n=0;for(const i of this.drains)!i.clogged&&e<i.floor+lc&&(n+=1);return n}useful(e){let n=0;for(const i of this.drains)e<i.floor+lc&&(n+=1);return n}reset(e){this.drains.forEach((n,i)=>{n.clogged=!1,n.clear=0,n.clogIn=(i===0?26:34+i*11+Math.random()*10)/e}),this.strike.active=!1,this.ring.visible=!1,this.bolt.visible=!1,this.light.intensity=0,this.boltLife=0}nearestClogged(e,n,i){let r=null,s=1.9;for(const o of this.drains){if(!o.clogged||i>=o.floor+lc)continue;const a=Math.hypot(o.x-e,o.z-n);a<s&&(s=a,r=o)}return r}clog(e,n){e.clogged=!0,e.clear=0,this.particles.burst(e.x,Math.max(e.floor,n)+.3,e.z,16,2,.8,.45,.55,.4,.2,-6)}open(e,n,i){e.clogged=!1,e.clear=0,e.clogIn=(48+Math.random()*22)/i;const r=Math.max(e.floor,n)+.2;this.particles.burst(e.x,r,e.z,40,3.5,1.1,.4,.5,.9,1.8,-5),this.particles.burst(e.x,r,e.z,18,1.5,.9,.5,.45,.35,.2,-7)}call(e,n,i,r){const s=this.posts.filter(f=>Math.hypot(f.x-e,f.z-n)<22);if(s.length===0)return!1;const o=s.filter(f=>i>f.y+.05),a=o.length>0&&Math.random()<.8?o:s,l=a[Math.floor(Math.random()*a.length)],c=this.strike;return c.active=!0,c.x=l.x,c.z=l.z,c.ground=l.y,c.total=r,c.left=r,c.wet=i>l.y+.05,this.ring.visible=c.wet,c.wet}update(e,n,i,r){for(const l of this.drains){const c=i>=l.floor+lc;l.pile.visible=l.clogged,l.pile.scale.setScalar(l.clogged?1-l.clear*.6:1),l.swirl.visible=!l.clogged&&!c,l.swirl.rotation.y=-n*4,l.swirl.position.y=Math.max(.14,i-l.floor+.04),l.swirlMaterial.opacity=.35+.2*Math.sin(n*6+l.x);const f=l.clogged&&!c?.6+1.4*(.5+.5*Math.sin(n*5))+l.clear*3:c?.1:1.6;if(l.glow.emissive.setHex(l.clogged?16742954:3837183),l.glow.emissiveIntensity+=(f-l.glow.emissiveIntensity)*Math.min(1,e*8),!l.clogged&&!c&&i>l.floor-.05&&Math.random()<e*10){const h=Math.random()*Math.PI*2;this.particles.emit({x:l.x+Math.cos(h)*.9,y:i+.05,z:l.z+Math.sin(h)*.9,vx:-Math.cos(h)*1.4-Math.sin(h),vy:.1,vz:-Math.sin(h)*1.4+Math.cos(h),life:.6,size:.1,r:.4,g:.7,b:1.1})}}this.boltLife=Math.max(0,this.boltLife-e),this.bolt.visible=this.boltLife>0,this.boltMaterial.opacity=Math.min(1,this.boltLife*6),this.light.intensity=this.boltLife>0?60*this.boltLife:0;const s=this.strike;if(!s.active)return this.ring.visible=!1,"";const o=s.left;s.left-=e,s.wet=s.wet||i>s.ground+.05,this.ring.visible=s.wet,this.ring.position.set(s.x,Math.max(i,s.ground)+.05,s.z);const a=s.ground+4.5;if(s.left>0){const l=1-s.left/s.total;return this.ring.scale.setScalar(.4+.6*l),this.ringMaterial.opacity=.25+.6*l*(r?1:.7+.3*Math.sin(n*12)),this.light.intensity=4+10*l,this.light.position.set(s.x,a,s.z),Math.random()<e*(8+20*l)&&this.particles.emit({x:s.x+(Math.random()-.5)*.4,y:a+(Math.random()-.5)*.4,z:s.z+(Math.random()-.5)*.4,vx:(Math.random()-.5)*3,vy:Math.random()*2,vz:(Math.random()-.5)*3,life:.3,size:.12,r:.8,g:1.2,b:2.2,lift:-6}),""}if(o>0){let l=s.x+(Math.random()-.5)*6,c=s.z+(Math.random()-.5)*6;for(let h=0;h<12;h+=1){const u=h/11,p=a+(1-u)*34;l+=(s.x-l)*u+(h<11?(Math.random()-.5)*2.2:0),c+=(s.z-c)*u+(h<11?(Math.random()-.5)*2.2:0),this.boltPositions[h*3]=h===11?s.x:l,this.boltPositions[h*3+1]=p,this.boltPositions[h*3+2]=h===11?s.z:c}const f=this.bolt.geometry.getAttribute("position");return f.needsUpdate=!0,this.boltLife=.35,this.light.position.set(s.x,a,s.z),this.ring.scale.setScalar(1),this.particles.burst(s.x,a,s.z,40,6,.7,.4,1.2,1.6,2.6,-8),s.wet&&this.particles.burst(s.x,Math.max(i,s.ground)+.1,s.z,50,5,.6,.3,.7,1.2,2.4,-3),"strike"}return this.ringMaterial.opacity=Math.max(0,.9+s.left),s.left<-.8?(s.active=!1,this.ring.visible=!1,""):s.wet?"live":""}}const Db=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Ib=`
uniform float uTime;
uniform float uFlash;
uniform float uStorm;
varying vec3 vDir;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < OCTAVES; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec2 ring = vec2(cos(atan(d.z, d.x)), sin(atan(d.z, d.x)));

  // Night gradient, warmer toward the horizon where the market's lamps light the haze.
  vec3 zenith = vec3(0.012, 0.018, 0.032);
  vec3 haze = vec3(0.085, 0.07, 0.075);
  vec3 col = mix(haze, zenith, smoothstep(-0.02, 0.45, h));

  // Storm cloud, rolling with the wind. Heavier as the storm builds.
  vec2 uv = d.xz / (max(h, 0.0) + 0.18) * 0.55 + vec2(uTime * 0.018, uTime * 0.03);
  float c = fbm(uv * 1.2) * 0.75 + fbm(uv * 3.3 - vec2(uTime * 0.05, 0.0)) * 0.4;
  float cover = smoothstep(0.42 - uStorm * 0.12, 0.85, c);
  vec3 under = mix(vec3(0.04, 0.045, 0.06), vec3(0.15, 0.1, 0.085), smoothstep(0.35, 0.0, h));
  col = mix(col, under, cover * smoothstep(-0.05, 0.08, h));

  // Lightning lights the cloud from inside.
  col += uFlash * (0.25 + 0.75 * cover) * vec3(0.5, 0.58, 0.82) * smoothstep(-0.05, 0.35, h);

  // Two ridges of hills, the far one paler in the rain.
  float far = 0.05 + 0.07 * fbm(ring * 2.2 + vec2(3.0, 1.0));
  float nearRidge = 0.012 + 0.05 * fbm(ring * 4.1 + vec2(11.0, 5.0));
  if (h < far) col = mix(col, vec3(0.03, 0.035, 0.048) + uFlash * vec3(0.1, 0.11, 0.15), 0.9);
  if (h < nearRidge) {
    col = vec3(0.014, 0.017, 0.022) + uFlash * vec3(0.05, 0.055, 0.07);
    // Lights of far villages, flickering through the rain.
    vec2 cell = vec2(atan(d.z, d.x) * 90.0, h * 420.0);
    vec2 id = floor(cell);
    float lit = step(0.965, hash(id)) * step(h, nearRidge - 0.004);
    float spot = smoothstep(0.42, 0.1, length(fract(cell) - 0.5));
    float flicker = 0.7 + 0.3 * sin(uTime * (2.0 + hash(id + 3.0) * 5.0) + hash(id) * 30.0);
    col += lit * spot * flicker * mix(vec3(1.0, 0.62, 0.3), vec3(1.0, 0.85, 0.55), hash(id + 7.0)) * 0.9;
  }

  // Rain haze low on the horizon.
  col = mix(col, vec3(0.06, 0.07, 0.085), smoothstep(0.06, -0.02, h) * 0.55);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Nb(t,e){const n={uTime:{value:0},uFlash:{value:0},uStorm:{value:0}},i=new Un({uniforms:n,vertexShader:Db,fragmentShader:Ib,defines:{OCTAVES:e==="low"?3:e==="medium"?4:5},side:bn,depthWrite:!1,depthTest:!1,fog:!1}),r=new Ne(new gi(300,48,24),i);return r.renderOrder=-10,r.frustumCulled=!1,r.name="sky",t.add(r),{update(s,o,a,l){r.position.copy(o),n.uTime.value=s,n.uFlash.value=a,n.uStorm.value=l}}}function Ub(t,e,n){const s=new Float32Array(n*6),o=new Float32Array(n);for(let d=0;d<n;d+=1)s[d*6]=(Math.random()-.5)*22*2,s[d*6+1]=Math.random()*16,s[d*6+2]=(Math.random()-.5)*22*2,o[d]=16+Math.random()*8;const a=new $t,l=new Qn(s,3).setUsage(Pc);a.setAttribute("position",l);const c=new om({color:10466512,transparent:!0,opacity:.32,depthWrite:!1}),f=new H1(a,c);f.frustumCulled=!1,t.add(f);const h=new Float32Array(n*3);for(let d=0;d<n;d+=1)h[d*3]=s[d*6],h[d*3+1]=s[d*6+1],h[d*3+2]=s[d*6+2];let u=.3,p=6,_=0,y=8,v=0;return{get wind(){return u},get strike(){return v},reset(){p=6,_=0,y=6+Math.random()*6},update(d,m,x,M,w){v=0,p-=d,p<=0&&(_=1,p=7+Math.random()*9-M*4),_=Math.max(0,_-d*.35),u=.25+M*.35+_*.5+Math.sin(m*.7)*.05,y-=d,y<=0&&(v=.6+Math.random()*.4,y=9+Math.random()*14-M*5);const E=u*.35,g=u*.12,S=1+M*.3,L=Math.floor(n*(.55+M*.45));for(let A=0;A<n;A+=1){let F=h[A*3+1]-o[A]*S*d,z=h[A*3]+o[A]*E*d,B=h[A*3+2]+o[A]*g*d;const N=x.y-4+F;(N<w||F<0)&&(A%23===0&&N<w+1&&e.emit({x:x.x+z,y:w+.03,z:x.z+B,vx:0,vy:1.2,vz:0,life:.25,size:.06,r:.5,g:.6,b:.75,lift:-6}),F=16,z=(Math.random()-.5)*22*2,B=(Math.random()-.5)*22*2),z>22&&(z-=22*2),B>22&&(B-=22*2),h[A*3]=z,h[A*3+1]=F,h[A*3+2]=B;const K=.5+o[A]*.02,te=A>=L?-1e3:0;s[A*6]=x.x+z,s[A*6+1]=x.y-4+F+te,s[A*6+2]=x.z+B,s[A*6+3]=x.x+z-E*K,s[A*6+4]=x.y-4+F+K+te,s[A*6+5]=x.z+B-g*K}l.needsUpdate=!0,c.opacity=.25+M*.15}}}const Wg={standard:{floodSeconds:300,damage:.2,hazardPace:1,warn:1.15,drain:.08,gulp:7,strikeEvery:15,surgeRise:.8},calm:{floodSeconds:340,damage:.15,hazardPace:.8,warn:1.35,drain:.09,gulp:8,strikeEvery:21,surgeRise:.6},deluge:{floodSeconds:280,damage:.25,hazardPace:1.25,warn:.95,drain:.07,gulp:6,strikeEvery:11,surgeRise:1}},Xg=.45,Fb=.2,Ob=[0,18,40,62,84,106,135,172,190,204,218,232],zb=120,kb=30,$s=40,$f=14,Bb=30,Ai=8,Hb=.4,Kf=6.4,Yg=.7,Gb=15,Vb=.18,Wb=2.8,ra=2,Xb=6.4,Yb=19,Zf=4,Qf=Zs(0)+2.5,sa=.05,qg=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`,oa=t=>Math.max(0,Math.min(1,t));function qb(t){const e=new im,n=new ni(58,16/9,.1,400);t.renderer.toneMappingExposure=1.1;const i=_b(t,e),r=i.terrain,s=Nb(e,t.quality),o=new Vh().build(t.quality==="low"?800:2e3);e.add(o.points);const a=Ub(e,o,t.quality==="low"?1400:t.quality==="medium"?2600:4e3),l=new rb().build(e,o,r),c=new Lb().build(e,o,r),f=Cb(t),h=bb();h.group.name="runner",e.add(h.group);const u=new $(Zf,0,Qf),p=new $,_=new $,y=new $(Zf,2,Qf),v={x:0,z:0},d=new Ge(16740416),m=new Ge(16765594),x=new $,M=new ke;let w=Wg.standard,E="standard",g=Math.PI,S=0,L=.42,A=8.5;const F=new ew,z=new $,B=new $,N=i.stalls.map(P=>P.group);let K=0,te=0,O=0,k=0,H=0,Q=1,V=sa,de=0,Te=0,j=10,ce=0,ve=0,ge=ra,_e=0,Re=0,Ue="none",Ie=-1,Ve=0,qe=0,We=0,st=0,_t=4,$e=12,it=0,kt=0,pt=!1,Et=!1,Xe="none",Bt="none",Z=null,Ht=!1,Je=!1,mt=!1,Me=!1;const lt=[],Ce=(P,G)=>{lt.push({at:te+P,run:G})},ze=[];let D=0,T=0;const ee=new Set;let he=0,ue=0,pe="waiting",xe=150,oe=0,I=$s+10,Y=0,R=0,J=-100,q=0,U=0,C=null,X=!1,ie=!1,fe=!1,re=null;const we=()=>w.hazardPace*(pe==="rising"||pe==="done"&&te<xe+$f+30?1.5:1),He=()=>pe==="warned"?"Dam failing":pe==="rising"?"Surge":te<$s?"Drizzle":pe==="done"?"Last stand":"Rising",Se=P=>{const G=P/w.floodSeconds;return sa+(Tn-sa)*(.55*G+.45*G*G)},Be=()=>r.groundY(u.x,u.z),je=()=>`best-${E}`,Ct=()=>i.stalls.filter(P=>!P.saved&&!P.lost).length,Xt=P=>{Ue==="lantern"&&Ie>=0?i.dropLantern(Ie,u.x,u.z):Ue==="sandbag"&&P&&o.burst(u.x,Be()+1,u.z,16,2,1,.5,.7,.6,.4,-6),Ue="none",Ie=-1},an={hurt(P,G,ne,me){if(pt||de>0)return!1;if(me==="tile"&&C)return o.burst(u.x,C.floor+2.6,u.z,18,2.5,.6,.35,1.4,1,.5,-6),C.glow.emissiveIntensity=6,!1;Q=Math.max(0,Q-P),de=1,Te=1,j=0;const le=Math.hypot(u.x-G,u.z-ne)||1;p.x+=(u.x-G)/le*6,p.z+=(u.z-ne)/le*6,t.reducedMotion||(K=Math.max(K,.3)),f.play("hit"),Ue!=="none"&&(t.hud.say(Ue==="sandbag"?"Knocked down. The sandbag split.":"Knocked down. You dropped the lantern.",2.5),Xt(!0));for(const ae of i.stalls)ae.kind==="awning"&&!ae.saved&&(ae.crank=Math.max(0,ae.crank-.35));for(const ae of c.drains)ae.clear=Math.max(0,ae.clear-.4);return me==="shock"&&(U+=1,o.burst(u.x,Be()+1,u.z,30,4,.5,.3,.8,1.3,2.4,-4),t.hud.say("Shocked. Stay out of the blue ring when a lamp post crackles.",3)),o.burst(u.x,Be()+1.2,u.z,12,3,.6,.35,1.6,.5,.3,-4),me==="debris"&&!mt&&(mt=!0,t.hud.say("Debris rides the flood. Jump it, or keep out of deep water.",4)),!0},sound(P){f.play(P)}},Hn={hurt(){return!1},sound(){}},Gt=()=>{pt=!0,H=1;const P=Math.max(0,Tn-V);k+=Math.round(Q*400+P*150),f.play("win"),t.store.set(je(),Math.max(Math.floor(k),Number(t.store.get(je()))||0)),t.end({won:!0,title:"The market stands",reason:`Eight stalls saved with the water ${P.toFixed(1)} m under the bridge deck.`,results:[{label:"Time",value:qg(te)},{label:"Stalls saved",value:`${Ve} of 12`},{label:"Drains cleared",value:String(q)},{label:"Best chain",value:`x${R}`},{label:"Lanterns hung",value:String(st)},{label:"Bridge clearance",value:`${P.toFixed(1)} m`}]})},rt=(P,G)=>{pt=!0,f.play("lose"),Xt(!1),o.burst(u.x,Be()+1,u.z,40,4,1.2,.5,.6,.7,.9,-4),t.store.set(je(),Math.max(Math.floor(k),Number(t.store.get(je()))||0)),t.end({won:!1,title:P,reason:G,results:[{label:"Time",value:qg(te)},{label:"Stalls saved",value:`${Ve} of ${Ai}`},{label:"Stalls lost",value:String(qe)},{label:"Drains cleared",value:String(q)},{label:"Sandbags laid",value:String(We)},{label:"Lanterns hung",value:String(st)}]})},ft=P=>{P.saved=!0,Ve+=1;const G=Math.max(0,Tn-V);k+=500+Math.round(G*40),Q=Math.min(1,Q+.15),ge=ra,Y=te-J<Bb?Y+1:1,J=te,R=Math.max(R,Y);const ne=(Y-1)*150;if(k+=ne,f.play("save"),o.burst(P.x,P.floor+2.4,P.z+1,70,5,2,.4,P.color.r*2.4,P.color.g*2.4,P.color.b*2.4,1.5),Ve>=Ai){Gt();return}Y>=2&&Ce(.38,()=>f.play("chain")),P.opening?(i.openShortcut(P),Ce(.25,()=>f.play("shortcut")),t.hud.say(`${P.name} saved${Y>=2?`, chain x${Y} +${ne}`:""}. A stair drops through the wall above it. ${Ai-Ve} to go.`,4.5)):t.hud.say(`${P.name} saved${Y>=2?`, chain x${Y} +${ne}`:""}. ${Ai-Ve} to go.`,3.5),Ve===1&&P.kind==="awning"&&Ce(4.8,()=>t.hud.say("A raised awning is shelter: tiles can't reach you under it, and strength comes back.",4.5))},It=()=>{let P=null,G=3.4;for(const ne of i.stalls){if(ne.saved||ne.lost||!ne.atRisk)continue;const me=Math.hypot(ne.x-u.x,ne.z+1.4-u.z);me<G&&(G=me,P=ne)}return P},yi=()=>{let P=-1,G=1.7;return i.lanterns.forEach((ne,me)=>{if(ne.held||ne.gone)return;const le=Math.hypot(ne.x-u.x,ne.z-u.z);le<G&&Math.abs(ne.y-(Be()+ce))<1.6&&(G=le,P=me)}),P},Uo=()=>Math.min(...i.depots.map(P=>Math.hypot(P.x-u.x,P.z-u.z))),Jr=()=>Uo()<2.3,ol=P=>P<0?99:Math.hypot(i.lanterns[P].x-u.x,i.lanterns[P].z-u.z),al=(P,G)=>{const ne=It(),me=Ue==="none"?yi():-1,le=c.nearestClogged(u.x,u.z,V);Xe="none",ce<.3&&(Ue==="sandbag"&&ne&&ne.kind==="sandbag"?Xe="bag":Ue==="lantern"&&ne&&ne.kind==="lantern"?Xe="hang":Ue==="none"&&ne&&ne.kind==="awning"?Xe="crank":le?Xe="drain":Ue==="none"&&me>=0&&(!Jr()||ol(me)<Uo()-.6)?Xe="takeLantern":Ue==="none"&&Jr()?Xe="takeBag":Ue==="none"&&me>=0&&(Xe="takeLantern"));const ae=P.device==="touch"?"Work":P.device==="gamepad"?"X":"E";(Xe!==Bt||ne!==Z&&Xe!=="none"&&Xe!=="drain"||Xe==="drain"&&le!==re)&&(Xe==="drain"?t.hud.say(`Hold ${ae} to clear the drain. Open drains slow the flood.`,2.5):Xe==="crank"&&ne?t.hud.say(`Hold ${ae} to crank up the ${ne.name} awning`,2.5):Xe==="bag"&&ne?t.hud.say(`Press ${ae} to lay a sandbag at the ${ne.name}`,2.5):Xe==="hang"&&ne?t.hud.say(`Press ${ae} to hang the lantern at the ${ne.name}`,2.5):Xe==="takeBag"?t.hud.say(`Press ${ae} to shoulder a sandbag`,2.5):Xe==="takeLantern"&&t.hud.say(`Press ${ae} to pick up the lantern`,2.5)),Bt=Xe,Z=ne,re=le;let Ee=!1;if(Xe==="crank"&&ne&&P.held("use"))Ee=!0,ne.crank=Math.min(1,ne.crank+G/fb),it-=G,it<=0&&(it=.11,f.play("tick")),ne.crank>=1&&ft(ne);else if(Xe==="drain"&&le&&P.held("use")){if(Ee=!0,le.clear=Math.min(1,le.clear+G/Pb),it-=G,it<=0&&(it=.16,f.play("drop"),o.burst(le.x,Math.max(le.floor,V)+.3,le.z,4,2.2,.6,.35,.5,.38,.2,-7)),le.clear>=1){c.open(le,V,we()),T=w.gulp,q+=1,k+=ee.has(le)?kb:zb,ee.add(le),f.play("drainOpen");const De=c.working(V);t.hud.say(`Drain cleared. ${De} of ${c.useful(V)} drains carry the water away.`,3)}}else P.pressed("use")&&(Xe==="bag"&&ne?(Ue="none",ne.bagMeshes[ne.bags].visible=!0,ne.bags+=1,We+=1,k+=40,f.play("place"),o.burst(ne.x,ne.floor+.3,ne.z+1.7,14,1.5,.6,.6,.6,.5,.35,-6),ne.bags>=Gh?ft(ne):t.hud.say(`Sandbags: ${ne.bags} of ${Gh} at the ${ne.name}`,2.5)):Xe==="hang"&&ne&&Ie>=0?(i.lanterns[Ie].gone=!0,Ue="none",Ie=-1,ne.hookLanterns[ne.hung].visible=!0,ne.hung+=1,st+=1,k+=40,f.play("hang"),ne.hung>=_u?ft(ne):t.hud.say(`Lanterns: ${ne.hung} of ${_u} at the ${ne.name}`,2.5)):Xe==="takeBag"?(Ue="sandbag",f.play("pick")):Xe==="takeLantern"&&me>=0?(Ue="lantern",Ie=me,i.lanterns[me].held=!0,d.copy(i.stalls[i.lanterns[me].home].color),f.play("pick"),f.play("hang")):Ue!=="none"?(f.play("drop"),t.hud.say(Ue==="sandbag"?"You dropped the sandbag.":"You set the lantern down.",2),Xt(!0)):f.play("empty"));if(!Ee)for(const De of i.stalls)De.kind==="awning"&&!De.saved&&!De.lost&&De!==ne&&(De.crank=Math.max(0,De.crank-G*.05));return{stall:Xe==="drain"?null:ne,cranking:Ee,drain:Xe==="drain"?le:null}},jr=(P,G)=>{const ne=w.hazardPace*(pe==="rising"?1.5:1);if(_t-=P,_t<=0){_t=(6.2-G*4)/ne*(te<$s?1.4:1);const me=w.warn*.7,le=Math.random()*Math.PI*2,ae=te<$s?2.1+Math.random()*.8:Math.random()*1.1;if(l.dropTile(u.x+p.x*me+Math.cos(le)*ae,u.z+p.z*me+Math.sin(le)*ae,w.warn,an),G>.45&&Math.random()<G*.6){const Ee=Math.random()*Math.PI*2;l.dropTile(u.x+Math.cos(Ee)*3,u.z+Math.sin(Ee)*3,w.warn+.3,an)}}$e-=te<$s?0:P,$e<=0&&($e=(8-G*5)/ne,l.debrisAfloat<2+G*6&&ll(G))},ll=P=>{for(let G=0;G<14;G+=1){const ne=Math.random()*Math.PI*2,me=11+Math.random()*12,le=u.x+Math.cos(ne)*me,ae=u.z+Math.sin(ne)*me;if(!(Math.abs(le)>33||ae>26.5||r.groundY(le,ae)>V-.6))return l.launch(le,ae,u.x,u.z,2+Math.random()*1.4+P)?(f.play("splash"),!0):!1}return!1},cl=(P,G,ne)=>{for(const ae of c.drains){if(ae.clogged||V>=ae.floor+1.4)continue;ae.clogIn-=P;const Ee=V>ae.floor+.15&&l.sinkNear(ae.x,ae.z,1.4);if(ae.clogIn>0&&!Ee)continue;c.clog(ae,V),Math.hypot(ae.x-u.x,ae.z-u.z)<28&&f.play("clog"),X?Ee&&t.hud.say("Debris jammed a drain.",2.5):(X=!0,t.hud.say("A drain has clogged and the water climbs faster. Find the orange grate and hold Work to clear it.",5))}if(te>$s&&(I-=P),I<=0&&!c.strike.active){I=(w.strikeEvery-G*w.strikeEvery*.45)/(pe==="rising"?1.8:1);const ae=c.call(u.x,u.z,V,1.9*w.warn);f.play("crackle"),ae&&!ie&&(ie=!0,t.hud.say("A lamp post in the water is crackling. Get out of the blue ring before the lightning hits.",4))}c.strike.active&&c.strike.left>0&&Math.random()<P*4&&f.play("crackle");const me=c.update(P,O,V,t.reducedMotion);if(me==="strike"&&(f.play("zap"),f.thunder(.05,1),i.flash(t.reducedMotion?.15:1),t.reducedMotion||(K=Math.max(K,.18))),me==="strike"||me==="live"){const ae=c.strike;ne+ce<V+.25&&V>ne&&Math.hypot(u.x-ae.x,u.z-ae.z)<Wh&&an.hurt(w.damage*1.25,ae.x,ae.z,"shock")}if(pe==="waiting"&&te>=xe-10)pe="warned",f.play("surge"),t.hud.say("The dam upstream is failing. A surge is coming in 10 seconds: get to higher ground.",6);else if(pe==="warned"&&te>=xe){pe="rising",oe=0,f.play("surge"),f.thunder(0,1),i.flash(t.reducedMotion?.15:1),t.reducedMotion||(K=Math.max(K,.6));for(let ae=0;ae<4;ae+=1)ll(1);t.hud.say("The dam broke. The surge is here.",4)}else if(pe==="rising"){oe+=P,ue+=w.surgeRise*P/$f,t.reducedMotion||(K=Math.max(K,.06));for(let ae=0;ae<3;ae+=1)o.emit({x:u.x+(Math.random()-.5)*30,y:V+.1,z:u.z+4+Math.random()*10,vx:0,vy:2+Math.random()*2,vz:-1.5,life:.8,size:.25,r:.5,g:.6,b:.7,lift:-6});oe>=$f&&(pe="done",t.hud.say("The surge has passed. The water keeps rising: save what you can.",4))}const le=C;C=null;for(const ae of i.stalls)if(!(!ae.saved||ae.lost||ae.kind!=="awning")&&Math.abs(u.x-ae.x)<2.2&&u.z>ae.z+.9&&u.z<ae.z+3.1&&Math.abs(ne-ae.floor)<.3){C=ae;break}C&&C!==le&&(f.play("shelter"),fe||(fe=!0,t.hud.say("Sheltered. Tiles break on the awning and your strength comes back.",3))),C&&(C.glow.emissiveIntensity=Math.max(C.glow.emissiveIntensity,4+Math.sin(O*4)))},Fo=()=>{for(;D<ze.length&&te>=Ob[D];){const P=ze[D];D+=1,!(P.saved||P.lost)&&(i.strike(P),Me=!1,!(te<1)&&(f.play("gust"),o.burst(P.x,P.floor+2.6,P.z+.5,40,4,1.6,.5,P.color.r*1.6,P.color.g*1.6,P.color.b*1.6,-3),i.flash(t.reducedMotion?.08:.25),t.hud.say(P.kind==="awning"?`A gust tore down the ${P.name} awning.`:P.kind==="lantern"?`The wind blew the ${P.name} lanterns loose.`:`Water is pouring into the ${P.name}. It needs sandbags.`,3.5)))}!Me&&D<ze.length&&i.stalls.every(P=>P.saved||P.lost||!P.atRisk)&&(Me=!0,Ce(3.6,()=>{i.stalls.every(P=>P.saved||P.lost||!P.atRisk)&&t.hud.say("Every stall the storm has reached is safe. Clear drains before it hits the next one.",4)}))},Rs=(P,G,ne)=>{const me=u.x,le=u.z,ae=Math.max(Be()+ce,V)+1.5;G?y.set(me,ae,le):y.lerp(B.set(me,ae,le),1-Math.exp(-P*9));const Ee=Math.cos(L)*ne;let De=y.x+Math.sin(S)*Ee,Ye=y.z+Math.cos(S)*Ee;De=Math.max(-40,Math.min(40,De)),Ye=Math.min(44,Ye);let Ae=y.y+Math.sin(L)*ne;Ae=Math.max(Ae,r.groundY(De,Ye)+.8,V+.6),B.set(y.x,y.y+.3,y.z),z.set(De-B.x,Ae-B.y,Ye-B.z);const Ze=z.length();z.divideScalar(Math.max(Ze,1e-4)),F.set(B,z),F.far=Ze;let ot=Ze;for(const gt of F.intersectObjects(N,!0))if(!(!gt.object.visible||!(gt.object instanceof Ne))){ot=Math.max(1.8,gt.distance-.4);break}A=G||ot<A?ot:A+(ot-A)*Math.min(1,P*2.5),n.position.copy(B).addScaledVector(z,A),n.position.y=Math.max(n.position.y,V+.4),K>.001&&(n.position.x+=(Math.random()-.5)*K,n.position.y+=(Math.random()-.5)*K,K*=Math.max(0,1-P*7)),n.lookAt(y.x,y.y+.6,y.z)},ul=(P,G,ne,me,le)=>{O+=P;const Ee=Be()+ce;h.group.position.set(u.x,Ee,u.z),h.group.rotation.y=g;const De=oa((V-Ee)/1.1);if(h.update(P,{time:O,speed:G,carry:Ue,carryColour:d,cranking:ne,airborne:ce>.05,dashing:_e>0,wade:De}),h.group.visible=!(de>0&&!pt&&!t.reducedMotion&&Math.floor(O*14)%2===0),Ue==="lantern"&&Ie>=0){const Ye=i.lanterns[Ie];h.group.updateMatrixWorld(!0),h.hand.getWorldPosition(x),Ye.x=x.x,Ye.z=x.z,Ye.y=x.y,Ye.mesh.visible=!1}i.playerLight.position.set(u.x+Math.sin(g)*.6,Ee+2.2,u.z+Math.cos(g)*.6),i.playerLight.color.copy(Ue==="lantern"?d:m),i.playerLight.intensity=Ue==="lantern"?22:12,i.setLevel(V),a.update(P,O,n.position,me,V),a.strike>0&&(i.flash(t.reducedMotion?.12:a.strike),f.thunder(.3+Math.random()*1.4,a.strike)),i.update(P,O,y,a.wind),s.update(O,n.position,t.reducedMotion?Math.min(.15,i.flashLevel()):i.flashLevel(),me),t.renderer.getDrawingBufferSize(M),o.update(P,M.y,n.fov),f.update(P,{storm:me,wade:De,danger:oa((V-1)/(Tn-1)),playing:le}),De>.05&&G>.2&&Math.random()<P*20&&o.emit({x:u.x+(Math.random()-.5)*.6,y:V+.05,z:u.z+(Math.random()-.5)*.6,vx:Math.random()-.5,vy:1.2,vz:Math.random()-.5,life:.4,size:.08,r:.6,g:.7,b:.8,lift:-7})};let Yi=null;const ci=new ke;let b="";const se={scene:e,camera:n,render:P=>{if(t.quality==="low"){P.render(e,n);return}if(P.getDrawingBufferSize(ci),!Yi){const ne=new zn(ci.x,ci.y,{type:On,samples:t.quality==="high"?4:0});Yi=new eb(P,ne),Yi.addPass(new tb(e,n)),Yi.addPass(new Co(new ke(ci.x/2,ci.y/2),.55,.6,.95)),Yi.addPass(new ib)}const G=`${ci.x}x${ci.y}`;G!==b&&(b=G,Yi.setSize(ci.x,ci.y)),Yi.render()},start(P){const G=P.difficulty;E=G==="calm"||G==="deluge"?G:"standard",w=Wg[E],u.set(Zf,0,Qf),p.set(0,0,0),g=Math.PI,S=0,L=.42,te=0,k=0,H=0,Q=1,V=sa,de=0,Te=0,j=10,ce=0,ve=0,ge=ra,_e=0,Re=0,Ue="none",Ie=-1,Ve=0,qe=0,We=0,st=0,_t=6,$e=6,it=0,kt=0,he=0,ue=0,pe="waiting",xe=w.floodSeconds*.42,oe=0,I=8,Y=0,R=0,J=-100,q=0,U=0,C=null,X=!1,ie=!1,fe=!1,re=null,t.hud.counter("saved","Saved",null),Xe="none",Bt="none",Z=null,Ht=!1,Je=!1,mt=!1,Me=!1,lt.length=0,T=0,ee.clear(),pt=!1,Et=!0,i.reset(Math.floor(Math.random()*1e5)),i.setLevel(V),ze.length=0;for(const le of i.stalls)ze.push(le);const ne=ze.map(le=>le.terrace*10+Math.random());ze.sort((le,ae)=>ne[le.index]-ne[ae.index]),D=0,Fo(),l.clear(),c.reset(w.hazardPace),a.reset(),o.clear(),Rs(0,!0,8.5);const me=Number(t.store.get(je()))||0;t.hud.crosshair(!1),t.hud.say(`The river is rising. Follow a marker to a stall and save it.${me>0?` Best so far: ${me}.`:""}`,6)},update(P,G){te+=P;for(let Pe=lt.length-1;Pe>=0;Pe-=1){if(lt[Pe].at>te)continue;const Qe=lt[Pe];lt.splice(Pe,1),pt||Qe.run()}Fo(),de=Math.max(0,de-P),Te=Math.max(0,Te-P*2.5),j+=P;const ne=oa(te/w.floodSeconds);T=Math.max(0,T-P);const me=Math.min(Xg,w.drain*c.working(V))+(T>0?Fb:0);he+=P*(1-me),V=Se(he)+ue,S-=G.look.x,L=Math.max(.08,Math.min(1.2,L-G.look.y));let le=-Math.sin(S)*G.move.y+Math.cos(S)*G.move.x,ae=-Math.cos(S)*G.move.y-Math.sin(S)*G.move.x;const Ee=Math.hypot(le,ae);Ee>1&&(le/=Ee,ae/=Ee);const{stall:De,cranking:Ye,drain:Ae}=al(G,P);Ye&&(le*=.1,ae*=.1);const Ze=Be(),ot=V-(Ze+ce);let gt=Kf*(Ue==="sandbag"?Yg:1);ot>0&&ce<.05&&(gt*=1-Math.min(.55,ot*.5)),ge<ra?(Re+=P,Re>=Wb&&(Re=0,ge+=1,f.play("ready"))):Re=0;const St=Ue==="sandbag";if((G.pressed("dash")||G.pressed("jump"))&&St&&(f.play("empty"),Ht||(Ht=!0,t.hud.say("Too heavy to dash or jump with a sandbag.",2.5))),G.pressed("dash")&&!St&&ge>0&&_e<=0&&(ge-=1,_e=Vb,Ee>.2?_.set(le,0,ae).normalize():_.set(Math.sin(g),0,Math.cos(g)),de=Math.max(de,.3),f.play("dash")),G.pressed("jump")&&!St&&ce<=.001&&(ve=Xb,f.play("jump")),(ce>0||ve>0)&&(ve-=Yb*P,ce+=ve*P,ce<=0&&(ce=0,ve=0,f.play(V>Ze?"splash":"land"))),_e>0){_e-=P,p.copy(_).multiplyScalar(Gb*(ot>.3?.7:1));for(let Pe=0;Pe<2;Pe+=1)o.emit({x:u.x+(Math.random()-.5)*.5,y:Ze+ce+.3+Math.random(),z:u.z+(Math.random()-.5)*.5,vx:0,vy:.3,vz:0,life:.4,size:.22,r:1.4,g:1.1,b:.3})}else{const Pe=Math.min(1,P*(ce>0?4:12));p.x+=(le*gt-p.x)*Pe,p.z+=(ae*gt-p.z)*Pe}ot>.6&&ce<.05&&(p.z+=(ot-.6)*1.2*P);const Kt=u.x,Fe=u.z;r.move(Kt,Fe,Kt+p.x*P,Fe+p.z*P,Hb,v),u.x=v.x,u.z=v.z;const ln=Math.hypot(u.x-Kt,u.z-Fe),vt=ln/Math.max(P,1e-4);if(vt>.4&&!Ye){let Pe=Math.atan2(p.x,p.z)-g;for(;Pe>Math.PI;)Pe-=Math.PI*2;for(;Pe<-Math.PI;)Pe+=Math.PI*2;g+=Pe*Math.min(1,P*12)}else Ye&&De?g=Math.atan2(De.x-u.x,De.z-u.z):Ye&&Ae&&(g=Math.atan2(Ae.x-u.x,Ae.z-u.z));ce<=0&&(kt+=ln,kt>1.5&&(kt=0,f.play(ot>.15?"wade":"step"))),ot>.8?(Q=Math.max(0,Q-(ot-.8)*.16*P),Je||(Je=!0,t.hud.say("The water is too deep here. Get to higher ground.",4))):C&&ot<.1?Q=Math.min(1,Q+.05*P):ot<.1&&j>5&&(Q=Math.min(1,Q+.012*P));for(const Pe of i.stalls)Pe.saved||Pe.lost||V<Pe.floor+.45||(Pe.lost=!0,qe+=1,f.play("lost"),t.hud.say(`The ${Pe.name} went under.`,3.5));for(const Pe of i.lanterns)!Pe.held&&!Pe.gone&&Pe.z>26.2&&(Pe.gone=!0);cl(P,ne,Ze),jr(P,ne),l.update(P,O,V,{x:u.x,z:u.z,feet:Ze+ce,ground:Ze,vx:p.x,vz:p.z},w.damage,an),H=Math.max(H,Ve/Ai),Rs(P,!1,8.5),ul(P,Math.min(1,vt/Kf),Ye,ne,!0);const tn=t.hud,Zt=Ct(),Cs=Math.max(0,Tn-V);tn.objective(`Save ${Ai} stalls before the bridge floods: ${Ve} of ${Ai}`),tn.meter("health",C?"Strength (sheltered)":"Strength",Q),tn.meter("bridge","Bridge clear",oa(Cs/(Tn-sa))),tn.counter("dry","Still dry",String(Zt)),tn.counter("drains","Drains open",`${c.working(V)} / ${c.useful(V)}`),tn.counter("carry","Carrying",Ue==="sandbag"?"Sandbag":Ue==="lantern"?"Lantern":"Nothing"),tn.counter("dash","Dash",String(ge)),tn.counter("storm","Storm",He()),tn.counter("score","Score",String(Math.floor(k)));const Gn=[],Mi=Ue==="sandbag"?"sandbag":Ue==="lantern"?"lantern":"",et=(Pe,Qe)=>Math.hypot(Pe-u.x,Qe-u.z),Qt=i.stalls.filter(Pe=>!Pe.saved&&!Pe.lost&&Pe.atRisk&&(Mi===""||Pe.kind===Mi));if(Qt.sort((Pe,Qe)=>et(Pe.x,Pe.z)-et(Qe.x,Qe.z)),Qt.forEach((Pe,Qe)=>{const pn=Mi!==""||V>Pe.floor-.6;if(Qe>=3&&!(pn&&Qe<5))return;const bt=Pe.kind==="awning"?"rgba(255, 211, 106, 0.95)":Pe.kind==="sandbag"?"rgba(222, 196, 140, 0.95)":"rgba(255, 128, 96, 0.95)";Gn.push({x:Pe.x,y:Pe.floor+3.4,z:Pe.z,color:bt,urgent:pn,label:Pe.kind==="awning"?"Awning":Pe.kind==="sandbag"?"Sandbags":"Lanterns"})}),Ue==="none"){const Pe=i.stalls.some(bt=>bt.kind==="sandbag"&&!bt.saved&&!bt.lost&&bt.atRisk),Qe=i.depots.filter(bt=>et(bt.x,bt.z)<26).sort((bt,Oo)=>et(bt.x,bt.z)-et(Oo.x,Oo.z));Pe&&Qe.length>0&&Gn.push({x:Qe[0].x,y:Qe[0].terraceY+2.4,z:Qe[0].z,color:"rgba(120, 175, 255, 0.95)",label:"Depot"});const pn=i.lanterns.filter(bt=>!bt.gone&&!bt.held&&et(bt.x,bt.z)<16).sort((bt,Oo)=>et(bt.x,bt.z)-et(Oo.x,Oo.z));for(const bt of pn.slice(0,2))Gn.push({x:bt.x,y:bt.y+1,z:bt.z,color:"rgba(255, 170, 120, 0.9)",label:"Lantern"})}if(Ue!=="sandbag"){const Pe=c.drains.filter(Qe=>Qe.clogged&&V<Qe.floor+1.4&&et(Qe.x,Qe.z)<=30).sort((Qe,pn)=>et(Qe.x,Qe.z)-et(pn.x,pn.z));for(const Qe of Pe.slice(0,2))Gn.push({x:Qe.x,y:Math.max(Qe.floor,V)+1.4,z:Qe.z,color:"rgba(255, 140, 70, 0.95)",urgent:V>Qe.floor-.3,label:"Drain"})}const Jn=Xe==="crank"&&De&&De.crank>0?{x:De.x,y:De.floor+3,z:De.z+.5,progress:De.crank}:Xe==="drain"&&Ae&&Ae.clear>0?{x:Ae.x,y:Math.max(Ae.floor,V)+1.2,z:Ae.z,progress:Ae.clear}:null;Eb(tn.canvas,tn.layout(),{camera:n,markers:Gn,playerX:u.x,playerZ:u.z,health:Q,hurt:Te,channel:Jn,reducedMotion:t.reducedMotion,time:O}),!pt&&(Q<=0?rt("The flood took you",ot>.8?"The water was too deep and too strong, and it pulled you under.":"The storm knocked you down one time too many."):V>=Tn?rt("The bridge went under",`The river reached the bridge deck with ${Ve} of ${Ai} stalls saved.`):Ve+Zt<Ai&&rt("Too many stalls went under",`Only ${Ve+Zt} stalls could still be saved, and the market needed ${Ai}.`))},idle(P){S+=P*(Et?.08:.05),Et||(L=.3),Te=Math.max(0,Te-P*2.5),p.set(0,0,0),_e=0,Rs(P,!1,Et?9:15),Et&&(l.update(P,O,V,{x:u.x,z:u.z,feet:1e3,ground:0,vx:0,vz:0},0,Hn),c.update(P,O,V,t.reducedMotion)),ul(P,0,!1,Et?oa(te/w.floodSeconds):.25,!1),wb(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(k)),progress:H,health:Q,stats:{moveSpeed:Kf*(Ue==="sandbag"?Yg:1),carryCapacity:1,dashCharges:ge,maxDash:ra,hitDamage:w.damage,stallsSaved:Ve,stallsNeeded:Ai,waterLevel:Math.round(V*100)/100,bridgeClearance:Math.round(Math.max(0,Tn-V)*100)/100,drainsOpen:c.working(V),floodSlowdown:Math.round(Math.min(Xg,w.drain*c.working(V))*100)/100,chain:Y,shocks:U}}}};return L=.3,Rs(0,!0,15),se}const $b={title:"Monsoon",tagline:"Save the night market before the river takes the bridge.",briefing:"The monsoon has broken over the hillside night market and the river is climbing the street. As the storm strikes stall after stall, crank up awnings, stack sandbags and hang the lanterns the wind tore loose: each stall you save opens a stair up the hill. Save eight before the water reaches the bridge.",theme:{accent:"#ffb347",ink:"#f1ece2",surface:"#0b1320"},actions:{use:"Work",dash:"Dash",jump:"Jump"},options:[{id:"difficulty",label:"Rain",choices:[{id:"standard",label:"Heavy"},{id:"calm",label:"Light"},{id:"deluge",label:"Wild"}]}],setup:qb},Kb=["primary","secondary","jump","dash","use"],$g=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Kg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},cc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},Zb={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Jf=56,Qb=.16;class Jb{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Jf);this.stickVector={x:s/a*(l/Jf),y:-o/a*(l/Jf)};const c=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var u,p;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const _ of n)cc[_]&&a.add(cc[_]);for(const _ of this.tapped)cc[_]&&a.add(cc[_]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const _ of l){if(!_||!_.connected)continue;const y=w=>Math.abs(_.axes[w]??0)>Qb?_.axes[w]:0,v=y(0),d=y(1),m=y(2),x=y(3);let M=v!==0||d!==0||m!==0||x!==0;i+=v,r-=d,s+=m*2.6*e,o-=x*1.8*e;for(const[w,E]of Object.entries(Zb))(u=_.buttons[Number(w)])!=null&&u.pressed&&(a.add(E),M=!0);(p=_.buttons[9])!=null&&p.pressed&&(c=!0),M&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const jb=[],jf={items:jb},Zg=jf==null?void 0:jf.items,vm=(Array.isArray(Zg)?Zg:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),eR=new Set(vm.map(t=>t.id)),Qg=vm.some(t=>t.kind==="coin"),uc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},tR={low:1,medium:1.5,high:2},nR={low:1e6,medium:16e5,high:16e5},Xh=new Set,Ln=t=>(t&&Xh.size<4e3&&Xh.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...Xh],writable:!1,configurable:!1});function be(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function iR(t,e){var q;await Ry();let n={...uc},i={},r=0;try{const U=JSON.parse(yn.loadSaved()||"{}");if(U&&typeof U=="object"){const C=U.settings||{};n={volume:typeof C.volume=="number"?Math.min(1,Math.max(0,C.volume)):uc.volume,sensitivity:typeof C.sensitivity=="number"?Math.min(3,Math.max(.2,C.sensitivity)):uc.sensitivity,invertY:C.invertY===!0,quality:["low","medium","high"].includes(C.quality)?C.quality:uc.quality,reducedMotion:typeof C.reducedMotion=="boolean"?C.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},U.store&&typeof U.store=="object"&&(i=U.store),typeof U.best=="number"&&Number.isFinite(U.best)&&(r=Math.max(0,Math.floor(U.best)))}}catch{}const s=()=>yn.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=be("canvas",{id:"toki-view",tabindex:0}),f=be("canvas",{id:"toki-hud-canvas"}),h=be("div",{class:"toki-objective"}),u=be("div",{class:"toki-meters"}),p=be("div",{class:"toki-counters"}),_=be("div",{class:"toki-say",role:"status"}),y=be("div",{class:"toki-crosshair",hidden:!0}),v=be("div",{class:"toki-say-room"},[_]),d=be("div",{id:"toki-hud"},[h,u,p,v,y]),m=be("div",{class:"toki-safe"}),x=be("div",{class:"toki-stick",hidden:!0},[be("div",{class:"toki-knob"})]),M=be("div",{class:"toki-touch-buttons",hidden:!0}),w=be("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Xe()}),E=be("div",{id:"toki-screen",hidden:!0}),g=be("div",{id:"toki-shell"},[c,f,d,x,M,w,E,m]);g.style.setProperty("--accent",t.theme.accent),g.style.setProperty("--ink",t.theme.ink),g.style.setProperty("--surface",t.theme.surface),e.replaceChildren(g),document.title=t.title;const S=new $2({canvas:c,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=px,S.toneMapping=Fu,S.info.autoReset=!1;let L=1,A=0,F=!1;const z=()=>{const U=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),C=Math.sqrt(nR[n.quality]/U),X=Math.min(window.devicePixelRatio||1,tR[n.quality],C)*L;Math.abs(X-S.getPixelRatio())>.01&&S.setPixelRatio(X)};z();const B=new AudioContext,N=B.createGain(),K=B.createAnalyser();K.fftSize=512,N.gain.value=n.volume,N.connect(K),K.connect(B.destination);const te=new Float32Array(K.fftSize);let O=0;const k=new Map,H=new Map;let Q=0,V=null,de=!1;const Te=[],j=()=>{const U=g.getBoundingClientRect(),C=e.clientWidth||1,X=e.clientHeight||1,ie=It=>{const yi=It.getBoundingClientRect();return yi.width<1||yi.height<1?null:Object.freeze({left:Math.floor(yi.left-U.left),top:Math.floor(yi.top-U.top),right:Math.ceil(yi.right-U.left),bottom:Math.ceil(yi.bottom-U.top)})},fe=window.getComputedStyle(m),re=It=>Math.max(0,Math.round(parseFloat(It)||0)),we=Object.freeze({top:re(fe.paddingTop),right:re(fe.paddingRight),bottom:re(fe.paddingBottom),left:re(fe.paddingLeft)}),He=window.getComputedStyle(g).getPropertyValue("--toki-shape").trim(),Se=ie(h),Be=ie(u),je=ie(p),Ct=ie(v),Xt=ie(M),an=ie(w);let Hn=we.left,Gt=we.top,rt=C-we.right,ft=X-we.bottom;for(const It of[Se,an,je,Be,Ct])It&&(It.top+It.bottom<X?Gt=Math.max(Gt,It.bottom):ft=Math.min(ft,It.top));return Xt&&Xt.top<ft&&Xt.bottom>Gt&&((Xt.left-Hn)*(ft-Gt)>=(rt-Hn)*(Xt.top-Gt)?rt=Math.min(rt,Xt.left):ft=Xt.top),rt=Math.max(Hn,rt),ft=Math.max(Gt,ft),Object.freeze({width:C,height:X,shape:He==="upright"||He==="short"?He:"wide",touch:!w.hidden,inset:we,objective:Se,meters:Be,counters:je,say:Ct,actions:Xt,pause:an,free:Object.freeze({left:Hn,top:Gt,right:rt,bottom:ft})})},ce={layout(){return V??(V=j())},onLayout(U){typeof U=="function"&&Te.length<8&&Te.push(U)},objective(U){h.textContent!==U&&(V=null),h.textContent=Ln(U),h.hidden=!U},meter(U,C,X){let ie=k.get(U);if(X===null){ie==null||ie.row.remove(),k.delete(U),V=null;return}if(!ie){V=null;const fe=be("div",{class:"toki-meter-fill"}),re=be("div",{class:"toki-meter"},[be("span",{text:Ln(C)}),be("div",{class:"toki-meter-track"},[fe])]);u.append(re),ie={row:re,fill:fe},k.set(U,ie)}ie.fill.style.width=`${Math.round(Math.min(1,Math.max(0,X))*100)}%`},counter(U,C,X){let ie=H.get(U);if(X===null){ie==null||ie.row.remove(),H.delete(U),V=null;return}if(!ie){V=null;const fe=be("strong"),re=be("div",{class:"toki-counter"},[be("span",{text:Ln(C)}),fe]);p.append(re),ie={row:re,value:fe},H.set(U,ie)}ie.value.textContent!==X&&((ie.value.textContent||"").length!==X.length&&(V=null),ie.value.textContent=Ln(X))},say(U,C=4){_.textContent=Ln(U),_.hidden=!U,V=null,window.clearTimeout(Q),U&&(Q=window.setTimeout(()=>{_.hidden=!0,V=null},C*1e3))},crosshair(U){y.hidden=!U},canvas:f},ve=()=>{var U;ce.objective("");for(const C of[...k.keys()])ce.meter(C,"",null);for(const C of[...H.keys()])ce.counter(C,"",null);ce.say(""),ce.crosshair(!1),(U=f.getContext("2d"))==null||U.clearRect(0,0,f.width,f.height)};let ge=a?"preview":"title",_e=!1,Re={title:"",reason:"",results:[],newBest:!1};const Ue=(U,C)=>typeof U=="string"||typeof U=="number"?String(U).replace(/\s+/g," ").trim().slice(0,C):"",Ie={renderer:S,audio:{ctx:B,out:N},hud:ce,owns:U=>eR.has(U)&&yn.owns(U),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(U,C){const X=document.createElement("canvas");return X.width=Math.max(1,Math.min(4096,Math.floor(U))),X.height=Math.max(1,Math.min(4096,Math.floor(C))),X},end(U){if(ge!=="playing")return;ge="ended",_e=!!(U!=null&&U.won),qe.releaseAll(),_t();const C=Math.max(0,Math.floor($e.snapshot().score||0)),X=(Array.isArray(U==null?void 0:U.results)?U.results:[]).slice(0,6).map(fe=>({label:Ue(fe==null?void 0:fe.label,24),value:Ue(fe==null?void 0:fe.value,24)})).filter(fe=>fe.label&&fe.value),ie=C>r;ie&&(r=C,s()),Re={title:Ue(U==null?void 0:U.title,40),reason:Ue(U==null?void 0:U.reason,160),results:X,newBest:ie},yn.gameOver(C,_e),he("ended")},store:{get:U=>i[U],set(U,C){U.length>32||Object.keys(i).length>=16&&!(U in i)||(i[U]=typeof C=="string"?C.slice(0,120):C,s())}}};if(a){const U=(o.get("preview")||"").split(",").filter(Boolean);yn.setOwnedForPreview(U),d.hidden=!0;const C=new im;C.background=new Ge(1645345),C.add(new Xx(14673663,2105898,1.1));const X=new zh(16777215,2.4);X.position.set(3,5,4),X.castShadow=!0,C.add(X);const ie=new zh(10467327,1.2);ie.position.set(-4,2,-3),C.add(ie);const fe=new Ne(new am(1.6,48),new ct({color:2369070,roughness:.9}));fe.rotation.x=-Math.PI/2,fe.receiveShadow=!0,C.add(fe);const re=t.preview?t.preview(Ie,U):new dn,we=new Zr().setFromObject(re),He=we.getSize(new $),Se=we.getCenter(new $),Be=1.5/Math.max(He.x,He.y,He.z,.001),je=new dn;re.position.sub(Se),je.add(re),je.scale.setScalar(Be),je.position.y=He.y*Be/2+.02,C.add(je);const Ct=new ni(38,1,.1,50);Ct.position.set(2.1,1.5,2.6),Ct.lookAt(0,.7,0);const Xt=()=>{const Gt=e.clientWidth||1,rt=e.clientHeight||1;S.setSize(Gt,rt,!1),Ct.aspect=Gt/rt,Ct.updateProjectionMatrix()};new ResizeObserver(Xt).observe(e),Xt();let an=0;const Hn=Gt=>{l||(je.rotation.y=Gt*6e-4),S.info.reset(),S.render(C,Ct),an+=1,yn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:an,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,audioPeak:0,camera:[Ct.position.x,Ct.position.y,Ct.position.z],yaw:0,pitch:0,device:"keyboard"}),an===3&&yn.ready(),window.requestAnimationFrame(Hn)};window.requestAnimationFrame(Hn);return}const Ve=Kb.filter(U=>typeof t.actions[U]=="string"),qe=new Jb({surface:c,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{ge==="playing"?Xe():ge==="paused"&&Je==="pause"&&Bt()},onTouch:()=>{mt=!0,Me()},onStick:U=>{x.hidden=!U,U&&(x.style.left=`${U.x}px`,x.style.top=`${U.y}px`,x.firstElementChild.style.transform=`translate(${U.dx}px, ${U.dy}px)`)}});for(const U of Ve){const C=be("button",{type:"button",class:`toki-touch toki-touch-${U}`,text:Ln(t.actions[U])}),X=ie=>fe=>{fe.preventDefault(),qe.setTouchAction(U,ie)};C.addEventListener("pointerdown",X(!0));for(const ie of["pointerup","pointercancel","pointerleave"])C.addEventListener(ie,X(!1));M.append(C)}let We=!1;const st=()=>{var U;if(qe.device==="keyboard")try{const C=c.requestPointerLock();(U=C==null?void 0:C.catch)==null||U.call(C,()=>{})}catch{}},_t=()=>{document.pointerLockElement&&document.exitPointerLock(),We=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?We=!0:We&&ge==="playing"&&(We=!1,Xe())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ge==="playing"&&Xe()}),c.addEventListener("pointerdown",U=>{window.focus(),ge==="playing"&&U.pointerType==="mouse"&&st()});const $e=t.setup(Ie),it={};for(const U of t.options||[])it[U.id]=((q=U.choices[0])==null?void 0:q.id)??"";let kt=0,pt=0;const Et=()=>{ve(),qe.releaseAll(),$e.start({...it}),kt=0,pt=0,O=0,ge="playing",he(null),B.resume(),yn.gameplayStart(),st(),F=!1,A=0},Xe=()=>{ge==="playing"&&(ge="paused",qe.releaseAll(),_t(),B.suspend(),he("pause"))},Bt=()=>{ge==="paused"&&(ge="playing",he(null),B.resume(),st())},Z=()=>{ve(),ge="title",B.resume(),he("title")};yn.onPause(()=>Xe()),yn.onContinue(()=>{ge!=="ended"||_e||!Qg||!$e.resume||(qe.releaseAll(),$e.resume(),ge="playing",he(null),B.resume())}),window.addEventListener("keydown",U=>{U.code!=="Enter"||U.repeat||Je!=="title"&&Je!=="ended"&&Je!=="pause"||(U.preventDefault(),Je==="pause"?Bt():Et())});const Ht=U=>{var C;U&&(window.parent===window||(C=navigator.userActivation)!=null&&C.hasBeenActive)&&U.focus({preventScroll:!0})};let Je=null,mt=!1;function Me(){const U=mt&&Je===null;M.hidden===U&&(V=null,de=!0),M.hidden=!U,w.hidden=!U}let lt="title";const Ce=(U,C,X,ie=!1)=>be("button",{id:U,type:"button",class:ie?"toki-button toki-primary":"toki-button",text:C,onclick:X}),ze=(U,C,X,ie)=>be("div",{class:"toki-field"},[be("span",{class:"toki-label",text:U}),be("div",{class:"toki-segmented",role:"group","aria-label":U},C.map(fe=>be("button",{type:"button",class:"toki-segment","aria-pressed":String(X()===fe.id),text:fe.label,onclick:()=>{ie(fe.id),he(Je)}})))]),D=(U,C,X,ie,fe,re)=>{const we=be("input",{type:"range",min:C,max:X,step:ie,value:fe,"aria-label":U,oninput:()=>{re(Number(we.value)),s()}});return be("label",{class:"toki-field"},[be("span",{class:"toki-label",text:U}),we])},T=(U,C,X)=>{const ie=be("input",{type:"checkbox","aria-label":U,oninput:()=>{X(ie.checked),s()}});return ie.checked=C,be("label",{class:"toki-field toki-toggle"},[be("span",{class:"toki-label",text:U}),ie])},ee=()=>vm.length>0&&yn.hasStore()?Ce("toki-store","Store",()=>yn.openStore()):null;function he(U){if(Je=U,Me(),E.hidden=U===null,E.dataset.screen=U??"",d.hidden=ge!=="playing"&&ge!=="paused",V=null,U===null){E.replaceChildren(),Ht(c);return}let C;if(U==="title")C=be("div",{class:"toki-panel toki-title"},[be("h1",{text:Ln(t.title)}),be("p",{class:"toki-tagline",text:Ln(t.tagline)}),be("p",{class:"toki-briefing",text:Ln(t.briefing)}),...(t.options||[]).map(X=>ze(Ln(X.label),X.choices.map(ie=>({id:ie.id,label:Ln(ie.label)})),()=>it[X.id],ie=>{it[X.id]=ie})),be("div",{class:"toki-row"},[Ce("toki-play","Play",Et,!0),ee(),Ce("toki-settings","Settings",()=>{lt="title",he("settings")}),Ce("toki-controls","Controls",()=>{lt="title",he("controls")})])]);else if(U==="pause")C=be("div",{class:"toki-panel"},[be("h2",{text:"Paused"}),be("div",{class:"toki-column"},[Ce("toki-resume","Resume",Bt,!0),ee(),Ce("toki-settings","Settings",()=>{lt="pause",he("settings")}),Ce("toki-controls","Controls",()=>{lt="pause",he("controls")}),Ce("toki-restart","Restart",Et),Ce("toki-title","Quit to title",Z)])]);else if(U==="ended"){const X=Math.max(0,Math.floor($e.snapshot().score||0)),ie=fe=>fe.toLocaleString("en-US");C=be("div",{class:`toki-panel toki-ended ${_e?"toki-won":"toki-lost"}`},[be("p",{class:"toki-tagline",text:_e?"Run complete":"Run over"}),be("h2",{text:Ln(Re.title)||(_e?"You made it":"Not this time")}),Re.reason?be("p",{class:"toki-briefing",text:Ln(Re.reason)}):null,be("div",{class:"toki-scoreline"},[be("div",{class:"toki-score"},[be("span",{class:"toki-label",text:"Score"}),be("strong",{text:ie(X)})]),be("div",{class:"toki-score toki-best"},[be("span",{class:"toki-label",text:Re.newBest?"New best":"Best"}),be("strong",{text:ie(Math.max(r,X))})])]),Re.results.length?be("dl",{class:"toki-results"},Re.results.flatMap(fe=>[be("dt",{text:Ln(fe.label)}),be("dd",{text:Ln(fe.value)})])):null,be("div",{class:"toki-row"},[Ce("toki-again","Play again",Et,!0),!_e&&Qg&&$e.resume&&yn.hasContinue()?Ce("toki-continue","Continue",()=>yn.offerContinue()):null,ee(),Ce("toki-title","Title",Z)])])}else if(U==="settings")C=be("div",{class:"toki-panel"},[be("h2",{text:"Settings"}),D("Volume",0,1,.05,n.volume,X=>{n.volume=X,N.gain.value=X}),D("Look sensitivity",.2,3,.1,n.sensitivity,X=>{n.sensitivity=X}),T("Invert look up and down",n.invertY,X=>{n.invertY=X}),ze("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,X=>{n.quality=X,S.shadowMap.enabled=X!=="low",L=1,F=!1,A=0,z(),s()}),T("Reduce motion",n.reducedMotion,X=>{n.reducedMotion=X}),be("div",{class:"toki-row"},[Ce("toki-back","Back",()=>he(lt),!0)])]);else{const X=[["Move",$g[0][1],"Left stick"],["Look",$g[1][1],"Right stick"],...Ve.map(ie=>[t.actions[ie],Kg[ie].keyboard,Kg[ie].controller]),["Pause","Esc or P","Start"]];C=be("div",{class:"toki-panel"},[be("h2",{text:"Controls"}),be("table",{class:"toki-table"},[be("thead",{},[be("tr",{},[be("th",{text:""}),be("th",{text:"Keyboard and mouse"}),be("th",{text:"Controller"})])]),be("tbody",{},X.map(([ie,fe,re])=>be("tr",{},[be("th",{text:ie}),be("td",{text:fe}),be("td",{text:re})])))]),be("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),be("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),be("div",{class:"toki-row"},[Ce("toki-back","Back",()=>he(lt),!0)])])}E.replaceChildren(C),E.scrollTop=0,Ht(C.querySelector(".toki-primary"))}const ue=()=>{var X;const U=e.clientWidth||1,C=e.clientHeight||1;z(),S.setSize(U,C,!1),$e.camera.aspect=U/C,$e.camera.updateProjectionMatrix(),f.width=U,f.height=C,V=null,de=!0,(X=$e.resize)==null||X.call($e,U,C)};new ResizeObserver(ue).observe(e),ue();const pe=new $,xe=new $,oe=[];let I=performance.now(),Y=0,R=0;const J=U=>{var Se;const C=(U-I)/1e3;I=U;const X=Math.min(Math.max(C,0),1/20);if(R+=1,de){de=!1;const Be=ce.layout();for(const je of Te)je(Be)}ge==="playing"?(qe.beginFrame(X),$e.update(X,qe),kt+=1,pt+=X):(ge==="title"||ge==="ended")&&((Se=$e.idle)==null||Se.call($e,X)),S.info.reset(),$e.render?$e.render(S):S.render($e.scene,$e.camera);const ie=C>.25;ge!=="paused"&&!ie&&(oe.push(C),oe.length>90&&oe.shift());const fe=oe.reduce((Be,je)=>Be+je,0)/Math.max(1,oe.length),re=fe>0?1/fe:0;if(R%6===0&&B.state==="running"){K.getFloatTimeDomainData(te);let Be=0;for(let je=0;je<te.length;je+=1)Be+=te[je]*te[je];O=Math.max(O,Math.sqrt(Be/te.length))}if(ie)Y=0;else if(ge!=="paused"&&oe.length>=45&&!F){if(A>0)re<A*1.1&&(F=!0,L=1,z(),oe.length=0),A=0,Y=0;else if(Y=re<50?Y+C:0,Y>1.5&&L>.5){const Be=L===1;Be&&(A=re),L=Math.max(.5,L*(Be?.7:.85)),z(),Y=0,oe.length=0}}const we=$e.snapshot();$e.camera.getWorldPosition(xe),$e.camera.getWorldDirection(pe);const He={phase:ge,score:Math.max(0,Math.floor(we.score||0)),progress:Math.min(1,Math.max(0,we.progress||0)),health:Math.min(1,Math.max(0,we.health??1)),stats:we.stats||{},tick:kt,runSeconds:pt,fps:re,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,audioPeak:O,camera:[xe.x,xe.y,xe.z],yaw:Math.atan2(pe.x,pe.z),pitch:Math.asin(Math.max(-1,Math.min(1,pe.y))),device:qe.device};yn.report(He),R===2&&yn.ready(),window.requestAnimationFrame(J)};he("title"),window.requestAnimationFrame(J)}function rR(){const t=ga.useRef(null),e=ga.useRef(!1);return ga.useEffect(()=>{e.current||!t.current||(e.current=!0,iR($b,t.current))},[]),cv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}hx(document.getElementById("root")).render(cv.jsx(rR,{}));
