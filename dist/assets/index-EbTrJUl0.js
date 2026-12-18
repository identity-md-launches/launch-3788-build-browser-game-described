(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Qg={exports:{}},_u={},Jg={exports:{}},dt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tl=Symbol.for("react.element"),ry=Symbol.for("react.portal"),sy=Symbol.for("react.fragment"),oy=Symbol.for("react.strict_mode"),ay=Symbol.for("react.profiler"),ly=Symbol.for("react.provider"),cy=Symbol.for("react.context"),uy=Symbol.for("react.forward_ref"),fy=Symbol.for("react.suspense"),dy=Symbol.for("react.memo"),hy=Symbol.for("react.lazy"),Mm=Symbol.iterator;function py(t){return t===null||typeof t!="object"?null:(t=Mm&&t[Mm]||t["@@iterator"],typeof t=="function"?t:null)}var jg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ev=Object.assign,tv={};function Do(t,e,n){this.props=t,this.context=e,this.refs=tv,this.updater=n||jg}Do.prototype.isReactComponent={};Do.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Do.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function nv(){}nv.prototype=Do.prototype;function Wh(t,e,n){this.props=t,this.context=e,this.refs=tv,this.updater=n||jg}var Xh=Wh.prototype=new nv;Xh.constructor=Wh;ev(Xh,Do.prototype);Xh.isPureReactComponent=!0;var Sm=Array.isArray,iv=Object.prototype.hasOwnProperty,Yh={current:null},rv={key:!0,ref:!0,__self:!0,__source:!0};function sv(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)iv.call(e,i)&&!rv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:tl,type:t,key:s,ref:o,props:r,_owner:Yh.current}}function my(t,e){return{$$typeof:tl,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function qh(t){return typeof t=="object"&&t!==null&&t.$$typeof===tl}function gy(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var wm=/\/+/g;function Bu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?gy(""+t.key):e.toString(36)}function cc(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case tl:case ry:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Bu(o,0):i,Sm(r)?(n="",t!=null&&(n=t.replace(wm,"$&/")+"/"),cc(r,e,n,"",function(c){return c})):r!=null&&(qh(r)&&(r=my(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(wm,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Sm(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+Bu(s,a);o+=cc(s,e,n,l,r)}else if(l=py(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+Bu(s,a++),o+=cc(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function cl(t,e,n){if(t==null)return t;var i=[],r=0;return cc(t,i,"","",function(s){return e.call(n,s,r++)}),i}function vy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Yn={current:null},uc={transition:null},_y={ReactCurrentDispatcher:Yn,ReactCurrentBatchConfig:uc,ReactCurrentOwner:Yh};function ov(){throw Error("act(...) is not supported in production builds of React.")}dt.Children={map:cl,forEach:function(t,e,n){cl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return cl(t,function(){e++}),e},toArray:function(t){return cl(t,function(e){return e})||[]},only:function(t){if(!qh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};dt.Component=Do;dt.Fragment=sy;dt.Profiler=ay;dt.PureComponent=Wh;dt.StrictMode=oy;dt.Suspense=fy;dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_y;dt.act=ov;dt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=ev({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Yh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)iv.call(e,l)&&!rv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:tl,type:t.type,key:r,ref:s,props:i,_owner:o}};dt.createContext=function(t){return t={$$typeof:cy,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:ly,_context:t},t.Consumer=t};dt.createElement=sv;dt.createFactory=function(t){var e=sv.bind(null,t);return e.type=t,e};dt.createRef=function(){return{current:null}};dt.forwardRef=function(t){return{$$typeof:uy,render:t}};dt.isValidElement=qh;dt.lazy=function(t){return{$$typeof:hy,_payload:{_status:-1,_result:t},_init:vy}};dt.memo=function(t,e){return{$$typeof:dy,type:t,compare:e===void 0?null:e}};dt.startTransition=function(t){var e=uc.transition;uc.transition={};try{t()}finally{uc.transition=e}};dt.unstable_act=ov;dt.useCallback=function(t,e){return Yn.current.useCallback(t,e)};dt.useContext=function(t){return Yn.current.useContext(t)};dt.useDebugValue=function(){};dt.useDeferredValue=function(t){return Yn.current.useDeferredValue(t)};dt.useEffect=function(t,e){return Yn.current.useEffect(t,e)};dt.useId=function(){return Yn.current.useId()};dt.useImperativeHandle=function(t,e,n){return Yn.current.useImperativeHandle(t,e,n)};dt.useInsertionEffect=function(t,e){return Yn.current.useInsertionEffect(t,e)};dt.useLayoutEffect=function(t,e){return Yn.current.useLayoutEffect(t,e)};dt.useMemo=function(t,e){return Yn.current.useMemo(t,e)};dt.useReducer=function(t,e,n){return Yn.current.useReducer(t,e,n)};dt.useRef=function(t){return Yn.current.useRef(t)};dt.useState=function(t){return Yn.current.useState(t)};dt.useSyncExternalStore=function(t,e,n){return Yn.current.useSyncExternalStore(t,e,n)};dt.useTransition=function(){return Yn.current.useTransition()};dt.version="18.3.1";Jg.exports=dt;var va=Jg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xy=va,yy=Symbol.for("react.element"),My=Symbol.for("react.fragment"),Sy=Object.prototype.hasOwnProperty,wy=xy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ey={key:!0,ref:!0,__self:!0,__source:!0};function av(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Sy.call(e,i)&&!Ey.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:yy,type:t,key:s,ref:o,props:r,_owner:wy.current}}_u.Fragment=My;_u.jsx=av;_u.jsxs=av;Qg.exports=_u;var lv=Qg.exports;const Ty="arcade-sdk",Ay="arcade-host",cv=2,Jf=/^[a-z][a-z0-9-]{1,23}$/,uv=4096;let fc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Em=!1,jf=new Set,ed="",td=null,_a=!1,nd=null,la=!1,dc="",ca=null;function as(t){window.parent!==window&&window.parent.postMessage({ns:Ty,v:cv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==Ay||e.v!==cv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(jf=new Set(e.owned.filter(n=>typeof n=="string"&&Jf.test(n))),typeof e.saved=="string"&&e.saved.length<=uv&&(ed=e.saved),la=e.store===!0,dc=typeof e.coin=="string"&&Jf.test(e.coin)?e.coin:"",ca==null||ca(),ca=null):e.type==="continue"&&_a&&td?(_a=!1,td()):e.type==="pause"&&nd&&nd())});function by(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);ca=()=>{window.clearTimeout(n),e()},as({type:"hello"})})}const bn={ready(){Em||(Em=!0,as({type:"ready"}))},gameplayStart(){_a=!1,as({type:"gameplayStart"})},gameOver(t,e){_a=!e,as({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){fc=t},owns(t){return jf.has(t)},setOwnedForPreview(t){jf=new Set(t.filter(e=>Jf.test(e)))},onContinue(t){td=t},onPause(t){nd=t},hasStore(){return la},hasContinue(){return la&&dc!==""},openStore(){la&&as({type:"store"})},offerContinue(){la&&dc&&_a&&as({type:"store",item:dc})},loadSaved(){return ed},save(t){t.length>uv||(ed=t,as({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...fc,stats:{...fc.stats},camera:[...fc.camera]}),writable:!1,configurable:!1});var fv={exports:{}},di={},dv={exports:{}},hv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(G,D){var K=G.length;G.push(D);e:for(;0<K;){var te=K-1>>>1,he=G[te];if(0<r(he,D))G[te]=D,G[K]=he,K=te;else break e}}function n(G){return G.length===0?null:G[0]}function i(G){if(G.length===0)return null;var D=G[0],K=G.pop();if(K!==D){G[0]=K;e:for(var te=0,he=G.length,pe=he>>>1;te<pe;){var J=2*(te+1)-1,fe=G[J],me=J+1,ve=G[me];if(0>r(fe,K))me<he&&0>r(ve,fe)?(G[te]=ve,G[me]=K,te=me):(G[te]=fe,G[J]=K,te=J);else if(me<he&&0>r(ve,K))G[te]=ve,G[me]=K,te=me;else break e}}return D}function r(G,D){var K=G.sortIndex-D.sortIndex;return K!==0?K:G.id-D.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],f=1,h=null,u=3,p=!1,_=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(G){for(var D=n(c);D!==null;){if(D.callback===null)i(c);else if(D.startTime<=G)i(c),D.sortIndex=D.expirationTime,e(l,D);else break;D=n(c)}}function M(G){if(y=!1,x(G),!_)if(n(l)!==null)_=!0,V(w);else{var D=n(c);D!==null&&k(M,D.startTime-G)}}function w(G,D){_=!1,y&&(y=!1,d(S),S=-1),p=!0;var K=u;try{for(x(D),h=n(l);h!==null&&(!(h.expirationTime>D)||G&&!N());){var te=h.callback;if(typeof te=="function"){h.callback=null,u=h.priorityLevel;var he=te(h.expirationTime<=D);D=t.unstable_now(),typeof he=="function"?h.callback=he:h===n(l)&&i(l),x(D)}else i(l);h=n(l)}if(h!==null)var pe=!0;else{var J=n(c);J!==null&&k(M,J.startTime-D),pe=!1}return pe}finally{h=null,u=K,p=!1}}var E=!1,g=null,S=-1,R=5,b=-1;function N(){return!(t.unstable_now()-b<R)}function z(){if(g!==null){var G=t.unstable_now();b=G;var D=!0;try{D=g(!0,G)}finally{D?O():(E=!1,g=null)}}else E=!1}var O;if(typeof m=="function")O=function(){m(z)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,Y=L.port2;L.port1.onmessage=z,O=function(){Y.postMessage(null)}}else O=function(){v(z,0)};function V(G){g=G,E||(E=!0,O())}function k(G,D){S=v(function(){G(t.unstable_now())},D)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(G){G.callback=null},t.unstable_continueExecution=function(){_||p||(_=!0,V(w))},t.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<G?Math.floor(1e3/G):5},t.unstable_getCurrentPriorityLevel=function(){return u},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(G){switch(u){case 1:case 2:case 3:var D=3;break;default:D=u}var K=u;u=D;try{return G()}finally{u=K}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(G,D){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var K=u;u=G;try{return D()}finally{u=K}},t.unstable_scheduleCallback=function(G,D,K){var te=t.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?te+K:te):K=te,G){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=K+he,G={id:f++,callback:D,priorityLevel:G,startTime:K,expirationTime:he,sortIndex:-1},K>te?(G.sortIndex=K,e(c,G),n(l)===null&&G===n(c)&&(y?(d(S),S=-1):y=!0,k(M,K-te))):(G.sortIndex=he,e(l,G),_||p||(_=!0,V(w))),G},t.unstable_shouldYield=N,t.unstable_wrapCallback=function(G){var D=u;return function(){var K=u;u=D;try{return G.apply(this,arguments)}finally{u=K}}}})(hv);dv.exports=hv;var Ry=dv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cy=va,fi=Ry;function ge(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var pv=new Set,Pa={};function As(t,e){yo(t,e),yo(t+"Capture",e)}function yo(t,e){for(Pa[t]=e,t=0;t<e.length;t++)pv.add(e[t])}var ur=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),id=Object.prototype.hasOwnProperty,Py=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Tm={},Am={};function Ly(t){return id.call(Am,t)?!0:id.call(Tm,t)?!1:Py.test(t)?Am[t]=!0:(Tm[t]=!0,!1)}function Dy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Iy(t,e,n,i){if(e===null||typeof e>"u"||Dy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function qn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Tn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Tn[t]=new qn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Tn[e]=new qn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Tn[t]=new qn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Tn[t]=new qn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Tn[t]=new qn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Tn[t]=new qn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Tn[t]=new qn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Tn[t]=new qn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Tn[t]=new qn(t,5,!1,t.toLowerCase(),null,!1,!1)});var $h=/[\-:]([a-z])/g;function Kh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace($h,Kh);Tn[e]=new qn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace($h,Kh);Tn[e]=new qn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace($h,Kh);Tn[e]=new qn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Tn[t]=new qn(t,1,!1,t.toLowerCase(),null,!1,!1)});Tn.xlinkHref=new qn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Tn[t]=new qn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Zh(t,e,n,i){var r=Tn.hasOwnProperty(e)?Tn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Iy(e,n,r,i)&&(n=null),i||r===null?Ly(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var pr=Cy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ul=Symbol.for("react.element"),js=Symbol.for("react.portal"),eo=Symbol.for("react.fragment"),Qh=Symbol.for("react.strict_mode"),rd=Symbol.for("react.profiler"),mv=Symbol.for("react.provider"),gv=Symbol.for("react.context"),Jh=Symbol.for("react.forward_ref"),sd=Symbol.for("react.suspense"),od=Symbol.for("react.suspense_list"),jh=Symbol.for("react.memo"),Er=Symbol.for("react.lazy"),vv=Symbol.for("react.offscreen"),bm=Symbol.iterator;function ko(t){return t===null||typeof t!="object"?null:(t=bm&&t[bm]||t["@@iterator"],typeof t=="function"?t:null)}var Yt=Object.assign,Hu;function ua(t){if(Hu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Hu=e&&e[1]||""}return`
`+Hu+t}var Gu=!1;function Vu(t,e){if(!t||Gu)return"";Gu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Gu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?ua(t):""}function Ny(t){switch(t.tag){case 5:return ua(t.type);case 16:return ua("Lazy");case 13:return ua("Suspense");case 19:return ua("SuspenseList");case 0:case 2:case 15:return t=Vu(t.type,!1),t;case 11:return t=Vu(t.type.render,!1),t;case 1:return t=Vu(t.type,!0),t;default:return""}}function ad(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case eo:return"Fragment";case js:return"Portal";case rd:return"Profiler";case Qh:return"StrictMode";case sd:return"Suspense";case od:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case gv:return(t.displayName||"Context")+".Consumer";case mv:return(t._context.displayName||"Context")+".Provider";case Jh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case jh:return e=t.displayName||null,e!==null?e:ad(t.type)||"Memo";case Er:e=t._payload,t=t._init;try{return ad(t(e))}catch{}}return null}function Uy(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ad(e);case 8:return e===Qh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Wr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function _v(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Fy(t){var e=_v(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function fl(t){t._valueTracker||(t._valueTracker=Fy(t))}function xv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=_v(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Ic(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function ld(t,e){var n=e.checked;return Yt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Rm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Wr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function yv(t,e){e=e.checked,e!=null&&Zh(t,"checked",e,!1)}function cd(t,e){yv(t,e);var n=Wr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?ud(t,e.type,n):e.hasOwnProperty("defaultValue")&&ud(t,e.type,Wr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Cm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function ud(t,e,n){(e!=="number"||Ic(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var fa=Array.isArray;function ho(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Wr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function fd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ge(91));return Yt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Pm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ge(92));if(fa(n)){if(1<n.length)throw Error(ge(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Wr(n)}}function Mv(t,e){var n=Wr(e.value),i=Wr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Lm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Sv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function dd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Sv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var dl,wv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(dl=dl||document.createElement("div"),dl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=dl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function La(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var xa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Oy=["Webkit","ms","Moz","O"];Object.keys(xa).forEach(function(t){Oy.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),xa[e]=xa[t]})});function Ev(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||xa.hasOwnProperty(t)&&xa[t]?(""+e).trim():e+"px"}function Tv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Ev(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var zy=Yt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function hd(t,e){if(e){if(zy[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ge(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ge(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ge(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ge(62))}}function pd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var md=null;function ep(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var gd=null,po=null,mo=null;function Dm(t){if(t=rl(t)){if(typeof gd!="function")throw Error(ge(280));var e=t.stateNode;e&&(e=wu(e),gd(t.stateNode,t.type,e))}}function Av(t){po?mo?mo.push(t):mo=[t]:po=t}function bv(){if(po){var t=po,e=mo;if(mo=po=null,Dm(t),e)for(t=0;t<e.length;t++)Dm(e[t])}}function Rv(t,e){return t(e)}function Cv(){}var Wu=!1;function Pv(t,e,n){if(Wu)return t(e,n);Wu=!0;try{return Rv(t,e,n)}finally{Wu=!1,(po!==null||mo!==null)&&(Cv(),bv())}}function Da(t,e){var n=t.stateNode;if(n===null)return null;var i=wu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ge(231,e,typeof n));return n}var vd=!1;if(ur)try{var Bo={};Object.defineProperty(Bo,"passive",{get:function(){vd=!0}}),window.addEventListener("test",Bo,Bo),window.removeEventListener("test",Bo,Bo)}catch{vd=!1}function ky(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(f){this.onError(f)}}var ya=!1,Nc=null,Uc=!1,_d=null,By={onError:function(t){ya=!0,Nc=t}};function Hy(t,e,n,i,r,s,o,a,l){ya=!1,Nc=null,ky.apply(By,arguments)}function Gy(t,e,n,i,r,s,o,a,l){if(Hy.apply(this,arguments),ya){if(ya){var c=Nc;ya=!1,Nc=null}else throw Error(ge(198));Uc||(Uc=!0,_d=c)}}function bs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Lv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Im(t){if(bs(t)!==t)throw Error(ge(188))}function Vy(t){var e=t.alternate;if(!e){if(e=bs(t),e===null)throw Error(ge(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Im(r),t;if(s===i)return Im(r),e;s=s.sibling}throw Error(ge(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(ge(189))}}if(n.alternate!==i)throw Error(ge(190))}if(n.tag!==3)throw Error(ge(188));return n.stateNode.current===n?t:e}function Dv(t){return t=Vy(t),t!==null?Iv(t):null}function Iv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Iv(t);if(e!==null)return e;t=t.sibling}return null}var Nv=fi.unstable_scheduleCallback,Nm=fi.unstable_cancelCallback,Wy=fi.unstable_shouldYield,Xy=fi.unstable_requestPaint,Jt=fi.unstable_now,Yy=fi.unstable_getCurrentPriorityLevel,tp=fi.unstable_ImmediatePriority,Uv=fi.unstable_UserBlockingPriority,Fc=fi.unstable_NormalPriority,qy=fi.unstable_LowPriority,Fv=fi.unstable_IdlePriority,xu=null,qi=null;function $y(t){if(qi&&typeof qi.onCommitFiberRoot=="function")try{qi.onCommitFiberRoot(xu,t,void 0,(t.current.flags&128)===128)}catch{}}var zi=Math.clz32?Math.clz32:Qy,Ky=Math.log,Zy=Math.LN2;function Qy(t){return t>>>=0,t===0?32:31-(Ky(t)/Zy|0)|0}var hl=64,pl=4194304;function da(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Oc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=da(a):(s&=o,s!==0&&(i=da(s)))}else o=n&~r,o!==0?i=da(o):s!==0&&(i=da(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-zi(e),r=1<<n,i|=t[n],e&=~r;return i}function Jy(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function jy(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-zi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=Jy(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function xd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Ov(){var t=hl;return hl<<=1,!(hl&4194240)&&(hl=64),t}function Xu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function nl(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-zi(e),t[e]=n}function eM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-zi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function np(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-zi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var Pt=0;function zv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var kv,ip,Bv,Hv,Gv,yd=!1,ml=[],Fr=null,Or=null,zr=null,Ia=new Map,Na=new Map,Rr=[],tM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Um(t,e){switch(t){case"focusin":case"focusout":Fr=null;break;case"dragenter":case"dragleave":Or=null;break;case"mouseover":case"mouseout":zr=null;break;case"pointerover":case"pointerout":Ia.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Na.delete(e.pointerId)}}function Ho(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=rl(e),e!==null&&ip(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function nM(t,e,n,i,r){switch(e){case"focusin":return Fr=Ho(Fr,t,e,n,i,r),!0;case"dragenter":return Or=Ho(Or,t,e,n,i,r),!0;case"mouseover":return zr=Ho(zr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Ia.set(s,Ho(Ia.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Na.set(s,Ho(Na.get(s)||null,t,e,n,i,r)),!0}return!1}function Vv(t){var e=us(t.target);if(e!==null){var n=bs(e);if(n!==null){if(e=n.tag,e===13){if(e=Lv(n),e!==null){t.blockedOn=e,Gv(t.priority,function(){Bv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function hc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Md(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);md=i,n.target.dispatchEvent(i),md=null}else return e=rl(n),e!==null&&ip(e),t.blockedOn=n,!1;e.shift()}return!0}function Fm(t,e,n){hc(t)&&n.delete(e)}function iM(){yd=!1,Fr!==null&&hc(Fr)&&(Fr=null),Or!==null&&hc(Or)&&(Or=null),zr!==null&&hc(zr)&&(zr=null),Ia.forEach(Fm),Na.forEach(Fm)}function Go(t,e){t.blockedOn===e&&(t.blockedOn=null,yd||(yd=!0,fi.unstable_scheduleCallback(fi.unstable_NormalPriority,iM)))}function Ua(t){function e(r){return Go(r,t)}if(0<ml.length){Go(ml[0],t);for(var n=1;n<ml.length;n++){var i=ml[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Fr!==null&&Go(Fr,t),Or!==null&&Go(Or,t),zr!==null&&Go(zr,t),Ia.forEach(e),Na.forEach(e),n=0;n<Rr.length;n++)i=Rr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Rr.length&&(n=Rr[0],n.blockedOn===null);)Vv(n),n.blockedOn===null&&Rr.shift()}var go=pr.ReactCurrentBatchConfig,zc=!0;function rM(t,e,n,i){var r=Pt,s=go.transition;go.transition=null;try{Pt=1,rp(t,e,n,i)}finally{Pt=r,go.transition=s}}function sM(t,e,n,i){var r=Pt,s=go.transition;go.transition=null;try{Pt=4,rp(t,e,n,i)}finally{Pt=r,go.transition=s}}function rp(t,e,n,i){if(zc){var r=Md(t,e,n,i);if(r===null)tf(t,e,i,kc,n),Um(t,i);else if(nM(r,t,e,n,i))i.stopPropagation();else if(Um(t,i),e&4&&-1<tM.indexOf(t)){for(;r!==null;){var s=rl(r);if(s!==null&&kv(s),s=Md(t,e,n,i),s===null&&tf(t,e,i,kc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else tf(t,e,i,null,n)}}var kc=null;function Md(t,e,n,i){if(kc=null,t=ep(i),t=us(t),t!==null)if(e=bs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Lv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return kc=t,null}function Wv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Yy()){case tp:return 1;case Uv:return 4;case Fc:case qy:return 16;case Fv:return 536870912;default:return 16}default:return 16}}var Lr=null,sp=null,pc=null;function Xv(){if(pc)return pc;var t,e=sp,n=e.length,i,r="value"in Lr?Lr.value:Lr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return pc=r.slice(t,1<i?1-i:void 0)}function mc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function gl(){return!0}function Om(){return!1}function hi(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?gl:Om,this.isPropagationStopped=Om,this}return Yt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=gl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=gl)},persist:function(){},isPersistent:gl}),e}var Io={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},op=hi(Io),il=Yt({},Io,{view:0,detail:0}),oM=hi(il),Yu,qu,Vo,yu=Yt({},il,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ap,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Vo&&(Vo&&t.type==="mousemove"?(Yu=t.screenX-Vo.screenX,qu=t.screenY-Vo.screenY):qu=Yu=0,Vo=t),Yu)},movementY:function(t){return"movementY"in t?t.movementY:qu}}),zm=hi(yu),aM=Yt({},yu,{dataTransfer:0}),lM=hi(aM),cM=Yt({},il,{relatedTarget:0}),$u=hi(cM),uM=Yt({},Io,{animationName:0,elapsedTime:0,pseudoElement:0}),fM=hi(uM),dM=Yt({},Io,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),hM=hi(dM),pM=Yt({},Io,{data:0}),km=hi(pM),mM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _M(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=vM[t])?!!e[t]:!1}function ap(){return _M}var xM=Yt({},il,{key:function(t){if(t.key){var e=mM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=mc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?gM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ap,charCode:function(t){return t.type==="keypress"?mc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?mc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),yM=hi(xM),MM=Yt({},yu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bm=hi(MM),SM=Yt({},il,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ap}),wM=hi(SM),EM=Yt({},Io,{propertyName:0,elapsedTime:0,pseudoElement:0}),TM=hi(EM),AM=Yt({},yu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),bM=hi(AM),RM=[9,13,27,32],lp=ur&&"CompositionEvent"in window,Ma=null;ur&&"documentMode"in document&&(Ma=document.documentMode);var CM=ur&&"TextEvent"in window&&!Ma,Yv=ur&&(!lp||Ma&&8<Ma&&11>=Ma),Hm=" ",Gm=!1;function qv(t,e){switch(t){case"keyup":return RM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $v(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var to=!1;function PM(t,e){switch(t){case"compositionend":return $v(e);case"keypress":return e.which!==32?null:(Gm=!0,Hm);case"textInput":return t=e.data,t===Hm&&Gm?null:t;default:return null}}function LM(t,e){if(to)return t==="compositionend"||!lp&&qv(t,e)?(t=Xv(),pc=sp=Lr=null,to=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Yv&&e.locale!=="ko"?null:e.data;default:return null}}var DM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!DM[t.type]:e==="textarea"}function Kv(t,e,n,i){Av(i),e=Bc(e,"onChange"),0<e.length&&(n=new op("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Sa=null,Fa=null;function IM(t){o_(t,0)}function Mu(t){var e=ro(t);if(xv(e))return t}function NM(t,e){if(t==="change")return e}var Zv=!1;if(ur){var Ku;if(ur){var Zu="oninput"in document;if(!Zu){var Wm=document.createElement("div");Wm.setAttribute("oninput","return;"),Zu=typeof Wm.oninput=="function"}Ku=Zu}else Ku=!1;Zv=Ku&&(!document.documentMode||9<document.documentMode)}function Xm(){Sa&&(Sa.detachEvent("onpropertychange",Qv),Fa=Sa=null)}function Qv(t){if(t.propertyName==="value"&&Mu(Fa)){var e=[];Kv(e,Fa,t,ep(t)),Pv(IM,e)}}function UM(t,e,n){t==="focusin"?(Xm(),Sa=e,Fa=n,Sa.attachEvent("onpropertychange",Qv)):t==="focusout"&&Xm()}function FM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Mu(Fa)}function OM(t,e){if(t==="click")return Mu(e)}function zM(t,e){if(t==="input"||t==="change")return Mu(e)}function kM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Bi=typeof Object.is=="function"?Object.is:kM;function Oa(t,e){if(Bi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!id.call(e,r)||!Bi(t[r],e[r]))return!1}return!0}function Ym(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function qm(t,e){var n=Ym(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ym(n)}}function Jv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Jv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function jv(){for(var t=window,e=Ic();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Ic(t.document)}return e}function cp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function BM(t){var e=jv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Jv(n.ownerDocument.documentElement,n)){if(i!==null&&cp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=qm(n,s);var o=qm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var HM=ur&&"documentMode"in document&&11>=document.documentMode,no=null,Sd=null,wa=null,wd=!1;function $m(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;wd||no==null||no!==Ic(i)||(i=no,"selectionStart"in i&&cp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),wa&&Oa(wa,i)||(wa=i,i=Bc(Sd,"onSelect"),0<i.length&&(e=new op("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=no)))}function vl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var io={animationend:vl("Animation","AnimationEnd"),animationiteration:vl("Animation","AnimationIteration"),animationstart:vl("Animation","AnimationStart"),transitionend:vl("Transition","TransitionEnd")},Qu={},e_={};ur&&(e_=document.createElement("div").style,"AnimationEvent"in window||(delete io.animationend.animation,delete io.animationiteration.animation,delete io.animationstart.animation),"TransitionEvent"in window||delete io.transitionend.transition);function Su(t){if(Qu[t])return Qu[t];if(!io[t])return t;var e=io[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in e_)return Qu[t]=e[n];return t}var t_=Su("animationend"),n_=Su("animationiteration"),i_=Su("animationstart"),r_=Su("transitionend"),s_=new Map,Km="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qr(t,e){s_.set(t,e),As(e,[t])}for(var Ju=0;Ju<Km.length;Ju++){var ju=Km[Ju],GM=ju.toLowerCase(),VM=ju[0].toUpperCase()+ju.slice(1);Qr(GM,"on"+VM)}Qr(t_,"onAnimationEnd");Qr(n_,"onAnimationIteration");Qr(i_,"onAnimationStart");Qr("dblclick","onDoubleClick");Qr("focusin","onFocus");Qr("focusout","onBlur");Qr(r_,"onTransitionEnd");yo("onMouseEnter",["mouseout","mouseover"]);yo("onMouseLeave",["mouseout","mouseover"]);yo("onPointerEnter",["pointerout","pointerover"]);yo("onPointerLeave",["pointerout","pointerover"]);As("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));As("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));As("onBeforeInput",["compositionend","keypress","textInput","paste"]);As("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));As("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));As("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ha="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),WM=new Set("cancel close invalid load scroll toggle".split(" ").concat(ha));function Zm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Gy(i,e,void 0,t),t.currentTarget=null}function o_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Zm(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Zm(r,a,c),s=l}}}if(Uc)throw t=_d,Uc=!1,_d=null,t}function Ut(t,e){var n=e[Rd];n===void 0&&(n=e[Rd]=new Set);var i=t+"__bubble";n.has(i)||(a_(e,t,2,!1),n.add(i))}function ef(t,e,n){var i=0;e&&(i|=4),a_(n,t,i,e)}var _l="_reactListening"+Math.random().toString(36).slice(2);function za(t){if(!t[_l]){t[_l]=!0,pv.forEach(function(n){n!=="selectionchange"&&(WM.has(n)||ef(n,!1,t),ef(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[_l]||(e[_l]=!0,ef("selectionchange",!1,e))}}function a_(t,e,n,i){switch(Wv(e)){case 1:var r=rM;break;case 4:r=sM;break;default:r=rp}n=r.bind(null,e,n,t),r=void 0,!vd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function tf(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=us(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Pv(function(){var c=s,f=ep(n),h=[];e:{var u=s_.get(t);if(u!==void 0){var p=op,_=t;switch(t){case"keypress":if(mc(n)===0)break e;case"keydown":case"keyup":p=yM;break;case"focusin":_="focus",p=$u;break;case"focusout":_="blur",p=$u;break;case"beforeblur":case"afterblur":p=$u;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=zm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=lM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=wM;break;case t_:case n_:case i_:p=fM;break;case r_:p=TM;break;case"scroll":p=oM;break;case"wheel":p=bM;break;case"copy":case"cut":case"paste":p=hM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Bm}var y=(e&4)!==0,v=!y&&t==="scroll",d=y?u!==null?u+"Capture":null:u;y=[];for(var m=c,x;m!==null;){x=m;var M=x.stateNode;if(x.tag===5&&M!==null&&(x=M,d!==null&&(M=Da(m,d),M!=null&&y.push(ka(m,M,x)))),v)break;m=m.return}0<y.length&&(u=new p(u,_,null,n,f),h.push({event:u,listeners:y}))}}if(!(e&7)){e:{if(u=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",u&&n!==md&&(_=n.relatedTarget||n.fromElement)&&(us(_)||_[fr]))break e;if((p||u)&&(u=f.window===f?f:(u=f.ownerDocument)?u.defaultView||u.parentWindow:window,p?(_=n.relatedTarget||n.toElement,p=c,_=_?us(_):null,_!==null&&(v=bs(_),_!==v||_.tag!==5&&_.tag!==6)&&(_=null)):(p=null,_=c),p!==_)){if(y=zm,M="onMouseLeave",d="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(y=Bm,M="onPointerLeave",d="onPointerEnter",m="pointer"),v=p==null?u:ro(p),x=_==null?u:ro(_),u=new y(M,m+"leave",p,n,f),u.target=v,u.relatedTarget=x,M=null,us(f)===c&&(y=new y(d,m+"enter",_,n,f),y.target=x,y.relatedTarget=v,M=y),v=M,p&&_)t:{for(y=p,d=_,m=0,x=y;x;x=Ds(x))m++;for(x=0,M=d;M;M=Ds(M))x++;for(;0<m-x;)y=Ds(y),m--;for(;0<x-m;)d=Ds(d),x--;for(;m--;){if(y===d||d!==null&&y===d.alternate)break t;y=Ds(y),d=Ds(d)}y=null}else y=null;p!==null&&Qm(h,u,p,y,!1),_!==null&&v!==null&&Qm(h,v,_,y,!0)}}e:{if(u=c?ro(c):window,p=u.nodeName&&u.nodeName.toLowerCase(),p==="select"||p==="input"&&u.type==="file")var w=NM;else if(Vm(u))if(Zv)w=zM;else{w=FM;var E=UM}else(p=u.nodeName)&&p.toLowerCase()==="input"&&(u.type==="checkbox"||u.type==="radio")&&(w=OM);if(w&&(w=w(t,c))){Kv(h,w,n,f);break e}E&&E(t,u,c),t==="focusout"&&(E=u._wrapperState)&&E.controlled&&u.type==="number"&&ud(u,"number",u.value)}switch(E=c?ro(c):window,t){case"focusin":(Vm(E)||E.contentEditable==="true")&&(no=E,Sd=c,wa=null);break;case"focusout":wa=Sd=no=null;break;case"mousedown":wd=!0;break;case"contextmenu":case"mouseup":case"dragend":wd=!1,$m(h,n,f);break;case"selectionchange":if(HM)break;case"keydown":case"keyup":$m(h,n,f)}var g;if(lp)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else to?qv(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(Yv&&n.locale!=="ko"&&(to||S!=="onCompositionStart"?S==="onCompositionEnd"&&to&&(g=Xv()):(Lr=f,sp="value"in Lr?Lr.value:Lr.textContent,to=!0)),E=Bc(c,S),0<E.length&&(S=new km(S,t,null,n,f),h.push({event:S,listeners:E}),g?S.data=g:(g=$v(n),g!==null&&(S.data=g)))),(g=CM?PM(t,n):LM(t,n))&&(c=Bc(c,"onBeforeInput"),0<c.length&&(f=new km("onBeforeInput","beforeinput",null,n,f),h.push({event:f,listeners:c}),f.data=g))}o_(h,e)})}function ka(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Bc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Da(t,n),s!=null&&i.unshift(ka(t,s,r)),s=Da(t,e),s!=null&&i.push(ka(t,s,r))),t=t.return}return i}function Ds(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Qm(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Da(n,s),l!=null&&o.unshift(ka(n,l,a))):r||(l=Da(n,s),l!=null&&o.push(ka(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var XM=/\r\n?/g,YM=/\u0000|\uFFFD/g;function Jm(t){return(typeof t=="string"?t:""+t).replace(XM,`
`).replace(YM,"")}function xl(t,e,n){if(e=Jm(e),Jm(t)!==e&&n)throw Error(ge(425))}function Hc(){}var Ed=null,Td=null;function Ad(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var bd=typeof setTimeout=="function"?setTimeout:void 0,qM=typeof clearTimeout=="function"?clearTimeout:void 0,jm=typeof Promise=="function"?Promise:void 0,$M=typeof queueMicrotask=="function"?queueMicrotask:typeof jm<"u"?function(t){return jm.resolve(null).then(t).catch(KM)}:bd;function KM(t){setTimeout(function(){throw t})}function nf(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Ua(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Ua(e)}function kr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function e0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var No=Math.random().toString(36).slice(2),Yi="__reactFiber$"+No,Ba="__reactProps$"+No,fr="__reactContainer$"+No,Rd="__reactEvents$"+No,ZM="__reactListeners$"+No,QM="__reactHandles$"+No;function us(t){var e=t[Yi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[fr]||n[Yi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=e0(t);t!==null;){if(n=t[Yi])return n;t=e0(t)}return e}t=n,n=t.parentNode}return null}function rl(t){return t=t[Yi]||t[fr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ro(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ge(33))}function wu(t){return t[Ba]||null}var Cd=[],so=-1;function Jr(t){return{current:t}}function Ot(t){0>so||(t.current=Cd[so],Cd[so]=null,so--)}function It(t,e){so++,Cd[so]=t.current,t.current=e}var Xr={},Fn=Jr(Xr),jn=Jr(!1),vs=Xr;function Mo(t,e){var n=t.type.contextTypes;if(!n)return Xr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function ei(t){return t=t.childContextTypes,t!=null}function Gc(){Ot(jn),Ot(Fn)}function t0(t,e,n){if(Fn.current!==Xr)throw Error(ge(168));It(Fn,e),It(jn,n)}function l_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ge(108,Uy(t)||"Unknown",r));return Yt({},n,i)}function Vc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Xr,vs=Fn.current,It(Fn,t),It(jn,jn.current),!0}function n0(t,e,n){var i=t.stateNode;if(!i)throw Error(ge(169));n?(t=l_(t,e,vs),i.__reactInternalMemoizedMergedChildContext=t,Ot(jn),Ot(Fn),It(Fn,t)):Ot(jn),It(jn,n)}var ir=null,Eu=!1,rf=!1;function c_(t){ir===null?ir=[t]:ir.push(t)}function JM(t){Eu=!0,c_(t)}function jr(){if(!rf&&ir!==null){rf=!0;var t=0,e=Pt;try{var n=ir;for(Pt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}ir=null,Eu=!1}catch(r){throw ir!==null&&(ir=ir.slice(t+1)),Nv(tp,jr),r}finally{Pt=e,rf=!1}}return null}var oo=[],ao=0,Wc=null,Xc=0,vi=[],_i=0,_s=null,rr=1,sr="";function ls(t,e){oo[ao++]=Xc,oo[ao++]=Wc,Wc=t,Xc=e}function u_(t,e,n){vi[_i++]=rr,vi[_i++]=sr,vi[_i++]=_s,_s=t;var i=rr;t=sr;var r=32-zi(i)-1;i&=~(1<<r),n+=1;var s=32-zi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,rr=1<<32-zi(e)+r|n<<r|i,sr=s+t}else rr=1<<s|n<<r|i,sr=t}function up(t){t.return!==null&&(ls(t,1),u_(t,1,0))}function fp(t){for(;t===Wc;)Wc=oo[--ao],oo[ao]=null,Xc=oo[--ao],oo[ao]=null;for(;t===_s;)_s=vi[--_i],vi[_i]=null,sr=vi[--_i],vi[_i]=null,rr=vi[--_i],vi[_i]=null}var ui=null,ci=null,kt=!1,Ni=null;function f_(t,e){var n=Mi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function i0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,ui=t,ci=kr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,ui=t,ci=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=_s!==null?{id:rr,overflow:sr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Mi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,ui=t,ci=null,!0):!1;default:return!1}}function Pd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Ld(t){if(kt){var e=ci;if(e){var n=e;if(!i0(t,e)){if(Pd(t))throw Error(ge(418));e=kr(n.nextSibling);var i=ui;e&&i0(t,e)?f_(i,n):(t.flags=t.flags&-4097|2,kt=!1,ui=t)}}else{if(Pd(t))throw Error(ge(418));t.flags=t.flags&-4097|2,kt=!1,ui=t}}}function r0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;ui=t}function yl(t){if(t!==ui)return!1;if(!kt)return r0(t),kt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Ad(t.type,t.memoizedProps)),e&&(e=ci)){if(Pd(t))throw d_(),Error(ge(418));for(;e;)f_(t,e),e=kr(e.nextSibling)}if(r0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ge(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ci=kr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ci=null}}else ci=ui?kr(t.stateNode.nextSibling):null;return!0}function d_(){for(var t=ci;t;)t=kr(t.nextSibling)}function So(){ci=ui=null,kt=!1}function dp(t){Ni===null?Ni=[t]:Ni.push(t)}var jM=pr.ReactCurrentBatchConfig;function Wo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ge(309));var i=n.stateNode}if(!i)throw Error(ge(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(ge(284));if(!n._owner)throw Error(ge(290,t))}return t}function Ml(t,e){throw t=Object.prototype.toString.call(e),Error(ge(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function s0(t){var e=t._init;return e(t._payload)}function h_(t){function e(d,m){if(t){var x=d.deletions;x===null?(d.deletions=[m],d.flags|=16):x.push(m)}}function n(d,m){if(!t)return null;for(;m!==null;)e(d,m),m=m.sibling;return null}function i(d,m){for(d=new Map;m!==null;)m.key!==null?d.set(m.key,m):d.set(m.index,m),m=m.sibling;return d}function r(d,m){return d=Vr(d,m),d.index=0,d.sibling=null,d}function s(d,m,x){return d.index=x,t?(x=d.alternate,x!==null?(x=x.index,x<m?(d.flags|=2,m):x):(d.flags|=2,m)):(d.flags|=1048576,m)}function o(d){return t&&d.alternate===null&&(d.flags|=2),d}function a(d,m,x,M){return m===null||m.tag!==6?(m=ff(x,d.mode,M),m.return=d,m):(m=r(m,x),m.return=d,m)}function l(d,m,x,M){var w=x.type;return w===eo?f(d,m,x.props.children,M,x.key):m!==null&&(m.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Er&&s0(w)===m.type)?(M=r(m,x.props),M.ref=Wo(d,m,x),M.return=d,M):(M=Sc(x.type,x.key,x.props,null,d.mode,M),M.ref=Wo(d,m,x),M.return=d,M)}function c(d,m,x,M){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=df(x,d.mode,M),m.return=d,m):(m=r(m,x.children||[]),m.return=d,m)}function f(d,m,x,M,w){return m===null||m.tag!==7?(m=ps(x,d.mode,M,w),m.return=d,m):(m=r(m,x),m.return=d,m)}function h(d,m,x){if(typeof m=="string"&&m!==""||typeof m=="number")return m=ff(""+m,d.mode,x),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ul:return x=Sc(m.type,m.key,m.props,null,d.mode,x),x.ref=Wo(d,null,m),x.return=d,x;case js:return m=df(m,d.mode,x),m.return=d,m;case Er:var M=m._init;return h(d,M(m._payload),x)}if(fa(m)||ko(m))return m=ps(m,d.mode,x,null),m.return=d,m;Ml(d,m)}return null}function u(d,m,x,M){var w=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return w!==null?null:a(d,m,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case ul:return x.key===w?l(d,m,x,M):null;case js:return x.key===w?c(d,m,x,M):null;case Er:return w=x._init,u(d,m,w(x._payload),M)}if(fa(x)||ko(x))return w!==null?null:f(d,m,x,M,null);Ml(d,x)}return null}function p(d,m,x,M,w){if(typeof M=="string"&&M!==""||typeof M=="number")return d=d.get(x)||null,a(m,d,""+M,w);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case ul:return d=d.get(M.key===null?x:M.key)||null,l(m,d,M,w);case js:return d=d.get(M.key===null?x:M.key)||null,c(m,d,M,w);case Er:var E=M._init;return p(d,m,x,E(M._payload),w)}if(fa(M)||ko(M))return d=d.get(x)||null,f(m,d,M,w,null);Ml(m,M)}return null}function _(d,m,x,M){for(var w=null,E=null,g=m,S=m=0,R=null;g!==null&&S<x.length;S++){g.index>S?(R=g,g=null):R=g.sibling;var b=u(d,g,x[S],M);if(b===null){g===null&&(g=R);break}t&&g&&b.alternate===null&&e(d,g),m=s(b,m,S),E===null?w=b:E.sibling=b,E=b,g=R}if(S===x.length)return n(d,g),kt&&ls(d,S),w;if(g===null){for(;S<x.length;S++)g=h(d,x[S],M),g!==null&&(m=s(g,m,S),E===null?w=g:E.sibling=g,E=g);return kt&&ls(d,S),w}for(g=i(d,g);S<x.length;S++)R=p(g,d,S,x[S],M),R!==null&&(t&&R.alternate!==null&&g.delete(R.key===null?S:R.key),m=s(R,m,S),E===null?w=R:E.sibling=R,E=R);return t&&g.forEach(function(N){return e(d,N)}),kt&&ls(d,S),w}function y(d,m,x,M){var w=ko(x);if(typeof w!="function")throw Error(ge(150));if(x=w.call(x),x==null)throw Error(ge(151));for(var E=w=null,g=m,S=m=0,R=null,b=x.next();g!==null&&!b.done;S++,b=x.next()){g.index>S?(R=g,g=null):R=g.sibling;var N=u(d,g,b.value,M);if(N===null){g===null&&(g=R);break}t&&g&&N.alternate===null&&e(d,g),m=s(N,m,S),E===null?w=N:E.sibling=N,E=N,g=R}if(b.done)return n(d,g),kt&&ls(d,S),w;if(g===null){for(;!b.done;S++,b=x.next())b=h(d,b.value,M),b!==null&&(m=s(b,m,S),E===null?w=b:E.sibling=b,E=b);return kt&&ls(d,S),w}for(g=i(d,g);!b.done;S++,b=x.next())b=p(g,d,S,b.value,M),b!==null&&(t&&b.alternate!==null&&g.delete(b.key===null?S:b.key),m=s(b,m,S),E===null?w=b:E.sibling=b,E=b);return t&&g.forEach(function(z){return e(d,z)}),kt&&ls(d,S),w}function v(d,m,x,M){if(typeof x=="object"&&x!==null&&x.type===eo&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case ul:e:{for(var w=x.key,E=m;E!==null;){if(E.key===w){if(w=x.type,w===eo){if(E.tag===7){n(d,E.sibling),m=r(E,x.props.children),m.return=d,d=m;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Er&&s0(w)===E.type){n(d,E.sibling),m=r(E,x.props),m.ref=Wo(d,E,x),m.return=d,d=m;break e}n(d,E);break}else e(d,E);E=E.sibling}x.type===eo?(m=ps(x.props.children,d.mode,M,x.key),m.return=d,d=m):(M=Sc(x.type,x.key,x.props,null,d.mode,M),M.ref=Wo(d,m,x),M.return=d,d=M)}return o(d);case js:e:{for(E=x.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){n(d,m.sibling),m=r(m,x.children||[]),m.return=d,d=m;break e}else{n(d,m);break}else e(d,m);m=m.sibling}m=df(x,d.mode,M),m.return=d,d=m}return o(d);case Er:return E=x._init,v(d,m,E(x._payload),M)}if(fa(x))return _(d,m,x,M);if(ko(x))return y(d,m,x,M);Ml(d,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,m!==null&&m.tag===6?(n(d,m.sibling),m=r(m,x),m.return=d,d=m):(n(d,m),m=ff(x,d.mode,M),m.return=d,d=m),o(d)):n(d,m)}return v}var wo=h_(!0),p_=h_(!1),Yc=Jr(null),qc=null,lo=null,hp=null;function pp(){hp=lo=qc=null}function mp(t){var e=Yc.current;Ot(Yc),t._currentValue=e}function Dd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function vo(t,e){qc=t,hp=lo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Qn=!0),t.firstContext=null)}function Ei(t){var e=t._currentValue;if(hp!==t)if(t={context:t,memoizedValue:e,next:null},lo===null){if(qc===null)throw Error(ge(308));lo=t,qc.dependencies={lanes:0,firstContext:t}}else lo=lo.next=t;return e}var fs=null;function gp(t){fs===null?fs=[t]:fs.push(t)}function m_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,gp(e)):(n.next=r.next,r.next=n),e.interleaved=n,dr(t,i)}function dr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Tr=!1;function vp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function g_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ar(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Br(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Mt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,dr(t,n)}return r=i.interleaved,r===null?(e.next=e,gp(i)):(e.next=r.next,r.next=e),i.interleaved=e,dr(t,n)}function gc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,np(t,n)}}function o0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function $c(t,e,n,i){var r=t.updateQueue;Tr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var f=t.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==o&&(a===null?f.firstBaseUpdate=c:a.next=c,f.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,f=c=l=null,a=s;do{var u=a.lane,p=a.eventTime;if((i&u)===u){f!==null&&(f=f.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=t,y=a;switch(u=e,p=n,y.tag){case 1:if(_=y.payload,typeof _=="function"){h=_.call(p,h,u);break e}h=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=y.payload,u=typeof _=="function"?_.call(p,h,u):_,u==null)break e;h=Yt({},h,u);break e;case 2:Tr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,u=r.effects,u===null?r.effects=[a]:u.push(a))}else p={eventTime:p,lane:u,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(c=f=p,l=h):f=f.next=p,o|=u;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;u=a,a=u.next,u.next=null,r.lastBaseUpdate=u,r.shared.pending=null}}while(!0);if(f===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ys|=o,t.lanes=o,t.memoizedState=h}}function a0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ge(191,r));r.call(i)}}}var sl={},$i=Jr(sl),Ha=Jr(sl),Ga=Jr(sl);function ds(t){if(t===sl)throw Error(ge(174));return t}function _p(t,e){switch(It(Ga,e),It(Ha,t),It($i,sl),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:dd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=dd(e,t)}Ot($i),It($i,e)}function Eo(){Ot($i),Ot(Ha),Ot(Ga)}function v_(t){ds(Ga.current);var e=ds($i.current),n=dd(e,t.type);e!==n&&(It(Ha,t),It($i,n))}function xp(t){Ha.current===t&&(Ot($i),Ot(Ha))}var Vt=Jr(0);function Kc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var sf=[];function yp(){for(var t=0;t<sf.length;t++)sf[t]._workInProgressVersionPrimary=null;sf.length=0}var vc=pr.ReactCurrentDispatcher,of=pr.ReactCurrentBatchConfig,xs=0,Xt=null,an=null,gn=null,Zc=!1,Ea=!1,Va=0,eS=0;function Rn(){throw Error(ge(321))}function Mp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Bi(t[n],e[n]))return!1;return!0}function Sp(t,e,n,i,r,s){if(xs=s,Xt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,vc.current=t===null||t.memoizedState===null?rS:sS,t=n(i,r),Ea){s=0;do{if(Ea=!1,Va=0,25<=s)throw Error(ge(301));s+=1,gn=an=null,e.updateQueue=null,vc.current=oS,t=n(i,r)}while(Ea)}if(vc.current=Qc,e=an!==null&&an.next!==null,xs=0,gn=an=Xt=null,Zc=!1,e)throw Error(ge(300));return t}function wp(){var t=Va!==0;return Va=0,t}function Wi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Xt.memoizedState=gn=t:gn=gn.next=t,gn}function Ti(){if(an===null){var t=Xt.alternate;t=t!==null?t.memoizedState:null}else t=an.next;var e=gn===null?Xt.memoizedState:gn.next;if(e!==null)gn=e,an=t;else{if(t===null)throw Error(ge(310));an=t,t={memoizedState:an.memoizedState,baseState:an.baseState,baseQueue:an.baseQueue,queue:an.queue,next:null},gn===null?Xt.memoizedState=gn=t:gn=gn.next=t}return gn}function Wa(t,e){return typeof e=="function"?e(t):e}function af(t){var e=Ti(),n=e.queue;if(n===null)throw Error(ge(311));n.lastRenderedReducer=t;var i=an,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var f=c.lane;if((xs&f)===f)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var h={lane:f,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Xt.lanes|=f,ys|=f}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Bi(i,e.memoizedState)||(Qn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Xt.lanes|=s,ys|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function lf(t){var e=Ti(),n=e.queue;if(n===null)throw Error(ge(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Bi(s,e.memoizedState)||(Qn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function __(){}function x_(t,e){var n=Xt,i=Ti(),r=e(),s=!Bi(i.memoizedState,r);if(s&&(i.memoizedState=r,Qn=!0),i=i.queue,Ep(S_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||gn!==null&&gn.memoizedState.tag&1){if(n.flags|=2048,Xa(9,M_.bind(null,n,i,r,e),void 0,null),vn===null)throw Error(ge(349));xs&30||y_(n,e,r)}return r}function y_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function M_(t,e,n,i){e.value=n,e.getSnapshot=i,w_(e)&&E_(t)}function S_(t,e,n){return n(function(){w_(e)&&E_(t)})}function w_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Bi(t,n)}catch{return!0}}function E_(t){var e=dr(t,1);e!==null&&ki(e,t,1,-1)}function l0(t){var e=Wi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Wa,lastRenderedState:t},e.queue=t,t=t.dispatch=iS.bind(null,Xt,t),[e.memoizedState,t]}function Xa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Xt.updateQueue,e===null?(e={lastEffect:null,stores:null},Xt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function T_(){return Ti().memoizedState}function _c(t,e,n,i){var r=Wi();Xt.flags|=t,r.memoizedState=Xa(1|e,n,void 0,i===void 0?null:i)}function Tu(t,e,n,i){var r=Ti();i=i===void 0?null:i;var s=void 0;if(an!==null){var o=an.memoizedState;if(s=o.destroy,i!==null&&Mp(i,o.deps)){r.memoizedState=Xa(e,n,s,i);return}}Xt.flags|=t,r.memoizedState=Xa(1|e,n,s,i)}function c0(t,e){return _c(8390656,8,t,e)}function Ep(t,e){return Tu(2048,8,t,e)}function A_(t,e){return Tu(4,2,t,e)}function b_(t,e){return Tu(4,4,t,e)}function R_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function C_(t,e,n){return n=n!=null?n.concat([t]):null,Tu(4,4,R_.bind(null,e,t),n)}function Tp(){}function P_(t,e){var n=Ti();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Mp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function L_(t,e){var n=Ti();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Mp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function D_(t,e,n){return xs&21?(Bi(n,e)||(n=Ov(),Xt.lanes|=n,ys|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Qn=!0),t.memoizedState=n)}function tS(t,e){var n=Pt;Pt=n!==0&&4>n?n:4,t(!0);var i=of.transition;of.transition={};try{t(!1),e()}finally{Pt=n,of.transition=i}}function I_(){return Ti().memoizedState}function nS(t,e,n){var i=Gr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},N_(t))U_(e,n);else if(n=m_(t,e,n,i),n!==null){var r=Vn();ki(n,t,i,r),F_(n,e,i)}}function iS(t,e,n){var i=Gr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(N_(t))U_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Bi(a,o)){var l=e.interleaved;l===null?(r.next=r,gp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=m_(t,e,r,i),n!==null&&(r=Vn(),ki(n,t,i,r),F_(n,e,i))}}function N_(t){var e=t.alternate;return t===Xt||e!==null&&e===Xt}function U_(t,e){Ea=Zc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function F_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,np(t,n)}}var Qc={readContext:Ei,useCallback:Rn,useContext:Rn,useEffect:Rn,useImperativeHandle:Rn,useInsertionEffect:Rn,useLayoutEffect:Rn,useMemo:Rn,useReducer:Rn,useRef:Rn,useState:Rn,useDebugValue:Rn,useDeferredValue:Rn,useTransition:Rn,useMutableSource:Rn,useSyncExternalStore:Rn,useId:Rn,unstable_isNewReconciler:!1},rS={readContext:Ei,useCallback:function(t,e){return Wi().memoizedState=[t,e===void 0?null:e],t},useContext:Ei,useEffect:c0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,_c(4194308,4,R_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return _c(4194308,4,t,e)},useInsertionEffect:function(t,e){return _c(4,2,t,e)},useMemo:function(t,e){var n=Wi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Wi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=nS.bind(null,Xt,t),[i.memoizedState,t]},useRef:function(t){var e=Wi();return t={current:t},e.memoizedState=t},useState:l0,useDebugValue:Tp,useDeferredValue:function(t){return Wi().memoizedState=t},useTransition:function(){var t=l0(!1),e=t[0];return t=tS.bind(null,t[1]),Wi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Xt,r=Wi();if(kt){if(n===void 0)throw Error(ge(407));n=n()}else{if(n=e(),vn===null)throw Error(ge(349));xs&30||y_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,c0(S_.bind(null,i,s,t),[t]),i.flags|=2048,Xa(9,M_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Wi(),e=vn.identifierPrefix;if(kt){var n=sr,i=rr;n=(i&~(1<<32-zi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Va++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=eS++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},sS={readContext:Ei,useCallback:P_,useContext:Ei,useEffect:Ep,useImperativeHandle:C_,useInsertionEffect:A_,useLayoutEffect:b_,useMemo:L_,useReducer:af,useRef:T_,useState:function(){return af(Wa)},useDebugValue:Tp,useDeferredValue:function(t){var e=Ti();return D_(e,an.memoizedState,t)},useTransition:function(){var t=af(Wa)[0],e=Ti().memoizedState;return[t,e]},useMutableSource:__,useSyncExternalStore:x_,useId:I_,unstable_isNewReconciler:!1},oS={readContext:Ei,useCallback:P_,useContext:Ei,useEffect:Ep,useImperativeHandle:C_,useInsertionEffect:A_,useLayoutEffect:b_,useMemo:L_,useReducer:lf,useRef:T_,useState:function(){return lf(Wa)},useDebugValue:Tp,useDeferredValue:function(t){var e=Ti();return an===null?e.memoizedState=t:D_(e,an.memoizedState,t)},useTransition:function(){var t=lf(Wa)[0],e=Ti().memoizedState;return[t,e]},useMutableSource:__,useSyncExternalStore:x_,useId:I_,unstable_isNewReconciler:!1};function Li(t,e){if(t&&t.defaultProps){e=Yt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Id(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Yt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Au={isMounted:function(t){return(t=t._reactInternals)?bs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Vn(),r=Gr(t),s=ar(i,r);s.payload=e,n!=null&&(s.callback=n),e=Br(t,s,r),e!==null&&(ki(e,t,r,i),gc(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Vn(),r=Gr(t),s=ar(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Br(t,s,r),e!==null&&(ki(e,t,r,i),gc(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Vn(),i=Gr(t),r=ar(n,i);r.tag=2,e!=null&&(r.callback=e),e=Br(t,r,i),e!==null&&(ki(e,t,i,n),gc(e,t,i))}};function u0(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Oa(n,i)||!Oa(r,s):!0}function O_(t,e,n){var i=!1,r=Xr,s=e.contextType;return typeof s=="object"&&s!==null?s=Ei(s):(r=ei(e)?vs:Fn.current,i=e.contextTypes,s=(i=i!=null)?Mo(t,r):Xr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Au,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function f0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Au.enqueueReplaceState(e,e.state,null)}function Nd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},vp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Ei(s):(s=ei(e)?vs:Fn.current,r.context=Mo(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Id(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Au.enqueueReplaceState(r,r.state,null),$c(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function To(t,e){try{var n="",i=e;do n+=Ny(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function cf(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Ud(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var aS=typeof WeakMap=="function"?WeakMap:Map;function z_(t,e,n){n=ar(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){jc||(jc=!0,Xd=i),Ud(t,e)},n}function k_(t,e,n){n=ar(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Ud(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Ud(t,e),typeof i!="function"&&(Hr===null?Hr=new Set([this]):Hr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function d0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new aS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=MS.bind(null,t,e,n),e.then(t,t))}function h0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function p0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ar(-1,1),e.tag=2,Br(n,e,1))),n.lanes|=1),t)}var lS=pr.ReactCurrentOwner,Qn=!1;function Hn(t,e,n,i){e.child=t===null?p_(e,null,n,i):wo(e,t.child,n,i)}function m0(t,e,n,i,r){n=n.render;var s=e.ref;return vo(e,r),i=Sp(t,e,n,i,s,r),n=wp(),t!==null&&!Qn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,hr(t,e,r)):(kt&&n&&up(e),e.flags|=1,Hn(t,e,i,r),e.child)}function g0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Ip(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,B_(t,e,s,i,r)):(t=Sc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Oa,n(o,i)&&t.ref===e.ref)return hr(t,e,r)}return e.flags|=1,t=Vr(s,i),t.ref=e.ref,t.return=e,e.child=t}function B_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Oa(s,i)&&t.ref===e.ref)if(Qn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Qn=!0);else return e.lanes=t.lanes,hr(t,e,r)}return Fd(t,e,n,i,r)}function H_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},It(uo,oi),oi|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,It(uo,oi),oi|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,It(uo,oi),oi|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,It(uo,oi),oi|=i;return Hn(t,e,r,n),e.child}function G_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Fd(t,e,n,i,r){var s=ei(n)?vs:Fn.current;return s=Mo(e,s),vo(e,r),n=Sp(t,e,n,i,s,r),i=wp(),t!==null&&!Qn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,hr(t,e,r)):(kt&&i&&up(e),e.flags|=1,Hn(t,e,n,r),e.child)}function v0(t,e,n,i,r){if(ei(n)){var s=!0;Vc(e)}else s=!1;if(vo(e,r),e.stateNode===null)xc(t,e),O_(e,n,i),Nd(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=Ei(c):(c=ei(n)?vs:Fn.current,c=Mo(e,c));var f=n.getDerivedStateFromProps,h=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&f0(e,o,i,c),Tr=!1;var u=e.memoizedState;o.state=u,$c(e,i,o,r),l=e.memoizedState,a!==i||u!==l||jn.current||Tr?(typeof f=="function"&&(Id(e,n,f,i),l=e.memoizedState),(a=Tr||u0(e,n,a,i,u,l,c))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,g_(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:Li(e.type,a),o.props=c,h=e.pendingProps,u=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Ei(l):(l=ei(n)?vs:Fn.current,l=Mo(e,l));var p=n.getDerivedStateFromProps;(f=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||u!==l)&&f0(e,o,i,l),Tr=!1,u=e.memoizedState,o.state=u,$c(e,i,o,r);var _=e.memoizedState;a!==h||u!==_||jn.current||Tr?(typeof p=="function"&&(Id(e,n,p,i),_=e.memoizedState),(c=Tr||u0(e,n,c,i,u,_,l)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,_,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,_,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),o.props=i,o.state=_,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return Od(t,e,n,i,s,r)}function Od(t,e,n,i,r,s){G_(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&n0(e,n,!1),hr(t,e,s);i=e.stateNode,lS.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=wo(e,t.child,null,s),e.child=wo(e,null,a,s)):Hn(t,e,a,s),e.memoizedState=i.state,r&&n0(e,n,!0),e.child}function V_(t){var e=t.stateNode;e.pendingContext?t0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&t0(t,e.context,!1),_p(t,e.containerInfo)}function _0(t,e,n,i,r){return So(),dp(r),e.flags|=256,Hn(t,e,n,i),e.child}var zd={dehydrated:null,treeContext:null,retryLane:0};function kd(t){return{baseLanes:t,cachePool:null,transitions:null}}function W_(t,e,n){var i=e.pendingProps,r=Vt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),It(Vt,r&1),t===null)return Ld(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Cu(o,i,0,null),t=ps(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=kd(n),e.memoizedState=zd,t):Ap(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return cS(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Vr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Vr(a,s):(s=ps(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?kd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=zd,i}return s=t.child,t=s.sibling,i=Vr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Ap(t,e){return e=Cu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Sl(t,e,n,i){return i!==null&&dp(i),wo(e,t.child,null,n),t=Ap(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function cS(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=cf(Error(ge(422))),Sl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Cu({mode:"visible",children:i.children},r,0,null),s=ps(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&wo(e,t.child,null,o),e.child.memoizedState=kd(o),e.memoizedState=zd,s);if(!(e.mode&1))return Sl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ge(419)),i=cf(s,i,void 0),Sl(t,e,o,i)}if(a=(o&t.childLanes)!==0,Qn||a){if(i=vn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,dr(t,r),ki(i,t,r,-1))}return Dp(),i=cf(Error(ge(421))),Sl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=SS.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,ci=kr(r.nextSibling),ui=e,kt=!0,Ni=null,t!==null&&(vi[_i++]=rr,vi[_i++]=sr,vi[_i++]=_s,rr=t.id,sr=t.overflow,_s=e),e=Ap(e,i.children),e.flags|=4096,e)}function x0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Dd(t.return,e,n)}function uf(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function X_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Hn(t,e,i.children,n),i=Vt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&x0(t,n,e);else if(t.tag===19)x0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(It(Vt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Kc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),uf(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Kc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}uf(e,!0,n,null,s);break;case"together":uf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function xc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function hr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ys|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ge(153));if(e.child!==null){for(t=e.child,n=Vr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Vr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function uS(t,e,n){switch(e.tag){case 3:V_(e),So();break;case 5:v_(e);break;case 1:ei(e.type)&&Vc(e);break;case 4:_p(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;It(Yc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(It(Vt,Vt.current&1),e.flags|=128,null):n&e.child.childLanes?W_(t,e,n):(It(Vt,Vt.current&1),t=hr(t,e,n),t!==null?t.sibling:null);It(Vt,Vt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return X_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),It(Vt,Vt.current),i)break;return null;case 22:case 23:return e.lanes=0,H_(t,e,n)}return hr(t,e,n)}var Y_,Bd,q_,$_;Y_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Bd=function(){};q_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,ds($i.current);var s=null;switch(n){case"input":r=ld(t,r),i=ld(t,i),s=[];break;case"select":r=Yt({},r,{value:void 0}),i=Yt({},i,{value:void 0}),s=[];break;case"textarea":r=fd(t,r),i=fd(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Hc)}hd(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Pa.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Pa.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Ut("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};$_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Xo(t,e){if(!kt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Cn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function fS(t,e,n){var i=e.pendingProps;switch(fp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Cn(e),null;case 1:return ei(e.type)&&Gc(),Cn(e),null;case 3:return i=e.stateNode,Eo(),Ot(jn),Ot(Fn),yp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(yl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ni!==null&&($d(Ni),Ni=null))),Bd(t,e),Cn(e),null;case 5:xp(e);var r=ds(Ga.current);if(n=e.type,t!==null&&e.stateNode!=null)q_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ge(166));return Cn(e),null}if(t=ds($i.current),yl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Yi]=e,i[Ba]=s,t=(e.mode&1)!==0,n){case"dialog":Ut("cancel",i),Ut("close",i);break;case"iframe":case"object":case"embed":Ut("load",i);break;case"video":case"audio":for(r=0;r<ha.length;r++)Ut(ha[r],i);break;case"source":Ut("error",i);break;case"img":case"image":case"link":Ut("error",i),Ut("load",i);break;case"details":Ut("toggle",i);break;case"input":Rm(i,s),Ut("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ut("invalid",i);break;case"textarea":Pm(i,s),Ut("invalid",i)}hd(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&xl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&xl(i.textContent,a,t),r=["children",""+a]):Pa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Ut("scroll",i)}switch(n){case"input":fl(i),Cm(i,s,!0);break;case"textarea":fl(i),Lm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Hc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Sv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Yi]=e,t[Ba]=i,Y_(t,e,!1,!1),e.stateNode=t;e:{switch(o=pd(n,i),n){case"dialog":Ut("cancel",t),Ut("close",t),r=i;break;case"iframe":case"object":case"embed":Ut("load",t),r=i;break;case"video":case"audio":for(r=0;r<ha.length;r++)Ut(ha[r],t);r=i;break;case"source":Ut("error",t),r=i;break;case"img":case"image":case"link":Ut("error",t),Ut("load",t),r=i;break;case"details":Ut("toggle",t),r=i;break;case"input":Rm(t,i),r=ld(t,i),Ut("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Yt({},i,{value:void 0}),Ut("invalid",t);break;case"textarea":Pm(t,i),r=fd(t,i),Ut("invalid",t);break;default:r=i}hd(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Tv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&wv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&La(t,l):typeof l=="number"&&La(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Pa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Ut("scroll",t):l!=null&&Zh(t,s,l,o))}switch(n){case"input":fl(t),Cm(t,i,!1);break;case"textarea":fl(t),Lm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Wr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?ho(t,!!i.multiple,s,!1):i.defaultValue!=null&&ho(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Hc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Cn(e),null;case 6:if(t&&e.stateNode!=null)$_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ge(166));if(n=ds(Ga.current),ds($i.current),yl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Yi]=e,(s=i.nodeValue!==n)&&(t=ui,t!==null))switch(t.tag){case 3:xl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&xl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Yi]=e,e.stateNode=i}return Cn(e),null;case 13:if(Ot(Vt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(kt&&ci!==null&&e.mode&1&&!(e.flags&128))d_(),So(),e.flags|=98560,s=!1;else if(s=yl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ge(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ge(317));s[Yi]=e}else So(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Cn(e),s=!1}else Ni!==null&&($d(Ni),Ni=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Vt.current&1?cn===0&&(cn=3):Dp())),e.updateQueue!==null&&(e.flags|=4),Cn(e),null);case 4:return Eo(),Bd(t,e),t===null&&za(e.stateNode.containerInfo),Cn(e),null;case 10:return mp(e.type._context),Cn(e),null;case 17:return ei(e.type)&&Gc(),Cn(e),null;case 19:if(Ot(Vt),s=e.memoizedState,s===null)return Cn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Xo(s,!1);else{if(cn!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Kc(t),o!==null){for(e.flags|=128,Xo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return It(Vt,Vt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Jt()>Ao&&(e.flags|=128,i=!0,Xo(s,!1),e.lanes=4194304)}else{if(!i)if(t=Kc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Xo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!kt)return Cn(e),null}else 2*Jt()-s.renderingStartTime>Ao&&n!==1073741824&&(e.flags|=128,i=!0,Xo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Jt(),e.sibling=null,n=Vt.current,It(Vt,i?n&1|2:n&1),e):(Cn(e),null);case 22:case 23:return Lp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?oi&1073741824&&(Cn(e),e.subtreeFlags&6&&(e.flags|=8192)):Cn(e),null;case 24:return null;case 25:return null}throw Error(ge(156,e.tag))}function dS(t,e){switch(fp(e),e.tag){case 1:return ei(e.type)&&Gc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Eo(),Ot(jn),Ot(Fn),yp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return xp(e),null;case 13:if(Ot(Vt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ge(340));So()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ot(Vt),null;case 4:return Eo(),null;case 10:return mp(e.type._context),null;case 22:case 23:return Lp(),null;case 24:return null;default:return null}}var wl=!1,In=!1,hS=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function co(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){$t(t,e,i)}else n.current=null}function Hd(t,e,n){try{n()}catch(i){$t(t,e,i)}}var y0=!1;function pS(t,e){if(Ed=zc,t=jv(),cp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,f=0,h=t,u=null;t:for(;;){for(var p;h!==n||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)u=h,h=p;for(;;){if(h===t)break t;if(u===n&&++c===r&&(a=o),u===s&&++f===i&&(l=o),(p=h.nextSibling)!==null)break;h=u,u=h.parentNode}h=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Td={focusedElem:t,selectionRange:n},zc=!1,Oe=e;Oe!==null;)if(e=Oe,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Oe=t;else for(;Oe!==null;){e=Oe;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var y=_.memoizedProps,v=_.memoizedState,d=e.stateNode,m=d.getSnapshotBeforeUpdate(e.elementType===e.type?y:Li(e.type,y),v);d.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ge(163))}}catch(M){$t(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,Oe=t;break}Oe=e.return}return _=y0,y0=!1,_}function Ta(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Hd(e,n,s)}r=r.next}while(r!==i)}}function bu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Gd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function K_(t){var e=t.alternate;e!==null&&(t.alternate=null,K_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Yi],delete e[Ba],delete e[Rd],delete e[ZM],delete e[QM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Z_(t){return t.tag===5||t.tag===3||t.tag===4}function M0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Z_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Vd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Hc));else if(i!==4&&(t=t.child,t!==null))for(Vd(t,e,n),t=t.sibling;t!==null;)Vd(t,e,n),t=t.sibling}function Wd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Wd(t,e,n),t=t.sibling;t!==null;)Wd(t,e,n),t=t.sibling}var Sn=null,Ii=!1;function gr(t,e,n){for(n=n.child;n!==null;)Q_(t,e,n),n=n.sibling}function Q_(t,e,n){if(qi&&typeof qi.onCommitFiberUnmount=="function")try{qi.onCommitFiberUnmount(xu,n)}catch{}switch(n.tag){case 5:In||co(n,e);case 6:var i=Sn,r=Ii;Sn=null,gr(t,e,n),Sn=i,Ii=r,Sn!==null&&(Ii?(t=Sn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Sn.removeChild(n.stateNode));break;case 18:Sn!==null&&(Ii?(t=Sn,n=n.stateNode,t.nodeType===8?nf(t.parentNode,n):t.nodeType===1&&nf(t,n),Ua(t)):nf(Sn,n.stateNode));break;case 4:i=Sn,r=Ii,Sn=n.stateNode.containerInfo,Ii=!0,gr(t,e,n),Sn=i,Ii=r;break;case 0:case 11:case 14:case 15:if(!In&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Hd(n,e,o),r=r.next}while(r!==i)}gr(t,e,n);break;case 1:if(!In&&(co(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){$t(n,e,a)}gr(t,e,n);break;case 21:gr(t,e,n);break;case 22:n.mode&1?(In=(i=In)||n.memoizedState!==null,gr(t,e,n),In=i):gr(t,e,n);break;default:gr(t,e,n)}}function S0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new hS),e.forEach(function(i){var r=wS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function bi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Sn=a.stateNode,Ii=!1;break e;case 3:Sn=a.stateNode.containerInfo,Ii=!0;break e;case 4:Sn=a.stateNode.containerInfo,Ii=!0;break e}a=a.return}if(Sn===null)throw Error(ge(160));Q_(s,o,r),Sn=null,Ii=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){$t(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)J_(e,t),e=e.sibling}function J_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(bi(e,t),Hi(t),i&4){try{Ta(3,t,t.return),bu(3,t)}catch(y){$t(t,t.return,y)}try{Ta(5,t,t.return)}catch(y){$t(t,t.return,y)}}break;case 1:bi(e,t),Hi(t),i&512&&n!==null&&co(n,n.return);break;case 5:if(bi(e,t),Hi(t),i&512&&n!==null&&co(n,n.return),t.flags&32){var r=t.stateNode;try{La(r,"")}catch(y){$t(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&yv(r,s),pd(a,o);var c=pd(a,s);for(o=0;o<l.length;o+=2){var f=l[o],h=l[o+1];f==="style"?Tv(r,h):f==="dangerouslySetInnerHTML"?wv(r,h):f==="children"?La(r,h):Zh(r,f,h,c)}switch(a){case"input":cd(r,s);break;case"textarea":Mv(r,s);break;case"select":var u=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?ho(r,!!s.multiple,p,!1):u!==!!s.multiple&&(s.defaultValue!=null?ho(r,!!s.multiple,s.defaultValue,!0):ho(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ba]=s}catch(y){$t(t,t.return,y)}}break;case 6:if(bi(e,t),Hi(t),i&4){if(t.stateNode===null)throw Error(ge(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){$t(t,t.return,y)}}break;case 3:if(bi(e,t),Hi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Ua(e.containerInfo)}catch(y){$t(t,t.return,y)}break;case 4:bi(e,t),Hi(t);break;case 13:bi(e,t),Hi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Cp=Jt())),i&4&&S0(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(In=(c=In)||f,bi(e,t),In=c):bi(e,t),Hi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!f&&t.mode&1)for(Oe=t,f=t.child;f!==null;){for(h=Oe=f;Oe!==null;){switch(u=Oe,p=u.child,u.tag){case 0:case 11:case 14:case 15:Ta(4,u,u.return);break;case 1:co(u,u.return);var _=u.stateNode;if(typeof _.componentWillUnmount=="function"){i=u,n=u.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(y){$t(i,n,y)}}break;case 5:co(u,u.return);break;case 22:if(u.memoizedState!==null){E0(h);continue}}p!==null?(p.return=u,Oe=p):E0(h)}f=f.sibling}e:for(f=null,h=t;;){if(h.tag===5){if(f===null){f=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Ev("display",o))}catch(y){$t(t,t.return,y)}}}else if(h.tag===6){if(f===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(y){$t(t,t.return,y)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;f===h&&(f=null),h=h.return}f===h&&(f=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:bi(e,t),Hi(t),i&4&&S0(t);break;case 21:break;default:bi(e,t),Hi(t)}}function Hi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Z_(n)){var i=n;break e}n=n.return}throw Error(ge(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(La(r,""),i.flags&=-33);var s=M0(t);Wd(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=M0(t);Vd(t,a,o);break;default:throw Error(ge(161))}}catch(l){$t(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function mS(t,e,n){Oe=t,j_(t)}function j_(t,e,n){for(var i=(t.mode&1)!==0;Oe!==null;){var r=Oe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||wl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||In;a=wl;var c=In;if(wl=o,(In=l)&&!c)for(Oe=r;Oe!==null;)o=Oe,l=o.child,o.tag===22&&o.memoizedState!==null?T0(r):l!==null?(l.return=o,Oe=l):T0(r);for(;s!==null;)Oe=s,j_(s),s=s.sibling;Oe=r,wl=a,In=c}w0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Oe=s):w0(t)}}function w0(t){for(;Oe!==null;){var e=Oe;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:In||bu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!In)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Li(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&a0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}a0(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var f=c.memoizedState;if(f!==null){var h=f.dehydrated;h!==null&&Ua(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ge(163))}In||e.flags&512&&Gd(e)}catch(u){$t(e,e.return,u)}}if(e===t){Oe=null;break}if(n=e.sibling,n!==null){n.return=e.return,Oe=n;break}Oe=e.return}}function E0(t){for(;Oe!==null;){var e=Oe;if(e===t){Oe=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Oe=n;break}Oe=e.return}}function T0(t){for(;Oe!==null;){var e=Oe;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{bu(4,e)}catch(l){$t(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){$t(e,r,l)}}var s=e.return;try{Gd(e)}catch(l){$t(e,s,l)}break;case 5:var o=e.return;try{Gd(e)}catch(l){$t(e,o,l)}}}catch(l){$t(e,e.return,l)}if(e===t){Oe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Oe=a;break}Oe=e.return}}var gS=Math.ceil,Jc=pr.ReactCurrentDispatcher,bp=pr.ReactCurrentOwner,wi=pr.ReactCurrentBatchConfig,Mt=0,vn=null,nn=null,En=0,oi=0,uo=Jr(0),cn=0,Ya=null,ys=0,Ru=0,Rp=0,Aa=null,Zn=null,Cp=0,Ao=1/0,nr=null,jc=!1,Xd=null,Hr=null,El=!1,Dr=null,eu=0,ba=0,Yd=null,yc=-1,Mc=0;function Vn(){return Mt&6?Jt():yc!==-1?yc:yc=Jt()}function Gr(t){return t.mode&1?Mt&2&&En!==0?En&-En:jM.transition!==null?(Mc===0&&(Mc=Ov()),Mc):(t=Pt,t!==0||(t=window.event,t=t===void 0?16:Wv(t.type)),t):1}function ki(t,e,n,i){if(50<ba)throw ba=0,Yd=null,Error(ge(185));nl(t,n,i),(!(Mt&2)||t!==vn)&&(t===vn&&(!(Mt&2)&&(Ru|=n),cn===4&&Cr(t,En)),ti(t,i),n===1&&Mt===0&&!(e.mode&1)&&(Ao=Jt()+500,Eu&&jr()))}function ti(t,e){var n=t.callbackNode;jy(t,e);var i=Oc(t,t===vn?En:0);if(i===0)n!==null&&Nm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Nm(n),e===1)t.tag===0?JM(A0.bind(null,t)):c_(A0.bind(null,t)),$M(function(){!(Mt&6)&&jr()}),n=null;else{switch(zv(i)){case 1:n=tp;break;case 4:n=Uv;break;case 16:n=Fc;break;case 536870912:n=Fv;break;default:n=Fc}n=ax(n,ex.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function ex(t,e){if(yc=-1,Mc=0,Mt&6)throw Error(ge(327));var n=t.callbackNode;if(_o()&&t.callbackNode!==n)return null;var i=Oc(t,t===vn?En:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=tu(t,i);else{e=i;var r=Mt;Mt|=2;var s=nx();(vn!==t||En!==e)&&(nr=null,Ao=Jt()+500,hs(t,e));do try{xS();break}catch(a){tx(t,a)}while(!0);pp(),Jc.current=s,Mt=r,nn!==null?e=0:(vn=null,En=0,e=cn)}if(e!==0){if(e===2&&(r=xd(t),r!==0&&(i=r,e=qd(t,r))),e===1)throw n=Ya,hs(t,0),Cr(t,i),ti(t,Jt()),n;if(e===6)Cr(t,i);else{if(r=t.current.alternate,!(i&30)&&!vS(r)&&(e=tu(t,i),e===2&&(s=xd(t),s!==0&&(i=s,e=qd(t,s))),e===1))throw n=Ya,hs(t,0),Cr(t,i),ti(t,Jt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ge(345));case 2:cs(t,Zn,nr);break;case 3:if(Cr(t,i),(i&130023424)===i&&(e=Cp+500-Jt(),10<e)){if(Oc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Vn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=bd(cs.bind(null,t,Zn,nr),e);break}cs(t,Zn,nr);break;case 4:if(Cr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-zi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Jt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*gS(i/1960))-i,10<i){t.timeoutHandle=bd(cs.bind(null,t,Zn,nr),i);break}cs(t,Zn,nr);break;case 5:cs(t,Zn,nr);break;default:throw Error(ge(329))}}}return ti(t,Jt()),t.callbackNode===n?ex.bind(null,t):null}function qd(t,e){var n=Aa;return t.current.memoizedState.isDehydrated&&(hs(t,e).flags|=256),t=tu(t,e),t!==2&&(e=Zn,Zn=n,e!==null&&$d(e)),t}function $d(t){Zn===null?Zn=t:Zn.push.apply(Zn,t)}function vS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Bi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Cr(t,e){for(e&=~Rp,e&=~Ru,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-zi(e),i=1<<n;t[n]=-1,e&=~i}}function A0(t){if(Mt&6)throw Error(ge(327));_o();var e=Oc(t,0);if(!(e&1))return ti(t,Jt()),null;var n=tu(t,e);if(t.tag!==0&&n===2){var i=xd(t);i!==0&&(e=i,n=qd(t,i))}if(n===1)throw n=Ya,hs(t,0),Cr(t,e),ti(t,Jt()),n;if(n===6)throw Error(ge(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,cs(t,Zn,nr),ti(t,Jt()),null}function Pp(t,e){var n=Mt;Mt|=1;try{return t(e)}finally{Mt=n,Mt===0&&(Ao=Jt()+500,Eu&&jr())}}function Ms(t){Dr!==null&&Dr.tag===0&&!(Mt&6)&&_o();var e=Mt;Mt|=1;var n=wi.transition,i=Pt;try{if(wi.transition=null,Pt=1,t)return t()}finally{Pt=i,wi.transition=n,Mt=e,!(Mt&6)&&jr()}}function Lp(){oi=uo.current,Ot(uo)}function hs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,qM(n)),nn!==null)for(n=nn.return;n!==null;){var i=n;switch(fp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Gc();break;case 3:Eo(),Ot(jn),Ot(Fn),yp();break;case 5:xp(i);break;case 4:Eo();break;case 13:Ot(Vt);break;case 19:Ot(Vt);break;case 10:mp(i.type._context);break;case 22:case 23:Lp()}n=n.return}if(vn=t,nn=t=Vr(t.current,null),En=oi=e,cn=0,Ya=null,Rp=Ru=ys=0,Zn=Aa=null,fs!==null){for(e=0;e<fs.length;e++)if(n=fs[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}fs=null}return t}function tx(t,e){do{var n=nn;try{if(pp(),vc.current=Qc,Zc){for(var i=Xt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Zc=!1}if(xs=0,gn=an=Xt=null,Ea=!1,Va=0,bp.current=null,n===null||n.return===null){cn=1,Ya=e,nn=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=En,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,f=a,h=f.tag;if(!(f.mode&1)&&(h===0||h===11||h===15)){var u=f.alternate;u?(f.updateQueue=u.updateQueue,f.memoizedState=u.memoizedState,f.lanes=u.lanes):(f.updateQueue=null,f.memoizedState=null)}var p=h0(o);if(p!==null){p.flags&=-257,p0(p,o,a,s,e),p.mode&1&&d0(s,c,e),e=p,l=c;var _=e.updateQueue;if(_===null){var y=new Set;y.add(l),e.updateQueue=y}else _.add(l);break e}else{if(!(e&1)){d0(s,c,e),Dp();break e}l=Error(ge(426))}}else if(kt&&a.mode&1){var v=h0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),p0(v,o,a,s,e),dp(To(l,a));break e}}s=l=To(l,a),cn!==4&&(cn=2),Aa===null?Aa=[s]:Aa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=z_(s,l,e);o0(s,d);break e;case 1:a=l;var m=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Hr===null||!Hr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=k_(s,a,e);o0(s,M);break e}}s=s.return}while(s!==null)}rx(n)}catch(w){e=w,nn===n&&n!==null&&(nn=n=n.return);continue}break}while(!0)}function nx(){var t=Jc.current;return Jc.current=Qc,t===null?Qc:t}function Dp(){(cn===0||cn===3||cn===2)&&(cn=4),vn===null||!(ys&268435455)&&!(Ru&268435455)||Cr(vn,En)}function tu(t,e){var n=Mt;Mt|=2;var i=nx();(vn!==t||En!==e)&&(nr=null,hs(t,e));do try{_S();break}catch(r){tx(t,r)}while(!0);if(pp(),Mt=n,Jc.current=i,nn!==null)throw Error(ge(261));return vn=null,En=0,cn}function _S(){for(;nn!==null;)ix(nn)}function xS(){for(;nn!==null&&!Wy();)ix(nn)}function ix(t){var e=ox(t.alternate,t,oi);t.memoizedProps=t.pendingProps,e===null?rx(t):nn=e,bp.current=null}function rx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=dS(n,e),n!==null){n.flags&=32767,nn=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{cn=6,nn=null;return}}else if(n=fS(n,e,oi),n!==null){nn=n;return}if(e=e.sibling,e!==null){nn=e;return}nn=e=t}while(e!==null);cn===0&&(cn=5)}function cs(t,e,n){var i=Pt,r=wi.transition;try{wi.transition=null,Pt=1,yS(t,e,n,i)}finally{wi.transition=r,Pt=i}return null}function yS(t,e,n,i){do _o();while(Dr!==null);if(Mt&6)throw Error(ge(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ge(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(eM(t,s),t===vn&&(nn=vn=null,En=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||El||(El=!0,ax(Fc,function(){return _o(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=wi.transition,wi.transition=null;var o=Pt;Pt=1;var a=Mt;Mt|=4,bp.current=null,pS(t,n),J_(n,t),BM(Td),zc=!!Ed,Td=Ed=null,t.current=n,mS(n),Xy(),Mt=a,Pt=o,wi.transition=s}else t.current=n;if(El&&(El=!1,Dr=t,eu=r),s=t.pendingLanes,s===0&&(Hr=null),$y(n.stateNode),ti(t,Jt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(jc)throw jc=!1,t=Xd,Xd=null,t;return eu&1&&t.tag!==0&&_o(),s=t.pendingLanes,s&1?t===Yd?ba++:(ba=0,Yd=t):ba=0,jr(),null}function _o(){if(Dr!==null){var t=zv(eu),e=wi.transition,n=Pt;try{if(wi.transition=null,Pt=16>t?16:t,Dr===null)var i=!1;else{if(t=Dr,Dr=null,eu=0,Mt&6)throw Error(ge(331));var r=Mt;for(Mt|=4,Oe=t.current;Oe!==null;){var s=Oe,o=s.child;if(Oe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Oe=c;Oe!==null;){var f=Oe;switch(f.tag){case 0:case 11:case 15:Ta(8,f,s)}var h=f.child;if(h!==null)h.return=f,Oe=h;else for(;Oe!==null;){f=Oe;var u=f.sibling,p=f.return;if(K_(f),f===c){Oe=null;break}if(u!==null){u.return=p,Oe=u;break}Oe=p}}}var _=s.alternate;if(_!==null){var y=_.child;if(y!==null){_.child=null;do{var v=y.sibling;y.sibling=null,y=v}while(y!==null)}}Oe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Oe=o;else e:for(;Oe!==null;){if(s=Oe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ta(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Oe=d;break e}Oe=s.return}}var m=t.current;for(Oe=m;Oe!==null;){o=Oe;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,Oe=x;else e:for(o=m;Oe!==null;){if(a=Oe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:bu(9,a)}}catch(w){$t(a,a.return,w)}if(a===o){Oe=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Oe=M;break e}Oe=a.return}}if(Mt=r,jr(),qi&&typeof qi.onPostCommitFiberRoot=="function")try{qi.onPostCommitFiberRoot(xu,t)}catch{}i=!0}return i}finally{Pt=n,wi.transition=e}}return!1}function b0(t,e,n){e=To(n,e),e=z_(t,e,1),t=Br(t,e,1),e=Vn(),t!==null&&(nl(t,1,e),ti(t,e))}function $t(t,e,n){if(t.tag===3)b0(t,t,n);else for(;e!==null;){if(e.tag===3){b0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Hr===null||!Hr.has(i))){t=To(n,t),t=k_(e,t,1),e=Br(e,t,1),t=Vn(),e!==null&&(nl(e,1,t),ti(e,t));break}}e=e.return}}function MS(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Vn(),t.pingedLanes|=t.suspendedLanes&n,vn===t&&(En&n)===n&&(cn===4||cn===3&&(En&130023424)===En&&500>Jt()-Cp?hs(t,0):Rp|=n),ti(t,e)}function sx(t,e){e===0&&(t.mode&1?(e=pl,pl<<=1,!(pl&130023424)&&(pl=4194304)):e=1);var n=Vn();t=dr(t,e),t!==null&&(nl(t,e,n),ti(t,n))}function SS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),sx(t,n)}function wS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ge(314))}i!==null&&i.delete(e),sx(t,n)}var ox;ox=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||jn.current)Qn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Qn=!1,uS(t,e,n);Qn=!!(t.flags&131072)}else Qn=!1,kt&&e.flags&1048576&&u_(e,Xc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;xc(t,e),t=e.pendingProps;var r=Mo(e,Fn.current);vo(e,n),r=Sp(null,e,i,t,r,n);var s=wp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ei(i)?(s=!0,Vc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,vp(e),r.updater=Au,e.stateNode=r,r._reactInternals=e,Nd(e,i,t,n),e=Od(null,e,i,!0,s,n)):(e.tag=0,kt&&s&&up(e),Hn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(xc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=TS(i),t=Li(i,t),r){case 0:e=Fd(null,e,i,t,n);break e;case 1:e=v0(null,e,i,t,n);break e;case 11:e=m0(null,e,i,t,n);break e;case 14:e=g0(null,e,i,Li(i.type,t),n);break e}throw Error(ge(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Li(i,r),Fd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Li(i,r),v0(t,e,i,r,n);case 3:e:{if(V_(e),t===null)throw Error(ge(387));i=e.pendingProps,s=e.memoizedState,r=s.element,g_(t,e),$c(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=To(Error(ge(423)),e),e=_0(t,e,i,n,r);break e}else if(i!==r){r=To(Error(ge(424)),e),e=_0(t,e,i,n,r);break e}else for(ci=kr(e.stateNode.containerInfo.firstChild),ui=e,kt=!0,Ni=null,n=p_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(So(),i===r){e=hr(t,e,n);break e}Hn(t,e,i,n)}e=e.child}return e;case 5:return v_(e),t===null&&Ld(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Ad(i,r)?o=null:s!==null&&Ad(i,s)&&(e.flags|=32),G_(t,e),Hn(t,e,o,n),e.child;case 6:return t===null&&Ld(e),null;case 13:return W_(t,e,n);case 4:return _p(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=wo(e,null,i,n):Hn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Li(i,r),m0(t,e,i,r,n);case 7:return Hn(t,e,e.pendingProps,n),e.child;case 8:return Hn(t,e,e.pendingProps.children,n),e.child;case 12:return Hn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,It(Yc,i._currentValue),i._currentValue=o,s!==null)if(Bi(s.value,o)){if(s.children===r.children&&!jn.current){e=hr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ar(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var f=c.pending;f===null?l.next=l:(l.next=f.next,f.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Dd(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ge(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Dd(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Hn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,vo(e,n),r=Ei(r),i=i(r),e.flags|=1,Hn(t,e,i,n),e.child;case 14:return i=e.type,r=Li(i,e.pendingProps),r=Li(i.type,r),g0(t,e,i,r,n);case 15:return B_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Li(i,r),xc(t,e),e.tag=1,ei(i)?(t=!0,Vc(e)):t=!1,vo(e,n),O_(e,i,r),Nd(e,i,r,n),Od(null,e,i,!0,t,n);case 19:return X_(t,e,n);case 22:return H_(t,e,n)}throw Error(ge(156,e.tag))};function ax(t,e){return Nv(t,e)}function ES(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mi(t,e,n,i){return new ES(t,e,n,i)}function Ip(t){return t=t.prototype,!(!t||!t.isReactComponent)}function TS(t){if(typeof t=="function")return Ip(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Jh)return 11;if(t===jh)return 14}return 2}function Vr(t,e){var n=t.alternate;return n===null?(n=Mi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Sc(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Ip(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case eo:return ps(n.children,r,s,e);case Qh:o=8,r|=8;break;case rd:return t=Mi(12,n,e,r|2),t.elementType=rd,t.lanes=s,t;case sd:return t=Mi(13,n,e,r),t.elementType=sd,t.lanes=s,t;case od:return t=Mi(19,n,e,r),t.elementType=od,t.lanes=s,t;case vv:return Cu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case mv:o=10;break e;case gv:o=9;break e;case Jh:o=11;break e;case jh:o=14;break e;case Er:o=16,i=null;break e}throw Error(ge(130,t==null?t:typeof t,""))}return e=Mi(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ps(t,e,n,i){return t=Mi(7,t,i,e),t.lanes=n,t}function Cu(t,e,n,i){return t=Mi(22,t,i,e),t.elementType=vv,t.lanes=n,t.stateNode={isHidden:!1},t}function ff(t,e,n){return t=Mi(6,t,null,e),t.lanes=n,t}function df(t,e,n){return e=Mi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function AS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Xu(0),this.expirationTimes=Xu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Np(t,e,n,i,r,s,o,a,l){return t=new AS(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Mi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},vp(s),t}function bS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:js,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function lx(t){if(!t)return Xr;t=t._reactInternals;e:{if(bs(t)!==t||t.tag!==1)throw Error(ge(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ei(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ge(171))}if(t.tag===1){var n=t.type;if(ei(n))return l_(t,n,e)}return e}function cx(t,e,n,i,r,s,o,a,l){return t=Np(n,i,!0,t,r,s,o,a,l),t.context=lx(null),n=t.current,i=Vn(),r=Gr(n),s=ar(i,r),s.callback=e??null,Br(n,s,r),t.current.lanes=r,nl(t,r,i),ti(t,i),t}function Pu(t,e,n,i){var r=e.current,s=Vn(),o=Gr(r);return n=lx(n),e.context===null?e.context=n:e.pendingContext=n,e=ar(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Br(r,e,o),t!==null&&(ki(t,r,o,s),gc(t,r,o)),o}function nu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function R0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Up(t,e){R0(t,e),(t=t.alternate)&&R0(t,e)}function RS(){return null}var ux=typeof reportError=="function"?reportError:function(t){console.error(t)};function Fp(t){this._internalRoot=t}Lu.prototype.render=Fp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ge(409));Pu(t,e,null,null)};Lu.prototype.unmount=Fp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ms(function(){Pu(null,t,null,null)}),e[fr]=null}};function Lu(t){this._internalRoot=t}Lu.prototype.unstable_scheduleHydration=function(t){if(t){var e=Hv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Rr.length&&e!==0&&e<Rr[n].priority;n++);Rr.splice(n,0,t),n===0&&Vv(t)}};function Op(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Du(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function C0(){}function CS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=nu(o);s.call(c)}}var o=cx(e,i,t,0,null,!1,!1,"",C0);return t._reactRootContainer=o,t[fr]=o.current,za(t.nodeType===8?t.parentNode:t),Ms(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=nu(l);a.call(c)}}var l=Np(t,0,!1,null,null,!1,!1,"",C0);return t._reactRootContainer=l,t[fr]=l.current,za(t.nodeType===8?t.parentNode:t),Ms(function(){Pu(e,l,n,i)}),l}function Iu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=nu(o);a.call(l)}}Pu(e,o,t,r)}else o=CS(n,e,t,r,i);return nu(o)}kv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=da(e.pendingLanes);n!==0&&(np(e,n|1),ti(e,Jt()),!(Mt&6)&&(Ao=Jt()+500,jr()))}break;case 13:Ms(function(){var i=dr(t,1);if(i!==null){var r=Vn();ki(i,t,1,r)}}),Up(t,1)}};ip=function(t){if(t.tag===13){var e=dr(t,134217728);if(e!==null){var n=Vn();ki(e,t,134217728,n)}Up(t,134217728)}};Bv=function(t){if(t.tag===13){var e=Gr(t),n=dr(t,e);if(n!==null){var i=Vn();ki(n,t,e,i)}Up(t,e)}};Hv=function(){return Pt};Gv=function(t,e){var n=Pt;try{return Pt=t,e()}finally{Pt=n}};gd=function(t,e,n){switch(e){case"input":if(cd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=wu(i);if(!r)throw Error(ge(90));xv(i),cd(i,r)}}}break;case"textarea":Mv(t,n);break;case"select":e=n.value,e!=null&&ho(t,!!n.multiple,e,!1)}};Rv=Pp;Cv=Ms;var PS={usingClientEntryPoint:!1,Events:[rl,ro,wu,Av,bv,Pp]},Yo={findFiberByHostInstance:us,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},LS={bundleType:Yo.bundleType,version:Yo.version,rendererPackageName:Yo.rendererPackageName,rendererConfig:Yo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:pr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Dv(t),t===null?null:t.stateNode},findFiberByHostInstance:Yo.findFiberByHostInstance||RS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Tl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Tl.isDisabled&&Tl.supportsFiber)try{xu=Tl.inject(LS),qi=Tl}catch{}}di.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=PS;di.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Op(e))throw Error(ge(200));return bS(t,e,null,n)};di.createRoot=function(t,e){if(!Op(t))throw Error(ge(299));var n=!1,i="",r=ux;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Np(t,1,!1,null,null,n,!1,i,r),t[fr]=e.current,za(t.nodeType===8?t.parentNode:t),new Fp(e)};di.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ge(188)):(t=Object.keys(t).join(","),Error(ge(268,t)));return t=Dv(e),t=t===null?null:t.stateNode,t};di.flushSync=function(t){return Ms(t)};di.hydrate=function(t,e,n){if(!Du(e))throw Error(ge(200));return Iu(null,t,e,!0,n)};di.hydrateRoot=function(t,e,n){if(!Op(t))throw Error(ge(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=ux;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=cx(e,null,t,1,n??null,r,!1,s,o),t[fr]=e.current,za(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Lu(e)};di.render=function(t,e,n){if(!Du(e))throw Error(ge(200));return Iu(null,t,e,!1,n)};di.unmountComponentAtNode=function(t){if(!Du(t))throw Error(ge(40));return t._reactRootContainer?(Ms(function(){Iu(null,null,t,!1,function(){t._reactRootContainer=null,t[fr]=null})}),!0):!1};di.unstable_batchedUpdates=Pp;di.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Du(n))throw Error(ge(200));if(t==null||t._reactInternals===void 0)throw Error(ge(38));return Iu(t,e,n,!1,i)};di.version="18.3.1-next-f1338f8080-20240426";function fx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(fx)}catch(t){console.error(t)}}fx(),fv.exports=di;var DS=fv.exports,dx,P0=DS;dx=P0.createRoot,P0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zp="187",IS=0,L0=1,NS=2,wc=1,hx=2,pa=3,Ss=0,Nn=1,xi=2,ms=0,Ra=1,Yr=2,D0=3,I0=4,US=5,Qs=100,FS=101,OS=102,zS=103,kS=104,BS=200,HS=201,GS=202,VS=203,px=204,mx=205,WS=206,XS=207,YS=208,qS=209,$S=210,KS=211,ZS=212,QS=213,JS=214,Kd=0,Zd=1,Qd=2,qa=3,Jd=4,jd=5,eh=6,th=7,gx=0,jS=1,e1=2,lr=0,kp=1,Bp=2,Hp=3,Nu=4,Gp=5,Vp=6,Wp=7,vx=300,bo=301,$a=302,hf=303,pf=304,ws=1e3,or=1001,nh=1002,wn=1003,t1=1004,Al=1005,Jn=1006,mf=1007,Ir=1008,li=1009,_x=1010,xx=1011,Ka=1012,Xp=1013,Ki=1014,Ui=1015,Wn=1016,Yp=1017,qp=1018,Ro=1020,yx=35902,Mx=35899,Sx=1021,wx=1022,Fi=1023,qr=1026,Nr=1027,$p=1028,Kp=1029,Es=1030,Zp=1031,Qp=1033,Ec=33776,Tc=33777,Ac=33778,bc=33779,ih=35840,rh=35841,sh=35842,oh=35843,ah=36196,lh=37492,ch=37496,uh=37488,fh=37489,iu=37490,dh=37491,hh=37808,ph=37809,mh=37810,gh=37811,vh=37812,_h=37813,xh=37814,yh=37815,Mh=37816,Sh=37817,wh=37818,Eh=37819,Th=37820,Ah=37821,bh=36492,Rh=36494,Ch=36495,Ph=36283,Lh=36284,ru=36285,Dh=36286,n1=3200,Ih=0,i1=1,Pr="",$n="srgb",su="srgb-linear",ou="linear",At="srgb",gf=7680,r1=519,s1=512,o1=513,a1=514,Ex=515,l1=516,c1=517,Tx=518,Ax=519,bx=35044,Rc=35048,N0="300 es",Oi=2e3,Za=2001;function u1(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function au(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function f1(){const t=au("canvas");return t.style.display="block",t}const U0={};function lu(...t){const e="THREE."+t.shift();console.log(e,...t)}function Rx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Je(...t){t=Rx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function yt(...t){t=Rx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Cc(...t){const e=t.join(" ");e in U0||(U0[e]=!0,Je(...t))}function d1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const h1={[Kd]:Kd,[Qd]:eh,[Jd]:Jd,[qa]:jd,[Zd]:Zd,[eh]:Qd,[th]:th,[jd]:qa};class Rs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vf=Math.PI/180,Nh=180/Math.PI;function Cs(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[t&255]+Pn[t>>8&255]+Pn[t>>16&255]+Pn[t>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[n&63|128]+Pn[n>>8&255]+"-"+Pn[n>>16&255]+Pn[n>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function gt(t,e,n){return Math.max(e,Math.min(n,t))}function p1(t,e){return(t%e+e)%e}function _f(t,e,n){return(1-n)*t+n*e}function m1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Uu(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cx(t,e){if(e.constructor===Float32Array)return t;const n=Uu(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Px(t,e){if(e.constructor===Float32Array)return t;const n=Uu(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const gm=class gm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=gt(this.x,e.x,n.x),this.y=gt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=gt(this.x,e,n),this.y=gt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gm.prototype.isVector2=!0;let He=gm;class Ps{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],f=i[r+2],h=i[r+3],u=s[o+0],p=s[o+1],_=s[o+2],y=s[o+3];if(h!==y||l!==u||c!==p||f!==_){let v=l*u+c*p+f*_+h*y;v<0&&(u=-u,p=-p,_=-_,y=-y,v=-v);let d=1-a;if(v<.9995){const m=Math.acos(v),x=Math.sin(m);d=Math.sin(d*m)/x,a=Math.sin(a*m)/x,l=l*d+u*a,c=c*d+p*a,f=f*d+_*a,h=h*d+y*a}else{l=l*d+u*a,c=c*d+p*a,f=f*d+_*a,h=h*d+y*a;const m=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=m,c*=m,f*=m,h*=m}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],f=i[r+3],h=s[o],u=s[o+1],p=s[o+2],_=s[o+3];return e[n]=a*_+f*h+l*p-c*u,e[n+1]=l*_+f*u+c*h-a*p,e[n+2]=c*_+f*p+a*u-l*h,e[n+3]=f*_-a*h-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(r/2),h=a(s/2),u=l(i/2),p=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=u*f*h+c*p*_,this._y=c*p*h-u*f*_,this._z=c*f*_+u*p*h,this._w=c*f*h-u*p*_;break;case"YXZ":this._x=u*f*h+c*p*_,this._y=c*p*h-u*f*_,this._z=c*f*_-u*p*h,this._w=c*f*h+u*p*_;break;case"ZXY":this._x=u*f*h-c*p*_,this._y=c*p*h+u*f*_,this._z=c*f*_+u*p*h,this._w=c*f*h-u*p*_;break;case"ZYX":this._x=u*f*h-c*p*_,this._y=c*p*h+u*f*_,this._z=c*f*_-u*p*h,this._w=c*f*h+u*p*_;break;case"YZX":this._x=u*f*h+c*p*_,this._y=c*p*h+u*f*_,this._z=c*f*_-u*p*h,this._w=c*f*h-u*p*_;break;case"XZY":this._x=u*f*h-c*p*_,this._y=c*p*h-u*f*_,this._z=c*f*_+u*p*h,this._w=c*f*h+u*p*_;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],f=n[6],h=n[10],u=i+a+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(f-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+o*a+r*c-s*l,this._y=r*f+o*l+s*a-i*c,this._z=s*f+o*c+i*l-r*a,this._w=o*f-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vm=class vm{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(F0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(F0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),f=2*(a*n-s*r),h=2*(s*i-o*n);return this.x=n+l*c+o*h-a*f,this.y=i+l*f+a*c-s*h,this.z=r+l*h+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=gt(this.x,e.x,n.x),this.y=gt(this.y,e.y,n.y),this.z=gt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=gt(this.x,e,n),this.y=gt(this.y,e,n),this.z=gt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xf.copy(this).projectOnVector(e),this.sub(xf)}reflect(e){return this.sub(xf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vm.prototype.isVector3=!0;let X=vm;const xf=new X,F0=new Ps,_m=class _m{constructor(e,n,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],p=i[5],_=i[8],y=r[0],v=r[3],d=r[6],m=r[1],x=r[4],M=r[7],w=r[2],E=r[5],g=r[8];return s[0]=o*y+a*m+l*w,s[3]=o*v+a*x+l*E,s[6]=o*d+a*M+l*g,s[1]=c*y+f*m+h*w,s[4]=c*v+f*x+h*E,s[7]=c*d+f*M+h*g,s[2]=u*y+p*m+_*w,s[5]=u*v+p*x+_*E,s[8]=u*d+p*M+_*g,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return n*o*f-n*a*c-i*s*f+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,u=a*l-f*s,p=c*s-o*l,_=n*h+i*u+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=h*y,e[1]=(r*c-f*i)*y,e[2]=(a*i-r*o)*y,e[3]=u*y,e[4]=(f*n-r*l)*y,e[5]=(r*s-a*n)*y,e[6]=p*y,e[7]=(i*l-c*n)*y,e[8]=(o*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return Cc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yf.makeScale(e,n)),this}rotate(e){return Cc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yf.makeRotation(-e)),this}translate(e,n){return Cc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_m.prototype.isMatrix3=!0;let nt=_m;const yf=new nt,O0=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),z0=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g1(){const t={enabled:!0,workingColorSpace:su,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===At&&(r.r=cr(r.r),r.g=cr(r.g),r.b=cr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(r.r=xo(r.r),r.g=xo(r.g),r.b=xo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pr?ou:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[su]:{primaries:e,whitePoint:i,transfer:ou,toXYZ:O0,fromXYZ:z0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:e,whitePoint:i,transfer:At,toXYZ:O0,fromXYZ:z0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),t}const mt=g1();function cr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function xo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Is;class v1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Is===void 0&&(Is=au("canvas")),Is.width=e.width,Is.height=e.height;const r=Is.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Is}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=au("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=cr(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(cr(n[i]/255)*255):n[i]=cr(n[i]);return{data:n,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _1=0;class Jp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Mf(r[o].image)):s.push(Mf(r[o]))}else s=Mf(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Mf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?v1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let x1=0;const Sf=new X;class Un extends Rs{constructor(e=Un.DEFAULT_IMAGE,n=Un.DEFAULT_MAPPING,i=or,r=or,s=Jn,o=Ir,a=Fi,l=li,c=Un.DEFAULT_ANISOTROPY,f=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Cs(),this.name="",this.source=new Jp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sf).x}get height(){return this.source.getSize(Sf).y}get depth(){return this.source.getSize(Sf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Je(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Je(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ws:e.x=e.x-Math.floor(e.x);break;case or:e.x=e.x<0?0:1;break;case nh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ws:e.y=e.y-Math.floor(e.y);break;case or:e.y=e.y<0?0:1;break;case nh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=vx;Un.DEFAULT_ANISOTROPY=1;const xm=class xm{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],p=l[5],_=l[9],y=l[2],v=l[6],d=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-y)<.01&&Math.abs(_-v)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+y)<.1&&Math.abs(_+v)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(c+1)/2,M=(p+1)/2,w=(d+1)/2,E=(f+u)/4,g=(h+y)/4,S=(_+v)/4;return x>M&&x>w?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=E/i,s=g/i):M>w?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=g/s,r=S/s),this.set(i,r,s,n),this}let m=Math.sqrt((v-_)*(v-_)+(h-y)*(h-y)+(u-f)*(u-f));return Math.abs(m)<.001&&(m=1),this.x=(v-_)/m,this.y=(h-y)/m,this.z=(u-f)/m,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=gt(this.x,e.x,n.x),this.y=gt(this.y,e.y,n.y),this.z=gt(this.z,e.z,n.z),this.w=gt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=gt(this.x,e,n),this.y=gt(this.y,e,n),this.z=gt(this.z,e,n),this.w=gt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xm.prototype.isVector4=!0;let Wt=xm;class y1 extends Rs{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Wt(0,0,e,n),this.scissorTest=!1,this.viewport=new Wt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Un({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Jp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends y1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Lx extends Un{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class M1 extends Un{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const vu=class vu{constructor(e,n,i,r,s,o,a,l,c,f,h,u,p,_,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,f,h,u,p,_,y,v)}set(e,n,i,r,s,o,a,l,c,f,h,u,p,_,y,v){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=f,d[10]=h,d[14]=u,d[3]=p,d[7]=_,d[11]=y,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ns.setFromMatrixColumn(e,0).length(),s=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=o*f,p=o*h,_=a*f,y=a*h;n[0]=l*f,n[4]=-l*h,n[8]=c,n[1]=p+_*c,n[5]=u-y*c,n[9]=-a*l,n[2]=y-u*c,n[6]=_+p*c,n[10]=o*l}else if(e.order==="YXZ"){const u=l*f,p=l*h,_=c*f,y=c*h;n[0]=u+y*a,n[4]=_*a-p,n[8]=o*c,n[1]=o*h,n[5]=o*f,n[9]=-a,n[2]=p*a-_,n[6]=y+u*a,n[10]=o*l}else if(e.order==="ZXY"){const u=l*f,p=l*h,_=c*f,y=c*h;n[0]=u-y*a,n[4]=-o*h,n[8]=_+p*a,n[1]=p+_*a,n[5]=o*f,n[9]=y-u*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const u=o*f,p=o*h,_=a*f,y=a*h;n[0]=l*f,n[4]=_*c-p,n[8]=u*c+y,n[1]=l*h,n[5]=y*c+u,n[9]=p*c-_,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,_=a*l,y=a*c;n[0]=l*f,n[4]=y-u*h,n[8]=_*h+p,n[1]=h,n[5]=o*f,n[9]=-a*f,n[2]=-c*f,n[6]=p*h+_,n[10]=u-y*h}else if(e.order==="XZY"){const u=o*l,p=o*c,_=a*l,y=a*c;n[0]=l*f,n[4]=-h,n[8]=c*f,n[1]=u*h+y,n[5]=o*f,n[9]=p*h-_,n[2]=_*h-p,n[6]=a*f,n[10]=y*h+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S1,e,w1)}lookAt(e,n,i){const r=this.elements;return ri.subVectors(e,n),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),vr.crossVectors(i,ri),vr.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),vr.crossVectors(i,ri)),vr.normalize(),bl.crossVectors(ri,vr),r[0]=vr.x,r[4]=bl.x,r[8]=ri.x,r[1]=vr.y,r[5]=bl.y,r[9]=ri.y,r[2]=vr.z,r[6]=bl.z,r[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],p=i[13],_=i[2],y=i[6],v=i[10],d=i[14],m=i[3],x=i[7],M=i[11],w=i[15],E=r[0],g=r[4],S=r[8],R=r[12],b=r[1],N=r[5],z=r[9],O=r[13],L=r[2],Y=r[6],V=r[10],k=r[14],G=r[3],D=r[7],K=r[11],te=r[15];return s[0]=o*E+a*b+l*L+c*G,s[4]=o*g+a*N+l*Y+c*D,s[8]=o*S+a*z+l*V+c*K,s[12]=o*R+a*O+l*k+c*te,s[1]=f*E+h*b+u*L+p*G,s[5]=f*g+h*N+u*Y+p*D,s[9]=f*S+h*z+u*V+p*K,s[13]=f*R+h*O+u*k+p*te,s[2]=_*E+y*b+v*L+d*G,s[6]=_*g+y*N+v*Y+d*D,s[10]=_*S+y*z+v*V+d*K,s[14]=_*R+y*O+v*k+d*te,s[3]=m*E+x*b+M*L+w*G,s[7]=m*g+x*N+M*Y+w*D,s[11]=m*S+x*z+M*V+w*K,s[15]=m*R+x*O+M*k+w*te,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],p=e[14],_=e[3],y=e[7],v=e[11],d=e[15],m=l*p-c*u,x=a*p-c*h,M=a*u-l*h,w=o*p-c*f,E=o*u-l*f,g=o*h-a*f;return n*(y*m-v*x+d*M)-i*(_*m-v*w+d*E)+r*(_*x-y*w+d*g)-s*(_*M-y*E+v*g)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return n*(o*f-a*c)-i*(s*f-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],p=e[11],_=e[12],y=e[13],v=e[14],d=e[15],m=n*a-i*o,x=n*l-r*o,M=n*c-s*o,w=i*l-r*a,E=i*c-s*a,g=r*c-s*l,S=f*y-h*_,R=f*v-u*_,b=f*d-p*_,N=h*v-u*y,z=h*d-p*y,O=u*d-p*v,L=m*O-x*z+M*N+w*b-E*R+g*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Y=1/L;return e[0]=(a*O-l*z+c*N)*Y,e[1]=(r*z-i*O-s*N)*Y,e[2]=(y*g-v*E+d*w)*Y,e[3]=(u*E-h*g-p*w)*Y,e[4]=(l*b-o*O-c*R)*Y,e[5]=(n*O-r*b+s*R)*Y,e[6]=(v*M-_*g-d*x)*Y,e[7]=(f*g-u*M+p*x)*Y,e[8]=(o*z-a*b+c*S)*Y,e[9]=(i*b-n*z-s*S)*Y,e[10]=(_*E-y*M+d*m)*Y,e[11]=(h*M-f*E-p*m)*Y,e[12]=(a*R-o*N-l*S)*Y,e[13]=(n*N-i*R+r*S)*Y,e[14]=(y*x-_*w-v*m)*Y,e[15]=(f*w-h*x+u*m)*Y,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+i,f*l-r*o,0,c*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,f=o+o,h=a+a,u=s*c,p=s*f,_=s*h,y=o*f,v=o*h,d=a*h,m=l*c,x=l*f,M=l*h,w=i.x,E=i.y,g=i.z;return r[0]=(1-(y+d))*w,r[1]=(p+M)*w,r[2]=(_-x)*w,r[3]=0,r[4]=(p-M)*E,r[5]=(1-(u+d))*E,r[6]=(v+m)*E,r[7]=0,r[8]=(_+x)*g,r[9]=(v-m)*g,r[10]=(1-(u+y))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Ns.set(r[0],r[1],r[2]).length();const a=Ns.set(r[4],r[5],r[6]).length(),l=Ns.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ri.copy(this);const c=1/o,f=1/a,h=1/l;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=f,Ri.elements[5]*=f,Ri.elements[6]*=f,Ri.elements[8]*=h,Ri.elements[9]*=h,Ri.elements[10]*=h,n.setFromRotationMatrix(Ri),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Oi,l=!1){const c=this.elements,f=2*s/(n-e),h=2*s/(i-r),u=(n+e)/(n-e),p=(i+r)/(i-r);let _,y;if(l)_=s/(o-s),y=o*s/(o-s);else if(a===Oi)_=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Za)_=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Oi,l=!1){const c=this.elements,f=2/(n-e),h=2/(i-r),u=-(n+e)/(n-e),p=-(i+r)/(i-r);let _,y;if(l)_=1/(o-s),y=o/(o-s);else if(a===Oi)_=-2/(o-s),y=-(o+s)/(o-s);else if(a===Za)_=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};vu.prototype.isMatrix4=!0;let Et=vu;const Ns=new X,Ri=new Et,S1=new X(0,0,0),w1=new X(1,1,1),vr=new X,bl=new X,ri=new X,k0=new Et,B0=new Ps;class $r{constructor(e=0,n=0,i=0,r=$r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],f=r[9],h=r[2],u=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return k0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(k0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return B0.setFromEuler(this),this.setFromQuaternion(B0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$r.DEFAULT_ORDER="XYZ";class jp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let E1=0;const H0=new X,Us=new Ps,Qi=new Et,Rl=new X,qo=new X,T1=new X,A1=new Ps,G0=new X(1,0,0),V0=new X(0,1,0),W0=new X(0,0,1),X0={type:"added"},b1={type:"removed"},Fs={type:"childadded",child:null},wf={type:"childremoved",child:null};class rn extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new X,n=new $r,i=new Ps,r=new X(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new nt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Us.setFromAxisAngle(e,n),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,n){return Us.setFromAxisAngle(e,n),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(G0,e)}rotateY(e){return this.rotateOnAxis(V0,e)}rotateZ(e){return this.rotateOnAxis(W0,e)}translateOnAxis(e,n){return H0.copy(e).applyQuaternion(this.quaternion),this.position.add(H0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(G0,e)}translateY(e){return this.translateOnAxis(V0,e)}translateZ(e){return this.translateOnAxis(W0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Rl.copy(e):Rl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(qo,Rl,this.up):Qi.lookAt(Rl,qo,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),Us.setFromRotationMatrix(Qi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(X0),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(b1),wf.child=e,this.dispatchEvent(wf),wf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(X0),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,e,T1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,A1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}rn.DEFAULT_UP=new X(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ln extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const R1={type:"move"};class Ef{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const v=n.getJointPose(y,i),d=this._getHandJoint(c,y);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new ln;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Dx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},Cl={h:0,s:0,l:0};function Tf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ge{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=mt.workingColorSpace){return this.r=e,this.g=n,this.b=i,mt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=mt.workingColorSpace){if(e=p1(e,1),n=gt(n,0,1),i=gt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Tf(o,s,e+1/3),this.g=Tf(o,s,e),this.b=Tf(o,s,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,n=$n){function i(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=$n){const i=Dx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return mt.workingToColorSpace(Ln.copy(this),e),Math.round(gt(Ln.r*255,0,255))*65536+Math.round(gt(Ln.g*255,0,255))*256+Math.round(gt(Ln.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=mt.workingColorSpace){mt.workingToColorSpace(Ln.copy(this),n);const i=Ln.r,r=Ln.g,s=Ln.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=mt.workingColorSpace){return mt.workingToColorSpace(Ln.copy(this),n),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=$n){mt.workingToColorSpace(Ln.copy(this),e);const n=Ln.r,i=Ln.g,r=Ln.b;return e!==$n?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+n,_r.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(_r),e.getHSL(Cl);const i=_f(_r.h,Cl.h,n),r=_f(_r.s,Cl.s,n),s=_f(_r.l,Cl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new Ge;Ge.NAMES=Dx;class em{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=n}clone(){return new em(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class tm extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $r,this.environmentIntensity=1,this.environmentRotation=new $r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Ci=new X,Ji=new X,Af=new X,ji=new X,Os=new X,zs=new X,Y0=new X,bf=new X,Rf=new X,Cf=new X,Pf=new Wt,Lf=new Wt,Df=new Wt;class yi{constructor(e=new X,n=new X,i=new X){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Ci.subVectors(e,n),r.cross(Ci);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Ci.subVectors(r,n),Ji.subVectors(i,n),Af.subVectors(e,n);const o=Ci.dot(Ci),a=Ci.dot(Ji),l=Ci.dot(Af),c=Ji.dot(Ji),f=Ji.dot(Af),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const u=1/h,p=(c*l-a*f)*u,_=(o*f-a*l)*u;return s.set(1-p-_,_,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Pf.setScalar(0),Lf.setScalar(0),Df.setScalar(0),Pf.fromBufferAttribute(e,n),Lf.fromBufferAttribute(e,i),Df.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Pf,s.x),o.addScaledVector(Lf,s.y),o.addScaledVector(Df,s.z),o}static isFrontFacing(e,n,i,r){return Ci.subVectors(i,n),Ji.subVectors(e,n),Ci.cross(Ji).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Ci.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return yi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return yi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Os.subVectors(r,i),zs.subVectors(s,i),bf.subVectors(e,i);const l=Os.dot(bf),c=zs.dot(bf);if(l<=0&&c<=0)return n.copy(i);Rf.subVectors(e,r);const f=Os.dot(Rf),h=zs.dot(Rf);if(f>=0&&h<=f)return n.copy(r);const u=l*h-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),n.copy(i).addScaledVector(Os,o);Cf.subVectors(e,s);const p=Os.dot(Cf),_=zs.dot(Cf);if(_>=0&&p<=_)return n.copy(s);const y=p*c-l*_;if(y<=0&&c>=0&&_<=0)return a=c/(c-_),n.copy(i).addScaledVector(zs,a);const v=f*_-p*h;if(v<=0&&h-f>=0&&p-_>=0)return Y0.subVectors(s,r),a=(h-f)/(h-f+(p-_)),n.copy(r).addScaledVector(Y0,a);const d=1/(v+y+u);return o=y*d,a=u*d,n.copy(i).addScaledVector(Os,o).addScaledVector(zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class es{constructor(e=new X(1/0,1/0,1/0),n=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Pi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Pi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Pi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pi):Pi.fromBufferAttribute(s,o),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pl.copy(i.boundingBox)),Pl.applyMatrix4(e.matrixWorld),this.union(Pl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($o),Ll.subVectors(this.max,$o),ks.subVectors(e.a,$o),Bs.subVectors(e.b,$o),Hs.subVectors(e.c,$o),xr.subVectors(Bs,ks),yr.subVectors(Hs,Bs),is.subVectors(ks,Hs);let n=[0,-xr.z,xr.y,0,-yr.z,yr.y,0,-is.z,is.y,xr.z,0,-xr.x,yr.z,0,-yr.x,is.z,0,-is.x,-xr.y,xr.x,0,-yr.y,yr.x,0,-is.y,is.x,0];return!If(n,ks,Bs,Hs,Ll)||(n=[1,0,0,0,1,0,0,0,1],!If(n,ks,Bs,Hs,Ll))?!1:(Dl.crossVectors(xr,yr),n=[Dl.x,Dl.y,Dl.z],If(n,ks,Bs,Hs,Ll))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const er=[new X,new X,new X,new X,new X,new X,new X,new X],Pi=new X,Pl=new es,ks=new X,Bs=new X,Hs=new X,xr=new X,yr=new X,is=new X,$o=new X,Ll=new X,Dl=new X,rs=new X;function If(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){rs.fromArray(t,s);const a=r.x*Math.abs(rs.x)+r.y*Math.abs(rs.y)+r.z*Math.abs(rs.z),l=e.dot(rs),c=n.dot(rs),f=i.dot(rs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const en=new X,Il=new He;let C1=0;class ni extends Rs{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=bx,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=e!==void 0?Uu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Il.fromBufferAttribute(this,n),Il.applyMatrix3(e),this.setXY(n,Il.x,Il.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyMatrix3(e),this.setXYZ(n,en.x,en.y,en.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyMatrix4(e),this.setXYZ(n,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyNormalMatrix(e),this.setXYZ(n,en.x,en.y,en.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.transformDirection(e),this.setXYZ(n,en.x,en.y,en.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Cx(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Px(e,this.array)}}class Ix extends ni{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Nx extends ni{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class vt extends ni{constructor(e,n,i){super(new Float32Array(e),n,i)}}const P1=new es,Ko=new X,Nf=new X;class Ls{constructor(e=new X,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):P1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ko.subVectors(e,this.center);const n=Ko.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ko,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ko.copy(e.center).add(Nf)),this.expandByPoint(Ko.copy(e.center).sub(Nf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let L1=0;const mi=new Et,Uf=new rn,Gs=new X,si=new es,Zo=new es,pn=new X;class jt extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(u1(e)?Nx:Ix)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,n,i){return mi.makeTranslation(e,n,i),this.applyMatrix4(mi),this}scale(e,n,i){return mi.makeScale(e,n,i),this.applyMatrix4(mi),this}lookAt(e){return Uf.lookAt(e),Uf.updateMatrix(),this.applyMatrix4(Uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];si.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(si.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(si.min,Zo.min),si.expandByPoint(pn),pn.addVectors(si.max,Zo.max),si.expandByPoint(pn)):(si.expandByPoint(Zo.min),si.expandByPoint(Zo.max))}si.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)pn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(pn));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)pn.fromBufferAttribute(a,c),l&&(Gs.fromBufferAttribute(e,c),pn.add(Gs)),r=Math.max(r,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ni(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new X,l[R]=new X;const f=new X,h=new X,u=new X,p=new He,_=new He,y=new He,v=new X,d=new X;function m(R,b,N){c[R]=c[b]=c[N]=1,f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,N),p.fromBufferAttribute(s,R),_.fromBufferAttribute(s,b),y.fromBufferAttribute(s,N),h.sub(f),u.sub(f),_.sub(p),y.sub(p);const z=1/(_.x*y.y-y.x*_.y);isFinite(z)&&(v.copy(h).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(z),d.copy(u).multiplyScalar(_.x).addScaledVector(h,-y.x).multiplyScalar(z),a[R].add(v),a[b].add(v),a[N].add(v),l[R].add(d),l[b].add(d),l[N].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,b=x.length;R<b;++R){const N=x[R],z=N.start,O=N.count;for(let L=z,Y=z+O;L<Y;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new X,w=new X,E=new X,g=new X;function S(R){E.fromBufferAttribute(r,R),g.copy(E);const b=a[R];M.copy(b),M.sub(E.multiplyScalar(E.dot(b))).normalize(),w.crossVectors(g,b);const z=w.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,z)}for(let R=0,b=i.count;R<b;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new ni(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const r=new X,s=new X,o=new X,a=new X,l=new X,c=new X,f=new X,h=new X;if(e)for(let u=0,p=e.count;u<p;u+=3){const _=e.getX(u+0),y=e.getX(u+1),v=e.getX(u+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,y),o.fromBufferAttribute(n,v),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,v),a.add(f),l.add(f),c.add(f),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,p=n.count;u<p;u+=3)r.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),o.fromBufferAttribute(n,u+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)pn.fromBufferAttribute(e,n),pn.normalize(),e.setXYZ(n,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,h=a.normalized,u=new c.constructor(l.length*f);let p=0,_=0;for(let y=0,v=l.length;y<v;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*f;for(let d=0;d<f;d++)u[_++]=c[p++]}return new ni(u,f,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new jt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let f=0,h=c.length;f<h;f++){const u=c[f],p=e(u,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){const p=c[h];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(n))}const s=e.morphAttributes;for(const c in s){const f=[],h=s[c];for(let u=0,p=h.length;u<p;u++)f.push(h[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class D1{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=bx,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=q0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=q0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function q0(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=Cs()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const On=new X;class cu{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Uu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)On.fromBufferAttribute(this,n),On.applyMatrix4(e),this.setXYZ(n,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)On.fromBufferAttribute(this,n),On.applyNormalMatrix(e),this.setXYZ(n,On.x,On.y,On.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)On.fromBufferAttribute(this,n),On.transformDirection(e),this.setXYZ(n,On.x,On.y,On.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){lu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new ni(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new cu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){lu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Cx(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Px(e,this.data.array)}}const Ff=new X,I1=new X,N1=new nt;class Ar{constructor(e=new X(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Ff.subVectors(i,n).cross(I1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Ff),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||N1.getNormalMatrix(e),r=this.coplanarPoint(Ff).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let U1=0;class ts extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=Ra,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=px,this.blendDst=mx,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gf,this.stencilZFail=gf,this.stencilZPass=gf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Je(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Je(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ar().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new He().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ux extends ts{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Vs;const Qo=new X,Ws=new X,Xs=new X,Ys=new He,Jo=new He,Fx=new Et,Nl=new X,jo=new X,Ul=new X,$0=new He,Of=new He,K0=new He;class F1 extends rn{constructor(e=new Ux){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new jt;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new D1(n,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new cu(i,3,0,!1)),Vs.setAttribute("uv",new cu(i,2,3,!1))}this.geometry=Vs,this.material=e,this.center=new He(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),Fx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Fl(Nl.set(-.5,-.5,0),Xs,o,Ws,r,s),Fl(jo.set(.5,-.5,0),Xs,o,Ws,r,s),Fl(Ul.set(.5,.5,0),Xs,o,Ws,r,s),$0.set(0,0),Of.set(1,0),K0.set(1,1);let a=e.ray.intersectTriangle(Nl,jo,Ul,!1,Qo);if(a===null&&(Fl(jo.set(-.5,.5,0),Xs,o,Ws,r,s),Of.set(0,1),a=e.ray.intersectTriangle(Nl,Ul,jo,!1,Qo),a===null))return;const l=e.ray.origin.distanceTo(Qo);l<e.near||l>e.far||n.push({distance:l,point:Qo.clone(),uv:yi.getInterpolation(Qo,Nl,jo,Ul,$0,Of,K0,new He),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function Fl(t,e,n,i,r,s){Ys.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(Jo.x=s*Ys.x-r*Ys.y,Jo.y=r*Ys.x+s*Ys.y):Jo.copy(Ys),t.copy(e),t.x+=Jo.x,t.y+=Jo.y,t.applyMatrix4(Fx)}const tr=new X,zf=new X,Ol=new X,zl=new X;class Fu{constructor(e=new X,n=new X(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=tr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,n),tr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){zf.copy(e).add(n).multiplyScalar(.5),Ol.copy(n).sub(e).normalize(),zl.copy(this.origin).sub(zf);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Ol),a=zl.dot(this.direction),l=-zl.dot(Ol),c=zl.lengthSq(),f=Math.abs(1-o*o);let h,u,p,_;if(f>0)if(h=o*l-a,u=o*a-l,_=s*f,h>=0)if(u>=-_)if(u<=_){const y=1/f;h*=y,u*=y,p=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;else u=-s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;else u<=-_?(h=Math.max(0,-(-o*s+a)),u=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c):u<=_?(h=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(h=Math.max(0,-(o*s+a)),u=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+u*(u+2*l)+c);else u=o>0?-s:s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(zf).addScaledVector(Ol,u),p}intersectSphere(e,n){if(e.radius<0)return null;tr.subVectors(e.center,this.origin);const i=tr.dot(this.direction),r=tr.dot(tr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,h=e.x-o.x,u=e.y-o.y,p=e.z-o.z,_=n.x-o.x,y=n.y-o.y,v=n.z-o.z,d=i.x-o.x,m=i.y-o.y,x=i.z-o.z,M=Math.abs(l),w=Math.abs(c),E=Math.abs(f);let g,S,R,b,N,z,O,L,Y,V,k,G;if(M>=w&&M>=E?(R=l,z=h,Y=_,G=d,l>=0?(g=c,S=f,b=u,N=p,O=y,L=v,V=m,k=x):(g=f,S=c,b=p,N=u,O=v,L=y,V=x,k=m)):w>=E?(R=c,z=u,Y=y,G=m,c>=0?(g=f,S=l,b=p,N=h,O=v,L=_,V=x,k=d):(g=l,S=f,b=h,N=p,O=_,L=v,V=d,k=x)):(R=f,z=p,Y=v,G=x,f>=0?(g=l,S=c,b=h,N=u,O=_,L=y,V=d,k=m):(g=c,S=l,b=u,N=h,O=y,L=_,V=m,k=d)),R===0)return null;const D=g/R,K=S/R,te=1/R,he=b-D*z,pe=N-K*z,J=O-D*Y,fe=L-K*Y,me=V-D*G,ve=k-K*G,ue=me*fe-ve*J,Te=he*ve-pe*me,$e=J*pe-fe*he;if(r){if(ue<0||Te<0||$e<0)return null}else if((ue<0||Te<0||$e<0)&&(ue>0||Te>0||$e>0))return null;const ke=ue+Te+$e;if(ke===0)return null;const it=te*(ue*z+Te*Y+$e*G);return(ke>0?it<0:it>0)?null:this.at(it/ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kr extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $r,this.combine=gx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Z0=new Et,ss=new Fu,kl=new Ls,Q0=new X,Bl=new X,Hl=new X,Gl=new X,kf=new X,Vl=new X,J0=new X,Wl=new X;class Ie extends rn{constructor(e=new jt,n=new Kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Vl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=a[l],h=s[l];f!==0&&(kf.fromBufferAttribute(h,e),o?Vl.addScaledVector(kf,f):Vl.addScaledVector(kf.sub(n),f))}n.add(Vl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(s),ss.copy(e.ray).recast(e.near),!(kl.containsPoint(ss.origin)===!1&&(ss.intersectSphere(kl,Q0)===null||ss.origin.distanceToSquared(Q0)>(e.far-e.near)**2))&&(Z0.copy(s).invert(),ss.copy(e.ray).applyMatrix4(Z0),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ss)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=u.length;_<y;_++){const v=u[_],d=o[v.materialIndex],m=Math.max(v.start,p.start),x=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let M=m,w=x;M<w;M+=3){const E=a.getX(M),g=a.getX(M+1),S=a.getX(M+2);r=Xl(this,d,e,i,c,f,h,E,g,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const _=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let v=_,d=y;v<d;v+=3){const m=a.getX(v),x=a.getX(v+1),M=a.getX(v+2);r=Xl(this,o,e,i,c,f,h,m,x,M),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,y=u.length;_<y;_++){const v=u[_],d=o[v.materialIndex],m=Math.max(v.start,p.start),x=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let M=m,w=x;M<w;M+=3){const E=M,g=M+1,S=M+2;r=Xl(this,d,e,i,c,f,h,E,g,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const _=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let v=_,d=y;v<d;v+=3){const m=v,x=v+1,M=v+2;r=Xl(this,o,e,i,c,f,h,m,x,M),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function O1(t,e,n,i,r,s,o,a){let l;if(e.side===Nn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ss,a),l===null)return null;Wl.copy(a),Wl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Wl);return c<n.near||c>n.far?null:{distance:c,point:Wl.clone(),object:t}}function Xl(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,Bl),t.getVertexPosition(l,Hl),t.getVertexPosition(c,Gl);const f=O1(t,e,n,i,Bl,Hl,Gl,J0);if(f){const h=new X;yi.getBarycoord(J0,Bl,Hl,Gl,h),r&&(f.uv=yi.getInterpolatedAttribute(r,a,l,c,h,new He)),s&&(f.uv1=yi.getInterpolatedAttribute(s,a,l,c,h,new He)),o&&(f.normal=yi.getInterpolatedAttribute(o,a,l,c,h,new X),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new X,materialIndex:0};yi.getNormal(Bl,Hl,Gl,u.normal),f.face=u,f.barycoord=h}return f}class nm extends Un{constructor(e=null,n=1,i=1,r,s,o,a,l,c=wn,f=wn,h,u){super(null,o,a,l,c,f,r,s,h,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class j0 extends ni{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qs=new Et,eg=new Et,Yl=[],tg=new es,z1=new Et,ea=new Ie,ta=new Ls;class ql extends Ie{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new j0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,z1)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new es),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,qs),tg.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(tg)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,qs),ta.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(ta)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(ea.geometry=this.geometry,ea.material=this.material,ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(i),e.ray.intersectsSphere(ta)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,qs),eg.multiplyMatrices(i,qs),ea.matrixWorld=eg,ea.raycast(e,Yl);for(let o=0,a=Yl.length;o<a;o++){const l=Yl[o];l.instanceId=s,l.object=this,n.push(l)}Yl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new j0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new nm(new Float32Array(r*this.count),r,this.count,$p,Ui));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const os=new Ls,k1=new He(.5,.5),$l=new X;class Qa{constructor(e=new Ar,n=new Ar,i=new Ar,r=new Ar,s=new Ar,o=new Ar){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Oi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],h=s[5],u=s[6],p=s[7],_=s[8],y=s[9],v=s[10],d=s[11],m=s[12],x=s[13],M=s[14],w=s[15];if(r[0].setComponents(c-o,p-f,d-_,w-m).normalize(),r[1].setComponents(c+o,p+f,d+_,w+m).normalize(),r[2].setComponents(c+a,p+h,d+y,w+x).normalize(),r[3].setComponents(c-a,p-h,d-y,w-x).normalize(),i)r[4].setComponents(l,u,v,M).normalize(),r[5].setComponents(c-l,p-u,d-v,w-M).normalize();else if(r[4].setComponents(c-l,p-u,d-v,w-M).normalize(),n===Oi)r[5].setComponents(c+l,p+u,d+v,w+M).normalize();else if(n===Za)r[5].setComponents(l,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);const n=k1.distanceTo(e.center);return os.radius=.7071067811865476+n,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if($l.x=r.normal.x>0?e.max.x:e.min.x,$l.y=r.normal.y>0?e.max.y:e.min.y,$l.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($l)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ng=new Et;class im{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];ng.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Qa),i[r].setFromProjectionMatrix(ng,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Qa),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new im().copy(this)}}class rm extends ts{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const uu=new X,fu=new X,ig=new Et,na=new Fu,Kl=new Ls,Bf=new X,rg=new X;class Ox extends rn{constructor(e=new jt,n=new rm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)uu.fromBufferAttribute(n,r-1),fu.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=uu.distanceTo(fu);e.setAttribute("lineDistance",new vt(i,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(r),Kl.radius+=s,e.ray.intersectsSphere(Kl)===!1)return;ig.copy(r).invert(),na.copy(e.ray).applyMatrix4(ig);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){const p=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let y=p,v=_-1;y<v;y+=c){const d=f.getX(y),m=f.getX(y+1),x=Zl(this,e,na,l,d,m,y);x&&n.push(x)}if(this.isLineLoop){const y=f.getX(_-1),v=f.getX(p),d=Zl(this,e,na,l,y,v,_-1);d&&n.push(d)}}else{const p=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let y=p,v=_-1;y<v;y+=c){const d=Zl(this,e,na,l,y,y+1,y);d&&n.push(d)}if(this.isLineLoop){const y=Zl(this,e,na,l,_-1,p,_-1);y&&n.push(y)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Zl(t,e,n,i,r,s,o){const a=t.geometry.attributes.position;if(uu.fromBufferAttribute(a,r),fu.fromBufferAttribute(a,s),n.distanceSqToSegment(uu,fu,Bf,rg)>i)return;Bf.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(Bf);if(!(c<e.near||c>e.far))return{distance:c,point:rg.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}const sg=new X,og=new X;class B1 extends Ox{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)sg.fromBufferAttribute(n,r),og.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+sg.distanceTo(og);e.setAttribute("lineDistance",new vt(i,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class H1 extends ts{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ag=new Et,Uh=new Fu,Ql=new Ls,Jl=new X;class G1 extends rn{constructor(e=new jt,n=new H1){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(r),Ql.radius+=s,e.ray.intersectsSphere(Ql)===!1)return;ag.copy(r).invert(),Uh.copy(e.ray).applyMatrix4(ag);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=u,y=p;_<y;_++){const v=c.getX(_);Jl.fromBufferAttribute(h,v),lg(Jl,v,l,r,e,n,this)}}else{const u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=u,y=p;_<y;_++)Jl.fromBufferAttribute(h,_),lg(Jl,_,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function lg(t,e,n,i,r,s,o){const a=Uh.distanceSqToPoint(t);if(a<n){const l=new X;Uh.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class zx extends Un{constructor(e=[],n=bo,i,r,s,o,a,l,c,f){super(e,n,i,r,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kx extends Un{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Co extends Un{constructor(e,n,i=Ki,r,s,o,a=wn,l=wn,c,f=qr,h=1){if(f!==qr&&f!==Nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:h};super(u,r,s,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Bx extends Co{constructor(e,n=Ki,i=bo,r,s,o=wn,a=wn,l,c=qr){const f={width:e,height:e,depth:1},h=[f,f,f,f,f,f];super(e,e,n,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Hx extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ct extends jt{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],f=[],h=[];let u=0,p=0;_("z","y","x",-1,-1,i,n,e,o,s,0),_("z","y","x",1,-1,i,n,-e,o,s,1),_("x","z","y",1,1,e,i,n,r,o,2),_("x","z","y",1,-1,e,i,-n,r,o,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(h,2));function _(y,v,d,m,x,M,w,E,g,S,R){const b=M/g,N=w/S,z=M/2,O=w/2,L=E/2,Y=g+1,V=S+1;let k=0,G=0;const D=new X;for(let K=0;K<V;K++){const te=K*N-O;for(let he=0;he<Y;he++){const pe=he*b-z;D[y]=pe*m,D[v]=te*x,D[d]=L,c.push(D.x,D.y,D.z),D[y]=0,D[v]=0,D[d]=E>0?1:-1,f.push(D.x,D.y,D.z),h.push(he/g),h.push(1-K/S),k+=1}}for(let K=0;K<S;K++)for(let te=0;te<g;te++){const he=u+te+Y*K,pe=u+te+Y*(K+1),J=u+(te+1)+Y*(K+1),fe=u+(te+1)+Y*K;l.push(he,pe,fe),l.push(pe,J,fe),G+=6}a.addGroup(p,G,R),p+=G,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class du extends jt{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],f=n/2,h=Math.PI/2*e,u=n,p=2*h+u,_=i*2+s,y=r+1,v=new X,d=new X;for(let m=0;m<=_;m++){let x=0,M=0,w=0,E=0;if(m<=i){const R=m/i,b=R*Math.PI/2;M=-f-e*Math.cos(b),w=e*Math.sin(b),E=-e*Math.cos(b),x=R*h}else if(m<=i+s){const R=(m-i)/s;M=-f+R*n,w=e,E=0,x=h+R*u}else{const R=(m-i-s)/i,b=R*Math.PI/2;M=f+e*Math.sin(b),w=e*Math.cos(b),E=e*Math.sin(b),x=h+u+R*h}const g=Math.max(0,Math.min(1,x/p));let S=0;m===0?S=.5/r:m===_&&(S=-.5/r);for(let R=0;R<=r;R++){const b=R/r,N=b*Math.PI*2,z=Math.sin(N),O=Math.cos(N);d.x=-w*O,d.y=M,d.z=w*z,a.push(d.x,d.y,d.z),v.set(-w*O,E,w*z),v.normalize(),l.push(v.x,v.y,v.z),c.push(b+S,g)}if(m>0){const R=(m-1)*y;for(let b=0;b<r;b++){const N=R+b,z=R+b+1,O=m*y+b,L=m*y+b+1;o.push(N,z,O),o.push(z,L,O)}}}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new du(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class sm extends jt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],c=new X,f=new He;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=n;h++,u+=3){const p=i+h/n*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[u]/e+1)/2,f.y=(o[u+1]/e+1)/2,l.push(f.x,f.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Kn extends jt{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],u=[],p=[];let _=0;const y=[],v=i/2;let d=0;m(),o===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(p,2));function m(){const M=new X,w=new X;let E=0;const g=(n-e)/i;for(let S=0;S<=s;S++){const R=[],b=S/s,N=b*(n-e)+e;for(let z=0;z<=r;z++){const O=z/r,L=O*l+a,Y=Math.sin(L),V=Math.cos(L);w.x=N*Y,w.y=-b*i+v,w.z=N*V,h.push(w.x,w.y,w.z),M.set(Y,g,V).normalize(),u.push(M.x,M.y,M.z),p.push(O,1-b),R.push(_++)}y.push(R)}for(let S=0;S<r;S++)for(let R=0;R<s;R++){const b=y[R][S],N=y[R+1][S],z=y[R+1][S+1],O=y[R][S+1];(e>0||R!==0)&&(f.push(b,N,O),E+=3),(n>0||R!==s-1)&&(f.push(N,z,O),E+=3)}c.addGroup(d,E,0),d+=E}function x(M){const w=_,E=new He,g=new X;let S=0;const R=M===!0?e:n,b=M===!0?1:-1;for(let z=1;z<=r;z++)h.push(0,v*b,0),u.push(0,b,0),p.push(.5,.5),_++;const N=_;for(let z=0;z<=r;z++){const L=z/r*l+a,Y=Math.cos(L),V=Math.sin(L);g.x=R*V,g.y=v*b,g.z=R*Y,h.push(g.x,g.y,g.z),u.push(0,b,0),E.x=Y*.5+.5,E.y=V*.5*b+.5,p.push(E.x,E.y),_++}for(let z=0;z<r;z++){const O=w+z,L=N+z;M===!0?f.push(L,L+1,O):f.push(L+1,L,O),S+=3}c.addGroup(d,S,M===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ca extends Kn{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ca(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ou extends jt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),f(),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(s.slice(),3)),this.setAttribute("uv",new vt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const x=new X,M=new X,w=new X;for(let E=0;E<n.length;E+=3)p(n[E+0],x),p(n[E+1],M),p(n[E+2],w),l(x,M,w,m)}function l(m,x,M,w){const E=w+1,g=[];for(let S=0;S<=E;S++){g[S]=[];const R=m.clone().lerp(M,S/E),b=x.clone().lerp(M,S/E),N=E-S;for(let z=0;z<=N;z++)z===0&&S===E?g[S][z]=R:g[S][z]=R.clone().lerp(b,z/N)}for(let S=0;S<E;S++)for(let R=0;R<2*(E-S)-1;R++){const b=Math.floor(R/2);R%2===0?(u(g[S][b+1]),u(g[S+1][b]),u(g[S][b])):(u(g[S][b+1]),u(g[S+1][b+1]),u(g[S+1][b]))}}function c(m){const x=new X;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(m),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function f(){const m=new X;for(let x=0;x<s.length;x+=3){m.x=s[x+0],m.y=s[x+1],m.z=s[x+2];const M=v(m)/2/Math.PI+.5,w=d(m)/Math.PI+.5;o.push(M,1-w)}_(),h()}function h(){for(let m=0;m<o.length;m+=6){const x=o[m+0],M=o[m+2],w=o[m+4],E=Math.max(x,M,w),g=Math.min(x,M,w);E>.9&&g<.1&&(x<.2&&(o[m+0]+=1),M<.2&&(o[m+2]+=1),w<.2&&(o[m+4]+=1))}}function u(m){s.push(m.x,m.y,m.z)}function p(m,x){const M=m*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function _(){const m=new X,x=new X,M=new X,w=new X,E=new He,g=new He,S=new He;for(let R=0,b=0;R<s.length;R+=9,b+=6){m.set(s[R+0],s[R+1],s[R+2]),x.set(s[R+3],s[R+4],s[R+5]),M.set(s[R+6],s[R+7],s[R+8]),E.set(o[b+0],o[b+1]),g.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),w.copy(m).add(x).add(M).divideScalar(3);const N=v(w);y(E,b+0,m,N),y(g,b+2,x,N),y(S,b+4,M,N)}}function y(m,x,M,w){w<0&&m.x===1&&(o[x]=m.x-1),M.x===0&&M.z===0&&(o[x]=w/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function d(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ou(e.vertices,e.indices,e.radius,e.detail)}}class om extends Ou{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new om(e.radius,e.detail)}}class hu extends Ou{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new hu(e.radius,e.detail)}}class Ur extends jt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,f=l+1,h=e/a,u=n/l,p=[],_=[],y=[],v=[];for(let d=0;d<f;d++){const m=d*u-o;for(let x=0;x<c;x++){const M=x*h-s;_.push(M,-m,0),y.push(0,0,1),v.push(x/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<a;m++){const x=m+c*d,M=m+c*(d+1),w=m+1+c*(d+1),E=m+1+c*d;p.push(x,M,E),p.push(M,w,E)}this.setIndex(p),this.setAttribute("position",new vt(_,3)),this.setAttribute("normal",new vt(y,3)),this.setAttribute("uv",new vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ja extends jt{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],f=[];let h=e;const u=(n-e)/r,p=new X,_=new He;for(let y=0;y<=r;y++){for(let v=0;v<=i;v++){const d=s+v/i*o;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/n+1)/2,_.y=(p.y/n+1)/2,f.push(_.x,_.y)}h+=u}for(let y=0;y<r;y++){const v=y*(i+1);for(let d=0;d<i;d++){const m=d+v,x=m,M=m+i+1,w=m+i+2,E=m+1;a.push(x,M,E),a.push(M,w,E)}}this.setIndex(a),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Si extends jt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const f=[],h=new X,u=new X,p=[],_=[],y=[],v=[];for(let d=0;d<=i;d++){const m=[],x=d/i,M=o+x*a,w=e*Math.cos(M),E=Math.sqrt(e*e-w*w);let g=0;d===0&&o===0?g=.5/n:d===i&&l===Math.PI&&(g=-.5/n);for(let S=0;S<=n;S++){const R=S/n,b=r+R*s;h.x=-E*Math.cos(b),h.y=w,h.z=E*Math.sin(b),_.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),v.push(R+g,1-x),m.push(c++)}f.push(m)}for(let d=0;d<i;d++)for(let m=0;m<n;m++){const x=f[d][m+1],M=f[d][m],w=f[d+1][m],E=f[d+1][m+1];(d!==0||o>0)&&p.push(x,M,E),(d!==i-1||l<Math.PI)&&p.push(M,w,E)}this.setIndex(p),this.setAttribute("position",new vt(_,3)),this.setAttribute("normal",new vt(y,3)),this.setAttribute("uv",new vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Si(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class am extends jt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],f=[],h=[],u=new X,p=new X,_=new X;for(let y=0;y<=i;y++){const v=o+y/i*a;for(let d=0;d<=r;d++){const m=d/r*s;p.x=(e+n*Math.cos(v))*Math.cos(m),p.y=(e+n*Math.cos(v))*Math.sin(m),p.z=n*Math.sin(v),c.push(p.x,p.y,p.z),u.x=e*Math.cos(m),u.y=e*Math.sin(m),_.subVectors(p,u).normalize(),f.push(_.x,_.y,_.z),h.push(d/r),h.push(y/i)}}for(let y=1;y<=i;y++)for(let v=1;v<=r;v++){const d=(r+1)*y+v-1,m=(r+1)*(y-1)+v-1,x=(r+1)*(y-1)+v,M=(r+1)*y+v;l.push(d,m,M),l.push(m,x,M)}this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new am(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Po(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(cg(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(cg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function kn(t){const e={};for(let n=0;n<t.length;n++){const i=Po(t[n]);for(const r in i)e[r]=i[r]}return e}function cg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function V1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Gx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const ja={clone:Po,merge:kn};var W1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gn extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W1,this.fragmentShader=X1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Po(e.uniforms),this.uniformsGroups=V1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(r.value);break;case"v2":this.uniforms[i].value=new He().fromArray(r.value);break;case"v3":this.uniforms[i].value=new X().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Wt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Vx extends Gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pt extends ts{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ih,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $r,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Y1 extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=n1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class q1 extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class lm extends rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class Wx extends lm{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Hf=new Et,ug=new X,fg=new X;class Xx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qa,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;ug.setFromMatrixPosition(e.matrixWorld),n.position.copy(ug),fg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(fg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Hf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Hf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Za||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),n.multiply(Hf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const jl=new X,ec=new Ps,Gi=new X;class Yx extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jl,ec,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,ec,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(jl,ec,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,ec,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Mr=new X,dg=new He,hg=new He;class ai extends Yx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Nh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nh*2*Math.atan(Math.tan(vf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,n){return this.getViewBounds(e,dg,hg),n.subVectors(hg,dg)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(vf*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class $1 extends Xx{constructor(){super(new ai(90,1,.5,500)),this.isPointLightShadow=!0}}class ma extends lm{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new $1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class cm extends Yx{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class K1 extends Xx{constructor(){super(new cm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fh extends lm{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new K1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const $s=-90,Ks=1;class Oh extends rn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ai($s,Ks,e,n);r.layers=this.layers,this.add(r);const s=new ai($s,Ks,e,n);s.layers=this.layers,this.add(s);const o=new ai($s,Ks,e,n);o.layers=this.layers,this.add(o);const a=new ai($s,Ks,e,n);a.layers=this.layers,this.add(a);const l=new ai($s,Ks,e,n);l.layers=this.layers,this.add(l);const c=new ai($s,Ks,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Za)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(h,u,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Z1 extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Q1{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=J1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function J1(){this._document.hidden===!1&&this.reset()}const pg=new Et;class j1{constructor(e,n,i=0,r=1/0){this.ray=new Fu(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new jp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):yt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return pg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pg),this}intersectObject(e,n=!0,i=[]){return zh(e,this,i,n),i.sort(mg),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)zh(e[r],this,i,n);return i.sort(mg),i}}function mg(t,e){return t.distance-e.distance}function zh(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const s=t.children;for(let o=0,a=s.length;o<a;o++)zh(s[o],e,n,!0)}}function gg(t,e,n,i){const r=ew(i);switch(n){case Sx:return t*e;case $p:return t*e/r.components*r.byteLength;case Kp:return t*e/r.components*r.byteLength;case Es:return t*e*2/r.components*r.byteLength;case Zp:return t*e*2/r.components*r.byteLength;case wx:return t*e*3/r.components*r.byteLength;case Fi:return t*e*4/r.components*r.byteLength;case Qp:return t*e*4/r.components*r.byteLength;case Ec:case Tc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ac:case bc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case rh:case oh:return Math.max(t,16)*Math.max(e,8)/4;case ih:case sh:return Math.max(t,8)*Math.max(e,8)/2;case ah:case lh:case uh:case fh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ch:case iu:case dh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case hh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ph:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case mh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case gh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case vh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case _h:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case xh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case yh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case wh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Eh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Th:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case bh:case Rh:case Ch:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Ph:case Lh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ru:case Dh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function ew(t){switch(t){case li:case _x:return{byteLength:1,components:1};case Ka:case xx:case Wn:return{byteLength:2,components:1};case Yp:case qp:return{byteLength:2,components:4};case Ki:case Xp:case Ui:return{byteLength:4,components:1};case yx:case Mx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zp}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qx(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function tw(t){const e=new WeakMap;function n(a,l){const c=a.array,f=a.usage,h=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,f),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const f=l.array,h=l.updateRanges;if(t.bindBuffer(c,a),h.length===0)t.bufferSubData(c,0,f);else{h.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<h.length;p++){const _=h[u],y=h[p];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++u,h[u]=y)}h.length=u+1;for(let p=0,_=h.length;p<_;p++){const y=h[p];t.bufferSubData(c,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var nw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iw=`#ifdef USE_ALPHAHASH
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
#endif`,rw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ow=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,aw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lw=`#ifdef USE_AOMAP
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
#endif`,cw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uw=`#ifdef USE_BATCHING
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
#endif`,fw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mw=`#ifdef USE_IRIDESCENCE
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
#endif`,gw=`#ifdef USE_BUMPMAP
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
#endif`,vw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_w=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ww=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ew=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tw=`#define PI 3.141592653589793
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
} // validated`,Aw=`vec3 transformedNormal = objectNormal;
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
#endif`,bw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Iw=`#ifdef USE_ENVMAP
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
#endif`,Nw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Uw=`#ifdef USE_ENVMAP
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
#endif`,Fw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ow=`#ifdef USE_ENVMAP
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
#endif`,zw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gw=`#ifdef USE_GRADIENTMAP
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
}`,Vw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ww=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qw=`#ifdef USE_ENVMAP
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
#endif`,$w=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jw=`PhysicalMaterial material;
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
#endif`,jw=`uniform sampler2D dfgLUT;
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
}`,eE=`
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
#endif`,tE=`#if defined( RE_IndirectDiffuse )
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
#endif`,nE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fE=`#if defined( USE_POINTS_UV )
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
#endif`,dE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mE=`#if defined( USE_MORPHCOLORS )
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
#endif`,gE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vE=`#ifdef USE_MORPHTARGETS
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
#endif`,_E=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ME=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,EE=`#ifdef USE_NORMALMAP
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
#endif`,TE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,AE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,RE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,CE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,PE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,LE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,DE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,NE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,UE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,FE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,OE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,BE=`float getShadowMask() {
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
}`,HE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,GE=`#ifdef USE_SKINNING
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
#endif`,VE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,WE=`#ifdef USE_SKINNING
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
#endif`,XE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,YE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$E=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,KE=`#ifdef USE_TRANSMISSION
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
#endif`,ZE=`#ifdef USE_TRANSMISSION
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
#endif`,QE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nT=`uniform sampler2D t2D;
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
}`,iT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rT=`uniform float backgroundBlurriness;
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
}`,sT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aT=`#include <common>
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
}`,lT=`#if DEPTH_PACKING == 3200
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
}`,cT=`#define DISTANCE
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
}`,uT=`#define DISTANCE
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
}`,fT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hT=`uniform float scale;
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
}`,pT=`uniform vec3 diffuse;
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
}`,mT=`#include <common>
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
}`,gT=`uniform vec3 diffuse;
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
}`,vT=`#define LAMBERT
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
}`,_T=`#define LAMBERT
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
}`,xT=`#define MATCAP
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
}`,yT=`#define MATCAP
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
}`,MT=`#define NORMAL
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
}`,ST=`#define NORMAL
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
}`,wT=`#define PHONG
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
}`,ET=`#define PHONG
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
}`,TT=`#define STANDARD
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
}`,AT=`#define STANDARD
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
}`,bT=`#define TOON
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
}`,RT=`#define TOON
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
}`,CT=`uniform float size;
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
}`,PT=`uniform vec3 diffuse;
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
}`,LT=`#include <common>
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
}`,DT=`uniform vec3 color;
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
}`,IT=`uniform float rotation;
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
}`,NT=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:nw,alphahash_pars_fragment:iw,alphamap_fragment:rw,alphamap_pars_fragment:sw,alphatest_fragment:ow,alphatest_pars_fragment:aw,aomap_fragment:lw,aomap_pars_fragment:cw,batching_pars_vertex:uw,batching_vertex:fw,begin_vertex:dw,beginnormal_vertex:hw,bsdfs:pw,iridescence_fragment:mw,bumpmap_pars_fragment:gw,clipping_planes_fragment:vw,clipping_planes_pars_fragment:_w,clipping_planes_pars_vertex:xw,clipping_planes_vertex:yw,color_fragment:Mw,color_pars_fragment:Sw,color_pars_vertex:ww,color_vertex:Ew,common:Tw,defaultnormal_vertex:Aw,displacementmap_pars_vertex:bw,displacementmap_vertex:Rw,emissivemap_fragment:Cw,emissivemap_pars_fragment:Pw,colorspace_fragment:Lw,colorspace_pars_fragment:Dw,envmap_fragment:Iw,envmap_common_pars_fragment:Nw,envmap_pars_fragment:Uw,envmap_pars_vertex:Fw,envmap_physical_pars_fragment:qw,envmap_vertex:Ow,fog_vertex:zw,fog_pars_vertex:kw,fog_fragment:Bw,fog_pars_fragment:Hw,gradientmap_pars_fragment:Gw,lightmap_pars_fragment:Vw,lights_lambert_fragment:Ww,lights_lambert_pars_fragment:Xw,lights_pars_begin:Yw,lights_toon_fragment:$w,lights_toon_pars_fragment:Kw,lights_phong_fragment:Zw,lights_phong_pars_fragment:Qw,lights_physical_fragment:Jw,lights_physical_pars_fragment:jw,lights_fragment_begin:eE,lights_fragment_maps:tE,lights_fragment_end:nE,lightprobes_pars_fragment:iE,logdepthbuf_fragment:rE,logdepthbuf_pars_fragment:sE,logdepthbuf_pars_vertex:oE,logdepthbuf_vertex:aE,map_fragment:lE,map_pars_fragment:cE,map_particle_fragment:uE,map_particle_pars_fragment:fE,metalnessmap_fragment:dE,metalnessmap_pars_fragment:hE,morphinstance_vertex:pE,morphcolor_vertex:mE,morphnormal_vertex:gE,morphtarget_pars_vertex:vE,morphtarget_vertex:_E,normal_fragment_begin:xE,normal_fragment_maps:yE,normal_pars_fragment:ME,normal_pars_vertex:SE,normal_vertex:wE,normalmap_pars_fragment:EE,clearcoat_normal_fragment_begin:TE,clearcoat_normal_fragment_maps:AE,clearcoat_pars_fragment:bE,iridescence_pars_fragment:RE,opaque_fragment:CE,packing:PE,premultiplied_alpha_fragment:LE,project_vertex:DE,dithering_fragment:IE,dithering_pars_fragment:NE,roughnessmap_fragment:UE,roughnessmap_pars_fragment:FE,shadowmap_pars_fragment:OE,shadowmap_pars_vertex:zE,shadowmap_vertex:kE,shadowmask_pars_fragment:BE,skinbase_vertex:HE,skinning_pars_vertex:GE,skinning_vertex:VE,skinnormal_vertex:WE,specularmap_fragment:XE,specularmap_pars_fragment:YE,tonemapping_fragment:qE,tonemapping_pars_fragment:$E,transmission_fragment:KE,transmission_pars_fragment:ZE,uv_pars_fragment:QE,uv_pars_vertex:JE,uv_vertex:jE,worldpos_vertex:eT,background_vert:tT,background_frag:nT,backgroundCube_vert:iT,backgroundCube_frag:rT,cube_vert:sT,cube_frag:oT,depth_vert:aT,depth_frag:lT,distance_vert:cT,distance_frag:uT,equirect_vert:fT,equirect_frag:dT,linedashed_vert:hT,linedashed_frag:pT,meshbasic_vert:mT,meshbasic_frag:gT,meshlambert_vert:vT,meshlambert_frag:_T,meshmatcap_vert:xT,meshmatcap_frag:yT,meshnormal_vert:MT,meshnormal_frag:ST,meshphong_vert:wT,meshphong_frag:ET,meshphysical_vert:TT,meshphysical_frag:AT,meshtoon_vert:bT,meshtoon_frag:RT,points_vert:CT,points_frag:PT,shadow_vert:LT,shadow_frag:DT,sprite_vert:IT,sprite_frag:NT},Pe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Xi={basic:{uniforms:kn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:kn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:kn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:kn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:kn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:kn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:kn([Pe.points,Pe.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:kn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:kn([Pe.common,Pe.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:kn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:kn([Pe.sprite,Pe.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:kn([Pe.common,Pe.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:kn([Pe.lights,Pe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Xi.physical={uniforms:kn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const tc={r:0,b:0,g:0},UT=new Et,$x=new nt;$x.set(-1,0,0,0,1,0,0,0,1);function FT(t,e,n,i,r,s){const o=new Ge(0);let a=r===!0?0:1,l,c,f=null,h=0,u=null;function p(m){let x=m.isScene===!0?m.background:null;if(x&&x.isTexture){const M=m.backgroundBlurriness>0;x=e.get(x,M)}return x}function _(m){let x=!1;const M=p(m);M===null?v(o,a):M&&M.isColor&&(v(M,1),x=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(m,x){const M=p(x);M&&M.isCubeTexture?(c===void 0&&(c=new Ie(new Ct(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Po(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(UT.makeRotationFromEuler(x.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($x),c.material.toneMapped=mt.getTransfer(M.colorSpace)!==At,(f!==M||h!==M.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,f=M,h=M.version,u=t.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ie(new Ur(2,2),new Gn({name:"BackgroundMaterial",uniforms:Po(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=mt.getTransfer(M.colorSpace)!==At,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||h!==M.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,f=M,h=M.version,u=t.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,x){m.getRGB(tc,Gx(t)),n.buffers.color.setClear(tc.r,tc.g,tc.b,x,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,x=1){o.set(m),a=x,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,v(o,a)},render:_,addToRenderList:y,dispose:d}}function OT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,o=!1;function a(N,z,O,L,Y){let V=!1;const k=h(N,L,O,z);s!==k&&(s=k,c(s.object)),V=p(N,L,O,Y),V&&_(N,L,O,Y),Y!==null&&e.update(Y,t.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(N,z,O,L),Y!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return t.createVertexArray()}function c(N){return t.bindVertexArray(N)}function f(N){return t.deleteVertexArray(N)}function h(N,z,O,L){const Y=L.wireframe===!0;let V=i[z.id];V===void 0&&(V={},i[z.id]=V);const k=N.isInstancedMesh===!0?N.id:0;let G=V[k];G===void 0&&(G={},V[k]=G);let D=G[O.id];D===void 0&&(D={},G[O.id]=D);let K=D[Y];return K===void 0&&(K=u(l()),D[Y]=K),K}function u(N){const z=[],O=[],L=[];for(let Y=0;Y<n;Y++)z[Y]=0,O[Y]=0,L[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:O,attributeDivisors:L,object:N,attributes:{},index:null}}function p(N,z,O,L){const Y=s.attributes,V=z.attributes;let k=0;const G=O.getAttributes();for(const D in G)if(G[D].location>=0){const te=Y[D];let he=V[D];if(he===void 0&&(D==="instanceMatrix"&&N.instanceMatrix&&(he=N.instanceMatrix),D==="instanceColor"&&N.instanceColor&&(he=N.instanceColor)),te===void 0||te.attribute!==he||he&&te.data!==he.data)return!0;k++}return s.attributesNum!==k||s.index!==L}function _(N,z,O,L){const Y={},V=z.attributes;let k=0;const G=O.getAttributes();for(const D in G)if(G[D].location>=0){let te=V[D];te===void 0&&(D==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),D==="instanceColor"&&N.instanceColor&&(te=N.instanceColor));const he={};he.attribute=te,te&&te.data&&(he.data=te.data),Y[D]=he,k++}s.attributes=Y,s.attributesNum=k,s.index=L}function y(){const N=s.newAttributes;for(let z=0,O=N.length;z<O;z++)N[z]=0}function v(N){d(N,0)}function d(N,z){const O=s.newAttributes,L=s.enabledAttributes,Y=s.attributeDivisors;O[N]=1,L[N]===0&&(t.enableVertexAttribArray(N),L[N]=1),Y[N]!==z&&(t.vertexAttribDivisor(N,z),Y[N]=z)}function m(){const N=s.newAttributes,z=s.enabledAttributes;for(let O=0,L=z.length;O<L;O++)z[O]!==N[O]&&(t.disableVertexAttribArray(O),z[O]=0)}function x(N,z,O,L,Y,V,k){k===!0?t.vertexAttribIPointer(N,z,O,Y,V):t.vertexAttribPointer(N,z,O,L,Y,V)}function M(N,z,O,L){y();const Y=L.attributes,V=O.getAttributes(),k=z.defaultAttributeValues;for(const G in V){const D=V[G];if(D.location>=0){let K=Y[G];if(K===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(K=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(K=N.instanceColor)),K!==void 0){const te=K.normalized,he=K.itemSize,pe=e.get(K);if(pe===void 0)continue;const J=pe.buffer,fe=pe.type,me=pe.bytesPerElement,ve=fe===t.INT||fe===t.UNSIGNED_INT||K.gpuType===Xp;if(K.isInterleavedBufferAttribute){const ue=K.data,Te=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,$e=K.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let ke=0;ke<D.locationSize;ke++)d(D.location+ke,ue.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ke=0;ke<D.locationSize;ke++)v(D.location+ke);t.bindBuffer(t.ARRAY_BUFFER,J);for(let ke=0;ke<D.locationSize;ke++)x(D.location+ke,he/D.locationSize,fe,te,Te*me,($e+he/D.locationSize*ke)*me,ve)}else{if(K.isInstancedBufferAttribute){for(let ue=0;ue<D.locationSize;ue++)d(D.location+ue,K.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ue=0;ue<D.locationSize;ue++)v(D.location+ue);t.bindBuffer(t.ARRAY_BUFFER,J);for(let ue=0;ue<D.locationSize;ue++)x(D.location+ue,he/D.locationSize,fe,te,he*me,he/D.locationSize*ue*me,ve)}}else if(k!==void 0){const te=k[G];if(te!==void 0)switch(te.length){case 2:t.vertexAttrib2fv(D.location,te);break;case 3:t.vertexAttrib3fv(D.location,te);break;case 4:t.vertexAttrib4fv(D.location,te);break;default:t.vertexAttrib1fv(D.location,te)}}}}m()}function w(){R();for(const N in i){const z=i[N];for(const O in z){const L=z[O];for(const Y in L){const V=L[Y];for(const k in V)f(V[k].object),delete V[k];delete L[Y]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;const z=i[N.id];for(const O in z){const L=z[O];for(const Y in L){const V=L[Y];for(const k in V)f(V[k].object),delete V[k];delete L[Y]}}delete i[N.id]}function g(N){for(const z in i){const O=i[z];for(const L in O){const Y=O[L];if(Y[N.id]===void 0)continue;const V=Y[N.id];for(const k in V)f(V[k].object),delete V[k];delete Y[N.id]}}}function S(N){for(const z in i){const O=i[z],L=N.isInstancedMesh===!0?N.id:0,Y=O[L];if(Y!==void 0){for(const V in Y){const k=Y[V];for(const G in k)f(k[G].object),delete k[G];delete Y[V]}delete O[L],Object.keys(O).length===0&&delete i[z]}}}function R(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:v,disableUnusedAttributes:m}}function zT(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,f){f!==0&&(t.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];n.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function kT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(g){return!(g!==Fi&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){const S=g===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==li&&g!==Ui&&!S&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const f=l(c);f!==c&&(Je("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:M,maxSamples:w,samples:E}}function BT(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Ar,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||i!==0||r;return r=u,i=h.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){n=f(h,u,0)},this.setState=function(h,u,p){const _=h.clippingPlanes,y=h.clipIntersection,v=h.clipShadows,d=t.get(h);if(!r||_===null||_.length===0||s&&!v)s?f(null):c();else{const m=s?0:i,x=m*4;let M=d.clippingState||null;l.value=M,M=f(_,u,x,p);for(let w=0;w!==x;++w)M[w]=n[w];d.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,p,_){const y=h!==null?h.length:0;let v=null;if(y!==0){if(v=l.value,_!==!0||v===null){const d=p+y*4,m=u.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<d)&&(v=new Float32Array(d));for(let x=0,M=p;x!==y;++x,M+=4)o.copy(h[x]).applyMatrix4(m,a),o.normal.toArray(v,M),v[M+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}class um extends Xn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new zx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ct(5,5,5),s=new Gn({name:"CubemapFromEquirect",uniforms:Po(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:ms});s.uniforms.tEquirect.value=n;const o=new Ie(r,s),a=n.minFilter;return n.minFilter===Ir&&(n.minFilter=Jn),new Oh(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const vg=256,HT=3,GT=20,Kx=256,Zx=16,VT=3,WT=new X,XT=new Ge;class el{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Oh(1,10,null),this._boxMesh=new Ie(new Ct(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=WT}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(XT));const v=new Oh(i,r,f);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=_,e.background=y,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(vg,m1(e))}_fromTexture(e,n){e.mapping===bo||e.mapping===$a?this._setSize(e.image.length===0?vg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=_g(e,!1,!1),i=Math.log2(e)-HT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_g(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===bo||e.mapping===$a?(this._cubemapMaterial===null&&(this._cubemapMaterial=yg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=YT(),this._integrationMaterial=qT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Zx);for(let o=0;o<=i;o++){const a=el.lodToRoughness(o,i);if(o>i-VT)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(Kx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=$T());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function _g(t,e,n){return new um(t,{minFilter:Ir,generateMipmaps:e,type:Wn,colorSpace:su,depthBuffer:n})}function ol(t,e,n){return new Gn({name:t,uniforms:e,vertexShader:at.cube_vert,fragmentShader:n,side:Nn,blending:ms,depthTest:!1,depthWrite:!1})}function YT(){return ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kx}u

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
	`)}function qT(){return ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zx}},`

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
	`)}function $T(){return ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${GT}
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
	`)}function xg(){return ol("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yg(){return ol("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function KT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?o(u):s(u)}function s(u){if(u&&u.isTexture){const p=u.mapping;if(p===hf||p===pf)if(e.has(u)){const _=e.get(u).texture;return a(_,u.mapping)}else{const _=u.image;if(_&&_.height>0){const y=new um(_.height);return y.fromEquirectangularTexture(t,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,_=p===hf||p===pf,y=p===bo||p===$a;if(_||y){let v=n.get(u);const d=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new el(t)),v=_?i.fromEquirectangular(u,v):i.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,n.set(u,v),v.texture;if(v!==void 0)return v.texture;{const m=u.image;return _&&m&&m.height>0||y&&m&&l(m)?(i===null&&(i=new el(t)),v=_?i.fromEquirectangular(u):i.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,n.set(u,v),u.addEventListener("dispose",f),v.texture):null}}}return u}function a(u,p){return p===hf?u.mapping=bo:p===pf&&(u.mapping=$a),u}function l(u){let p=0;const _=6;for(let y=0;y<_;y++)u[y]!==void 0&&p++;return p===_}function c(u){const p=u.target;p.removeEventListener("dispose",c);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function f(u){const p=u.target;p.removeEventListener("dispose",f);const _=n.get(p);_!==void 0&&(n.delete(p),_.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function ZT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Cc("WebGLRenderer: "+i+" extension not supported."),r}}}function QT(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const v in _.attributes)e.remove(_.attributes[v]);_.removeEventListener("dispose",a),delete r[_.id],o.unregister(_);const y=s.get(_);y&&(e.remove(y),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function c(_,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),n.memory.geometries++),y}function f(_){const y=_.attributes;for(const v in y)e.update(y[v],t.ARRAY_BUFFER)}function h(_){const y=_.index,v=_.attributes.position;let d=0;if(v===void 0)return;const m=y!==null?y.array.length:v.array.length/3-1,x=v.count>=65535?Nx:Ix,M=new x(Math.ceil(m/3)*6,1),w=M.array;if(y!==null){const g=y.array;d=y.version;for(let S=0,R=0;S<m;S+=3){const b=g[S+0],N=g[S+1],z=g[S+2];w[R++]=b,w[R++]=N,w[R++]=N,w[R++]=z,w[R++]=z,w[R++]=b}}else{d=v.version;for(let g=0,S=0;g<m;g+=3){const R=g+0,b=g+1,N=g+2;w[S++]=R,w[S++]=b,w[S++]=b,w[S++]=N,w[S++]=N,w[S++]=R}}M.version=d;const E=s.get(_);E&&e.remove(E),s.set(_,M)}function u(_){const y=s.get(_);if(y){const v=_.index;v!==null&&y.version<v.version&&h(_)}else h(_);return s.get(_)}function p(){for(const _ in r){const y=r[_].deref();y!==void 0&&l(y)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function JT(t,e,n){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,u){t.drawElements(i,u,s,h*o),n.update(u,i,1)}function c(h,u,p){p!==0&&(t.drawElementsInstanced(i,u,s,h*o,p),n.update(u,i,p))}function f(h,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,h,0,p);let y=0;for(let v=0;v<p;v++)y+=u[v];n.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function jT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:yt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function eA(t,e,n){const i=new WeakMap,r=new Wt;function s(o,a,l){const c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let u=i.get(a);if(u===void 0||u.count!==h){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var p=b;u!==void 0&&u.texture.dispose();const _=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;_===!0&&(M=1),y===!0&&(M=2),v===!0&&(M=3);let w=a.attributes.position.count*M,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const g=new Float32Array(w*E*4*h),S=new Lx(g,w,E,h);S.type=Ui,S.needsUpdate=!0;const R=M*4;for(let N=0;N<h;N++){const z=d[N],O=m[N],L=x[N],Y=w*E*4*N;for(let V=0;V<z.count;V++){const k=V*R;_===!0&&(r.fromBufferAttribute(z,V),g[Y+k+0]=r.x,g[Y+k+1]=r.y,g[Y+k+2]=r.z,g[Y+k+3]=0),y===!0&&(r.fromBufferAttribute(O,V),g[Y+k+4]=r.x,g[Y+k+5]=r.y,g[Y+k+6]=r.z,g[Y+k+7]=0),v===!0&&(r.fromBufferAttribute(L,V),g[Y+k+8]=r.x,g[Y+k+9]=r.y,g[Y+k+10]=r.z,g[Y+k+11]=L.itemSize===4?r.w:1)}}u={count:h,texture:S,size:new He(w,E)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let _=0;for(let v=0;v<c.length;v++)_+=c[v];const y=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function tA(t,e,n,i,r){let s=new WeakMap;function o(c){const f=r.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==f&&(e.update(u),s.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return u}function a(){s=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:o,dispose:a}}const nA={[kp]:"LINEAR_TONE_MAPPING",[Bp]:"REINHARD_TONE_MAPPING",[Hp]:"CINEON_TONE_MAPPING",[Nu]:"ACES_FILMIC_TONE_MAPPING",[Vp]:"AGX_TONE_MAPPING",[Wp]:"NEUTRAL_TONE_MAPPING",[Gp]:"CUSTOM_TONE_MAPPING"};function iA(t,e,n,i,r,s){const o=new Xn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const f=new jt;f.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new vt([0,2,0,0,2,0],2));const h=new Vx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ie(f,h),p=new cm(-1,1,1,-1,0,1);let _=null,y=null,v=!1,d,m=null,x=[],M=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let g=0;g<x.length;g++){const S=x[g];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){x=w,M=x.length>0&&x[0].isRenderPass===!0;const E=o.width,g=o.height;x.length>0&&a===null&&(a=new Xn(E,g,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(E,g,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Co(E,g),s===!0&&(c.format=Nr,c.type=Ro)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<x.length;R++){const b=x[R];b.setSize&&b.setSize(E,g),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(w,E){if(v||w.toneMapping===lr&&x.length===0)return!1;if(m=E,E!==null){const g=E.width,S=E.height;(o.width!==g||o.height!==S)&&this.setSize(g,S)}return M===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=lr,!0},this.hasRenderPass=function(){return M},this.end=function(w,E){w.toneMapping=d,v=!0;let g=o,S=a;for(let R=0;R<x.length;R++){const b=x[R];b.enabled!==!1&&(b.render(w,S,g,E),b.needsSwap!==!1&&(g=S,S=S===a?l:a))}if(_!==w.outputColorSpace||y!==w.toneMapping){_=w.outputColorSpace,y=w.toneMapping,h.defines={},mt.getTransfer(_)===At&&(h.defines.SRGB_TRANSFER="");const R=nA[y];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(m),w.render(u,p),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}const Qx=new Un,Jx=new Co(1,1),jx=new Bx(1),ey=new Lx,ty=new M1,ny=new zx,Mg=[],Sg=[],wg=new Float32Array(16),Eg=new Float32Array(9),Tg=new Float32Array(4);function Uo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Mg[r];if(s===void 0&&(s=new Float32Array(r),Mg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function un(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function fn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function zu(t,e){let n=Sg[e];n===void 0&&(n=new Int32Array(e),Sg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function rA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function sA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(un(n,e))return;t.uniform2fv(this.addr,e),fn(n,e)}}function oA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(un(n,e))return;t.uniform3fv(this.addr,e),fn(n,e)}}function aA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(un(n,e))return;t.uniform4fv(this.addr,e),fn(n,e)}}function lA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(un(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),fn(n,e)}else{if(un(n,i))return;Tg.set(i),t.uniformMatrix2fv(this.addr,!1,Tg),fn(n,i)}}function cA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(un(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),fn(n,e)}else{if(un(n,i))return;Eg.set(i),t.uniformMatrix3fv(this.addr,!1,Eg),fn(n,i)}}function uA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(un(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),fn(n,e)}else{if(un(n,i))return;wg.set(i),t.uniformMatrix4fv(this.addr,!1,wg),fn(n,i)}}function fA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function dA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(un(n,e))return;t.uniform2iv(this.addr,e),fn(n,e)}}function hA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(un(n,e))return;t.uniform3iv(this.addr,e),fn(n,e)}}function pA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(un(n,e))return;t.uniform4iv(this.addr,e),fn(n,e)}}function mA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function gA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(un(n,e))return;t.uniform2uiv(this.addr,e),fn(n,e)}}function vA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(un(n,e))return;t.uniform3uiv(this.addr,e),fn(n,e)}}function _A(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(un(n,e))return;t.uniform4uiv(this.addr,e),fn(n,e)}}function ku(t){return t.version===0&&(t.compareFunction=Ax,t.needsUpdate=!0),t}function xA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=ku(Jx):s=Qx,n.setTexture2D(e||s,r)}function yA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||ty,r)}function MA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=ku(jx):s=ny,n.setTextureCube(e||s,r)}function SA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||ey,r)}function wA(t){switch(t){case 5126:return rA;case 35664:return sA;case 35665:return oA;case 35666:return aA;case 35674:return lA;case 35675:return cA;case 35676:return uA;case 5124:case 35670:return fA;case 35667:case 35671:return dA;case 35668:case 35672:return hA;case 35669:case 35673:return pA;case 5125:return mA;case 36294:return gA;case 36295:return vA;case 36296:return _A;case 35678:case 36198:case 36298:case 36306:case 35682:return xA;case 35679:case 36299:case 36307:return yA;case 35680:case 36300:case 36308:case 36293:return MA;case 36289:case 36303:case 36311:case 36292:return SA}}function EA(t,e){t.uniform1fv(this.addr,e)}function TA(t,e){const n=Uo(e,this.size,2);t.uniform2fv(this.addr,n)}function AA(t,e){const n=Uo(e,this.size,3);t.uniform3fv(this.addr,n)}function bA(t,e){const n=Uo(e,this.size,4);t.uniform4fv(this.addr,n)}function RA(t,e){const n=Uo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function CA(t,e){const n=Uo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function PA(t,e){const n=Uo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function LA(t,e){t.uniform1iv(this.addr,e)}function DA(t,e){t.uniform2iv(this.addr,e)}function IA(t,e){t.uniform3iv(this.addr,e)}function NA(t,e){t.uniform4iv(this.addr,e)}function UA(t,e){t.uniform1uiv(this.addr,e)}function FA(t,e){t.uniform2uiv(this.addr,e)}function OA(t,e){t.uniform3uiv(this.addr,e)}function zA(t,e){t.uniform4uiv(this.addr,e)}function kA(t,e,n){const i=this.cache,r=e.length,s=zu(n,r);un(i,s)||(t.uniform1iv(this.addr,s),fn(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=ku(Jx):o=Qx;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function BA(t,e,n){const i=this.cache,r=e.length,s=zu(n,r);un(i,s)||(t.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||ty,s[o])}function HA(t,e,n){const i=this.cache,r=e.length,s=zu(n,r);un(i,s)||(t.uniform1iv(this.addr,s),fn(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=ku(jx):o=ny;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function GA(t,e,n){const i=this.cache,r=e.length,s=zu(n,r);un(i,s)||(t.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||ey,s[o])}function VA(t){switch(t){case 5126:return EA;case 35664:return TA;case 35665:return AA;case 35666:return bA;case 35674:return RA;case 35675:return CA;case 35676:return PA;case 5124:case 35670:return LA;case 35667:case 35671:return DA;case 35668:case 35672:return IA;case 35669:case 35673:return NA;case 5125:return UA;case 36294:return FA;case 36295:return OA;case 36296:return zA;case 35678:case 36198:case 36298:case 36306:case 35682:return kA;case 35679:case 36299:case 36307:return BA;case 35680:case 36300:case 36308:case 36293:return HA;case 36289:case 36303:case 36311:case 36292:return GA}}class WA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=wA(n.type)}}class XA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=VA(n.type)}}class YA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Gf=/(\w+)(\])?(\[|\.)?/g;function Ag(t,e){t.seq.push(e),t.map[e.id]=e}function qA(t,e,n){const i=t.name,r=i.length;for(Gf.lastIndex=0;;){const s=Gf.exec(i),o=Gf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ag(n,c===void 0?new WA(a,t,e):new XA(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new YA(a),Ag(n,h)),n=h}}}class Pc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);qA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function bg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const $A=37297;let KA=0;function ZA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Rg=new nt;function QA(t){mt._getMatrix(Rg,mt.workingColorSpace,t);const e=`mat3( ${Rg.elements.map(n=>n.toFixed(4))} )`;switch(mt.getTransfer(t)){case ou:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Cg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+ZA(t.getShaderSource(e),a)}else return s}function JA(t,e){const n=QA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const jA={[kp]:"Linear",[Bp]:"Reinhard",[Hp]:"Cineon",[Nu]:"ACESFilmic",[Vp]:"AgX",[Wp]:"Neutral",[Gp]:"Custom"};function e2(t,e){const n=jA[e];return n===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const nc=new X;function t2(){mt.getLuminanceCoefficients(nc);const t=nc.x.toFixed(4),e=nc.y.toFixed(4),n=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n2(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function i2(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function r2(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function ga(t){return t!==""}function Pg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const s2=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(t){return t.replace(s2,o2)}function o2(t,e){const n=at[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kh(n)}const a2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dg(t){return t.replace(a2,l2)}function l2(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ig(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const c2={[wc]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function u2(t){return c2[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const f2={[$a]:"ENVMAP_MODE_REFRACTION"};function d2(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":f2[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const h2={[gx]:"ENVMAP_BLENDING_MULTIPLY",[jS]:"ENVMAP_BLENDING_MIX",[e1]:"ENVMAP_BLENDING_ADD"};function p2(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":h2[t.combine]||"ENVMAP_BLENDING_NONE"}function m2(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=u2(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=d2(n),h=p2(n),u=n2(n),p=i2(s),_=r.createProgram();let y,v,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(ga).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(ga).join(`
`),v.length>0&&(v+=`
`)):(y=[Ig(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),v=[Ig(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==lr?"#define TONE_MAPPING":"",n.toneMapping!==lr?at.tonemapping_pars_fragment:"",n.toneMapping!==lr?e2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,JA("linearToOutputTexel",n.outputColorSpace),t2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ga).join(`
`)),o=kh(o),o=Pg(o,n),o=Lg(o,n),a=kh(a),a=Pg(a,n),a=Lg(a,n),o=Dg(o),a=Dg(a),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",n.glslVersion===N0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===N0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const m=d+y+o,x=d+v+a,M=bg(r,r.VERTEX_SHADER,m),w=bg(r,r.FRAGMENT_SHADER,x);r.attachShader(_,M),r.attachShader(_,w),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function E(b){if(t.debug.checkShaderErrors){const N=r.getProgramInfoLog(_)||"",z=r.getShaderInfoLog(M)||"",O=r.getShaderInfoLog(w)||"",L=N.trim(),Y=z.trim(),V=O.trim();let k=!0,G=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(k=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,_,M,w);else{const D=Cg(r,M,"vertex"),K=Cg(r,w,"fragment");yt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+D+`
`+K)}else L!==""?Je("WebGLProgram: Program Info Log:",L):(Y===""||V==="")&&(G=!1);G&&(b.diagnostics={runnable:k,programLog:L,vertexShader:{log:Y,prefix:y},fragmentShader:{log:V,prefix:v}})}r.deleteShader(M),r.deleteShader(w),g=new Pc(r,_),S=r2(r,_)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(_,$A)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=KA++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=w,this}let g2=0;class v2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new _2(e),n.set(e,i)),i}}class _2{constructor(e){this.id=g2++,this.code=e,this.usedTimes=0}}function x2(t){return t===Es||t===iu||t===ru}function y2(t,e,n,i,r,s){const o=new jp,a=new v2,l=new Set,c=[],f=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,S,R,b,N,z){const O=b.fog,L=N.geometry,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?b.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=e.get(g.envMap||Y,V),G=u[g.type];let D=i.precision;g.precision!==null&&(D=i.getMaxPrecision(g.precision),D!==g.precision&&Je("WebGLProgram.getParameters:",g.precision,"not supported, using",D,"instead."));const K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,te=K!==void 0?K.length:0;let he=0;L.morphAttributes.position!==void 0&&(he=1),L.morphAttributes.normal!==void 0&&(he=2),L.morphAttributes.color!==void 0&&(he=3);let pe,J,fe,me;if(G){const Me=Xi[G];pe=Me.vertexShader,J=Me.fragmentShader}else{pe=g.vertexShader,J=g.fragmentShader;const Me=a.getVertexShaderStage(g),Ze=a.getFragmentShaderStage(g);a.update(g,Me,Ze),fe=Me.id,me=Ze.id}const ve=t.getRenderTarget(),ue=t.state.buffers.depth.getReversed(),Te=N.isInstancedMesh===!0,$e=N.isBatchedMesh===!0,ke=!!g.map,it=!!g.matcap,qe=!!k,Ye=qe&&k.isPMREMTexture===!0,ct=!!g.aoMap,ht=!!g.lightMap,Ke=!!g.bumpMap&&g.wireframe===!1,lt=!!g.normalMap,Bt=!!g.displacementMap,Ve=!!g.emissiveMap,Lt=!!g.metalnessMap,Dt=!!g.roughnessMap,qt=g.anisotropy>0,W=g.clearcoat>0,zt=g.diffuseRoughness>0,je=g.dispersion>0,et=g.retroreflectivity>0,xe=g.iridescence>0,_t=g.sheen>0,Ce=g.transmission>0,Ne=qt&&!!g.anisotropyMap,C=W&&!!g.clearcoatMap,T=W&&!!g.clearcoatNormalMap,j=W&&!!g.clearcoatRoughnessMap,U=zt&&!!g.diffuseRoughnessMap,B=xe&&!!g.iridescenceMap,$=xe&&!!g.iridescenceThicknessMap,ae=_t&&!!g.sheenColorMap,q=_t&&!!g.sheenRoughnessMap,I=!!g.specularMap,oe=!!g.specularColorMap,P=!!g.specularIntensityMap,se=Ce&&!!g.transmissionMap,Q=Ce&&!!g.thicknessMap,F=!!g.gradientMap,Z=!!g.alphaMap,re=g.alphaTest>0,le=!!g.alphaHash,_e=!!g.extensions;let ce=lr;g.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(ce=t.toneMapping);const Ae=Ye?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,We={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:pe,fragmentShader:J,defines:g.defines,customVertexShaderID:fe,customFragmentShaderID:me,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:D,batching:$e,batchingColor:$e&&N._colorsTexture!==null,instancing:Te,instancingColor:Te&&N.instanceColor!==null,instancingMorph:Te&&N.morphTexture!==null,outputColorSpace:ve===null?t.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ke,matcap:it,envMap:qe,envMapMode:qe&&k.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?Ae.length-1:null,envMapSize:Ye?Ae[0].width:null,aoMap:ct,lightMap:ht,bumpMap:Ke,normalMap:lt,displacementMap:Bt,emissiveMap:Ve,normalMapObjectSpace:lt&&g.normalMapType===i1,normalMapTangentSpace:lt&&g.normalMapType===Ih,packedNormalMap:lt&&g.normalMapType===Ih&&x2(g.normalMap.format),metalnessMap:Lt,roughnessMap:Dt,anisotropy:qt,anisotropyMap:Ne,clearcoat:W,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:zt,diffuseRoughnessMap:U,dispersion:je,retroreflection:et,iridescence:xe,iridescenceMap:B,iridescenceThicknessMap:$,sheen:_t,sheenColorMap:ae,sheenRoughnessMap:q,specularMap:I,specularColorMap:oe,specularIntensityMap:P,transmission:Ce,transmissionMap:se,thicknessMap:Q,gradientMap:F,opaque:g.transparent===!1&&g.blending===Ra&&g.alphaToCoverage===!1,alphaMap:Z,alphaTest:re,alphaHash:le,combine:g.combine,mapUv:ke&&p(g.map.channel),aoMapUv:ct&&p(g.aoMap.channel),lightMapUv:ht&&p(g.lightMap.channel),bumpMapUv:Ke&&p(g.bumpMap.channel),normalMapUv:lt&&p(g.normalMap.channel),displacementMapUv:Bt&&p(g.displacementMap.channel),emissiveMapUv:Ve&&p(g.emissiveMap.channel),metalnessMapUv:Lt&&p(g.metalnessMap.channel),roughnessMapUv:Dt&&p(g.roughnessMap.channel),anisotropyMapUv:Ne&&p(g.anisotropyMap.channel),clearcoatMapUv:C&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:U&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:B&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:$&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:q&&p(g.sheenRoughnessMap.channel),specularMapUv:I&&p(g.specularMap.channel),specularColorMapUv:oe&&p(g.specularColorMap.channel),specularIntensityMapUv:P&&p(g.specularIntensityMap.channel),transmissionMapUv:se&&p(g.transmissionMap.channel),thicknessMapUv:Q&&p(g.thicknessMap.channel),alphaMapUv:Z&&p(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(lt||qt),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(ke||Z),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&lt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:he,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:z.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:ce,decodeVideoTexture:ke&&g.map.isVideoTexture===!0&&mt.getTransfer(g.map.colorSpace)===At,decodeVideoTextureEmissive:Ve&&g.emissiveMap.isVideoTexture===!0&&mt.getTransfer(g.emissiveMap.colorSpace)===At,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===xi,flipSided:g.side===Nn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:_e&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&g.extensions.multiDraw===!0||$e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function y(g){const S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(const R in g.defines)S.push(R),S.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(v(S,g),d(S,g),S.push(t.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function v(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function d(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function m(g){const S=u[g.type];let R;if(S){const b=Xi[S];R=ja.clone(b.uniforms)}else R=g.uniforms;return R}function x(g,S){let R=f.get(S);return R!==void 0?++R.usedTimes:(R=new m2(t,S,g,r),c.push(R),f.set(S,R)),R}function M(g){if(--g.usedTimes===0){const S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),f.delete(g.cacheKey),g.destroy()}}function w(g){a.remove(g)}function E(){a.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:m,acquireProgram:x,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:E}}function M2(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function S2(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Ng(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Ug(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,_,y,v,d){let m=t[e];return m===void 0?(m={id:u.id,object:u,geometry:p,material:_,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:v,group:d},t[e]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=_,m.materialVariant=o(u),m.groupOrder=y,m.renderOrder=u.renderOrder,m.z=v,m.group=d),e++,m}function l(u,p,_,y,v,d,m){m.reversedDepth===!0&&(v=-v);const x=a(u,p,_,y,v,d);_.transmission>0?i.push(x):_.transparent===!0?r.push(x):n.push(x)}function c(u,p,_,y,v,d){const m=a(u,p,_,y,v,d);_.transmission>0?i.unshift(m):_.transparent===!0?r.unshift(m):n.unshift(m)}function f(u,p){n.length>1&&n.sort(u||S2),i.length>1&&i.sort(p||Ng),r.length>1&&r.sort(p||Ng)}function h(){for(let u=e,p=t.length;u<p;u++){const _=t[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:f}}function w2(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Ug,t.set(i,[o])):r>=s.length?(o=new Ug,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function E2(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new X,color:new Ge};break;case"SpotLight":n={position:new X,direction:new X,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new X,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":n={direction:new X,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":n={color:new Ge,position:new X,halfWidth:new X,halfHeight:new X};break}return t[e.id]=n,n}}}function T2(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let A2=0;function b2(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function R2(t){const e=new E2,n=T2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);const r=new X,s=new Et,o=new Et;function a(c){let f=0,h=0,u=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,_=0,y=0,v=0,d=0,m=0,x=0,M=0,w=0,E=0,g=0,S=0,R=0,b=0;c.sort(b2);for(let z=0,O=c.length;z<O;z++){const L=c[z],Y=L.color,V=L.intensity,k=L.distance;let G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Es?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=Y.r*V,h+=Y.g*V,u+=Y.b*V;else if(L.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(L.sh.coefficients[D],V);b++}else if(L.isSunLight){const D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,te=n.get(L);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[_]=te,i.sunShadowMap[_]=G;const he=K.getViewportCount();for(let pe=0;pe<he;pe++)i.sunShadowMatrix[y+pe]=K.getMatrix(pe),i.sunShadowCascade[y+pe]=K._cascadeData[pe];y+=he,_++}i.sun[p]=D,p++}else if(L.isDirectionalLight){const D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,te=n.get(L);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.directionalShadow[v]=te,i.directionalShadowMap[v]=G,i.directionalShadowMatrix[v]=L.shadow.matrix,w++}i.directional[v]=D,v++}else if(L.isSpotLight){const D=e.get(L);D.position.setFromMatrixPosition(L.matrixWorld),D.color.copy(Y).multiplyScalar(V),D.distance=k,D.coneCos=Math.cos(L.angle),D.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),D.decay=L.decay,i.spot[m]=D;const K=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,K.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[m]=K.matrix,L.castShadow){const te=n.get(L);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.spotShadow[m]=te,i.spotShadowMap[m]=G,g++}m++}else if(L.isRectAreaLight){const D=e.get(L);D.color.copy(Y).multiplyScalar(V),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),i.rectArea[x]=D,x++}else if(L.isPointLight){const D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),D.distance=L.distance,D.decay=L.decay,L.castShadow){const K=L.shadow,te=n.get(L);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,te.shadowCameraNear=K.camera.near,te.shadowCameraFar=K.camera.far,i.pointShadow[d]=te,i.pointShadowMap[d]=G,i.pointShadowMatrix[d]=L.shadow.matrix,E++}i.point[d]=D,d++}else if(L.isHemisphereLight){const D=e.get(L);D.skyColor.copy(L.color).multiplyScalar(V),D.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[M]=D,M++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;const N=i.hash;(N.sunLength!==p||N.directionalLength!==v||N.pointLength!==d||N.spotLength!==m||N.rectAreaLength!==x||N.hemiLength!==M||N.numSunShadows!==_||N.numDirectionalShadows!==w||N.numPointShadows!==E||N.numSpotShadows!==g||N.numSpotMaps!==S||N.numLightProbes!==b)&&(i.sun.length=p,i.directional.length=v,i.spot.length=m,i.rectArea.length=x,i.point.length=d,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=b,N.sunLength=p,N.directionalLength=v,N.pointLength=d,N.spotLength=m,N.rectAreaLength=x,N.hemiLength=M,N.numSunShadows=_,N.numDirectionalShadows=w,N.numPointShadows=E,N.numSpotShadows=g,N.numSpotMaps=S,N.numLightProbes=b,i.version=A2++)}function l(c,f){let h=0,u=0,p=0,_=0,y=0,v=0;const d=f.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){const M=c[m];if(M.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),h++}else if(M.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),u++}else if(M.isSpotLight){const w=i.spot[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),_++}else if(M.isRectAreaLight){const w=i.rectArea[y];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),o.identity(),s.copy(M.matrixWorld),s.premultiply(d),o.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){const w=i.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function Fg(t){const e=new R2(t),n=[],i=[],r=[];function s(h){f.camera=h,n.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):n.push(h)}function a(h){i.push(h)}function l(){e.setup(n),r.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){e.setupView(n,h)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function C2(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Fg(t),e.set(r,[a])):s>=o.length?(a=new Fg(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const P2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L2=`uniform sampler2D shadow_pass;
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
}`,D2=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],I2=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Og=new Et,ia=new X,Vf=new X;function N2(t,e,n){let i=new Qa;const r=new He,s=new He,o=new Wt,a=new Y1,l=new q1,c={},f=n.maxTextureSize,h={[Ss]:Nn,[Nn]:Ss,[xi]:xi},u=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:P2,fragmentShader:L2}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const _=new jt;_.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ie(_,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wc;let d=this.type;this.render=function(E,g,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===hx&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wc);const R=t.getRenderTarget(),b=t.getActiveCubeFace(),N=t.getActiveMipmapLevel(),z=t.state;z.setBlending(ms),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const O=d!==this.type;O&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(Y=>Y.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,Y=E.length;L<Y;L++){const V=E[L],k=V.shadow;if(k===void 0){Je("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const G=k.getFrameExtents();r.multiply(G),s.copy(k.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/G.x),r.x=s.x*G.x,k.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/G.y),r.y=s.y*G.y,k.mapSize.y=s.y));const D=t.state.buffers.depth.getReversed();if(k.camera._reversedDepth=D,k.map===null||O===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===pa){if(V.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Xn(r.x,r.y,{format:Es,type:Wn,minFilter:Jn,magFilter:Jn,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new Co(r.x,r.y,Ui),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=qr,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=wn,k.map.depthTexture.magFilter=wn}else V.isPointLight?(k.map=new um(r.x),k.map.depthTexture=new Bx(r.x,Ki)):(k.map=new Xn(r.x,r.y),k.map.depthTexture=new Co(r.x,r.y,Ki)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=qr,this.type===wc?(k.map.depthTexture.compareFunction=D?Tx:Ex,k.map.depthTexture.minFilter=Jn,k.map.depthTexture.magFilter=Jn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=wn,k.map.depthTexture.magFilter=wn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const K=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,S);const te=k.camera.layers.mask&4294967294?k.camera.layers:S.layers;for(let he=0;he<K;he++){const pe=k.getCamera(he);if(V.isPointLight){const J=k.camera,fe=k.matrix,me=V.distance||J.far;me!==J.far&&(J.far=me,J.updateProjectionMatrix()),ia.setFromMatrixPosition(V.matrixWorld),J.position.copy(ia),Vf.copy(J.position),Vf.add(D2[he]),J.up.copy(I2[he]),J.lookAt(Vf),J.updateMatrixWorld(),fe.makeTranslation(-ia.x,-ia.y,-ia.z),Og.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Og,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)t.setRenderTarget(k.map,he),t.clear();else{he===0&&(t.setRenderTarget(k.map),t.clear());const J=k.getViewport(he);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),z.viewport(o)}i=k.getFrustum(he),M(g,S,pe,V,te,this.type)}k.isPointLightShadow!==!0&&this.type===pa&&m(k,S),k.needsUpdate=!1}d=this.type,v.needsUpdate=!1,t.setRenderTarget(R,b,N)};function m(E,g){const S=e.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Xn(r.x,r.y,{format:Es,type:Wn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(g,null,S,u,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(g,null,S,p,y,null)}function x(E,g,S,R){let b=null;const N=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)b=N;else if(b=S.isPointLight===!0?l:a,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const z=b.uuid,O=g.uuid;let L=c[z];L===void 0&&(L={},c[z]=L);let Y=L[O];Y===void 0&&(Y=b.clone(),L[O]=Y,g.addEventListener("dispose",w)),b=Y}if(b.visible=g.visible,b.wireframe=g.wireframe,R===pa?b.side=g.shadowSide!==null?g.shadowSide:g.side:b.side=g.shadowSide!==null?g.shadowSide:h[g.side],b.alphaMap=g.alphaMap,b.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,b.map=g.map,b.clipShadows=g.clipShadows,b.clippingPlanes=g.clippingPlanes,b.clipIntersection=g.clipIntersection,b.displacementMap=g.displacementMap,b.displacementScale=g.displacementScale,b.displacementBias=g.displacementBias,b.wireframeLinewidth=g.wireframeLinewidth,b.linewidth=g.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const z=t.properties.get(b);z.light=S}return b}function M(E,g,S,R,b,N){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===pa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const L=e.update(E),Y=E.material;if(Array.isArray(Y)){const V=L.groups;for(let k=0,G=V.length;k<G;k++){const D=V[k],K=Y[D.materialIndex];if(K&&K.visible){const te=x(E,K,R,N);E.onBeforeShadow(t,E,g,S,L,te,D),t.renderBufferDirect(S,null,L,te,E,D),E.onAfterShadow(t,E,g,S,L,te,D)}}}else if(Y.visible){const V=x(E,Y,R,N);E.onBeforeShadow(t,E,g,S,L,V,null),t.renderBufferDirect(S,null,L,V,E,null),E.onAfterShadow(t,E,g,S,L,V,null)}}const O=E.children;for(let L=0,Y=O.length;L<Y;L++)M(O[L],g,S,R,b,N)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const R=c[S],b=E.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}function U2(t,e){function n(){let P=!1;const se=new Wt;let Q=null;const F=new Wt(0,0,0,0);return{setMask:function(Z){Q!==Z&&!P&&(t.colorMask(Z,Z,Z,Z),Q=Z)},setLocked:function(Z){P=Z},setClear:function(Z,re,le,_e,ce){ce===!0&&(Z*=_e,re*=_e,le*=_e),se.set(Z,re,le,_e),F.equals(se)===!1&&(t.clearColor(Z,re,le,_e),F.copy(se))},reset:function(){P=!1,Q=null,F.set(-1,0,0,0)}}}function i(){let P=!1,se=!1,Q=null,F=null,Z=null;return{setReversed:function(re){if(se!==re){const le=e.get("EXT_clip_control");re?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),se=re;const _e=Z;Z=null,this.setClear(_e)}},getReversed:function(){return se},setTest:function(re){re?ue(t.DEPTH_TEST):Te(t.DEPTH_TEST)},setMask:function(re){Q!==re&&!P&&(t.depthMask(re),Q=re)},setFunc:function(re){if(se&&(re=h1[re]),F!==re){switch(re){case Kd:t.depthFunc(t.NEVER);break;case Zd:t.depthFunc(t.ALWAYS);break;case Qd:t.depthFunc(t.LESS);break;case qa:t.depthFunc(t.LEQUAL);break;case Jd:t.depthFunc(t.EQUAL);break;case jd:t.depthFunc(t.GEQUAL);break;case eh:t.depthFunc(t.GREATER);break;case th:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}F=re}},setLocked:function(re){P=re},setClear:function(re){Z!==re&&(Z=re,se&&(re=1-re),t.clearDepth(re))},reset:function(){P=!1,Q=null,F=null,Z=null,se=!1}}}function r(){let P=!1,se=null,Q=null,F=null,Z=null,re=null,le=null,_e=null,ce=null;return{setTest:function(Ae){P||(Ae?ue(t.STENCIL_TEST):Te(t.STENCIL_TEST))},setMask:function(Ae){se!==Ae&&!P&&(t.stencilMask(Ae),se=Ae)},setFunc:function(Ae,We,Me){(Q!==Ae||F!==We||Z!==Me)&&(t.stencilFunc(Ae,We,Me),Q=Ae,F=We,Z=Me)},setOp:function(Ae,We,Me){(re!==Ae||le!==We||_e!==Me)&&(t.stencilOp(Ae,We,Me),re=Ae,le=We,_e=Me)},setLocked:function(Ae){P=Ae},setClear:function(Ae){ce!==Ae&&(t.clearStencil(Ae),ce=Ae)},reset:function(){P=!1,se=null,Q=null,F=null,Z=null,re=null,le=null,_e=null,ce=null}}}const s=new n,o=new i,a=new r;let l={};const c=new WeakMap;let f={},h={},u={},p=new WeakMap,_=[],y=null,v=!1,d=null,m=null,x=null,M=null,w=null,E=null,g=null,S=new Ge(0,0,0),R=0,b=!1,N=null,z=null,O=null,L=null,Y=null;const V=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,G=0;const D=t.getParameter(t.VERSION);D.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(D)[1]),k=G>=1):D.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),k=G>=2);let K=null,te={};const he=t.getParameter(t.SCISSOR_BOX),pe=t.getParameter(t.VIEWPORT),J=new Wt().fromArray(he),fe=new Wt().fromArray(pe);function me(P,se,Q,F){const Z=new Uint8Array(4),re=t.createTexture();t.bindTexture(P,re),t.texParameteri(P,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(P,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let le=0;le<Q;le++)P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY?t.texImage3D(se,0,t.RGBA,1,1,F,0,t.RGBA,t.UNSIGNED_BYTE,Z):t.texImage2D(se+le,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Z);return re}const ve={};ve[t.TEXTURE_2D]=me(t.TEXTURE_2D,t.TEXTURE_2D,1),ve[t.TEXTURE_CUBE_MAP]=me(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[t.TEXTURE_2D_ARRAY]=me(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ve[t.TEXTURE_3D]=me(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(t.DEPTH_TEST),o.setFunc(qa),Ke(!1),lt(L0),ue(t.CULL_FACE),ct(ms);function ue(P){f[P]!==!0&&(t.enable(P),f[P]=!0)}function Te(P){f[P]!==!1&&(t.disable(P),f[P]=!1)}function $e(P,se){return u[P]!==se?(t.bindFramebuffer(P,se),u[P]=se,P===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=se),P===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=se),!0):!1}function ke(P,se){let Q=_,F=!1;if(P){Q=p.get(se),Q===void 0&&(Q=[],p.set(se,Q));const Z=P.textures;if(Q.length!==Z.length||Q[0]!==t.COLOR_ATTACHMENT0){for(let re=0,le=Z.length;re<le;re++)Q[re]=t.COLOR_ATTACHMENT0+re;Q.length=Z.length,F=!0}}else Q[0]!==t.BACK&&(Q[0]=t.BACK,F=!0);F&&t.drawBuffers(Q)}function it(P){return y!==P?(t.useProgram(P),y=P,!0):!1}const qe={[Qs]:t.FUNC_ADD,[FS]:t.FUNC_SUBTRACT,[OS]:t.FUNC_REVERSE_SUBTRACT};qe[zS]=t.MIN,qe[kS]=t.MAX;const Ye={[BS]:t.ZERO,[HS]:t.ONE,[GS]:t.SRC_COLOR,[px]:t.SRC_ALPHA,[$S]:t.SRC_ALPHA_SATURATE,[YS]:t.DST_COLOR,[WS]:t.DST_ALPHA,[VS]:t.ONE_MINUS_SRC_COLOR,[mx]:t.ONE_MINUS_SRC_ALPHA,[qS]:t.ONE_MINUS_DST_COLOR,[XS]:t.ONE_MINUS_DST_ALPHA,[KS]:t.CONSTANT_COLOR,[ZS]:t.ONE_MINUS_CONSTANT_COLOR,[QS]:t.CONSTANT_ALPHA,[JS]:t.ONE_MINUS_CONSTANT_ALPHA};function ct(P,se,Q,F,Z,re,le,_e,ce,Ae){if(P===ms){v===!0&&(Te(t.BLEND),v=!1);return}if(v===!1&&(ue(t.BLEND),v=!0),P!==US){if(P!==d||Ae!==b){if((m!==Qs||w!==Qs)&&(t.blendEquation(t.FUNC_ADD),m=Qs,w=Qs),Ae)switch(P){case Ra:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Yr:t.blendFunc(t.ONE,t.ONE);break;case D0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case I0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:yt("WebGLState: Invalid blending: ",P);break}else switch(P){case Ra:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Yr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case D0:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case I0:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",P);break}x=null,M=null,E=null,g=null,S.set(0,0,0),R=0,d=P,b=Ae}return}Z=Z||se,re=re||Q,le=le||F,(se!==m||Z!==w)&&(t.blendEquationSeparate(qe[se],qe[Z]),m=se,w=Z),(Q!==x||F!==M||re!==E||le!==g)&&(t.blendFuncSeparate(Ye[Q],Ye[F],Ye[re],Ye[le]),x=Q,M=F,E=re,g=le),(_e.equals(S)===!1||ce!==R)&&(t.blendColor(_e.r,_e.g,_e.b,ce),S.copy(_e),R=ce),d=P,b=!1}function ht(P,se){P.side===xi?Te(t.CULL_FACE):ue(t.CULL_FACE);let Q=P.side===Nn;se&&(Q=!Q),Ke(Q),P.blending===Ra&&P.transparent===!1?ct(ms):ct(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);const F=P.stencilWrite;a.setTest(F),F&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ve(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ue(t.SAMPLE_ALPHA_TO_COVERAGE):Te(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(P){N!==P&&(P?t.frontFace(t.CW):t.frontFace(t.CCW),N=P)}function lt(P){P!==IS?(ue(t.CULL_FACE),P!==z&&(P===L0?t.cullFace(t.BACK):P===NS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Te(t.CULL_FACE),z=P}function Bt(P){P!==O&&(k&&t.lineWidth(P),O=P)}function Ve(P,se,Q){P?(ue(t.POLYGON_OFFSET_FILL),(L!==se||Y!==Q)&&(L=se,Y=Q,o.getReversed()&&(se=-se,Q=-Q),t.polygonOffset(se,Q))):Te(t.POLYGON_OFFSET_FILL)}function Lt(P){P?ue(t.SCISSOR_TEST):Te(t.SCISSOR_TEST)}function Dt(P){P===void 0&&(P=t.TEXTURE0+V-1),K!==P&&(t.activeTexture(P),K=P)}function qt(P,se,Q){Q===void 0&&(K===null?Q=t.TEXTURE0+V-1:Q=K);let F=te[Q];F===void 0&&(F={type:void 0,texture:void 0},te[Q]=F),(F.type!==P||F.texture!==se)&&(K!==Q&&(t.activeTexture(Q),K=Q),t.bindTexture(P,se||ve[P]),F.type=P,F.texture=se)}function W(){const P=te[K];P!==void 0&&P.type!==void 0&&(t.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function zt(){try{t.compressedTexImage2D(...arguments)}catch(P){yt("WebGLState:",P)}}function je(){try{t.compressedTexImage3D(...arguments)}catch(P){yt("WebGLState:",P)}}function et(){try{t.texSubImage2D(...arguments)}catch(P){yt("WebGLState:",P)}}function xe(){try{t.texSubImage3D(...arguments)}catch(P){yt("WebGLState:",P)}}function _t(){try{t.compressedTexSubImage2D(...arguments)}catch(P){yt("WebGLState:",P)}}function Ce(){try{t.compressedTexSubImage3D(...arguments)}catch(P){yt("WebGLState:",P)}}function Ne(){try{t.texStorage2D(...arguments)}catch(P){yt("WebGLState:",P)}}function C(){try{t.texStorage3D(...arguments)}catch(P){yt("WebGLState:",P)}}function T(){try{t.texImage2D(...arguments)}catch(P){yt("WebGLState:",P)}}function j(){try{t.texImage3D(...arguments)}catch(P){yt("WebGLState:",P)}}function U(P){return h[P]!==void 0?h[P]:t.getParameter(P)}function B(P,se){h[P]!==se&&(t.pixelStorei(P,se),h[P]=se)}function $(P){J.equals(P)===!1&&(t.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function ae(P){fe.equals(P)===!1&&(t.viewport(P.x,P.y,P.z,P.w),fe.copy(P))}function q(P,se){let Q=c.get(se);Q===void 0&&(Q=new WeakMap,c.set(se,Q));let F=Q.get(P);F===void 0&&(F=t.getUniformBlockIndex(se,P.name),t.uniformBlockBinding(se,F,F),Q.set(P,F))}function I(P,se,Q){const Z=c.get(se).get(P);l[Z]!==Q&&(t.bindBufferBase(t.UNIFORM_BUFFER,Z,Q),l[Z]=Q)}function oe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},h={},K=null,te={},u={},l={},p=new WeakMap,_=[],y=null,v=!1,d=null,m=null,x=null,M=null,w=null,E=null,g=null,S=new Ge(0,0,0),R=0,b=!1,N=null,z=null,O=null,L=null,Y=null,J.set(0,0,t.canvas.width,t.canvas.height),fe.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ue,disable:Te,bindFramebuffer:$e,drawBuffers:ke,useProgram:it,setBlending:ct,setMaterial:ht,setFlipSided:Ke,setCullFace:lt,setLineWidth:Bt,setPolygonOffset:Ve,setScissorTest:Lt,activeTexture:Dt,bindTexture:qt,unbindTexture:W,compressedTexImage2D:zt,compressedTexImage3D:je,texImage2D:T,texImage3D:j,pixelStorei:B,getParameter:U,updateUBOMapping:q,uniformBlockBinding:I,texStorage2D:Ne,texStorage3D:C,texSubImage2D:et,texSubImage3D:xe,compressedTexSubImage2D:_t,compressedTexSubImage3D:Ce,scissor:$,viewport:ae,reset:oe}}function F2(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,f=new WeakMap,h=new Set;let u;const p=new WeakMap,_=new Set,y=new FinalizationRegistry(C=>_.delete(C));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,T){return v?new OffscreenCanvas(C,T):au("canvas")}function m(C,T,j){let U=1;const B=Ne(C);if((B.width>j||B.height>j)&&(U=j/Math.max(B.width,B.height)),U<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const $=Math.floor(U*B.width),ae=Math.floor(U*B.height);u===void 0&&(u=d($,ae));const q=T?d($,ae):u;return q.width=$,q.height=ae,q.getContext("2d").drawImage(C,0,0,$,ae),Je("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+$+"x"+ae+")."),q}else return"data"in C&&Je("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),C;return C}function x(C){return C.generateMipmaps}function M(C){t.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(C,T,j,U,B,$=!1){if(C!==null){if(t[C]!==void 0)return t[C];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ae;U&&(ae=e.get("EXT_texture_norm16"),ae||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=T;if(T===t.RED&&(j===t.FLOAT&&(q=t.R32F),j===t.HALF_FLOAT&&(q=t.R16F),j===t.UNSIGNED_BYTE&&(q=t.R8),j===t.UNSIGNED_SHORT&&ae&&(q=ae.R16_EXT),j===t.SHORT&&ae&&(q=ae.R16_SNORM_EXT)),T===t.RED_INTEGER&&(j===t.UNSIGNED_BYTE&&(q=t.R8UI),j===t.UNSIGNED_SHORT&&(q=t.R16UI),j===t.UNSIGNED_INT&&(q=t.R32UI),j===t.BYTE&&(q=t.R8I),j===t.SHORT&&(q=t.R16I),j===t.INT&&(q=t.R32I)),T===t.RG&&(j===t.FLOAT&&(q=t.RG32F),j===t.HALF_FLOAT&&(q=t.RG16F),j===t.UNSIGNED_BYTE&&(q=t.RG8),j===t.UNSIGNED_SHORT&&ae&&(q=ae.RG16_EXT),j===t.SHORT&&ae&&(q=ae.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(j===t.UNSIGNED_BYTE&&(q=t.RG8UI),j===t.UNSIGNED_SHORT&&(q=t.RG16UI),j===t.UNSIGNED_INT&&(q=t.RG32UI),j===t.BYTE&&(q=t.RG8I),j===t.SHORT&&(q=t.RG16I),j===t.INT&&(q=t.RG32I)),T===t.RGB_INTEGER&&(j===t.UNSIGNED_BYTE&&(q=t.RGB8UI),j===t.UNSIGNED_SHORT&&(q=t.RGB16UI),j===t.UNSIGNED_INT&&(q=t.RGB32UI),j===t.BYTE&&(q=t.RGB8I),j===t.SHORT&&(q=t.RGB16I),j===t.INT&&(q=t.RGB32I)),T===t.RGBA_INTEGER&&(j===t.UNSIGNED_BYTE&&(q=t.RGBA8UI),j===t.UNSIGNED_SHORT&&(q=t.RGBA16UI),j===t.UNSIGNED_INT&&(q=t.RGBA32UI),j===t.BYTE&&(q=t.RGBA8I),j===t.SHORT&&(q=t.RGBA16I),j===t.INT&&(q=t.RGBA32I)),T===t.RGB&&(j===t.UNSIGNED_SHORT&&ae&&(q=ae.RGB16_EXT),j===t.SHORT&&ae&&(q=ae.RGB16_SNORM_EXT),j===t.UNSIGNED_INT_5_9_9_9_REV&&(q=t.RGB9_E5),j===t.UNSIGNED_INT_10F_11F_11F_REV&&(q=t.R11F_G11F_B10F)),T===t.RGBA){const I=$?ou:mt.getTransfer(B);j===t.FLOAT&&(q=t.RGBA32F),j===t.HALF_FLOAT&&(q=t.RGBA16F),j===t.UNSIGNED_BYTE&&(q=I===At?t.SRGB8_ALPHA8:t.RGBA8),j===t.UNSIGNED_SHORT&&ae&&(q=ae.RGBA16_EXT),j===t.SHORT&&ae&&(q=ae.RGBA16_SNORM_EXT),j===t.UNSIGNED_SHORT_4_4_4_4&&(q=t.RGBA4),j===t.UNSIGNED_SHORT_5_5_5_1&&(q=t.RGB5_A1)}return(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function g(C,T){let j;return C?T===null||T===Ki||T===Ro?j=t.DEPTH24_STENCIL8:T===Ui?j=t.DEPTH32F_STENCIL8:T===Ka&&(j=t.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ki||T===Ro?j=t.DEPTH_COMPONENT24:T===Ui?j=t.DEPTH_COMPONENT32F:T===Ka&&(j=t.DEPTH_COMPONENT16),j}function S(C,T){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==wn&&C.minFilter!==Jn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){const T=new WeakRef(C);i.get(C).__ref=T,_.add(T),y.register(C,T,T)}function b(C){const T=i.get(C).__ref;T!==void 0&&(_.delete(T),y.unregister(T))}function N(C){O(C.target)}function z(C){L(C.target)}function O(C){C.removeEventListener("dispose",N),b(C),V(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&h.delete(C)}function L(C){C.removeEventListener("dispose",z),b(C),G(C)}function Y(){for(const C of _){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):O(T))}_.clear(),h.clear()}function V(C){const T=i.get(C);if(T.__webglInit===void 0)return;const j=C.source,U=p.get(j);if(U){const B=U[T.__cacheKey];B.usedTimes--,B.usedTimes===0&&k(C),Object.keys(U).length===0&&p.delete(j)}i.remove(C)}function k(C){const T=i.get(C);t.deleteTexture(T.__webglTexture);const j=C.source,U=p.get(j);delete U[T.__cacheKey],o.memory.textures--}function G(C){const T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const j=C.depthTexture;if(j&&j.renderTarget===C&&O(j),C.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(T.__webglFramebuffer[B]))for(let $=0;$<T.__webglFramebuffer[B].length;$++)t.deleteFramebuffer(T.__webglFramebuffer[B][$]);else t.deleteFramebuffer(T.__webglFramebuffer[B]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[B])}else{if(Array.isArray(T.__webglFramebuffer))for(let B=0;B<T.__webglFramebuffer.length;B++)t.deleteFramebuffer(T.__webglFramebuffer[B]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let B=0;B<T.__webglColorRenderbuffer.length;B++)T.__webglColorRenderbuffer[B]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[B]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const U=C.textures;for(let B=0,$=U.length;B<$;B++){const ae=i.get(U[B]);ae.__webglTexture&&(t.deleteTexture(ae.__webglTexture),o.memory.textures--),i.remove(U[B])}i.remove(C)}let D=0;function K(){D=0}function te(){return D}function he(C){D=C}function pe(){const C=D;return C>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),D+=1,C}function J(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function fe(C,T){const j=i.get(C);if(C.isVideoTexture&&_t(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&j.__version!==C.version){const U=C.image;if(U===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(j,C,T);return}}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,j.__webglTexture,t.TEXTURE0+T)}function me(C,T){const j=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){ht(j,C,T);return}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,j.__webglTexture,t.TEXTURE0+T)}function ve(C,T){const j=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){ht(j,C,T);return}n.bindTexture(t.TEXTURE_3D,j.__webglTexture,t.TEXTURE0+T)}function ue(C,T){const j=i.get(C);if(C.version>0&&j.__version!==C.version){Ke(j,C,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,j.__webglTexture,t.TEXTURE0+T)}const Te={[ws]:t.REPEAT,[or]:t.CLAMP_TO_EDGE,[nh]:t.MIRRORED_REPEAT},$e={[wn]:t.NEAREST,[t1]:t.NEAREST_MIPMAP_NEAREST,[Al]:t.NEAREST_MIPMAP_LINEAR,[Jn]:t.LINEAR,[mf]:t.LINEAR_MIPMAP_NEAREST,[Ir]:t.LINEAR_MIPMAP_LINEAR},ke={[s1]:t.NEVER,[Ax]:t.ALWAYS,[o1]:t.LESS,[Ex]:t.LEQUAL,[a1]:t.EQUAL,[Tx]:t.GEQUAL,[l1]:t.GREATER,[c1]:t.NOTEQUAL};function it(C,T){if(T.type===Ui&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Jn||T.magFilter===mf||T.magFilter===Al||T.magFilter===Ir||T.minFilter===Jn||T.minFilter===mf||T.minFilter===Al||T.minFilter===Ir)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,Te[T.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,Te[T.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,Te[T.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,$e[T.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,$e[T.minFilter]),T.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,ke[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===wn||T.minFilter!==Al&&T.minFilter!==Ir||T.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function qe(C,T){let j=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",N),R(T));const U=T.source;let B=p.get(U);B===void 0&&(B={},p.set(U,B));const $=J(T);if($!==C.__cacheKey){B[$]===void 0&&(B[$]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,j=!0),B[$].usedTimes++;const ae=B[C.__cacheKey];ae!==void 0&&(B[C.__cacheKey].usedTimes--,ae.usedTimes===0&&k(T)),C.__cacheKey=$,C.__webglTexture=B[$].texture}return j}function Ye(C,T,j){return Math.floor(Math.floor(C/j)/T)}function ct(C,T,j,U){const $=C.updateRanges;if($.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,j,U,T.data);else{$.sort((P,se)=>P.start-se.start);let ae=0;for(let P=1;P<$.length;P++){const se=$[ae],Q=$[P],F=se.start+se.count,Z=Ye(Q.start,T.width,4),re=Ye(se.start,T.width,4);Q.start<=F+1&&Z===re&&Ye(Q.start+Q.count-1,T.width,4)===Z?se.count=Math.max(se.count,Q.start+Q.count-se.start):(++ae,$[ae]=Q)}$.length=ae+1;const q=n.getParameter(t.UNPACK_ROW_LENGTH),I=n.getParameter(t.UNPACK_SKIP_PIXELS),oe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let P=0,se=$.length;P<se;P++){const Q=$[P],F=Math.floor(Q.start/4),Z=Math.ceil(Q.count/4),re=F%T.width,le=Math.floor(F/T.width),_e=Z,ce=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,re),n.pixelStorei(t.UNPACK_SKIP_ROWS,le),n.texSubImage2D(t.TEXTURE_2D,0,re,le,_e,ce,j,U,T.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,I),n.pixelStorei(t.UNPACK_SKIP_ROWS,oe)}}function ht(C,T,j){let U=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(U=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(U=t.TEXTURE_3D);const B=qe(C,T),$=T.source;n.bindTexture(U,C.__webglTexture,t.TEXTURE0+j);const ae=i.get($);if($.version!==ae.__version||B===!0){if(n.activeTexture(t.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ce=mt.getPrimaries(mt.workingColorSpace),Ae=T.colorSpace===Pr?null:mt.getPrimaries(T.colorSpace),We=T.colorSpace===Pr||ce===Ae?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let I=m(T.image,!1,r.maxTextureSize);I=Ce(T,I);const oe=s.convert(T.format,T.colorSpace),P=s.convert(T.type);let se=E(T.internalFormat,oe,P,T.normalized,T.colorSpace,T.isVideoTexture);it(U,T);let Q;const F=T.mipmaps,Z=T.isVideoTexture!==!0,re=ae.__version===void 0||B===!0,le=$.dataReady,_e=S(T,I);if(T.isDepthTexture)se=g(T.format===Nr,T.type),re&&(Z?n.texStorage2D(t.TEXTURE_2D,1,se,I.width,I.height):n.texImage2D(t.TEXTURE_2D,0,se,I.width,I.height,0,oe,P,null));else if(T.isDataTexture)if(F.length>0){Z&&re&&n.texStorage2D(t.TEXTURE_2D,_e,se,F[0].width,F[0].height);for(let ce=0,Ae=F.length;ce<Ae;ce++)Q=F[ce],Z?le&&n.texSubImage2D(t.TEXTURE_2D,ce,0,0,Q.width,Q.height,oe,P,Q.data):n.texImage2D(t.TEXTURE_2D,ce,se,Q.width,Q.height,0,oe,P,Q.data);T.generateMipmaps=!1}else Z?(re&&n.texStorage2D(t.TEXTURE_2D,_e,se,I.width,I.height),le&&ct(T,I,oe,P)):n.texImage2D(t.TEXTURE_2D,0,se,I.width,I.height,0,oe,P,I.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Z&&re&&n.texStorage3D(t.TEXTURE_2D_ARRAY,_e,se,F[0].width,F[0].height,I.depth);for(let ce=0,Ae=F.length;ce<Ae;ce++)if(Q=F[ce],T.format!==Fi)if(oe!==null)if(Z){if(le)if(T.layerUpdates.size>0){const We=gg(Q.width,Q.height,T.format,T.type);for(const Me of T.layerUpdates){const Ze=Q.data.subarray(Me*We/Q.data.BYTES_PER_ELEMENT,(Me+1)*We/Q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ce,0,0,Me,Q.width,Q.height,1,oe,Ze)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,I.depth,oe,Q.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ce,se,Q.width,Q.height,I.depth,0,Q.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?le&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,I.depth,oe,P,Q.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ce,se,Q.width,Q.height,I.depth,0,oe,P,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Z&&re&&n.texStorage2D(t.TEXTURE_2D,_e,se,F[0].width,F[0].height);for(let ce=0,Ae=F.length;ce<Ae;ce++)Q=F[ce],T.format!==Fi?oe!==null?Z?le&&n.compressedTexSubImage2D(t.TEXTURE_2D,ce,0,0,Q.width,Q.height,oe,Q.data):n.compressedTexImage2D(t.TEXTURE_2D,ce,se,Q.width,Q.height,0,Q.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?le&&n.texSubImage2D(t.TEXTURE_2D,ce,0,0,Q.width,Q.height,oe,P,Q.data):n.texImage2D(t.TEXTURE_2D,ce,se,Q.width,Q.height,0,oe,P,Q.data)}else if(T.isDataArrayTexture)if(Z){if(re&&n.texStorage3D(t.TEXTURE_2D_ARRAY,_e,se,I.width,I.height,I.depth),le)if(T.layerUpdates.size>0){const ce=gg(I.width,I.height,T.format,T.type);for(const Ae of T.layerUpdates){const We=I.data.subarray(Ae*ce/I.data.BYTES_PER_ELEMENT,(Ae+1)*ce/I.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ae,I.width,I.height,1,oe,P,We)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,oe,P,I.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,se,I.width,I.height,I.depth,0,oe,P,I.data);else if(T.isData3DTexture)Z?(re&&n.texStorage3D(t.TEXTURE_3D,_e,se,I.width,I.height,I.depth),le&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,oe,P,I.data)):n.texImage3D(t.TEXTURE_3D,0,se,I.width,I.height,I.depth,0,oe,P,I.data);else if(T.isFramebufferTexture){if(re)if(Z)n.texStorage2D(t.TEXTURE_2D,_e,se,I.width,I.height);else{let ce=I.width,Ae=I.height;for(let We=0;We<_e;We++)n.texImage2D(t.TEXTURE_2D,We,se,ce,Ae,0,oe,P,null),ce>>=1,Ae>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const ce=t.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),I.parentNode!==ce){ce.appendChild(I),h.add(T),ce.onpaint=Ae=>{const We=Ae.changedElements;for(const Me of h)We.includes(Me.image)&&(Me.needsUpdate=!0)},ce.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,I);else{const We=t.RGBA,Me=t.RGBA,Ze=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,We,Me,Ze,I)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(F.length>0){if(Z&&re){const ce=Ne(F[0]);n.texStorage2D(t.TEXTURE_2D,_e,se,ce.width,ce.height)}for(let ce=0,Ae=F.length;ce<Ae;ce++)Q=F[ce],Z?le&&n.texSubImage2D(t.TEXTURE_2D,ce,0,0,oe,P,Q):n.texImage2D(t.TEXTURE_2D,ce,se,oe,P,Q);T.generateMipmaps=!1}else if(Z){if(re){const ce=Ne(I);n.texStorage2D(t.TEXTURE_2D,_e,se,ce.width,ce.height)}le&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,oe,P,I)}else n.texImage2D(t.TEXTURE_2D,0,se,oe,P,I);x(T)&&T.mipmapsAutoUpdate===!0&&M(U),ae.__version=$.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ke(C,T,j){if(T.image.length!==6)return;const U=qe(C,T),B=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+j);const $=i.get(B);if(B.version!==$.__version||U===!0){n.activeTexture(t.TEXTURE0+j);const ae=mt.getPrimaries(mt.workingColorSpace),q=T.colorSpace===Pr?null:mt.getPrimaries(T.colorSpace),I=T.colorSpace===Pr||ae===q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,I);const oe=T.isCompressedTexture||T.image[0].isCompressedTexture,P=T.image[0]&&T.image[0].isDataTexture,se=[];for(let Me=0;Me<6;Me++)!oe&&!P?se[Me]=m(T.image[Me],!0,r.maxCubemapSize):se[Me]=P?T.image[Me].image:T.image[Me],se[Me]=Ce(T,se[Me]);const Q=se[0],F=s.convert(T.format,T.colorSpace),Z=s.convert(T.type);let re=E(T.internalFormat,F,Z,T.normalized,T.colorSpace);const le=T.isVideoTexture!==!0,_e=$.__version===void 0||U===!0,ce=B.dataReady;let Ae=S(T,Q);it(t.TEXTURE_CUBE_MAP,T);let We;if(T.isDepthTexture){if(re=g(T.format===Nr,T.type),_e)if(le)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,re,Q.width,Q.height);else for(let Me=0;Me<6;Me++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,re,Q.width,Q.height,0,F,Z,null)}else if(oe){le&&_e&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ae,re,Q.width,Q.height);for(let Me=0;Me<6;Me++){We=se[Me].mipmaps;for(let Ze=0;Ze<We.length;Ze++){const rt=We[Ze];T.format!==Fi?F!==null?le?ce&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ze,0,0,rt.width,rt.height,F,rt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ze,re,rt.width,rt.height,0,rt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?ce&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ze,0,0,rt.width,rt.height,F,Z,rt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ze,re,rt.width,rt.height,0,F,Z,rt.data)}}}else{if(We=T.mipmaps,le&&_e){We.length>0&&Ae++;const Me=Ne(se[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ae,re,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(P){le?ce&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,se[Me].width,se[Me].height,F,Z,se[Me].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,re,se[Me].width,se[Me].height,0,F,Z,se[Me].data);for(let Ze=0;Ze<We.length;Ze++){const tt=We[Ze].image[Me].image;le?ce&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ze+1,0,0,tt.width,tt.height,F,Z,tt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ze+1,re,tt.width,tt.height,0,F,Z,tt.data)}}else{le?ce&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,F,Z,se[Me]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,re,F,Z,se[Me]);for(let Ze=0;Ze<We.length;Ze++){const rt=We[Ze];le?ce&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ze+1,0,0,F,Z,rt.image[Me]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ze+1,re,F,Z,rt.image[Me])}}}x(T)&&T.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),$.__version=B.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function lt(C,T,j,U,B,$){const ae=s.convert(j.format,j.colorSpace),q=s.convert(j.type),I=E(j.internalFormat,ae,q,j.normalized,j.colorSpace),oe=i.get(T),P=i.get(j);if(P.__renderTarget=T,!oe.__hasExternalTextures){const se=Math.max(1,T.width>>$),Q=Math.max(1,T.height>>$);B===t.TEXTURE_3D||B===t.TEXTURE_2D_ARRAY?n.texImage3D(B,$,I,se,Q,T.depth,0,ae,q,null):n.texImage2D(B,$,I,se,Q,0,ae,q,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),xe(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,U,B,P.__webglTexture,0,et(T)):(B===t.TEXTURE_2D||B>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,U,B,P.__webglTexture,$),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Bt(C,T,j){if(t.bindRenderbuffer(t.RENDERBUFFER,C),T.depthBuffer){const U=T.depthTexture,B=U&&U.isDepthTexture?U.type:null,$=g(T.stencilBuffer,B),ae=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;xe(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,et(T),$,T.width,T.height):j?t.renderbufferStorageMultisample(t.RENDERBUFFER,et(T),$,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,$,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,C)}else{const U=T.textures;for(let B=0;B<U.length;B++){const $=U[B],ae=s.convert($.format,$.colorSpace),q=s.convert($.type),I=E($.internalFormat,ae,q,$.normalized,$.colorSpace);xe(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,et(T),I,T.width,T.height):j?t.renderbufferStorageMultisample(t.RENDERBUFFER,et(T),I,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,I,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ve(C,T,j){const U=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const B=i.get(T.depthTexture);B.__renderTarget=T;const $=U?T.depthTexture.image[0]:T.depthTexture.image;(!B.__webglTexture||$.width!==T.width||$.height!==T.height)&&($.width=T.width,$.height=T.height,T.depthTexture.needsUpdate=!0),U?ue(T.depthTexture,0):fe(T.depthTexture,0);const ae=B.__webglTexture,q=et(T),I=U?t.TEXTURE_CUBE_MAP_POSITIVE_X+j:t.TEXTURE_2D,oe=T.depthTexture.format===Nr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===qr)xe(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,oe,I,ae,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,oe,I,ae,0);else if(T.depthTexture.format===Nr)xe(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,oe,I,ae,0,q):t.framebufferTexture2D(t.FRAMEBUFFER,oe,I,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(C){const T=i.get(C),j=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const U=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),U){const B=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,U.removeEventListener("dispose",B)};U.addEventListener("dispose",B),T.__depthDisposeCallback=B}T.__boundDepthTexture=U}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let U=0;U<6;U++)Ve(T.__webglFramebuffer[U],C,U);else C.texture.mipmaps.length>0?Ve(T.__webglFramebuffer[0],C,0):Ve(T.__webglFramebuffer,C,0);else if(j){T.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[U]),T.__webglDepthbuffer[U]===void 0)T.__webglDepthbuffer[U]=t.createRenderbuffer(),Bt(T.__webglDepthbuffer[U],C,!1);else{const B=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer[U];t.bindRenderbuffer(t.RENDERBUFFER,$),t.framebufferRenderbuffer(t.FRAMEBUFFER,B,t.RENDERBUFFER,$)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Bt(T.__webglDepthbuffer,C,!1);else{const B=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,$),t.framebufferRenderbuffer(t.FRAMEBUFFER,B,t.RENDERBUFFER,$)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Dt(C,T,j){const U=i.get(C);T!==void 0&&lt(U.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),j!==void 0&&Lt(C)}function qt(C){const T=C.texture,j=i.get(C),U=i.get(T);C.addEventListener("dispose",z),R(C);const B=C.textures,$=C.isWebGLCubeRenderTarget===!0,ae=B.length>1;if(ae||(U.__webglTexture===void 0&&(U.__webglTexture=t.createTexture()),U.__version=T.version,o.memory.textures++),$){j.__webglFramebuffer=[];for(let q=0;q<6;q++)if(T.mipmaps.length>0){j.__webglFramebuffer[q]=[];for(let I=0;I<T.mipmaps.length;I++)j.__webglFramebuffer[q][I]=t.createFramebuffer()}else j.__webglFramebuffer[q]=t.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let q=0;q<T.mipmaps.length;q++)j.__webglFramebuffer[q]=t.createFramebuffer()}else j.__webglFramebuffer=t.createFramebuffer();if(ae)for(let q=0,I=B.length;q<I;q++){const oe=i.get(B[q]);oe.__webglTexture===void 0&&(oe.__webglTexture=t.createTexture(),o.memory.textures++)}if(C.samples>0&&xe(C)===!1){j.__webglMultisampledFramebuffer=t.createFramebuffer(),j.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let q=0;q<B.length;q++){const I=B[q];j.__webglColorRenderbuffer[q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,j.__webglColorRenderbuffer[q]);const oe=s.convert(I.format,I.colorSpace),P=s.convert(I.type),se=E(I.internalFormat,oe,P,I.normalized,I.colorSpace,C.isXRRenderTarget===!0),Q=et(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,Q,se,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+q,t.RENDERBUFFER,j.__webglColorRenderbuffer[q])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(j.__webglDepthRenderbuffer=t.createRenderbuffer(),Bt(j.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if($){n.bindTexture(t.TEXTURE_CUBE_MAP,U.__webglTexture),it(t.TEXTURE_CUBE_MAP,T);for(let q=0;q<6;q++)if(T.mipmaps.length>0)for(let I=0;I<T.mipmaps.length;I++)lt(j.__webglFramebuffer[q][I],C,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+q,I);else lt(j.__webglFramebuffer[q],C,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);x(T)?M(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(ae){for(let q=0,I=B.length;q<I;q++){const oe=B[q],P=i.get(oe);let se=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(se,P.__webglTexture),it(se,oe),lt(j.__webglFramebuffer,C,oe,t.COLOR_ATTACHMENT0+q,se,0),x(oe)&&M(se)}n.unbindTexture()}else{let q=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(q=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(q,U.__webglTexture),it(q,T),T.mipmaps.length>0)for(let I=0;I<T.mipmaps.length;I++)lt(j.__webglFramebuffer[I],C,T,t.COLOR_ATTACHMENT0,q,I);else lt(j.__webglFramebuffer,C,T,t.COLOR_ATTACHMENT0,q,0);x(T)?M(q):T.mipmaps.length>0&&t.texParameteri(q,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&Lt(C)}function W(C){const T=C.textures;for(let j=0,U=T.length;j<U;j++){const B=T[j];if(x(B)&&B.mipmapsAutoUpdate===!0){const $=w(C),ae=i.get(B).__webglTexture;n.bindTexture($,ae),M($),n.unbindTexture()}}}const zt=[];function je(C){if(C.samples>0){if(xe(C)===!1){const T=C.textures,j=C.width,U=C.height;let B=t.COLOR_BUFFER_BIT;const $=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=i.get(C),q=T.length>1;if(q)for(let oe=0;oe<T.length;oe++)n.bindFramebuffer(t.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+oe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ae.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+oe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let oe=0;oe<T.length;oe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(B|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(B|=t.STENCIL_BUFFER_BIT)),q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ae.__webglColorRenderbuffer[oe]);const P=i.get(T[oe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,P,0)}t.blitFramebuffer(0,0,j,U,0,0,j,U,B,t.NEAREST),l===!0&&(zt.length=0,zt.push(t.COLOR_ATTACHMENT0+oe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&zt.push($),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,zt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),q)for(let oe=0;oe<T.length;oe++){n.bindFramebuffer(t.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+oe,t.RENDERBUFFER,ae.__webglColorRenderbuffer[oe]);const P=i.get(T[oe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ae.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+oe,t.TEXTURE_2D,P,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const T=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function et(C){return Math.min(r.maxSamples,C.samples)}function xe(C){const T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function _t(C){const T=o.render.frame;f.get(C)!==T&&(f.set(C,T),C.update())}function Ce(C,T){const j=C.colorSpace,U=C.format,B=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||j!==su&&j!==Pr&&(mt.getTransfer(j)===At?(U!==Fi||B!==li)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",j)),T}function Ne(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=pe,this.resetTextureUnits=K,this.getTextureUnits=te,this.setTextureUnits=he,this.setTexture2D=fe,this.setTexture2DArray=me,this.setTexture3D=ve,this.setTextureCube=ue,this.rebindTextures=Dt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=xe,this.dispose=Y}function O2(t,e){function n(i,r=Pr){let s;const o=mt.getTransfer(r);if(i===li)return t.UNSIGNED_BYTE;if(i===Yp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===qp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===yx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Mx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===_x)return t.BYTE;if(i===xx)return t.SHORT;if(i===Ka)return t.UNSIGNED_SHORT;if(i===Xp)return t.INT;if(i===Ki)return t.UNSIGNED_INT;if(i===Ui)return t.FLOAT;if(i===Wn)return t.HALF_FLOAT;if(i===Sx)return t.ALPHA;if(i===wx)return t.RGB;if(i===Fi)return t.RGBA;if(i===qr)return t.DEPTH_COMPONENT;if(i===Nr)return t.DEPTH_STENCIL;if(i===$p)return t.RED;if(i===Kp)return t.RED_INTEGER;if(i===Es)return t.RG;if(i===Zp)return t.RG_INTEGER;if(i===Qp)return t.RGBA_INTEGER;if(i===Ec||i===Tc||i===Ac||i===bc)if(o===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ec)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ac)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ec)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Tc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ac)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ih||i===rh||i===sh||i===oh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ih)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ah||i===lh||i===ch||i===uh||i===fh||i===iu||i===dh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ah||i===lh)return o===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ch)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===uh)return s.COMPRESSED_R11_EAC;if(i===fh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===iu)return s.COMPRESSED_RG11_EAC;if(i===dh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hh||i===ph||i===mh||i===gh||i===vh||i===_h||i===xh||i===yh||i===Mh||i===Sh||i===wh||i===Eh||i===Th||i===Ah)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===hh)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ph)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mh)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gh)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vh)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_h)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xh)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yh)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mh)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sh)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wh)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eh)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Th)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ah)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bh||i===Rh||i===Ch)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===bh)return o===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ch)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ph||i===Lh||i===ru||i===Dh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ph)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Lh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ru)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ro?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const z2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k2=`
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

}`;class B2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Hx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Gn({vertexShader:z2,fragmentShader:k2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ie(new Ur(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H2 extends Rs{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,u=null,p=null,_=null;const y=typeof XRWebGLBinding<"u",v=new B2,d={},m=n.getContextAttributes();let x=null,M=null;const w=[],E=[],g=new He;let S=null,R=null;const b=new ai;b.viewport=new Wt;const N=new ai;N.viewport=new Wt;const z=[b,N],O=new Z1;let L=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=w[J];return fe===void 0&&(fe=new Ef,w[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=w[J];return fe===void 0&&(fe=new Ef,w[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=w[J];return fe===void 0&&(fe=new Ef,w[J]=fe),fe.getHandSpace()};function V(J){const fe=E.indexOf(J.inputSource);if(fe===-1)return;const me=w[fe];me!==void 0&&(me.update(J.inputSource,J.frame,c||o),me.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",G);for(let J=0;J<w.length;J++){const fe=E[J];fe!==null&&(E[J]=null,w[J].disconnect(fe))}L=null,Y=null,v.reset();for(const J in d)delete d[J];if(e.setRenderTarget(x),p=null,u=null,h=null,r=null,M=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),R!==null){const J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",k),r.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,ve=null,ue=null;m.depth&&(ue=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,me=m.stencil?Nr:qr,ve=m.stencil?Ro:Ki);const Te={colorFormat:n.RGBA8,depthFormat:ue,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Te),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Xn(u.textureWidth,u.textureHeight,{format:Fi,type:li,depthTexture:new Co(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,me),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Xn(p.framebufferWidth,p.framebufferHeight,{format:Fi,type:li,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),pe.setContext(r),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(J){for(let fe=0;fe<J.removed.length;fe++){const me=J.removed[fe],ve=E.indexOf(me);ve>=0&&(E[ve]=null,w[ve].disconnect(me))}for(let fe=0;fe<J.added.length;fe++){const me=J.added[fe];let ve=E.indexOf(me);if(ve===-1){for(let Te=0;Te<w.length;Te++)if(Te>=E.length){E.push(me),ve=Te;break}else if(E[Te]===null){E[Te]=me,ve=Te;break}if(ve===-1)break}const ue=w[ve];ue&&ue.connect(me)}}function D(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let fe=J.near,me=J.far;v.texture!==null&&(v.depthNear>0&&(fe=v.depthNear),v.depthFar>0&&(me=v.depthFar)),O.near=N.near=b.near=fe,O.far=N.far=b.far=me,(L!==O.near||Y!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,Y=O.far),O.layers.mask=J.layers.mask|6,b.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;const ve=J.parent,ue=O.cameras;D(O,ve);for(let Te=0;Te<ue.length;Te++)D(ue[Te],ve);O.projectionMatrix.copy(b.projectionMatrix),O.projectionMatrixInverse.copy(b.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),K(J,O,ve)};function K(J,fe,me){me===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(me.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Nh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(O)},this.getCameraTexture=function(J){return d[J]};let te=null;function he(J,fe){if(f=fe.getViewerPose(c||o),_=fe,f!==null){const me=f.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ve=!1;me.length!==O.cameras.length&&(O.cameras.length=0,ve=!0);for(let ke=0;ke<me.length;ke++){const it=me[ke];let qe=null;if(p!==null)qe=p.getViewport(it);else{const ct=h.getViewSubImage(u,it);qe=ct.viewport,ke===0&&(e.setRenderTargetTextures(M,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(M))}let Ye=z[ke];Ye===void 0&&(Ye=new ai,Ye.layers.enable(ke),Ye.viewport=new Wt,z[ke]=Ye),Ye.matrix.fromArray(it.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(it.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(qe.x,qe.y,qe.width,qe.height),ke===0&&(O.matrix.copy(Ye.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ve===!0&&O.cameras.push(Ye)}const ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();const ke=h.getDepthInformation(me[0]);ke&&ke.isValid&&ke.texture&&v.init(ke,r.renderState)}if(ue&&ue.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let ke=0;ke<me.length;ke++){const it=me[ke].camera;if(it){let qe=d[it];qe||(qe=new Hx,d[it]=qe);const Ye=h.getCameraImage(it);qe.sourceTexture=Ye}}}}for(let me=0;me<w.length;me++){const ve=E[me],ue=w[me];ve!==null&&ue!==void 0&&ue.update(ve,fe,c||o)}te&&te(J,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),_=null}const pe=new qx;pe.setAnimationLoop(he),this.setAnimationLoop=function(J){te=J},this.dispose=function(){}}}const G2=new Et,iy=new nt;iy.set(-1,0,0,0,1,0,0,0,1);function V2(t,e){function n(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,Gx(t)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,m,x,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),h(v,d)):d.isMeshPhongMaterial?(s(v,d),f(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),u(v,d),d.isMeshPhysicalMaterial&&p(v,d,M)):d.isMeshMatcapMaterial?(s(v,d),_(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),y(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,m,x):d.isSpriteMaterial?c(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,n(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,n(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Nn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,n(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Nn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,n(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,n(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const m=e.get(d),x=m.envMap,M=m.envMapRotation;x&&(v.envMap.value=x,v.envMapRotation.value.setFromMatrix4(G2.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(iy),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,n(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,m,x){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*m,v.scale.value=x*.5,d.map&&(v.map.value=d.map,n(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,n(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function f(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function h(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function u(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,m){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Nn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,d){d.matcap&&(v.matcap.value=d.matcap)}function y(v,d){const m=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function W2(t,e,n,i){let r={},s={};function o(m,x){const M=x.program;i.uniformBlockBinding(m,M,r[m.id])}function a(m,x){let M=r[m.id];M===void 0&&(_(m),M=l(m),r[m.id]=M,m.addEventListener("dispose",v));const w=x.program;i.updateUBOMapping(m,w);const E=e.render.frame;s[m.id]!==E&&(c(m),s[m.id]=E)}function l(m){const x=t.createBuffer(),M=m.__size,w=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,M,w),t.bindBuffer(t.UNIFORM_BUFFER,null),x}function c(m){const x=r[m.id],M=m.uniforms,w=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let E=0,g=M.length;E<g;E++){const S=M[E];if(Array.isArray(S))for(let R=0,b=S.length;R<b;R++)f(S[R],E,R,w);else f(S,E,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(m,x,M,w){if(u(m,x,M,w)===!0){const E=m.__offset,g=m.value;if(Array.isArray(g)){let S=0;for(let R=0;R<g.length;R++){const b=g[R],N=y(b,!0);h(b,m.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,m.__data)}}function h(m,x,M){typeof m=="number"||typeof m=="boolean"?x[M]=m:m.isMatrix3?(x[M]=m.elements[0],x[M+1]=m.elements[1],x[M+2]=m.elements[2],x[M+3]=0,x[M+4]=m.elements[3],x[M+5]=m.elements[4],x[M+6]=m.elements[5],x[M+7]=0,x[M+8]=m.elements[6],x[M+9]=m.elements[7],x[M+10]=m.elements[8],x[M+11]=0):ArrayBuffer.isView(m)?x.set(m.subarray(0,x.length-M),M):m.toArray(x,M)}function u(m,x,M,w){const E=m.value,g=x+"_"+M;if(Array.isArray(E)){w[g]===void 0&&(w[g]=[]);const S=w[g];let R=!1;for(let b=0;b<E.length;b++)p(E[b],S,b)===!0&&(R=!0);return R}return p(E,w,g)}function p(m,x,M){if(x[M]===void 0)return typeof m=="number"||typeof m=="boolean"?x[M]=m:ArrayBuffer.isView(m)?x[M]=m.slice():x[M]=m.clone(),!0;{const w=x[M];if(typeof m=="number"||typeof m=="boolean"){if(w!==m)return x[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(w.equals(m)===!1)return w.copy(m),!0}}return!1}function _(m){const x=m.uniforms;let M=0;const w=16;for(let g=0,S=x.length;g<S;g++){const R=Array.isArray(x[g])?x[g]:[x[g]];for(let b=0,N=R.length;b<N;b++){const z=R[b],O=Array.isArray(z.value)?z.value:[z.value],L=Array.isArray(x[g])||Array.isArray(z.value);let Y=M;for(let k=0,G=O.length;k<G;k++){const D=O[k],K=y(D,L),te=M%w,he=te%K.boundary,pe=te+he;M+=he,pe!==0&&w-pe<K.storage&&(M+=w-pe),k===0&&(Y=M),M+=K.storage}const V=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new V((M-Y)/Float32Array.BYTES_PER_ELEMENT),z.__offset=Y}}const E=M%w;return E>0&&(M+=w-E),m.__size=M,m.__cache={},this}function y(m,x){const M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",m),x===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(m){const x=m.target;x.removeEventListener("dispose",v),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const m in r)t.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:d}}const X2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vi=null;function Y2(){return Vi===null&&(Vi=new nm(X2,16,16,Es,Wn),Vi.name="DFG_LUT",Vi.minFilter=Jn,Vi.magFilter=Jn,Vi.wrapS=or,Vi.wrapT=or,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}class q2{constructor(e={}){const{canvas:n=f1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=li}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;const y=p,v=new Set([Qp,Zp,Kp]),d=new Set([li,Ki,Ka,Ro,Yp,qp]),m=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const g=[],S=[];let R=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let N=!1,z=null,O=null,L=null,Y=null;this._outputColorSpace=$n;let V=0,k=0,G=null,D=-1,K=null;const te=new Wt,he=new Wt;let pe=null;const J=new Ge(0);let fe=0,me=n.width,ve=n.height,ue=1,Te=null,$e=null;const ke=new Wt(0,0,me,ve),it=new Wt(0,0,me,ve);let qe=!1;const Ye=new Qa,ct=new im;let ht=!1,Ke=!1;const lt=new Et,Bt=new X,Ve=new Wt,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dt=!1;function qt(){return G===null?ue:1}let W=i;function zt(A,H){return n.getContext(A,H)}let je,et,xe,_t,Ce,Ne,C,T,j,U,B,$,ae,q,I,oe,P,se,Q,F,Z,re,le;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${zp}`),n.addEventListener("webglcontextlost",Ae,!1),n.addEventListener("webglcontextrestored",We,!1),n.addEventListener("webglcontextcreationerror",Me,!1),W===null){const H="webgl2";if(W=zt(H,A),W===null)throw zt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(A){throw n.removeEventListener("webglcontextlost",Ae,!1),n.removeEventListener("webglcontextrestored",We,!1),n.removeEventListener("webglcontextcreationerror",Me,!1),yt("WebGLRenderer: "+A.message),A}function _e(){je=new ZT(W),je.init(),Z=new O2(W,je),et=new kT(W,je,e,Z),xe=new U2(W,je),et.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),O=W.createFramebuffer(),L=W.createFramebuffer(),Y=W.createFramebuffer(),_t=new jT(W),Ce=new M2,Ne=new F2(W,je,xe,Ce,et,Z,_t),C=new KT(b),T=new tw(W),re=new OT(W,T),j=new QT(W,T,_t,re),U=new tA(W,j,T,re,_t),se=new eA(W,et,Ne),I=new BT(Ce),B=new y2(b,C,je,et,re,I),$=new V2(b,Ce),ae=new w2,q=new C2(je),P=new FT(b,C,xe,U,_,l),oe=new N2(b,U,et),le=new W2(W,_t,et,xe),Q=new zT(W,je,_t),F=new JT(W,je,_t),_t.programs=B.programs,b.capabilities=et,b.extensions=je,b.properties=Ce,b.renderLists=ae,b.shadowMap=oe,b.state=xe,b.info=_t}y!==li&&(R=new iA(y,n.width,n.height,a,r,s));const ce=new H2(b,W);this.xr=ce,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const A=je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(A){A!==void 0&&(ue=A,this.setSize(me,ve,!1))},this.getSize=function(A){return A.set(me,ve)},this.setSize=function(A,H,ie=!0){if(ce.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}me=A,ve=H,n.width=Math.floor(A*ue),n.height=Math.floor(H*ue),ie===!0&&(n.style.width=A+"px",n.style.height=H+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(me*ue,ve*ue).floor()},this.setDrawingBufferSize=function(A,H,ie){me=A,ve=H,ue=ie,n.width=Math.floor(A*ie),n.height=Math.floor(H*ie),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(y===li){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(te)},this.getViewport=function(A){return A.copy(ke)},this.setViewport=function(A,H,ie,ee){A.isVector4?ke.set(A.x,A.y,A.z,A.w):ke.set(A,H,ie,ee),xe.viewport(te.copy(ke).multiplyScalar(qt()).round())},this.getScissor=function(A){return A.copy(it)},this.setScissor=function(A,H,ie,ee){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,H,ie,ee),xe.scissor(he.copy(it).multiplyScalar(qt()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(A){xe.setScissorTest(qe=A)},this.setOpaqueSort=function(A){Te=A},this.setTransparentSort=function(A){$e=A},this.getClearColor=function(A){return A.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,ie=!0){let ee=0;if(A){let ne=!1;if(G!==null){const we=G.texture.format;ne=v.has(we)}if(ne){const we=G.texture.type,Ue=d.has(we),Ee=P.getClearColor(),Re=P.getClearAlpha(),Le=Ee.r,Qe=Ee.g,ft=Ee.b;Ue?(m[0]=Le,m[1]=Qe,m[2]=ft,m[3]=Re,W.clearBufferuiv(W.COLOR,0,m)):(x[0]=Le,x[1]=Qe,x[2]=ft,x[3]=Re,W.clearBufferiv(W.COLOR,0,x))}else ee|=W.COLOR_BUFFER_BIT}H&&(ee|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(ee|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&W.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){n.removeEventListener("webglcontextlost",Ae,!1),n.removeEventListener("webglcontextrestored",We,!1),n.removeEventListener("webglcontextcreationerror",Me,!1),P.dispose(),ae.dispose(),q.dispose(),Ne.dispose(),Ce.dispose(),C.dispose(),U.dispose(),j.dispose(),re.dispose(),le.dispose(),B.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",_n),ce.removeEventListener("sessionend",xn),sn.stop()};function Ae(A){A.preventDefault(),lu("WebGLRenderer: Context Lost."),N=!0}function We(){lu("WebGLRenderer: Context Restored."),N=!1;const A=_t.autoReset,H=oe.enabled,ie=oe.autoUpdate,ee=oe.needsUpdate,ne=oe.type;_e(),_t.autoReset=A,oe.enabled=H,oe.autoUpdate=ie,oe.needsUpdate=ee,oe.type=ne}function Me(A){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ze(A){const H=A.target;H.removeEventListener("dispose",Ze),rt(H)}function rt(A){tt(A),Ce.remove(A)}function tt(A){const H=Ce.get(A).programs;H!==void 0&&(H.forEach(function(ie){B.releaseProgram(ie)}),A.isShaderMaterial&&B.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,ie,ee,ne,we){H===null&&(H=Lt);const Ue=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ee=Fe(A,H,ie,ee,ne);xe.setMaterial(ee,Ue);let Re=ie.index,Le=1;if(ee.wireframe===!0){if(Re=j.getWireframeAttribute(ie),Re===void 0)return;Le=2}const Qe=ie.drawRange,ft=ie.attributes.position;let De=Qe.start*Le,ot=(Qe.start+Qe.count)*Le;we!==null&&(De=Math.max(De,we.start*Le),ot=Math.min(ot,(we.start+we.count)*Le)),Re!==null?(De=Math.max(De,0),ot=Math.min(ot,Re.count)):ft!=null&&(De=Math.max(De,0),ot=Math.min(ot,ft.count));const St=ot-De;if(St<0||St===1/0)return;re.setup(ne,ee,Ee,ie,Re);let bt,Rt=Q;if(Re!==null&&(bt=T.get(Re),Rt=F,Rt.setIndex(bt)),ne.isMesh)ee.wireframe===!0?(xe.setLineWidth(ee.wireframeLinewidth*qt()),Rt.setMode(W.LINES)):Rt.setMode(W.TRIANGLES);else if(ne.isLine){let Be=ee.linewidth;Be===void 0&&(Be=1),xe.setLineWidth(Be*qt()),ne.isLineSegments?Rt.setMode(W.LINES):ne.isLineLoop?Rt.setMode(W.LINE_LOOP):Rt.setMode(W.LINE_STRIP)}else ne.isPoints?Rt.setMode(W.POINTS):ne.isSprite&&Rt.setMode(W.TRIANGLES);if(ne.isBatchedMesh)if(je.get("WEBGL_multi_draw"))Rt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const Be=ne._multiDrawStarts,ye=ne._multiDrawCounts,Ht=ne._multiDrawCount,Xe=Re?T.get(Re).bytesPerElement:1,ii=Ce.get(ee).currentProgram.getUniforms();for(let An=0;An<Ht;An++)ii.setValue(W,"_gl_DrawID",An),Rt.render(Be[An]/Xe,ye[An])}else if(ne.isInstancedMesh)Rt.renderInstances(De,St,ne.count);else if(ie.isInstancedBufferGeometry){const Be=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,ye=Math.min(ie.instanceCount,Be);Rt.renderInstances(De,St,ye)}else Rt.render(De,St)};function wt(A,H,ie,ee){z!==null&&A.isNodeMaterial&&z.setObject(ee,A),ht===!0&&I.setState(A,ie,!1),A.transparent===!0&&A.side===xi&&A.forceSinglePass===!1?(A.side=Nn,A.needsUpdate=!0,ze(A,H,ee),A.side=Ss,A.needsUpdate=!0,ze(A,H,ee),A.side=xi):ze(A,H,ee)}this.compile=function(A,H,ie=null){ie===null&&(ie=A),z!==null&&z.renderStart(A,H,ie),E=q.get(ie),E.init(H),S.push(E),ie.traverseVisible(function(ne){ne.isLight&&ne.layers.test(H.layers)&&(E.pushLight(ne),ne.castShadow&&E.pushShadow(ne))}),A!==ie&&A.traverseVisible(function(ne){ne.isLight&&ne.layers.test(H.layers)&&(E.pushLight(ne),ne.castShadow&&E.pushShadow(ne))}),E.setupLights(),z!==null&&z.updateLights(E.state.lightsArray),Ke=this.localClippingEnabled,ht=I.init(this.clippingPlanes,Ke),ht===!0&&I.setGlobalState(this.clippingPlanes,H),z!==null&&oe.render(E.state.shadowsArray,ie,H);const ee=new Set;return A.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const we=ne.material;if(we)if(Array.isArray(we))for(let Ue=0;Ue<we.length;Ue++){const Ee=we[Ue];wt(Ee,ie,H,ne),ee.add(Ee)}else wt(we,ie,H,ne),ee.add(we)}),E=S.pop(),z!==null&&z.renderEnd(),ee},this.compileAsync=function(A,H,ie=null){const ee=this.compile(A,H,ie);return new Promise(ne=>{function we(){if(ee.forEach(function(Ue){const Re=Ce.get(Ue).currentProgram;(Re===void 0||Re.isReady())&&ee.delete(Ue)}),ee.size===0){ne(A);return}setTimeout(we,10)}je.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Kt=null;function pi(A){Kt&&Kt(A)}function _n(){sn.stop()}function xn(){sn.start()}const sn=new qx;sn.setAnimationLoop(pi),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(A){Kt=A,ce.setAnimationLoop(A),A===null?sn.stop():sn.start()},ce.addEventListener("sessionstart",_n),ce.addEventListener("sessionend",xn),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(A,H);const ie=ce.enabled===!0&&ce.isPresenting===!0,ee=R!==null&&(G===null||ie)&&R.begin(b,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(H),H=ce.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,H,G),E=q.get(A,S.length),E.init(H),E.state.textureUnits=Ne.getTextureUnits(),S.push(E),lt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ct.setFromArrayCamera(H):Ye.setFromProjectionMatrix(lt,Oi,H.reversedDepth),Ke=this.localClippingEnabled,ht=I.init(this.clippingPlanes,Ke),w=ae.get(A,g.length),w.init(),g.push(w),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const Ue=b.xr.getDepthSensingMesh();Ue!==null&&Zt(Ue,H,-1/0,b.sortObjects)}Zt(A,H,0,b.sortObjects),w.finish(),z!==null&&z.updateLights(E.state.lightsArray),b.sortObjects===!0&&w.sort(Te,$e),Dt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Dt&&P.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ht===!0&&I.beginShadows();const ne=E.state.shadowsArray;if(oe.render(ne,A,H),ht===!0&&I.endShadows(),(ee&&R.hasRenderPass())===!1){const Ue=w.opaque,Ee=w.transmissive;if(E.setupLights(),H.isArrayCamera){const Re=H.cameras;if(Ee.length>0)for(let Le=0,Qe=Re.length;Le<Qe;Le++){const ft=Re[Le];Oo(Ue,Ee,A,ft)}Dt&&P.render(A);for(let Le=0,Qe=Re.length;Le<Qe;Le++){const ft=Re[Le];on(w,A,ft,ft.viewport)}}else Ee.length>0&&Oo(Ue,Ee,A,H),Dt&&P.render(A),on(w,A,H)}G!==null&&k===0&&(Ne.updateMultisampleRenderTarget(G),Ne.updateRenderTargetMipmap(G)),ee&&R.end(b),A.isScene===!0&&A.onAfterRender(b,A,H),re.resetDefaultState(),D=-1,K=null,S.pop(),S.length>0?(E=S[S.length-1],Ne.setTextureUnits(E.state.textureUnits),ht===!0&&I.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,z!==null&&z.renderEnd()};function Zt(A,H,ie,ee){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const Ue=H.isArrayCamera?ct:Ye;if(!A.frustumCulled||A.intersectsFrustum(Ue)){ee&&Ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(lt);const Ee=U.update(A),Re=A.material;Re.visible&&w.push(A,Ee,Re,ie,Ve.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){const Ue=H.isArrayCamera?ct:Ye;if(!A.frustumCulled||A.intersectsFrustum(Ue)){const Ee=U.update(A),Re=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ve.copy(A.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ve.copy(Ee.boundingSphere.center)),Ve.applyMatrix4(A.matrixWorld).applyMatrix4(lt)),Array.isArray(Re)){const Le=Ee.groups;for(let Qe=0,ft=Le.length;Qe<ft;Qe++){const De=Le[Qe],ot=Re[De.materialIndex];ot&&ot.visible&&w.push(A,Ee,ot,ie,Ve.z,De,H)}}else Re.visible&&w.push(A,Ee,Re,ie,Ve.z,null,H)}}}const we=A.children;for(let Ue=0,Ee=we.length;Ue<Ee;Ue++)Zt(we[Ue],H,ie,ee)}function on(A,H,ie,ee){const{opaque:ne,transmissive:we,transparent:Ue}=A;E.setupLightsView(ie),ht===!0&&I.setGlobalState(b.clippingPlanes,ie),ee&&xe.viewport(te.copy(ee)),ne.length>0&&zo(ne,H,ie),we.length>0&&zo(we,H,ie),Ue.length>0&&zo(Ue,H,ie),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Oo(A,H,ie,ee){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ee.id]===void 0){const De=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ee.id]=new Xn(1,1,{generateMipmaps:!0,type:De?Wn:li,minFilter:Ir,samples:Math.max(4,et.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const we=E.state.transmissionRenderTarget[ee.id],Ue=ee.viewport||te;we.setSize(Ue.z*b.transmissionResolutionScale,Ue.w*b.transmissionResolutionScale);const Ee=b.getRenderTarget(),Re=b.getActiveCubeFace(),Le=b.getActiveMipmapLevel();b.setRenderTarget(we),b.getClearColor(J),fe=b.getClearAlpha(),fe<1&&b.setClearColor(16777215,.5),b.clear(),Dt&&P.render(ie);const Qe=b.toneMapping;b.toneMapping=lr;const ft=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),E.setupLightsView(ee),ht===!0&&I.setGlobalState(b.clippingPlanes,ee),zo(A,ie,ee),Ne.updateMultisampleRenderTarget(we),Ne.updateRenderTargetMipmap(we),je.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let ot=0,St=H.length;ot<St;ot++){const bt=H[ot],{object:Rt,geometry:Be,material:ye,group:Ht}=bt;if(ye.side===xi&&Rt.layers.test(ee.layers)){const Xe=ye.side;ye.side=Nn,ye.needsUpdate=!0,al(Rt,ie,ee,Be,ye,Ht),ye.side=Xe,ye.needsUpdate=!0,De=!0}}De===!0&&(Ne.updateMultisampleRenderTarget(we),Ne.updateRenderTargetMipmap(we))}b.setRenderTarget(Ee,Re,Le),b.setClearColor(J,fe),ft!==void 0&&(ee.viewport=ft),b.toneMapping=Qe}function zo(A,H,ie){const ee=H.isScene===!0?H.overrideMaterial:null;for(let ne=0,we=A.length;ne<we;ne++){const Ue=A[ne],{object:Ee,geometry:Re,group:Le}=Ue;let Qe=Ue.material;Qe.allowOverride===!0&&ee!==null&&(Qe=ee),Ee.layers.test(ie.layers)&&al(Ee,H,ie,Re,Qe,Le)}}function al(A,H,ie,ee,ne,we){z!==null&&ne.isNodeMaterial&&z.setObject(A,ne),A.onBeforeRender(b,H,ie,ee,ne,we),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ne.onBeforeRender(b,H,ie,ee,A,we),ne.transparent===!0&&ne.side===xi&&ne.forceSinglePass===!1?(ne.side=Nn,ne.needsUpdate=!0,b.renderBufferDirect(ie,H,ee,ne,A,we),ne.side=Ss,ne.needsUpdate=!0,b.renderBufferDirect(ie,H,ee,ne,A,we),ne.side=xi):b.renderBufferDirect(ie,H,ee,ne,A,we),A.onAfterRender(b,H,ie,ee,ne,we)}function de(A){let H=0;for(const ie of A)ie.texture!==null&&H++;return H}function ze(A,H,ie){H.isScene!==!0&&(H=Lt);const ee=Ce.get(A),ne=E.state.lights,we=E.state.shadowsArray,Ue=ne.state.version,Ee=B.getParameters(A,ne.state,we,H,ie,E.state.lightProbeGridArray),Re=B.getProgramCacheKey(Ee);let Le=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,ee.fog=H.fog;const Qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=C.get(A.envMap||ee.environment,Qe),ee.envMapRotation=ee.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Le===void 0&&(A.addEventListener("dispose",Ze),Le=new Map,ee.programs=Le,ee.programVariants=new Map);let ft=Le.get(Re);if(ft!==void 0){if(ee.currentProgram===ft&&ee.lightsStateVersion===Ue)return st(A,Ee),ft}else Ee.uniforms=B.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,ie,Ee),A.onBeforeCompile(Ee,b),ft=B.acquireProgram(Ee,Re),Le.set(Re,ft),ee.uniforms=Ee.uniforms;const De=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(De.clippingPlanes=I.uniform),st(A,Ee),ee.needsLights=Tt(A),ee.lightsStateVersion=Ue,ee.needsLights&&(De.ambientLightColor.value=ne.state.ambient,De.lightProbe.value=ne.state.probe,De.sunLights.value=ne.state.sun,De.sunLightShadows.value=ne.state.sunShadow,De.directionalLights.value=ne.state.directional,De.directionalLightShadows.value=ne.state.directionalShadow,De.spotLights.value=ne.state.spot,De.spotLightShadows.value=ne.state.spotShadow,De.rectAreaLights.value=ne.state.rectArea,De.ltc_1.value=ne.state.rectAreaLTC1,De.ltc_2.value=ne.state.rectAreaLTC2,De.pointLights.value=ne.state.point,De.pointLightShadows.value=ne.state.pointShadow,De.hemisphereLights.value=ne.state.hemi,De.sunShadowMatrix.value=ne.state.sunShadowMatrix,De.sunShadowCascade.value=ne.state.sunShadowCascade,De.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,De.spotLightMatrix.value=ne.state.spotLightMatrix,De.spotLightMap.value=ne.state.spotLightMap,De.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=de(E.state.lightProbeGridArray),ee.currentProgram=ft,ee.uniformsList=null,ft}function Se(A,H,ie,ee,ne){const we=Ce.get(A),Ue=we.currentProgram.id+","+ee+","+ne;let Ee=we.programVariants.get(Ue);return Ee===void 0?(Ee=ze(A,H,ie),we.programVariants.set(Ue,Ee)):(we.currentProgram=Ee,we.uniformsList=null,we.outputColorSpace=ee,we.toneMapping=ne),Ee}function ut(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=Pc.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function st(A,H){const ie=Ce.get(A);ie.outputColorSpace=H.outputColorSpace,ie.batching=H.batching,ie.batchingColor=H.batchingColor,ie.instancing=H.instancing,ie.instancingColor=H.instancingColor,ie.instancingMorph=H.instancingMorph,ie.skinning=H.skinning,ie.morphTargets=H.morphTargets,ie.morphNormals=H.morphNormals,ie.morphColors=H.morphColors,ie.morphTargetsCount=H.morphTargetsCount,ie.numClippingPlanes=H.numClippingPlanes,ie.numIntersection=H.numClipIntersection,ie.vertexAlphas=H.vertexAlphas,ie.vertexTangents=H.vertexTangents,ie.toneMapping=H.toneMapping}function Fe(A,H,ie,ee,ne){H.isScene!==!0&&(H=Lt),Ne.resetTextureUnits();const we=H.fog,Ue=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?H.environment:null,Ee=G===null?b.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:mt.workingColorSpace,Re=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Le=C.get(ee.envMap||Ue,Re),Qe=ee.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,ft=!!ie.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),De=!!ie.morphAttributes.position,ot=!!ie.morphAttributes.normal,St=!!ie.morphAttributes.color;let bt=lr;ee.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(bt=b.toneMapping);const Rt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Be=Rt!==void 0?Rt.length:0,ye=Ce.get(ee),Ht=E.state.lights;if(ht===!0&&(Ke===!0||A!==K)){const Gt=A===K&&ee.id===D;I.setState(ee,A,Gt)}let Xe=!1,ii=!1;ee.version===ye.__version?ye.needsLights&&ye.lightsStateVersion!==Ht.state.version||ne.isBatchedMesh&&ye.batching===!1||!ne.isBatchedMesh&&ye.batching===!0||ne.isBatchedMesh&&ye.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&ye.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&ye.instancing===!1||!ne.isInstancedMesh&&ye.instancing===!0||ne.isSkinnedMesh&&ye.skinning===!1||!ne.isSkinnedMesh&&ye.skinning===!0||ne.isInstancedMesh&&ye.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&ye.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&ye.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&ye.instancingMorph===!1&&ne.morphTexture!==null||ye.envMap!==Le||ee.fog===!0&&ye.fog!==we||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==I.numPlanes||ye.numIntersection!==I.numIntersection)||ye.vertexAlphas!==Qe||ye.vertexTangents!==ft||ye.morphTargets!==De||ye.morphNormals!==ot||ye.morphColors!==St||ye.morphTargetsCount!==Be||ye.numLightProbeGrids!==de(E.state.lightProbeGridArray)?Xe=!0:(ye.outputColorSpace!==Ee||ye.toneMapping!==bt)&&(ii=!0):(Xe=!0,ye.__version=ee.version);let An=ye.currentProgram;(Xe===!0||ii===!0)&&(An=ii===!0?Se(ee,H,ne,Ee,bt):ze(ee,H,ne),z&&ee.isNodeMaterial&&z.onUpdateProgram(ee,An,ye));let ll=!1,mr=!1,ns=!1;const xt=An.getUniforms(),yn=ye.uniforms;if(xe.useProgram(An.program)&&(ll=!0,mr=!0,ns=!0),ee.id!==D&&(D=ee.id,mr=!0),ll||K!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xt.setValue(W,"projectionMatrix",A.projectionMatrix),xt.setValue(W,"viewMatrix",A.matrixWorldInverse);const hn=xt.map.cameraPosition;hn!==void 0&&hn.setValue(W,Bt.setFromMatrixPosition(A.matrixWorld)),et.logarithmicDepthBuffer&&xt.setValue(W,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&xt.setValue(W,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,mr=!0,ns=!0)}if(ye.needsLights&&(Ht.state.sunShadowMap.length>0&&xt.setValue(W,"sunShadowMap",Ht.state.sunShadowMap,Ne),Ht.state.directionalShadowMap.length>0&&xt.setValue(W,"directionalShadowMap",Ht.state.directionalShadowMap,Ne),Ht.state.spotShadowMap.length>0&&xt.setValue(W,"spotShadowMap",Ht.state.spotShadowMap,Ne),Ht.state.pointShadowMap.length>0&&xt.setValue(W,"pointShadowMap",Ht.state.pointShadowMap,Ne)),ne.isSkinnedMesh){xt.setOptional(W,ne,"bindMatrix"),xt.setOptional(W,ne,"bindMatrixInverse");const Gt=ne.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),xt.setValue(W,"boneTexture",Gt.boneTexture,Ne))}ne.isBatchedMesh&&(xt.setOptional(W,ne,"batchingTexture"),xt.setValue(W,"batchingTexture",ne._matricesTexture,Ne),xt.setOptional(W,ne,"batchingIdTexture"),xt.setValue(W,"batchingIdTexture",ne._indirectTexture,Ne),xt.setOptional(W,ne,"batchingColorTexture"),ne._colorsTexture!==null&&xt.setValue(W,"batchingColorTexture",ne._colorsTexture,Ne));const Ai=ie.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&se.update(ne,ie,An),(mr||ye.receiveShadow!==ne.receiveShadow)&&(ye.receiveShadow=ne.receiveShadow,xt.setValue(W,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&H.environment!==null&&(yn.envMapIntensity.value=H.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=Y2()),mr){if(xt.setValue(W,"toneMappingExposure",b.toneMappingExposure),ye.needsLights&&Nt(yn,ns),we&&ee.fog===!0&&$.refreshFogUniforms(yn,we),$.refreshMaterialUniforms(yn,ee,ue,ve,E.state.transmissionRenderTarget[A.id]),ye.needsLights&&ye.numLightProbeGrids>0){const Gt=M;let hn=0;for(const Zi of E.state.lightProbeGridArray)Zi.texture!==null&&(Gt.textures[hn]=Zi.texture,Gt.min[hn]=Zi.boundingBox.min,Gt.max[hn]=Zi.boundingBox.max,Gt.resolution[hn]=Zi.resolution,hn++);for(const Zi in Gt)Gt[Zi].length=hn;yn.probesSH.value=Gt.textures,yn.probesMin.value=Gt.min,yn.probesMax.value=Gt.max,yn.probesResolution.value=Gt.resolution}Pc.upload(W,ut(ye),yn,Ne)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Pc.upload(W,ut(ye),yn,Ne),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&xt.setValue(W,"center",ne.center),xt.setValue(W,"modelViewMatrix",ne.modelViewMatrix),xt.setValue(W,"normalMatrix",ne.normalMatrix),xt.setValue(W,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){const Gt=ee.uniformsGroups;for(let hn=0,Zi=Gt.length;hn<Zi;hn++){const ym=Gt[hn];le.update(ym,An),le.bind(ym,An)}}return An}function Nt(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Tt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,H,ie){const ee=Ce.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ce.get(A.texture).__webglTexture=H,Ce.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ie,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){const ie=Ce.get(A);ie.__webglFramebuffer=H,ie.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,ie=0){G=A,V=H,k=ie;let ee=null,ne=!1,we=!1;if(A){const Ee=Ce.get(A);if(Ee.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(W.FRAMEBUFFER,Ee.__webglFramebuffer),te.copy(A.viewport),he.copy(A.scissor),pe=A.scissorTest,xe.viewport(te),xe.scissor(he),xe.setScissorTest(pe),D=-1;return}else if(Ee.__webglFramebuffer===void 0)Ne.setupRenderTarget(A);else if(Ee.__hasExternalTextures)Ne.rebindTextures(A,Ce.get(A.texture).__webglTexture,Ce.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Qe=A.depthTexture;if(Ee.__boundDepthTexture!==Qe){if(Qe!==null&&Ce.has(Qe)&&(A.width!==Qe.image.width||A.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(A)}}const Re=A.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(we=!0);const Le=Ce.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Le[H])?ee=Le[H][ie]:ee=Le[H],ne=!0):A.samples>0&&Ne.useMultisampledRTT(A)===!1?ee=Ce.get(A).__webglMultisampledFramebuffer:Array.isArray(Le)?ee=Le[ie]:ee=Le,te.copy(A.viewport),he.copy(A.scissor),pe=A.scissorTest}else te.copy(ke).multiplyScalar(ue).floor(),he.copy(it).multiplyScalar(ue).floor(),pe=qe;if(ie!==0&&(ee=O),xe.bindFramebuffer(W.FRAMEBUFFER,ee)&&xe.drawBuffers(A,ee),xe.viewport(te),xe.scissor(he),xe.setScissorTest(pe),ne){const Ee=Ce.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,ie)}else if(we){const Ee=H;for(let Re=0;Re<A.textures.length;Re++){const Le=Ce.get(A.textures[Re]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Re,Le.__webglTexture,ie,Ee)}}else if(A!==null&&ie!==0){const Ee=Ce.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ee.__webglTexture,ie)}D=-1};function dn(A){const H=Ce.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=et.textureFormatReadable(A.format),H.__typeReadable=et.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,ie,ee,ne,we,Ue,Ee=0){if(!(A&&A.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Re=Re[Ue],Array.isArray(Re)&&(Re=Re[0])),Re){xe.bindFramebuffer(W.FRAMEBUFFER,Re);try{const Le=A.textures[Ee],Qe=Le.format,ft=Le.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ee);const De=dn(Le);if(De.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-ee&&ie>=0&&ie<=A.height-ne&&W.readPixels(H,ie,ee,ne,Z.convert(Qe),Z.convert(ft),we)}finally{const Le=G!==null?Ce.get(G).__webglFramebuffer:null;xe.bindFramebuffer(W.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,H,ie,ee,ne,we,Ue,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Re=Re[Ue],Array.isArray(Re)&&(Re=Re[0])),Re)if(H>=0&&H<=A.width-ee&&ie>=0&&ie<=A.height-ne){xe.bindFramebuffer(W.FRAMEBUFFER,Re);const Le=A.textures[Ee],Qe=Le.format,ft=Le.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ee);const De=dn(Le);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,ot),W.bufferData(W.PIXEL_PACK_BUFFER,we.byteLength,W.STREAM_READ),W.readPixels(H,ie,ee,ne,Z.convert(Qe),Z.convert(ft),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const St=G!==null?Ce.get(G).__webglFramebuffer:null;xe.bindFramebuffer(W.FRAMEBUFFER,St);const bt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await d1(W,bt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,ot),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,we),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(ot),W.deleteSync(bt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,ie=0){const ee=Math.pow(2,-ie),ne=Math.floor(A.image.width*ee),we=Math.floor(A.image.height*ee),Ue=H!==null?H.x:0,Ee=H!==null?H.y:0;Ne.setTexture2D(A,0),W.copyTexSubImage2D(W.TEXTURE_2D,ie,0,0,Ue,Ee,ne,we),xe.unbindTexture()},this.copyTextureToTexture=function(A,H,ie=null,ee=null,ne=0,we=0){let Ue,Ee,Re,Le,Qe,ft,De,ot,St;const bt=A.isCompressedTexture?A.mipmaps[we]:A.image;if(ie!==null)Ue=ie.max.x-ie.min.x,Ee=ie.max.y-ie.min.y,Re=ie.isBox3?ie.max.z-ie.min.z:1,Le=ie.min.x,Qe=ie.min.y,ft=ie.isBox3?ie.min.z:0;else{const xt=Math.pow(2,-ne);Ue=Math.floor(bt.width*xt),Ee=Math.floor(bt.height*xt),A.isDataArrayTexture?Re=bt.depth:A.isData3DTexture?Re=Math.floor(bt.depth*xt):Re=1,Le=0,Qe=0,ft=0}ee!==null?(De=ee.x,ot=ee.y,St=ee.z):(De=0,ot=0,St=0);const Rt=Z.convert(H.format),Be=Z.convert(H.type);let ye;H.isData3DTexture?(Ne.setTexture3D(H,0),ye=W.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ne.setTexture2DArray(H,0),ye=W.TEXTURE_2D_ARRAY):(Ne.setTexture2D(H,0),ye=W.TEXTURE_2D),xe.activeTexture(W.TEXTURE0),xe.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,H.flipY),xe.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),xe.pixelStorei(W.UNPACK_ALIGNMENT,H.unpackAlignment);const Ht=xe.getParameter(W.UNPACK_ROW_LENGTH),Xe=xe.getParameter(W.UNPACK_IMAGE_HEIGHT),ii=xe.getParameter(W.UNPACK_SKIP_PIXELS),An=xe.getParameter(W.UNPACK_SKIP_ROWS),ll=xe.getParameter(W.UNPACK_SKIP_IMAGES);xe.pixelStorei(W.UNPACK_ROW_LENGTH,bt.width),xe.pixelStorei(W.UNPACK_IMAGE_HEIGHT,bt.height),xe.pixelStorei(W.UNPACK_SKIP_PIXELS,Le),xe.pixelStorei(W.UNPACK_SKIP_ROWS,Qe),xe.pixelStorei(W.UNPACK_SKIP_IMAGES,ft);const mr=A.isDataArrayTexture||A.isData3DTexture,ns=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const xt=Ce.get(A),yn=Ce.get(H),Ai=Ce.get(xt.__renderTarget),Gt=Ce.get(yn.__renderTarget);xe.bindFramebuffer(W.READ_FRAMEBUFFER,Ai.__webglFramebuffer),xe.bindFramebuffer(W.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let hn=0;hn<Re;hn++)mr&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ce.get(A).__webglTexture,ne,ft+hn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ce.get(H).__webglTexture,we,St+hn)),W.blitFramebuffer(Le,Qe,Le+Ue,Qe+Ee,De,ot,De+Ue,ot+Ee,W.DEPTH_BUFFER_BIT,W.NEAREST);xe.bindFramebuffer(W.READ_FRAMEBUFFER,null),xe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ne!==0||A.isRenderTargetTexture||Ce.has(A)){const xt=Ce.get(A),yn=Ce.get(H);xe.bindFramebuffer(W.READ_FRAMEBUFFER,L),xe.bindFramebuffer(W.DRAW_FRAMEBUFFER,Y);for(let Ai=0;Ai<Re;Ai++)mr?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xt.__webglTexture,ne,ft+Ai):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xt.__webglTexture,ne),ns?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,yn.__webglTexture,we,St+Ai):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,yn.__webglTexture,we),ne!==0?W.blitFramebuffer(Le,Qe,Le+Ue,Qe+Ee,De,ot,De+Ue,ot+Ee,W.COLOR_BUFFER_BIT,W.NEAREST):ns?W.copyTexSubImage3D(ye,we,De,ot,St+Ai,Le,Qe,Ue,Ee):W.copyTexSubImage2D(ye,we,De,ot,Le,Qe,Ue,Ee);xe.bindFramebuffer(W.READ_FRAMEBUFFER,null),xe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ns?A.isDataTexture||A.isData3DTexture?W.texSubImage3D(ye,we,De,ot,St,Ue,Ee,Re,Rt,Be,bt.data):H.isCompressedArrayTexture?W.compressedTexSubImage3D(ye,we,De,ot,St,Ue,Ee,Re,Rt,bt.data):W.texSubImage3D(ye,we,De,ot,St,Ue,Ee,Re,Rt,Be,bt):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,we,De,ot,Ue,Ee,Rt,Be,bt.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,we,De,ot,bt.width,bt.height,Rt,bt.data):W.texSubImage2D(W.TEXTURE_2D,we,De,ot,Ue,Ee,Rt,Be,bt);xe.pixelStorei(W.UNPACK_ROW_LENGTH,Ht),xe.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Xe),xe.pixelStorei(W.UNPACK_SKIP_PIXELS,ii),xe.pixelStorei(W.UNPACK_SKIP_ROWS,An),xe.pixelStorei(W.UNPACK_SKIP_IMAGES,ll),we===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&W.generateMipmap(ye),xe.unbindTexture()},this.initRenderTarget=function(A){Ce.get(A).__webglFramebuffer===void 0&&Ne.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ne.setTextureCube(A,0):A.isData3DTexture?Ne.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ne.setTexture2DArray(A,0):Ne.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){V=0,k=0,G=null,xe.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),n.unpackColorSpace=mt._getUnpackColorSpace()}}const Lc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Fo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const $2=new cm(-1,1,1,-1,0,1);class K2 extends jt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}}const Z2=new K2;class fm{constructor(e){this._mesh=new Ie(Z2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,$2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Q2 extends Fo{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Gn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ja.clone(e.uniforms),this.material=new Gn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new fm(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class zg extends Fo{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class J2 extends Fo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class j2{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new He);this._width=i.width,this._height=i.height,n=new Xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Q2(Lc),this.copyPass.material.blending=ms,this.timer=new Q1}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}zg!==void 0&&(o instanceof zg?i=!0:o instanceof J2&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new He);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class eb extends Fo{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ge}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const tb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Lo extends Fo{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new He(e.x,e.y):new He(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xn(s,o,{type:Wn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const h=new Xn(s,o,{type:Wn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const u=new Xn(s,o,{type:Wn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),o=Math.round(o/2)}const a=tb;this.highPassUniforms=ja.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Gn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new He(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ja.clone(Lc.uniforms),this.blendMaterial=new Gn({uniforms:this.copyUniforms,vertexShader:Lc.vertexShader,fragmentShader:Lc.fragmentShader,premultipliedAlpha:!0,blending:Yr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new Kr,this._fsQuad=new fm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new He(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Lo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Lo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new Gn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new He(.5,.5)},direction:{value:new He(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Gn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Lo.BlurDirectionX=new He(1,0);Lo.BlurDirectionY=new He(0,1);const ic={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class nb extends Fo{constructor(){super(),this.isOutputPass=!0,this.uniforms=ja.clone(ic.uniforms),this.material=new Vx({name:ic.name,uniforms:this.uniforms,vertexShader:ic.vertexShader,fragmentShader:ic.fragmentShader}),this._fsQuad=new fm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===At&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===kp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Hp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Nu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Vp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Gp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ib{constructor(){this.tiles=[],this.debris=[],this.tileHits=0,this.debrisHits=0}build(e,n,i){this.particles=n,this.terrain=i;const r=new Ct(.55,.07,.38),s=new pt({color:10504236,roughness:.7}),o=new Ja(.86,1,40).rotateX(-Math.PI/2);for(let h=0;h<10;h+=1){const u=new Ie(r,s);u.castShadow=!0,u.visible=!1,e.add(u);const p=new Kr({color:16734762,transparent:!0,opacity:0,depthWrite:!1,blending:Yr}),_=new Ie(o,p);_.visible=!1,e.add(_),this.tiles.push({active:!1,x:0,z:0,ground:0,left:0,total:1,mesh:u,ring:_,ringMaterial:p,spin:0})}const a=new Ct(1,.7,1),l=new Kn(.28,.32,2.4,8).rotateZ(Math.PI/2),c=new Kn(.42,.42,.9,12),f=[new pt({color:6965802,roughness:.8}),new pt({color:4864554,roughness:.9}),new pt({color:3824234,roughness:.5,metalness:.3})];for(let h=0;h<12;h+=1){const u=h%3,p=new Ie(u===0?a:u===1?l:c,f[u]);p.castShadow=!0,p.visible=!1,e.add(p),this.debris.push({active:!1,x:0,z:0,vx:0,vz:0,life:0,mesh:p,radius:u===1?1.2:.75,bob:Math.random()*6})}return this}get debrisAfloat(){let e=0;for(const n of this.debris)n.active&&(e+=1);return e}clear(){for(const e of this.tiles)e.active=!1,e.mesh.visible=!1,e.ring.visible=!1;for(const e of this.debris)e.active=!1,e.mesh.visible=!1;this.tileHits=0,this.debrisHits=0}sinkNear(e,n,i){for(const r of this.debris)if(!(!r.active||r.life<=.6)&&Math.hypot(r.x-e,r.z-n)<i)return r.life=.6,r.vx=0,r.vz=0,!0;return!1}dropTile(e,n,i,r){const s=this.tiles.find(o=>!o.active);s&&(s.active=!0,s.x=e,s.z=n,s.ground=this.terrain.groundY(e,n),s.left=i,s.total=i,s.spin=(Math.random()-.5)*14,s.ring.position.set(e,s.ground+.06,n),s.ring.visible=!0,r.sound("tileWarn"))}launch(e,n,i,r,s){const o=this.debris.find(l=>!l.active);if(!o)return!1;const a=Math.hypot(i-e,r-n)||1;return o.active=!0,o.x=e,o.z=n,o.vx=(i-e)/a*s,o.vz=(r-n)/a*s,o.life=22,o.mesh.visible=!0,o.mesh.rotation.set(0,Math.random()*Math.PI,0),!0}update(e,n,i,r,s,o){for(const a of this.tiles){if(!a.active)continue;a.left-=e;const l=1-a.left/a.total;a.ring.scale.setScalar(1.35-l*.55),a.ringMaterial.opacity=.25+l*.7,a.ring.position.y=Math.max(a.ground,i)+.06;const c=Math.min(.6,a.total);if(a.left<c){a.mesh.visible=!0;const f=1-a.left/c;a.mesh.position.set(a.x+(1-f)*1.4,a.ground+.1+(1-f*f)*10,a.z),a.mesh.rotation.set(n*a.spin,n*a.spin*.5,.3)}if(a.left<=0){a.active=!1,a.mesh.visible=!1,a.ring.visible=!1;const f=Math.max(a.ground,i)+.1;this.particles.burst(a.x,f,a.z,22,3.2,2.2,.6,.75,.32,.2,-8),o.sound("tileSmash"),Math.hypot(r.x-a.x,r.z-a.z)<1.25&&r.feet-r.ground<1.3&&o.hurt(s,a.x,a.z,"tile")&&(this.tileHits+=1)}}for(const a of this.debris){if(!a.active)continue;a.life-=e;const l=r.x-a.x,c=r.z-a.z,f=Math.hypot(l,c)||1,h=f<14?.9:.25;a.vx+=l/f*h*e,a.vz+=(c/f*h+.3)*e;const u=Math.hypot(a.vx,a.vz);u>4.2&&(a.vx*=4.2/u,a.vz*=4.2/u);const p=a.x+a.vx*e,_=a.z+a.vz*e;if(this.terrain.groundY(p,_)>i-.2||Math.abs(p)>36||_>27?(a.vx*=-.4,a.vz*=-.4,(this.terrain.groundY(a.x,a.z)>i-.3||u<.3)&&(a.life=Math.min(a.life,.6))):(a.x=p,a.z=_),a.bob+=e,a.mesh.position.set(a.x,i+.12+Math.sin(a.bob*2.4)*.08,a.z),a.mesh.rotation.y+=e*.4,a.mesh.rotation.x=Math.sin(a.bob*1.7)*.12,a.life<=.6&&(a.mesh.position.y-=(.6-Math.max(0,a.life))*1.4),a.life<=0){a.active=!1,a.mesh.visible=!1;continue}const v=r.feet<i+.25,d=Math.hypot(r.x-a.x,r.z-a.z);v&&d<a.radius+.4&&(o.hurt(s*.8,a.x,a.z,"debris")&&(this.debrisHits+=1,o.sound("debrisHit"),this.particles.burst(a.x,i+.2,a.z,18,2.5,1.6,.5,.6,.7,.8,-6)),a.vx=-a.vx*.6+(Math.random()-.5),a.vz=-a.vz*.6)}}}function Ts(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function gs(t,e,n,i){const r=new Float32Array(t*t),s=Ts(i);let o=.5,a=0,l=e;for(let c=0;c<n;c+=1){const f=new Float32Array(l*l);for(let u=0;u<f.length;u+=1)f[u]=s();const h=t/l;for(let u=0;u<t;u+=1){const p=u/h,_=Math.floor(p)%l,y=(_+1)%l;let v=p-Math.floor(p);v=v*v*(3-2*v);for(let d=0;d<t;d+=1){const m=d/h,x=Math.floor(m)%l,M=(x+1)%l;let w=m-Math.floor(m);w=w*w*(3-2*w);const E=f[_*l+x],g=f[_*l+M],S=f[y*l+x],R=f[y*l+M];r[u*t+d]+=o*(E+(g-E)*w+(S-E)*v+(E-g-S+R)*w*v)}}a+=o,o*=.5,l*=2}for(let c=0;c<r.length;c+=1)r[c]/=a;return r}function pu(t,e,n){const i=new kx(t);return e&&(i.wrapS=ws,i.wrapT=ws),n&&(i.colorSpace=$n),i.anisotropy=8,i.needsUpdate=!0,i}function mu(t){return t.getContext("2d")}function rb(t,e){const i=t.canvas2d(512,512),r=mu(i),s=r.createImageData(512,512),o=gs(512,4,6,e),a=gs(512,3,4,e+11),l=gs(512,64,2,e+23);for(let f=0;f<512*512;f+=1){const h=.3+o[f]*1.15+(l[f]-.5)*.5;let u=.4*h,p=.42*h,_=.47*h;const y=Math.min(1,Math.max(0,(a[f]-.54)*7));u+=(.2*h-u)*y*.8,p+=(.33*h-p)*y*.8,_+=(.17*h-_)*y*.8,s.data[f*4]=Math.min(255,u*255),s.data[f*4+1]=Math.min(255,p*255),s.data[f*4+2]=Math.min(255,_*255),s.data[f*4+3]=255}r.putImageData(s,0,0);const c=Ts(e+5);r.lineCap="round";for(let f=0;f<14;f+=1){let h=c()*512,u=c()*512,p=c()*Math.PI*2;r.strokeStyle=`rgba(12, 13, 16, ${.35+c()*.4})`,r.lineWidth=.8+c()*1.6,r.beginPath(),r.moveTo(h,u);const _=6+Math.floor(c()*10);for(let y=0;y<_;y+=1)p+=(c()-.5)*1.1,h+=Math.cos(p)*(8+c()*14),u+=Math.sin(p)*(8+c()*14),r.lineTo(h,u);r.stroke()}return pu(i,!0,!0)}function sb(t,e){const s=t.canvas2d(1024,1024),o=mu(s),a=t.canvas2d(1024,1024),l=mu(a),c=Ts(e);o.fillStyle="#0d100b",o.fillRect(0,0,1024,1024),l.fillStyle="#000",l.fillRect(0,0,1024,1024);const f=[];for(let w=0;w<8*8;w+=1)f.push([(c()-.5)*128*.4,(c()-.5)*128*.4]);const h=(w,E)=>{const g=f[(E%8+8)%8*8+(w%8+8)%8];return[w*128+g[0],E*128+g[1]]},u=(w,E,g)=>[w[0]+(E[0]-w[0])*g,w[1]+(E[1]-w[1])*g],p=w=>{const E=w.reduce((z,O)=>z+O[0],0)/w.length,g=w.reduce((z,O)=>z+O[1],0)/w.length,S=74+Math.floor(c()*58),R=Math.floor(c()*12)-4,b=140+Math.floor(c()*100),N=.84+c()*.04;for(const z of[o,l]){z.fillStyle=z===o?`rgb(${S+R}, ${S+Math.floor(R/2)}, ${S+5-R})`:`rgb(${b}, ${b}, ${b})`,z.strokeStyle=z.fillStyle,z.lineJoin="round",z.lineWidth=9;for(let O=-1024;O<=1024;O+=1024)for(let L=-1024;L<=1024;L+=1024)z.beginPath(),w.forEach((Y,V)=>{const k=E+(Y[0]-E)*N+L,G=g+(Y[1]-g)*N+O;V===0?z.moveTo(k,G):z.lineTo(k,G)}),z.closePath(),z.fill(),z.stroke()}};for(let w=0;w<8;w+=1)for(let E=0;E<8;E+=1){const g=h(E,w),S=h(E+1,w),R=h(E+1,w+1),b=h(E,w+1),N=c();if(N<.22){const z=.35+c()*.3;p([g,u(g,S,z),u(b,R,z),b]),p([u(g,S,z),S,R,u(b,R,z)])}else if(N<.44){const z=.35+c()*.3;p([g,S,u(S,R,z),u(g,b,z)]),p([u(g,b,z),u(S,R,z),R,b])}else p([g,S,R,b])}const _=o.getImageData(0,0,1024,1024),y=l.getImageData(0,0,1024,1024),v=gs(1024,4,7,e+3),d=gs(1024,5,5,e+17),m=gs(1024,128,2,e+29);for(let w=0;w<1024*1024;w+=1){const E=.9+m[w]*.2,g=(.45+v[w]*1.1)*E,S=_.data[w*4]<40,R=Math.min(1,Math.max(0,(d[w]-(S?.28:.55))*6));let b=_.data[w*4]*g,N=_.data[w*4+1]*g,z=_.data[w*4+2]*g;b+=(40*g-b)*R*.85,N+=(66*g-N)*R*.85,z+=(36*g-z)*R*.85,_.data[w*4]=Math.min(255,b),_.data[w*4+1]=Math.min(255,N),_.data[w*4+2]=Math.min(255,z);const O=Math.min(255,y.data[w*4]*(.6+v[w]*.7)*E+R*40);y.data[w*4]=O,y.data[w*4+1]=O,y.data[w*4+2]=O}const x=new Float32Array(1024*1024);for(let w=0;w<1024*1024;w+=1)x[w]=y.data[w*4];const M=1023;for(let w=0;w<3;w+=1)for(let E=0;E<1024;E+=1)for(let g=0;g<1024;g+=1){const S=E*1024+g;x[S]=(x[S]*2+x[E*1024+(g+1&M)]+x[E*1024+(g-1&M)]+x[(E+1&M)*1024+g]+x[(E-1&M)*1024+g])/6}for(let w=0;w<1024*1024;w+=1)y.data[w*4]=x[w],y.data[w*4+1]=x[w],y.data[w*4+2]=x[w];return o.putImageData(_,0,0),l.putImageData(y,0,0),{map:pu(s,!0,!0),bump:pu(a,!0,!1)}}function ob(t){const n=t.canvas2d(128,128),i=mu(n),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.55)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.12)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),pu(n,!1,!0)}const Qt=5,dm=9,Di=3,br=2,Dc=34,mn=27,Dn=7.1,Ft=t=>.6+br*t,Zr=t=>mn-(dm+Di)*t,Bn=t=>Zr(t)-dm,Js=t=>Zr(t)-dm/2,ab=Bn(Qt-1)+.6,lb=mn-.6;class cb{constructor(){this.openings=[],this.posts=[],this.blocks=[]}build(){for(let e=0;e<Qt-1;e+=1){const n=e%2===0;this.openings.push({band:e,x0:n?27.6:-Dc-1,x1:n?Dc+1:-27.6,open:!0})}return this}terraceAt(e){for(let n=0;n<Qt;n+=1)if(e<=Zr(n)+.001&&e>=Bn(n)-(n===Qt-1?20:0))return n;return e>Zr(0)?0:-1}bandAt(e){for(let n=0;n<Qt-1;n+=1)if(e<Bn(n)&&e>Bn(n)-Di)return n;return-1}openingAt(e,n){for(const i of this.openings)if(i.open&&i.band===e&&n>i.x0+.35&&n<i.x1-.35)return i;return null}groundY(e,n){if(n>mn)return-2.5;const i=this.terraceAt(n);if(i>=0)return Ft(i);const r=this.bandAt(n);if(r<0)return Ft(Qt-1);const s=(Bn(r)-n)/Di;return this.openingAt(r,e)?Ft(r)+br*Math.min(1,Math.max(0,s)):Ft(r+1)}walkable(e,n,i){if(Math.abs(e)>Dc||n<ab||n>lb)return!1;const r=this.bandAt(n);if(r>=0&&!this.openingAt(r,e))return!1;for(const s of this.posts){const o=e-s.x,a=n-s.z;if(o*o+a*a<(s.r+i)*(s.r+i))return!1}for(const s of this.blocks)if(e>s.x0-i&&e<s.x1+i&&n>s.z0-i&&n<s.z1+i)return!1;return!0}move(e,n,i,r,s,o){if(this.walkable(i,r,s)){o.x=i,o.z=r;return}if(this.walkable(i,n,s)){o.x=i,o.z=n;return}if(this.walkable(e,r,s)){o.x=e,o.z=r;return}o.x=e,o.z=n}reset(){for(const e of this.openings)e.x1-e.x0<6&&(e.open=!1)}}const Bh=4,gu=3,ub=4.4,fb=["Chai stall","Spice seller","Mango cart","Noodle stand","Silk bolts","Brass lamps","Marigold stall","Sweet shop","Tea leaves","Fish fry","Bangle seller","Kite maker"],db=["awning","sandbag","lantern","lantern","awning","sandbag","sandbag","lantern","awning","awning","sandbag","lantern"],hb=[14173487,3116931,14722342,9060256,3960777,13193519,14711334,13778026,5216826,12729131,2981808,14266410],rc=2,Sr=46;function hm(t){return t.getContext("2d")}function pm(t,e){const n=new kx(t);return n.colorSpace=$n,n.anisotropy=4,n.needsUpdate=!0,n}function pb(t,e,n){const i=t.canvas2d(256,256),r=hm(i),s=Ts(n),o=`#${e.getHexString()}`;r.fillStyle="#efe4cf",r.fillRect(0,0,256,256);const a=6+Math.floor(s()*3),l=256/a;for(let f=0;f<a;f+=2)r.fillStyle=o,r.fillRect(f*l,0,l,256);for(let f=0;f<900;f+=1)r.fillStyle=`rgba(20, 16, 12, ${s()*.08})`,r.fillRect(s()*256,s()*256,2+s()*6,1+s()*3);const c=r.createLinearGradient(0,0,0,256);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,0.35)"),r.fillStyle=c,r.fillRect(0,0,256,256),r.fillStyle=o;for(let f=0;f<256;f+=32)r.beginPath(),r.arc(f+16,236,16,0,Math.PI),r.fill();return pm(i)}function kg(t,e){const n=t.canvas2d(256,256),i=hm(n),r=Ts(e),s=["#6b5a4a","#5a6470","#7a5f52","#59604f","#6f6a5c"];i.fillStyle=s[Math.floor(r()*s.length)],i.fillRect(0,0,256,256);for(let o=0;o<1400;o+=1)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,240,220"}, ${r()*.06})`,i.fillRect(r()*256,r()*256,3+r()*12,2+r()*8);for(let o=0;o<2;o+=1)for(let a=0;a<3;a+=1){const l=22+a*78,c=40+o*110,f=r()<.55;if(i.fillStyle="#2a211a",i.fillRect(l-4,c-4,58,76),f){const h=i.createLinearGradient(l,c,l,c+68);h.addColorStop(0,"#ffcf7a"),h.addColorStop(1,"#e08a3a"),i.fillStyle=h}else i.fillStyle="#141820";i.fillRect(l,c,50,68),i.fillStyle="#2a211a",i.fillRect(l+23,c,4,68),i.fillRect(l,c+32,50,4)}return pm(n)}function mb(t){const e=t.canvas2d(64,512),n=hm(e);n.fillStyle="#e9e2d0",n.fillRect(0,0,64,512);for(let i=0;i<16;i+=1)n.fillStyle=i<3?"#c0281e":"#1d1d1d",n.fillRect(0,i*32,i%2===0?64:34,6);return pm(e)}function gb(){const e=gs(256,8,4,77),n=new Uint8Array(256*256*4);for(let r=0;r<256;r+=1)for(let s=0;s<256;s+=1){const o=r*256+s,a=e[r*256+(s+1)%256]-e[r*256+(s+256-1)%256],l=e[(r+1)%256*256+s]-e[(r+256-1)%256*256+s],c=-a*6,f=-l*6,h=Math.hypot(c,f,1);n[o*4]=Math.round((c/h*.5+.5)*255),n[o*4+1]=Math.round((f/h*.5+.5)*255),n[o*4+2]=Math.round((1/h*.5+.5)*255),n[o*4+3]=255}const i=new nm(n,256,256,Fi);return i.wrapS=ws,i.wrapT=ws,i.needsUpdate=!0,i}function vb(t,e){const n=new cb().build(),i=t.quality==="high",r=t.quality==="low";e.background=new Ge(659223),e.fog=new em(725273,r?.03:.024);const s=new Wx(6057878,2234383,.75);e.add(s);const o=new Fh(10335464,.65);o.position.set(-18,40,22),o.castShadow=!0;const a=i?2048:1024;o.shadow.mapSize.set(a,a),o.shadow.camera.left=-30,o.shadow.camera.right=30,o.shadow.camera.top=30,o.shadow.camera.bottom=-30,o.shadow.camera.near=1,o.shadow.camera.far=120,o.shadow.bias=-6e-4,o.shadow.normalBias=.05,e.add(o),e.add(o.target);const l=[];for(let U=0;U<(r?3:5);U+=1){const B=new ma(16752714,0,13,1.6);e.add(B),l.push(B)}const c=new ma(16765594,14,9,1.5);e.add(c);const f=sb(t,3);f.map.repeat.set(10,1.2),f.bump.repeat.set(10,1.2);const h=new pt({map:f.map,bumpMap:f.bump,bumpScale:1.2,roughness:.35,metalness:.05,color:10130570}),u=rb(t,9);u.repeat.set(1,1);const p=new pt({map:u,roughness:.55,color:9079952}),_=new pt({color:5978914,roughness:.7}),y=new pt({color:3810838,roughness:.8}),v=new pt({color:9069112,roughness:.6}),d=new pt({color:4860450,roughness:.6,flatShading:!0}),m=new pt({color:11901546,roughness:.95}),x=ob(t);for(let U=0;U<Qt;U+=1){const B=Zr(U),$=U===Qt-1?-60:Bn(U),ae=Ft(U),q=B-$,I=new Ie(new Ct(Sr*2,ae+5,q),h);I.position.set(0,(ae-5)/2,(B+$)/2),I.receiveShadow=!0,e.add(I);const oe=new Ie(new Ct(Sr*2,.25,.4),p);oe.position.set(0,ae+.12,B-.2),oe.castShadow=!0,oe.receiveShadow=!0,U>0&&e.add(oe)}const M=new Ie(new Ct(Sr*2,3.4,.8),p);M.position.set(0,Ft(0)-1.6,mn+.4),M.receiveShadow=!0,e.add(M);const w=Math.round(Sr*2/rc),E=new Ct(rc,1,Di),g=new ql(E,p,w*(Qt-1));g.castShadow=!0,g.receiveShadow=!0;const S=new Et,R=new Ps,b=new X,N=new X,z=(U,B)=>{const $=Math.floor(U/w),ae=U%w,q=-Sr+rc*(ae+.5),I=Ft($+1),oe=Ft($)-.5,P=(I-oe)*B+.001;b.set(q,oe+P/2-(1-B)*.5,Bn($)-Di/2),N.set(1,P,1),S.compose(b,R,N),g.setMatrixAt(U,S)};for(let U=0;U<g.count;U+=1)z(U,1);e.add(g);const O=(U,B,$)=>{const ae=[];for(let q=0;q<w;q+=1){const I=-Sr+rc*(q+.5);I>B&&I<$&&ae.push(U*w+q)}return ae},L=(U,B,$,ae)=>{const q=new ln,I=$-B,oe=7,P=Ft(U)-.6;for(let se=0;se<oe;se+=1){const Q=Ft(U)+(se+1)/oe*br,F=new Ie(new Ct(I,Q-P,Di/oe+.02),ae);F.position.set((B+$)/2,(Q+P)/2,Bn(U)-(se+.5)*(Di/oe)),F.castShadow=!0,F.receiveShadow=!0,q.add(F)}for(const se of[B+.1,$-.1]){const Q=new Ie(new Ct(.12,.12,Math.hypot(Di,br)+.3),y);Q.position.set(se,Ft(U)+br/2+1,Bn(U)-Di/2),Q.rotation.x=Math.atan2(br,Di),q.add(Q);for(const F of[Bn(U)-.1,Bn(U)-Di+.1]){const Z=new Ie(new Kn(.06,.06,1.1,6),y);Z.position.set(se,(F===Bn(U)-.1?Ft(U):Ft(U+1))+.55,F),q.add(Z)}}return q};for(const U of n.openings){const B=Math.max(U.x0,-Sr),$=Math.min(U.x1,Sr);e.add(L(U.band,B,$,p));for(const ae of O(U.band,B,$))z(ae,0)}const Y=[],V=[],k=[],G=new hu(.13,0),D=new ql(G,new pt({roughness:.6}),12*14);D.castShadow=!0;let K=0;const te=new Kn(.17,.17,.36,10,1);te.scale(1,1,1);const he=new Kn(.07,.07,2.6,6),pe=new Si(.42,10,6);pe.scale(1,.42,.6);const J=Ts(41);for(let U=0;U<12;U+=1){const B=Math.floor(U/3),$=U%3,q=(B%2===0?[-18,0,16]:[-16,2,18])[$],I=Js(B)-1,oe=Ft(B),P=new Ge(hb[U]),se=db[U],Q=new ln;Q.position.set(q,oe,I),e.add(Q);const F=new Ie(new Ct(3.6,.16,2.6),y);F.position.y=.08,F.receiveShadow=!0,F.castShadow=!0,Q.add(F);for(const tt of[-1.7,1.7])for(const wt of[-1.2,1.2]){const Kt=new Ie(he,_);Kt.position.set(tt,1.3,wt),Kt.castShadow=!0,Q.add(Kt)}const Z=new Ie(new Ct(3.3,.95,.7),_);Z.position.set(0,.62,.8),Z.castShadow=!0,Z.receiveShadow=!0,Q.add(Z);const re=new Ie(new Ct(3.2,1.4,.5),y);re.position.set(0,.85,-.95),re.castShadow=!0,Q.add(re);const le=new Ie(new Ct(3.6,.12,.12),y);le.position.set(0,2.4,1.2),Q.add(le);for(let tt=0;tt<14;tt+=1){const wt=tt<9;b.set(q+(wt?-1.35+tt/8*2.7:-1.2+(tt-9)/4*2.4)+(J()-.5)*.12,oe+(wt?1.2:1.66),I+(wt?.8+(J()-.5)*.3:-.95)),N.setScalar(.7+J()*.6),S.compose(b,R,N),D.setMatrixAt(K,S),D.setColorAt(K,new Ge().setHSL((U*.13+J()*.25)%1,.65,.45)),K+=1}const _e=new ln;_e.position.set(0,2.7,-1.3);const ce=new Ie(new Ur(4,3.2,8,6).rotateX(-Math.PI/2).translate(0,0,1.6),new pt({map:pb(t,P,U*7+3),side:xi,roughness:.75}));ce.castShadow=!0,_e.add(ce),Q.add(_e);const Ae=new pt({color:2759184,emissive:new Ge(16751162),emissiveIntensity:.3,roughness:.4}),We=new Ie(new Si(.2,12,8),Ae);We.position.set(0,2.05,1.2),Q.add(We);const Me=[];if(se==="sandbag")for(let tt=0;tt<Bh;tt+=1){const wt=new Ie(pe,m);wt.position.set(tt<3?-1+tt*1:0,tt<3?.2+(tt===1?.02:0):.52,1.75),wt.rotation.y=(J()-.5)*.3,wt.castShadow=!0,wt.visible=!1,Q.add(wt),Me.push(wt)}const Ze=[];if(se==="lantern")for(let tt=0;tt<gu;tt+=1){const wt=new pt({color:P,emissive:P,emissiveIntensity:1.6,roughness:.5}),Kt=new Ie(te,wt);Kt.position.set(-1.2+tt*1.2,2.05,1.25),Kt.visible=!1,Q.add(Kt),Ze.push(Kt)}let rt=null;if(B<Qt-1){rt={band:B,x0:q-2,x1:q+2,open:!1},n.openings.push(rt);const tt=L(B,q-2,q+2,v);tt.visible=!1,e.add(tt),V.push({opening:rt,stairs:tt,segments:O(B,q-2,q+2),band:B,rise:0})}n.blocks.push({x0:q-1.8,z0:I-1.3,x1:q+1.8,z1:I+1.3}),Y.push({index:U,name:fb[U],kind:se,terrace:B,x:q,z:I,floor:oe,color:P,saved:!1,lost:!1,crank:0,bags:0,hung:0,opening:rt,group:Q,awningPivot:_e,bagMeshes:Me,hookLanterns:Ze,glow:Ae,raise:se==="awning"?0:1,sink:0})}D.count=K,D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0),e.add(D);for(let U=0;U<Qt-1;U+=1){const B=U%2===0?8:-7,$=Js(U)-1.2;k.push({x:B,z:$,terrace:U,terraceY:Ft(U)}),n.posts.push({x:B,z:$,r:1});const ae=new ln;for(let oe=0;oe<9;oe+=1){const P=oe<5?0:oe<8?1:2,se=P===0?oe:P===1?oe-5:0,Q=P===0?5:P===1?3:1,F=new Ie(pe,m);F.position.set((se-(Q-1)/2)*.42,.18+P*.3,(J()-.5)*.3),F.rotation.y=Math.PI/2+(J()-.5)*.4,F.castShadow=!0,F.receiveShadow=!0,ae.add(F)}ae.position.set(B,Ft(U),$),e.add(ae);const q=new Ie(new Kn(.05,.05,2.2,5),y);q.position.set(B+1.1,Ft(U)+1.1,$),e.add(q);const I=new Ie(new Ur(.7,.45),new pt({color:4161488,emissive:1920922,emissiveIntensity:.8,side:xi}));I.position.set(B+1.47,Ft(U)+1.95,$),e.add(I)}const fe=[],me=[];for(const U of Y)if(U.kind==="lantern")for(let B=0;B<gu;B+=1){const $=new pt({color:U.color,emissive:U.color,emissiveIntensity:1.8,roughness:.5});me.push($);const ae=new ln,q=new Ie(te,$);q.castShadow=!0,ae.add(q);const I=new Ie(new Kn(.1,.18,.08,10),y);I.position.y=.22,ae.add(I);const oe=new F1(new Ux({map:x,color:U.color,transparent:!0,opacity:.5,blending:Yr,depthWrite:!1}));oe.scale.setScalar(1.4),ae.add(oe),e.add(ae),fe.push({x:0,y:0,z:0,held:!1,gone:!1,mesh:ae,home:U.index})}const ve=new Si(.07,6,4),ue=new Kr({color:16777215}),Te=new ql(ve,ue,900);let $e=0;const ke=new pt({color:1710618,emissive:16761466,emissiveIntensity:2.2}),it=[];for(let U=0;U<Qt;U+=1){const B=Ft(U),$=Zr(U)-.6,ae=U===Qt-1?[-24,-6,6,24]:[-25,-8,9,25];for(const I of ae){if(U===0&&I===9)continue;const oe=new Ie(new Kn(.08,.11,4.6,6),y);oe.position.set(I,B+2.3,$),oe.castShadow=!0,e.add(oe);const P=new Ie(new Ct(.34,.42,.34),ke);P.position.set(I,B+4.5,$),e.add(P),n.posts.push({x:I,z:$,r:.25})}const q=new ln;e.add(q),it.push(q);for(let I=0;I<3&&$e<Te.count-40;I+=1){const oe=Js(U)+3.2-I*.4,P=-32+I*3,se=32-I*2,Q=36;for(let F=0;F<=Q&&$e<Te.count;F+=1){const Z=F/Q;b.set(P+(se-P)*Z,B+4.4-Math.sin(Z*Math.PI)*1.1-I*.25,oe+Math.sin(Z*Math.PI*3)*.6),N.setScalar(1),S.compose(b,R,N),Te.setMatrixAt($e,S);const re=[.08,.02,.13,.95,.55][(F+I)%5];Te.setColorAt($e,new Ge().setHSL(re,.9,.62).multiplyScalar(2.2)),$e+=1}}}Te.count=$e,Te.instanceMatrix.needsUpdate=!0,Te.instanceColor&&(Te.instanceColor.needsUpdate=!0),e.add(Te);const qe=[0,1,2,3].map(U=>new pt({map:kg(t,100+U),roughness:.85,emissive:16777215,emissiveMap:kg(t,100+U),emissiveIntensity:0}));for(const U of qe)U.emissiveIntensity=.35;for(let U=0;U<Qt;U+=1)for(const B of[-1,1]){if(U===0&&B===1)continue;const $=6+J()*3,ae=4.5+J()*3,q=xb,I=new Ie(new Ct($,ae,q),qe[Math.floor(J()*4)]),oe=B*(Dc+1.2+$/2+.6);I.position.set(oe,Ft(U)+ae/2,Js(U)),I.castShadow=!0,I.receiveShadow=!0,e.add(I);const P=new Ie(new Ca(Math.max($,q)*.75,2.4,4).rotateY(Math.PI/4),d);P.scale.set($/Math.max($,q),1,q/Math.max($,q)),P.position.set(oe,Ft(U)+ae+1.2,Js(U)),P.castShadow=!0,e.add(P)}for(let U=0;U<7;U+=1){const B=7+J()*3,$=6+J()*5,ae=-36+U*12+(J()-.5)*2;if(Math.abs(ae)<9)continue;const q=new Ie(new Ct(B,$,7),qe[U%4]);q.position.set(ae,Ft(Qt-1)+$/2,Bn(Qt-1)-5),q.castShadow=!0,e.add(q);const I=new Ie(new Ca(B*.78,2.6,4).rotateY(Math.PI/4),d);I.position.set(ae,Ft(Qt-1)+$+1.3,Bn(Qt-1)-5),e.add(I)}const Ye=Ft(Qt-1),ct=Bn(Qt-1)-2,ht=new Ie(new Ct(12,1,6),p);ht.position.set(0,Ye+.5,ct),ht.receiveShadow=!0,e.add(ht);for(const U of[-5,-1.7,1.7,5]){const B=new Ie(new Kn(.3,.34,4.4,10),new pt({color:10103326,roughness:.5}));B.position.set(U,Ye+3.2,ct+2.2),B.castShadow=!0,e.add(B)}for(let U=0;U<3;U+=1){const B=9-U*2.4,$=new Ie(new Ca(B,1.8,4,1,!0).rotateY(Math.PI/4),d);$.scale.set(1,1,.6),$.position.set(0,Ye+6.2+U*1.7,ct),$.castShadow=!0,e.add($)}const Ke=new ma(16747066,22,16,1.6);Ke.position.set(0,Ye+3,ct+2.5),e.add(Ke),n.blocks.push({x0:-6,z0:ct-3,x1:6,z1:ct+2.6});const lt=(U,B)=>{const $=Math.min(1,Math.max(0,(B-14)/12));return Math.max(0,B-16)*.34+$*(Math.sin(U*.11)*1.4+Math.sin(U*.033+1)*3)-2.4},Bt=new Ie(new Ct(400,1,60),new pt({color:1709842,roughness:1}));Bt.position.set(0,-3,mn+30),e.add(Bt);const Ve=new Ur(240,60,48,12).rotateX(-Math.PI/2),Lt=Ve.attributes.position;for(let U=0;U<Lt.count;U+=1){const B=Lt.getZ(U)+30,$=Lt.getX(U);Lt.setY(U,lt($,B))}Ve.computeVertexNormals();const Dt=new Ie(Ve,new pt({color:1911324,roughness:1}));Dt.position.set(0,0,mn+20),Dt.receiveShadow=!0,e.add(Dt);const qt=new hu(1.8,0),W=new ql(qt,new pt({color:2046498,roughness:.9,flatShading:!0}),60);for(let U=0;U<60;U+=1){const B=-110+U*3.7+(J()-.5)*3,$=mn+26+J()*30,ae=lt(B,$-mn-20)+.5;b.set(B,ae,$),N.set(1+J(),1.4+J()*1.4,1+J()),S.compose(b,R,N),W.setMatrixAt(U,S)}e.add(W);const zt=41,je=new ln,et=new Ie(new Ct(4.2,.5,30),p);et.position.set(0,Dn+.25,mn+13),je.add(et);for(const U of[mn+4,mn+12,mn+20]){const B=new Ie(new Ct(3.6,Dn+3,1.6),p);B.position.set(0,(Dn-3)/2,U),B.castShadow=!0,je.add(B)}for(let U=0;U<14;U+=1)for(const B of[-1.95,1.95]){const $=new Ie(new Ct(.18,.8,.18),y);$.position.set(B,Dn+.9,mn+.5+U*2.1),je.add($)}for(const U of[mn+1,mn+13,mn+25]){const B=new Ie(new Si(.25,10,8),ke);B.position.set(1.95,Dn+1.6,U),je.add(B)}const xe=new Ie(new Ct(.5,Dn+2.5,.12),new pt({map:mb(t),roughness:.6}));xe.position.set(-1.9,(Dn-2.5)/2,mn+3.15),je.add(xe),je.position.x=zt,e.add(je);const _t=new ma(16761466,18,18,1.6);_t.position.set(zt,Dn+2.2,mn+6),e.add(_t);const Ce=gb();Ce.repeat.set(24,24);const Ne=new Ie(new Ur(260,200,1,1).rotateX(-Math.PI/2),new pt({color:2897200,roughness:.12,metalness:.35,transparent:!0,opacity:.86,normalMap:Ce,normalScale:new He(.6,.6),envMap:_b(t),envMapIntensity:r?.6:.9}));Ne.position.set(0,0,20),Ne.receiveShadow=!0,e.add(Ne);let C=0;const T=[];return{terrain:n,stalls:Y,lanterns:fe,depots:k,lanternGeometry:te,playerLight:c,dropLantern(U,B,$){const ae=fe[U];ae.held=!1,ae.x=B,ae.z=$,ae.y=n.groundY(B,$)},openShortcut(U){for(const B of V)B.opening===U.opening&&(B.opening.open=!0,B.stairs.visible=!0)},reset(U){const B=Ts(U);n.reset();for(const $ of V){$.rise=0,$.stairs.visible=!1,$.stairs.position.y=-br-.5;for(const ae of $.segments)z(ae,1)}g.instanceMatrix.needsUpdate=!0;for(const $ of Y){$.saved=!1,$.lost=!1,$.crank=0,$.bags=0,$.hung=0,$.raise=$.kind==="awning"?0:1,$.sink=0;for(const ae of $.bagMeshes)ae.visible=!1;for(const ae of $.hookLanterns)ae.visible=!1;$.group.rotation.set(0,0,0),$.group.position.y=$.floor}for(const $ of fe){const ae=Y[$.home];let q=ae.x,I=ae.z+3;for(let oe=0;oe<40;oe+=1){const P=B()*Math.PI*2,se=4+B()*6,Q=ae.x+Math.cos(P)*se,F=ae.z+Math.sin(P)*se;if(!(n.terraceAt(F)!==ae.terrace||!n.walkable(Q,F,.6))){q=Q,I=F;break}}$.x=q,$.z=I,$.y=n.groundY(q,I),$.held=!1,$.gone=!1,$.mesh.visible=!0}},setLevel(U){Ne.position.y=U},flash(U){C=Math.max(C,U)},flashLevel(){return C},update(U,B,$,ae){C=Math.max(0,C-U*3),s.intensity=.75+C*3.5,o.intensity=.65+C*4,o.position.set($.x-18,40,$.z+22),o.target.position.set($.x,0,$.z),Ce.offset.set(B*.012,B*.03);for(const I of Y){const oe=I.lost?0:I.kind==="awning"?I.saved?1:I.crank:1;I.raise+=(oe-I.raise)*Math.min(1,U*6);const P=(I.saved?.02:.08)*Math.sin(B*(3+I.index*.3)+I.index)*(.5+ae);I.awningPivot.rotation.x=1.3-I.raise*1+P+(I.lost?.25:0),I.lost&&(I.sink=Math.min(1,I.sink+U*.5),I.group.rotation.z=I.sink*.09*(I.index%2===0?1:-1));const se=I.lost?0:I.saved?3.2:.35+.15*Math.sin(B*9+I.index);I.glow.emissiveIntensity+=(se-I.glow.emissiveIntensity)*Math.min(1,U*5);for(let Q=0;Q<I.hookLanterns.length;Q+=1){const F=I.hookLanterns[Q];F.rotation.z=Math.sin(B*2.2+Q)*.15*(.4+ae)}}let q=!1;for(const I of V){if(!I.opening.open||I.rise>=1)continue;I.rise=Math.min(1,I.rise+U*1.4);const oe=1-Math.pow(1-I.rise,3);I.stairs.position.y=(-br-.5)*(1-oe);for(const P of I.segments)z(P,1-oe);q=!0}q&&(g.instanceMatrix.needsUpdate=!0);for(const I of fe){if(I.mesh.visible=!I.gone,I.gone||I.held)continue;const oe=Ne.position.y,P=n.groundY(I.x,I.z);if(oe>P+.15){const se=I.x+Math.sin(B*.3+I.home)*.25*U,Q=I.z+.35*U;n.walkable(se,Q,.3)&&(I.x=se,I.z=Q),I.y=oe+.05+Math.sin(B*2+I.x)*.05}else I.y=P+.2;I.mesh.position.set(I.x,I.y+.18,I.z),I.mesh.rotation.z=Math.sin(B*1.7+I.x)*.2}for(let I=0;I<it.length;I+=1)it[I].rotation.x=Math.sin(B*1.3+I)*.004*(1+ae*2);for(const I of me)I.emissiveIntensity=1.6+Math.sin(B*7+I.id)*.25;T.length=0;for(const I of Y)I.lost||T.push(I);T.sort((I,oe)=>Math.hypot(I.x-$.x,I.z-$.z)-Math.hypot(oe.x-$.x,oe.z-$.z));for(let I=0;I<l.length;I+=1){const oe=l[I],P=T[I];if(!P){oe.intensity=0;continue}oe.position.set(P.x,P.floor+2,P.z+1.6),oe.color.copy(P.color).lerp(new Ge(16756832),.6);const se=P.saved?26:8+3*Math.sin(B*11+I);oe.intensity+=(se-oe.intensity)*Math.min(1,U*4)}}}}function _b(t){const e=new tm,n=new Si(50,32,16),i=[],r=n.getAttribute("position"),s=new Ge(2759962),o=new Ge(329742),a=new Ge;for(let u=0;u<r.count;u+=1){const p=r.getY(u)/50;a.copy(s).lerp(o,Math.min(1,Math.max(0,p*1.8+.1))),i.push(a.r,a.g,a.b)}n.setAttribute("color",new vt(i,3)),e.add(new Ie(n,new Kr({vertexColors:!0,side:Nn})));const l=new Si(.9,8,6),c=[new Ge(5,2.6,1),new Ge(4.5,3.4,1.6),new Ge(4,1.4,1.2),new Ge(2.2,3.2,4.5)];for(let u=0;u<64;u+=1){const p=u/64*Math.PI*2+Math.sin(u*12.9898)*.08,_=2+u*7%5*2.2,y=new Ie(l,new Kr({color:c[u%c.length]}));y.position.set(Math.cos(p)*40,_,Math.sin(p)*40),e.add(y)}const f=new el(t.renderer),h=f.fromScene(e,0,.1,120);return f.dispose(),n.dispose(),l.dispose(),h.texture}const xb=8.4;function Wf(t,e,n){return t?{l:t.left,t:t.top,r:t.right,b:t.bottom}:{l:e,t:n,r:e,b:n}}let Bg=null,sc=null;function yb(t){if(sc&&t===Bg)return sc;const{width:e,height:n,inset:i,free:r}=t,s=e-i.right,o=Wf(t.objective,i.left,i.top),a=Wf(t.pause,s,i.top),l=Wf(t.actions,s,n-i.bottom);let c=s;for(const h of[t.pause,t.counters])h&&h.top+h.bottom<n&&h.left>o.r&&(c=Math.min(c,h.left));const f=t.shape==="upright";return Bg=t,sc={shape:f?"upright":t.shape==="short"?"side":"wide",touch:t.touch,objective:o,pause:a,buttons:l,clear:{l:r.left+(f?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:o.r+8,t:i.top+8,r:c-8,b:Math.max(i.top+8,r.top)},tight:!f&&t.shape==="short"&&r.bottom-r.top<150},sc}const Mn=new X,Xf=new X,Mb="600 12px system-ui, -apple-system, Segoe UI, sans-serif",wr=[],ra=[],Hg=4;function Sb(t){const e=t.getContext("2d");e&&e.clearRect(0,0,t.width,t.height)}function wb(t,e,n){const i=t.getContext("2d");if(!i)return;const r=t.width,s=t.height;i.clearRect(0,0,r,s);const o=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.35,r/2,s/2,Math.hypot(r,s)*.56);o.addColorStop(0,"rgba(0, 0, 0, 0)"),o.addColorStop(1,"rgba(0, 0, 0, 0.5)"),i.fillStyle=o,i.fillRect(0,0,r,s);const a=Math.max(0,.55-n.health)/.55,l=n.reducedMotion?.8:.7+.3*Math.sin(n.time*5),c=Math.min(.75,a*.4*l+(n.reducedMotion?0:n.hurt*.5));if(c>.01){const O=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.3,r/2,s/2,Math.hypot(r,s)*.55);O.addColorStop(0,"rgba(190, 30, 20, 0)"),O.addColorStop(1,`rgba(190, 30, 20, ${c.toFixed(3)})`),i.fillStyle=O,i.fillRect(0,0,r,s)}const f=n.camera;f.getWorldDirection(Xf);const h=Math.atan2(Xf.x,-Xf.z),u=yb(e),p=u.shape!=="wide";let _=Math.min(360,r*.5),y=r/2,v=18;const d=u.slot.r-u.slot.l;u.shape==="wide"?(_=Math.min(360,Math.max(200,d)),y-_/2<u.slot.l+16&&(y=u.slot.l+16+_/2),y+_/2>u.slot.r?(_=Math.min(360,u.clear.r-u.clear.l),y=r/2,v=u.clear.t+10):v=u.slot.t+10):u.shape==="side"&&d>=150?(_=Math.min(360,d),y=(u.slot.l+u.slot.r)/2,v=u.slot.t+10):(_=Math.min(360,u.clear.r-u.clear.l),y=(u.clear.l+u.clear.r)/2,v=u.clear.t+10);const m=u.clear.l,x=u.clear.r,M=Math.max(u.clear.t,v+26),w=Math.max(M+60,u.clear.b);i.font=Mb,i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(8, 12, 20, 0.45)",i.fillRect(y-_/2,v-10,_,20);const E=Math.PI*.6,g=O=>{let L=O-h;for(;L>Math.PI;)L-=Math.PI*2;for(;L<-Math.PI;)L+=Math.PI*2;return Math.abs(L)>E?null:y+L/E*(_/2-8)},S=[["N",0],["E",Math.PI/2],["S",Math.PI],["W",-Math.PI/2]];for(const[O,L]of S){const Y=g(L);Y!==null&&(i.fillStyle=O==="N"?"rgba(255, 230, 190, 0.95)":"rgba(210, 220, 240, 0.6)",i.fillText(O,Y,v))}for(let O=0;O<8;O+=1){const L=g(O/8*Math.PI*2+Math.PI/8);L!==null&&(i.fillStyle="rgba(210, 220, 240, 0.3)",i.fillRect(L-.5,v-4,1,8))}i.fillStyle="rgba(255, 230, 190, 0.9)",i.beginPath(),i.moveTo(y,v+15),i.lineTo(y-5,v+21),i.lineTo(y+5,v+21),i.closePath(),i.fill();const R=p?34:46;wr.length=0;const b=Math.tan(f.fov*Math.PI/360);ra.length=0;for(const O of n.markers){const L=Math.hypot(O.x-n.playerX,O.z-n.playerZ);L>=6&&ra.push(L)}ra.sort((O,L)=>O-L);const N=ra.length>Hg?ra[Hg-1]:1/0;for(const O of n.markers){if(Math.hypot(O.x-n.playerX,O.z-n.playerZ)<6||(Mn.set(O.x,O.y,O.z).applyMatrix4(f.matrixWorldInverse),Mn.z>=-.1))continue;const L=r/2+Mn.x/(-Mn.z*b*f.aspect)*(r/2),Y=s/2-Mn.y/(-Mn.z*b)*(s/2);L>m+R&&L<x-R&&Y>M+12&&Y<w-26&&wr.push(L,Y+9,24,16)}const z=(O,L,Y,V)=>{for(let k=0;k<wr.length;k+=4)if(Math.abs(wr[k]-O)<wr[k+2]+Y&&Math.abs(wr[k+1]-L)<wr[k+3]+V)return!0;return!1};for(const O of n.markers){const L=Math.hypot(O.x-n.playerX,O.z-n.playerZ),Y=Math.atan2(O.x-f.position.x,-(O.z-f.position.z)),V=g(Y);i.fillStyle=O.color,V!==null&&(i.beginPath(),i.arc(V,v+6,3,0,Math.PI*2),i.fill()),Mn.set(O.x,O.y,O.z).applyMatrix4(f.matrixWorldInverse);const k=-Mn.z;let G=0,D=0,K=!1;if(k>.1&&(G=r/2+Mn.x/(k*b*f.aspect)*(r/2),D=s/2-Mn.y/(k*b)*(s/2),K=G>m+R&&G<x-R&&D>M+12&&D<w-26),L<6||!K&&L>N)continue;const te=O.urgent&&!n.reducedMotion?1+.15*Math.sin(n.time*6):1;if(K){const he=6*te;i.globalAlpha=Math.min(1,.35+L/40),i.beginPath(),i.moveTo(G,D-he),i.lineTo(G+he,D),i.lineTo(G,D+he),i.lineTo(G-he,D),i.closePath(),i.fill(),i.fillStyle="rgba(240, 236, 226, 0.9)",i.fillText(O.label?`${O.label} ${Math.round(L)} m`:`${Math.round(L)} m`,G,D+he+11),i.globalAlpha=1}else{let he=Mn.x,pe=-Mn.y;k<=.1&&(pe=Math.abs(pe)+Math.abs(Mn.z)*.5+.001,Math.abs(he)<.001&&(he=.001));const J=Math.atan2(pe,he),fe=(x-m)/2-R,me=Math.max(20,(w-M)/2-18),ve=1/Math.max(Math.abs(Math.cos(J))/fe,Math.abs(Math.sin(J))/me),ue=(m+x)/2+Math.cos(J)*ve;let Te=(M+w)/2+Math.sin(J)*ve;const $e=`${Math.round(L)} m`,ke=ue-Math.cos(J)*26,it=-Math.sin(J)*20;let qe=!0;{const Ye=i.measureText($e).width/2+3;qe=!1;for(let ct=0;ct<28&&!qe;ct+=1)for(const ht of ct===0?[1]:[1,-1]){const Ke=Te+ht*ct*8;if(!(Ke<M+10||Ke>w-10)&&!(z(ue,Ke,13,10)||z(ke,Ke+it,Ye,9))){Te=Ke,qe=!0;break}}qe&&wr.push(ue,Te,13,10,ke,Te+it,Ye,9)}i.save(),i.translate(ue,Te),i.rotate(J),i.beginPath(),i.moveTo(11*te,0),i.lineTo(-6,-7*te),i.lineTo(-2,0),i.lineTo(-6,7*te),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(240, 236, 226, 0.85)",qe&&i.fillText($e,ke,Te+it)}}if(n.channel){Mn.set(n.channel.x,n.channel.y,n.channel.z).applyMatrix4(f.matrixWorldInverse);const O=-Mn.z;if(O>.1){const L=r/2+Mn.x/(O*b*f.aspect)*(r/2),Y=s/2-Mn.y/(O*b)*(s/2);i.lineWidth=5,i.lineCap="round",i.strokeStyle="rgba(10, 14, 22, 0.6)",i.beginPath(),i.arc(L,Y,20,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(255, 190, 110, 0.95)",i.beginPath(),i.arc(L,Y,20,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,n.channel.progress)),i.stroke()}}}const Eb=`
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
}`,Tb=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,fo=class fo{constructor(){this.count=0,this.geometry=new jt}build(e){return this.capacity=e,this.data=new Float32Array(e*fo.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new ni(this.positions,3).setUsage(Rc)),this.geometry.setAttribute("aColor",new ni(this.colors,4).setUsage(Rc)),this.geometry.setAttribute("aSize",new ni(this.sizes,1).setUsage(Rc)),this.material=new Gn({vertexShader:Eb,fragmentShader:Tb,uniforms:{uScale:{value:600}},blending:Yr,depthWrite:!1,transparent:!0}),this.points=new G1(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0),this}emit(e){if(this.count>=this.capacity)return;const n=this.count*fo.STRIDE,i=this.data;i[n]=e.x,i[n+1]=e.y,i[n+2]=e.z,i[n+3]=e.vx,i[n+4]=e.vy,i[n+5]=e.vz,i[n+6]=e.life,i[n+7]=e.life,i[n+8]=e.size,i[n+9]=e.r,i[n+10]=e.g,i[n+11]=e.b,i[n+12]=e.lift??0,i[n+13]=e.drag??0,this.count+=1}burst(e,n,i,r,s,o,a,l,c,f,h=0){for(let u=0;u<r;u+=1){const p=Math.random()*Math.PI*2,_=Math.random()*2-1,y=Math.sqrt(1-_*_),v=s*(.35+Math.random()*.65);this.emit({x:e,y:n,z:i,vx:Math.cos(p)*y*v,vy:_*v*.6+s*.2,vz:Math.sin(p)*y*v,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:c,b:f,lift:h,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,n,i){const r=this.data,s=fo.STRIDE;let o=0;for(;o<this.count;){const a=o*s;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const h=this.count*s;if(h!==a)for(let u=0;u<s;u+=1)r[a+u]=r[h+u];continue}const l=Math.max(0,1-r[a+13]*e);r[a+3]*=l,r[a+4]=r[a+4]*l+r[a+12]*e,r[a+5]*=l,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const c=r[a+6]/r[a+7],f=Math.min(1,c*2.5)*Math.min(1,(1-c)*8);this.positions[o*3]=r[a],this.positions[o*3+1]=r[a+1],this.positions[o*3+2]=r[a+2],this.colors[o*4]=r[a+9],this.colors[o*4+1]=r[a+10],this.colors[o*4+2]=r[a+11],this.colors[o*4+3]=f,this.sizes[o]=r[a+8]*(.6+.4*c),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=n/(2*Math.tan(i*Math.PI/360))}};fo.STRIDE=14;let Hh=fo;function Ab(){const t=new ln,e=new ln;t.add(e);const n=new pt({color:15909424,roughness:.35,metalness:.05}),i=new pt({color:2306634,roughness:.8}),r=new pt({color:10119752,roughness:.7}),s=new pt({color:1776411,roughness:.6}),o=new Ie(new du(.3,.55,4,12),n);o.position.y=1.15,o.castShadow=!0,e.add(o);const a=new Ie(new Kn(.32,.4,.35,12,1,!0),n);a.position.y=.78,a.castShadow=!0,e.add(a);const l=new Ie(new Si(.2,14,10),r);l.position.y=1.72,l.castShadow=!0,e.add(l);const c=new Ie(new Si(.25,14,10,0,Math.PI*2,0,Math.PI*.62),n);c.position.set(0,1.76,-.04),c.rotation.x=-.35,c.castShadow=!0,e.add(c);const f=(m,x,M)=>{const w=new ln,E=new Ie(new du(m,x,3,8),M);return E.position.y=-x/2-m,E.castShadow=!0,w.add(E),{pivot:w,mesh:E}},h=[-1,1].map(m=>{const x=f(.1,.55,i);x.pivot.position.set(m*.13,.82,0);const M=new Ie(new Ct(.18,.14,.3),s);return M.position.set(0,-.78,.05),x.pivot.add(M),t.add(x.pivot),x.pivot}),u=[-1,1].map(m=>{const x=f(.08,.48,n);return x.pivot.position.set(m*.38,1.42,0),e.add(x.pivot),x.pivot}),p=new Ie(new Si(.42,10,6).scale(1,.45,.62),new pt({color:11901546,roughness:.95}));p.position.set(0,1.62,.02),p.rotation.z=.2,p.castShadow=!0,e.add(p);const _=new ln;_.position.set(.18,1.15,.5),e.add(_);const y=new pt({color:16740416,emissive:16740416,emissiveIntensity:2,roughness:.5}),v=new Ie(new Kn(.17,.17,.36,10),y);_.add(v);let d=0;return{group:t,hand:_,update(m,x){d+=m*(4+x.speed*9)*(x.speed>.05?1:0);const M=Math.sin(d)*.85*Math.min(1,x.speed*1.3);h[0].rotation.x=M,h[1].rotation.x=-M,x.airborne&&(h[0].rotation.x=-.6,h[1].rotation.x=.3);const w=Math.abs(Math.cos(d))*.06*x.speed;if(e.position.y=w-x.wade*.05,e.rotation.x=x.dashing?.45:x.speed*.16+(x.carry==="sandbag"?.12:0),p.visible=x.carry==="sandbag",v.visible=x.carry==="lantern",x.carry==="lantern"&&(y.color.copy(x.carryColour),y.emissive.copy(x.carryColour),v.rotation.x=Math.sin(x.time*6)*.25*x.speed),x.carry==="sandbag")u[0].rotation.x=Math.PI*.92,u[1].rotation.x=Math.PI*.92;else if(x.cranking){const E=x.time*9;u[0].rotation.x=-1.2+Math.sin(E)*.5,u[1].rotation.x=-1.2+Math.cos(E)*.5}else x.carry==="lantern"?(u[0].rotation.x=-M*.8,u[1].rotation.x=-1.1):(u[0].rotation.x=-M*.9,u[1].rotation.x=M*.9);u[0].rotation.z=-.12,u[1].rotation.z=.12}}}const bb=196,Gg=[0,2,4,7,9,12,14,16,19],tn=t=>bb*Math.pow(2,t/12);function Rb(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.gain.value=.9,i.connect(n);const r=e.createConvolver(),s=Math.floor(e.sampleRate*1.6),o=e.createBuffer(2,s,e.sampleRate);for(let V=0;V<2;V+=1){const k=o.getChannelData(V);for(let G=0;G<s;G+=1)k[G]=(Math.random()*2-1)*Math.pow(1-G/s,3)}r.buffer=o;const a=e.createGain();a.gain.value=.25,r.connect(a),a.connect(i);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=l.getChannelData(0);for(let V=0;V<c.length;V+=1)c[V]=Math.random()*2-1;const f=e.createBuffer(1,e.sampleRate*3,e.sampleRate),h=f.getChannelData(0);let u=0;for(let V=0;V<h.length;V+=1)u=(u+.02*(Math.random()*2-1))/1.02,h[V]=u*3.5;const p=V=>{const k=e.createBufferSource();return k.buffer=V,k.loop=!0,k.start(),k},_=e.createBiquadFilter();_.type="highpass",_.frequency.value=3200;const y=e.createBiquadFilter();y.type="bandpass",y.frequency.value=900,y.Q.value=.6;const v=e.createGain();v.gain.value=.1;const d=p(l);d.connect(_),d.connect(y),_.connect(v),y.connect(v),v.connect(i);const m=e.createBiquadFilter();m.type="lowpass",m.frequency.value=300;const x=e.createGain();x.gain.value=.05,p(f).connect(m),m.connect(x),x.connect(i);const M=e.createBiquadFilter();M.type="bandpass",M.frequency.value=500,M.Q.value=1.2;const w=e.createGain();w.gain.value=0,p(l).connect(M),M.connect(w),w.connect(i);const E=e.createGain();E.gain.value=0;const g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=500;for(const V of[tn(-12),tn(-5),tn(-12)*1.004]){const k=e.createOscillator();k.type="sawtooth",k.frequency.value=V,k.connect(g),k.start()}g.connect(E),E.connect(i);const S=(V,k,G,D,K)=>{V.gain.cancelScheduledValues(k),V.gain.setValueAtTime(1e-4,k),V.gain.linearRampToValueAtTime(G,k+D),V.gain.exponentialRampToValueAtTime(1e-4,k+D+K)},R=(V,k,G,D,K=0,te=0,he=.3)=>{const pe=e.currentTime+te,J=e.createOscillator();J.type=k,J.frequency.setValueAtTime(V,pe),K>0&&J.frequency.exponentialRampToValueAtTime(K,pe+G);const fe=e.createGain();if(S(fe,pe,D,.008,G),J.connect(fe),fe.connect(i),he>0){const me=e.createGain();me.gain.value=he,fe.connect(me),me.connect(r)}J.start(pe),J.stop(pe+G+.1)},b=(V,k,G,D,K=0,te=0,he=l)=>{const pe=e.currentTime+K,J=e.createBufferSource();J.buffer=he;const fe=e.createBiquadFilter();fe.type=k,fe.frequency.setValueAtTime(G,pe),te>0&&fe.frequency.exponentialRampToValueAtTime(te,pe+V);const me=e.createGain();S(me,pe,D,.005,V),J.connect(fe),fe.connect(me),me.connect(i),J.start(pe,Math.random()*1.5),J.stop(pe+V+.1)},N=(V,k,G=0)=>{const D=e.currentTime+G,K=e.createOscillator();K.type="sawtooth",K.frequency.value=V;const te=e.createBiquadFilter();te.type="lowpass",te.frequency.setValueAtTime(V*6,D),te.frequency.exponentialRampToValueAtTime(V*1.2,D+.4);const he=e.createGain();S(he,D,k,.004,.9),K.connect(te),te.connect(he),he.connect(i);const pe=e.createGain();pe.gain.value=.5,he.connect(pe),pe.connect(r),K.start(D),K.stop(D+1.1)};let z=0,O=0,L=0;const Y={pick:()=>{b(.12,"lowpass",700,.3),R(330,"triangle",.12,.12,440)},place:()=>{b(.22,"lowpass",380,.55,0,120,f),R(120,"sine",.18,.3,70)},hang:()=>{R(tn(12),"sine",.5,.14),R(tn(19),"sine",.6,.1,0,.06)},drop:()=>{b(.2,"lowpass",500,.35,0,150)},save:()=>{[0,4,7,12,16].forEach((V,k)=>N(tn(V+12),.16,k*.07)),R(tn(24),"sine",1.2,.08,0,.35)},lost:()=>{R(tn(-12),"triangle",1.6,.22,tn(-17)),b(1,"lowpass",400,.35,0,90,f)},hit:()=>{R(160,"square",.16,.18,70,0,0),b(.15,"bandpass",1400,.3)},tileWarn:()=>{R(1500,"sine",.08,.05,1100,0,.1)},tileSmash:()=>{b(.3,"highpass",2200,.4),b(.18,"bandpass",900,.3),R(820,"triangle",.06,.08,600)},debrisHit:()=>{b(.35,"lowpass",600,.6,0,100,f),R(95,"sine",.3,.3,50)},splash:()=>{b(.4,"bandpass",1200,.3,0,400)},dash:()=>{b(.28,"bandpass",600,.35,0,2600)},jump:()=>{R(240,"sine",.15,.1,420,0,.1)},land:()=>{b(.1,"lowpass",300,.25)},tick:()=>{b(.03,"bandpass",3e3+Math.random()*400,.25),R(2200,"square",.02,.03,0,0,0)},shortcut:()=>{b(.6,"lowpass",220,.6,0,60,f),[0,.12,.24,.36].forEach((V,k)=>R(180-k*15,"triangle",.12,.2,0,V,.2))},win:()=>{[0,4,7,12,16,19,24].forEach((V,k)=>N(tn(V+12),.2,k*.11))},lose:()=>{[12,9,7,4,0,-5].forEach((V,k)=>N(tn(V),.18,k*.2)),b(2.5,"lowpass",300,.4,.2,60,f)},step:()=>{b(.05,"lowpass",900+Math.random()*400,.12)},wade:()=>{b(.18,"bandpass",600+Math.random()*300,.18,0,300)},empty:()=>{R(200,"square",.08,.06,160,0,0)},ready:()=>{R(tn(19),"sine",.15,.06)},drainOpen:()=>{b(.9,"bandpass",900,.4,0,180),R(520,"sine",.5,.12,140,.05),[0,.1,.2].forEach(V=>R(300+Math.random()*300,"sine",.08,.06,150,V))},clog:()=>{b(.25,"lowpass",300,.5,0,90,f),R(110,"triangle",.25,.18,70)},crackle:()=>{for(let V=0;V<5;V+=1)b(.03,"highpass",4e3+Math.random()*3e3,.18,V*.05+Math.random()*.03)},zap:()=>{b(.5,"highpass",2500,.6,0,800),R(90,"sawtooth",.4,.25,40),R(1800,"square",.15,.08,300)},surge:()=>{R(tn(-24),"sawtooth",2.4,.18,tn(-29),0,.3),R(tn(-17),"sawtooth",2.4,.12,tn(-22),.15,.3),b(3,"lowpass",200,.7,0,50,f)},chain:()=>{[7,12,16].forEach((V,k)=>N(tn(V+12),.12,k*.05))},shelter:()=>{R(tn(7),"sine",.6,.07),R(tn(14),"sine",.7,.05,0,.08)}};return{play(V){Y[V]()},thunder(V,k){b(.25,"highpass",1200,.25*k,V),b(3.2,"lowpass",260,.9*k,V+.05,45,f),b(2,"lowpass",140,.6*k,V+.5,40,f)},update(V,k){const G=e.currentTime;if(v.gain.setTargetAtTime(.08+k.storm*.14,G,.5),y.frequency.setTargetAtTime(700+k.storm*600,G,.5),x.gain.setTargetAtTime(.06+k.danger*.3,G,.5),m.frequency.setTargetAtTime(220+k.danger*300,G,.5),w.gain.setTargetAtTime(k.wade*.12,G,.1),E.gain.setTargetAtTime(k.playing?.025+k.danger*.02:.012,G,.6),g.frequency.setTargetAtTime(380+k.danger*600,G,.6),z-=V,z<=0){z=k.playing?.36-k.danger*.12:.6,O+=1,O%16===0&&(L+=1);const K=[0,2,4,3,5,4,2,1,0,3,6,5,4,2,3,1],te=K[(O+L*3)%K.length];(k.playing?O%4===3:O%2===1)||N(tn(Gg[(te+L%2*2)%Gg.length]),k.playing?.07:.045),k.playing&&O%4===0&&b(.12,"lowpass",160,.25+k.danger*.15,0,60,f),k.playing&&k.danger>.5&&O%2===1&&b(.04,"highpass",5e3,.06)}}}}const Cb=2.2,oc=1.4,Gh=4.6;class Pb{constructor(){this.drains=[],this.strike={x:0,z:0,ground:0,left:0,total:1,wet:!1,active:!1},this.posts=[],this.boltLife=0}build(e,n,i){this.particles=n,this.terrain=i;for(let u=0;u<Qt-1;u+=1)for(const p of[-25,-8,9,25])u===0&&p===9||this.posts.push({x:p,z:Zr(u)-.6,y:Ft(u)});const r=new pt({color:2764598,roughness:.45,metalness:.7}),s=new pt({color:4930082,roughness:1}),o=new pt({color:4020774,roughness:.9}),a=new Ct(1.5,.06,.12),l=new Ct(1.8,.08,1.4),c=new Ja(.2,.75,24,1,0,Math.PI*1.6).rotateX(-Math.PI/2),f=[];for(let u=0;u<3;u+=1){const p=Zr(u)-1.7,_=u%2===0?[-16,18,-3,3,-20,14]:[-18,16,2,-2,-12,12];let y=0;for(const v of _){if(y>=2)break;i.walkable(v,p,1.3)&&(f.push([v,p]),y+=1)}}for(const[u,p]of f){const _=i.terraceAt(p),y=i.groundY(u,p),v=new ln;v.position.set(u,y,p);const d=new Ie(l,r);d.position.y=.02,d.receiveShadow=!0,v.add(d);for(let g=0;g<5;g+=1){const S=new Ie(a,r);S.position.set(0,.08,-.5+g*.25),v.add(S)}const m=new pt({color:1717584,emissive:3837183,emissiveIntensity:.6}),x=new Ie(new am(.95,.05,6,24).rotateX(Math.PI/2),m);x.position.y=.1,v.add(x);const M=new ln;for(let g=0;g<7;g+=1){const S=new Ie(new om(.22+g%3*.06,0),g%2===0?s:o);S.position.set(Math.cos(g*2.4)*.45,.16+g%2*.08,Math.sin(g*2.4)*.35),S.rotation.set(g,g*.7,0),S.castShadow=!0,M.add(S)}v.add(M);const w=new Kr({color:8374527,transparent:!0,opacity:.5,blending:Yr,depthWrite:!1,side:xi}),E=new Ie(c,w);E.position.y=.14,v.add(E),e.add(v),this.drains.push({x:u,z:p,floor:y,terrace:_,clogged:!1,clear:0,clogIn:30,group:v,pile:M,swirl:E,swirlMaterial:w,glow:m})}this.ringMaterial=new Kr({color:7320831,transparent:!0,opacity:0,blending:Yr,depthWrite:!1}),this.ring=new Ie(new Ja(Gh-.35,Gh,48).rotateX(-Math.PI/2),this.ringMaterial),this.ring.visible=!1,e.add(this.ring),this.boltPositions=new Float32Array(12*3);const h=new jt;return h.setAttribute("position",new ni(this.boltPositions,3)),this.boltMaterial=new rm({color:15134975,transparent:!0,opacity:0,toneMapped:!1}),this.bolt=new Ox(h,this.boltMaterial),this.bolt.frustumCulled=!1,this.bolt.visible=!1,e.add(this.bolt),this.light=new ma(9225471,0,16,1.4),e.add(this.light),this}working(e){let n=0;for(const i of this.drains)!i.clogged&&e<i.floor+oc&&(n+=1);return n}useful(e){let n=0;for(const i of this.drains)e<i.floor+oc&&(n+=1);return n}reset(e){this.drains.forEach((n,i)=>{n.clogged=!1,n.clear=0,n.clogIn=(i===0?26:34+i*11+Math.random()*10)/e}),this.strike.active=!1,this.ring.visible=!1,this.bolt.visible=!1,this.light.intensity=0,this.boltLife=0}nearestClogged(e,n,i){let r=null,s=1.9;for(const o of this.drains){if(!o.clogged||i>=o.floor+oc)continue;const a=Math.hypot(o.x-e,o.z-n);a<s&&(s=a,r=o)}return r}clog(e,n){e.clogged=!0,e.clear=0,this.particles.burst(e.x,Math.max(e.floor,n)+.3,e.z,16,2,.8,.45,.55,.4,.2,-6)}open(e,n,i){e.clogged=!1,e.clear=0,e.clogIn=(48+Math.random()*22)/i;const r=Math.max(e.floor,n)+.2;this.particles.burst(e.x,r,e.z,40,3.5,1.1,.4,.5,.9,1.8,-5),this.particles.burst(e.x,r,e.z,18,1.5,.9,.5,.45,.35,.2,-7)}call(e,n,i,r){const s=this.posts.filter(f=>Math.hypot(f.x-e,f.z-n)<22);if(s.length===0)return!1;const o=s.filter(f=>i>f.y+.05),a=o.length>0&&Math.random()<.8?o:s,l=a[Math.floor(Math.random()*a.length)],c=this.strike;return c.active=!0,c.x=l.x,c.z=l.z,c.ground=l.y,c.total=r,c.left=r,c.wet=i>l.y+.05,this.ring.visible=c.wet,c.wet}update(e,n,i,r){for(const l of this.drains){const c=i>=l.floor+oc;l.pile.visible=l.clogged,l.pile.scale.setScalar(l.clogged?1-l.clear*.6:1),l.swirl.visible=!l.clogged&&!c,l.swirl.rotation.y=-n*4,l.swirl.position.y=Math.max(.14,i-l.floor+.04),l.swirlMaterial.opacity=.35+.2*Math.sin(n*6+l.x);const f=l.clogged&&!c?.6+1.4*(.5+.5*Math.sin(n*5))+l.clear*3:c?.1:1.6;if(l.glow.emissive.setHex(l.clogged?16742954:3837183),l.glow.emissiveIntensity+=(f-l.glow.emissiveIntensity)*Math.min(1,e*8),!l.clogged&&!c&&i>l.floor-.05&&Math.random()<e*10){const h=Math.random()*Math.PI*2;this.particles.emit({x:l.x+Math.cos(h)*.9,y:i+.05,z:l.z+Math.sin(h)*.9,vx:-Math.cos(h)*1.4-Math.sin(h),vy:.1,vz:-Math.sin(h)*1.4+Math.cos(h),life:.6,size:.1,r:.4,g:.7,b:1.1})}}this.boltLife=Math.max(0,this.boltLife-e),this.bolt.visible=this.boltLife>0,this.boltMaterial.opacity=Math.min(1,this.boltLife*6),this.light.intensity=this.boltLife>0?60*this.boltLife:0;const s=this.strike;if(!s.active)return this.ring.visible=!1,"";const o=s.left;s.left-=e,s.wet=s.wet||i>s.ground+.05,this.ring.visible=s.wet,this.ring.position.set(s.x,Math.max(i,s.ground)+.05,s.z);const a=s.ground+4.5;if(s.left>0){const l=1-s.left/s.total;return this.ring.scale.setScalar(.4+.6*l),this.ringMaterial.opacity=.25+.6*l*(r?1:.7+.3*Math.sin(n*12)),this.light.intensity=4+10*l,this.light.position.set(s.x,a,s.z),Math.random()<e*(8+20*l)&&this.particles.emit({x:s.x+(Math.random()-.5)*.4,y:a+(Math.random()-.5)*.4,z:s.z+(Math.random()-.5)*.4,vx:(Math.random()-.5)*3,vy:Math.random()*2,vz:(Math.random()-.5)*3,life:.3,size:.12,r:.8,g:1.2,b:2.2,lift:-6}),""}if(o>0){let l=s.x+(Math.random()-.5)*6,c=s.z+(Math.random()-.5)*6;for(let h=0;h<12;h+=1){const u=h/11,p=a+(1-u)*34;l+=(s.x-l)*u+(h<11?(Math.random()-.5)*2.2:0),c+=(s.z-c)*u+(h<11?(Math.random()-.5)*2.2:0),this.boltPositions[h*3]=h===11?s.x:l,this.boltPositions[h*3+1]=p,this.boltPositions[h*3+2]=h===11?s.z:c}const f=this.bolt.geometry.getAttribute("position");return f.needsUpdate=!0,this.boltLife=.35,this.light.position.set(s.x,a,s.z),this.ring.scale.setScalar(1),this.particles.burst(s.x,a,s.z,40,6,.7,.4,1.2,1.6,2.6,-8),s.wet&&this.particles.burst(s.x,Math.max(i,s.ground)+.1,s.z,50,5,.6,.3,.7,1.2,2.4,-3),"strike"}return this.ringMaterial.opacity=Math.max(0,.9+s.left),s.left<-.8?(s.active=!1,this.ring.visible=!1,""):s.wet?"live":""}}const Lb=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Db=`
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
}`;function Ib(t,e){const n={uTime:{value:0},uFlash:{value:0},uStorm:{value:0}},i=new Gn({uniforms:n,vertexShader:Lb,fragmentShader:Db,defines:{OCTAVES:e==="low"?3:e==="medium"?4:5},side:Nn,depthWrite:!1,depthTest:!1,fog:!1}),r=new Ie(new Si(300,48,24),i);return r.renderOrder=-10,r.frustumCulled=!1,r.name="sky",t.add(r),{update(s,o,a,l){r.position.copy(o),n.uTime.value=s,n.uFlash.value=a,n.uStorm.value=l}}}function Nb(t,e,n){const s=new Float32Array(n*6),o=new Float32Array(n);for(let d=0;d<n;d+=1)s[d*6]=(Math.random()-.5)*22*2,s[d*6+1]=Math.random()*16,s[d*6+2]=(Math.random()-.5)*22*2,o[d]=16+Math.random()*8;const a=new jt,l=new ni(s,3).setUsage(Rc);a.setAttribute("position",l);const c=new rm({color:10466512,transparent:!0,opacity:.32,depthWrite:!1}),f=new B1(a,c);f.frustumCulled=!1,t.add(f);const h=new Float32Array(n*3);for(let d=0;d<n;d+=1)h[d*3]=s[d*6],h[d*3+1]=s[d*6+1],h[d*3+2]=s[d*6+2];let u=.3,p=6,_=0,y=8,v=0;return{get wind(){return u},get strike(){return v},reset(){p=6,_=0,y=6+Math.random()*6},update(d,m,x,M,w){v=0,p-=d,p<=0&&(_=1,p=7+Math.random()*9-M*4),_=Math.max(0,_-d*.35),u=.25+M*.35+_*.5+Math.sin(m*.7)*.05,y-=d,y<=0&&(v=.6+Math.random()*.4,y=9+Math.random()*14-M*5);const E=u*.35,g=u*.12,S=1+M*.3,R=Math.floor(n*(.55+M*.45));for(let b=0;b<n;b+=1){let N=h[b*3+1]-o[b]*S*d,z=h[b*3]+o[b]*E*d,O=h[b*3+2]+o[b]*g*d;const L=x.y-4+N;(L<w||N<0)&&(b%23===0&&L<w+1&&e.emit({x:x.x+z,y:w+.03,z:x.z+O,vx:0,vy:1.2,vz:0,life:.25,size:.06,r:.5,g:.6,b:.75,lift:-6}),N=16,z=(Math.random()-.5)*22*2,O=(Math.random()-.5)*22*2),z>22&&(z-=22*2),O>22&&(O-=22*2),h[b*3]=z,h[b*3+1]=N,h[b*3+2]=O;const Y=.5+o[b]*.02,V=b>=R?-1e3:0;s[b*6]=x.x+z,s[b*6+1]=x.y-4+N+V,s[b*6+2]=x.z+O,s[b*6+3]=x.x+z-E*Y,s[b*6+4]=x.y-4+N+Y+V,s[b*6+5]=x.z+O-g*Y}l.needsUpdate=!0,c.opacity=.25+M*.15}}}const Vg={standard:{floodSeconds:300,damage:.2,hazardPace:1,warn:1.15,drain:.1,gulp:7,strikeEvery:15,surgeRise:.8},calm:{floodSeconds:370,damage:.15,hazardPace:.8,warn:1.35,drain:.12,gulp:8,strikeEvery:21,surgeRise:.55},deluge:{floodSeconds:255,damage:.25,hazardPace:1.25,warn:.95,drain:.085,gulp:6,strikeEvery:11,surgeRise:1}},Zs=40,Yf=14,Wg=30,gi=8,Ub=.4,qf=6.4,Xg=.7,Fb=15,Ob=.18,zb=2.8,sa=2,kb=6.4,Bb=19,$f=4,Kf=Js(0)+2.5,oa=.05,Yg=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`,aa=t=>Math.max(0,Math.min(1,t));function Hb(t){const e=new tm,n=new ai(58,16/9,.1,400);t.renderer.toneMappingExposure=1.1;const i=vb(t,e),r=i.terrain,s=Ib(e,t.quality),o=new Hh().build(t.quality==="low"?800:2e3);e.add(o.points);const a=Nb(e,o,t.quality==="low"?1400:t.quality==="medium"?2600:4e3),l=new ib().build(e,o,r),c=new Pb().build(e,o,r),f=Rb(t),h=Ab();h.group.name="runner",e.add(h.group);const u=new X($f,0,Kf),p=new X,_=new X,y=new X($f,2,Kf),v={x:0,z:0},d=new Ge(16740416),m=new He;let x=Vg.standard,M="standard",w=Math.PI,E=0,g=.42,S=8.5;const R=new j1,b=new X,N=new X,z=i.stalls.map(de=>de.group);let O=0,L=0,Y=0,V=0,k=0,G=1,D=oa,K=0,te=0,he=10,pe=0,J=0,fe=sa,me=0,ve=0,ue="none",Te=-1,$e=0,ke=0,it=0,qe=0,Ye=4,ct=12,ht=0,Ke=0,lt=!1,Bt=!1,Ve="none",Lt="none",Dt=null,qt=!1,W=!1,zt=0,je=0,et="waiting",xe=150,_t=0,Ce=Zs+10,Ne=0,C=0,T=-100,j=0,U=0,B=null,$=!1,ae=!1,q=!1,I=null;const oe=()=>x.hazardPace*(et==="rising"||et==="done"&&L<xe+Yf+30?1.5:1),P=()=>et==="warned"?"Dam failing":et==="rising"?"Surge":L<Zs?"Drizzle":et==="done"?"Last stand":"Rising",se=de=>{const ze=de/x.floodSeconds;return oa+(Dn-oa)*(.55*ze+.45*ze*ze)},Q=()=>r.groundY(u.x,u.z),F=()=>`best-${M}`,Z=()=>i.stalls.filter(de=>!de.saved&&!de.lost).length,re=de=>{ue==="lantern"&&Te>=0?i.dropLantern(Te,u.x,u.z):ue==="sandbag"&&de&&o.burst(u.x,Q()+1,u.z,16,2,1,.5,.7,.6,.4,-6),ue="none",Te=-1},le={hurt(de,ze,Se,ut){if(lt||K>0)return!1;if(ut==="tile"&&B)return o.burst(u.x,B.floor+2.6,u.z,18,2.5,.6,.35,1.4,1,.5,-6),B.glow.emissiveIntensity=6,!1;G=Math.max(0,G-de),K=1,te=1,he=0;const st=Math.hypot(u.x-ze,u.z-Se)||1;p.x+=(u.x-ze)/st*6,p.z+=(u.z-Se)/st*6,t.reducedMotion||(O=Math.max(O,.3)),f.play("hit"),ue!=="none"&&(t.hud.say(ue==="sandbag"?"Knocked down. The sandbag split.":"Knocked down. You dropped the lantern.",2.5),re(!0));for(const Fe of i.stalls)Fe.kind==="awning"&&!Fe.saved&&(Fe.crank=Math.max(0,Fe.crank-.35));for(const Fe of c.drains)Fe.clear=Math.max(0,Fe.clear-.4);return ut==="shock"&&(U+=1,o.burst(u.x,Q()+1,u.z,30,4,.5,.3,.8,1.3,2.4,-4),t.hud.say("Shocked. Stay out of the blue ring when a lamp post crackles.",3)),o.burst(u.x,Q()+1.2,u.z,12,3,.6,.35,1.6,.5,.3,-4),ut==="debris"&&!W&&(W=!0,t.hud.say("Debris rides the flood. Jump it, or keep out of deep water.",4)),!0},sound(de){f.play(de)}},_e=()=>{lt=!0,k=1;const de=Math.max(0,Dn-D);V+=Math.round(G*400+de*150),f.play("win"),t.store.set(F(),Math.max(Math.floor(V),Number(t.store.get(F()))||0)),t.end({won:!0,title:"The market stands",reason:`Eight stalls saved with the water ${de.toFixed(1)} m under the bridge deck.`,results:[{label:"Time",value:Yg(L)},{label:"Stalls saved",value:`${$e} of 12`},{label:"Drains cleared",value:String(j)},{label:"Best chain",value:`x${C}`},{label:"Lanterns hung",value:String(qe)},{label:"Bridge clearance",value:`${de.toFixed(1)} m`}]})},ce=(de,ze)=>{lt=!0,f.play("lose"),re(!1),o.burst(u.x,Q()+1,u.z,40,4,1.2,.5,.6,.7,.9,-4),t.store.set(F(),Math.max(Math.floor(V),Number(t.store.get(F()))||0)),t.end({won:!1,title:de,reason:ze,results:[{label:"Time",value:Yg(L)},{label:"Stalls saved",value:`${$e} of ${gi}`},{label:"Stalls lost",value:String(ke)},{label:"Drains cleared",value:String(j)},{label:"Sandbags laid",value:String(it)},{label:"Lanterns hung",value:String(qe)}]})},Ae=de=>{de.saved=!0,$e+=1;const ze=Math.max(0,Dn-D);V+=500+Math.round(ze*40),G=Math.min(1,G+.15),fe=sa,Ne=L-T<Wg?Ne+1:1,T=L,C=Math.max(C,Ne);const Se=(Ne-1)*150;if(V+=Se,f.play("save"),Ne>=2&&setTimeout(()=>f.play("chain"),380),o.burst(de.x,de.floor+2.4,de.z+1,70,5,2,.4,de.color.r*2.4,de.color.g*2.4,de.color.b*2.4,1.5),$e>=gi){_e();return}de.opening?(i.openShortcut(de),setTimeout(()=>f.play("shortcut"),250),t.hud.say(`${de.name} saved${Ne>=2?`, chain x${Ne} +${Se}`:""}. A stair drops through the wall above it. ${gi-$e} to go.`,4.5)):t.hud.say(`${de.name} saved${Ne>=2?`, chain x${Ne} +${Se}`:""}. ${gi-$e} to go.`,3.5),$e===1&&de.kind==="awning"&&setTimeout(()=>{lt||t.hud.say("A raised awning is shelter: tiles can't reach you under it, and strength comes back.",4.5)},4800)},We=()=>{let de=null,ze=3.4;for(const Se of i.stalls){if(Se.saved||Se.lost)continue;const ut=Math.hypot(Se.x-u.x,Se.z+1.4-u.z);ut<ze&&(ze=ut,de=Se)}return de},Me=()=>{let de=-1,ze=1.7;return i.lanterns.forEach((Se,ut)=>{if(Se.held||Se.gone)return;const st=Math.hypot(Se.x-u.x,Se.z-u.z);st<ze&&Math.abs(Se.y-(Q()+pe))<1.6&&(ze=st,de=ut)}),de},Ze=()=>Math.min(...i.depots.map(de=>Math.hypot(de.x-u.x,de.z-u.z))),rt=()=>Ze()<2.3,tt=de=>de<0?99:Math.hypot(i.lanterns[de].x-u.x,i.lanterns[de].z-u.z),wt=(de,ze)=>{const Se=We(),ut=ue==="none"?Me():-1,st=c.nearestClogged(u.x,u.z,D);Ve="none",pe<.3&&(ue==="sandbag"&&Se&&Se.kind==="sandbag"?Ve="bag":ue==="lantern"&&Se&&Se.kind==="lantern"?Ve="hang":ue==="none"&&Se&&Se.kind==="awning"?Ve="crank":st?Ve="drain":ue==="none"&&ut>=0&&(!rt()||tt(ut)<Ze()-.6)?Ve="takeLantern":ue==="none"&&rt()?Ve="takeBag":ue==="none"&&ut>=0&&(Ve="takeLantern"));const Fe=de.device==="touch"?"Work":de.device==="gamepad"?"X":"E";(Ve!==Lt||Se!==Dt&&Ve!=="none"&&Ve!=="drain"||Ve==="drain"&&st!==I)&&(Ve==="drain"?t.hud.say(`Hold ${Fe} to clear the drain. Open drains slow the flood.`,2.5):Ve==="crank"&&Se?t.hud.say(`Hold ${Fe} to crank up the ${Se.name} awning`,2.5):Ve==="bag"&&Se?t.hud.say(`Press ${Fe} to lay a sandbag at the ${Se.name}`,2.5):Ve==="hang"&&Se?t.hud.say(`Press ${Fe} to hang the lantern at the ${Se.name}`,2.5):Ve==="takeBag"?t.hud.say(`Press ${Fe} to shoulder a sandbag`,2.5):Ve==="takeLantern"&&t.hud.say(`Press ${Fe} to pick up the lantern`,2.5)),Lt=Ve,Dt=Se,I=st;let Nt=!1;if(Ve==="crank"&&Se&&de.held("use"))Nt=!0,Se.crank=Math.min(1,Se.crank+ze/ub),ht-=ze,ht<=0&&(ht=.11,f.play("tick")),Se.crank>=1&&Ae(Se);else if(Ve==="drain"&&st&&de.held("use")){if(Nt=!0,st.clear=Math.min(1,st.clear+ze/Cb),ht-=ze,ht<=0&&(ht=.16,f.play("drop"),o.burst(st.x,Math.max(st.floor,D)+.3,st.z,4,2.2,.6,.35,.5,.38,.2,-7)),st.clear>=1){c.open(st,D,oe()),zt=Math.max(0,zt-x.gulp),j+=1,V+=120,f.play("drainOpen");const Tt=c.working(D);t.hud.say(`Drain cleared. ${Tt} of ${c.useful(D)} drains carry the water away.`,3)}}else de.pressed("use")&&(Ve==="bag"&&Se?(ue="none",Se.bagMeshes[Se.bags].visible=!0,Se.bags+=1,it+=1,V+=40,f.play("place"),o.burst(Se.x,Se.floor+.3,Se.z+1.7,14,1.5,.6,.6,.6,.5,.35,-6),Se.bags>=Bh?Ae(Se):t.hud.say(`Sandbags: ${Se.bags} of ${Bh} at the ${Se.name}`,2.5)):Ve==="hang"&&Se&&Te>=0?(i.lanterns[Te].gone=!0,ue="none",Te=-1,Se.hookLanterns[Se.hung].visible=!0,Se.hung+=1,qe+=1,V+=40,f.play("hang"),Se.hung>=gu?Ae(Se):t.hud.say(`Lanterns: ${Se.hung} of ${gu} at the ${Se.name}`,2.5)):Ve==="takeBag"?(ue="sandbag",f.play("pick")):Ve==="takeLantern"&&ut>=0?(ue="lantern",Te=ut,i.lanterns[ut].held=!0,d.copy(i.stalls[i.lanterns[ut].home].color),f.play("pick"),f.play("hang")):ue!=="none"?(f.play("drop"),t.hud.say(ue==="sandbag"?"You dropped the sandbag.":"You set the lantern down.",2),re(!0)):f.play("empty"));if(!Nt)for(const Tt of i.stalls)Tt.kind==="awning"&&!Tt.saved&&!Tt.lost&&Tt!==Se&&(Tt.crank=Math.max(0,Tt.crank-ze*.05));return{stall:Ve==="drain"?null:Se,cranking:Nt,drain:Ve==="drain"?st:null}},Kt=(de,ze)=>{const Se=x.hazardPace*(et==="rising"?1.5:1);if(Ye-=de,Ye<=0){Ye=(6.2-ze*4)/Se*(L<Zs?1.4:1);const ut=x.warn*.7,st=Math.random()*Math.PI*2,Fe=L<Zs?2.1+Math.random()*.8:Math.random()*1.1;if(l.dropTile(u.x+p.x*ut+Math.cos(st)*Fe,u.z+p.z*ut+Math.sin(st)*Fe,x.warn,le),ze>.45&&Math.random()<ze*.6){const Nt=Math.random()*Math.PI*2;l.dropTile(u.x+Math.cos(Nt)*3,u.z+Math.sin(Nt)*3,x.warn+.3,le)}}ct-=L<Zs?0:de,ct<=0&&(ct=(8-ze*5)/Se,l.debrisAfloat<2+ze*6&&pi(ze))},pi=de=>{for(let ze=0;ze<14;ze+=1){const Se=Math.random()*Math.PI*2,ut=11+Math.random()*12,st=u.x+Math.cos(Se)*ut,Fe=u.z+Math.sin(Se)*ut;if(!(Math.abs(st)>33||Fe>26.5||r.groundY(st,Fe)>D-.6))return l.launch(st,Fe,u.x,u.z,2+Math.random()*1.4+de)?(f.play("splash"),!0):!1}return!1},_n=(de,ze,Se)=>{for(const Fe of c.drains){if(Fe.clogged||D>=Fe.floor+1.4)continue;Fe.clogIn-=de;const Nt=D>Fe.floor+.15&&l.sinkNear(Fe.x,Fe.z,1.4);if(Fe.clogIn>0&&!Nt)continue;c.clog(Fe,D),Math.hypot(Fe.x-u.x,Fe.z-u.z)<28&&f.play("clog"),$?Nt&&t.hud.say("Debris jammed a drain.",2.5):($=!0,t.hud.say("A drain has clogged and the water climbs faster. Find the orange grate and hold Work to clear it.",5))}if(L>Zs&&(Ce-=de),Ce<=0&&!c.strike.active){Ce=(x.strikeEvery-ze*x.strikeEvery*.45)/(et==="rising"?1.8:1);const Fe=c.call(u.x,u.z,D,1.9*x.warn);f.play("crackle"),Fe&&!ae&&(ae=!0,t.hud.say("A lamp post in the water is crackling. Get out of the blue ring before the lightning hits.",4))}c.strike.active&&c.strike.left>0&&Math.random()<de*4&&f.play("crackle");const ut=c.update(de,Y,D,t.reducedMotion);if(ut==="strike"&&(f.play("zap"),f.thunder(.05,1),i.flash(t.reducedMotion?.15:1),t.reducedMotion||(O=Math.max(O,.18))),ut==="strike"||ut==="live"){const Fe=c.strike;Se+pe<D+.25&&D>Se&&Math.hypot(u.x-Fe.x,u.z-Fe.z)<Gh&&le.hurt(x.damage*1.25,Fe.x,Fe.z,"shock")}if(et==="waiting"&&L>=xe-10)et="warned",f.play("surge"),t.hud.say("The dam upstream is failing. A surge is coming in 10 seconds: get to higher ground.",6);else if(et==="warned"&&L>=xe){et="rising",_t=0,f.play("surge"),f.thunder(0,1),i.flash(t.reducedMotion?.15:1),t.reducedMotion||(O=Math.max(O,.6));for(let Fe=0;Fe<4;Fe+=1)pi(1);t.hud.say("The dam broke. The surge is here.",4)}else if(et==="rising"){_t+=de,je+=x.surgeRise*de/Yf,t.reducedMotion||(O=Math.max(O,.06));for(let Fe=0;Fe<3;Fe+=1)o.emit({x:u.x+(Math.random()-.5)*30,y:D+.1,z:u.z+4+Math.random()*10,vx:0,vy:2+Math.random()*2,vz:-1.5,life:.8,size:.25,r:.5,g:.6,b:.7,lift:-6});_t>=Yf&&(et="done",t.hud.say("The surge has passed. The water keeps rising: save what you can.",4))}const st=B;B=null;for(const Fe of i.stalls)if(!(!Fe.saved||Fe.lost||Fe.kind!=="awning")&&Math.abs(u.x-Fe.x)<2.2&&u.z>Fe.z+.9&&u.z<Fe.z+3.1&&Math.abs(Se-Fe.floor)<.3){B=Fe;break}B&&B!==st&&(f.play("shelter"),q||(q=!0,t.hud.say("Sheltered. Tiles break on the awning and your strength comes back.",3))),B&&(B.glow.emissiveIntensity=Math.max(B.glow.emissiveIntensity,4+Math.sin(Y*4)))},xn=(de,ze,Se)=>{const ut=u.x,st=u.z,Fe=Math.max(Q()+pe,D)+1.5;ze?y.set(ut,Fe,st):y.lerp(N.set(ut,Fe,st),1-Math.exp(-de*9));const Nt=Math.cos(g)*Se;let Tt=y.x+Math.sin(E)*Nt,dn=y.z+Math.cos(E)*Nt;Tt=Math.max(-40,Math.min(40,Tt)),dn=Math.min(44,dn);let A=y.y+Math.sin(g)*Se;A=Math.max(A,r.groundY(Tt,dn)+.8,D+.6),N.set(y.x,y.y+.3,y.z),b.set(Tt-N.x,A-N.y,dn-N.z);const H=b.length();b.divideScalar(Math.max(H,1e-4)),R.set(N,b),R.far=H;let ie=H;for(const ee of R.intersectObjects(z,!0))if(!(!ee.object.visible||!(ee.object instanceof Ie))){ie=Math.max(1.8,ee.distance-.4);break}S=ze||ie<S?ie:S+(ie-S)*Math.min(1,de*2.5),n.position.copy(N).addScaledVector(b,S),n.position.y=Math.max(n.position.y,D+.4),O>.001&&(n.position.x+=(Math.random()-.5)*O,n.position.y+=(Math.random()-.5)*O,O*=Math.max(0,1-de*7)),n.lookAt(y.x,y.y+.6,y.z)},sn=(de,ze,Se,ut,st)=>{Y+=de;const Nt=Q()+pe;h.group.position.set(u.x,Nt,u.z),h.group.rotation.y=w;const Tt=aa((D-Nt)/1.1);if(h.update(de,{time:Y,speed:ze,carry:ue,carryColour:d,cranking:Se,airborne:pe>.05,dashing:me>0,wade:Tt}),h.group.visible=!(K>0&&!lt&&!t.reducedMotion&&Math.floor(Y*14)%2===0),ue==="lantern"&&Te>=0){const dn=i.lanterns[Te];h.group.updateMatrixWorld(!0);const A=new X;h.hand.getWorldPosition(A),dn.x=A.x,dn.z=A.z,dn.y=A.y,dn.mesh.visible=!1}i.playerLight.position.set(u.x+Math.sin(w)*.6,Nt+2.2,u.z+Math.cos(w)*.6),i.playerLight.color.set(ue==="lantern"?d:new Ge(16765594)),i.playerLight.intensity=ue==="lantern"?22:12,i.setLevel(D),a.update(de,Y,n.position,ut,D),a.strike>0&&(i.flash(t.reducedMotion?.12:a.strike),f.thunder(.3+Math.random()*1.4,a.strike)),i.update(de,Y,y,a.wind),s.update(Y,n.position,t.reducedMotion?Math.min(.15,i.flashLevel()):i.flashLevel(),ut),t.renderer.getDrawingBufferSize(m),o.update(de,m.y,n.fov),f.update(de,{storm:ut,wade:Tt,danger:aa((D-1)/(Dn-1)),playing:st}),Tt>.05&&ze>.2&&Math.random()<de*20&&o.emit({x:u.x+(Math.random()-.5)*.6,y:D+.05,z:u.z+(Math.random()-.5)*.6,vx:Math.random()-.5,vy:1.2,vz:Math.random()-.5,life:.4,size:.08,r:.6,g:.7,b:.8,lift:-7})};let Zt=null;const on=new He;let Oo="";const al={scene:e,camera:n,render:de=>{if(t.quality==="low"){de.render(e,n);return}if(de.getDrawingBufferSize(on),!Zt){const Se=new Xn(on.x,on.y,{type:Wn,samples:t.quality==="high"?4:0});Zt=new j2(de,Se),Zt.addPass(new eb(e,n)),Zt.addPass(new Lo(new He(on.x/2,on.y/2),.55,.6,.95)),Zt.addPass(new nb)}const ze=`${on.x}x${on.y}`;ze!==Oo&&(Oo=ze,Zt.setSize(on.x,on.y)),Zt.render()},start(de){const ze=de.difficulty;M=ze==="calm"||ze==="deluge"?ze:"standard",x=Vg[M],u.set($f,0,Kf),p.set(0,0,0),w=Math.PI,E=0,g=.42,L=0,V=0,k=0,G=1,D=oa,K=0,te=0,he=10,pe=0,J=0,fe=sa,me=0,ve=0,ue="none",Te=-1,$e=0,ke=0,it=0,qe=0,Ye=6,ct=6,ht=0,Ke=0,zt=0,je=0,et="waiting",xe=x.floodSeconds*.5,_t=0,Ce=8,Ne=0,C=0,T=-100,j=0,U=0,B=null,$=!1,ae=!1,q=!1,I=null,t.hud.counter("dry","Still dry",null),Ve="none",Lt="none",Dt=null,qt=!1,W=!1,lt=!1,Bt=!0,i.reset(Math.floor(Math.random()*1e5)),i.setLevel(D),l.clear(),c.reset(x.hazardPace),a.reset(),o.clear(),xn(0,!0,8.5);const Se=Number(t.store.get(F()))||0;t.hud.crosshair(!1),t.hud.say(`The river is rising. Follow a marker to a stall and save it.${Se>0?` Best so far: ${Se}.`:""}`,6)},update(de,ze){L+=de,K=Math.max(0,K-de),te=Math.max(0,te-de*2.5),he+=de;const Se=aa(L/x.floodSeconds),ut=Math.min(.6,x.drain*c.working(D));zt+=de*(1-ut),D=se(zt)+je,E-=ze.look.x,g=Math.max(.08,Math.min(1.2,g-ze.look.y));let st=-Math.sin(E)*ze.move.y+Math.cos(E)*ze.move.x,Fe=-Math.cos(E)*ze.move.y-Math.sin(E)*ze.move.x;const Nt=Math.hypot(st,Fe);Nt>1&&(st/=Nt,Fe/=Nt);const{stall:Tt,cranking:dn,drain:A}=wt(ze,de);dn&&(st*=.1,Fe*=.1);const H=Q(),ie=D-(H+pe);let ee=qf*(ue==="sandbag"?Xg:1);ie>0&&pe<.05&&(ee*=1-Math.min(.55,ie*.5)),fe<sa?(ve+=de,ve>=zb&&(ve=0,fe+=1,f.play("ready"))):ve=0;const ne=ue==="sandbag";if((ze.pressed("dash")||ze.pressed("jump"))&&ne&&(f.play("empty"),qt||(qt=!0,t.hud.say("Too heavy to dash or jump with a sandbag.",2.5))),ze.pressed("dash")&&!ne&&fe>0&&me<=0&&(fe-=1,me=Ob,Nt>.2?_.set(st,0,Fe).normalize():_.set(Math.sin(w),0,Math.cos(w)),K=Math.max(K,.3),f.play("dash")),ze.pressed("jump")&&!ne&&pe<=.001&&(J=kb,f.play("jump")),(pe>0||J>0)&&(J-=Bb*de,pe+=J*de,pe<=0&&(pe=0,J=0,f.play(D>H?"splash":"land"))),me>0){me-=de,p.copy(_).multiplyScalar(Fb*(ie>.3?.7:1));for(let Be=0;Be<2;Be+=1)o.emit({x:u.x+(Math.random()-.5)*.5,y:H+pe+.3+Math.random(),z:u.z+(Math.random()-.5)*.5,vx:0,vy:.3,vz:0,life:.4,size:.22,r:1.4,g:1.1,b:.3})}else{const Be=Math.min(1,de*(pe>0?4:12));p.x+=(st*ee-p.x)*Be,p.z+=(Fe*ee-p.z)*Be}ie>.6&&pe<.05&&(p.z+=(ie-.6)*1.2*de);const we=u.x,Ue=u.z;r.move(we,Ue,we+p.x*de,Ue+p.z*de,Ub,v),u.x=v.x,u.z=v.z;const Ee=Math.hypot(u.x-we,u.z-Ue),Re=Ee/Math.max(de,1e-4);if(Re>.4&&!dn){let Be=Math.atan2(p.x,p.z)-w;for(;Be>Math.PI;)Be-=Math.PI*2;for(;Be<-Math.PI;)Be+=Math.PI*2;w+=Be*Math.min(1,de*12)}else dn&&Tt?w=Math.atan2(Tt.x-u.x,Tt.z-u.z):dn&&A&&(w=Math.atan2(A.x-u.x,A.z-u.z));pe<=0&&(Ke+=Ee,Ke>1.5&&(Ke=0,f.play(ie>.15?"wade":"step"))),ie>.8?(G=Math.max(0,G-(ie-.8)*.16*de),W||(W=!0,t.hud.say("The water is too deep here. Get to higher ground.",4))):B&&ie<.1?G=Math.min(1,G+.05*de):ie<.1&&he>5&&(G=Math.min(1,G+.012*de));for(const Be of i.stalls)Be.saved||Be.lost||D<Be.floor+.45||(Be.lost=!0,ke+=1,f.play("lost"),t.hud.say(`The ${Be.name} went under.`,3.5));for(const Be of i.lanterns)!Be.held&&!Be.gone&&Be.z>26.2&&(Be.gone=!0);_n(de,Se,H),Kt(de,Se),l.update(de,Y,D,{x:u.x,z:u.z,feet:H+pe,ground:H,vx:p.x,vz:p.z},x.damage,le),k=Math.max(k,$e/gi),xn(de,!1,8.5),sn(de,Math.min(1,Re/qf),dn,Se,!0);const Le=t.hud,Qe=Z(),ft=Math.max(0,Dn-D);Le.objective(`Save ${gi} stalls before the bridge floods: ${$e} of ${gi}`),Le.meter("health",B?"Strength (sheltered)":"Strength",G),Le.meter("bridge","Bridge clear",aa(ft/(Dn-oa))),Le.counter("saved","Saved",`${$e} of ${gi}, ${Qe} left`),Le.counter("drains","Drains open",`${c.working(D)} / ${c.useful(D)}`),Le.counter("carry","Carrying",ue==="sandbag"?"Sandbag":ue==="lantern"?"Lantern":"Nothing"),Le.counter("dash","Dash",String(fe)),Le.counter("storm","Storm",Ne>=2&&L-T<Wg?`${P()}, chain x${Ne}`:P()),Le.counter("score","Score",String(Math.floor(V)));const De=[],ot=ue==="sandbag"?"sandbag":ue==="lantern"?"lantern":"",St=(Be,ye)=>Math.hypot(Be-u.x,ye-u.z),bt=i.stalls.filter(Be=>!Be.saved&&!Be.lost&&(ot===""||Be.kind===ot));if(bt.sort((Be,ye)=>St(Be.x,Be.z)-St(ye.x,ye.z)),bt.forEach((Be,ye)=>{const Ht=ot!==""||D>Be.floor-.6;if(ye>=3&&!(Ht&&ye<5))return;const Xe=Be.kind==="awning"?"rgba(255, 211, 106, 0.95)":Be.kind==="sandbag"?"rgba(222, 196, 140, 0.95)":"rgba(255, 128, 96, 0.95)";De.push({x:Be.x,y:Be.floor+3.4,z:Be.z,color:Xe,urgent:Ht,label:Be.kind==="awning"?"Awning":Be.kind==="sandbag"?"Sandbags":"Lanterns"})}),ue==="none"){const Be=i.stalls.some(Xe=>Xe.kind==="sandbag"&&!Xe.saved&&!Xe.lost),ye=i.depots.filter(Xe=>St(Xe.x,Xe.z)<26).sort((Xe,ii)=>St(Xe.x,Xe.z)-St(ii.x,ii.z));Be&&ye.length>0&&De.push({x:ye[0].x,y:ye[0].terraceY+2.4,z:ye[0].z,color:"rgba(120, 175, 255, 0.95)",label:"Depot"});const Ht=i.lanterns.filter(Xe=>!Xe.gone&&!Xe.held&&St(Xe.x,Xe.z)<16).sort((Xe,ii)=>St(Xe.x,Xe.z)-St(ii.x,ii.z));for(const Xe of Ht.slice(0,2))De.push({x:Xe.x,y:Xe.y+1,z:Xe.z,color:"rgba(255, 170, 120, 0.9)",label:"Lantern"})}if(ue!=="sandbag"){const Be=c.drains.filter(ye=>ye.clogged&&D<ye.floor+1.4&&St(ye.x,ye.z)<=30).sort((ye,Ht)=>St(ye.x,ye.z)-St(Ht.x,Ht.z));for(const ye of Be.slice(0,2))De.push({x:ye.x,y:Math.max(ye.floor,D)+1.4,z:ye.z,color:"rgba(255, 140, 70, 0.95)",urgent:D>ye.floor-.3,label:"Drain"})}const Rt=Ve==="crank"&&Tt&&Tt.crank>0?{x:Tt.x,y:Tt.floor+3,z:Tt.z+.5,progress:Tt.crank}:Ve==="drain"&&A&&A.clear>0?{x:A.x,y:Math.max(A.floor,D)+1.2,z:A.z,progress:A.clear}:null;wb(Le.canvas,Le.layout(),{camera:n,markers:De,playerX:u.x,playerZ:u.z,health:G,hurt:te,channel:Rt,reducedMotion:t.reducedMotion,time:Y}),!lt&&(G<=0?ce("The flood took you",ie>.8?"The water was too deep and too strong, and it pulled you under.":"The storm knocked you down one time too many."):D>=Dn?ce("The bridge went under",`The river reached the bridge deck with ${$e} of ${gi} stalls saved.`):$e+Qe<gi&&ce("Too many stalls went under",`Only ${$e+Qe} stalls could still be saved, and the market needed ${gi}.`))},idle(de){E+=de*(Bt?.08:.05),Bt||(g=.3),te=Math.max(0,te-de*2.5),p.set(0,0,0),me=0,xn(de,!1,Bt?9:15),sn(de,0,!1,Bt?aa(L/x.floodSeconds):.25,!1),Sb(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(V)),progress:k,health:G,stats:{moveSpeed:qf*(ue==="sandbag"?Xg:1),carryCapacity:1,dashCharges:fe,maxDash:sa,hitDamage:x.damage,stallsSaved:$e,stallsNeeded:gi,waterLevel:Math.round(D*100)/100,bridgeClearance:Math.round(Math.max(0,Dn-D)*100)/100,drainsOpen:c.working(D),floodSlowdown:Math.round(Math.min(.6,x.drain*c.working(D))*100)/100,chain:Ne,shocks:U}}}};return g=.3,xn(0,!0,15),al}const Gb={title:"Monsoon",tagline:"Save the night market before the river takes the bridge.",briefing:"The monsoon has broken over the hillside night market and the river is climbing the street. Crank up awnings, stack sandbags and hang the lanterns the wind tore loose: each stall you save opens a stair up the hill. Save eight before the water reaches the bridge.",theme:{accent:"#ffb347",ink:"#f1ece2",surface:"#0b1320"},actions:{use:"Work",dash:"Dash",jump:"Jump"},options:[{id:"difficulty",label:"Rain",choices:[{id:"standard",label:"Heavy"},{id:"calm",label:"Light"},{id:"deluge",label:"Wild"}]}],setup:Hb},Vb=["primary","secondary","jump","dash","use"],qg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],$g={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},ac={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},Wb={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Zf=56,Xb=.16;class Yb{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Zf);this.stickVector={x:s/a*(l/Zf),y:-o/a*(l/Zf)};const c=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var u,p;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const _ of n)ac[_]&&a.add(ac[_]);for(const _ of this.tapped)ac[_]&&a.add(ac[_]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const _ of l){if(!_||!_.connected)continue;const y=w=>Math.abs(_.axes[w]??0)>Xb?_.axes[w]:0,v=y(0),d=y(1),m=y(2),x=y(3);let M=v!==0||d!==0||m!==0||x!==0;i+=v,r-=d,s+=m*2.6*e,o-=x*1.8*e;for(const[w,E]of Object.entries(Wb))(u=_.buttons[Number(w)])!=null&&u.pressed&&(a.add(E),M=!0);(p=_.buttons[9])!=null&&p.pressed&&(c=!0),M&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const qb=[],Qf={items:qb},Kg=Qf==null?void 0:Qf.items,mm=(Array.isArray(Kg)?Kg:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),$b=new Set(mm.map(t=>t.id)),Zg=mm.some(t=>t.kind==="coin"),lc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},Kb={low:1,medium:1.5,high:2},Zb={low:1e6,medium:16e5,high:16e5},Vh=new Set,zn=t=>(t&&Vh.size<4e3&&Vh.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...Vh],writable:!1,configurable:!1});function be(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function Qb(t,e){var Q;await by();let n={...lc},i={},r=0;try{const F=JSON.parse(bn.loadSaved()||"{}");if(F&&typeof F=="object"){const Z=F.settings||{};n={volume:typeof Z.volume=="number"?Math.min(1,Math.max(0,Z.volume)):lc.volume,sensitivity:typeof Z.sensitivity=="number"?Math.min(3,Math.max(.2,Z.sensitivity)):lc.sensitivity,invertY:Z.invertY===!0,quality:["low","medium","high"].includes(Z.quality)?Z.quality:lc.quality,reducedMotion:typeof Z.reducedMotion=="boolean"?Z.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},F.store&&typeof F.store=="object"&&(i=F.store),typeof F.best=="number"&&Number.isFinite(F.best)&&(r=Math.max(0,Math.floor(F.best)))}}catch{}const s=()=>bn.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=be("canvas",{id:"toki-view",tabindex:0}),f=be("canvas",{id:"toki-hud-canvas"}),h=be("div",{class:"toki-objective"}),u=be("div",{class:"toki-meters"}),p=be("div",{class:"toki-counters"}),_=be("div",{class:"toki-say",role:"status"}),y=be("div",{class:"toki-crosshair",hidden:!0}),v=be("div",{class:"toki-say-room"},[_]),d=be("div",{id:"toki-hud"},[h,u,p,v,y]),m=be("div",{class:"toki-safe"}),x=be("div",{class:"toki-stick",hidden:!0},[be("div",{class:"toki-knob"})]),M=be("div",{class:"toki-touch-buttons",hidden:!0}),w=be("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Dt()}),E=be("div",{id:"toki-screen",hidden:!0}),g=be("div",{id:"toki-shell"},[c,f,d,x,M,w,E,m]);g.style.setProperty("--accent",t.theme.accent),g.style.setProperty("--ink",t.theme.ink),g.style.setProperty("--surface",t.theme.surface),e.replaceChildren(g),document.title=t.title;const S=new q2({canvas:c,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=hx,S.toneMapping=Nu,S.info.autoReset=!1;let R=1,b=0,N=!1;const z=()=>{const F=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Z=Math.sqrt(Zb[n.quality]/F),re=Math.min(window.devicePixelRatio||1,Kb[n.quality],Z)*R;Math.abs(re-S.getPixelRatio())>.01&&S.setPixelRatio(re)};z();const O=new AudioContext,L=O.createGain(),Y=O.createAnalyser();Y.fftSize=512,L.gain.value=n.volume,L.connect(Y),Y.connect(O.destination);const V=new Float32Array(Y.fftSize);let k=0;const G=new Map,D=new Map;let K=0,te=null,he=!1;const pe=[],J=()=>{const F=g.getBoundingClientRect(),Z=e.clientWidth||1,re=e.clientHeight||1,le=Zt=>{const on=Zt.getBoundingClientRect();return on.width<1||on.height<1?null:Object.freeze({left:Math.floor(on.left-F.left),top:Math.floor(on.top-F.top),right:Math.ceil(on.right-F.left),bottom:Math.ceil(on.bottom-F.top)})},_e=window.getComputedStyle(m),ce=Zt=>Math.max(0,Math.round(parseFloat(Zt)||0)),Ae=Object.freeze({top:ce(_e.paddingTop),right:ce(_e.paddingRight),bottom:ce(_e.paddingBottom),left:ce(_e.paddingLeft)}),We=window.getComputedStyle(g).getPropertyValue("--toki-shape").trim(),Me=le(h),Ze=le(u),rt=le(p),tt=le(v),wt=le(M),Kt=le(w);let pi=Ae.left,_n=Ae.top,xn=Z-Ae.right,sn=re-Ae.bottom;for(const Zt of[Me,Kt,rt,Ze,tt])Zt&&(Zt.top+Zt.bottom<re?_n=Math.max(_n,Zt.bottom):sn=Math.min(sn,Zt.top));return wt&&wt.top<sn&&wt.bottom>_n&&((wt.left-pi)*(sn-_n)>=(xn-pi)*(wt.top-_n)?xn=Math.min(xn,wt.left):sn=wt.top),xn=Math.max(pi,xn),sn=Math.max(_n,sn),Object.freeze({width:Z,height:re,shape:We==="upright"||We==="short"?We:"wide",touch:!w.hidden,inset:Ae,objective:Me,meters:Ze,counters:rt,say:tt,actions:wt,pause:Kt,free:Object.freeze({left:pi,top:_n,right:xn,bottom:sn})})},fe={layout(){return te??(te=J())},onLayout(F){typeof F=="function"&&pe.length<8&&pe.push(F)},objective(F){h.textContent!==F&&(te=null),h.textContent=zn(F),h.hidden=!F},meter(F,Z,re){let le=G.get(F);if(re===null){le==null||le.row.remove(),G.delete(F),te=null;return}if(!le){te=null;const _e=be("div",{class:"toki-meter-fill"}),ce=be("div",{class:"toki-meter"},[be("span",{text:zn(Z)}),be("div",{class:"toki-meter-track"},[_e])]);u.append(ce),le={row:ce,fill:_e},G.set(F,le)}le.fill.style.width=`${Math.round(Math.min(1,Math.max(0,re))*100)}%`},counter(F,Z,re){let le=D.get(F);if(re===null){le==null||le.row.remove(),D.delete(F),te=null;return}if(!le){te=null;const _e=be("strong"),ce=be("div",{class:"toki-counter"},[be("span",{text:zn(Z)}),_e]);p.append(ce),le={row:ce,value:_e},D.set(F,le)}le.value.textContent!==re&&((le.value.textContent||"").length!==re.length&&(te=null),le.value.textContent=zn(re))},say(F,Z=4){_.textContent=zn(F),_.hidden=!F,te=null,window.clearTimeout(K),F&&(K=window.setTimeout(()=>{_.hidden=!0,te=null},Z*1e3))},crosshair(F){y.hidden=!F},canvas:f},me=()=>{var F;fe.objective("");for(const Z of[...G.keys()])fe.meter(Z,"",null);for(const Z of[...D.keys()])fe.counter(Z,"",null);fe.say(""),fe.crosshair(!1),(F=f.getContext("2d"))==null||F.clearRect(0,0,f.width,f.height)};let ve=a?"preview":"title",ue=!1,Te={title:"",reason:"",results:[],newBest:!1};const $e=(F,Z)=>typeof F=="string"||typeof F=="number"?String(F).replace(/\s+/g," ").trim().slice(0,Z):"",ke={renderer:S,audio:{ctx:O,out:L},hud:fe,owns:F=>$b.has(F)&&bn.owns(F),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(F,Z){const re=document.createElement("canvas");return re.width=Math.max(1,Math.min(4096,Math.floor(F))),re.height=Math.max(1,Math.min(4096,Math.floor(Z))),re},end(F){if(ve!=="playing")return;ve="ended",ue=!!(F!=null&&F.won),qe.releaseAll(),ht();const Z=Math.max(0,Math.floor(Ke.snapshot().score||0)),re=(Array.isArray(F==null?void 0:F.results)?F.results:[]).slice(0,6).map(_e=>({label:$e(_e==null?void 0:_e.label,24),value:$e(_e==null?void 0:_e.value,24)})).filter(_e=>_e.label&&_e.value),le=Z>r;le&&(r=Z,s()),Te={title:$e(F==null?void 0:F.title,40),reason:$e(F==null?void 0:F.reason,160),results:re,newBest:le},bn.gameOver(Z,ue),U("ended")},store:{get:F=>i[F],set(F,Z){F.length>32||Object.keys(i).length>=16&&!(F in i)||(i[F]=typeof Z=="string"?Z.slice(0,120):Z,s())}}};if(a){const F=(o.get("preview")||"").split(",").filter(Boolean);bn.setOwnedForPreview(F),d.hidden=!0;const Z=new tm;Z.background=new Ge(1645345),Z.add(new Wx(14673663,2105898,1.1));const re=new Fh(16777215,2.4);re.position.set(3,5,4),re.castShadow=!0,Z.add(re);const le=new Fh(10467327,1.2);le.position.set(-4,2,-3),Z.add(le);const _e=new Ie(new sm(1.6,48),new pt({color:2369070,roughness:.9}));_e.rotation.x=-Math.PI/2,_e.receiveShadow=!0,Z.add(_e);const ce=t.preview?t.preview(ke,F):new ln,Ae=new es().setFromObject(ce),We=Ae.getSize(new X),Me=Ae.getCenter(new X),Ze=1.5/Math.max(We.x,We.y,We.z,.001),rt=new ln;ce.position.sub(Me),rt.add(ce),rt.scale.setScalar(Ze),rt.position.y=We.y*Ze/2+.02,Z.add(rt);const tt=new ai(38,1,.1,50);tt.position.set(2.1,1.5,2.6),tt.lookAt(0,.7,0);const wt=()=>{const _n=e.clientWidth||1,xn=e.clientHeight||1;S.setSize(_n,xn,!1),tt.aspect=_n/xn,tt.updateProjectionMatrix()};new ResizeObserver(wt).observe(e),wt();let Kt=0;const pi=_n=>{l||(rt.rotation.y=_n*6e-4),S.info.reset(),S.render(Z,tt),Kt+=1,bn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Kt,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,audioPeak:0,camera:[tt.position.x,tt.position.y,tt.position.z],yaw:0,pitch:0,device:"keyboard"}),Kt===3&&bn.ready(),window.requestAnimationFrame(pi)};window.requestAnimationFrame(pi);return}const it=Vb.filter(F=>typeof t.actions[F]=="string"),qe=new Yb({surface:c,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{ve==="playing"?Dt():ve==="paused"&&je==="pause"&&qt()},onTouch:()=>{et=!0,xe()},onStick:F=>{x.hidden=!F,F&&(x.style.left=`${F.x}px`,x.style.top=`${F.y}px`,x.firstElementChild.style.transform=`translate(${F.dx}px, ${F.dy}px)`)}});for(const F of it){const Z=be("button",{type:"button",class:`toki-touch toki-touch-${F}`,text:zn(t.actions[F])}),re=le=>_e=>{_e.preventDefault(),qe.setTouchAction(F,le)};Z.addEventListener("pointerdown",re(!0));for(const le of["pointerup","pointercancel","pointerleave"])Z.addEventListener(le,re(!1));M.append(Z)}let Ye=!1;const ct=()=>{var F;if(qe.device==="keyboard")try{const Z=c.requestPointerLock();(F=Z==null?void 0:Z.catch)==null||F.call(Z,()=>{})}catch{}},ht=()=>{document.pointerLockElement&&document.exitPointerLock(),Ye=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?Ye=!0:Ye&&ve==="playing"&&(Ye=!1,Dt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ve==="playing"&&Dt()}),c.addEventListener("pointerdown",F=>{window.focus(),ve==="playing"&&F.pointerType==="mouse"&&ct()});const Ke=t.setup(ke),lt={};for(const F of t.options||[])lt[F.id]=((Q=F.choices[0])==null?void 0:Q.id)??"";let Bt=0,Ve=0;const Lt=()=>{me(),qe.releaseAll(),Ke.start({...lt}),Bt=0,Ve=0,k=0,ve="playing",U(null),O.resume(),bn.gameplayStart(),ct(),N=!1,b=0},Dt=()=>{ve==="playing"&&(ve="paused",qe.releaseAll(),ht(),O.suspend(),U("pause"))},qt=()=>{ve==="paused"&&(ve="playing",U(null),O.resume(),ct())},W=()=>{me(),ve="title",O.resume(),U("title")};bn.onPause(()=>Dt()),bn.onContinue(()=>{ve!=="ended"||ue||!Zg||!Ke.resume||(qe.releaseAll(),Ke.resume(),ve="playing",U(null),O.resume())}),window.addEventListener("keydown",F=>{F.code!=="Enter"||F.repeat||je!=="title"&&je!=="ended"&&je!=="pause"||(F.preventDefault(),je==="pause"?qt():Lt())});const zt=F=>{var Z;F&&(window.parent===window||(Z=navigator.userActivation)!=null&&Z.hasBeenActive)&&F.focus({preventScroll:!0})};let je=null,et=!1;function xe(){const F=et&&je===null;M.hidden===F&&(te=null,he=!0),M.hidden=!F,w.hidden=!F}let _t="title";const Ce=(F,Z,re,le=!1)=>be("button",{id:F,type:"button",class:le?"toki-button toki-primary":"toki-button",text:Z,onclick:re}),Ne=(F,Z,re,le)=>be("div",{class:"toki-field"},[be("span",{class:"toki-label",text:F}),be("div",{class:"toki-segmented",role:"group","aria-label":F},Z.map(_e=>be("button",{type:"button",class:"toki-segment","aria-pressed":String(re()===_e.id),text:_e.label,onclick:()=>{le(_e.id),U(je)}})))]),C=(F,Z,re,le,_e,ce)=>{const Ae=be("input",{type:"range",min:Z,max:re,step:le,value:_e,"aria-label":F,oninput:()=>{ce(Number(Ae.value)),s()}});return be("label",{class:"toki-field"},[be("span",{class:"toki-label",text:F}),Ae])},T=(F,Z,re)=>{const le=be("input",{type:"checkbox","aria-label":F,oninput:()=>{re(le.checked),s()}});return le.checked=Z,be("label",{class:"toki-field toki-toggle"},[be("span",{class:"toki-label",text:F}),le])},j=()=>mm.length>0&&bn.hasStore()?Ce("toki-store","Store",()=>bn.openStore()):null;function U(F){if(je=F,xe(),E.hidden=F===null,E.dataset.screen=F??"",d.hidden=ve!=="playing"&&ve!=="paused",te=null,F===null){E.replaceChildren(),zt(c);return}let Z;if(F==="title")Z=be("div",{class:"toki-panel toki-title"},[be("h1",{text:zn(t.title)}),be("p",{class:"toki-tagline",text:zn(t.tagline)}),be("p",{class:"toki-briefing",text:zn(t.briefing)}),...(t.options||[]).map(re=>Ne(zn(re.label),re.choices.map(le=>({id:le.id,label:zn(le.label)})),()=>lt[re.id],le=>{lt[re.id]=le})),be("div",{class:"toki-row"},[Ce("toki-play","Play",Lt,!0),j(),Ce("toki-settings","Settings",()=>{_t="title",U("settings")}),Ce("toki-controls","Controls",()=>{_t="title",U("controls")})])]);else if(F==="pause")Z=be("div",{class:"toki-panel"},[be("h2",{text:"Paused"}),be("div",{class:"toki-column"},[Ce("toki-resume","Resume",qt,!0),j(),Ce("toki-settings","Settings",()=>{_t="pause",U("settings")}),Ce("toki-controls","Controls",()=>{_t="pause",U("controls")}),Ce("toki-restart","Restart",Lt),Ce("toki-title","Quit to title",W)])]);else if(F==="ended"){const re=Math.max(0,Math.floor(Ke.snapshot().score||0)),le=_e=>_e.toLocaleString("en-US");Z=be("div",{class:`toki-panel toki-ended ${ue?"toki-won":"toki-lost"}`},[be("p",{class:"toki-tagline",text:ue?"Run complete":"Run over"}),be("h2",{text:zn(Te.title)||(ue?"You made it":"Not this time")}),Te.reason?be("p",{class:"toki-briefing",text:zn(Te.reason)}):null,be("div",{class:"toki-scoreline"},[be("div",{class:"toki-score"},[be("span",{class:"toki-label",text:"Score"}),be("strong",{text:le(re)})]),be("div",{class:"toki-score toki-best"},[be("span",{class:"toki-label",text:Te.newBest?"New best":"Best"}),be("strong",{text:le(Math.max(r,re))})])]),Te.results.length?be("dl",{class:"toki-results"},Te.results.flatMap(_e=>[be("dt",{text:zn(_e.label)}),be("dd",{text:zn(_e.value)})])):null,be("div",{class:"toki-row"},[Ce("toki-again","Play again",Lt,!0),!ue&&Zg&&Ke.resume&&bn.hasContinue()?Ce("toki-continue","Continue",()=>bn.offerContinue()):null,j(),Ce("toki-title","Title",W)])])}else if(F==="settings")Z=be("div",{class:"toki-panel"},[be("h2",{text:"Settings"}),C("Volume",0,1,.05,n.volume,re=>{n.volume=re,L.gain.value=re}),C("Look sensitivity",.2,3,.1,n.sensitivity,re=>{n.sensitivity=re}),T("Invert look up and down",n.invertY,re=>{n.invertY=re}),Ne("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,re=>{n.quality=re,S.shadowMap.enabled=re!=="low",R=1,N=!1,b=0,z(),s()}),T("Reduce motion",n.reducedMotion,re=>{n.reducedMotion=re}),be("div",{class:"toki-row"},[Ce("toki-back","Back",()=>U(_t),!0)])]);else{const re=[["Move",qg[0][1],"Left stick"],["Look",qg[1][1],"Right stick"],...it.map(le=>[t.actions[le],$g[le].keyboard,$g[le].controller]),["Pause","Esc or P","Start"]];Z=be("div",{class:"toki-panel"},[be("h2",{text:"Controls"}),be("table",{class:"toki-table"},[be("thead",{},[be("tr",{},[be("th",{text:""}),be("th",{text:"Keyboard and mouse"}),be("th",{text:"Controller"})])]),be("tbody",{},re.map(([le,_e,ce])=>be("tr",{},[be("th",{text:le}),be("td",{text:_e}),be("td",{text:ce})])))]),be("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),be("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),be("div",{class:"toki-row"},[Ce("toki-back","Back",()=>U(_t),!0)])])}E.replaceChildren(Z),E.scrollTop=0,zt(Z.querySelector(".toki-primary"))}const B=()=>{var re;const F=e.clientWidth||1,Z=e.clientHeight||1;z(),S.setSize(F,Z,!1),Ke.camera.aspect=F/Z,Ke.camera.updateProjectionMatrix(),f.width=F,f.height=Z,te=null,he=!0,(re=Ke.resize)==null||re.call(Ke,F,Z)};new ResizeObserver(B).observe(e),B();const $=new X,ae=new X,q=[];let I=performance.now(),oe=0,P=0;const se=F=>{var Me;const Z=(F-I)/1e3;I=F;const re=Math.min(Math.max(Z,0),1/20);if(P+=1,he){he=!1;const Ze=fe.layout();for(const rt of pe)rt(Ze)}ve==="playing"?(qe.beginFrame(re),Ke.update(re,qe),Bt+=1,Ve+=re):(ve==="title"||ve==="ended")&&((Me=Ke.idle)==null||Me.call(Ke,re)),S.info.reset(),Ke.render?Ke.render(S):S.render(Ke.scene,Ke.camera);const le=Z>.25;ve!=="paused"&&!le&&(q.push(Z),q.length>90&&q.shift());const _e=q.reduce((Ze,rt)=>Ze+rt,0)/Math.max(1,q.length),ce=_e>0?1/_e:0;if(P%6===0&&O.state==="running"){Y.getFloatTimeDomainData(V);let Ze=0;for(let rt=0;rt<V.length;rt+=1)Ze+=V[rt]*V[rt];k=Math.max(k,Math.sqrt(Ze/V.length))}if(le)oe=0;else if(ve!=="paused"&&q.length>=45&&!N){if(b>0)ce<b*1.1&&(N=!0,R=1,z(),q.length=0),b=0,oe=0;else if(oe=ce<50?oe+Z:0,oe>1.5&&R>.5){const Ze=R===1;Ze&&(b=ce),R=Math.max(.5,R*(Ze?.7:.85)),z(),oe=0,q.length=0}}const Ae=Ke.snapshot();Ke.camera.getWorldPosition(ae),Ke.camera.getWorldDirection($);const We={phase:ve,score:Math.max(0,Math.floor(Ae.score||0)),progress:Math.min(1,Math.max(0,Ae.progress||0)),health:Math.min(1,Math.max(0,Ae.health??1)),stats:Ae.stats||{},tick:Bt,runSeconds:Ve,fps:ce,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,audioPeak:k,camera:[ae.x,ae.y,ae.z],yaw:Math.atan2($.x,$.z),pitch:Math.asin(Math.max(-1,Math.min(1,$.y))),device:qe.device};bn.report(We),P===2&&bn.ready(),window.requestAnimationFrame(se)};U("title"),window.requestAnimationFrame(se)}function Jb(){const t=va.useRef(null),e=va.useRef(!1);return va.useEffect(()=>{e.current||!t.current||(e.current=!0,Qb(Gb,t.current))},[]),lv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}dx(document.getElementById("root")).render(lv.jsx(Jb,{}));
