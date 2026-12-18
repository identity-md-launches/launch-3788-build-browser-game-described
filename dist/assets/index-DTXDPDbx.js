(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Wg={exports:{}},vc={},Xg={exports:{}},at={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var el=Symbol.for("react.element"),jx=Symbol.for("react.portal"),ey=Symbol.for("react.fragment"),ty=Symbol.for("react.strict_mode"),ny=Symbol.for("react.profiler"),iy=Symbol.for("react.provider"),ry=Symbol.for("react.context"),sy=Symbol.for("react.forward_ref"),oy=Symbol.for("react.suspense"),ay=Symbol.for("react.memo"),ly=Symbol.for("react.lazy"),vm=Symbol.iterator;function uy(t){return t===null||typeof t!="object"?null:(t=vm&&t[vm]||t["@@iterator"],typeof t=="function"?t:null)}var Yg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},qg=Object.assign,$g={};function Io(t,e,n){this.props=t,this.context=e,this.refs=$g,this.updater=n||Yg}Io.prototype.isReactComponent={};Io.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Io.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Kg(){}Kg.prototype=Io.prototype;function Hh(t,e,n){this.props=t,this.context=e,this.refs=$g,this.updater=n||Yg}var Gh=Hh.prototype=new Kg;Gh.constructor=Hh;qg(Gh,Io.prototype);Gh.isPureReactComponent=!0;var _m=Array.isArray,Zg=Object.prototype.hasOwnProperty,Vh={current:null},Qg={key:!0,ref:!0,__self:!0,__source:!0};function Jg(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Zg.call(e,i)&&!Qg.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:el,type:t,key:s,ref:o,props:r,_owner:Vh.current}}function cy(t,e){return{$$typeof:el,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Wh(t){return typeof t=="object"&&t!==null&&t.$$typeof===el}function fy(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var xm=/\/+/g;function zc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?fy(""+t.key):e.toString(36)}function au(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case el:case jx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+zc(o,0):i,_m(r)?(n="",t!=null&&(n=t.replace(xm,"$&/")+"/"),au(r,e,n,"",function(u){return u})):r!=null&&(Wh(r)&&(r=cy(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(xm,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",_m(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+zc(s,a);o+=au(s,e,n,l,r)}else if(l=uy(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+zc(s,a++),o+=au(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function al(t,e,n){if(t==null)return t;var i=[],r=0;return au(t,i,"","",function(s){return e.call(n,s,r++)}),i}function dy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Hn={current:null},lu={transition:null},hy={ReactCurrentDispatcher:Hn,ReactCurrentBatchConfig:lu,ReactCurrentOwner:Vh};function jg(){throw Error("act(...) is not supported in production builds of React.")}at.Children={map:al,forEach:function(t,e,n){al(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return al(t,function(){e++}),e},toArray:function(t){return al(t,function(e){return e})||[]},only:function(t){if(!Wh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};at.Component=Io;at.Fragment=ey;at.Profiler=ny;at.PureComponent=Hh;at.StrictMode=ty;at.Suspense=oy;at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=hy;at.act=jg;at.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=qg({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Vh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Zg.call(e,l)&&!Qg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:el,type:t.type,key:r,ref:s,props:i,_owner:o}};at.createContext=function(t){return t={$$typeof:ry,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:iy,_context:t},t.Consumer=t};at.createElement=Jg;at.createFactory=function(t){var e=Jg.bind(null,t);return e.type=t,e};at.createRef=function(){return{current:null}};at.forwardRef=function(t){return{$$typeof:sy,render:t}};at.isValidElement=Wh;at.lazy=function(t){return{$$typeof:ly,_payload:{_status:-1,_result:t},_init:dy}};at.memo=function(t,e){return{$$typeof:ay,type:t,compare:e===void 0?null:e}};at.startTransition=function(t){var e=lu.transition;lu.transition={};try{t()}finally{lu.transition=e}};at.unstable_act=jg;at.useCallback=function(t,e){return Hn.current.useCallback(t,e)};at.useContext=function(t){return Hn.current.useContext(t)};at.useDebugValue=function(){};at.useDeferredValue=function(t){return Hn.current.useDeferredValue(t)};at.useEffect=function(t,e){return Hn.current.useEffect(t,e)};at.useId=function(){return Hn.current.useId()};at.useImperativeHandle=function(t,e,n){return Hn.current.useImperativeHandle(t,e,n)};at.useInsertionEffect=function(t,e){return Hn.current.useInsertionEffect(t,e)};at.useLayoutEffect=function(t,e){return Hn.current.useLayoutEffect(t,e)};at.useMemo=function(t,e){return Hn.current.useMemo(t,e)};at.useReducer=function(t,e,n){return Hn.current.useReducer(t,e,n)};at.useRef=function(t){return Hn.current.useRef(t)};at.useState=function(t){return Hn.current.useState(t)};at.useSyncExternalStore=function(t,e,n){return Hn.current.useSyncExternalStore(t,e,n)};at.useTransition=function(){return Hn.current.useTransition()};at.version="18.3.1";Xg.exports=at;var va=Xg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var py=va,my=Symbol.for("react.element"),gy=Symbol.for("react.fragment"),vy=Object.prototype.hasOwnProperty,_y=py.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,xy={key:!0,ref:!0,__self:!0,__source:!0};function ev(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)vy.call(e,i)&&!xy.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:my,type:t,key:s,ref:o,props:r,_owner:_y.current}}vc.Fragment=gy;vc.jsx=ev;vc.jsxs=ev;Wg.exports=vc;var tv=Wg.exports;const yy="arcade-sdk",Sy="arcade-host",nv=2,Zf=/^[a-z][a-z0-9-]{1,23}$/,iv=4096;let uu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},ym=!1,Qf=new Set,Jf="",jf=null,_a=!1,ed=null,la=!1,cu="",ua=null;function os(t){window.parent!==window&&window.parent.postMessage({ns:yy,v:nv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==Sy||e.v!==nv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Qf=new Set(e.owned.filter(n=>typeof n=="string"&&Zf.test(n))),typeof e.saved=="string"&&e.saved.length<=iv&&(Jf=e.saved),la=e.store===!0,cu=typeof e.coin=="string"&&Zf.test(e.coin)?e.coin:"",ua==null||ua(),ua=null):e.type==="continue"&&_a&&jf?(_a=!1,jf()):e.type==="pause"&&ed&&ed())});function My(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);ua=()=>{window.clearTimeout(n),e()},os({type:"hello"})})}const wn={ready(){ym||(ym=!0,os({type:"ready"}))},gameplayStart(){_a=!1,os({type:"gameplayStart"})},gameOver(t,e){_a=!e,os({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){uu=t},owns(t){return Qf.has(t)},setOwnedForPreview(t){Qf=new Set(t.filter(e=>Zf.test(e)))},onContinue(t){jf=t},onPause(t){ed=t},hasStore(){return la},hasContinue(){return la&&cu!==""},openStore(){la&&os({type:"store"})},offerContinue(){la&&cu&&_a&&os({type:"store",item:cu})},loadSaved(){return Jf},save(t){t.length>iv||(Jf=t,os({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...uu,stats:{...uu.stats},camera:[...uu.camera]}),writable:!1,configurable:!1});var rv={exports:{}},ci={},sv={exports:{}},ov={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(W,B){var q=W.length;W.push(B);e:for(;0<q;){var ne=q-1>>>1,ae=W[ne];if(0<r(ae,B))W[ne]=B,W[q]=ae,q=ne;else break e}}function n(W){return W.length===0?null:W[0]}function i(W){if(W.length===0)return null;var B=W[0],q=W.pop();if(q!==B){W[0]=q;e:for(var ne=0,ae=W.length,we=ae>>>1;ne<we;){var Z=2*(ne+1)-1,de=W[Z],pe=Z+1,me=W[pe];if(0>r(de,q))pe<ae&&0>r(me,de)?(W[ne]=me,W[pe]=q,ne=pe):(W[ne]=de,W[Z]=q,ne=Z);else if(pe<ae&&0>r(me,q))W[ne]=me,W[pe]=q,ne=pe;else break e}}return B}function r(W,B){var q=W.sortIndex-B.sortIndex;return q!==0?q:W.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],h=1,f=null,c=3,m=!1,_=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(W){for(var B=n(u);B!==null;){if(B.callback===null)i(u);else if(B.startTime<=W)i(u),B.sortIndex=B.expirationTime,e(l,B);else break;B=n(u)}}function y(W){if(M=!1,x(W),!_)if(n(l)!==null)_=!0,H(w);else{var B=n(u);B!==null&&U(y,B.startTime-W)}}function w(W,B){_=!1,M&&(M=!1,d(S),S=-1),m=!0;var q=c;try{for(x(B),f=n(l);f!==null&&(!(f.expirationTime>B)||W&&!L());){var ne=f.callback;if(typeof ne=="function"){f.callback=null,c=f.priorityLevel;var ae=ne(f.expirationTime<=B);B=t.unstable_now(),typeof ae=="function"?f.callback=ae:f===n(l)&&i(l),x(B)}else i(l);f=n(l)}if(f!==null)var we=!0;else{var Z=n(u);Z!==null&&U(y,Z.startTime-B),we=!1}return we}finally{f=null,c=q,m=!1}}var E=!1,g=null,S=-1,C=5,A=-1;function L(){return!(t.unstable_now()-A<C)}function D(){if(g!==null){var W=t.unstable_now();A=W;var B=!0;try{B=g(!0,W)}finally{B?F():(E=!1,g=null)}}else E=!1}var F;if(typeof p=="function")F=function(){p(D)};else if(typeof MessageChannel<"u"){var O=new MessageChannel,$=O.port2;O.port1.onmessage=D,F=function(){$.postMessage(null)}}else F=function(){v(D,0)};function H(W){g=W,E||(E=!0,F())}function U(W,B){S=v(function(){W(t.unstable_now())},B)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(W){W.callback=null},t.unstable_continueExecution=function(){_||m||(_=!0,H(w))},t.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<W?Math.floor(1e3/W):5},t.unstable_getCurrentPriorityLevel=function(){return c},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(W){switch(c){case 1:case 2:case 3:var B=3;break;default:B=c}var q=c;c=B;try{return W()}finally{c=q}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(W,B){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var q=c;c=W;try{return B()}finally{c=q}},t.unstable_scheduleCallback=function(W,B,q){var ne=t.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?ne+q:ne):q=ne,W){case 1:var ae=-1;break;case 2:ae=250;break;case 5:ae=1073741823;break;case 4:ae=1e4;break;default:ae=5e3}return ae=q+ae,W={id:h++,callback:B,priorityLevel:W,startTime:q,expirationTime:ae,sortIndex:-1},q>ne?(W.sortIndex=q,e(u,W),n(l)===null&&W===n(u)&&(M?(d(S),S=-1):M=!0,U(y,q-ne))):(W.sortIndex=ae,e(l,W),_||m||(_=!0,H(w))),W},t.unstable_shouldYield=L,t.unstable_wrapCallback=function(W){var B=c;return function(){var q=c;c=B;try{return W.apply(this,arguments)}finally{c=q}}}})(ov);sv.exports=ov;var wy=sv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ey=va,ui=wy;function ve(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var av=new Set,Pa={};function Ts(t,e){yo(t,e),yo(t+"Capture",e)}function yo(t,e){for(Pa[t]=e,t=0;t<e.length;t++)av.add(e[t])}var ur=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),td=Object.prototype.hasOwnProperty,Ty=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Sm={},Mm={};function Ay(t){return td.call(Mm,t)?!0:td.call(Sm,t)?!1:Ty.test(t)?Mm[t]=!0:(Sm[t]=!0,!1)}function by(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Ry(t,e,n,i){if(e===null||typeof e>"u"||by(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Gn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var xn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){xn[t]=new Gn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];xn[e]=new Gn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){xn[t]=new Gn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){xn[t]=new Gn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){xn[t]=new Gn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){xn[t]=new Gn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){xn[t]=new Gn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){xn[t]=new Gn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){xn[t]=new Gn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Xh=/[\-:]([a-z])/g;function Yh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Xh,Yh);xn[e]=new Gn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Xh,Yh);xn[e]=new Gn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Xh,Yh);xn[e]=new Gn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){xn[t]=new Gn(t,1,!1,t.toLowerCase(),null,!1,!1)});xn.xlinkHref=new Gn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){xn[t]=new Gn(t,1,!1,t.toLowerCase(),null,!0,!0)});function qh(t,e,n,i){var r=xn.hasOwnProperty(e)?xn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Ry(e,n,r,i)&&(n=null),i||r===null?Ay(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var hr=Ey.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ll=Symbol.for("react.element"),js=Symbol.for("react.portal"),eo=Symbol.for("react.fragment"),$h=Symbol.for("react.strict_mode"),nd=Symbol.for("react.profiler"),lv=Symbol.for("react.provider"),uv=Symbol.for("react.context"),Kh=Symbol.for("react.forward_ref"),id=Symbol.for("react.suspense"),rd=Symbol.for("react.suspense_list"),Zh=Symbol.for("react.memo"),wr=Symbol.for("react.lazy"),cv=Symbol.for("react.offscreen"),wm=Symbol.iterator;function Bo(t){return t===null||typeof t!="object"?null:(t=wm&&t[wm]||t["@@iterator"],typeof t=="function"?t:null)}var Wt=Object.assign,kc;function ca(t){if(kc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);kc=e&&e[1]||""}return`
`+kc+t}var Bc=!1;function Hc(t,e){if(!t||Bc)return"";Bc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Bc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?ca(t):""}function Cy(t){switch(t.tag){case 5:return ca(t.type);case 16:return ca("Lazy");case 13:return ca("Suspense");case 19:return ca("SuspenseList");case 0:case 2:case 15:return t=Hc(t.type,!1),t;case 11:return t=Hc(t.type.render,!1),t;case 1:return t=Hc(t.type,!0),t;default:return""}}function sd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case eo:return"Fragment";case js:return"Portal";case nd:return"Profiler";case $h:return"StrictMode";case id:return"Suspense";case rd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case uv:return(t.displayName||"Context")+".Consumer";case lv:return(t._context.displayName||"Context")+".Provider";case Kh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Zh:return e=t.displayName||null,e!==null?e:sd(t.type)||"Memo";case wr:e=t._payload,t=t._init;try{return sd(t(e))}catch{}}return null}function Py(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return sd(e);case 8:return e===$h?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Vr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function fv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Ly(t){var e=fv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ul(t){t._valueTracker||(t._valueTracker=Ly(t))}function dv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=fv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Lu(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function od(t,e){var n=e.checked;return Wt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Em(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Vr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function hv(t,e){e=e.checked,e!=null&&qh(t,"checked",e,!1)}function ad(t,e){hv(t,e);var n=Vr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?ld(t,e.type,n):e.hasOwnProperty("defaultValue")&&ld(t,e.type,Vr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Tm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function ld(t,e,n){(e!=="number"||Lu(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var fa=Array.isArray;function ho(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Vr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function ud(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ve(91));return Wt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Am(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ve(92));if(fa(n)){if(1<n.length)throw Error(ve(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Vr(n)}}function pv(t,e){var n=Vr(e.value),i=Vr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function bm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function mv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function cd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?mv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var cl,gv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(cl=cl||document.createElement("div"),cl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=cl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function La(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var xa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Dy=["Webkit","ms","Moz","O"];Object.keys(xa).forEach(function(t){Dy.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),xa[e]=xa[t]})});function vv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||xa.hasOwnProperty(t)&&xa[t]?(""+e).trim():e+"px"}function _v(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=vv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var Iy=Wt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function fd(t,e){if(e){if(Iy[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ve(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ve(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ve(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ve(62))}}function dd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hd=null;function Qh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var pd=null,po=null,mo=null;function Rm(t){if(t=il(t)){if(typeof pd!="function")throw Error(ve(280));var e=t.stateNode;e&&(e=Mc(e),pd(t.stateNode,t.type,e))}}function xv(t){po?mo?mo.push(t):mo=[t]:po=t}function yv(){if(po){var t=po,e=mo;if(mo=po=null,Rm(t),e)for(t=0;t<e.length;t++)Rm(e[t])}}function Sv(t,e){return t(e)}function Mv(){}var Gc=!1;function wv(t,e,n){if(Gc)return t(e,n);Gc=!0;try{return Sv(t,e,n)}finally{Gc=!1,(po!==null||mo!==null)&&(Mv(),yv())}}function Da(t,e){var n=t.stateNode;if(n===null)return null;var i=Mc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ve(231,e,typeof n));return n}var md=!1;if(ur)try{var Ho={};Object.defineProperty(Ho,"passive",{get:function(){md=!0}}),window.addEventListener("test",Ho,Ho),window.removeEventListener("test",Ho,Ho)}catch{md=!1}function Ny(t,e,n,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(h){this.onError(h)}}var ya=!1,Du=null,Iu=!1,gd=null,Uy={onError:function(t){ya=!0,Du=t}};function Fy(t,e,n,i,r,s,o,a,l){ya=!1,Du=null,Ny.apply(Uy,arguments)}function Oy(t,e,n,i,r,s,o,a,l){if(Fy.apply(this,arguments),ya){if(ya){var u=Du;ya=!1,Du=null}else throw Error(ve(198));Iu||(Iu=!0,gd=u)}}function As(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Ev(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Cm(t){if(As(t)!==t)throw Error(ve(188))}function zy(t){var e=t.alternate;if(!e){if(e=As(t),e===null)throw Error(ve(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Cm(r),t;if(s===i)return Cm(r),e;s=s.sibling}throw Error(ve(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(ve(189))}}if(n.alternate!==i)throw Error(ve(190))}if(n.tag!==3)throw Error(ve(188));return n.stateNode.current===n?t:e}function Tv(t){return t=zy(t),t!==null?Av(t):null}function Av(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Av(t);if(e!==null)return e;t=t.sibling}return null}var bv=ui.unstable_scheduleCallback,Pm=ui.unstable_cancelCallback,ky=ui.unstable_shouldYield,By=ui.unstable_requestPaint,$t=ui.unstable_now,Hy=ui.unstable_getCurrentPriorityLevel,Jh=ui.unstable_ImmediatePriority,Rv=ui.unstable_UserBlockingPriority,Nu=ui.unstable_NormalPriority,Gy=ui.unstable_LowPriority,Cv=ui.unstable_IdlePriority,_c=null,Wi=null;function Vy(t){if(Wi&&typeof Wi.onCommitFiberRoot=="function")try{Wi.onCommitFiberRoot(_c,t,void 0,(t.current.flags&128)===128)}catch{}}var Ui=Math.clz32?Math.clz32:Yy,Wy=Math.log,Xy=Math.LN2;function Yy(t){return t>>>=0,t===0?32:31-(Wy(t)/Xy|0)|0}var fl=64,dl=4194304;function da(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Uu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=da(a):(s&=o,s!==0&&(i=da(s)))}else o=n&~r,o!==0?i=da(o):s!==0&&(i=da(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ui(e),r=1<<n,i|=t[n],e&=~r;return i}function qy(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function $y(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Ui(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=qy(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function vd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Pv(){var t=fl;return fl<<=1,!(fl&4194240)&&(fl=64),t}function Vc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function tl(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ui(e),t[e]=n}function Ky(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ui(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function jh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ui(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var Rt=0;function Lv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Dv,ep,Iv,Nv,Uv,_d=!1,hl=[],Ur=null,Fr=null,Or=null,Ia=new Map,Na=new Map,br=[],Zy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Lm(t,e){switch(t){case"focusin":case"focusout":Ur=null;break;case"dragenter":case"dragleave":Fr=null;break;case"mouseover":case"mouseout":Or=null;break;case"pointerover":case"pointerout":Ia.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Na.delete(e.pointerId)}}function Go(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=il(e),e!==null&&ep(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function Qy(t,e,n,i,r){switch(e){case"focusin":return Ur=Go(Ur,t,e,n,i,r),!0;case"dragenter":return Fr=Go(Fr,t,e,n,i,r),!0;case"mouseover":return Or=Go(Or,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Ia.set(s,Go(Ia.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Na.set(s,Go(Na.get(s)||null,t,e,n,i,r)),!0}return!1}function Fv(t){var e=us(t.target);if(e!==null){var n=As(e);if(n!==null){if(e=n.tag,e===13){if(e=Ev(n),e!==null){t.blockedOn=e,Uv(t.priority,function(){Iv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function fu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=xd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);hd=i,n.target.dispatchEvent(i),hd=null}else return e=il(n),e!==null&&ep(e),t.blockedOn=n,!1;e.shift()}return!0}function Dm(t,e,n){fu(t)&&n.delete(e)}function Jy(){_d=!1,Ur!==null&&fu(Ur)&&(Ur=null),Fr!==null&&fu(Fr)&&(Fr=null),Or!==null&&fu(Or)&&(Or=null),Ia.forEach(Dm),Na.forEach(Dm)}function Vo(t,e){t.blockedOn===e&&(t.blockedOn=null,_d||(_d=!0,ui.unstable_scheduleCallback(ui.unstable_NormalPriority,Jy)))}function Ua(t){function e(r){return Vo(r,t)}if(0<hl.length){Vo(hl[0],t);for(var n=1;n<hl.length;n++){var i=hl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Ur!==null&&Vo(Ur,t),Fr!==null&&Vo(Fr,t),Or!==null&&Vo(Or,t),Ia.forEach(e),Na.forEach(e),n=0;n<br.length;n++)i=br[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<br.length&&(n=br[0],n.blockedOn===null);)Fv(n),n.blockedOn===null&&br.shift()}var go=hr.ReactCurrentBatchConfig,Fu=!0;function jy(t,e,n,i){var r=Rt,s=go.transition;go.transition=null;try{Rt=1,tp(t,e,n,i)}finally{Rt=r,go.transition=s}}function eS(t,e,n,i){var r=Rt,s=go.transition;go.transition=null;try{Rt=4,tp(t,e,n,i)}finally{Rt=r,go.transition=s}}function tp(t,e,n,i){if(Fu){var r=xd(t,e,n,i);if(r===null)jc(t,e,i,Ou,n),Lm(t,i);else if(Qy(r,t,e,n,i))i.stopPropagation();else if(Lm(t,i),e&4&&-1<Zy.indexOf(t)){for(;r!==null;){var s=il(r);if(s!==null&&Dv(s),s=xd(t,e,n,i),s===null&&jc(t,e,i,Ou,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else jc(t,e,i,null,n)}}var Ou=null;function xd(t,e,n,i){if(Ou=null,t=Qh(i),t=us(t),t!==null)if(e=As(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Ev(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Ou=t,null}function Ov(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Hy()){case Jh:return 1;case Rv:return 4;case Nu:case Gy:return 16;case Cv:return 536870912;default:return 16}default:return 16}}var Pr=null,np=null,du=null;function zv(){if(du)return du;var t,e=np,n=e.length,i,r="value"in Pr?Pr.value:Pr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return du=r.slice(t,1<i?1-i:void 0)}function hu(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function pl(){return!0}function Im(){return!1}function fi(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?pl:Im,this.isPropagationStopped=Im,this}return Wt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=pl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=pl)},persist:function(){},isPersistent:pl}),e}var No={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ip=fi(No),nl=Wt({},No,{view:0,detail:0}),tS=fi(nl),Wc,Xc,Wo,xc=Wt({},nl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Wo&&(Wo&&t.type==="mousemove"?(Wc=t.screenX-Wo.screenX,Xc=t.screenY-Wo.screenY):Xc=Wc=0,Wo=t),Wc)},movementY:function(t){return"movementY"in t?t.movementY:Xc}}),Nm=fi(xc),nS=Wt({},xc,{dataTransfer:0}),iS=fi(nS),rS=Wt({},nl,{relatedTarget:0}),Yc=fi(rS),sS=Wt({},No,{animationName:0,elapsedTime:0,pseudoElement:0}),oS=fi(sS),aS=Wt({},No,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),lS=fi(aS),uS=Wt({},No,{data:0}),Um=fi(uS),cS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},fS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},dS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=dS[t])?!!e[t]:!1}function rp(){return hS}var pS=Wt({},nl,{key:function(t){if(t.key){var e=cS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=hu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?fS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rp,charCode:function(t){return t.type==="keypress"?hu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?hu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),mS=fi(pS),gS=Wt({},xc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Fm=fi(gS),vS=Wt({},nl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rp}),_S=fi(vS),xS=Wt({},No,{propertyName:0,elapsedTime:0,pseudoElement:0}),yS=fi(xS),SS=Wt({},xc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),MS=fi(SS),wS=[9,13,27,32],sp=ur&&"CompositionEvent"in window,Sa=null;ur&&"documentMode"in document&&(Sa=document.documentMode);var ES=ur&&"TextEvent"in window&&!Sa,kv=ur&&(!sp||Sa&&8<Sa&&11>=Sa),Om=" ",zm=!1;function Bv(t,e){switch(t){case"keyup":return wS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var to=!1;function TS(t,e){switch(t){case"compositionend":return Hv(e);case"keypress":return e.which!==32?null:(zm=!0,Om);case"textInput":return t=e.data,t===Om&&zm?null:t;default:return null}}function AS(t,e){if(to)return t==="compositionend"||!sp&&Bv(t,e)?(t=zv(),du=np=Pr=null,to=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return kv&&e.locale!=="ko"?null:e.data;default:return null}}var bS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function km(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!bS[t.type]:e==="textarea"}function Gv(t,e,n,i){xv(i),e=zu(e,"onChange"),0<e.length&&(n=new ip("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Ma=null,Fa=null;function RS(t){jv(t,0)}function yc(t){var e=ro(t);if(dv(e))return t}function CS(t,e){if(t==="change")return e}var Vv=!1;if(ur){var qc;if(ur){var $c="oninput"in document;if(!$c){var Bm=document.createElement("div");Bm.setAttribute("oninput","return;"),$c=typeof Bm.oninput=="function"}qc=$c}else qc=!1;Vv=qc&&(!document.documentMode||9<document.documentMode)}function Hm(){Ma&&(Ma.detachEvent("onpropertychange",Wv),Fa=Ma=null)}function Wv(t){if(t.propertyName==="value"&&yc(Fa)){var e=[];Gv(e,Fa,t,Qh(t)),wv(RS,e)}}function PS(t,e,n){t==="focusin"?(Hm(),Ma=e,Fa=n,Ma.attachEvent("onpropertychange",Wv)):t==="focusout"&&Hm()}function LS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return yc(Fa)}function DS(t,e){if(t==="click")return yc(e)}function IS(t,e){if(t==="input"||t==="change")return yc(e)}function NS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Oi=typeof Object.is=="function"?Object.is:NS;function Oa(t,e){if(Oi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!td.call(e,r)||!Oi(t[r],e[r]))return!1}return!0}function Gm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Vm(t,e){var n=Gm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Gm(n)}}function Xv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Xv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Yv(){for(var t=window,e=Lu();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Lu(t.document)}return e}function op(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function US(t){var e=Yv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Xv(n.ownerDocument.documentElement,n)){if(i!==null&&op(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Vm(n,s);var o=Vm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var FS=ur&&"documentMode"in document&&11>=document.documentMode,no=null,yd=null,wa=null,Sd=!1;function Wm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Sd||no==null||no!==Lu(i)||(i=no,"selectionStart"in i&&op(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),wa&&Oa(wa,i)||(wa=i,i=zu(yd,"onSelect"),0<i.length&&(e=new ip("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=no)))}function ml(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var io={animationend:ml("Animation","AnimationEnd"),animationiteration:ml("Animation","AnimationIteration"),animationstart:ml("Animation","AnimationStart"),transitionend:ml("Transition","TransitionEnd")},Kc={},qv={};ur&&(qv=document.createElement("div").style,"AnimationEvent"in window||(delete io.animationend.animation,delete io.animationiteration.animation,delete io.animationstart.animation),"TransitionEvent"in window||delete io.transitionend.transition);function Sc(t){if(Kc[t])return Kc[t];if(!io[t])return t;var e=io[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in qv)return Kc[t]=e[n];return t}var $v=Sc("animationend"),Kv=Sc("animationiteration"),Zv=Sc("animationstart"),Qv=Sc("transitionend"),Jv=new Map,Xm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Kr(t,e){Jv.set(t,e),Ts(e,[t])}for(var Zc=0;Zc<Xm.length;Zc++){var Qc=Xm[Zc],OS=Qc.toLowerCase(),zS=Qc[0].toUpperCase()+Qc.slice(1);Kr(OS,"on"+zS)}Kr($v,"onAnimationEnd");Kr(Kv,"onAnimationIteration");Kr(Zv,"onAnimationStart");Kr("dblclick","onDoubleClick");Kr("focusin","onFocus");Kr("focusout","onBlur");Kr(Qv,"onTransitionEnd");yo("onMouseEnter",["mouseout","mouseover"]);yo("onMouseLeave",["mouseout","mouseover"]);yo("onPointerEnter",["pointerout","pointerover"]);yo("onPointerLeave",["pointerout","pointerover"]);Ts("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ts("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ts("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ts("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ts("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ts("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ha="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),kS=new Set("cancel close invalid load scroll toggle".split(" ").concat(ha));function Ym(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Oy(i,e,void 0,t),t.currentTarget=null}function jv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Ym(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Ym(r,a,u),s=l}}}if(Iu)throw t=gd,Iu=!1,gd=null,t}function Nt(t,e){var n=e[Ad];n===void 0&&(n=e[Ad]=new Set);var i=t+"__bubble";n.has(i)||(e_(e,t,2,!1),n.add(i))}function Jc(t,e,n){var i=0;e&&(i|=4),e_(n,t,i,e)}var gl="_reactListening"+Math.random().toString(36).slice(2);function za(t){if(!t[gl]){t[gl]=!0,av.forEach(function(n){n!=="selectionchange"&&(kS.has(n)||Jc(n,!1,t),Jc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[gl]||(e[gl]=!0,Jc("selectionchange",!1,e))}}function e_(t,e,n,i){switch(Ov(e)){case 1:var r=jy;break;case 4:r=eS;break;default:r=tp}n=r.bind(null,e,n,t),r=void 0,!md||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function jc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=us(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}wv(function(){var u=s,h=Qh(n),f=[];e:{var c=Jv.get(t);if(c!==void 0){var m=ip,_=t;switch(t){case"keypress":if(hu(n)===0)break e;case"keydown":case"keyup":m=mS;break;case"focusin":_="focus",m=Yc;break;case"focusout":_="blur",m=Yc;break;case"beforeblur":case"afterblur":m=Yc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Nm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=iS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=_S;break;case $v:case Kv:case Zv:m=oS;break;case Qv:m=yS;break;case"scroll":m=tS;break;case"wheel":m=MS;break;case"copy":case"cut":case"paste":m=lS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Fm}var M=(e&4)!==0,v=!M&&t==="scroll",d=M?c!==null?c+"Capture":null:c;M=[];for(var p=u,x;p!==null;){x=p;var y=x.stateNode;if(x.tag===5&&y!==null&&(x=y,d!==null&&(y=Da(p,d),y!=null&&M.push(ka(p,y,x)))),v)break;p=p.return}0<M.length&&(c=new m(c,_,null,n,h),f.push({event:c,listeners:M}))}}if(!(e&7)){e:{if(c=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",c&&n!==hd&&(_=n.relatedTarget||n.fromElement)&&(us(_)||_[cr]))break e;if((m||c)&&(c=h.window===h?h:(c=h.ownerDocument)?c.defaultView||c.parentWindow:window,m?(_=n.relatedTarget||n.toElement,m=u,_=_?us(_):null,_!==null&&(v=As(_),_!==v||_.tag!==5&&_.tag!==6)&&(_=null)):(m=null,_=u),m!==_)){if(M=Nm,y="onMouseLeave",d="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(M=Fm,y="onPointerLeave",d="onPointerEnter",p="pointer"),v=m==null?c:ro(m),x=_==null?c:ro(_),c=new M(y,p+"leave",m,n,h),c.target=v,c.relatedTarget=x,y=null,us(h)===u&&(M=new M(d,p+"enter",_,n,h),M.target=x,M.relatedTarget=v,y=M),v=y,m&&_)t:{for(M=m,d=_,p=0,x=M;x;x=Ds(x))p++;for(x=0,y=d;y;y=Ds(y))x++;for(;0<p-x;)M=Ds(M),p--;for(;0<x-p;)d=Ds(d),x--;for(;p--;){if(M===d||d!==null&&M===d.alternate)break t;M=Ds(M),d=Ds(d)}M=null}else M=null;m!==null&&qm(f,c,m,M,!1),_!==null&&v!==null&&qm(f,v,_,M,!0)}}e:{if(c=u?ro(u):window,m=c.nodeName&&c.nodeName.toLowerCase(),m==="select"||m==="input"&&c.type==="file")var w=CS;else if(km(c))if(Vv)w=IS;else{w=LS;var E=PS}else(m=c.nodeName)&&m.toLowerCase()==="input"&&(c.type==="checkbox"||c.type==="radio")&&(w=DS);if(w&&(w=w(t,u))){Gv(f,w,n,h);break e}E&&E(t,c,u),t==="focusout"&&(E=c._wrapperState)&&E.controlled&&c.type==="number"&&ld(c,"number",c.value)}switch(E=u?ro(u):window,t){case"focusin":(km(E)||E.contentEditable==="true")&&(no=E,yd=u,wa=null);break;case"focusout":wa=yd=no=null;break;case"mousedown":Sd=!0;break;case"contextmenu":case"mouseup":case"dragend":Sd=!1,Wm(f,n,h);break;case"selectionchange":if(FS)break;case"keydown":case"keyup":Wm(f,n,h)}var g;if(sp)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else to?Bv(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(kv&&n.locale!=="ko"&&(to||S!=="onCompositionStart"?S==="onCompositionEnd"&&to&&(g=zv()):(Pr=h,np="value"in Pr?Pr.value:Pr.textContent,to=!0)),E=zu(u,S),0<E.length&&(S=new Um(S,t,null,n,h),f.push({event:S,listeners:E}),g?S.data=g:(g=Hv(n),g!==null&&(S.data=g)))),(g=ES?TS(t,n):AS(t,n))&&(u=zu(u,"onBeforeInput"),0<u.length&&(h=new Um("onBeforeInput","beforeinput",null,n,h),f.push({event:h,listeners:u}),h.data=g))}jv(f,e)})}function ka(t,e,n){return{instance:t,listener:e,currentTarget:n}}function zu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Da(t,n),s!=null&&i.unshift(ka(t,s,r)),s=Da(t,e),s!=null&&i.push(ka(t,s,r))),t=t.return}return i}function Ds(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function qm(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Da(n,s),l!=null&&o.unshift(ka(n,l,a))):r||(l=Da(n,s),l!=null&&o.push(ka(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var BS=/\r\n?/g,HS=/\u0000|\uFFFD/g;function $m(t){return(typeof t=="string"?t:""+t).replace(BS,`
`).replace(HS,"")}function vl(t,e,n){if(e=$m(e),$m(t)!==e&&n)throw Error(ve(425))}function ku(){}var Md=null,wd=null;function Ed(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Td=typeof setTimeout=="function"?setTimeout:void 0,GS=typeof clearTimeout=="function"?clearTimeout:void 0,Km=typeof Promise=="function"?Promise:void 0,VS=typeof queueMicrotask=="function"?queueMicrotask:typeof Km<"u"?function(t){return Km.resolve(null).then(t).catch(WS)}:Td;function WS(t){setTimeout(function(){throw t})}function ef(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Ua(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Ua(e)}function zr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Zm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Uo=Math.random().toString(36).slice(2),Vi="__reactFiber$"+Uo,Ba="__reactProps$"+Uo,cr="__reactContainer$"+Uo,Ad="__reactEvents$"+Uo,XS="__reactListeners$"+Uo,YS="__reactHandles$"+Uo;function us(t){var e=t[Vi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[cr]||n[Vi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Zm(t);t!==null;){if(n=t[Vi])return n;t=Zm(t)}return e}t=n,n=t.parentNode}return null}function il(t){return t=t[Vi]||t[cr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ro(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ve(33))}function Mc(t){return t[Ba]||null}var bd=[],so=-1;function Zr(t){return{current:t}}function Ft(t){0>so||(t.current=bd[so],bd[so]=null,so--)}function Dt(t,e){so++,bd[so]=t.current,t.current=e}var Wr={},Ln=Zr(Wr),Zn=Zr(!1),gs=Wr;function So(t,e){var n=t.type.contextTypes;if(!n)return Wr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Qn(t){return t=t.childContextTypes,t!=null}function Bu(){Ft(Zn),Ft(Ln)}function Qm(t,e,n){if(Ln.current!==Wr)throw Error(ve(168));Dt(Ln,e),Dt(Zn,n)}function t_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ve(108,Py(t)||"Unknown",r));return Wt({},n,i)}function Hu(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Wr,gs=Ln.current,Dt(Ln,t),Dt(Zn,Zn.current),!0}function Jm(t,e,n){var i=t.stateNode;if(!i)throw Error(ve(169));n?(t=t_(t,e,gs),i.__reactInternalMemoizedMergedChildContext=t,Ft(Zn),Ft(Ln),Dt(Ln,t)):Ft(Zn),Dt(Zn,n)}var tr=null,wc=!1,tf=!1;function n_(t){tr===null?tr=[t]:tr.push(t)}function qS(t){wc=!0,n_(t)}function Qr(){if(!tf&&tr!==null){tf=!0;var t=0,e=Rt;try{var n=tr;for(Rt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}tr=null,wc=!1}catch(r){throw tr!==null&&(tr=tr.slice(t+1)),bv(Jh,Qr),r}finally{Rt=e,tf=!1}}return null}var oo=[],ao=0,Gu=null,Vu=0,mi=[],gi=0,vs=null,nr=1,ir="";function as(t,e){oo[ao++]=Vu,oo[ao++]=Gu,Gu=t,Vu=e}function i_(t,e,n){mi[gi++]=nr,mi[gi++]=ir,mi[gi++]=vs,vs=t;var i=nr;t=ir;var r=32-Ui(i)-1;i&=~(1<<r),n+=1;var s=32-Ui(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,nr=1<<32-Ui(e)+r|n<<r|i,ir=s+t}else nr=1<<s|n<<r|i,ir=t}function ap(t){t.return!==null&&(as(t,1),i_(t,1,0))}function lp(t){for(;t===Gu;)Gu=oo[--ao],oo[ao]=null,Vu=oo[--ao],oo[ao]=null;for(;t===vs;)vs=mi[--gi],mi[gi]=null,ir=mi[--gi],mi[gi]=null,nr=mi[--gi],mi[gi]=null}var li=null,ai=null,kt=!1,Li=null;function r_(t,e){var n=xi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function jm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,li=t,ai=zr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,li=t,ai=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=vs!==null?{id:nr,overflow:ir}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=xi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,li=t,ai=null,!0):!1;default:return!1}}function Rd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Cd(t){if(kt){var e=ai;if(e){var n=e;if(!jm(t,e)){if(Rd(t))throw Error(ve(418));e=zr(n.nextSibling);var i=li;e&&jm(t,e)?r_(i,n):(t.flags=t.flags&-4097|2,kt=!1,li=t)}}else{if(Rd(t))throw Error(ve(418));t.flags=t.flags&-4097|2,kt=!1,li=t}}}function e0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;li=t}function _l(t){if(t!==li)return!1;if(!kt)return e0(t),kt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Ed(t.type,t.memoizedProps)),e&&(e=ai)){if(Rd(t))throw s_(),Error(ve(418));for(;e;)r_(t,e),e=zr(e.nextSibling)}if(e0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ve(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ai=zr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ai=null}}else ai=li?zr(t.stateNode.nextSibling):null;return!0}function s_(){for(var t=ai;t;)t=zr(t.nextSibling)}function Mo(){ai=li=null,kt=!1}function up(t){Li===null?Li=[t]:Li.push(t)}var $S=hr.ReactCurrentBatchConfig;function Xo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ve(309));var i=n.stateNode}if(!i)throw Error(ve(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(ve(284));if(!n._owner)throw Error(ve(290,t))}return t}function xl(t,e){throw t=Object.prototype.toString.call(e),Error(ve(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function t0(t){var e=t._init;return e(t._payload)}function o_(t){function e(d,p){if(t){var x=d.deletions;x===null?(d.deletions=[p],d.flags|=16):x.push(p)}}function n(d,p){if(!t)return null;for(;p!==null;)e(d,p),p=p.sibling;return null}function i(d,p){for(d=new Map;p!==null;)p.key!==null?d.set(p.key,p):d.set(p.index,p),p=p.sibling;return d}function r(d,p){return d=Gr(d,p),d.index=0,d.sibling=null,d}function s(d,p,x){return d.index=x,t?(x=d.alternate,x!==null?(x=x.index,x<p?(d.flags|=2,p):x):(d.flags|=2,p)):(d.flags|=1048576,p)}function o(d){return t&&d.alternate===null&&(d.flags|=2),d}function a(d,p,x,y){return p===null||p.tag!==6?(p=uf(x,d.mode,y),p.return=d,p):(p=r(p,x),p.return=d,p)}function l(d,p,x,y){var w=x.type;return w===eo?h(d,p,x.props.children,y,x.key):p!==null&&(p.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===wr&&t0(w)===p.type)?(y=r(p,x.props),y.ref=Xo(d,p,x),y.return=d,y):(y=yu(x.type,x.key,x.props,null,d.mode,y),y.ref=Xo(d,p,x),y.return=d,y)}function u(d,p,x,y){return p===null||p.tag!==4||p.stateNode.containerInfo!==x.containerInfo||p.stateNode.implementation!==x.implementation?(p=cf(x,d.mode,y),p.return=d,p):(p=r(p,x.children||[]),p.return=d,p)}function h(d,p,x,y,w){return p===null||p.tag!==7?(p=hs(x,d.mode,y,w),p.return=d,p):(p=r(p,x),p.return=d,p)}function f(d,p,x){if(typeof p=="string"&&p!==""||typeof p=="number")return p=uf(""+p,d.mode,x),p.return=d,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case ll:return x=yu(p.type,p.key,p.props,null,d.mode,x),x.ref=Xo(d,null,p),x.return=d,x;case js:return p=cf(p,d.mode,x),p.return=d,p;case wr:var y=p._init;return f(d,y(p._payload),x)}if(fa(p)||Bo(p))return p=hs(p,d.mode,x,null),p.return=d,p;xl(d,p)}return null}function c(d,p,x,y){var w=p!==null?p.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return w!==null?null:a(d,p,""+x,y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case ll:return x.key===w?l(d,p,x,y):null;case js:return x.key===w?u(d,p,x,y):null;case wr:return w=x._init,c(d,p,w(x._payload),y)}if(fa(x)||Bo(x))return w!==null?null:h(d,p,x,y,null);xl(d,x)}return null}function m(d,p,x,y,w){if(typeof y=="string"&&y!==""||typeof y=="number")return d=d.get(x)||null,a(p,d,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ll:return d=d.get(y.key===null?x:y.key)||null,l(p,d,y,w);case js:return d=d.get(y.key===null?x:y.key)||null,u(p,d,y,w);case wr:var E=y._init;return m(d,p,x,E(y._payload),w)}if(fa(y)||Bo(y))return d=d.get(x)||null,h(p,d,y,w,null);xl(p,y)}return null}function _(d,p,x,y){for(var w=null,E=null,g=p,S=p=0,C=null;g!==null&&S<x.length;S++){g.index>S?(C=g,g=null):C=g.sibling;var A=c(d,g,x[S],y);if(A===null){g===null&&(g=C);break}t&&g&&A.alternate===null&&e(d,g),p=s(A,p,S),E===null?w=A:E.sibling=A,E=A,g=C}if(S===x.length)return n(d,g),kt&&as(d,S),w;if(g===null){for(;S<x.length;S++)g=f(d,x[S],y),g!==null&&(p=s(g,p,S),E===null?w=g:E.sibling=g,E=g);return kt&&as(d,S),w}for(g=i(d,g);S<x.length;S++)C=m(g,d,S,x[S],y),C!==null&&(t&&C.alternate!==null&&g.delete(C.key===null?S:C.key),p=s(C,p,S),E===null?w=C:E.sibling=C,E=C);return t&&g.forEach(function(L){return e(d,L)}),kt&&as(d,S),w}function M(d,p,x,y){var w=Bo(x);if(typeof w!="function")throw Error(ve(150));if(x=w.call(x),x==null)throw Error(ve(151));for(var E=w=null,g=p,S=p=0,C=null,A=x.next();g!==null&&!A.done;S++,A=x.next()){g.index>S?(C=g,g=null):C=g.sibling;var L=c(d,g,A.value,y);if(L===null){g===null&&(g=C);break}t&&g&&L.alternate===null&&e(d,g),p=s(L,p,S),E===null?w=L:E.sibling=L,E=L,g=C}if(A.done)return n(d,g),kt&&as(d,S),w;if(g===null){for(;!A.done;S++,A=x.next())A=f(d,A.value,y),A!==null&&(p=s(A,p,S),E===null?w=A:E.sibling=A,E=A);return kt&&as(d,S),w}for(g=i(d,g);!A.done;S++,A=x.next())A=m(g,d,S,A.value,y),A!==null&&(t&&A.alternate!==null&&g.delete(A.key===null?S:A.key),p=s(A,p,S),E===null?w=A:E.sibling=A,E=A);return t&&g.forEach(function(D){return e(d,D)}),kt&&as(d,S),w}function v(d,p,x,y){if(typeof x=="object"&&x!==null&&x.type===eo&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case ll:e:{for(var w=x.key,E=p;E!==null;){if(E.key===w){if(w=x.type,w===eo){if(E.tag===7){n(d,E.sibling),p=r(E,x.props.children),p.return=d,d=p;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===wr&&t0(w)===E.type){n(d,E.sibling),p=r(E,x.props),p.ref=Xo(d,E,x),p.return=d,d=p;break e}n(d,E);break}else e(d,E);E=E.sibling}x.type===eo?(p=hs(x.props.children,d.mode,y,x.key),p.return=d,d=p):(y=yu(x.type,x.key,x.props,null,d.mode,y),y.ref=Xo(d,p,x),y.return=d,d=y)}return o(d);case js:e:{for(E=x.key;p!==null;){if(p.key===E)if(p.tag===4&&p.stateNode.containerInfo===x.containerInfo&&p.stateNode.implementation===x.implementation){n(d,p.sibling),p=r(p,x.children||[]),p.return=d,d=p;break e}else{n(d,p);break}else e(d,p);p=p.sibling}p=cf(x,d.mode,y),p.return=d,d=p}return o(d);case wr:return E=x._init,v(d,p,E(x._payload),y)}if(fa(x))return _(d,p,x,y);if(Bo(x))return M(d,p,x,y);xl(d,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,p!==null&&p.tag===6?(n(d,p.sibling),p=r(p,x),p.return=d,d=p):(n(d,p),p=uf(x,d.mode,y),p.return=d,d=p),o(d)):n(d,p)}return v}var wo=o_(!0),a_=o_(!1),Wu=Zr(null),Xu=null,lo=null,cp=null;function fp(){cp=lo=Xu=null}function dp(t){var e=Wu.current;Ft(Wu),t._currentValue=e}function Pd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function vo(t,e){Xu=t,cp=lo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(qn=!0),t.firstContext=null)}function Si(t){var e=t._currentValue;if(cp!==t)if(t={context:t,memoizedValue:e,next:null},lo===null){if(Xu===null)throw Error(ve(308));lo=t,Xu.dependencies={lanes:0,firstContext:t}}else lo=lo.next=t;return e}var cs=null;function hp(t){cs===null?cs=[t]:cs.push(t)}function l_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,hp(e)):(n.next=r.next,r.next=n),e.interleaved=n,fr(t,i)}function fr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Er=!1;function pp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function u_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function or(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function kr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,xt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,fr(t,n)}return r=i.interleaved,r===null?(e.next=e,hp(i)):(e.next=r.next,r.next=e),i.interleaved=e,fr(t,n)}function pu(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,jh(t,n)}}function n0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Yu(t,e,n,i){var r=t.updateQueue;Er=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=u:a.next=u,h.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,h=u=l=null,a=s;do{var c=a.lane,m=a.eventTime;if((i&c)===c){h!==null&&(h=h.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=t,M=a;switch(c=e,m=n,M.tag){case 1:if(_=M.payload,typeof _=="function"){f=_.call(m,f,c);break e}f=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=M.payload,c=typeof _=="function"?_.call(m,f,c):_,c==null)break e;f=Wt({},f,c);break e;case 2:Er=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,c=r.effects,c===null?r.effects=[a]:c.push(a))}else m={eventTime:m,lane:c,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(u=h=m,l=f):h=h.next=m,o|=c;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;c=a,a=c.next,c.next=null,r.lastBaseUpdate=c,r.shared.pending=null}}while(!0);if(h===null&&(l=f),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);xs|=o,t.lanes=o,t.memoizedState=f}}function i0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ve(191,r));r.call(i)}}}var rl={},Xi=Zr(rl),Ha=Zr(rl),Ga=Zr(rl);function fs(t){if(t===rl)throw Error(ve(174));return t}function mp(t,e){switch(Dt(Ga,e),Dt(Ha,t),Dt(Xi,rl),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:cd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=cd(e,t)}Ft(Xi),Dt(Xi,e)}function Eo(){Ft(Xi),Ft(Ha),Ft(Ga)}function c_(t){fs(Ga.current);var e=fs(Xi.current),n=cd(e,t.type);e!==n&&(Dt(Ha,t),Dt(Xi,n))}function gp(t){Ha.current===t&&(Ft(Xi),Ft(Ha))}var Ht=Zr(0);function qu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var nf=[];function vp(){for(var t=0;t<nf.length;t++)nf[t]._workInProgressVersionPrimary=null;nf.length=0}var mu=hr.ReactCurrentDispatcher,rf=hr.ReactCurrentBatchConfig,_s=0,Vt=null,nn=null,fn=null,$u=!1,Ea=!1,Va=0,KS=0;function En(){throw Error(ve(321))}function _p(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Oi(t[n],e[n]))return!1;return!0}function xp(t,e,n,i,r,s){if(_s=s,Vt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,mu.current=t===null||t.memoizedState===null?jS:eM,t=n(i,r),Ea){s=0;do{if(Ea=!1,Va=0,25<=s)throw Error(ve(301));s+=1,fn=nn=null,e.updateQueue=null,mu.current=tM,t=n(i,r)}while(Ea)}if(mu.current=Ku,e=nn!==null&&nn.next!==null,_s=0,fn=nn=Vt=null,$u=!1,e)throw Error(ve(300));return t}function yp(){var t=Va!==0;return Va=0,t}function Hi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?Vt.memoizedState=fn=t:fn=fn.next=t,fn}function Mi(){if(nn===null){var t=Vt.alternate;t=t!==null?t.memoizedState:null}else t=nn.next;var e=fn===null?Vt.memoizedState:fn.next;if(e!==null)fn=e,nn=t;else{if(t===null)throw Error(ve(310));nn=t,t={memoizedState:nn.memoizedState,baseState:nn.baseState,baseQueue:nn.baseQueue,queue:nn.queue,next:null},fn===null?Vt.memoizedState=fn=t:fn=fn.next=t}return fn}function Wa(t,e){return typeof e=="function"?e(t):e}function sf(t){var e=Mi(),n=e.queue;if(n===null)throw Error(ve(311));n.lastRenderedReducer=t;var i=nn,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var h=u.lane;if((_s&h)===h)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var f={lane:h,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,Vt.lanes|=h,xs|=h}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Oi(i,e.memoizedState)||(qn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Vt.lanes|=s,xs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function of(t){var e=Mi(),n=e.queue;if(n===null)throw Error(ve(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Oi(s,e.memoizedState)||(qn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function f_(){}function d_(t,e){var n=Vt,i=Mi(),r=e(),s=!Oi(i.memoizedState,r);if(s&&(i.memoizedState=r,qn=!0),i=i.queue,Sp(m_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||fn!==null&&fn.memoizedState.tag&1){if(n.flags|=2048,Xa(9,p_.bind(null,n,i,r,e),void 0,null),dn===null)throw Error(ve(349));_s&30||h_(n,e,r)}return r}function h_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Vt.updateQueue,e===null?(e={lastEffect:null,stores:null},Vt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function p_(t,e,n,i){e.value=n,e.getSnapshot=i,g_(e)&&v_(t)}function m_(t,e,n){return n(function(){g_(e)&&v_(t)})}function g_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Oi(t,n)}catch{return!0}}function v_(t){var e=fr(t,1);e!==null&&Fi(e,t,1,-1)}function r0(t){var e=Hi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Wa,lastRenderedState:t},e.queue=t,t=t.dispatch=JS.bind(null,Vt,t),[e.memoizedState,t]}function Xa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Vt.updateQueue,e===null?(e={lastEffect:null,stores:null},Vt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function __(){return Mi().memoizedState}function gu(t,e,n,i){var r=Hi();Vt.flags|=t,r.memoizedState=Xa(1|e,n,void 0,i===void 0?null:i)}function Ec(t,e,n,i){var r=Mi();i=i===void 0?null:i;var s=void 0;if(nn!==null){var o=nn.memoizedState;if(s=o.destroy,i!==null&&_p(i,o.deps)){r.memoizedState=Xa(e,n,s,i);return}}Vt.flags|=t,r.memoizedState=Xa(1|e,n,s,i)}function s0(t,e){return gu(8390656,8,t,e)}function Sp(t,e){return Ec(2048,8,t,e)}function x_(t,e){return Ec(4,2,t,e)}function y_(t,e){return Ec(4,4,t,e)}function S_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function M_(t,e,n){return n=n!=null?n.concat([t]):null,Ec(4,4,S_.bind(null,e,t),n)}function Mp(){}function w_(t,e){var n=Mi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&_p(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function E_(t,e){var n=Mi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&_p(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function T_(t,e,n){return _s&21?(Oi(n,e)||(n=Pv(),Vt.lanes|=n,xs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,qn=!0),t.memoizedState=n)}function ZS(t,e){var n=Rt;Rt=n!==0&&4>n?n:4,t(!0);var i=rf.transition;rf.transition={};try{t(!1),e()}finally{Rt=n,rf.transition=i}}function A_(){return Mi().memoizedState}function QS(t,e,n){var i=Hr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},b_(t))R_(e,n);else if(n=l_(t,e,n,i),n!==null){var r=zn();Fi(n,t,i,r),C_(n,e,i)}}function JS(t,e,n){var i=Hr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(b_(t))R_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Oi(a,o)){var l=e.interleaved;l===null?(r.next=r,hp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=l_(t,e,r,i),n!==null&&(r=zn(),Fi(n,t,i,r),C_(n,e,i))}}function b_(t){var e=t.alternate;return t===Vt||e!==null&&e===Vt}function R_(t,e){Ea=$u=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function C_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,jh(t,n)}}var Ku={readContext:Si,useCallback:En,useContext:En,useEffect:En,useImperativeHandle:En,useInsertionEffect:En,useLayoutEffect:En,useMemo:En,useReducer:En,useRef:En,useState:En,useDebugValue:En,useDeferredValue:En,useTransition:En,useMutableSource:En,useSyncExternalStore:En,useId:En,unstable_isNewReconciler:!1},jS={readContext:Si,useCallback:function(t,e){return Hi().memoizedState=[t,e===void 0?null:e],t},useContext:Si,useEffect:s0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,gu(4194308,4,S_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return gu(4194308,4,t,e)},useInsertionEffect:function(t,e){return gu(4,2,t,e)},useMemo:function(t,e){var n=Hi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Hi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=QS.bind(null,Vt,t),[i.memoizedState,t]},useRef:function(t){var e=Hi();return t={current:t},e.memoizedState=t},useState:r0,useDebugValue:Mp,useDeferredValue:function(t){return Hi().memoizedState=t},useTransition:function(){var t=r0(!1),e=t[0];return t=ZS.bind(null,t[1]),Hi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Vt,r=Hi();if(kt){if(n===void 0)throw Error(ve(407));n=n()}else{if(n=e(),dn===null)throw Error(ve(349));_s&30||h_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,s0(m_.bind(null,i,s,t),[t]),i.flags|=2048,Xa(9,p_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Hi(),e=dn.identifierPrefix;if(kt){var n=ir,i=nr;n=(i&~(1<<32-Ui(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Va++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=KS++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},eM={readContext:Si,useCallback:w_,useContext:Si,useEffect:Sp,useImperativeHandle:M_,useInsertionEffect:x_,useLayoutEffect:y_,useMemo:E_,useReducer:sf,useRef:__,useState:function(){return sf(Wa)},useDebugValue:Mp,useDeferredValue:function(t){var e=Mi();return T_(e,nn.memoizedState,t)},useTransition:function(){var t=sf(Wa)[0],e=Mi().memoizedState;return[t,e]},useMutableSource:f_,useSyncExternalStore:d_,useId:A_,unstable_isNewReconciler:!1},tM={readContext:Si,useCallback:w_,useContext:Si,useEffect:Sp,useImperativeHandle:M_,useInsertionEffect:x_,useLayoutEffect:y_,useMemo:E_,useReducer:of,useRef:__,useState:function(){return of(Wa)},useDebugValue:Mp,useDeferredValue:function(t){var e=Mi();return nn===null?e.memoizedState=t:T_(e,nn.memoizedState,t)},useTransition:function(){var t=of(Wa)[0],e=Mi().memoizedState;return[t,e]},useMutableSource:f_,useSyncExternalStore:d_,useId:A_,unstable_isNewReconciler:!1};function Ri(t,e){if(t&&t.defaultProps){e=Wt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Ld(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Wt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Tc={isMounted:function(t){return(t=t._reactInternals)?As(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=zn(),r=Hr(t),s=or(i,r);s.payload=e,n!=null&&(s.callback=n),e=kr(t,s,r),e!==null&&(Fi(e,t,r,i),pu(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=zn(),r=Hr(t),s=or(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=kr(t,s,r),e!==null&&(Fi(e,t,r,i),pu(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=zn(),i=Hr(t),r=or(n,i);r.tag=2,e!=null&&(r.callback=e),e=kr(t,r,i),e!==null&&(Fi(e,t,i,n),pu(e,t,i))}};function o0(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Oa(n,i)||!Oa(r,s):!0}function P_(t,e,n){var i=!1,r=Wr,s=e.contextType;return typeof s=="object"&&s!==null?s=Si(s):(r=Qn(e)?gs:Ln.current,i=e.contextTypes,s=(i=i!=null)?So(t,r):Wr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Tc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function a0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Tc.enqueueReplaceState(e,e.state,null)}function Dd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},pp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Si(s):(s=Qn(e)?gs:Ln.current,r.context=So(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Ld(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Tc.enqueueReplaceState(r,r.state,null),Yu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function To(t,e){try{var n="",i=e;do n+=Cy(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function af(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Id(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var nM=typeof WeakMap=="function"?WeakMap:Map;function L_(t,e,n){n=or(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Qu||(Qu=!0,Vd=i),Id(t,e)},n}function D_(t,e,n){n=or(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Id(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Id(t,e),typeof i!="function"&&(Br===null?Br=new Set([this]):Br.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function l0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new nM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=gM.bind(null,t,e,n),e.then(t,t))}function u0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function c0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=or(-1,1),e.tag=2,kr(n,e,1))),n.lanes|=1),t)}var iM=hr.ReactCurrentOwner,qn=!1;function On(t,e,n,i){e.child=t===null?a_(e,null,n,i):wo(e,t.child,n,i)}function f0(t,e,n,i,r){n=n.render;var s=e.ref;return vo(e,r),i=xp(t,e,n,i,s,r),n=yp(),t!==null&&!qn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,dr(t,e,r)):(kt&&n&&ap(e),e.flags|=1,On(t,e,i,r),e.child)}function d0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Pp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,I_(t,e,s,i,r)):(t=yu(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Oa,n(o,i)&&t.ref===e.ref)return dr(t,e,r)}return e.flags|=1,t=Gr(s,i),t.ref=e.ref,t.return=e,e.child=t}function I_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Oa(s,i)&&t.ref===e.ref)if(qn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(qn=!0);else return e.lanes=t.lanes,dr(t,e,r)}return Nd(t,e,n,i,r)}function N_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Dt(co,ri),ri|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Dt(co,ri),ri|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Dt(co,ri),ri|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Dt(co,ri),ri|=i;return On(t,e,r,n),e.child}function U_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Nd(t,e,n,i,r){var s=Qn(n)?gs:Ln.current;return s=So(e,s),vo(e,r),n=xp(t,e,n,i,s,r),i=yp(),t!==null&&!qn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,dr(t,e,r)):(kt&&i&&ap(e),e.flags|=1,On(t,e,n,r),e.child)}function h0(t,e,n,i,r){if(Qn(n)){var s=!0;Hu(e)}else s=!1;if(vo(e,r),e.stateNode===null)vu(t,e),P_(e,n,i),Dd(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=Si(u):(u=Qn(n)?gs:Ln.current,u=So(e,u));var h=n.getDerivedStateFromProps,f=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&a0(e,o,i,u),Er=!1;var c=e.memoizedState;o.state=c,Yu(e,i,o,r),l=e.memoizedState,a!==i||c!==l||Zn.current||Er?(typeof h=="function"&&(Ld(e,n,h,i),l=e.memoizedState),(a=Er||o0(e,n,a,i,c,l,u))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,u_(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:Ri(e.type,a),o.props=u,f=e.pendingProps,c=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Si(l):(l=Qn(n)?gs:Ln.current,l=So(e,l));var m=n.getDerivedStateFromProps;(h=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||c!==l)&&a0(e,o,i,l),Er=!1,c=e.memoizedState,o.state=c,Yu(e,i,o,r);var _=e.memoizedState;a!==f||c!==_||Zn.current||Er?(typeof m=="function"&&(Ld(e,n,m,i),_=e.memoizedState),(u=Er||o0(e,n,u,i,c,_,l)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,_,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,_,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),o.props=i,o.state=_,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&c===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&c===t.memoizedState||(e.flags|=1024),i=!1)}return Ud(t,e,n,i,s,r)}function Ud(t,e,n,i,r,s){U_(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Jm(e,n,!1),dr(t,e,s);i=e.stateNode,iM.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=wo(e,t.child,null,s),e.child=wo(e,null,a,s)):On(t,e,a,s),e.memoizedState=i.state,r&&Jm(e,n,!0),e.child}function F_(t){var e=t.stateNode;e.pendingContext?Qm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Qm(t,e.context,!1),mp(t,e.containerInfo)}function p0(t,e,n,i,r){return Mo(),up(r),e.flags|=256,On(t,e,n,i),e.child}var Fd={dehydrated:null,treeContext:null,retryLane:0};function Od(t){return{baseLanes:t,cachePool:null,transitions:null}}function O_(t,e,n){var i=e.pendingProps,r=Ht.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Dt(Ht,r&1),t===null)return Cd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Rc(o,i,0,null),t=hs(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Od(n),e.memoizedState=Fd,t):wp(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return rM(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Gr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Gr(a,s):(s=hs(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Od(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Fd,i}return s=t.child,t=s.sibling,i=Gr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function wp(t,e){return e=Rc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function yl(t,e,n,i){return i!==null&&up(i),wo(e,t.child,null,n),t=wp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function rM(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=af(Error(ve(422))),yl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Rc({mode:"visible",children:i.children},r,0,null),s=hs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&wo(e,t.child,null,o),e.child.memoizedState=Od(o),e.memoizedState=Fd,s);if(!(e.mode&1))return yl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ve(419)),i=af(s,i,void 0),yl(t,e,o,i)}if(a=(o&t.childLanes)!==0,qn||a){if(i=dn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,fr(t,r),Fi(i,t,r,-1))}return Cp(),i=af(Error(ve(421))),yl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=vM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,ai=zr(r.nextSibling),li=e,kt=!0,Li=null,t!==null&&(mi[gi++]=nr,mi[gi++]=ir,mi[gi++]=vs,nr=t.id,ir=t.overflow,vs=e),e=wp(e,i.children),e.flags|=4096,e)}function m0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Pd(t.return,e,n)}function lf(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function z_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(On(t,e,i.children,n),i=Ht.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&m0(t,n,e);else if(t.tag===19)m0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Dt(Ht,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&qu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),lf(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&qu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}lf(e,!0,n,null,s);break;case"together":lf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function vu(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function dr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),xs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ve(153));if(e.child!==null){for(t=e.child,n=Gr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Gr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function sM(t,e,n){switch(e.tag){case 3:F_(e),Mo();break;case 5:c_(e);break;case 1:Qn(e.type)&&Hu(e);break;case 4:mp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Dt(Wu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Dt(Ht,Ht.current&1),e.flags|=128,null):n&e.child.childLanes?O_(t,e,n):(Dt(Ht,Ht.current&1),t=dr(t,e,n),t!==null?t.sibling:null);Dt(Ht,Ht.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return z_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Dt(Ht,Ht.current),i)break;return null;case 22:case 23:return e.lanes=0,N_(t,e,n)}return dr(t,e,n)}var k_,zd,B_,H_;k_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};zd=function(){};B_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,fs(Xi.current);var s=null;switch(n){case"input":r=od(t,r),i=od(t,i),s=[];break;case"select":r=Wt({},r,{value:void 0}),i=Wt({},i,{value:void 0}),s=[];break;case"textarea":r=ud(t,r),i=ud(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=ku)}fd(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Pa.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Pa.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Nt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};H_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Yo(t,e){if(!kt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Tn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function oM(t,e,n){var i=e.pendingProps;switch(lp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tn(e),null;case 1:return Qn(e.type)&&Bu(),Tn(e),null;case 3:return i=e.stateNode,Eo(),Ft(Zn),Ft(Ln),vp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(_l(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Li!==null&&(Yd(Li),Li=null))),zd(t,e),Tn(e),null;case 5:gp(e);var r=fs(Ga.current);if(n=e.type,t!==null&&e.stateNode!=null)B_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ve(166));return Tn(e),null}if(t=fs(Xi.current),_l(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Vi]=e,i[Ba]=s,t=(e.mode&1)!==0,n){case"dialog":Nt("cancel",i),Nt("close",i);break;case"iframe":case"object":case"embed":Nt("load",i);break;case"video":case"audio":for(r=0;r<ha.length;r++)Nt(ha[r],i);break;case"source":Nt("error",i);break;case"img":case"image":case"link":Nt("error",i),Nt("load",i);break;case"details":Nt("toggle",i);break;case"input":Em(i,s),Nt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Nt("invalid",i);break;case"textarea":Am(i,s),Nt("invalid",i)}fd(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&vl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&vl(i.textContent,a,t),r=["children",""+a]):Pa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Nt("scroll",i)}switch(n){case"input":ul(i),Tm(i,s,!0);break;case"textarea":ul(i),bm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=ku)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=mv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Vi]=e,t[Ba]=i,k_(t,e,!1,!1),e.stateNode=t;e:{switch(o=dd(n,i),n){case"dialog":Nt("cancel",t),Nt("close",t),r=i;break;case"iframe":case"object":case"embed":Nt("load",t),r=i;break;case"video":case"audio":for(r=0;r<ha.length;r++)Nt(ha[r],t);r=i;break;case"source":Nt("error",t),r=i;break;case"img":case"image":case"link":Nt("error",t),Nt("load",t),r=i;break;case"details":Nt("toggle",t),r=i;break;case"input":Em(t,i),r=od(t,i),Nt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Wt({},i,{value:void 0}),Nt("invalid",t);break;case"textarea":Am(t,i),r=ud(t,i),Nt("invalid",t);break;default:r=i}fd(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?_v(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&gv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&La(t,l):typeof l=="number"&&La(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Pa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Nt("scroll",t):l!=null&&qh(t,s,l,o))}switch(n){case"input":ul(t),Tm(t,i,!1);break;case"textarea":ul(t),bm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Vr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?ho(t,!!i.multiple,s,!1):i.defaultValue!=null&&ho(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=ku)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Tn(e),null;case 6:if(t&&e.stateNode!=null)H_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ve(166));if(n=fs(Ga.current),fs(Xi.current),_l(e)){if(i=e.stateNode,n=e.memoizedProps,i[Vi]=e,(s=i.nodeValue!==n)&&(t=li,t!==null))switch(t.tag){case 3:vl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&vl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Vi]=e,e.stateNode=i}return Tn(e),null;case 13:if(Ft(Ht),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(kt&&ai!==null&&e.mode&1&&!(e.flags&128))s_(),Mo(),e.flags|=98560,s=!1;else if(s=_l(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ve(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ve(317));s[Vi]=e}else Mo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Tn(e),s=!1}else Li!==null&&(Yd(Li),Li=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ht.current&1?sn===0&&(sn=3):Cp())),e.updateQueue!==null&&(e.flags|=4),Tn(e),null);case 4:return Eo(),zd(t,e),t===null&&za(e.stateNode.containerInfo),Tn(e),null;case 10:return dp(e.type._context),Tn(e),null;case 17:return Qn(e.type)&&Bu(),Tn(e),null;case 19:if(Ft(Ht),s=e.memoizedState,s===null)return Tn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Yo(s,!1);else{if(sn!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=qu(t),o!==null){for(e.flags|=128,Yo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Dt(Ht,Ht.current&1|2),e.child}t=t.sibling}s.tail!==null&&$t()>Ao&&(e.flags|=128,i=!0,Yo(s,!1),e.lanes=4194304)}else{if(!i)if(t=qu(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Yo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!kt)return Tn(e),null}else 2*$t()-s.renderingStartTime>Ao&&n!==1073741824&&(e.flags|=128,i=!0,Yo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=$t(),e.sibling=null,n=Ht.current,Dt(Ht,i?n&1|2:n&1),e):(Tn(e),null);case 22:case 23:return Rp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ri&1073741824&&(Tn(e),e.subtreeFlags&6&&(e.flags|=8192)):Tn(e),null;case 24:return null;case 25:return null}throw Error(ve(156,e.tag))}function aM(t,e){switch(lp(e),e.tag){case 1:return Qn(e.type)&&Bu(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Eo(),Ft(Zn),Ft(Ln),vp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return gp(e),null;case 13:if(Ft(Ht),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ve(340));Mo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ft(Ht),null;case 4:return Eo(),null;case 10:return dp(e.type._context),null;case 22:case 23:return Rp(),null;case 24:return null;default:return null}}var Sl=!1,Cn=!1,lM=typeof WeakSet=="function"?WeakSet:Set,Fe=null;function uo(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Xt(t,e,i)}else n.current=null}function kd(t,e,n){try{n()}catch(i){Xt(t,e,i)}}var g0=!1;function uM(t,e){if(Md=Fu,t=Yv(),op(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,h=0,f=t,c=null;t:for(;;){for(var m;f!==n||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(m=f.firstChild)!==null;)c=f,f=m;for(;;){if(f===t)break t;if(c===n&&++u===r&&(a=o),c===s&&++h===i&&(l=o),(m=f.nextSibling)!==null)break;f=c,c=f.parentNode}f=m}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(wd={focusedElem:t,selectionRange:n},Fu=!1,Fe=e;Fe!==null;)if(e=Fe,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Fe=t;else for(;Fe!==null;){e=Fe;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var M=_.memoizedProps,v=_.memoizedState,d=e.stateNode,p=d.getSnapshotBeforeUpdate(e.elementType===e.type?M:Ri(e.type,M),v);d.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ve(163))}}catch(y){Xt(e,e.return,y)}if(t=e.sibling,t!==null){t.return=e.return,Fe=t;break}Fe=e.return}return _=g0,g0=!1,_}function Ta(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&kd(e,n,s)}r=r.next}while(r!==i)}}function Ac(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Bd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function G_(t){var e=t.alternate;e!==null&&(t.alternate=null,G_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Vi],delete e[Ba],delete e[Ad],delete e[XS],delete e[YS])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function V_(t){return t.tag===5||t.tag===3||t.tag===4}function v0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||V_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Hd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=ku));else if(i!==4&&(t=t.child,t!==null))for(Hd(t,e,n),t=t.sibling;t!==null;)Hd(t,e,n),t=t.sibling}function Gd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Gd(t,e,n),t=t.sibling;t!==null;)Gd(t,e,n),t=t.sibling}var gn=null,Pi=!1;function mr(t,e,n){for(n=n.child;n!==null;)W_(t,e,n),n=n.sibling}function W_(t,e,n){if(Wi&&typeof Wi.onCommitFiberUnmount=="function")try{Wi.onCommitFiberUnmount(_c,n)}catch{}switch(n.tag){case 5:Cn||uo(n,e);case 6:var i=gn,r=Pi;gn=null,mr(t,e,n),gn=i,Pi=r,gn!==null&&(Pi?(t=gn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):gn.removeChild(n.stateNode));break;case 18:gn!==null&&(Pi?(t=gn,n=n.stateNode,t.nodeType===8?ef(t.parentNode,n):t.nodeType===1&&ef(t,n),Ua(t)):ef(gn,n.stateNode));break;case 4:i=gn,r=Pi,gn=n.stateNode.containerInfo,Pi=!0,mr(t,e,n),gn=i,Pi=r;break;case 0:case 11:case 14:case 15:if(!Cn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&kd(n,e,o),r=r.next}while(r!==i)}mr(t,e,n);break;case 1:if(!Cn&&(uo(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Xt(n,e,a)}mr(t,e,n);break;case 21:mr(t,e,n);break;case 22:n.mode&1?(Cn=(i=Cn)||n.memoizedState!==null,mr(t,e,n),Cn=i):mr(t,e,n);break;default:mr(t,e,n)}}function _0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new lM),e.forEach(function(i){var r=_M.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Ei(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:gn=a.stateNode,Pi=!1;break e;case 3:gn=a.stateNode.containerInfo,Pi=!0;break e;case 4:gn=a.stateNode.containerInfo,Pi=!0;break e}a=a.return}if(gn===null)throw Error(ve(160));W_(s,o,r),gn=null,Pi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Xt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)X_(e,t),e=e.sibling}function X_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Ei(e,t),zi(t),i&4){try{Ta(3,t,t.return),Ac(3,t)}catch(M){Xt(t,t.return,M)}try{Ta(5,t,t.return)}catch(M){Xt(t,t.return,M)}}break;case 1:Ei(e,t),zi(t),i&512&&n!==null&&uo(n,n.return);break;case 5:if(Ei(e,t),zi(t),i&512&&n!==null&&uo(n,n.return),t.flags&32){var r=t.stateNode;try{La(r,"")}catch(M){Xt(t,t.return,M)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&hv(r,s),dd(a,o);var u=dd(a,s);for(o=0;o<l.length;o+=2){var h=l[o],f=l[o+1];h==="style"?_v(r,f):h==="dangerouslySetInnerHTML"?gv(r,f):h==="children"?La(r,f):qh(r,h,f,u)}switch(a){case"input":ad(r,s);break;case"textarea":pv(r,s);break;case"select":var c=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?ho(r,!!s.multiple,m,!1):c!==!!s.multiple&&(s.defaultValue!=null?ho(r,!!s.multiple,s.defaultValue,!0):ho(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ba]=s}catch(M){Xt(t,t.return,M)}}break;case 6:if(Ei(e,t),zi(t),i&4){if(t.stateNode===null)throw Error(ve(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(M){Xt(t,t.return,M)}}break;case 3:if(Ei(e,t),zi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Ua(e.containerInfo)}catch(M){Xt(t,t.return,M)}break;case 4:Ei(e,t),zi(t);break;case 13:Ei(e,t),zi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Ap=$t())),i&4&&_0(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(Cn=(u=Cn)||h,Ei(e,t),Cn=u):Ei(e,t),zi(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!h&&t.mode&1)for(Fe=t,h=t.child;h!==null;){for(f=Fe=h;Fe!==null;){switch(c=Fe,m=c.child,c.tag){case 0:case 11:case 14:case 15:Ta(4,c,c.return);break;case 1:uo(c,c.return);var _=c.stateNode;if(typeof _.componentWillUnmount=="function"){i=c,n=c.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(M){Xt(i,n,M)}}break;case 5:uo(c,c.return);break;case 22:if(c.memoizedState!==null){y0(f);continue}}m!==null?(m.return=c,Fe=m):y0(f)}h=h.sibling}e:for(h=null,f=t;;){if(f.tag===5){if(h===null){h=f;try{r=f.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=vv("display",o))}catch(M){Xt(t,t.return,M)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(M){Xt(t,t.return,M)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Ei(e,t),zi(t),i&4&&_0(t);break;case 21:break;default:Ei(e,t),zi(t)}}function zi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(V_(n)){var i=n;break e}n=n.return}throw Error(ve(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(La(r,""),i.flags&=-33);var s=v0(t);Gd(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=v0(t);Hd(t,a,o);break;default:throw Error(ve(161))}}catch(l){Xt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function cM(t,e,n){Fe=t,Y_(t)}function Y_(t,e,n){for(var i=(t.mode&1)!==0;Fe!==null;){var r=Fe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Sl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Cn;a=Sl;var u=Cn;if(Sl=o,(Cn=l)&&!u)for(Fe=r;Fe!==null;)o=Fe,l=o.child,o.tag===22&&o.memoizedState!==null?S0(r):l!==null?(l.return=o,Fe=l):S0(r);for(;s!==null;)Fe=s,Y_(s),s=s.sibling;Fe=r,Sl=a,Cn=u}x0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Fe=s):x0(t)}}function x0(t){for(;Fe!==null;){var e=Fe;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Cn||Ac(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Cn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Ri(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&i0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}i0(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var h=u.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&Ua(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ve(163))}Cn||e.flags&512&&Bd(e)}catch(c){Xt(e,e.return,c)}}if(e===t){Fe=null;break}if(n=e.sibling,n!==null){n.return=e.return,Fe=n;break}Fe=e.return}}function y0(t){for(;Fe!==null;){var e=Fe;if(e===t){Fe=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Fe=n;break}Fe=e.return}}function S0(t){for(;Fe!==null;){var e=Fe;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Ac(4,e)}catch(l){Xt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Xt(e,r,l)}}var s=e.return;try{Bd(e)}catch(l){Xt(e,s,l)}break;case 5:var o=e.return;try{Bd(e)}catch(l){Xt(e,o,l)}}}catch(l){Xt(e,e.return,l)}if(e===t){Fe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Fe=a;break}Fe=e.return}}var fM=Math.ceil,Zu=hr.ReactCurrentDispatcher,Ep=hr.ReactCurrentOwner,yi=hr.ReactCurrentBatchConfig,xt=0,dn=null,en=null,_n=0,ri=0,co=Zr(0),sn=0,Ya=null,xs=0,bc=0,Tp=0,Aa=null,Yn=null,Ap=0,Ao=1/0,er=null,Qu=!1,Vd=null,Br=null,Ml=!1,Lr=null,Ju=0,ba=0,Wd=null,_u=-1,xu=0;function zn(){return xt&6?$t():_u!==-1?_u:_u=$t()}function Hr(t){return t.mode&1?xt&2&&_n!==0?_n&-_n:$S.transition!==null?(xu===0&&(xu=Pv()),xu):(t=Rt,t!==0||(t=window.event,t=t===void 0?16:Ov(t.type)),t):1}function Fi(t,e,n,i){if(50<ba)throw ba=0,Wd=null,Error(ve(185));tl(t,n,i),(!(xt&2)||t!==dn)&&(t===dn&&(!(xt&2)&&(bc|=n),sn===4&&Rr(t,_n)),Jn(t,i),n===1&&xt===0&&!(e.mode&1)&&(Ao=$t()+500,wc&&Qr()))}function Jn(t,e){var n=t.callbackNode;$y(t,e);var i=Uu(t,t===dn?_n:0);if(i===0)n!==null&&Pm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Pm(n),e===1)t.tag===0?qS(M0.bind(null,t)):n_(M0.bind(null,t)),VS(function(){!(xt&6)&&Qr()}),n=null;else{switch(Lv(i)){case 1:n=Jh;break;case 4:n=Rv;break;case 16:n=Nu;break;case 536870912:n=Cv;break;default:n=Nu}n=ex(n,q_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function q_(t,e){if(_u=-1,xu=0,xt&6)throw Error(ve(327));var n=t.callbackNode;if(_o()&&t.callbackNode!==n)return null;var i=Uu(t,t===dn?_n:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=ju(t,i);else{e=i;var r=xt;xt|=2;var s=K_();(dn!==t||_n!==e)&&(er=null,Ao=$t()+500,ds(t,e));do try{pM();break}catch(a){$_(t,a)}while(!0);fp(),Zu.current=s,xt=r,en!==null?e=0:(dn=null,_n=0,e=sn)}if(e!==0){if(e===2&&(r=vd(t),r!==0&&(i=r,e=Xd(t,r))),e===1)throw n=Ya,ds(t,0),Rr(t,i),Jn(t,$t()),n;if(e===6)Rr(t,i);else{if(r=t.current.alternate,!(i&30)&&!dM(r)&&(e=ju(t,i),e===2&&(s=vd(t),s!==0&&(i=s,e=Xd(t,s))),e===1))throw n=Ya,ds(t,0),Rr(t,i),Jn(t,$t()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ve(345));case 2:ls(t,Yn,er);break;case 3:if(Rr(t,i),(i&130023424)===i&&(e=Ap+500-$t(),10<e)){if(Uu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){zn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Td(ls.bind(null,t,Yn,er),e);break}ls(t,Yn,er);break;case 4:if(Rr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Ui(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=$t()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*fM(i/1960))-i,10<i){t.timeoutHandle=Td(ls.bind(null,t,Yn,er),i);break}ls(t,Yn,er);break;case 5:ls(t,Yn,er);break;default:throw Error(ve(329))}}}return Jn(t,$t()),t.callbackNode===n?q_.bind(null,t):null}function Xd(t,e){var n=Aa;return t.current.memoizedState.isDehydrated&&(ds(t,e).flags|=256),t=ju(t,e),t!==2&&(e=Yn,Yn=n,e!==null&&Yd(e)),t}function Yd(t){Yn===null?Yn=t:Yn.push.apply(Yn,t)}function dM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Oi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Rr(t,e){for(e&=~Tp,e&=~bc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ui(e),i=1<<n;t[n]=-1,e&=~i}}function M0(t){if(xt&6)throw Error(ve(327));_o();var e=Uu(t,0);if(!(e&1))return Jn(t,$t()),null;var n=ju(t,e);if(t.tag!==0&&n===2){var i=vd(t);i!==0&&(e=i,n=Xd(t,i))}if(n===1)throw n=Ya,ds(t,0),Rr(t,e),Jn(t,$t()),n;if(n===6)throw Error(ve(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,ls(t,Yn,er),Jn(t,$t()),null}function bp(t,e){var n=xt;xt|=1;try{return t(e)}finally{xt=n,xt===0&&(Ao=$t()+500,wc&&Qr())}}function ys(t){Lr!==null&&Lr.tag===0&&!(xt&6)&&_o();var e=xt;xt|=1;var n=yi.transition,i=Rt;try{if(yi.transition=null,Rt=1,t)return t()}finally{Rt=i,yi.transition=n,xt=e,!(xt&6)&&Qr()}}function Rp(){ri=co.current,Ft(co)}function ds(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,GS(n)),en!==null)for(n=en.return;n!==null;){var i=n;switch(lp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Bu();break;case 3:Eo(),Ft(Zn),Ft(Ln),vp();break;case 5:gp(i);break;case 4:Eo();break;case 13:Ft(Ht);break;case 19:Ft(Ht);break;case 10:dp(i.type._context);break;case 22:case 23:Rp()}n=n.return}if(dn=t,en=t=Gr(t.current,null),_n=ri=e,sn=0,Ya=null,Tp=bc=xs=0,Yn=Aa=null,cs!==null){for(e=0;e<cs.length;e++)if(n=cs[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}cs=null}return t}function $_(t,e){do{var n=en;try{if(fp(),mu.current=Ku,$u){for(var i=Vt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}$u=!1}if(_s=0,fn=nn=Vt=null,Ea=!1,Va=0,Ep.current=null,n===null||n.return===null){sn=1,Ya=e,en=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=_n,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,h=a,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var c=h.alternate;c?(h.updateQueue=c.updateQueue,h.memoizedState=c.memoizedState,h.lanes=c.lanes):(h.updateQueue=null,h.memoizedState=null)}var m=u0(o);if(m!==null){m.flags&=-257,c0(m,o,a,s,e),m.mode&1&&l0(s,u,e),e=m,l=u;var _=e.updateQueue;if(_===null){var M=new Set;M.add(l),e.updateQueue=M}else _.add(l);break e}else{if(!(e&1)){l0(s,u,e),Cp();break e}l=Error(ve(426))}}else if(kt&&a.mode&1){var v=u0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),c0(v,o,a,s,e),up(To(l,a));break e}}s=l=To(l,a),sn!==4&&(sn=2),Aa===null?Aa=[s]:Aa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=L_(s,l,e);n0(s,d);break e;case 1:a=l;var p=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof p.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Br===null||!Br.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=D_(s,a,e);n0(s,y);break e}}s=s.return}while(s!==null)}Q_(n)}catch(w){e=w,en===n&&n!==null&&(en=n=n.return);continue}break}while(!0)}function K_(){var t=Zu.current;return Zu.current=Ku,t===null?Ku:t}function Cp(){(sn===0||sn===3||sn===2)&&(sn=4),dn===null||!(xs&268435455)&&!(bc&268435455)||Rr(dn,_n)}function ju(t,e){var n=xt;xt|=2;var i=K_();(dn!==t||_n!==e)&&(er=null,ds(t,e));do try{hM();break}catch(r){$_(t,r)}while(!0);if(fp(),xt=n,Zu.current=i,en!==null)throw Error(ve(261));return dn=null,_n=0,sn}function hM(){for(;en!==null;)Z_(en)}function pM(){for(;en!==null&&!ky();)Z_(en)}function Z_(t){var e=j_(t.alternate,t,ri);t.memoizedProps=t.pendingProps,e===null?Q_(t):en=e,Ep.current=null}function Q_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=aM(n,e),n!==null){n.flags&=32767,en=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{sn=6,en=null;return}}else if(n=oM(n,e,ri),n!==null){en=n;return}if(e=e.sibling,e!==null){en=e;return}en=e=t}while(e!==null);sn===0&&(sn=5)}function ls(t,e,n){var i=Rt,r=yi.transition;try{yi.transition=null,Rt=1,mM(t,e,n,i)}finally{yi.transition=r,Rt=i}return null}function mM(t,e,n,i){do _o();while(Lr!==null);if(xt&6)throw Error(ve(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ve(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(Ky(t,s),t===dn&&(en=dn=null,_n=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Ml||(Ml=!0,ex(Nu,function(){return _o(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=yi.transition,yi.transition=null;var o=Rt;Rt=1;var a=xt;xt|=4,Ep.current=null,uM(t,n),X_(n,t),US(wd),Fu=!!Md,wd=Md=null,t.current=n,cM(n),By(),xt=a,Rt=o,yi.transition=s}else t.current=n;if(Ml&&(Ml=!1,Lr=t,Ju=r),s=t.pendingLanes,s===0&&(Br=null),Vy(n.stateNode),Jn(t,$t()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Qu)throw Qu=!1,t=Vd,Vd=null,t;return Ju&1&&t.tag!==0&&_o(),s=t.pendingLanes,s&1?t===Wd?ba++:(ba=0,Wd=t):ba=0,Qr(),null}function _o(){if(Lr!==null){var t=Lv(Ju),e=yi.transition,n=Rt;try{if(yi.transition=null,Rt=16>t?16:t,Lr===null)var i=!1;else{if(t=Lr,Lr=null,Ju=0,xt&6)throw Error(ve(331));var r=xt;for(xt|=4,Fe=t.current;Fe!==null;){var s=Fe,o=s.child;if(Fe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Fe=u;Fe!==null;){var h=Fe;switch(h.tag){case 0:case 11:case 15:Ta(8,h,s)}var f=h.child;if(f!==null)f.return=h,Fe=f;else for(;Fe!==null;){h=Fe;var c=h.sibling,m=h.return;if(G_(h),h===u){Fe=null;break}if(c!==null){c.return=m,Fe=c;break}Fe=m}}}var _=s.alternate;if(_!==null){var M=_.child;if(M!==null){_.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}Fe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Fe=o;else e:for(;Fe!==null;){if(s=Fe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ta(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Fe=d;break e}Fe=s.return}}var p=t.current;for(Fe=p;Fe!==null;){o=Fe;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,Fe=x;else e:for(o=p;Fe!==null;){if(a=Fe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Ac(9,a)}}catch(w){Xt(a,a.return,w)}if(a===o){Fe=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,Fe=y;break e}Fe=a.return}}if(xt=r,Qr(),Wi&&typeof Wi.onPostCommitFiberRoot=="function")try{Wi.onPostCommitFiberRoot(_c,t)}catch{}i=!0}return i}finally{Rt=n,yi.transition=e}}return!1}function w0(t,e,n){e=To(n,e),e=L_(t,e,1),t=kr(t,e,1),e=zn(),t!==null&&(tl(t,1,e),Jn(t,e))}function Xt(t,e,n){if(t.tag===3)w0(t,t,n);else for(;e!==null;){if(e.tag===3){w0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Br===null||!Br.has(i))){t=To(n,t),t=D_(e,t,1),e=kr(e,t,1),t=zn(),e!==null&&(tl(e,1,t),Jn(e,t));break}}e=e.return}}function gM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=zn(),t.pingedLanes|=t.suspendedLanes&n,dn===t&&(_n&n)===n&&(sn===4||sn===3&&(_n&130023424)===_n&&500>$t()-Ap?ds(t,0):Tp|=n),Jn(t,e)}function J_(t,e){e===0&&(t.mode&1?(e=dl,dl<<=1,!(dl&130023424)&&(dl=4194304)):e=1);var n=zn();t=fr(t,e),t!==null&&(tl(t,e,n),Jn(t,n))}function vM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),J_(t,n)}function _M(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ve(314))}i!==null&&i.delete(e),J_(t,n)}var j_;j_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Zn.current)qn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return qn=!1,sM(t,e,n);qn=!!(t.flags&131072)}else qn=!1,kt&&e.flags&1048576&&i_(e,Vu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;vu(t,e),t=e.pendingProps;var r=So(e,Ln.current);vo(e,n),r=xp(null,e,i,t,r,n);var s=yp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Qn(i)?(s=!0,Hu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,pp(e),r.updater=Tc,e.stateNode=r,r._reactInternals=e,Dd(e,i,t,n),e=Ud(null,e,i,!0,s,n)):(e.tag=0,kt&&s&&ap(e),On(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(vu(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=yM(i),t=Ri(i,t),r){case 0:e=Nd(null,e,i,t,n);break e;case 1:e=h0(null,e,i,t,n);break e;case 11:e=f0(null,e,i,t,n);break e;case 14:e=d0(null,e,i,Ri(i.type,t),n);break e}throw Error(ve(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),Nd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),h0(t,e,i,r,n);case 3:e:{if(F_(e),t===null)throw Error(ve(387));i=e.pendingProps,s=e.memoizedState,r=s.element,u_(t,e),Yu(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=To(Error(ve(423)),e),e=p0(t,e,i,n,r);break e}else if(i!==r){r=To(Error(ve(424)),e),e=p0(t,e,i,n,r);break e}else for(ai=zr(e.stateNode.containerInfo.firstChild),li=e,kt=!0,Li=null,n=a_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Mo(),i===r){e=dr(t,e,n);break e}On(t,e,i,n)}e=e.child}return e;case 5:return c_(e),t===null&&Cd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Ed(i,r)?o=null:s!==null&&Ed(i,s)&&(e.flags|=32),U_(t,e),On(t,e,o,n),e.child;case 6:return t===null&&Cd(e),null;case 13:return O_(t,e,n);case 4:return mp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=wo(e,null,i,n):On(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),f0(t,e,i,r,n);case 7:return On(t,e,e.pendingProps,n),e.child;case 8:return On(t,e,e.pendingProps.children,n),e.child;case 12:return On(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Dt(Wu,i._currentValue),i._currentValue=o,s!==null)if(Oi(s.value,o)){if(s.children===r.children&&!Zn.current){e=dr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=or(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var h=u.pending;h===null?l.next=l:(l.next=h.next,h.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Pd(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ve(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Pd(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}On(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,vo(e,n),r=Si(r),i=i(r),e.flags|=1,On(t,e,i,n),e.child;case 14:return i=e.type,r=Ri(i,e.pendingProps),r=Ri(i.type,r),d0(t,e,i,r,n);case 15:return I_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ri(i,r),vu(t,e),e.tag=1,Qn(i)?(t=!0,Hu(e)):t=!1,vo(e,n),P_(e,i,r),Dd(e,i,r,n),Ud(null,e,i,!0,t,n);case 19:return z_(t,e,n);case 22:return N_(t,e,n)}throw Error(ve(156,e.tag))};function ex(t,e){return bv(t,e)}function xM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xi(t,e,n,i){return new xM(t,e,n,i)}function Pp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function yM(t){if(typeof t=="function")return Pp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Kh)return 11;if(t===Zh)return 14}return 2}function Gr(t,e){var n=t.alternate;return n===null?(n=xi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function yu(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Pp(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case eo:return hs(n.children,r,s,e);case $h:o=8,r|=8;break;case nd:return t=xi(12,n,e,r|2),t.elementType=nd,t.lanes=s,t;case id:return t=xi(13,n,e,r),t.elementType=id,t.lanes=s,t;case rd:return t=xi(19,n,e,r),t.elementType=rd,t.lanes=s,t;case cv:return Rc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case lv:o=10;break e;case uv:o=9;break e;case Kh:o=11;break e;case Zh:o=14;break e;case wr:o=16,i=null;break e}throw Error(ve(130,t==null?t:typeof t,""))}return e=xi(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function hs(t,e,n,i){return t=xi(7,t,i,e),t.lanes=n,t}function Rc(t,e,n,i){return t=xi(22,t,i,e),t.elementType=cv,t.lanes=n,t.stateNode={isHidden:!1},t}function uf(t,e,n){return t=xi(6,t,null,e),t.lanes=n,t}function cf(t,e,n){return e=xi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function SM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Vc(0),this.expirationTimes=Vc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Vc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Lp(t,e,n,i,r,s,o,a,l){return t=new SM(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=xi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},pp(s),t}function MM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:js,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function tx(t){if(!t)return Wr;t=t._reactInternals;e:{if(As(t)!==t||t.tag!==1)throw Error(ve(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Qn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ve(171))}if(t.tag===1){var n=t.type;if(Qn(n))return t_(t,n,e)}return e}function nx(t,e,n,i,r,s,o,a,l){return t=Lp(n,i,!0,t,r,s,o,a,l),t.context=tx(null),n=t.current,i=zn(),r=Hr(n),s=or(i,r),s.callback=e??null,kr(n,s,r),t.current.lanes=r,tl(t,r,i),Jn(t,i),t}function Cc(t,e,n,i){var r=e.current,s=zn(),o=Hr(r);return n=tx(n),e.context===null?e.context=n:e.pendingContext=n,e=or(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=kr(r,e,o),t!==null&&(Fi(t,r,o,s),pu(t,r,o)),o}function ec(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function E0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Dp(t,e){E0(t,e),(t=t.alternate)&&E0(t,e)}function wM(){return null}var ix=typeof reportError=="function"?reportError:function(t){console.error(t)};function Ip(t){this._internalRoot=t}Pc.prototype.render=Ip.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ve(409));Cc(t,e,null,null)};Pc.prototype.unmount=Ip.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ys(function(){Cc(null,t,null,null)}),e[cr]=null}};function Pc(t){this._internalRoot=t}Pc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Nv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<br.length&&e!==0&&e<br[n].priority;n++);br.splice(n,0,t),n===0&&Fv(t)}};function Np(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Lc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function T0(){}function EM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=ec(o);s.call(u)}}var o=nx(e,i,t,0,null,!1,!1,"",T0);return t._reactRootContainer=o,t[cr]=o.current,za(t.nodeType===8?t.parentNode:t),ys(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=ec(l);a.call(u)}}var l=Lp(t,0,!1,null,null,!1,!1,"",T0);return t._reactRootContainer=l,t[cr]=l.current,za(t.nodeType===8?t.parentNode:t),ys(function(){Cc(e,l,n,i)}),l}function Dc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=ec(o);a.call(l)}}Cc(e,o,t,r)}else o=EM(n,e,t,r,i);return ec(o)}Dv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=da(e.pendingLanes);n!==0&&(jh(e,n|1),Jn(e,$t()),!(xt&6)&&(Ao=$t()+500,Qr()))}break;case 13:ys(function(){var i=fr(t,1);if(i!==null){var r=zn();Fi(i,t,1,r)}}),Dp(t,1)}};ep=function(t){if(t.tag===13){var e=fr(t,134217728);if(e!==null){var n=zn();Fi(e,t,134217728,n)}Dp(t,134217728)}};Iv=function(t){if(t.tag===13){var e=Hr(t),n=fr(t,e);if(n!==null){var i=zn();Fi(n,t,e,i)}Dp(t,e)}};Nv=function(){return Rt};Uv=function(t,e){var n=Rt;try{return Rt=t,e()}finally{Rt=n}};pd=function(t,e,n){switch(e){case"input":if(ad(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Mc(i);if(!r)throw Error(ve(90));dv(i),ad(i,r)}}}break;case"textarea":pv(t,n);break;case"select":e=n.value,e!=null&&ho(t,!!n.multiple,e,!1)}};Sv=bp;Mv=ys;var TM={usingClientEntryPoint:!1,Events:[il,ro,Mc,xv,yv,bp]},qo={findFiberByHostInstance:us,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},AM={bundleType:qo.bundleType,version:qo.version,rendererPackageName:qo.rendererPackageName,rendererConfig:qo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:hr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Tv(t),t===null?null:t.stateNode},findFiberByHostInstance:qo.findFiberByHostInstance||wM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var wl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!wl.isDisabled&&wl.supportsFiber)try{_c=wl.inject(AM),Wi=wl}catch{}}ci.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=TM;ci.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Np(e))throw Error(ve(200));return MM(t,e,null,n)};ci.createRoot=function(t,e){if(!Np(t))throw Error(ve(299));var n=!1,i="",r=ix;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Lp(t,1,!1,null,null,n,!1,i,r),t[cr]=e.current,za(t.nodeType===8?t.parentNode:t),new Ip(e)};ci.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ve(188)):(t=Object.keys(t).join(","),Error(ve(268,t)));return t=Tv(e),t=t===null?null:t.stateNode,t};ci.flushSync=function(t){return ys(t)};ci.hydrate=function(t,e,n){if(!Lc(e))throw Error(ve(200));return Dc(null,t,e,!0,n)};ci.hydrateRoot=function(t,e,n){if(!Np(t))throw Error(ve(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=ix;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=nx(e,null,t,1,n??null,r,!1,s,o),t[cr]=e.current,za(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Pc(e)};ci.render=function(t,e,n){if(!Lc(e))throw Error(ve(200));return Dc(null,t,e,!1,n)};ci.unmountComponentAtNode=function(t){if(!Lc(t))throw Error(ve(40));return t._reactRootContainer?(ys(function(){Dc(null,null,t,!1,function(){t._reactRootContainer=null,t[cr]=null})}),!0):!1};ci.unstable_batchedUpdates=bp;ci.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Lc(n))throw Error(ve(200));if(t==null||t._reactInternals===void 0)throw Error(ve(38));return Dc(t,e,n,!1,i)};ci.version="18.3.1-next-f1338f8080-20240426";function rx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(rx)}catch(t){console.error(t)}}rx(),rv.exports=ci;var bM=rv.exports,sx,A0=bM;sx=A0.createRoot,A0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Up="187",RM=0,b0=1,CM=2,Su=1,ox=2,pa=3,Ss=0,jn=1,vi=2,ps=0,Ra=1,Xr=2,R0=3,C0=4,PM=5,Qs=100,LM=101,DM=102,IM=103,NM=104,UM=200,FM=201,OM=202,zM=203,ax=204,lx=205,kM=206,BM=207,HM=208,GM=209,VM=210,WM=211,XM=212,YM=213,qM=214,qd=0,$d=1,Kd=2,qa=3,Zd=4,Qd=5,Jd=6,jd=7,ux=0,$M=1,KM=2,ar=0,Fp=1,Op=2,zp=3,Ic=4,kp=5,Bp=6,Hp=7,cx=300,bo=301,$a=302,ff=303,df=304,Ms=1e3,rr=1001,eh=1002,vn=1003,ZM=1004,El=1005,$n=1006,hf=1007,Dr=1008,oi=1009,fx=1010,dx=1011,Ka=1012,Gp=1013,Yi=1014,Di=1015,kn=1016,Vp=1017,Wp=1018,Ro=1020,hx=35902,px=35899,mx=1021,gx=1022,Ii=1023,Yr=1026,Ir=1027,Xp=1028,Yp=1029,ws=1030,qp=1031,$p=1033,Mu=33776,wu=33777,Eu=33778,Tu=33779,th=35840,nh=35841,ih=35842,rh=35843,sh=36196,oh=37492,ah=37496,lh=37488,uh=37489,tc=37490,ch=37491,fh=37808,dh=37809,hh=37810,ph=37811,mh=37812,gh=37813,vh=37814,_h=37815,xh=37816,yh=37817,Sh=37818,Mh=37819,wh=37820,Eh=37821,Th=36492,Ah=36494,bh=36495,Rh=36283,Ch=36284,nc=36285,Ph=36286,QM=3200,Lh=0,JM=1,Cr="",Wn="srgb",ic="srgb-linear",rc="linear",Tt="srgb",pf=7680,jM=519,e1=512,t1=513,n1=514,vx=515,i1=516,r1=517,_x=518,xx=519,yx=35044,Au=35048,P0="300 es",Ni=2e3,Za=2001;function s1(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function sc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function o1(){const t=sc("canvas");return t.style.display="block",t}const L0={};function oc(...t){const e="THREE."+t.shift();console.log(e,...t)}function Sx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function $e(...t){t=Sx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function yt(...t){t=Sx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function bu(...t){const e=t.join(" ");e in L0||(L0[e]=!0,$e(...t))}function a1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const l1={[qd]:qd,[Kd]:Jd,[Zd]:Zd,[qa]:Qd,[$d]:$d,[Jd]:Kd,[jd]:jd,[Qd]:qa};class bs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mf=Math.PI/180,Dh=180/Math.PI;function Rs(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[t&255]+An[t>>8&255]+An[t>>16&255]+An[t>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[n&63|128]+An[n>>8&255]+"-"+An[n>>16&255]+An[n>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function pt(t,e,n){return Math.max(e,Math.min(n,t))}function u1(t,e){return(t%e+e)%e}function gf(t,e,n){return(1-n)*t+n*e}function c1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Nc(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mx(t,e){if(e.constructor===Float32Array)return t;const n=Nc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function wx(t,e){if(e.constructor===Float32Array)return t;const n=Nc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const dm=class dm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=pt(this.x,e.x,n.x),this.y=pt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=pt(this.x,e,n),this.y=pt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dm.prototype.isVector2=!0;let Ge=dm;class Cs{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],u=i[r+1],h=i[r+2],f=i[r+3],c=s[o+0],m=s[o+1],_=s[o+2],M=s[o+3];if(f!==M||l!==c||u!==m||h!==_){let v=l*c+u*m+h*_+f*M;v<0&&(c=-c,m=-m,_=-_,M=-M,v=-v);let d=1-a;if(v<.9995){const p=Math.acos(v),x=Math.sin(p);d=Math.sin(d*p)/x,a=Math.sin(a*p)/x,l=l*d+c*a,u=u*d+m*a,h=h*d+_*a,f=f*d+M*a}else{l=l*d+c*a,u=u*d+m*a,h=h*d+_*a,f=f*d+M*a;const p=1/Math.sqrt(l*l+u*u+h*h+f*f);l*=p,u*=p,h*=p,f*=p}}e[n]=l,e[n+1]=u,e[n+2]=h,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],h=i[r+3],f=s[o],c=s[o+1],m=s[o+2],_=s[o+3];return e[n]=a*_+h*f+l*m-u*c,e[n+1]=l*_+h*c+u*f-a*m,e[n+2]=u*_+h*m+a*c-l*f,e[n+3]=h*_-a*f-l*c-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),h=a(r/2),f=a(s/2),c=l(i/2),m=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=c*h*f+u*m*_,this._y=u*m*f-c*h*_,this._z=u*h*_+c*m*f,this._w=u*h*f-c*m*_;break;case"YXZ":this._x=c*h*f+u*m*_,this._y=u*m*f-c*h*_,this._z=u*h*_-c*m*f,this._w=u*h*f+c*m*_;break;case"ZXY":this._x=c*h*f-u*m*_,this._y=u*m*f+c*h*_,this._z=u*h*_+c*m*f,this._w=u*h*f-c*m*_;break;case"ZYX":this._x=c*h*f-u*m*_,this._y=u*m*f+c*h*_,this._z=u*h*_-c*m*f,this._w=u*h*f+c*m*_;break;case"YZX":this._x=c*h*f+u*m*_,this._y=u*m*f+c*h*_,this._z=u*h*_-c*m*f,this._w=u*h*f-c*m*_;break;case"XZY":this._x=c*h*f-u*m*_,this._y=u*m*f-c*h*_,this._z=u*h*_+c*m*f,this._w=u*h*f+c*m*_;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],u=n[2],h=n[6],f=n[10],c=i+a+f;if(c>0){const m=.5/Math.sqrt(c+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-u)*m,this._z=(o-r)*m}else if(i>a&&i>f){const m=2*Math.sqrt(1+i-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+u)/m}else if(a>f){const m=2*Math.sqrt(1+a-i-f);this._w=(s-u)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+f-i-a);this._w=(o-r)/m,this._x=(s+u)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,u=n._z,h=n._w;return this._x=i*h+o*a+r*u-s*l,this._y=r*h+o*l+s*a-i*u,this._z=s*h+o*u+i*l-r*a,this._w=o*h-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),h=Math.sin(u);l=Math.sin(l*u)/h,n=Math.sin(n*u)/h,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const hm=class hm{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(D0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(D0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),h=2*(a*n-s*r),f=2*(s*i-o*n);return this.x=n+l*u+o*f-a*h,this.y=i+l*h+a*u-s*f,this.z=r+l*f+s*h-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=pt(this.x,e.x,n.x),this.y=pt(this.y,e.y,n.y),this.z=pt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=pt(this.x,e,n),this.y=pt(this.y,e,n),this.z=pt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vf.copy(this).projectOnVector(e),this.sub(vf)}reflect(e){return this.sub(vf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hm.prototype.isVector3=!0;let Y=hm;const vf=new Y,D0=new Cs,pm=class pm{constructor(e,n,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u)}set(e,n,i,r,s,o,a,l,u){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],h=i[4],f=i[7],c=i[2],m=i[5],_=i[8],M=r[0],v=r[3],d=r[6],p=r[1],x=r[4],y=r[7],w=r[2],E=r[5],g=r[8];return s[0]=o*M+a*p+l*w,s[3]=o*v+a*x+l*E,s[6]=o*d+a*y+l*g,s[1]=u*M+h*p+f*w,s[4]=u*v+h*x+f*E,s[7]=u*d+h*y+f*g,s[2]=c*M+m*p+_*w,s[5]=c*v+m*x+_*E,s[8]=c*d+m*y+_*g,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],h=e[8];return n*o*h-n*a*u-i*s*h+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],h=e[8],f=h*o-a*u,c=a*l-h*s,m=u*s-o*l,_=n*f+i*c+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=f*M,e[1]=(r*u-h*i)*M,e[2]=(a*i-r*o)*M,e[3]=c*M,e[4]=(h*n-r*l)*M,e[5]=(r*s-a*n)*M,e[6]=m*M,e[7]=(i*l-u*n)*M,e[8]=(o*n-i*s)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return bu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_f.makeScale(e,n)),this}rotate(e){return bu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_f.makeRotation(-e)),this}translate(e,n){return bu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_f.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pm.prototype.isMatrix3=!0;let Ze=pm;const _f=new Ze,I0=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),N0=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f1(){const t={enabled:!0,workingColorSpace:ic,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Tt&&(r.r=lr(r.r),r.g=lr(r.g),r.b=lr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(r.r=xo(r.r),r.g=xo(r.g),r.b=xo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Cr?rc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[ic]:{primaries:e,whitePoint:i,transfer:rc,toXYZ:I0,fromXYZ:N0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:I0,fromXYZ:N0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}}),t}const dt=f1();function lr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function xo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Is;class d1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Is===void 0&&(Is=sc("canvas")),Is.width=e.width,Is.height=e.height;const r=Is.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Is}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=sc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=lr(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(lr(n[i]/255)*255):n[i]=lr(n[i]);return{data:n,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let h1=0;class Kp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=Rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(xf(r[o].image)):s.push(xf(r[o]))}else s=xf(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function xf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?d1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}let p1=0;const yf=new Y;class Pn extends bs{constructor(e=Pn.DEFAULT_IMAGE,n=Pn.DEFAULT_MAPPING,i=rr,r=rr,s=$n,o=Dr,a=Ii,l=oi,u=Pn.DEFAULT_ANISOTROPY,h=Cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=Rs(),this.name="",this.source=new Kp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yf).x}get height(){return this.source.getSize(yf).y}get depth(){return this.source.getSize(yf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){$e(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){$e(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case eh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case eh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=cx;Pn.DEFAULT_ANISOTROPY=1;const mm=class mm{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],h=l[4],f=l[8],c=l[1],m=l[5],_=l[9],M=l[2],v=l[6],d=l[10];if(Math.abs(h-c)<.01&&Math.abs(f-M)<.01&&Math.abs(_-v)<.01){if(Math.abs(h+c)<.1&&Math.abs(f+M)<.1&&Math.abs(_+v)<.1&&Math.abs(u+m+d-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(u+1)/2,y=(m+1)/2,w=(d+1)/2,E=(h+c)/4,g=(f+M)/4,S=(_+v)/4;return x>y&&x>w?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=E/i,s=g/i):y>w?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=g/s,r=S/s),this.set(i,r,s,n),this}let p=Math.sqrt((v-_)*(v-_)+(f-M)*(f-M)+(c-h)*(c-h));return Math.abs(p)<.001&&(p=1),this.x=(v-_)/p,this.y=(f-M)/p,this.z=(c-h)/p,this.w=Math.acos((u+m+d-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=pt(this.x,e.x,n.x),this.y=pt(this.y,e.y,n.y),this.z=pt(this.z,e.z,n.z),this.w=pt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=pt(this.x,e,n),this.y=pt(this.y,e,n),this.z=pt(this.z,e,n),this.w=pt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mm.prototype.isVector4=!0;let Gt=mm;class m1 extends bs{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Gt(0,0,e,n),this.scissorTest=!1,this.viewport=new Gt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Pn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Kp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends m1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Ex extends Pn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class g1 extends Pn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const gc=class gc{constructor(e,n,i,r,s,o,a,l,u,h,f,c,m,_,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u,h,f,c,m,_,M,v)}set(e,n,i,r,s,o,a,l,u,h,f,c,m,_,M,v){const d=this.elements;return d[0]=e,d[4]=n,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=u,d[6]=h,d[10]=f,d[14]=c,d[3]=m,d[7]=_,d[11]=M,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ns.setFromMatrixColumn(e,0).length(),s=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const c=o*h,m=o*f,_=a*h,M=a*f;n[0]=l*h,n[4]=-l*f,n[8]=u,n[1]=m+_*u,n[5]=c-M*u,n[9]=-a*l,n[2]=M-c*u,n[6]=_+m*u,n[10]=o*l}else if(e.order==="YXZ"){const c=l*h,m=l*f,_=u*h,M=u*f;n[0]=c+M*a,n[4]=_*a-m,n[8]=o*u,n[1]=o*f,n[5]=o*h,n[9]=-a,n[2]=m*a-_,n[6]=M+c*a,n[10]=o*l}else if(e.order==="ZXY"){const c=l*h,m=l*f,_=u*h,M=u*f;n[0]=c-M*a,n[4]=-o*f,n[8]=_+m*a,n[1]=m+_*a,n[5]=o*h,n[9]=M-c*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const c=o*h,m=o*f,_=a*h,M=a*f;n[0]=l*h,n[4]=_*u-m,n[8]=c*u+M,n[1]=l*f,n[5]=M*u+c,n[9]=m*u-_,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const c=o*l,m=o*u,_=a*l,M=a*u;n[0]=l*h,n[4]=M-c*f,n[8]=_*f+m,n[1]=f,n[5]=o*h,n[9]=-a*h,n[2]=-u*h,n[6]=m*f+_,n[10]=c-M*f}else if(e.order==="XZY"){const c=o*l,m=o*u,_=a*l,M=a*u;n[0]=l*h,n[4]=-f,n[8]=u*h,n[1]=c*f+M,n[5]=o*h,n[9]=m*f-_,n[2]=_*f-m,n[6]=a*h,n[10]=M*f+c}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(v1,e,_1)}lookAt(e,n,i){const r=this.elements;return ni.subVectors(e,n),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),gr.crossVectors(i,ni),gr.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),gr.crossVectors(i,ni)),gr.normalize(),Tl.crossVectors(ni,gr),r[0]=gr.x,r[4]=Tl.x,r[8]=ni.x,r[1]=gr.y,r[5]=Tl.y,r[9]=ni.y,r[2]=gr.z,r[6]=Tl.z,r[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],h=i[1],f=i[5],c=i[9],m=i[13],_=i[2],M=i[6],v=i[10],d=i[14],p=i[3],x=i[7],y=i[11],w=i[15],E=r[0],g=r[4],S=r[8],C=r[12],A=r[1],L=r[5],D=r[9],F=r[13],O=r[2],$=r[6],H=r[10],U=r[14],W=r[3],B=r[7],q=r[11],ne=r[15];return s[0]=o*E+a*A+l*O+u*W,s[4]=o*g+a*L+l*$+u*B,s[8]=o*S+a*D+l*H+u*q,s[12]=o*C+a*F+l*U+u*ne,s[1]=h*E+f*A+c*O+m*W,s[5]=h*g+f*L+c*$+m*B,s[9]=h*S+f*D+c*H+m*q,s[13]=h*C+f*F+c*U+m*ne,s[2]=_*E+M*A+v*O+d*W,s[6]=_*g+M*L+v*$+d*B,s[10]=_*S+M*D+v*H+d*q,s[14]=_*C+M*F+v*U+d*ne,s[3]=p*E+x*A+y*O+w*W,s[7]=p*g+x*L+y*$+w*B,s[11]=p*S+x*D+y*H+w*q,s[15]=p*C+x*F+y*U+w*ne,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],h=e[2],f=e[6],c=e[10],m=e[14],_=e[3],M=e[7],v=e[11],d=e[15],p=l*m-u*c,x=a*m-u*f,y=a*c-l*f,w=o*m-u*h,E=o*c-l*h,g=o*f-a*h;return n*(M*p-v*x+d*y)-i*(_*p-v*w+d*E)+r*(_*x-M*w+d*g)-s*(_*y-M*E+v*g)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],h=e[10];return n*(o*h-a*u)-i*(s*h-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],h=e[8],f=e[9],c=e[10],m=e[11],_=e[12],M=e[13],v=e[14],d=e[15],p=n*a-i*o,x=n*l-r*o,y=n*u-s*o,w=i*l-r*a,E=i*u-s*a,g=r*u-s*l,S=h*M-f*_,C=h*v-c*_,A=h*d-m*_,L=f*v-c*M,D=f*d-m*M,F=c*d-m*v,O=p*F-x*D+y*L+w*A-E*C+g*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const $=1/O;return e[0]=(a*F-l*D+u*L)*$,e[1]=(r*D-i*F-s*L)*$,e[2]=(M*g-v*E+d*w)*$,e[3]=(c*E-f*g-m*w)*$,e[4]=(l*A-o*F-u*C)*$,e[5]=(n*F-r*A+s*C)*$,e[6]=(v*y-_*g-d*x)*$,e[7]=(h*g-c*y+m*x)*$,e[8]=(o*D-a*A+u*S)*$,e[9]=(i*A-n*D-s*S)*$,e[10]=(_*E-M*y+d*p)*$,e[11]=(f*y-h*E-m*p)*$,e[12]=(a*C-o*L-l*S)*$,e[13]=(n*L-i*C+r*S)*$,e[14]=(M*x-_*w-v*p)*$,e[15]=(h*w-f*x+c*p)*$,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,h=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,h*a+i,h*l-r*o,0,u*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,u=s+s,h=o+o,f=a+a,c=s*u,m=s*h,_=s*f,M=o*h,v=o*f,d=a*f,p=l*u,x=l*h,y=l*f,w=i.x,E=i.y,g=i.z;return r[0]=(1-(M+d))*w,r[1]=(m+y)*w,r[2]=(_-x)*w,r[3]=0,r[4]=(m-y)*E,r[5]=(1-(c+d))*E,r[6]=(v+p)*E,r[7]=0,r[8]=(_+x)*g,r[9]=(v-p)*g,r[10]=(1-(c+M))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Ns.set(r[0],r[1],r[2]).length();const a=Ns.set(r[4],r[5],r[6]).length(),l=Ns.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ti.copy(this);const u=1/o,h=1/a,f=1/l;return Ti.elements[0]*=u,Ti.elements[1]*=u,Ti.elements[2]*=u,Ti.elements[4]*=h,Ti.elements[5]*=h,Ti.elements[6]*=h,Ti.elements[8]*=f,Ti.elements[9]*=f,Ti.elements[10]*=f,n.setFromRotationMatrix(Ti),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Ni,l=!1){const u=this.elements,h=2*s/(n-e),f=2*s/(i-r),c=(n+e)/(n-e),m=(i+r)/(i-r);let _,M;if(l)_=s/(o-s),M=o*s/(o-s);else if(a===Ni)_=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===Za)_=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=h,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=f,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ni,l=!1){const u=this.elements,h=2/(n-e),f=2/(i-r),c=-(n+e)/(n-e),m=-(i+r)/(i-r);let _,M;if(l)_=1/(o-s),M=o/(o-s);else if(a===Ni)_=-2/(o-s),M=-(o+s)/(o-s);else if(a===Za)_=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=h,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=f,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=_,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};gc.prototype.isMatrix4=!0;let At=gc;const Ns=new Y,Ti=new At,v1=new Y(0,0,0),_1=new Y(1,1,1),gr=new Y,Tl=new Y,ni=new Y,U0=new At,F0=new Cs;class qr{constructor(e=0,n=0,i=0,r=qr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],h=r[9],f=r[2],c=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return U0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(U0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return F0.setFromEuler(this),this.setFromQuaternion(F0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qr.DEFAULT_ORDER="XYZ";class Tx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let x1=0;const O0=new Y,Us=new Cs,Ki=new At,Al=new Y,$o=new Y,y1=new Y,S1=new Cs,z0=new Y(1,0,0),k0=new Y(0,1,0),B0=new Y(0,0,1),H0={type:"added"},M1={type:"removed"},Fs={type:"childadded",child:null},Sf={type:"childremoved",child:null};class tn extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new Y,n=new qr,i=new Cs,r=new Y(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new At},normalMatrix:{value:new Ze}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Us.setFromAxisAngle(e,n),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,n){return Us.setFromAxisAngle(e,n),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(z0,e)}rotateY(e){return this.rotateOnAxis(k0,e)}rotateZ(e){return this.rotateOnAxis(B0,e)}translateOnAxis(e,n){return O0.copy(e).applyQuaternion(this.quaternion),this.position.add(O0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(z0,e)}translateY(e){return this.translateOnAxis(k0,e)}translateZ(e){return this.translateOnAxis(B0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Al.copy(e):Al.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt($o,Al,this.up):Ki.lookAt(Al,$o,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),Us.setFromRotationMatrix(Ki),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(H0),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(M1),Sf.child=e,this.dispatchEvent(Sf),Sf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(H0),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,e,y1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,S1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){const f=l[u];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),h=o(e.images),f=o(e.shapes),c=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),c.length>0&&(i.skeletons=c),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const u in a){const h=a[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}tn.DEFAULT_UP=new Y(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class rn extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const w1={type:"move"};class Mf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const M of e.hand.values()){const v=n.getJointPose(M,i),d=this._getHandJoint(u,M);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const h=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],c=h.position.distanceTo(f.position),m=.02,_=.005;u.inputState.pinching&&c>m+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&c<=m-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Ax={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},bl={h:0,s:0,l:0};function wf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class qe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=dt.workingColorSpace){return this.r=e,this.g=n,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=dt.workingColorSpace){if(e=u1(e,1),n=pt(n,0,1),i=pt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=wf(o,s,e+1/3),this.g=wf(o,s,e),this.b=wf(o,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,n=Wn){function i(s){s!==void 0&&parseFloat(s)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:$e("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Wn){const i=Ax[e.toLowerCase()];return i!==void 0?this.setHex(i,n):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wn){return dt.workingToColorSpace(bn.copy(this),e),Math.round(pt(bn.r*255,0,255))*65536+Math.round(pt(bn.g*255,0,255))*256+Math.round(pt(bn.b*255,0,255))}getHexString(e=Wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=dt.workingColorSpace){dt.workingToColorSpace(bn.copy(this),n);const i=bn.r,r=bn.g,s=bn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const h=(a+o)/2;if(a===o)l=0,u=0;else{const f=o-a;switch(u=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,n=dt.workingColorSpace){return dt.workingToColorSpace(bn.copy(this),n),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Wn){dt.workingToColorSpace(bn.copy(this),e);const n=bn.r,i=bn.g,r=bn.b;return e!==Wn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+n,vr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(vr),e.getHSL(bl);const i=gf(vr.h,bl.h,n),r=gf(vr.s,bl.s,n),s=gf(vr.l,bl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bn=new qe;qe.NAMES=Ax;class Zp{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=n}clone(){return new Zp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bx extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qr,this.environmentIntensity=1,this.environmentRotation=new qr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Ai=new Y,Zi=new Y,Ef=new Y,Qi=new Y,Os=new Y,zs=new Y,G0=new Y,Tf=new Y,Af=new Y,bf=new Y,Rf=new Gt,Cf=new Gt,Pf=new Gt;class _i{constructor(e=new Y,n=new Y,i=new Y){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Ai.subVectors(e,n),r.cross(Ai);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Ai.subVectors(r,n),Zi.subVectors(i,n),Ef.subVectors(e,n);const o=Ai.dot(Ai),a=Ai.dot(Zi),l=Ai.dot(Ef),u=Zi.dot(Zi),h=Zi.dot(Ef),f=o*u-a*a;if(f===0)return s.set(0,0,0),null;const c=1/f,m=(u*l-a*h)*c,_=(o*h-a*l)*c;return s.set(1-m-_,_,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Rf.setScalar(0),Cf.setScalar(0),Pf.setScalar(0),Rf.fromBufferAttribute(e,n),Cf.fromBufferAttribute(e,i),Pf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Rf,s.x),o.addScaledVector(Cf,s.y),o.addScaledVector(Pf,s.z),o}static isFrontFacing(e,n,i,r){return Ai.subVectors(i,n),Zi.subVectors(e,n),Ai.cross(Zi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Ai.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return _i.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return _i.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return _i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Os.subVectors(r,i),zs.subVectors(s,i),Tf.subVectors(e,i);const l=Os.dot(Tf),u=zs.dot(Tf);if(l<=0&&u<=0)return n.copy(i);Af.subVectors(e,r);const h=Os.dot(Af),f=zs.dot(Af);if(h>=0&&f<=h)return n.copy(r);const c=l*f-h*u;if(c<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),n.copy(i).addScaledVector(Os,o);bf.subVectors(e,s);const m=Os.dot(bf),_=zs.dot(bf);if(_>=0&&m<=_)return n.copy(s);const M=m*u-l*_;if(M<=0&&u>=0&&_<=0)return a=u/(u-_),n.copy(i).addScaledVector(zs,a);const v=h*_-m*f;if(v<=0&&f-h>=0&&m-_>=0)return G0.subVectors(s,r),a=(f-h)/(f-h+(m-_)),n.copy(r).addScaledVector(G0,a);const d=1/(v+M+c);return o=M*d,a=c*d,n.copy(i).addScaledVector(Os,o).addScaledVector(zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Jr{constructor(e=new Y(1/0,1/0,1/0),n=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(bi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(bi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=bi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(s,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rl.copy(i.boundingBox)),Rl.applyMatrix4(e.matrixWorld),this.union(Rl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ko),Cl.subVectors(this.max,Ko),ks.subVectors(e.a,Ko),Bs.subVectors(e.b,Ko),Hs.subVectors(e.c,Ko),_r.subVectors(Bs,ks),xr.subVectors(Hs,Bs),ns.subVectors(ks,Hs);let n=[0,-_r.z,_r.y,0,-xr.z,xr.y,0,-ns.z,ns.y,_r.z,0,-_r.x,xr.z,0,-xr.x,ns.z,0,-ns.x,-_r.y,_r.x,0,-xr.y,xr.x,0,-ns.y,ns.x,0];return!Lf(n,ks,Bs,Hs,Cl)||(n=[1,0,0,0,1,0,0,0,1],!Lf(n,ks,Bs,Hs,Cl))?!1:(Pl.crossVectors(_r,xr),n=[Pl.x,Pl.y,Pl.z],Lf(n,ks,Bs,Hs,Cl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ji=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],bi=new Y,Rl=new Jr,ks=new Y,Bs=new Y,Hs=new Y,_r=new Y,xr=new Y,ns=new Y,Ko=new Y,Cl=new Y,Pl=new Y,is=new Y;function Lf(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){is.fromArray(t,s);const a=r.x*Math.abs(is.x)+r.y*Math.abs(is.y)+r.z*Math.abs(is.z),l=e.dot(is),u=n.dot(is),h=i.dot(is);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>a)return!1}return!0}const Jt=new Y,Ll=new Ge;let E1=0;class ei extends bs{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=yx,this.updateRanges=[],this.gpuType=Di,this.version=0,this._normalizationScale=e!==void 0?Nc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ll.fromBufferAttribute(this,n),Ll.applyMatrix3(e),this.setXY(n,Ll.x,Ll.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix3(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix4(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyNormalMatrix(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.transformDirection(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Mx(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):wx(e,this.array)}}class Rx extends ei{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Cx extends ei{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class vt extends ei{constructor(e,n,i){super(new Float32Array(e),n,i)}}const T1=new Jr,Zo=new Y,Df=new Y;class Ps{constructor(e=new Y,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):T1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zo.subVectors(e,this.center);const n=Zo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Zo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Df.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zo.copy(e.center).add(Df)),this.expandByPoint(Zo.copy(e.center).sub(Df))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let A1=0;const hi=new At,If=new tn,Gs=new Y,ii=new Jr,Qo=new Jr,un=new Y;class Kt extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(s1(e)?Cx:Rx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,n,i){return hi.makeTranslation(e,n,i),this.applyMatrix4(hi),this}scale(e,n,i){return hi.makeScale(e,n,i),this.applyMatrix4(hi),this}lookAt(e){return If.lookAt(e),If.updateMatrix(),this.applyMatrix4(If.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];ii.setFromBufferAttribute(s),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const i=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Qo.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(ii.min,Qo.min),ii.expandByPoint(un),un.addVectors(ii.max,Qo.max),ii.expandByPoint(un)):(ii.expandByPoint(Qo.min),ii.expandByPoint(Qo.max))}ii.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)un.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(un));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let u=0,h=a.count;u<h;u++)un.fromBufferAttribute(a,u),l&&(Gs.fromBufferAttribute(e,u),un.add(Gs)),r=Math.max(r,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ei(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new Y,l[C]=new Y;const h=new Y,f=new Y,c=new Y,m=new Ge,_=new Ge,M=new Ge,v=new Y,d=new Y;function p(C,A,L){u[C]=u[A]=u[L]=1,h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,A),c.fromBufferAttribute(i,L),m.fromBufferAttribute(s,C),_.fromBufferAttribute(s,A),M.fromBufferAttribute(s,L),f.sub(h),c.sub(h),_.sub(m),M.sub(m);const D=1/(_.x*M.y-M.x*_.y);isFinite(D)&&(v.copy(f).multiplyScalar(M.y).addScaledVector(c,-_.y).multiplyScalar(D),d.copy(c).multiplyScalar(_.x).addScaledVector(f,-M.x).multiplyScalar(D),a[C].add(v),a[A].add(v),a[L].add(v),l[C].add(d),l[A].add(d),l[L].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,A=x.length;C<A;++C){const L=x[C],D=L.start,F=L.count;for(let O=D,$=D+F;O<$;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const y=new Y,w=new Y,E=new Y,g=new Y;function S(C){E.fromBufferAttribute(r,C),g.copy(E);const A=a[C];y.copy(A),y.sub(E.multiplyScalar(E.dot(A))).normalize(),w.crossVectors(g,A);const D=w.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,A=i.count;C<A;++C)u[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new ei(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let c=0,m=i.count;c<m;c++)i.setXYZ(c,0,0,0);const r=new Y,s=new Y,o=new Y,a=new Y,l=new Y,u=new Y,h=new Y,f=new Y;if(e)for(let c=0,m=e.count;c<m;c+=3){const _=e.getX(c+0),M=e.getX(c+1),v=e.getX(c+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,M),o.fromBufferAttribute(n,v),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),a.add(h),l.add(h),u.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let c=0,m=n.count;c<m;c+=3)r.fromBufferAttribute(n,c+0),s.fromBufferAttribute(n,c+1),o.fromBufferAttribute(n,c+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(c+0,h.x,h.y,h.z),i.setXYZ(c+1,h.x,h.y,h.z),i.setXYZ(c+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)un.fromBufferAttribute(e,n),un.normalize(),e.setXYZ(n,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){const u=a.array,h=a.itemSize,f=a.normalized,c=new u.constructor(l.length*h);let m=0,_=0;for(let M=0,v=l.length;M<v;M++){a.isInterleavedBufferAttribute?m=l[M]*a.data.stride+a.offset:m=l[M]*h;for(let d=0;d<h;d++)c[_++]=u[m++]}return new ei(c,h,f)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Kt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let h=0,f=u.length;h<f;h++){const c=u[h],m=e(c,i);l.push(m)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],h=[];for(let f=0,c=u.length;f<c;f++){const m=u[f];h.push(m.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const h=r[u];this.setAttribute(u,h.clone(n))}const s=e.morphAttributes;for(const u in s){const h=[],f=s[u];for(let c=0,m=f.length;c<m;c++)h.push(f[c].clone(n));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,h=o.length;u<h;u++){const f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class b1{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=yx,this.updateRanges=[],this.version=0,this.uuid=Rs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=V0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=V0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function V0(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=Rs()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const In=new Y;class ac{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Nc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)In.fromBufferAttribute(this,n),In.applyMatrix4(e),this.setXYZ(n,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)In.fromBufferAttribute(this,n),In.applyNormalMatrix(e),this.setXYZ(n,In.x,In.y,In.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)In.fromBufferAttribute(this,n),In.transformDirection(e),this.setXYZ(n,In.x,In.y,In.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){oc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new ei(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ac(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Mx(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):wx(e,this.data.array)}}const Nf=new Y,R1=new Y,C1=new Ze;class Tr{constructor(e=new Y(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Nf.subVectors(i,n).cross(R1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Nf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||C1.getNormalMatrix(e),r=this.coplanarPoint(Nf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let P1=0;class jr extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=Ra,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ax,this.blendDst=lx,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jM,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pf,this.stencilZFail=pf,this.stencilZPass=pf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){$e(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){$e(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Tr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Px extends jr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Vs;const Jo=new Y,Ws=new Y,Xs=new Y,Ys=new Ge,jo=new Ge,Lx=new At,Dl=new Y,ea=new Y,Il=new Y,W0=new Ge,Uf=new Ge,X0=new Ge;class L1 extends tn{constructor(e=new Px){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new Kt;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new b1(n,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new ac(i,3,0,!1)),Vs.setAttribute("uv",new ac(i,2,3,!1))}this.geometry=Vs,this.material=e,this.center=new Ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),Lx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Nl(Dl.set(-.5,-.5,0),Xs,o,Ws,r,s),Nl(ea.set(.5,-.5,0),Xs,o,Ws,r,s),Nl(Il.set(.5,.5,0),Xs,o,Ws,r,s),W0.set(0,0),Uf.set(1,0),X0.set(1,1);let a=e.ray.intersectTriangle(Dl,ea,Il,!1,Jo);if(a===null&&(Nl(ea.set(-.5,.5,0),Xs,o,Ws,r,s),Uf.set(0,1),a=e.ray.intersectTriangle(Dl,Il,ea,!1,Jo),a===null))return;const l=e.ray.origin.distanceTo(Jo);l<e.near||l>e.far||n.push({distance:l,point:Jo.clone(),uv:_i.getInterpolation(Jo,Dl,ea,Il,W0,Uf,X0,new Ge),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function Nl(t,e,n,i,r,s){Ys.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(jo.x=s*Ys.x-r*Ys.y,jo.y=r*Ys.x+s*Ys.y):jo.copy(Ys),t.copy(e),t.x+=jo.x,t.y+=jo.y,t.applyMatrix4(Lx)}const ji=new Y,Ff=new Y,Ul=new Y,Fl=new Y;class Qp{constructor(e=new Y,n=new Y(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=ji.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,n),ji.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Ff.copy(e).add(n).multiplyScalar(.5),Ul.copy(n).sub(e).normalize(),Fl.copy(this.origin).sub(Ff);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Ul),a=Fl.dot(this.direction),l=-Fl.dot(Ul),u=Fl.lengthSq(),h=Math.abs(1-o*o);let f,c,m,_;if(h>0)if(f=o*l-a,c=o*a-l,_=s*h,f>=0)if(c>=-_)if(c<=_){const M=1/h;f*=M,c*=M,m=f*(f+o*c+2*a)+c*(o*f+c+2*l)+u}else c=s,f=Math.max(0,-(o*c+a)),m=-f*f+c*(c+2*l)+u;else c=-s,f=Math.max(0,-(o*c+a)),m=-f*f+c*(c+2*l)+u;else c<=-_?(f=Math.max(0,-(-o*s+a)),c=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+c*(c+2*l)+u):c<=_?(f=0,c=Math.min(Math.max(-s,-l),s),m=c*(c+2*l)+u):(f=Math.max(0,-(o*s+a)),c=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+c*(c+2*l)+u);else c=o>0?-s:s,f=Math.max(0,-(o*c+a)),m=-f*f+c*(c+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ff).addScaledVector(Ul,c),m}intersectSphere(e,n){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);const i=ji.dot(this.direction),r=ji.dot(ji)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const u=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,c=this.origin;return u>=0?(i=(e.min.x-c.x)*u,r=(e.max.x-c.x)*u):(i=(e.max.x-c.x)*u,r=(e.min.x-c.x)*u),h>=0?(s=(e.min.y-c.y)*h,o=(e.max.y-c.y)*h):(s=(e.max.y-c.y)*h,o=(e.min.y-c.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-c.z)*f,l=(e.max.z-c.z)*f):(a=(e.max.z-c.z)*f,l=(e.min.z-c.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,h=a.z,f=e.x-o.x,c=e.y-o.y,m=e.z-o.z,_=n.x-o.x,M=n.y-o.y,v=n.z-o.z,d=i.x-o.x,p=i.y-o.y,x=i.z-o.z,y=Math.abs(l),w=Math.abs(u),E=Math.abs(h);let g,S,C,A,L,D,F,O,$,H,U,W;if(y>=w&&y>=E?(C=l,D=f,$=_,W=d,l>=0?(g=u,S=h,A=c,L=m,F=M,O=v,H=p,U=x):(g=h,S=u,A=m,L=c,F=v,O=M,H=x,U=p)):w>=E?(C=u,D=c,$=M,W=p,u>=0?(g=h,S=l,A=m,L=f,F=v,O=_,H=x,U=d):(g=l,S=h,A=f,L=m,F=_,O=v,H=d,U=x)):(C=h,D=m,$=v,W=x,h>=0?(g=l,S=u,A=f,L=c,F=_,O=M,H=d,U=p):(g=u,S=l,A=c,L=f,F=M,O=_,H=p,U=d)),C===0)return null;const B=g/C,q=S/C,ne=1/C,ae=A-B*D,we=L-q*D,Z=F-B*$,de=O-q*$,pe=H-B*W,me=U-q*W,_e=pe*de-me*Z,De=ae*me-we*pe,Qe=Z*we-de*ae;if(r){if(_e<0||De<0||Qe<0)return null}else if((_e<0||De<0||Qe<0)&&(_e>0||De>0||Qe>0))return null;const Ue=_e+De+Qe;if(Ue===0)return null;const Ke=ne*(_e*D+De*$+Qe*W);return(Ue>0?Ke<0:Ke>0)?null:this.at(Ke/Ue,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Co extends jr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qr,this.combine=ux,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Y0=new At,rs=new Qp,Ol=new Ps,q0=new Y,zl=new Y,kl=new Y,Bl=new Y,Of=new Y,Hl=new Y,$0=new Y,Gl=new Y;class Oe extends tn{constructor(e=new Kt,n=new Co){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Hl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const h=a[l],f=s[l];h!==0&&(Of.fromBufferAttribute(f,e),o?Hl.addScaledVector(Of,h):Hl.addScaledVector(Of.sub(n),h))}n.add(Hl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ol.copy(i.boundingSphere),Ol.applyMatrix4(s),rs.copy(e.ray).recast(e.near),!(Ol.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Ol,q0)===null||rs.origin.distanceToSquared(q0)>(e.far-e.near)**2))&&(Y0.copy(s).invert(),rs.copy(e.ray).applyMatrix4(Y0),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,rs)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,c=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=c.length;_<M;_++){const v=c[_],d=o[v.materialIndex],p=Math.max(v.start,m.start),x=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let y=p,w=x;y<w;y+=3){const E=a.getX(y),g=a.getX(y+1),S=a.getX(y+2);r=Vl(this,d,e,i,u,h,f,E,g,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const _=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let v=_,d=M;v<d;v+=3){const p=a.getX(v),x=a.getX(v+1),y=a.getX(v+2);r=Vl(this,o,e,i,u,h,f,p,x,y),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,M=c.length;_<M;_++){const v=c[_],d=o[v.materialIndex],p=Math.max(v.start,m.start),x=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let y=p,w=x;y<w;y+=3){const E=y,g=y+1,S=y+2;r=Vl(this,d,e,i,u,h,f,E,g,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const _=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let v=_,d=M;v<d;v+=3){const p=v,x=v+1,y=v+2;r=Vl(this,o,e,i,u,h,f,p,x,y),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function D1(t,e,n,i,r,s,o,a){let l;if(e.side===jn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ss,a),l===null)return null;Gl.copy(a),Gl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Gl);return u<n.near||u>n.far?null:{distance:u,point:Gl.clone(),object:t}}function Vl(t,e,n,i,r,s,o,a,l,u){t.getVertexPosition(a,zl),t.getVertexPosition(l,kl),t.getVertexPosition(u,Bl);const h=D1(t,e,n,i,zl,kl,Bl,$0);if(h){const f=new Y;_i.getBarycoord($0,zl,kl,Bl,f),r&&(h.uv=_i.getInterpolatedAttribute(r,a,l,u,f,new Ge)),s&&(h.uv1=_i.getInterpolatedAttribute(s,a,l,u,f,new Ge)),o&&(h.normal=_i.getInterpolatedAttribute(o,a,l,u,f,new Y),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const c={a,b:l,c:u,normal:new Y,materialIndex:0};_i.getNormal(zl,kl,Bl,c.normal),h.face=c,h.barycoord=f}return h}class Jp extends Pn{constructor(e=null,n=1,i=1,r,s,o,a,l,u=vn,h=vn,f,c){super(null,o,a,l,u,h,r,s,f,c),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class K0 extends ei{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qs=new At,Z0=new At,Wl=[],Q0=new Jr,I1=new At,ta=new Oe,na=new Ps;class Xl extends Oe{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new K0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,I1)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Jr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,qs),Q0.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(Q0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,qs),na.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(na)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(i),e.ray.intersectsSphere(na)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,qs),Z0.multiplyMatrices(i,qs),ta.matrixWorld=Z0,ta.raycast(e,Wl);for(let o=0,a=Wl.length;o<a;o++){const l=Wl[o];l.instanceId=s,l.object=this,n.push(l)}Wl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new K0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jp(new Float32Array(r*this.count),r,this.count,Xp,Di));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ss=new Ps,N1=new Ge(.5,.5),Yl=new Y;class Qa{constructor(e=new Tr,n=new Tr,i=new Tr,r=new Tr,s=new Tr,o=new Tr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ni,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],h=s[4],f=s[5],c=s[6],m=s[7],_=s[8],M=s[9],v=s[10],d=s[11],p=s[12],x=s[13],y=s[14],w=s[15];if(r[0].setComponents(u-o,m-h,d-_,w-p).normalize(),r[1].setComponents(u+o,m+h,d+_,w+p).normalize(),r[2].setComponents(u+a,m+f,d+M,w+x).normalize(),r[3].setComponents(u-a,m-f,d-M,w-x).normalize(),i)r[4].setComponents(l,c,v,y).normalize(),r[5].setComponents(u-l,m-c,d-v,w-y).normalize();else if(r[4].setComponents(u-l,m-c,d-v,w-y).normalize(),n===Ni)r[5].setComponents(u+l,m+c,d+v,w+y).normalize();else if(n===Za)r[5].setComponents(l,c,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ss.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);const n=N1.distanceTo(e.center);return ss.radius=.7071067811865476+n,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Yl.x=r.normal.x>0?e.max.x:e.min.x,Yl.y=r.normal.y>0?e.max.y:e.min.y,Yl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const J0=new At;class jp{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];J0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Qa),i[r].setFromProjectionMatrix(J0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Qa),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new jp().copy(this)}}class em extends jr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const lc=new Y,uc=new Y,j0=new At,ia=new Qp,ql=new Ps,zf=new Y,eg=new Y;class Dx extends tn{constructor(e=new Kt,n=new em){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)lc.fromBufferAttribute(n,r-1),uc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=lc.distanceTo(uc);e.setAttribute("lineDistance",new vt(i,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(r),ql.radius+=s,e.ray.intersectsSphere(ql)===!1)return;j0.copy(r).invert(),ia.copy(e.ray).applyMatrix4(j0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,h=i.index,c=i.attributes.position;if(h!==null){const m=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let M=m,v=_-1;M<v;M+=u){const d=h.getX(M),p=h.getX(M+1),x=$l(this,e,ia,l,d,p,M);x&&n.push(x)}if(this.isLineLoop){const M=h.getX(_-1),v=h.getX(m),d=$l(this,e,ia,l,M,v,_-1);d&&n.push(d)}}else{const m=Math.max(0,o.start),_=Math.min(c.count,o.start+o.count);for(let M=m,v=_-1;M<v;M+=u){const d=$l(this,e,ia,l,M,M+1,M);d&&n.push(d)}if(this.isLineLoop){const M=$l(this,e,ia,l,_-1,m,_-1);M&&n.push(M)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function $l(t,e,n,i,r,s,o){const a=t.geometry.attributes.position;if(lc.fromBufferAttribute(a,r),uc.fromBufferAttribute(a,s),n.distanceSqToSegment(lc,uc,zf,eg)>i)return;zf.applyMatrix4(t.matrixWorld);const u=e.ray.origin.distanceTo(zf);if(!(u<e.near||u>e.far))return{distance:u,point:eg.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}const tg=new Y,ng=new Y;class U1 extends Dx{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)tg.fromBufferAttribute(n,r),ng.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+tg.distanceTo(ng);e.setAttribute("lineDistance",new vt(i,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class F1 extends jr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ig=new At,Ih=new Qp,Kl=new Ps,Zl=new Y;class O1 extends tn{constructor(e=new Kt,n=new F1){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(r),Kl.radius+=s,e.ray.intersectsSphere(Kl)===!1)return;ig.copy(r).invert(),Ih.copy(e.ray).applyMatrix4(ig);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,f=i.attributes.position;if(u!==null){const c=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=c,M=m;_<M;_++){const v=u.getX(_);Zl.fromBufferAttribute(f,v),rg(Zl,v,l,r,e,n,this)}}else{const c=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=c,M=m;_<M;_++)Zl.fromBufferAttribute(f,_),rg(Zl,_,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function rg(t,e,n,i,r,s,o){const a=Ih.distanceSqToPoint(t);if(a<n){const l=new Y;Ih.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Ix extends Pn{constructor(e=[],n=bo,i,r,s,o,a,l,u,h){super(e,n,i,r,s,o,a,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Nx extends Pn{constructor(e,n,i,r,s,o,a,l,u){super(e,n,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Po extends Pn{constructor(e,n,i=Yi,r,s,o,a=vn,l=vn,u,h=Yr,f=1){if(h!==Yr&&h!==Ir)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:e,height:n,depth:f};super(c,r,s,o,a,l,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Ux extends Po{constructor(e,n=Yi,i=bo,r,s,o=vn,a=vn,l,u=Yr){const h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,n,i,r,s,o,a,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Fx extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bt extends Kt{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],h=[],f=[];let c=0,m=0;_("z","y","x",-1,-1,i,n,e,o,s,0),_("z","y","x",1,-1,i,n,-e,o,s,1),_("x","z","y",1,1,e,i,n,r,o,2),_("x","z","y",1,-1,e,i,-n,r,o,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(f,2));function _(M,v,d,p,x,y,w,E,g,S,C){const A=y/g,L=w/S,D=y/2,F=w/2,O=E/2,$=g+1,H=S+1;let U=0,W=0;const B=new Y;for(let q=0;q<H;q++){const ne=q*L-F;for(let ae=0;ae<$;ae++){const we=ae*A-D;B[M]=we*p,B[v]=ne*x,B[d]=O,u.push(B.x,B.y,B.z),B[M]=0,B[v]=0,B[d]=E>0?1:-1,h.push(B.x,B.y,B.z),f.push(ae/g),f.push(1-q/S),U+=1}}for(let q=0;q<S;q++)for(let ne=0;ne<g;ne++){const ae=c+ne+$*q,we=c+ne+$*(q+1),Z=c+(ne+1)+$*(q+1),de=c+(ne+1)+$*q;l.push(ae,we,de),l.push(we,Z,de),W+=6}a.addGroup(m,W,C),m+=W,c+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class cc extends Kt{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],h=n/2,f=Math.PI/2*e,c=n,m=2*f+c,_=i*2+s,M=r+1,v=new Y,d=new Y;for(let p=0;p<=_;p++){let x=0,y=0,w=0,E=0;if(p<=i){const C=p/i,A=C*Math.PI/2;y=-h-e*Math.cos(A),w=e*Math.sin(A),E=-e*Math.cos(A),x=C*f}else if(p<=i+s){const C=(p-i)/s;y=-h+C*n,w=e,E=0,x=f+C*c}else{const C=(p-i-s)/i,A=C*Math.PI/2;y=h+e*Math.sin(A),w=e*Math.cos(A),E=e*Math.sin(A),x=f+c+C*f}const g=Math.max(0,Math.min(1,x/m));let S=0;p===0?S=.5/r:p===_&&(S=-.5/r);for(let C=0;C<=r;C++){const A=C/r,L=A*Math.PI*2,D=Math.sin(L),F=Math.cos(L);d.x=-w*F,d.y=y,d.z=w*D,a.push(d.x,d.y,d.z),v.set(-w*F,E,w*D),v.normalize(),l.push(v.x,v.y,v.z),u.push(A+S,g)}if(p>0){const C=(p-1)*M;for(let A=0;A<r;A++){const L=C+A,D=C+A+1,F=p*M+A,O=p*M+A+1;o.push(L,D,F),o.push(D,O,F)}}}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class tm extends Kt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],u=new Y,h=new Ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,c=3;f<=n;f++,c+=3){const m=i+f/n*r;u.x=e*Math.cos(m),u.y=e*Math.sin(m),o.push(u.x,u.y,u.z),a.push(0,0,1),h.x=(o[c]/e+1)/2,h.y=(o[c+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=n;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Xn extends Kt{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const h=[],f=[],c=[],m=[];let _=0;const M=[],v=i/2;let d=0;p(),o===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(m,2));function p(){const y=new Y,w=new Y;let E=0;const g=(n-e)/i;for(let S=0;S<=s;S++){const C=[],A=S/s,L=A*(n-e)+e;for(let D=0;D<=r;D++){const F=D/r,O=F*l+a,$=Math.sin(O),H=Math.cos(O);w.x=L*$,w.y=-A*i+v,w.z=L*H,f.push(w.x,w.y,w.z),y.set($,g,H).normalize(),c.push(y.x,y.y,y.z),m.push(F,1-A),C.push(_++)}M.push(C)}for(let S=0;S<r;S++)for(let C=0;C<s;C++){const A=M[C][S],L=M[C+1][S],D=M[C+1][S+1],F=M[C][S+1];(e>0||C!==0)&&(h.push(A,L,F),E+=3),(n>0||C!==s-1)&&(h.push(L,D,F),E+=3)}u.addGroup(d,E,0),d+=E}function x(y){const w=_,E=new Ge,g=new Y;let S=0;const C=y===!0?e:n,A=y===!0?1:-1;for(let D=1;D<=r;D++)f.push(0,v*A,0),c.push(0,A,0),m.push(.5,.5),_++;const L=_;for(let D=0;D<=r;D++){const O=D/r*l+a,$=Math.cos(O),H=Math.sin(O);g.x=C*H,g.y=v*A,g.z=C*$,f.push(g.x,g.y,g.z),c.push(0,A,0),E.x=$*.5+.5,E.y=H*.5*A+.5,m.push(E.x,E.y),_++}for(let D=0;D<r;D++){const F=w+D,O=L+D;y===!0?h.push(O,O+1,F):h.push(O+1,O,F),S+=3}u.addGroup(d,S,y===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ca extends Xn{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ca(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uc extends Kt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),u(i),h(),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(s.slice(),3)),this.setAttribute("uv",new vt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(p){const x=new Y,y=new Y,w=new Y;for(let E=0;E<n.length;E+=3)m(n[E+0],x),m(n[E+1],y),m(n[E+2],w),l(x,y,w,p)}function l(p,x,y,w){const E=w+1,g=[];for(let S=0;S<=E;S++){g[S]=[];const C=p.clone().lerp(y,S/E),A=x.clone().lerp(y,S/E),L=E-S;for(let D=0;D<=L;D++)D===0&&S===E?g[S][D]=C:g[S][D]=C.clone().lerp(A,D/L)}for(let S=0;S<E;S++)for(let C=0;C<2*(E-S)-1;C++){const A=Math.floor(C/2);C%2===0?(c(g[S][A+1]),c(g[S+1][A]),c(g[S][A])):(c(g[S][A+1]),c(g[S+1][A+1]),c(g[S+1][A]))}}function u(p){const x=new Y;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(p),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function h(){const p=new Y;for(let x=0;x<s.length;x+=3){p.x=s[x+0],p.y=s[x+1],p.z=s[x+2];const y=v(p)/2/Math.PI+.5,w=d(p)/Math.PI+.5;o.push(y,1-w)}_(),f()}function f(){for(let p=0;p<o.length;p+=6){const x=o[p+0],y=o[p+2],w=o[p+4],E=Math.max(x,y,w),g=Math.min(x,y,w);E>.9&&g<.1&&(x<.2&&(o[p+0]+=1),y<.2&&(o[p+2]+=1),w<.2&&(o[p+4]+=1))}}function c(p){s.push(p.x,p.y,p.z)}function m(p,x){const y=p*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function _(){const p=new Y,x=new Y,y=new Y,w=new Y,E=new Ge,g=new Ge,S=new Ge;for(let C=0,A=0;C<s.length;C+=9,A+=6){p.set(s[C+0],s[C+1],s[C+2]),x.set(s[C+3],s[C+4],s[C+5]),y.set(s[C+6],s[C+7],s[C+8]),E.set(o[A+0],o[A+1]),g.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),w.copy(p).add(x).add(y).divideScalar(3);const L=v(w);M(E,A+0,p,L),M(g,A+2,x,L),M(S,A+4,y,L)}}function M(p,x,y,w){w<0&&p.x===1&&(o[x]=p.x-1),y.x===0&&y.z===0&&(o[x]=w/2/Math.PI+.5)}function v(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uc(e.vertices,e.indices,e.radius,e.detail)}}class nm extends Uc{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new nm(e.radius,e.detail)}}class fc extends Uc{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new fc(e.radius,e.detail)}}class Nr extends Kt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,h=l+1,f=e/a,c=n/l,m=[],_=[],M=[],v=[];for(let d=0;d<h;d++){const p=d*c-o;for(let x=0;x<u;x++){const y=x*f-s;_.push(y,-p,0),M.push(0,0,1),v.push(x/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let p=0;p<a;p++){const x=p+u*d,y=p+u*(d+1),w=p+1+u*(d+1),E=p+1+u*d;m.push(x,y,E),m.push(y,w,E)}this.setIndex(m),this.setAttribute("position",new vt(_,3)),this.setAttribute("normal",new vt(M,3)),this.setAttribute("uv",new vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ja extends Kt{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],h=[];let f=e;const c=(n-e)/r,m=new Y,_=new Ge;for(let M=0;M<=r;M++){for(let v=0;v<=i;v++){const d=s+v/i*o;m.x=f*Math.cos(d),m.y=f*Math.sin(d),l.push(m.x,m.y,m.z),u.push(0,0,1),_.x=(m.x/n+1)/2,_.y=(m.y/n+1)/2,h.push(_.x,_.y)}f+=c}for(let M=0;M<r;M++){const v=M*(i+1);for(let d=0;d<i;d++){const p=d+v,x=p,y=p+i+1,w=p+i+2,E=p+1;a.push(x,y,E),a.push(y,w,E)}}this.setIndex(a),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class sr extends Kt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const h=[],f=new Y,c=new Y,m=[],_=[],M=[],v=[];for(let d=0;d<=i;d++){const p=[],x=d/i,y=o+x*a,w=e*Math.cos(y),E=Math.sqrt(e*e-w*w);let g=0;d===0&&o===0?g=.5/n:d===i&&l===Math.PI&&(g=-.5/n);for(let S=0;S<=n;S++){const C=S/n,A=r+C*s;f.x=-E*Math.cos(A),f.y=w,f.z=E*Math.sin(A),_.push(f.x,f.y,f.z),c.copy(f).normalize(),M.push(c.x,c.y,c.z),v.push(C+g,1-x),p.push(u++)}h.push(p)}for(let d=0;d<i;d++)for(let p=0;p<n;p++){const x=h[d][p+1],y=h[d][p],w=h[d+1][p],E=h[d+1][p+1];(d!==0||o>0)&&m.push(x,y,E),(d!==i-1||l<Math.PI)&&m.push(y,w,E)}this.setIndex(m),this.setAttribute("position",new vt(_,3)),this.setAttribute("normal",new vt(M,3)),this.setAttribute("uv",new vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class im extends Kt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],h=[],f=[],c=new Y,m=new Y,_=new Y;for(let M=0;M<=i;M++){const v=o+M/i*a;for(let d=0;d<=r;d++){const p=d/r*s;m.x=(e+n*Math.cos(v))*Math.cos(p),m.y=(e+n*Math.cos(v))*Math.sin(p),m.z=n*Math.sin(v),u.push(m.x,m.y,m.z),c.x=e*Math.cos(p),c.y=e*Math.sin(p),_.subVectors(m,c).normalize(),h.push(_.x,_.y,_.z),f.push(d/r),f.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=r;v++){const d=(r+1)*M+v-1,p=(r+1)*(M-1)+v-1,x=(r+1)*(M-1)+v,y=(r+1)*M+v;l.push(d,p,y),l.push(p,x,y)}this.setIndex(l),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new im(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Lo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(sg(r))r.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(sg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Un(t){const e={};for(let n=0;n<t.length;n++){const i=Lo(t[n]);for(const r in i)e[r]=i[r]}return e}function sg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function z1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Ox(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const ja={clone:Lo,merge:Un};var k1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kn extends jr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k1,this.fragmentShader=B1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lo(e.uniforms),this.uniformsGroups=z1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ge().fromArray(r.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Gt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new At().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class zx extends Kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ft extends jr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class H1 extends jr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=QM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class G1 extends jr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class rm extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class kx extends rm{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const kf=new At,og=new Y,ag=new Y;class Bx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qa,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;og.setFromMatrixPosition(e.matrixWorld),n.position.copy(og),ag.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(ag),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){kf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(kf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Za||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),n.multiply(kf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ql=new Y,Jl=new Cs,ki=new Y;class Hx extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ql,Jl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,Jl,ki.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Ql,Jl,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,Jl,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const yr=new Y,lg=new Ge,ug=new Ge;class si extends Hx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Dh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(mf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dh*2*Math.atan(Math.tan(mf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,n){return this.getViewBounds(e,lg,ug),n.subVectors(ug,lg)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(mf*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class V1 extends Bx{constructor(){super(new si(90,1,.5,500)),this.isPointLightShadow=!0}}class ma extends rm{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new V1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class sm extends Hx{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class W1 extends Bx{constructor(){super(new sm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nh extends rm{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new W1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const $s=-90,Ks=1;class Uh extends tn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new si($s,Ks,e,n);r.layers=this.layers,this.add(r);const s=new si($s,Ks,e,n);s.layers=this.layers,this.add(s);const o=new si($s,Ks,e,n);o.layers=this.layers,this.add(o);const a=new si($s,Ks,e,n);a.layers=this.layers,this.add(a);const l=new si($s,Ks,e,n);l.layers=this.layers,this.add(l);const u=new si($s,Ks,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const u of n)this.remove(u);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Za)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,h]=this.children,f=e.getRenderTarget(),c=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(f,c,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class X1 extends si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Y1{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=q1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function q1(){this._document.hidden===!1&&this.reset()}function cg(t,e,n,i){const r=$1(i);switch(n){case mx:return t*e;case Xp:return t*e/r.components*r.byteLength;case Yp:return t*e/r.components*r.byteLength;case ws:return t*e*2/r.components*r.byteLength;case qp:return t*e*2/r.components*r.byteLength;case gx:return t*e*3/r.components*r.byteLength;case Ii:return t*e*4/r.components*r.byteLength;case $p:return t*e*4/r.components*r.byteLength;case Mu:case wu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Eu:case Tu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case nh:case rh:return Math.max(t,16)*Math.max(e,8)/4;case th:case ih:return Math.max(t,8)*Math.max(e,8)/2;case sh:case oh:case lh:case uh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ah:case tc:case ch:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case hh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case ph:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case vh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case xh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case yh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case wh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Th:case Ah:case bh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Rh:case Ch:return Math.ceil(t/4)*Math.ceil(e/4)*8;case nc:case Ph:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function $1(t){switch(t){case oi:case fx:return{byteLength:1,components:1};case Ka:case dx:case kn:return{byteLength:2,components:1};case Vp:case Wp:return{byteLength:2,components:4};case Yi:case Gp:case Di:return{byteLength:4,components:1};case hx:case px:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Up}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Up);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gx(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function K1(t){const e=new WeakMap;function n(a,l){const u=a.array,h=a.usage,f=u.byteLength,c=t.createBuffer();t.bindBuffer(l,c),t.bufferData(l,u,h),a.onUploadCallback();let m;if(u instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=t.SHORT;else if(u instanceof Uint32Array)m=t.UNSIGNED_INT;else if(u instanceof Int32Array)m=t.INT;else if(u instanceof Int8Array)m=t.BYTE;else if(u instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,u){const h=l.array,f=l.updateRanges;if(t.bindBuffer(u,a),f.length===0)t.bufferSubData(u,0,h);else{f.sort((m,_)=>m.start-_.start);let c=0;for(let m=1;m<f.length;m++){const _=f[c],M=f[m];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++c,f[c]=M)}f.length=c+1;for(let m=0,_=f.length;m<_;m++){const M=f[m];t.bufferSubData(u,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var Z1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q1=`#ifdef USE_ALPHAHASH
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
#endif`,J1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ew=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nw=`#ifdef USE_AOMAP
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
#endif`,iw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rw=`#ifdef USE_BATCHING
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
#endif`,sw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ow=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uw=`#ifdef USE_IRIDESCENCE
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
#endif`,cw=`#ifdef USE_BUMPMAP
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
#endif`,fw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_w=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xw=`#define PI 3.141592653589793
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
} // validated`,yw=`vec3 transformedNormal = objectNormal;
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
#endif`,Sw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ww=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ew=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Aw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bw=`#ifdef USE_ENVMAP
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
#endif`,Rw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cw=`#ifdef USE_ENVMAP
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
#endif`,Pw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lw=`#ifdef USE_ENVMAP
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
#endif`,Dw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fw=`#ifdef USE_GRADIENTMAP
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
}`,Ow=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hw=`#ifdef USE_ENVMAP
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
#endif`,Gw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ww=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yw=`PhysicalMaterial material;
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
#endif`,qw=`uniform sampler2D dfgLUT;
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
}`,$w=`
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
#endif`,Kw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sE=`#if defined( USE_POINTS_UV )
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
#endif`,oE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uE=`#if defined( USE_MORPHCOLORS )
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
#endif`,cE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fE=`#ifdef USE_MORPHTARGETS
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
#endif`,dE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_E=`#ifdef USE_NORMALMAP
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
#endif`,xE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ME=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,EE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,TE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,CE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,PE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,LE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,NE=`float getShadowMask() {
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
}`,UE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,FE=`#ifdef USE_SKINNING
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
#endif`,OE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zE=`#ifdef USE_SKINNING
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
#endif`,kE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,HE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,VE=`#ifdef USE_TRANSMISSION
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
#endif`,WE=`#ifdef USE_TRANSMISSION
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
#endif`,XE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$E=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const KE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZE=`uniform sampler2D t2D;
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
}`,QE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JE=`uniform float backgroundBlurriness;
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
}`,jE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tT=`#include <common>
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
}`,nT=`#if DEPTH_PACKING == 3200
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
}`,iT=`#define DISTANCE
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
}`,rT=`#define DISTANCE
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
}`,sT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aT=`uniform float scale;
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
}`,lT=`uniform vec3 diffuse;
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
}`,uT=`#include <common>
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
}`,cT=`uniform vec3 diffuse;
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
}`,fT=`#define LAMBERT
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
}`,dT=`#define LAMBERT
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
}`,hT=`#define MATCAP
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
}`,pT=`#define MATCAP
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
}`,mT=`#define NORMAL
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
}`,gT=`#define NORMAL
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
}`,vT=`#define PHONG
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
}`,_T=`#define PHONG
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
}`,xT=`#define STANDARD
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
}`,yT=`#define STANDARD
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
}`,ST=`#define TOON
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
}`,MT=`#define TOON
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
}`,wT=`uniform float size;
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
}`,ET=`uniform vec3 diffuse;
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
}`,TT=`#include <common>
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
}`,AT=`uniform vec3 color;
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
}`,bT=`uniform float rotation;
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
}`,RT=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Z1,alphahash_pars_fragment:Q1,alphamap_fragment:J1,alphamap_pars_fragment:j1,alphatest_fragment:ew,alphatest_pars_fragment:tw,aomap_fragment:nw,aomap_pars_fragment:iw,batching_pars_vertex:rw,batching_vertex:sw,begin_vertex:ow,beginnormal_vertex:aw,bsdfs:lw,iridescence_fragment:uw,bumpmap_pars_fragment:cw,clipping_planes_fragment:fw,clipping_planes_pars_fragment:dw,clipping_planes_pars_vertex:hw,clipping_planes_vertex:pw,color_fragment:mw,color_pars_fragment:gw,color_pars_vertex:vw,color_vertex:_w,common:xw,defaultnormal_vertex:yw,displacementmap_pars_vertex:Sw,displacementmap_vertex:Mw,emissivemap_fragment:ww,emissivemap_pars_fragment:Ew,colorspace_fragment:Tw,colorspace_pars_fragment:Aw,envmap_fragment:bw,envmap_common_pars_fragment:Rw,envmap_pars_fragment:Cw,envmap_pars_vertex:Pw,envmap_physical_pars_fragment:Hw,envmap_vertex:Lw,fog_vertex:Dw,fog_pars_vertex:Iw,fog_fragment:Nw,fog_pars_fragment:Uw,gradientmap_pars_fragment:Fw,lightmap_pars_fragment:Ow,lights_lambert_fragment:zw,lights_lambert_pars_fragment:kw,lights_pars_begin:Bw,lights_toon_fragment:Gw,lights_toon_pars_fragment:Vw,lights_phong_fragment:Ww,lights_phong_pars_fragment:Xw,lights_physical_fragment:Yw,lights_physical_pars_fragment:qw,lights_fragment_begin:$w,lights_fragment_maps:Kw,lights_fragment_end:Zw,lightprobes_pars_fragment:Qw,logdepthbuf_fragment:Jw,logdepthbuf_pars_fragment:jw,logdepthbuf_pars_vertex:eE,logdepthbuf_vertex:tE,map_fragment:nE,map_pars_fragment:iE,map_particle_fragment:rE,map_particle_pars_fragment:sE,metalnessmap_fragment:oE,metalnessmap_pars_fragment:aE,morphinstance_vertex:lE,morphcolor_vertex:uE,morphnormal_vertex:cE,morphtarget_pars_vertex:fE,morphtarget_vertex:dE,normal_fragment_begin:hE,normal_fragment_maps:pE,normal_pars_fragment:mE,normal_pars_vertex:gE,normal_vertex:vE,normalmap_pars_fragment:_E,clearcoat_normal_fragment_begin:xE,clearcoat_normal_fragment_maps:yE,clearcoat_pars_fragment:SE,iridescence_pars_fragment:ME,opaque_fragment:wE,packing:EE,premultiplied_alpha_fragment:TE,project_vertex:AE,dithering_fragment:bE,dithering_pars_fragment:RE,roughnessmap_fragment:CE,roughnessmap_pars_fragment:PE,shadowmap_pars_fragment:LE,shadowmap_pars_vertex:DE,shadowmap_vertex:IE,shadowmask_pars_fragment:NE,skinbase_vertex:UE,skinning_pars_vertex:FE,skinning_vertex:OE,skinnormal_vertex:zE,specularmap_fragment:kE,specularmap_pars_fragment:BE,tonemapping_fragment:HE,tonemapping_pars_fragment:GE,transmission_fragment:VE,transmission_pars_fragment:WE,uv_pars_fragment:XE,uv_pars_vertex:YE,uv_vertex:qE,worldpos_vertex:$E,background_vert:KE,background_frag:ZE,backgroundCube_vert:QE,backgroundCube_frag:JE,cube_vert:jE,cube_frag:eT,depth_vert:tT,depth_frag:nT,distance_vert:iT,distance_frag:rT,equirect_vert:sT,equirect_frag:oT,linedashed_vert:aT,linedashed_frag:lT,meshbasic_vert:uT,meshbasic_frag:cT,meshlambert_vert:fT,meshlambert_frag:dT,meshmatcap_vert:hT,meshmatcap_frag:pT,meshnormal_vert:mT,meshnormal_frag:gT,meshphong_vert:vT,meshphong_frag:_T,meshphysical_vert:xT,meshphysical_frag:yT,meshtoon_vert:ST,meshtoon_frag:MT,points_vert:wT,points_frag:ET,shadow_vert:TT,shadow_frag:AT,sprite_vert:bT,sprite_frag:RT},Pe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Gi={basic:{uniforms:Un([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Un([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Un([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Un([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Un([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new qe(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Un([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Un([Pe.points,Pe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Un([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Un([Pe.common,Pe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Un([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Un([Pe.sprite,Pe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Un([Pe.common,Pe.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Un([Pe.lights,Pe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Gi.physical={uniforms:Un([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const jl={r:0,b:0,g:0},CT=new At,Vx=new Ze;Vx.set(-1,0,0,0,1,0,0,0,1);function PT(t,e,n,i,r,s){const o=new qe(0);let a=r===!0?0:1,l,u,h=null,f=0,c=null;function m(p){let x=p.isScene===!0?p.background:null;if(x&&x.isTexture){const y=p.backgroundBlurriness>0;x=e.get(x,y)}return x}function _(p){let x=!1;const y=m(p);y===null?v(o,a):y&&y.isColor&&(v(y,1),x=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function M(p,x){const y=m(x);y&&y.isCubeTexture?(u===void 0&&(u=new Oe(new bt(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Lo(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(CT.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Vx),u.material.toneMapped=dt.getTransfer(y.colorSpace)!==Tt,(h!==y||f!==y.version||c!==t.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,c=t.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Oe(new Nr(2,2),new Kn({name:"BackgroundMaterial",uniforms:Lo(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=dt.getTransfer(y.colorSpace)!==Tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||c!==t.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,c=t.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function v(p,x){p.getRGB(jl,Ox(t)),n.buffers.color.setClear(jl.r,jl.g,jl.b,x,s)}function d(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(p,x=1){o.set(p),a=x,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(p){a=p,v(o,a)},render:_,addToRenderList:M,dispose:d}}function LT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=c(null);let s=r,o=!1;function a(L,D,F,O,$){let H=!1;const U=f(L,O,F,D);s!==U&&(s=U,u(s.object)),H=m(L,O,F,$),H&&_(L,O,F,$),$!==null&&e.update($,t.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(L,D,F,O),$!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return t.createVertexArray()}function u(L){return t.bindVertexArray(L)}function h(L){return t.deleteVertexArray(L)}function f(L,D,F,O){const $=O.wireframe===!0;let H=i[D.id];H===void 0&&(H={},i[D.id]=H);const U=L.isInstancedMesh===!0?L.id:0;let W=H[U];W===void 0&&(W={},H[U]=W);let B=W[F.id];B===void 0&&(B={},W[F.id]=B);let q=B[$];return q===void 0&&(q=c(l()),B[$]=q),q}function c(L){const D=[],F=[],O=[];for(let $=0;$<n;$++)D[$]=0,F[$]=0,O[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:O,object:L,attributes:{},index:null}}function m(L,D,F,O){const $=s.attributes,H=D.attributes;let U=0;const W=F.getAttributes();for(const B in W)if(W[B].location>=0){const ne=$[B];let ae=H[B];if(ae===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor)),ne===void 0||ne.attribute!==ae||ae&&ne.data!==ae.data)return!0;U++}return s.attributesNum!==U||s.index!==O}function _(L,D,F,O){const $={},H=D.attributes;let U=0;const W=F.getAttributes();for(const B in W)if(W[B].location>=0){let ne=H[B];ne===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor));const ae={};ae.attribute=ne,ne&&ne.data&&(ae.data=ne.data),$[B]=ae,U++}s.attributes=$,s.attributesNum=U,s.index=O}function M(){const L=s.newAttributes;for(let D=0,F=L.length;D<F;D++)L[D]=0}function v(L){d(L,0)}function d(L,D){const F=s.newAttributes,O=s.enabledAttributes,$=s.attributeDivisors;F[L]=1,O[L]===0&&(t.enableVertexAttribArray(L),O[L]=1),$[L]!==D&&(t.vertexAttribDivisor(L,D),$[L]=D)}function p(){const L=s.newAttributes,D=s.enabledAttributes;for(let F=0,O=D.length;F<O;F++)D[F]!==L[F]&&(t.disableVertexAttribArray(F),D[F]=0)}function x(L,D,F,O,$,H,U){U===!0?t.vertexAttribIPointer(L,D,F,$,H):t.vertexAttribPointer(L,D,F,O,$,H)}function y(L,D,F,O){M();const $=O.attributes,H=F.getAttributes(),U=D.defaultAttributeValues;for(const W in H){const B=H[W];if(B.location>=0){let q=$[W];if(q===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){const ne=q.normalized,ae=q.itemSize,we=e.get(q);if(we===void 0)continue;const Z=we.buffer,de=we.type,pe=we.bytesPerElement,me=de===t.INT||de===t.UNSIGNED_INT||q.gpuType===Gp;if(q.isInterleavedBufferAttribute){const _e=q.data,De=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Qe=q.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Ue=0;Ue<B.locationSize;Ue++)d(B.location+Ue,_e.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ue=0;Ue<B.locationSize;Ue++)v(B.location+Ue);t.bindBuffer(t.ARRAY_BUFFER,Z);for(let Ue=0;Ue<B.locationSize;Ue++)x(B.location+Ue,ae/B.locationSize,de,ne,De*pe,(Qe+ae/B.locationSize*Ue)*pe,me)}else{if(q.isInstancedBufferAttribute){for(let _e=0;_e<B.locationSize;_e++)d(B.location+_e,q.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let _e=0;_e<B.locationSize;_e++)v(B.location+_e);t.bindBuffer(t.ARRAY_BUFFER,Z);for(let _e=0;_e<B.locationSize;_e++)x(B.location+_e,ae/B.locationSize,de,ne,ae*pe,ae/B.locationSize*_e*pe,me)}}else if(U!==void 0){const ne=U[W];if(ne!==void 0)switch(ne.length){case 2:t.vertexAttrib2fv(B.location,ne);break;case 3:t.vertexAttrib3fv(B.location,ne);break;case 4:t.vertexAttrib4fv(B.location,ne);break;default:t.vertexAttrib1fv(B.location,ne)}}}}p()}function w(){C();for(const L in i){const D=i[L];for(const F in D){const O=D[F];for(const $ in O){const H=O[$];for(const U in H)h(H[U].object),delete H[U];delete O[$]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;const D=i[L.id];for(const F in D){const O=D[F];for(const $ in O){const H=O[$];for(const U in H)h(H[U].object),delete H[U];delete O[$]}}delete i[L.id]}function g(L){for(const D in i){const F=i[D];for(const O in F){const $=F[O];if($[L.id]===void 0)continue;const H=$[L.id];for(const U in H)h(H[U].object),delete H[U];delete $[L.id]}}}function S(L){for(const D in i){const F=i[D],O=L.isInstancedMesh===!0?L.id:0,$=F[O];if($!==void 0){for(const H in $){const U=$[H];for(const W in U)h(U[W].object),delete U[W];delete $[H]}delete F[O],Object.keys(F).length===0&&delete i[D]}}}function C(){A(),o=!0,s!==r&&(s=r,u(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:v,disableUnusedAttributes:p}}function DT(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function o(l,u,h){h!==0&&(t.drawArraysInstanced(i,l,u,h),n.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let c=0;for(let m=0;m<h;m++)c+=u[m];n.update(c,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function IT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(g){return!(g!==Ii&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){const S=g===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==oi&&g!==Di&&!S&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const h=l(u);h!==u&&($e("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&f===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),p=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:p,maxVaryings:x,maxFragmentUniforms:y,maxSamples:w,samples:E}}function NT(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Tr,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){const m=f.length!==0||c||i!==0||r;return r=c,i=f.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,c){n=h(f,c,0)},this.setState=function(f,c,m){const _=f.clippingPlanes,M=f.clipIntersection,v=f.clipShadows,d=t.get(f);if(!r||_===null||_.length===0||s&&!v)s?h(null):u();else{const p=s?0:i,x=p*4;let y=d.clippingState||null;l.value=y,y=h(_,c,x,m);for(let w=0;w!==x;++w)y[w]=n[w];d.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=p}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,c,m,_){const M=f!==null?f.length:0;let v=null;if(M!==0){if(v=l.value,_!==!0||v===null){const d=m+M*4,p=c.matrixWorldInverse;a.getNormalMatrix(p),(v===null||v.length<d)&&(v=new Float32Array(d));for(let x=0,y=m;x!==M;++x,y+=4)o.copy(f[x]).applyMatrix4(p,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class om extends Bn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ix(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bt(5,5,5),s=new Kn({name:"CubemapFromEquirect",uniforms:Lo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jn,blending:ps});s.uniforms.tEquirect.value=n;const o=new Oe(r,s),a=n.minFilter;return n.minFilter===Dr&&(n.minFilter=$n),new Uh(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const fg=256,UT=3,FT=20,Wx=256,Xx=16,OT=3,zT=new Y,kT=new qe;class dc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Uh(1,10,null),this._boxMesh=new Oe(new bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=zT}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,c=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(kT));const v=new Uh(i,r,h);return v.position.copy(a),v.update(l,e),l.autoClear=f,l.autoClearColor=c,l.autoClearDepth=m,l.autoClearStencil=_,e.background=M,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(fg,c1(e))}_fromTexture(e,n){e.mapping===bo||e.mapping===$a?this._setSize(e.image.length===0?fg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=dg(e,!1,!1),i=Math.log2(e)-UT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=dg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===bo||e.mapping===$a?(this._cubemapMaterial===null&&(this._cubemapMaterial=pg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=BT(),this._integrationMaterial=HT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Xx);for(let o=0;o<=i;o++){const a=dc.lodToRoughness(o,i);if(o>i-OT)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(Wx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=GT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function dg(t,e,n){return new om(t,{minFilter:Dr,generateMipmaps:e,type:kn,colorSpace:ic,depthBuffer:n})}function sl(t,e,n){return new Kn({name:t,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:n,side:jn,blending:ps,depthTest:!1,depthWrite:!1})}function BT(){return sl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wx}u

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
	`)}function HT(){return sl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xx}},`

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
	`)}function GT(){return sl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${FT}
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
	`)}function hg(){return sl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pg(){return sl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function VT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(c,m=!1){return c==null?null:m?o(c):s(c)}function s(c){if(c&&c.isTexture){const m=c.mapping;if(m===ff||m===df)if(e.has(c)){const _=e.get(c).texture;return a(_,c.mapping)}else{const _=c.image;if(_&&_.height>0){const M=new om(_.height);return M.fromEquirectangularTexture(t,c),e.set(c,M),c.addEventListener("dispose",u),a(M.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){const m=c.mapping,_=m===ff||m===df,M=m===bo||m===$a;if(_||M){let v=n.get(c);const d=v!==void 0?v.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return i===null&&(i=new dc(t)),v=_?i.fromEquirectangular(c,v):i.fromCubemap(c,v),v.texture.pmremVersion=c.pmremVersion,n.set(c,v),v.texture;if(v!==void 0)return v.texture;{const p=c.image;return _&&p&&p.height>0||M&&p&&l(p)?(i===null&&(i=new dc(t)),v=_?i.fromEquirectangular(c):i.fromCubemap(c),v.texture.pmremVersion=c.pmremVersion,n.set(c,v),c.addEventListener("dispose",h),v.texture):null}}}return c}function a(c,m){return m===ff?c.mapping=bo:m===df&&(c.mapping=$a),c}function l(c){let m=0;const _=6;for(let M=0;M<_;M++)c[M]!==void 0&&m++;return m===_}function u(c){const m=c.target;m.removeEventListener("dispose",u);const _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function h(c){const m=c.target;m.removeEventListener("dispose",h);const _=n.get(m);_!==void 0&&(n.delete(m),_.dispose())}function f(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function WT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&bu("WebGLRenderer: "+i+" extension not supported."),r}}}function XT(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const v in _.attributes)e.remove(_.attributes[v]);_.removeEventListener("dispose",a),delete r[_.id],o.unregister(_);const M=s.get(_);M&&(e.remove(M),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function u(_,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),n.memory.geometries++),M}function h(_){const M=_.attributes;for(const v in M)e.update(M[v],t.ARRAY_BUFFER)}function f(_){const M=_.index,v=_.attributes.position;let d=0;if(v===void 0)return;const p=M!==null?M.array.length:v.array.length/3-1,x=v.count>=65535?Cx:Rx,y=new x(Math.ceil(p/3)*6,1),w=y.array;if(M!==null){const g=M.array;d=M.version;for(let S=0,C=0;S<p;S+=3){const A=g[S+0],L=g[S+1],D=g[S+2];w[C++]=A,w[C++]=L,w[C++]=L,w[C++]=D,w[C++]=D,w[C++]=A}}else{d=v.version;for(let g=0,S=0;g<p;g+=3){const C=g+0,A=g+1,L=g+2;w[S++]=C,w[S++]=A,w[S++]=A,w[S++]=L,w[S++]=L,w[S++]=C}}y.version=d;const E=s.get(_);E&&e.remove(E),s.set(_,y)}function c(_){const M=s.get(_);if(M){const v=_.index;v!==null&&M.version<v.version&&f(_)}else f(_);return s.get(_)}function m(){for(const _ in r){const M=r[_].deref();M!==void 0&&l(M)}}return{get:u,update:h,getWireframeAttribute:c,dispose:m}}function YT(t,e,n){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,c){t.drawElements(i,c,s,f*o),n.update(c,i,1)}function u(f,c,m){m!==0&&(t.drawElementsInstanced(i,c,s,f*o,m),n.update(c,i,m))}function h(f,c,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,s,f,0,m);let M=0;for(let v=0;v<m;v++)M+=c[v];n.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function qT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:yt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function $T(t,e,n){const i=new WeakMap,r=new Gt;function s(o,a,l){const u=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let c=i.get(a);if(c===void 0||c.count!==f){let A=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",A)};var m=A;c!==void 0&&c.texture.dispose();const _=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;_===!0&&(y=1),M===!0&&(y=2),v===!0&&(y=3);let w=a.attributes.position.count*y,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const g=new Float32Array(w*E*4*f),S=new Ex(g,w,E,f);S.type=Di,S.needsUpdate=!0;const C=y*4;for(let L=0;L<f;L++){const D=d[L],F=p[L],O=x[L],$=w*E*4*L;for(let H=0;H<D.count;H++){const U=H*C;_===!0&&(r.fromBufferAttribute(D,H),g[$+U+0]=r.x,g[$+U+1]=r.y,g[$+U+2]=r.z,g[$+U+3]=0),M===!0&&(r.fromBufferAttribute(F,H),g[$+U+4]=r.x,g[$+U+5]=r.y,g[$+U+6]=r.z,g[$+U+7]=0),v===!0&&(r.fromBufferAttribute(O,H),g[$+U+8]=r.x,g[$+U+9]=r.y,g[$+U+10]=r.z,g[$+U+11]=O.itemSize===4?r.w:1)}}c={count:f,texture:S,size:new Ge(w,E)},i.set(a,c),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let _=0;for(let v=0;v<u.length;v++)_+=u[v];const M=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",M),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",c.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",c.size)}return{update:s}}function KT(t,e,n,i,r){let s=new WeakMap;function o(u){const h=r.render.frame,f=u.geometry,c=e.get(u,f);if(s.get(c)!==h&&(e.update(c),s.set(c,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==h&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,h))),u.isSkinnedMesh){const m=u.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return c}function a(){s=new WeakMap}function l(u){const h=u.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:a}}const ZT={[Fp]:"LINEAR_TONE_MAPPING",[Op]:"REINHARD_TONE_MAPPING",[zp]:"CINEON_TONE_MAPPING",[Ic]:"ACES_FILMIC_TONE_MAPPING",[Bp]:"AGX_TONE_MAPPING",[Hp]:"NEUTRAL_TONE_MAPPING",[kp]:"CUSTOM_TONE_MAPPING"};function QT(t,e,n,i,r,s){const o=new Bn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const h=new Kt;h.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new vt([0,2,0,0,2,0],2));const f=new zx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Oe(h,f),m=new sm(-1,1,1,-1,0,1);let _=null,M=null,v=!1,d,p=null,x=[],y=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let g=0;g<x.length;g++){const S=x[g];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){x=w,y=x.length>0&&x[0].isRenderPass===!0;const E=o.width,g=o.height;x.length>0&&a===null&&(a=new Bn(E,g,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(E,g,{type:kn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new Po(E,g),s===!0&&(u.format=Ir,u.type=Ro)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<x.length;C++){const A=x[C];A.setSize&&A.setSize(E,g),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(u)}},this.begin=function(w,E){if(v||w.toneMapping===ar&&x.length===0)return!1;if(p=E,E!==null){const g=E.width,S=E.height;(o.width!==g||o.height!==S)&&this.setSize(g,S)}return y===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=ar,!0},this.hasRenderPass=function(){return y},this.end=function(w,E){w.toneMapping=d,v=!0;let g=o,S=a;for(let C=0;C<x.length;C++){const A=x[C];A.enabled!==!1&&(A.render(w,S,g,E),A.needsSwap!==!1&&(g=S,S=S===a?l:a))}if(_!==w.outputColorSpace||M!==w.toneMapping){_=w.outputColorSpace,M=w.toneMapping,f.defines={},dt.getTransfer(_)===Tt&&(f.defines.SRGB_TRANSFER="");const C=ZT[M];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(p),w.render(c,m),p=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}const Yx=new Pn,qx=new Po(1,1),$x=new Ux(1),Kx=new Ex,Zx=new g1,Qx=new Ix,mg=[],gg=[],vg=new Float32Array(16),_g=new Float32Array(9),xg=new Float32Array(4);function Fo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=mg[r];if(s===void 0&&(s=new Float32Array(r),mg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function on(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function an(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Fc(t,e){let n=gg[e];n===void 0&&(n=new Int32Array(e),gg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function JT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function jT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(on(n,e))return;t.uniform2fv(this.addr,e),an(n,e)}}function eA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(on(n,e))return;t.uniform3fv(this.addr,e),an(n,e)}}function tA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(on(n,e))return;t.uniform4fv(this.addr,e),an(n,e)}}function nA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(on(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),an(n,e)}else{if(on(n,i))return;xg.set(i),t.uniformMatrix2fv(this.addr,!1,xg),an(n,i)}}function iA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(on(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),an(n,e)}else{if(on(n,i))return;_g.set(i),t.uniformMatrix3fv(this.addr,!1,_g),an(n,i)}}function rA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(on(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),an(n,e)}else{if(on(n,i))return;vg.set(i),t.uniformMatrix4fv(this.addr,!1,vg),an(n,i)}}function sA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function oA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(on(n,e))return;t.uniform2iv(this.addr,e),an(n,e)}}function aA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(on(n,e))return;t.uniform3iv(this.addr,e),an(n,e)}}function lA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(on(n,e))return;t.uniform4iv(this.addr,e),an(n,e)}}function uA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function cA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(on(n,e))return;t.uniform2uiv(this.addr,e),an(n,e)}}function fA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(on(n,e))return;t.uniform3uiv(this.addr,e),an(n,e)}}function dA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(on(n,e))return;t.uniform4uiv(this.addr,e),an(n,e)}}function Oc(t){return t.version===0&&(t.compareFunction=xx,t.needsUpdate=!0),t}function hA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Oc(qx):s=Yx,n.setTexture2D(e||s,r)}function pA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Zx,r)}function mA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Oc($x):s=Qx,n.setTextureCube(e||s,r)}function gA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Kx,r)}function vA(t){switch(t){case 5126:return JT;case 35664:return jT;case 35665:return eA;case 35666:return tA;case 35674:return nA;case 35675:return iA;case 35676:return rA;case 5124:case 35670:return sA;case 35667:case 35671:return oA;case 35668:case 35672:return aA;case 35669:case 35673:return lA;case 5125:return uA;case 36294:return cA;case 36295:return fA;case 36296:return dA;case 35678:case 36198:case 36298:case 36306:case 35682:return hA;case 35679:case 36299:case 36307:return pA;case 35680:case 36300:case 36308:case 36293:return mA;case 36289:case 36303:case 36311:case 36292:return gA}}function _A(t,e){t.uniform1fv(this.addr,e)}function xA(t,e){const n=Fo(e,this.size,2);t.uniform2fv(this.addr,n)}function yA(t,e){const n=Fo(e,this.size,3);t.uniform3fv(this.addr,n)}function SA(t,e){const n=Fo(e,this.size,4);t.uniform4fv(this.addr,n)}function MA(t,e){const n=Fo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function wA(t,e){const n=Fo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function EA(t,e){const n=Fo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function TA(t,e){t.uniform1iv(this.addr,e)}function AA(t,e){t.uniform2iv(this.addr,e)}function bA(t,e){t.uniform3iv(this.addr,e)}function RA(t,e){t.uniform4iv(this.addr,e)}function CA(t,e){t.uniform1uiv(this.addr,e)}function PA(t,e){t.uniform2uiv(this.addr,e)}function LA(t,e){t.uniform3uiv(this.addr,e)}function DA(t,e){t.uniform4uiv(this.addr,e)}function IA(t,e,n){const i=this.cache,r=e.length,s=Fc(n,r);on(i,s)||(t.uniform1iv(this.addr,s),an(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=Oc(qx):o=Yx;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function NA(t,e,n){const i=this.cache,r=e.length,s=Fc(n,r);on(i,s)||(t.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||Zx,s[o])}function UA(t,e,n){const i=this.cache,r=e.length,s=Fc(n,r);on(i,s)||(t.uniform1iv(this.addr,s),an(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=Oc($x):o=Qx;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function FA(t,e,n){const i=this.cache,r=e.length,s=Fc(n,r);on(i,s)||(t.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||Kx,s[o])}function OA(t){switch(t){case 5126:return _A;case 35664:return xA;case 35665:return yA;case 35666:return SA;case 35674:return MA;case 35675:return wA;case 35676:return EA;case 5124:case 35670:return TA;case 35667:case 35671:return AA;case 35668:case 35672:return bA;case 35669:case 35673:return RA;case 5125:return CA;case 36294:return PA;case 36295:return LA;case 36296:return DA;case 35678:case 36198:case 36298:case 36306:case 35682:return IA;case 35679:case 36299:case 36307:return NA;case 35680:case 36300:case 36308:case 36293:return UA;case 36289:case 36303:case 36311:case 36292:return FA}}class zA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=vA(n.type)}}class kA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=OA(n.type)}}class BA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Bf=/(\w+)(\])?(\[|\.)?/g;function yg(t,e){t.seq.push(e),t.map[e.id]=e}function HA(t,e,n){const i=t.name,r=i.length;for(Bf.lastIndex=0;;){const s=Bf.exec(i),o=Bf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){yg(n,u===void 0?new zA(a,t,e):new kA(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new BA(a),yg(n,f)),n=f}}}class Ru{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);HA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function Sg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const GA=37297;let VA=0;function WA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Mg=new Ze;function XA(t){dt._getMatrix(Mg,dt.workingColorSpace,t);const e=`mat3( ${Mg.elements.map(n=>n.toFixed(4))} )`;switch(dt.getTransfer(t)){case rc:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function wg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+WA(t.getShaderSource(e),a)}else return s}function YA(t,e){const n=XA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const qA={[Fp]:"Linear",[Op]:"Reinhard",[zp]:"Cineon",[Ic]:"ACESFilmic",[Bp]:"AgX",[Hp]:"Neutral",[kp]:"Custom"};function $A(t,e){const n=qA[e];return n===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const eu=new Y;function KA(){dt.getLuminanceCoefficients(eu);const t=eu.x.toFixed(4),e=eu.y.toFixed(4),n=eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function QA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function JA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function ga(t){return t!==""}function Eg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const jA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(t){return t.replace(jA,eb)}function eb(t,e){const n=tt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fh(n)}const tb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ag(t){return t.replace(tb,nb)}function nb(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function bg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const ib={[Su]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function rb(t){return ib[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const sb={[$a]:"ENVMAP_MODE_REFRACTION"};function ob(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":sb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ab={[ux]:"ENVMAP_BLENDING_MULTIPLY",[$M]:"ENVMAP_BLENDING_MIX",[KM]:"ENVMAP_BLENDING_ADD"};function lb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":ab[t.combine]||"ENVMAP_BLENDING_NONE"}function ub(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=rb(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ob(n),f=lb(n),c=ZA(n),m=QA(s),_=r.createProgram();let M,v,d=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(ga).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(ga).join(`
`),v.length>0&&(v+=`
`)):(M=[bg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),v=[bg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ar?"#define TONE_MAPPING":"",n.toneMapping!==ar?tt.tonemapping_pars_fragment:"",n.toneMapping!==ar?$A("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,YA("linearToOutputTexel",n.outputColorSpace),KA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ga).join(`
`)),o=Fh(o),o=Eg(o,n),o=Tg(o,n),a=Fh(a),a=Eg(a,n),a=Tg(a,n),o=Ag(o),a=Ag(a),n.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",n.glslVersion===P0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===P0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const p=d+M+o,x=d+v+a,y=Sg(r,r.VERTEX_SHADER,p),w=Sg(r,r.FRAGMENT_SHADER,x);r.attachShader(_,y),r.attachShader(_,w),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function E(A){if(t.debug.checkShaderErrors){const L=r.getProgramInfoLog(_)||"",D=r.getShaderInfoLog(y)||"",F=r.getShaderInfoLog(w)||"",O=L.trim(),$=D.trim(),H=F.trim();let U=!0,W=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,_,y,w);else{const B=wg(r,y,"vertex"),q=wg(r,w,"fragment");yt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+B+`
`+q)}else O!==""?$e("WebGLProgram: Program Info Log:",O):($===""||H==="")&&(W=!1);W&&(A.diagnostics={runnable:U,programLog:O,vertexShader:{log:$,prefix:M},fragmentShader:{log:H,prefix:v}})}r.deleteShader(y),r.deleteShader(w),g=new Ru(r,_),S=JA(r,_)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(_,GA)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=VA++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=w,this}let cb=0;class fb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new db(e),n.set(e,i)),i}}class db{constructor(e){this.id=cb++,this.code=e,this.usedTimes=0}}function hb(t){return t===ws||t===tc||t===nc}function pb(t,e,n,i,r,s){const o=new Tx,a=new fb,l=new Set,u=[],h=new Map,f=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,S,C,A,L,D){const F=A.fog,O=L.geometry,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,U=e.get(g.envMap||$,H),W=c[g.type];let B=i.precision;g.precision!==null&&(B=i.getMaxPrecision(g.precision),B!==g.precision&&$e("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));const q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ne=q!==void 0?q.length:0;let ae=0;O.morphAttributes.position!==void 0&&(ae=1),O.morphAttributes.normal!==void 0&&(ae=2),O.morphAttributes.color!==void 0&&(ae=3);let we,Z,de,pe;if(W){const Se=Gi[W];we=Se.vertexShader,Z=Se.fragmentShader}else{we=g.vertexShader,Z=g.fragmentShader;const Se=a.getVertexShaderStage(g),Ye=a.getFragmentShaderStage(g);a.update(g,Se,Ye),de=Se.id,pe=Ye.id}const me=t.getRenderTarget(),_e=t.state.buffers.depth.getReversed(),De=L.isInstancedMesh===!0,Qe=L.isBatchedMesh===!0,Ue=!!g.map,Ke=!!g.matcap,Xe=!!U,Ae=Xe&&U.isPMREMTexture===!0,nt=!!g.aoMap,Et=!!g.lightMap,Je=!!g.bumpMap&&g.wireframe===!1,rt=!!g.normalMap,Ot=!!g.displacementMap,St=!!g.emissiveMap,lt=!!g.metalnessMap,It=!!g.roughnessMap,zt=g.anisotropy>0,X=g.clearcoat>0,st=g.diffuseRoughness>0,et=g.dispersion>0,ht=g.retroreflectivity>0,xe=g.iridescence>0,mt=g.sheen>0,Me=g.transmission>0,Ve=zt&&!!g.anisotropyMap,P=X&&!!g.clearcoatMap,T=X&&!!g.clearcoatNormalMap,R=X&&!!g.clearcoatRoughnessMap,V=st&&!!g.diffuseRoughnessMap,k=xe&&!!g.iridescenceMap,re=xe&&!!g.iridescenceThicknessMap,oe=mt&&!!g.sheenColorMap,I=mt&&!!g.sheenRoughnessMap,K=!!g.specularMap,le=!!g.specularColorMap,N=!!g.specularIntensityMap,ee=Me&&!!g.transmissionMap,j=Me&&!!g.thicknessMap,z=!!g.gradientMap,Q=!!g.alphaMap,ie=g.alphaTest>0,ue=!!g.alphaHash,ye=!!g.extensions;let fe=ar;g.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(fe=t.toneMapping);const Re=Ae?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,We={shaderID:W,shaderType:g.type,shaderName:g.name,vertexShader:we,fragmentShader:Z,defines:g.defines,customVertexShaderID:de,customFragmentShaderID:pe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:Qe,batchingColor:Qe&&L._colorsTexture!==null,instancing:De,instancingColor:De&&L.instanceColor!==null,instancingMorph:De&&L.morphTexture!==null,outputColorSpace:me===null?t.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ue,matcap:Ke,envMap:Xe,envMapMode:Xe&&U.mapping,envMapPMREM:Ae,envMapMaxLod:Ae?Re.length-1:null,envMapSize:Ae?Re[0].width:null,aoMap:nt,lightMap:Et,bumpMap:Je,normalMap:rt,displacementMap:Ot,emissiveMap:St,normalMapObjectSpace:rt&&g.normalMapType===JM,normalMapTangentSpace:rt&&g.normalMapType===Lh,packedNormalMap:rt&&g.normalMapType===Lh&&hb(g.normalMap.format),metalnessMap:lt,roughnessMap:It,anisotropy:zt,anisotropyMap:Ve,clearcoat:X,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:R,diffuseRoughness:st,diffuseRoughnessMap:V,dispersion:et,retroreflection:ht,iridescence:xe,iridescenceMap:k,iridescenceThicknessMap:re,sheen:mt,sheenColorMap:oe,sheenRoughnessMap:I,specularMap:K,specularColorMap:le,specularIntensityMap:N,transmission:Me,transmissionMap:ee,thicknessMap:j,gradientMap:z,opaque:g.transparent===!1&&g.blending===Ra&&g.alphaToCoverage===!1,alphaMap:Q,alphaTest:ie,alphaHash:ue,combine:g.combine,mapUv:Ue&&m(g.map.channel),aoMapUv:nt&&m(g.aoMap.channel),lightMapUv:Et&&m(g.lightMap.channel),bumpMapUv:Je&&m(g.bumpMap.channel),normalMapUv:rt&&m(g.normalMap.channel),displacementMapUv:Ot&&m(g.displacementMap.channel),emissiveMapUv:St&&m(g.emissiveMap.channel),metalnessMapUv:lt&&m(g.metalnessMap.channel),roughnessMapUv:It&&m(g.roughnessMap.channel),anisotropyMapUv:Ve&&m(g.anisotropyMap.channel),clearcoatMapUv:P&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:k&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:re&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:I&&m(g.sheenRoughnessMap.channel),specularMapUv:K&&m(g.specularMap.channel),specularColorMapUv:le&&m(g.specularColorMap.channel),specularIntensityMapUv:N&&m(g.specularIntensityMap.channel),transmissionMapUv:ee&&m(g.transmissionMap.channel),thicknessMapUv:j&&m(g.thicknessMap.channel),alphaMapUv:Q&&m(g.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(rt||zt),vertexNormals:!!O.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Ue||Q),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||O.attributes.normal===void 0&&rt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ae,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ue&&g.map.isVideoTexture===!0&&dt.getTransfer(g.map.colorSpace)===Tt,decodeVideoTextureEmissive:St&&g.emissiveMap.isVideoTexture===!0&&dt.getTransfer(g.emissiveMap.colorSpace)===Tt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===vi,flipSided:g.side===jn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ye&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&g.extensions.multiDraw===!0||Qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function M(g){const S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(const C in g.defines)S.push(C),S.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(v(S,g),d(S,g),S.push(t.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function v(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function d(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function p(g){const S=c[g.type];let C;if(S){const A=Gi[S];C=ja.clone(A.uniforms)}else C=g.uniforms;return C}function x(g,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new ub(t,S,g,r),u.push(C),h.set(S,C)),C}function y(g){if(--g.usedTimes===0){const S=u.indexOf(g);u[S]=u[u.length-1],u.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){a.remove(g)}function E(){a.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:p,acquireProgram:x,releaseProgram:y,releaseShaderCache:w,programs:u,dispose:E}}function mb(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function gb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Rg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Cg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(c){let m=0;return c.isInstancedMesh&&(m+=2),c.isSkinnedMesh&&(m+=1),m}function a(c,m,_,M,v,d){let p=t[e];return p===void 0?(p={id:c.id,object:c,geometry:m,material:_,materialVariant:o(c),groupOrder:M,renderOrder:c.renderOrder,z:v,group:d},t[e]=p):(p.id=c.id,p.object=c,p.geometry=m,p.material=_,p.materialVariant=o(c),p.groupOrder=M,p.renderOrder=c.renderOrder,p.z=v,p.group=d),e++,p}function l(c,m,_,M,v,d,p){p.reversedDepth===!0&&(v=-v);const x=a(c,m,_,M,v,d);_.transmission>0?i.push(x):_.transparent===!0?r.push(x):n.push(x)}function u(c,m,_,M,v,d){const p=a(c,m,_,M,v,d);_.transmission>0?i.unshift(p):_.transparent===!0?r.unshift(p):n.unshift(p)}function h(c,m){n.length>1&&n.sort(c||gb),i.length>1&&i.sort(m||Rg),r.length>1&&r.sort(m||Rg)}function f(){for(let c=e,m=t.length;c<m;c++){const _=t[c];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:f,sort:h}}function vb(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Cg,t.set(i,[o])):r>=s.length?(o=new Cg,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function _b(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new Y,color:new qe};break;case"SpotLight":n={position:new Y,direction:new Y,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Y,color:new qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Y,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":n={color:new qe,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return t[e.id]=n,n}}}function xb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let yb=0;function Sb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Mb(t){const e=new _b,n=xb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new Y);const r=new Y,s=new At,o=new At;function a(u){let h=0,f=0,c=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let m=0,_=0,M=0,v=0,d=0,p=0,x=0,y=0,w=0,E=0,g=0,S=0,C=0,A=0;u.sort(Sb);for(let D=0,F=u.length;D<F;D++){const O=u[D],$=O.color,H=O.intensity,U=O.distance;let W=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===ws?W=O.shadow.map.texture:W=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=$.r*H,f+=$.g*H,c+=$.b*H;else if(O.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(O.sh.coefficients[B],H);A++}else if(O.isSunLight){const B=e.get(O);if(B.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const q=O.shadow,ne=n.get(O);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[_]=ne,i.sunShadowMap[_]=W;const ae=q.getViewportCount();for(let we=0;we<ae;we++)i.sunShadowMatrix[M+we]=q.getMatrix(we),i.sunShadowCascade[M+we]=q._cascadeData[we];M+=ae,_++}i.sun[m]=B,m++}else if(O.isDirectionalLight){const B=e.get(O);if(B.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const q=O.shadow,ne=n.get(O);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,i.directionalShadow[v]=ne,i.directionalShadowMap[v]=W,i.directionalShadowMatrix[v]=O.shadow.matrix,w++}i.directional[v]=B,v++}else if(O.isSpotLight){const B=e.get(O);B.position.setFromMatrixPosition(O.matrixWorld),B.color.copy($).multiplyScalar(H),B.distance=U,B.coneCos=Math.cos(O.angle),B.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),B.decay=O.decay,i.spot[p]=B;const q=O.shadow;if(O.map&&(i.spotLightMap[S]=O.map,S++,q.updateMatrices(O),O.castShadow&&C++),i.spotLightMatrix[p]=q.matrix,O.castShadow){const ne=n.get(O);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,i.spotShadow[p]=ne,i.spotShadowMap[p]=W,g++}p++}else if(O.isRectAreaLight){const B=e.get(O);B.color.copy($).multiplyScalar(H),B.halfWidth.set(O.width*.5,0,0),B.halfHeight.set(0,O.height*.5,0),i.rectArea[x]=B,x++}else if(O.isPointLight){const B=e.get(O);if(B.color.copy(O.color).multiplyScalar(O.intensity),B.distance=O.distance,B.decay=O.decay,O.castShadow){const q=O.shadow,ne=n.get(O);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,ne.shadowCameraNear=q.camera.near,ne.shadowCameraFar=q.camera.far,i.pointShadow[d]=ne,i.pointShadowMap[d]=W,i.pointShadowMatrix[d]=O.shadow.matrix,E++}i.point[d]=B,d++}else if(O.isHemisphereLight){const B=e.get(O);B.skyColor.copy(O.color).multiplyScalar(H),B.groundColor.copy(O.groundColor).multiplyScalar(H),i.hemi[y]=B,y++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=c;const L=i.hash;(L.sunLength!==m||L.directionalLength!==v||L.pointLength!==d||L.spotLength!==p||L.rectAreaLength!==x||L.hemiLength!==y||L.numSunShadows!==_||L.numDirectionalShadows!==w||L.numPointShadows!==E||L.numSpotShadows!==g||L.numSpotMaps!==S||L.numLightProbes!==A)&&(i.sun.length=m,i.directional.length=v,i.spot.length=p,i.rectArea.length=x,i.point.length=d,i.hemi.length=y,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,L.sunLength=m,L.directionalLength=v,L.pointLength=d,L.spotLength=p,L.rectAreaLength=x,L.hemiLength=y,L.numSunShadows=_,L.numDirectionalShadows=w,L.numPointShadows=E,L.numSpotShadows=g,L.numSpotMaps=S,L.numLightProbes=A,i.version=yb++)}function l(u,h){let f=0,c=0,m=0,_=0,M=0,v=0;const d=h.matrixWorldInverse;for(let p=0,x=u.length;p<x;p++){const y=u[p];if(y.isSunLight){const w=i.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(d),f++}else if(y.isDirectionalLight){const w=i.directional[c];w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),c++}else if(y.isSpotLight){const w=i.spot[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),_++}else if(y.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(d),o.identity(),s.copy(y.matrixWorld),s.premultiply(d),o.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),M++}else if(y.isPointLight){const w=i.point[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(d),m++}else if(y.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function Pg(t){const e=new Mb(t),n=[],i=[],r=[];function s(f){h.camera=f,n.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):n.push(f)}function a(f){i.push(f)}function l(){e.setup(n),r.sort((f,c)=>f.priority-c.priority||f.id-c.id)}function u(f){e.setupView(n,f)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function wb(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Pg(t),e.set(r,[a])):s>=o.length?(a=new Pg(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const Eb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tb=`uniform sampler2D shadow_pass;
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
}`,Ab=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],bb=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Lg=new At,ra=new Y,Hf=new Y;function Rb(t,e,n){let i=new Qa;const r=new Ge,s=new Ge,o=new Gt,a=new H1,l=new G1,u={},h=n.maxTextureSize,f={[Ss]:jn,[jn]:Ss,[vi]:vi},c=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Eb,fragmentShader:Tb}),m=c.clone();m.defines.HORIZONTAL_PASS=1;const _=new Kt;_.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Oe(_,c),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let d=this.type;this.render=function(E,g,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===ox&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Su);const C=t.getRenderTarget(),A=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),D=t.state;D.setBlending(ps),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const F=d!==this.type;F&&g.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach($=>$.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,$=E.length;O<$;O++){const H=E[O],U=H.shadow;if(U===void 0){$e("WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const W=U.getFrameExtents();r.multiply(W),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/W.x),r.x=s.x*W.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/W.y),r.y=s.y*W.y,U.mapSize.y=s.y));const B=t.state.buffers.depth.getReversed();if(U.camera._reversedDepth=B,U.map===null||F===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===pa){if(H.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Bn(r.x,r.y,{format:ws,type:kn,minFilter:$n,magFilter:$n,generateMipmaps:!1}),U.map.texture.name=H.name+".shadowMap",U.map.depthTexture=new Po(r.x,r.y,Di),U.map.depthTexture.name=H.name+".shadowMapDepth",U.map.depthTexture.format=Yr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=vn,U.map.depthTexture.magFilter=vn}else H.isPointLight?(U.map=new om(r.x),U.map.depthTexture=new Ux(r.x,Yi)):(U.map=new Bn(r.x,r.y),U.map.depthTexture=new Po(r.x,r.y,Yi)),U.map.depthTexture.name=H.name+".shadowMap",U.map.depthTexture.format=Yr,this.type===Su?(U.map.depthTexture.compareFunction=B?_x:vx,U.map.depthTexture.minFilter=$n,U.map.depthTexture.magFilter=$n):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=vn,U.map.depthTexture.magFilter=vn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);const q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();H.isPointLight!==!0&&U.updateMatrices(H,S);const ne=U.camera.layers.mask&4294967294?U.camera.layers:S.layers;for(let ae=0;ae<q;ae++){const we=U.getCamera(ae);if(H.isPointLight){const Z=U.camera,de=U.matrix,pe=H.distance||Z.far;pe!==Z.far&&(Z.far=pe,Z.updateProjectionMatrix()),ra.setFromMatrixPosition(H.matrixWorld),Z.position.copy(ra),Hf.copy(Z.position),Hf.add(Ab[ae]),Z.up.copy(bb[ae]),Z.lookAt(Hf),Z.updateMatrixWorld(),de.makeTranslation(-ra.x,-ra.y,-ra.z),Lg.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Lg,Z.coordinateSystem,Z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)t.setRenderTarget(U.map,ae),t.clear();else{ae===0&&(t.setRenderTarget(U.map),t.clear());const Z=U.getViewport(ae);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),D.viewport(o)}i=U.getFrustum(ae),y(g,S,we,H,ne,this.type)}U.isPointLightShadow!==!0&&this.type===pa&&p(U,S),U.needsUpdate=!1}d=this.type,v.needsUpdate=!1,t.setRenderTarget(C,A,L)};function p(E,g){const S=e.update(M);c.defines.VSM_SAMPLES!==E.blurSamples&&(c.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,c.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new Bn(r.x,r.y,{format:ws,type:kn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),c.uniforms.shadow_pass.value=E.map.depthTexture,c.uniforms.resolution.value.set(E.map.width,E.map.height),c.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(g,null,S,c,M,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(g,null,S,m,M,null)}function x(E,g,S,C){let A=null;const L=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:a,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const D=A.uuid,F=g.uuid;let O=u[D];O===void 0&&(O={},u[D]=O);let $=O[F];$===void 0&&($=A.clone(),O[F]=$,g.addEventListener("dispose",w)),A=$}if(A.visible=g.visible,A.wireframe=g.wireframe,C===pa?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:f[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const D=t.properties.get(A);D.light=S}return A}function y(E,g,S,C,A,L){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===pa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const O=e.update(E),$=E.material;if(Array.isArray($)){const H=O.groups;for(let U=0,W=H.length;U<W;U++){const B=H[U],q=$[B.materialIndex];if(q&&q.visible){const ne=x(E,q,C,L);E.onBeforeShadow(t,E,g,S,O,ne,B),t.renderBufferDirect(S,null,O,ne,E,B),E.onAfterShadow(t,E,g,S,O,ne,B)}}}else if($.visible){const H=x(E,$,C,L);E.onBeforeShadow(t,E,g,S,O,H,null),t.renderBufferDirect(S,null,O,H,E,null),E.onAfterShadow(t,E,g,S,O,H,null)}}const F=E.children;for(let O=0,$=F.length;O<$;O++)y(F[O],g,S,C,A,L)}function w(E){E.target.removeEventListener("dispose",w);for(const S in u){const C=u[S],A=E.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Cb(t,e){function n(){let N=!1;const ee=new Gt;let j=null;const z=new Gt(0,0,0,0);return{setMask:function(Q){j!==Q&&!N&&(t.colorMask(Q,Q,Q,Q),j=Q)},setLocked:function(Q){N=Q},setClear:function(Q,ie,ue,ye,fe){fe===!0&&(Q*=ye,ie*=ye,ue*=ye),ee.set(Q,ie,ue,ye),z.equals(ee)===!1&&(t.clearColor(Q,ie,ue,ye),z.copy(ee))},reset:function(){N=!1,j=null,z.set(-1,0,0,0)}}}function i(){let N=!1,ee=!1,j=null,z=null,Q=null;return{setReversed:function(ie){if(ee!==ie){const ue=e.get("EXT_clip_control");ie?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),ee=ie;const ye=Q;Q=null,this.setClear(ye)}},getReversed:function(){return ee},setTest:function(ie){ie?_e(t.DEPTH_TEST):De(t.DEPTH_TEST)},setMask:function(ie){j!==ie&&!N&&(t.depthMask(ie),j=ie)},setFunc:function(ie){if(ee&&(ie=l1[ie]),z!==ie){switch(ie){case qd:t.depthFunc(t.NEVER);break;case $d:t.depthFunc(t.ALWAYS);break;case Kd:t.depthFunc(t.LESS);break;case qa:t.depthFunc(t.LEQUAL);break;case Zd:t.depthFunc(t.EQUAL);break;case Qd:t.depthFunc(t.GEQUAL);break;case Jd:t.depthFunc(t.GREATER);break;case jd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}z=ie}},setLocked:function(ie){N=ie},setClear:function(ie){Q!==ie&&(Q=ie,ee&&(ie=1-ie),t.clearDepth(ie))},reset:function(){N=!1,j=null,z=null,Q=null,ee=!1}}}function r(){let N=!1,ee=null,j=null,z=null,Q=null,ie=null,ue=null,ye=null,fe=null;return{setTest:function(Re){N||(Re?_e(t.STENCIL_TEST):De(t.STENCIL_TEST))},setMask:function(Re){ee!==Re&&!N&&(t.stencilMask(Re),ee=Re)},setFunc:function(Re,We,Se){(j!==Re||z!==We||Q!==Se)&&(t.stencilFunc(Re,We,Se),j=Re,z=We,Q=Se)},setOp:function(Re,We,Se){(ie!==Re||ue!==We||ye!==Se)&&(t.stencilOp(Re,We,Se),ie=Re,ue=We,ye=Se)},setLocked:function(Re){N=Re},setClear:function(Re){fe!==Re&&(t.clearStencil(Re),fe=Re)},reset:function(){N=!1,ee=null,j=null,z=null,Q=null,ie=null,ue=null,ye=null,fe=null}}}const s=new n,o=new i,a=new r;let l={};const u=new WeakMap;let h={},f={},c={},m=new WeakMap,_=[],M=null,v=!1,d=null,p=null,x=null,y=null,w=null,E=null,g=null,S=new qe(0,0,0),C=0,A=!1,L=null,D=null,F=null,O=null,$=null;const H=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,W=0;const B=t.getParameter(t.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=W>=2);let q=null,ne={};const ae=t.getParameter(t.SCISSOR_BOX),we=t.getParameter(t.VIEWPORT),Z=new Gt().fromArray(ae),de=new Gt().fromArray(we);function pe(N,ee,j,z){const Q=new Uint8Array(4),ie=t.createTexture();t.bindTexture(N,ie),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ue=0;ue<j;ue++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(ee,0,t.RGBA,1,1,z,0,t.RGBA,t.UNSIGNED_BYTE,Q):t.texImage2D(ee+ue,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Q);return ie}const me={};me[t.TEXTURE_2D]=pe(t.TEXTURE_2D,t.TEXTURE_2D,1),me[t.TEXTURE_CUBE_MAP]=pe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[t.TEXTURE_2D_ARRAY]=pe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),me[t.TEXTURE_3D]=pe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(t.DEPTH_TEST),o.setFunc(qa),Je(!1),rt(b0),_e(t.CULL_FACE),nt(ps);function _e(N){h[N]!==!0&&(t.enable(N),h[N]=!0)}function De(N){h[N]!==!1&&(t.disable(N),h[N]=!1)}function Qe(N,ee){return c[N]!==ee?(t.bindFramebuffer(N,ee),c[N]=ee,N===t.DRAW_FRAMEBUFFER&&(c[t.FRAMEBUFFER]=ee),N===t.FRAMEBUFFER&&(c[t.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ue(N,ee){let j=_,z=!1;if(N){j=m.get(ee),j===void 0&&(j=[],m.set(ee,j));const Q=N.textures;if(j.length!==Q.length||j[0]!==t.COLOR_ATTACHMENT0){for(let ie=0,ue=Q.length;ie<ue;ie++)j[ie]=t.COLOR_ATTACHMENT0+ie;j.length=Q.length,z=!0}}else j[0]!==t.BACK&&(j[0]=t.BACK,z=!0);z&&t.drawBuffers(j)}function Ke(N){return M!==N?(t.useProgram(N),M=N,!0):!1}const Xe={[Qs]:t.FUNC_ADD,[LM]:t.FUNC_SUBTRACT,[DM]:t.FUNC_REVERSE_SUBTRACT};Xe[IM]=t.MIN,Xe[NM]=t.MAX;const Ae={[UM]:t.ZERO,[FM]:t.ONE,[OM]:t.SRC_COLOR,[ax]:t.SRC_ALPHA,[VM]:t.SRC_ALPHA_SATURATE,[HM]:t.DST_COLOR,[kM]:t.DST_ALPHA,[zM]:t.ONE_MINUS_SRC_COLOR,[lx]:t.ONE_MINUS_SRC_ALPHA,[GM]:t.ONE_MINUS_DST_COLOR,[BM]:t.ONE_MINUS_DST_ALPHA,[WM]:t.CONSTANT_COLOR,[XM]:t.ONE_MINUS_CONSTANT_COLOR,[YM]:t.CONSTANT_ALPHA,[qM]:t.ONE_MINUS_CONSTANT_ALPHA};function nt(N,ee,j,z,Q,ie,ue,ye,fe,Re){if(N===ps){v===!0&&(De(t.BLEND),v=!1);return}if(v===!1&&(_e(t.BLEND),v=!0),N!==PM){if(N!==d||Re!==A){if((p!==Qs||w!==Qs)&&(t.blendEquation(t.FUNC_ADD),p=Qs,w=Qs),Re)switch(N){case Ra:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Xr:t.blendFunc(t.ONE,t.ONE);break;case R0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case C0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:yt("WebGLState: Invalid blending: ",N);break}else switch(N){case Ra:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Xr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case R0:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case C0:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",N);break}x=null,y=null,E=null,g=null,S.set(0,0,0),C=0,d=N,A=Re}return}Q=Q||ee,ie=ie||j,ue=ue||z,(ee!==p||Q!==w)&&(t.blendEquationSeparate(Xe[ee],Xe[Q]),p=ee,w=Q),(j!==x||z!==y||ie!==E||ue!==g)&&(t.blendFuncSeparate(Ae[j],Ae[z],Ae[ie],Ae[ue]),x=j,y=z,E=ie,g=ue),(ye.equals(S)===!1||fe!==C)&&(t.blendColor(ye.r,ye.g,ye.b,fe),S.copy(ye),C=fe),d=N,A=!1}function Et(N,ee){N.side===vi?De(t.CULL_FACE):_e(t.CULL_FACE);let j=N.side===jn;ee&&(j=!j),Je(j),N.blending===Ra&&N.transparent===!1?nt(ps):nt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const z=N.stencilWrite;a.setTest(z),z&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),St(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_e(t.SAMPLE_ALPHA_TO_COVERAGE):De(t.SAMPLE_ALPHA_TO_COVERAGE)}function Je(N){L!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),L=N)}function rt(N){N!==RM?(_e(t.CULL_FACE),N!==D&&(N===b0?t.cullFace(t.BACK):N===CM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):De(t.CULL_FACE),D=N}function Ot(N){N!==F&&(U&&t.lineWidth(N),F=N)}function St(N,ee,j){N?(_e(t.POLYGON_OFFSET_FILL),(O!==ee||$!==j)&&(O=ee,$=j,o.getReversed()&&(ee=-ee,j=-j),t.polygonOffset(ee,j))):De(t.POLYGON_OFFSET_FILL)}function lt(N){N?_e(t.SCISSOR_TEST):De(t.SCISSOR_TEST)}function It(N){N===void 0&&(N=t.TEXTURE0+H-1),q!==N&&(t.activeTexture(N),q=N)}function zt(N,ee,j){j===void 0&&(q===null?j=t.TEXTURE0+H-1:j=q);let z=ne[j];z===void 0&&(z={type:void 0,texture:void 0},ne[j]=z),(z.type!==N||z.texture!==ee)&&(q!==j&&(t.activeTexture(j),q=j),t.bindTexture(N,ee||me[N]),z.type=N,z.texture=ee)}function X(){const N=ne[q];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function st(){try{t.compressedTexImage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function et(){try{t.compressedTexImage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function ht(){try{t.texSubImage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function xe(){try{t.texSubImage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function mt(){try{t.compressedTexSubImage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function Me(){try{t.compressedTexSubImage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function Ve(){try{t.texStorage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function P(){try{t.texStorage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function T(){try{t.texImage2D(...arguments)}catch(N){yt("WebGLState:",N)}}function R(){try{t.texImage3D(...arguments)}catch(N){yt("WebGLState:",N)}}function V(N){return f[N]!==void 0?f[N]:t.getParameter(N)}function k(N,ee){f[N]!==ee&&(t.pixelStorei(N,ee),f[N]=ee)}function re(N){Z.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),Z.copy(N))}function oe(N){de.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),de.copy(N))}function I(N,ee){let j=u.get(ee);j===void 0&&(j=new WeakMap,u.set(ee,j));let z=j.get(N);z===void 0&&(z=t.getUniformBlockIndex(ee,N.name),t.uniformBlockBinding(ee,z,z),j.set(N,z))}function K(N,ee,j){const Q=u.get(ee).get(N);l[Q]!==j&&(t.bindBufferBase(t.UNIFORM_BUFFER,Q,j),l[Q]=j)}function le(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},f={},q=null,ne={},c={},l={},m=new WeakMap,_=[],M=null,v=!1,d=null,p=null,x=null,y=null,w=null,E=null,g=null,S=new qe(0,0,0),C=0,A=!1,L=null,D=null,F=null,O=null,$=null,Z.set(0,0,t.canvas.width,t.canvas.height),de.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:_e,disable:De,bindFramebuffer:Qe,drawBuffers:Ue,useProgram:Ke,setBlending:nt,setMaterial:Et,setFlipSided:Je,setCullFace:rt,setLineWidth:Ot,setPolygonOffset:St,setScissorTest:lt,activeTexture:It,bindTexture:zt,unbindTexture:X,compressedTexImage2D:st,compressedTexImage3D:et,texImage2D:T,texImage3D:R,pixelStorei:k,getParameter:V,updateUBOMapping:I,uniformBlockBinding:K,texStorage2D:Ve,texStorage3D:P,texSubImage2D:ht,texSubImage3D:xe,compressedTexSubImage2D:mt,compressedTexSubImage3D:Me,scissor:re,viewport:oe,reset:le}}function Pb(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ge,h=new WeakMap,f=new Set;let c;const m=new WeakMap,_=new Set,M=new FinalizationRegistry(P=>_.delete(P));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,T){return v?new OffscreenCanvas(P,T):sc("canvas")}function p(P,T,R){let V=1;const k=Ve(P);if((k.width>R||k.height>R)&&(V=R/Math.max(k.width,k.height)),V<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const re=Math.floor(V*k.width),oe=Math.floor(V*k.height);c===void 0&&(c=d(re,oe));const I=T?d(re,oe):c;return I.width=re,I.height=oe,I.getContext("2d").drawImage(P,0,0,re,oe),$e("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+re+"x"+oe+")."),I}else return"data"in P&&$e("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),P;return P}function x(P){return P.generateMipmaps}function y(P){t.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?t.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(P,T,R,V,k,re=!1){if(P!==null){if(t[P]!==void 0)return t[P];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let oe;V&&(oe=e.get("EXT_texture_norm16"),oe||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let I=T;if(T===t.RED&&(R===t.FLOAT&&(I=t.R32F),R===t.HALF_FLOAT&&(I=t.R16F),R===t.UNSIGNED_BYTE&&(I=t.R8),R===t.UNSIGNED_SHORT&&oe&&(I=oe.R16_EXT),R===t.SHORT&&oe&&(I=oe.R16_SNORM_EXT)),T===t.RED_INTEGER&&(R===t.UNSIGNED_BYTE&&(I=t.R8UI),R===t.UNSIGNED_SHORT&&(I=t.R16UI),R===t.UNSIGNED_INT&&(I=t.R32UI),R===t.BYTE&&(I=t.R8I),R===t.SHORT&&(I=t.R16I),R===t.INT&&(I=t.R32I)),T===t.RG&&(R===t.FLOAT&&(I=t.RG32F),R===t.HALF_FLOAT&&(I=t.RG16F),R===t.UNSIGNED_BYTE&&(I=t.RG8),R===t.UNSIGNED_SHORT&&oe&&(I=oe.RG16_EXT),R===t.SHORT&&oe&&(I=oe.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(R===t.UNSIGNED_BYTE&&(I=t.RG8UI),R===t.UNSIGNED_SHORT&&(I=t.RG16UI),R===t.UNSIGNED_INT&&(I=t.RG32UI),R===t.BYTE&&(I=t.RG8I),R===t.SHORT&&(I=t.RG16I),R===t.INT&&(I=t.RG32I)),T===t.RGB_INTEGER&&(R===t.UNSIGNED_BYTE&&(I=t.RGB8UI),R===t.UNSIGNED_SHORT&&(I=t.RGB16UI),R===t.UNSIGNED_INT&&(I=t.RGB32UI),R===t.BYTE&&(I=t.RGB8I),R===t.SHORT&&(I=t.RGB16I),R===t.INT&&(I=t.RGB32I)),T===t.RGBA_INTEGER&&(R===t.UNSIGNED_BYTE&&(I=t.RGBA8UI),R===t.UNSIGNED_SHORT&&(I=t.RGBA16UI),R===t.UNSIGNED_INT&&(I=t.RGBA32UI),R===t.BYTE&&(I=t.RGBA8I),R===t.SHORT&&(I=t.RGBA16I),R===t.INT&&(I=t.RGBA32I)),T===t.RGB&&(R===t.UNSIGNED_SHORT&&oe&&(I=oe.RGB16_EXT),R===t.SHORT&&oe&&(I=oe.RGB16_SNORM_EXT),R===t.UNSIGNED_INT_5_9_9_9_REV&&(I=t.RGB9_E5),R===t.UNSIGNED_INT_10F_11F_11F_REV&&(I=t.R11F_G11F_B10F)),T===t.RGBA){const K=re?rc:dt.getTransfer(k);R===t.FLOAT&&(I=t.RGBA32F),R===t.HALF_FLOAT&&(I=t.RGBA16F),R===t.UNSIGNED_BYTE&&(I=K===Tt?t.SRGB8_ALPHA8:t.RGBA8),R===t.UNSIGNED_SHORT&&oe&&(I=oe.RGBA16_EXT),R===t.SHORT&&oe&&(I=oe.RGBA16_SNORM_EXT),R===t.UNSIGNED_SHORT_4_4_4_4&&(I=t.RGBA4),R===t.UNSIGNED_SHORT_5_5_5_1&&(I=t.RGB5_A1)}return(I===t.R16F||I===t.R32F||I===t.RG16F||I===t.RG32F||I===t.RGBA16F||I===t.RGBA32F)&&e.get("EXT_color_buffer_float"),I}function g(P,T){let R;return P?T===null||T===Yi||T===Ro?R=t.DEPTH24_STENCIL8:T===Di?R=t.DEPTH32F_STENCIL8:T===Ka&&(R=t.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yi||T===Ro?R=t.DEPTH_COMPONENT24:T===Di?R=t.DEPTH_COMPONENT32F:T===Ka&&(R=t.DEPTH_COMPONENT16),R}function S(P,T){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==vn&&P.minFilter!==$n?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){const T=new WeakRef(P);i.get(P).__ref=T,_.add(T),M.register(P,T,T)}function A(P){const T=i.get(P).__ref;T!==void 0&&(_.delete(T),M.unregister(T))}function L(P){F(P.target)}function D(P){O(P.target)}function F(P){P.removeEventListener("dispose",L),A(P),H(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function O(P){P.removeEventListener("dispose",D),A(P),W(P)}function $(){for(const P of _){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):F(T))}_.clear(),f.clear()}function H(P){const T=i.get(P);if(T.__webglInit===void 0)return;const R=P.source,V=m.get(R);if(V){const k=V[T.__cacheKey];k.usedTimes--,k.usedTimes===0&&U(P),Object.keys(V).length===0&&m.delete(R)}i.remove(P)}function U(P){const T=i.get(P);t.deleteTexture(T.__webglTexture);const R=P.source,V=m.get(R);delete V[T.__cacheKey],o.memory.textures--}function W(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const R=P.depthTexture;if(R&&R.renderTarget===P&&F(R),P.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(T.__webglFramebuffer[k]))for(let re=0;re<T.__webglFramebuffer[k].length;re++)t.deleteFramebuffer(T.__webglFramebuffer[k][re]);else t.deleteFramebuffer(T.__webglFramebuffer[k]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[k])}else{if(Array.isArray(T.__webglFramebuffer))for(let k=0;k<T.__webglFramebuffer.length;k++)t.deleteFramebuffer(T.__webglFramebuffer[k]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let k=0;k<T.__webglColorRenderbuffer.length;k++)T.__webglColorRenderbuffer[k]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[k]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=P.textures;for(let k=0,re=V.length;k<re;k++){const oe=i.get(V[k]);oe.__webglTexture&&(t.deleteTexture(oe.__webglTexture),o.memory.textures--),i.remove(V[k])}i.remove(P)}let B=0;function q(){B=0}function ne(){return B}function ae(P){B=P}function we(){const P=B;return P>=r.maxTextures&&$e("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,P}function Z(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function de(P,T){const R=i.get(P);if(P.isVideoTexture&&mt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&R.__version!==P.version){const V=P.image;if(V===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(R,P,T);return}}else P.isExternalTexture&&(R.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,R.__webglTexture,t.TEXTURE0+T)}function pe(P,T){const R=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&R.__version!==P.version){Et(R,P,T);return}else P.isExternalTexture&&(R.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,R.__webglTexture,t.TEXTURE0+T)}function me(P,T){const R=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&R.__version!==P.version){Et(R,P,T);return}n.bindTexture(t.TEXTURE_3D,R.__webglTexture,t.TEXTURE0+T)}function _e(P,T){const R=i.get(P);if(P.version>0&&R.__version!==P.version){Je(R,P,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+T)}const De={[Ms]:t.REPEAT,[rr]:t.CLAMP_TO_EDGE,[eh]:t.MIRRORED_REPEAT},Qe={[vn]:t.NEAREST,[ZM]:t.NEAREST_MIPMAP_NEAREST,[El]:t.NEAREST_MIPMAP_LINEAR,[$n]:t.LINEAR,[hf]:t.LINEAR_MIPMAP_NEAREST,[Dr]:t.LINEAR_MIPMAP_LINEAR},Ue={[e1]:t.NEVER,[xx]:t.ALWAYS,[t1]:t.LESS,[vx]:t.LEQUAL,[n1]:t.EQUAL,[_x]:t.GEQUAL,[i1]:t.GREATER,[r1]:t.NOTEQUAL};function Ke(P,T){if(T.type===Di&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===$n||T.magFilter===hf||T.magFilter===El||T.magFilter===Dr||T.minFilter===$n||T.minFilter===hf||T.minFilter===El||T.minFilter===Dr)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(P,t.TEXTURE_WRAP_S,De[T.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,De[T.wrapT]),(P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)&&t.texParameteri(P,t.TEXTURE_WRAP_R,De[T.wrapR]),t.texParameteri(P,t.TEXTURE_MAG_FILTER,Qe[T.magFilter]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,Qe[T.minFilter]),T.compareFunction&&(t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,Ue[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vn||T.minFilter!==El&&T.minFilter!==Dr||T.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const R=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Xe(P,T){let R=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",L),C(T));const V=T.source;let k=m.get(V);k===void 0&&(k={},m.set(V,k));const re=Z(T);if(re!==P.__cacheKey){k[re]===void 0&&(k[re]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,R=!0),k[re].usedTimes++;const oe=k[P.__cacheKey];oe!==void 0&&(k[P.__cacheKey].usedTimes--,oe.usedTimes===0&&U(T)),P.__cacheKey=re,P.__webglTexture=k[re].texture}return R}function Ae(P,T,R){return Math.floor(Math.floor(P/R)/T)}function nt(P,T,R,V){const re=P.updateRanges;if(re.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,R,V,T.data);else{re.sort((N,ee)=>N.start-ee.start);let oe=0;for(let N=1;N<re.length;N++){const ee=re[oe],j=re[N],z=ee.start+ee.count,Q=Ae(j.start,T.width,4),ie=Ae(ee.start,T.width,4);j.start<=z+1&&Q===ie&&Ae(j.start+j.count-1,T.width,4)===Q?ee.count=Math.max(ee.count,j.start+j.count-ee.start):(++oe,re[oe]=j)}re.length=oe+1;const I=n.getParameter(t.UNPACK_ROW_LENGTH),K=n.getParameter(t.UNPACK_SKIP_PIXELS),le=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let N=0,ee=re.length;N<ee;N++){const j=re[N],z=Math.floor(j.start/4),Q=Math.ceil(j.count/4),ie=z%T.width,ue=Math.floor(z/T.width),ye=Q,fe=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(t.UNPACK_SKIP_ROWS,ue),n.texSubImage2D(t.TEXTURE_2D,0,ie,ue,ye,fe,R,V,T.data)}P.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,I),n.pixelStorei(t.UNPACK_SKIP_PIXELS,K),n.pixelStorei(t.UNPACK_SKIP_ROWS,le)}}function Et(P,T,R){let V=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(V=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(V=t.TEXTURE_3D);const k=Xe(P,T),re=T.source;n.bindTexture(V,P.__webglTexture,t.TEXTURE0+R);const oe=i.get(re);if(re.version!==oe.__version||k===!0){if(n.activeTexture(t.TEXTURE0+R),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const fe=dt.getPrimaries(dt.workingColorSpace),Re=T.colorSpace===Cr?null:dt.getPrimaries(T.colorSpace),We=T.colorSpace===Cr||fe===Re?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let K=p(T.image,!1,r.maxTextureSize);K=Me(T,K);const le=s.convert(T.format,T.colorSpace),N=s.convert(T.type);let ee=E(T.internalFormat,le,N,T.normalized,T.colorSpace,T.isVideoTexture);Ke(V,T);let j;const z=T.mipmaps,Q=T.isVideoTexture!==!0,ie=oe.__version===void 0||k===!0,ue=re.dataReady,ye=S(T,K);if(T.isDepthTexture)ee=g(T.format===Ir,T.type),ie&&(Q?n.texStorage2D(t.TEXTURE_2D,1,ee,K.width,K.height):n.texImage2D(t.TEXTURE_2D,0,ee,K.width,K.height,0,le,N,null));else if(T.isDataTexture)if(z.length>0){Q&&ie&&n.texStorage2D(t.TEXTURE_2D,ye,ee,z[0].width,z[0].height);for(let fe=0,Re=z.length;fe<Re;fe++)j=z[fe],Q?ue&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,j.width,j.height,le,N,j.data):n.texImage2D(t.TEXTURE_2D,fe,ee,j.width,j.height,0,le,N,j.data);T.generateMipmaps=!1}else Q?(ie&&n.texStorage2D(t.TEXTURE_2D,ye,ee,K.width,K.height),ue&&nt(T,K,le,N)):n.texImage2D(t.TEXTURE_2D,0,ee,K.width,K.height,0,le,N,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Q&&ie&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ye,ee,z[0].width,z[0].height,K.depth);for(let fe=0,Re=z.length;fe<Re;fe++)if(j=z[fe],T.format!==Ii)if(le!==null)if(Q){if(ue)if(T.layerUpdates.size>0){const We=cg(j.width,j.height,T.format,T.type);for(const Se of T.layerUpdates){const Ye=j.data.subarray(Se*We/j.data.BYTES_PER_ELEMENT,(Se+1)*We/j.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,Se,j.width,j.height,1,le,Ye)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,j.width,j.height,K.depth,le,j.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,fe,ee,j.width,j.height,K.depth,0,j.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?ue&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,j.width,j.height,K.depth,le,N,j.data):n.texImage3D(t.TEXTURE_2D_ARRAY,fe,ee,j.width,j.height,K.depth,0,le,N,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Q&&ie&&n.texStorage2D(t.TEXTURE_2D,ye,ee,z[0].width,z[0].height);for(let fe=0,Re=z.length;fe<Re;fe++)j=z[fe],T.format!==Ii?le!==null?Q?ue&&n.compressedTexSubImage2D(t.TEXTURE_2D,fe,0,0,j.width,j.height,le,j.data):n.compressedTexImage2D(t.TEXTURE_2D,fe,ee,j.width,j.height,0,j.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?ue&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,j.width,j.height,le,N,j.data):n.texImage2D(t.TEXTURE_2D,fe,ee,j.width,j.height,0,le,N,j.data)}else if(T.isDataArrayTexture)if(Q){if(ie&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ye,ee,K.width,K.height,K.depth),ue)if(T.layerUpdates.size>0){const fe=cg(K.width,K.height,T.format,T.type);for(const Re of T.layerUpdates){const We=K.data.subarray(Re*fe/K.data.BYTES_PER_ELEMENT,(Re+1)*fe/K.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Re,K.width,K.height,1,le,N,We)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,le,N,K.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ee,K.width,K.height,K.depth,0,le,N,K.data);else if(T.isData3DTexture)Q?(ie&&n.texStorage3D(t.TEXTURE_3D,ye,ee,K.width,K.height,K.depth),ue&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,le,N,K.data)):n.texImage3D(t.TEXTURE_3D,0,ee,K.width,K.height,K.depth,0,le,N,K.data);else if(T.isFramebufferTexture){if(ie)if(Q)n.texStorage2D(t.TEXTURE_2D,ye,ee,K.width,K.height);else{let fe=K.width,Re=K.height;for(let We=0;We<ye;We++)n.texImage2D(t.TEXTURE_2D,We,ee,fe,Re,0,le,N,null),fe>>=1,Re>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const fe=t.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),K.parentNode!==fe){fe.appendChild(K),f.add(T),fe.onpaint=Re=>{const We=Re.changedElements;for(const Se of f)We.includes(Se.image)&&(Se.needsUpdate=!0)},fe.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,K);else{const We=t.RGBA,Se=t.RGBA,Ye=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,We,Se,Ye,K)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(z.length>0){if(Q&&ie){const fe=Ve(z[0]);n.texStorage2D(t.TEXTURE_2D,ye,ee,fe.width,fe.height)}for(let fe=0,Re=z.length;fe<Re;fe++)j=z[fe],Q?ue&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,le,N,j):n.texImage2D(t.TEXTURE_2D,fe,ee,le,N,j);T.generateMipmaps=!1}else if(Q){if(ie){const fe=Ve(K);n.texStorage2D(t.TEXTURE_2D,ye,ee,fe.width,fe.height)}ue&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,le,N,K)}else n.texImage2D(t.TEXTURE_2D,0,ee,le,N,K);x(T)&&T.mipmapsAutoUpdate===!0&&y(V),oe.__version=re.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Je(P,T,R){if(T.image.length!==6)return;const V=Xe(P,T),k=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+R);const re=i.get(k);if(k.version!==re.__version||V===!0){n.activeTexture(t.TEXTURE0+R);const oe=dt.getPrimaries(dt.workingColorSpace),I=T.colorSpace===Cr?null:dt.getPrimaries(T.colorSpace),K=T.colorSpace===Cr||oe===I?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const le=T.isCompressedTexture||T.image[0].isCompressedTexture,N=T.image[0]&&T.image[0].isDataTexture,ee=[];for(let Se=0;Se<6;Se++)!le&&!N?ee[Se]=p(T.image[Se],!0,r.maxCubemapSize):ee[Se]=N?T.image[Se].image:T.image[Se],ee[Se]=Me(T,ee[Se]);const j=ee[0],z=s.convert(T.format,T.colorSpace),Q=s.convert(T.type);let ie=E(T.internalFormat,z,Q,T.normalized,T.colorSpace);const ue=T.isVideoTexture!==!0,ye=re.__version===void 0||V===!0,fe=k.dataReady;let Re=S(T,j);Ke(t.TEXTURE_CUBE_MAP,T);let We;if(T.isDepthTexture){if(ie=g(T.format===Ir,T.type),ye)if(ue)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ie,j.width,j.height);else for(let Se=0;Se<6;Se++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ie,j.width,j.height,0,z,Q,null)}else if(le){ue&&ye&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Re,ie,j.width,j.height);for(let Se=0;Se<6;Se++){We=ee[Se].mipmaps;for(let Ye=0;Ye<We.length;Ye++){const ze=We[Ye];T.format!==Ii?z!==null?ue?fe&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye,0,0,ze.width,ze.height,z,ze.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye,ie,ze.width,ze.height,0,ze.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye,0,0,ze.width,ze.height,z,Q,ze.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye,ie,ze.width,ze.height,0,z,Q,ze.data)}}}else{if(We=T.mipmaps,ue&&ye){We.length>0&&Re++;const Se=Ve(ee[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Re,ie,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(N){ue?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ee[Se].width,ee[Se].height,z,Q,ee[Se].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ie,ee[Se].width,ee[Se].height,0,z,Q,ee[Se].data);for(let Ye=0;Ye<We.length;Ye++){const it=We[Ye].image[Se].image;ue?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye+1,0,0,it.width,it.height,z,Q,it.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye+1,ie,it.width,it.height,0,z,Q,it.data)}}else{ue?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,z,Q,ee[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ie,z,Q,ee[Se]);for(let Ye=0;Ye<We.length;Ye++){const ze=We[Ye];ue?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye+1,0,0,z,Q,ze.image[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ye+1,ie,z,Q,ze.image[Se])}}}x(T)&&T.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),re.__version=k.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function rt(P,T,R,V,k,re){const oe=s.convert(R.format,R.colorSpace),I=s.convert(R.type),K=E(R.internalFormat,oe,I,R.normalized,R.colorSpace),le=i.get(T),N=i.get(R);if(N.__renderTarget=T,!le.__hasExternalTextures){const ee=Math.max(1,T.width>>re),j=Math.max(1,T.height>>re);k===t.TEXTURE_3D||k===t.TEXTURE_2D_ARRAY?n.texImage3D(k,re,K,ee,j,T.depth,0,oe,I,null):n.texImage2D(k,re,K,ee,j,0,oe,I,null)}n.bindFramebuffer(t.FRAMEBUFFER,P),xe(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,V,k,N.__webglTexture,0,ht(T)):(k===t.TEXTURE_2D||k>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,V,k,N.__webglTexture,re),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ot(P,T,R){if(t.bindRenderbuffer(t.RENDERBUFFER,P),T.depthBuffer){const V=T.depthTexture,k=V&&V.isDepthTexture?V.type:null,re=g(T.stencilBuffer,k),oe=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;xe(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ht(T),re,T.width,T.height):R?t.renderbufferStorageMultisample(t.RENDERBUFFER,ht(T),re,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,re,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,oe,t.RENDERBUFFER,P)}else{const V=T.textures;for(let k=0;k<V.length;k++){const re=V[k],oe=s.convert(re.format,re.colorSpace),I=s.convert(re.type),K=E(re.internalFormat,oe,I,re.normalized,re.colorSpace);xe(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ht(T),K,T.width,T.height):R?t.renderbufferStorageMultisample(t.RENDERBUFFER,ht(T),K,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,K,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function St(P,T,R){const V=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const k=i.get(T.depthTexture);k.__renderTarget=T;const re=V?T.depthTexture.image[0]:T.depthTexture.image;(!k.__webglTexture||re.width!==T.width||re.height!==T.height)&&(re.width=T.width,re.height=T.height,T.depthTexture.needsUpdate=!0),V?_e(T.depthTexture,0):de(T.depthTexture,0);const oe=k.__webglTexture,I=ht(T),K=V?t.TEXTURE_CUBE_MAP_POSITIVE_X+R:t.TEXTURE_2D,le=T.depthTexture.format===Ir?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Yr)xe(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,K,oe,0,I):t.framebufferTexture2D(t.FRAMEBUFFER,le,K,oe,0);else if(T.depthTexture.format===Ir)xe(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,K,oe,0,I):t.framebufferTexture2D(t.FRAMEBUFFER,le,K,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(P){const T=i.get(P),R=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const V=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),V){const k=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,V.removeEventListener("dispose",k)};V.addEventListener("dispose",k),T.__depthDisposeCallback=k}T.__boundDepthTexture=V}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(R)for(let V=0;V<6;V++)St(T.__webglFramebuffer[V],P,V);else P.texture.mipmaps.length>0?St(T.__webglFramebuffer[0],P,0):St(T.__webglFramebuffer,P,0);else if(R){T.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[V]),T.__webglDepthbuffer[V]===void 0)T.__webglDepthbuffer[V]=t.createRenderbuffer(),Ot(T.__webglDepthbuffer[V],P,!1);else{const k=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer[V];t.bindRenderbuffer(t.RENDERBUFFER,re),t.framebufferRenderbuffer(t.FRAMEBUFFER,k,t.RENDERBUFFER,re)}}else if(P.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Ot(T.__webglDepthbuffer,P,!1);else{const k=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,re),t.framebufferRenderbuffer(t.FRAMEBUFFER,k,t.RENDERBUFFER,re)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function It(P,T,R){const V=i.get(P);T!==void 0&&rt(V.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),R!==void 0&&lt(P)}function zt(P){const T=P.texture,R=i.get(P),V=i.get(T);P.addEventListener("dispose",D),C(P);const k=P.textures,re=P.isWebGLCubeRenderTarget===!0,oe=k.length>1;if(oe||(V.__webglTexture===void 0&&(V.__webglTexture=t.createTexture()),V.__version=T.version,o.memory.textures++),re){R.__webglFramebuffer=[];for(let I=0;I<6;I++)if(T.mipmaps.length>0){R.__webglFramebuffer[I]=[];for(let K=0;K<T.mipmaps.length;K++)R.__webglFramebuffer[I][K]=t.createFramebuffer()}else R.__webglFramebuffer[I]=t.createFramebuffer()}else{if(T.mipmaps.length>0){R.__webglFramebuffer=[];for(let I=0;I<T.mipmaps.length;I++)R.__webglFramebuffer[I]=t.createFramebuffer()}else R.__webglFramebuffer=t.createFramebuffer();if(oe)for(let I=0,K=k.length;I<K;I++){const le=i.get(k[I]);le.__webglTexture===void 0&&(le.__webglTexture=t.createTexture(),o.memory.textures++)}if(P.samples>0&&xe(P)===!1){R.__webglMultisampledFramebuffer=t.createFramebuffer(),R.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let I=0;I<k.length;I++){const K=k[I];R.__webglColorRenderbuffer[I]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,R.__webglColorRenderbuffer[I]);const le=s.convert(K.format,K.colorSpace),N=s.convert(K.type),ee=E(K.internalFormat,le,N,K.normalized,K.colorSpace,P.isXRRenderTarget===!0),j=ht(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,j,ee,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+I,t.RENDERBUFFER,R.__webglColorRenderbuffer[I])}t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer&&(R.__webglDepthRenderbuffer=t.createRenderbuffer(),Ot(R.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(re){n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture),Ke(t.TEXTURE_CUBE_MAP,T);for(let I=0;I<6;I++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)rt(R.__webglFramebuffer[I][K],P,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+I,K);else rt(R.__webglFramebuffer[I],P,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);x(T)?y(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(oe){for(let I=0,K=k.length;I<K;I++){const le=k[I],N=i.get(le);let ee=t.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ee,N.__webglTexture),Ke(ee,le),rt(R.__webglFramebuffer,P,le,t.COLOR_ATTACHMENT0+I,ee,0),x(le)&&y(ee)}n.unbindTexture()}else{let I=t.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(I=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(I,V.__webglTexture),Ke(I,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)rt(R.__webglFramebuffer[K],P,T,t.COLOR_ATTACHMENT0,I,K);else rt(R.__webglFramebuffer,P,T,t.COLOR_ATTACHMENT0,I,0);x(T)?y(I):T.mipmaps.length>0&&t.texParameteri(I,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}P.depthBuffer&&lt(P)}function X(P){const T=P.textures;for(let R=0,V=T.length;R<V;R++){const k=T[R];if(x(k)&&k.mipmapsAutoUpdate===!0){const re=w(P),oe=i.get(k).__webglTexture;n.bindTexture(re,oe),y(re),n.unbindTexture()}}}const st=[];function et(P){if(P.samples>0){if(xe(P)===!1){const T=P.textures,R=P.width,V=P.height;let k=t.COLOR_BUFFER_BIT;const re=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=i.get(P),I=T.length>1;if(I)for(let le=0;le<T.length;le++)n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let le=0;le<T.length;le++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(k|=t.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(k|=t.STENCIL_BUFFER_BIT)),I){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,oe.__webglColorRenderbuffer[le]);const N=i.get(T[le]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,N,0)}t.blitFramebuffer(0,0,R,V,0,0,R,V,k,t.NEAREST),l===!0&&(st.length=0,st.push(t.COLOR_ATTACHMENT0+le),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&st.push(re),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,st))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),I)for(let le=0;le<T.length;le++){n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.RENDERBUFFER,oe.__webglColorRenderbuffer[le]);const N=i.get(T[le]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.TEXTURE_2D,N,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function ht(P){return Math.min(r.maxSamples,P.samples)}function xe(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function mt(P){const T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Me(P,T){const R=P.colorSpace,V=P.format,k=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||R!==ic&&R!==Cr&&(dt.getTransfer(R)===Tt?(V!==Ii||k!==oi)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",R)),T}function Ve(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=we,this.resetTextureUnits=q,this.getTextureUnits=ne,this.setTextureUnits=ae,this.setTexture2D=de,this.setTexture2DArray=pe,this.setTexture3D=me,this.setTextureCube=_e,this.rebindTextures=It,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=xe,this.dispose=$}function Lb(t,e){function n(i,r=Cr){let s;const o=dt.getTransfer(r);if(i===oi)return t.UNSIGNED_BYTE;if(i===Vp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Wp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===hx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===px)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===fx)return t.BYTE;if(i===dx)return t.SHORT;if(i===Ka)return t.UNSIGNED_SHORT;if(i===Gp)return t.INT;if(i===Yi)return t.UNSIGNED_INT;if(i===Di)return t.FLOAT;if(i===kn)return t.HALF_FLOAT;if(i===mx)return t.ALPHA;if(i===gx)return t.RGB;if(i===Ii)return t.RGBA;if(i===Yr)return t.DEPTH_COMPONENT;if(i===Ir)return t.DEPTH_STENCIL;if(i===Xp)return t.RED;if(i===Yp)return t.RED_INTEGER;if(i===ws)return t.RG;if(i===qp)return t.RG_INTEGER;if(i===$p)return t.RGBA_INTEGER;if(i===Mu||i===wu||i===Eu||i===Tu)if(o===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Mu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Eu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Mu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Eu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===th||i===nh||i===ih||i===rh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===th)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ih)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sh||i===oh||i===ah||i===lh||i===uh||i===tc||i===ch)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===sh||i===oh)return o===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ah)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===lh)return s.COMPRESSED_R11_EAC;if(i===uh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===tc)return s.COMPRESSED_RG11_EAC;if(i===ch)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fh||i===dh||i===hh||i===ph||i===mh||i===gh||i===vh||i===_h||i===xh||i===yh||i===Sh||i===Mh||i===wh||i===Eh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===fh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eh)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Th||i===Ah||i===bh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Th)return o===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ah)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rh||i===Ch||i===nc||i===Ph)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Rh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ph)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ro?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const Db=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ib=`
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

}`;class Nb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Fx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Kn({vertexShader:Db,fragmentShader:Ib,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Oe(new Nr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ub extends bs{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,h=null,f=null,c=null,m=null,_=null;const M=typeof XRWebGLBinding<"u",v=new Nb,d={},p=n.getContextAttributes();let x=null,y=null;const w=[],E=[],g=new Ge;let S=null,C=null;const A=new si;A.viewport=new Gt;const L=new si;L.viewport=new Gt;const D=[A,L],F=new X1;let O=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let de=w[Z];return de===void 0&&(de=new Mf,w[Z]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Z){let de=w[Z];return de===void 0&&(de=new Mf,w[Z]=de),de.getGripSpace()},this.getHand=function(Z){let de=w[Z];return de===void 0&&(de=new Mf,w[Z]=de),de.getHandSpace()};function H(Z){const de=E.indexOf(Z.inputSource);if(de===-1)return;const pe=w[de];pe!==void 0&&(pe.update(Z.inputSource,Z.frame,u||o),pe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",W);for(let Z=0;Z<w.length;Z++){const de=E[Z];de!==null&&(E[Z]=null,w[Z].disconnect(de))}O=null,$=null,v.reset();for(const Z in d)delete d[Z];if(e.setRenderTarget(x),m=null,c=null,f=null,r=null,y=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),C!==null){const Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return c!==null?c:m},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",U),r.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,me=null,_e=null;p.depth&&(_e=p.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,pe=p.stencil?Ir:Yr,me=p.stencil?Ro:Yi);const De={colorFormat:n.RGBA8,depthFormat:_e,scaleFactor:s};f=this.getBinding(),c=f.createProjectionLayer(De),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),y=new Bn(c.textureWidth,c.textureHeight,{format:Ii,type:oi,depthTexture:new Po(c.textureWidth,c.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{const pe={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,pe),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Bn(m.framebufferWidth,m.framebufferHeight,{format:Ii,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),we.setContext(r),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(Z){for(let de=0;de<Z.removed.length;de++){const pe=Z.removed[de],me=E.indexOf(pe);me>=0&&(E[me]=null,w[me].disconnect(pe))}for(let de=0;de<Z.added.length;de++){const pe=Z.added[de];let me=E.indexOf(pe);if(me===-1){for(let De=0;De<w.length;De++)if(De>=E.length){E.push(pe),me=De;break}else if(E[De]===null){E[De]=pe,me=De;break}if(me===-1)break}const _e=w[me];_e&&_e.connect(pe)}}function B(Z,de){de===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(de.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let de=Z.near,pe=Z.far;v.texture!==null&&(v.depthNear>0&&(de=v.depthNear),v.depthFar>0&&(pe=v.depthFar)),F.near=L.near=A.near=de,F.far=L.far=A.far=pe,(O!==F.near||$!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,$=F.far),F.layers.mask=Z.layers.mask|6,A.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;const me=Z.parent,_e=F.cameras;B(F,me);for(let De=0;De<_e.length;De++)B(_e[De],me);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,F,me)};function q(Z,de,pe){pe===null?Z.matrix.copy(de.matrixWorld):(Z.matrix.copy(pe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(de.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(de.projectionMatrix),Z.projectionMatrixInverse.copy(de.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Dh*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(c===null&&m===null))return l},this.setFoveation=function(Z){l=Z,c!==null&&(c.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(F)},this.getCameraTexture=function(Z){return d[Z]};let ne=null;function ae(Z,de){if(h=de.getViewerPose(u||o),_=de,h!==null){const pe=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let me=!1;pe.length!==F.cameras.length&&(F.cameras.length=0,me=!0);for(let Ue=0;Ue<pe.length;Ue++){const Ke=pe[Ue];let Xe=null;if(m!==null)Xe=m.getViewport(Ke);else{const nt=f.getViewSubImage(c,Ke);Xe=nt.viewport,Ue===0&&(e.setRenderTargetTextures(y,nt.colorTexture,nt.depthStencilTexture),e.setRenderTarget(y))}let Ae=D[Ue];Ae===void 0&&(Ae=new si,Ae.layers.enable(Ue),Ae.viewport=new Gt,D[Ue]=Ae),Ae.matrix.fromArray(Ke.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Ke.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ue===0&&(F.matrix.copy(Ae.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),me===!0&&F.cameras.push(Ae)}const _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){f=i.getBinding();const Ue=f.getDepthInformation(pe[0]);Ue&&Ue.isValid&&Ue.texture&&v.init(Ue,r.renderState)}if(_e&&_e.includes("camera-access")&&M){e.state.unbindTexture(),f=i.getBinding();for(let Ue=0;Ue<pe.length;Ue++){const Ke=pe[Ue].camera;if(Ke){let Xe=d[Ke];Xe||(Xe=new Fx,d[Ke]=Xe);const Ae=f.getCameraImage(Ke);Xe.sourceTexture=Ae}}}}for(let pe=0;pe<w.length;pe++){const me=E[pe],_e=w[pe];me!==null&&_e!==void 0&&_e.update(me,de,u||o)}ne&&ne(Z,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),_=null}const we=new Gx;we.setAnimationLoop(ae),this.setAnimationLoop=function(Z){ne=Z},this.dispose=function(){}}}const Fb=new At,Jx=new Ze;Jx.set(-1,0,0,0,1,0,0,0,1);function Ob(t,e){function n(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,Ox(t)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,p,x,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),f(v,d)):d.isMeshPhongMaterial?(s(v,d),h(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),c(v,d),d.isMeshPhysicalMaterial&&m(v,d,y)):d.isMeshMatcapMaterial?(s(v,d),_(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),M(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,p,x):d.isSpriteMaterial?u(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,n(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,n(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===jn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,n(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===jn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,n(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,n(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const p=e.get(d),x=p.envMap,y=p.envMapRotation;x&&(v.envMap.value=x,v.envMapRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Jx),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,n(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,p,x){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*p,v.scale.value=x*.5,d.map&&(v.map.value=d.map,n(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,n(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,n(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function h(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function f(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function c(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function m(v,d,p){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,n(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===jn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=p.texture,v.transmissionSamplerSize.value.set(p.width,p.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,d){d.matcap&&(v.matcap.value=d.matcap)}function M(v,d){const p=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(p.matrixWorld),v.nearDistance.value=p.shadow.camera.near,v.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function zb(t,e,n,i){let r={},s={};function o(p,x){const y=x.program;i.uniformBlockBinding(p,y,r[p.id])}function a(p,x){let y=r[p.id];y===void 0&&(_(p),y=l(p),r[p.id]=y,p.addEventListener("dispose",v));const w=x.program;i.updateUBOMapping(p,w);const E=e.render.frame;s[p.id]!==E&&(u(p),s[p.id]=E)}function l(p){const x=t.createBuffer(),y=p.__size,w=p.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,y,w),t.bindBuffer(t.UNIFORM_BUFFER,null),x}function u(p){const x=r[p.id],y=p.uniforms,w=p.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let E=0,g=y.length;E<g;E++){const S=y[E];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)h(S[C],E,C,w);else h(S,E,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(p,x,y,w){if(c(p,x,y,w)===!0){const E=p.__offset,g=p.value;if(Array.isArray(g)){let S=0;for(let C=0;C<g.length;C++){const A=g[C],L=M(A,!0);f(A,p.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,p.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,p.__data)}}function f(p,x,y){typeof p=="number"||typeof p=="boolean"?x[y]=p:p.isMatrix3?(x[y]=p.elements[0],x[y+1]=p.elements[1],x[y+2]=p.elements[2],x[y+3]=0,x[y+4]=p.elements[3],x[y+5]=p.elements[4],x[y+6]=p.elements[5],x[y+7]=0,x[y+8]=p.elements[6],x[y+9]=p.elements[7],x[y+10]=p.elements[8],x[y+11]=0):ArrayBuffer.isView(p)?x.set(p.subarray(0,x.length-y),y):p.toArray(x,y)}function c(p,x,y,w){const E=p.value,g=x+"_"+y;if(Array.isArray(E)){w[g]===void 0&&(w[g]=[]);const S=w[g];let C=!1;for(let A=0;A<E.length;A++)m(E[A],S,A)===!0&&(C=!0);return C}return m(E,w,g)}function m(p,x,y){if(x[y]===void 0)return typeof p=="number"||typeof p=="boolean"?x[y]=p:ArrayBuffer.isView(p)?x[y]=p.slice():x[y]=p.clone(),!0;{const w=x[y];if(typeof p=="number"||typeof p=="boolean"){if(w!==p)return x[y]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(w.equals(p)===!1)return w.copy(p),!0}}return!1}function _(p){const x=p.uniforms;let y=0;const w=16;for(let g=0,S=x.length;g<S;g++){const C=Array.isArray(x[g])?x[g]:[x[g]];for(let A=0,L=C.length;A<L;A++){const D=C[A],F=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(x[g])||Array.isArray(D.value);let $=y;for(let U=0,W=F.length;U<W;U++){const B=F[U],q=M(B,O),ne=y%w,ae=ne%q.boundary,we=ne+ae;y+=ae,we!==0&&w-we<q.storage&&(y+=w-we),U===0&&($=y),y+=q.storage}const H=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new H((y-$)/Float32Array.BYTES_PER_ELEMENT),D.__offset=$}}const E=y%w;return E>0&&(y+=w-E),p.__size=y,p.__cache={},this}function M(p,x){const y={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(y.boundary=4,y.storage=4):p.isVector2?(y.boundary=8,y.storage=8):p.isVector3||p.isColor?(y.boundary=16,y.storage=12):p.isVector4?(y.boundary=16,y.storage=16):p.isMatrix3?(y.boundary=16,y.storage=48):p.isMatrix4?(y.boundary=16,y.storage=64):p.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(y.boundary=16,y.storage=p.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",p),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(p){const x=p.target;x.removeEventListener("dispose",v),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const p in r)t.deleteBuffer(r[p]);r={},s={}}return{bind:o,update:a,dispose:d}}const kb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bi=null;function Bb(){return Bi===null&&(Bi=new Jp(kb,16,16,ws,kn),Bi.name="DFG_LUT",Bi.minFilter=$n,Bi.magFilter=$n,Bi.wrapS=rr,Bi.wrapT=rr,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}class Hb{constructor(e={}){const{canvas:n=o1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:c=!1,outputBufferType:m=oi}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;const M=m,v=new Set([$p,qp,Yp]),d=new Set([oi,Yi,Ka,Ro,Vp,Wp]),p=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const g=[],S=[];let C=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let L=!1,D=null,F=null,O=null,$=null;this._outputColorSpace=Wn;let H=0,U=0,W=null,B=-1,q=null;const ne=new Gt,ae=new Gt;let we=null;const Z=new qe(0);let de=0,pe=n.width,me=n.height,_e=1,De=null,Qe=null;const Ue=new Gt(0,0,pe,me),Ke=new Gt(0,0,pe,me);let Xe=!1;const Ae=new Qa,nt=new jp;let Et=!1,Je=!1;const rt=new At,Ot=new Y,St=new Gt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function zt(){return W===null?_e:1}let X=i;function st(b,G){return n.getContext(b,G)}let et,ht,xe,mt,Me,Ve,P,T,R,V,k,re,oe,I,K,le,N,ee,j,z,Q,ie,ue;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Up}`),n.addEventListener("webglcontextlost",Re,!1),n.addEventListener("webglcontextrestored",We,!1),n.addEventListener("webglcontextcreationerror",Se,!1),X===null){const G="webgl2";if(X=st(G,b),X===null)throw st(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ye()}catch(b){throw n.removeEventListener("webglcontextlost",Re,!1),n.removeEventListener("webglcontextrestored",We,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),yt("WebGLRenderer: "+b.message),b}function ye(){et=new WT(X),et.init(),Q=new Lb(X,et),ht=new IT(X,et,e,Q),xe=new Cb(X,et),ht.reversedDepthBuffer&&c&&xe.buffers.depth.setReversed(!0),F=X.createFramebuffer(),O=X.createFramebuffer(),$=X.createFramebuffer(),mt=new qT(X),Me=new mb,Ve=new Pb(X,et,xe,Me,ht,Q,mt),P=new VT(A),T=new K1(X),ie=new LT(X,T),R=new XT(X,T,mt,ie),V=new KT(X,R,T,ie,mt),ee=new $T(X,ht,Ve),K=new NT(Me),k=new pb(A,P,et,ht,ie,K),re=new Ob(A,Me),oe=new vb,I=new wb(et),N=new PT(A,P,xe,V,_,l),le=new Rb(A,V,ht),ue=new zb(X,mt,ht,xe),j=new DT(X,et,mt),z=new YT(X,et,mt),mt.programs=k.programs,A.capabilities=ht,A.extensions=et,A.properties=Me,A.renderLists=oe,A.shadowMap=le,A.state=xe,A.info=mt}M!==oi&&(C=new QT(M,n.width,n.height,a,r,s));const fe=new Ub(A,X);this.xr=fe,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const b=et.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=et.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(b){b!==void 0&&(_e=b,this.setSize(pe,me,!1))},this.getSize=function(b){return b.set(pe,me)},this.setSize=function(b,G,se=!0){if(fe.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=b,me=G,n.width=Math.floor(b*_e),n.height=Math.floor(G*_e),se===!0&&(n.style.width=b+"px",n.style.height=G+"px"),C!==null&&C.setSize(n.width,n.height),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(pe*_e,me*_e).floor()},this.setDrawingBufferSize=function(b,G,se){pe=b,me=G,_e=se,n.width=Math.floor(b*se),n.height=Math.floor(G*se),this.setViewport(0,0,b,G)},this.setEffects=function(b){if(M===oi){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let G=0;G<b.length;G++)if(b[G].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ne)},this.getViewport=function(b){return b.copy(Ue)},this.setViewport=function(b,G,se,J){b.isVector4?Ue.set(b.x,b.y,b.z,b.w):Ue.set(b,G,se,J),xe.viewport(ne.copy(Ue).multiplyScalar(zt()).round())},this.getScissor=function(b){return b.copy(Ke)},this.setScissor=function(b,G,se,J){b.isVector4?Ke.set(b.x,b.y,b.z,b.w):Ke.set(b,G,se,J),xe.scissor(ae.copy(Ke).multiplyScalar(zt()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(b){xe.setScissorTest(Xe=b)},this.setOpaqueSort=function(b){De=b},this.setTransparentSort=function(b){Qe=b},this.getClearColor=function(b){return b.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,se=!0){let J=0;if(b){let te=!1;if(W!==null){const Te=W.texture.format;te=v.has(Te)}if(te){const Te=W.texture.type,Ie=d.has(Te),Ee=N.getClearColor(),Ce=N.getClearAlpha(),he=Ee.r,ke=Ee.g,ut=Ee.b;Ie?(p[0]=he,p[1]=ke,p[2]=ut,p[3]=Ce,X.clearBufferuiv(X.COLOR,0,p)):(x[0]=he,x[1]=ke,x[2]=ut,x[3]=Ce,X.clearBufferiv(X.COLOR,0,x))}else J|=X.COLOR_BUFFER_BIT}G&&(J|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(J|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&X.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){n.removeEventListener("webglcontextlost",Re,!1),n.removeEventListener("webglcontextrestored",We,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),N.dispose(),oe.dispose(),I.dispose(),Ve.dispose(),Me.dispose(),P.dispose(),V.dispose(),R.dispose(),ie.dispose(),ue.dispose(),k.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",yn),fe.removeEventListener("sessionend",Vn),ce.stop()};function Re(b){b.preventDefault(),oc("WebGLRenderer: Context Lost."),L=!0}function We(){oc("WebGLRenderer: Context Restored."),L=!1;const b=mt.autoReset,G=le.enabled,se=le.autoUpdate,J=le.needsUpdate,te=le.type;ye(),mt.autoReset=b,le.enabled=G,le.autoUpdate=se,le.needsUpdate=J,le.type=te}function Se(b){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ye(b){const G=b.target;G.removeEventListener("dispose",Ye),ze(G)}function ze(b){it(b),Me.remove(b)}function it(b){const G=Me.get(b).programs;G!==void 0&&(G.forEach(function(se){k.releaseProgram(se)}),b.isShaderMaterial&&k.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,se,J,te,Te){G===null&&(G=lt);const Ie=te.isMesh&&te.matrixWorld.determinantAffine()<0,Ee=ti(b,G,se,J,te);xe.setMaterial(J,Ie);let Ce=se.index,he=1;if(J.wireframe===!0){if(Ce=R.getWireframeAttribute(se),Ce===void 0)return;he=2}const ke=se.drawRange,ut=se.attributes.position;let Be=ke.start*he,ct=(ke.start+ke.count)*he;Te!==null&&(Be=Math.max(Be,Te.start*he),ct=Math.min(ct,(Te.start+Te.count)*he)),Ce!==null?(Be=Math.max(Be,0),ct=Math.min(ct,Ce.count)):ut!=null&&(Be=Math.max(Be,0),ct=Math.min(ct,ut.count));const Qt=ct-Be;if(Qt<0||Qt===1/0)return;ie.setup(te,J,Ee,se,Ce);let Lt,Ct=j;if(Ce!==null&&(Lt=T.get(Ce),Ct=z,Ct.setIndex(Lt)),te.isMesh)J.wireframe===!0?(xe.setLineWidth(J.wireframeLinewidth*zt()),Ct.setMode(X.LINES)):Ct.setMode(X.TRIANGLES);else if(te.isLine){let Sn=J.linewidth;Sn===void 0&&(Sn=1),xe.setLineWidth(Sn*zt()),te.isLineSegments?Ct.setMode(X.LINES):te.isLineLoop?Ct.setMode(X.LINE_LOOP):Ct.setMode(X.LINE_STRIP)}else te.isPoints?Ct.setMode(X.POINTS):te.isSprite&&Ct.setMode(X.TRIANGLES);if(te.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Ct.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const Sn=te._multiDrawStarts,He=te._multiDrawCounts,Dn=te._multiDrawCount,wt=Ce?T.get(Ce).bytesPerElement:1,es=Me.get(J).currentProgram.getUniforms();for(let Mn=0;Mn<Dn;Mn++)es.setValue(X,"_gl_DrawID",Mn),Ct.render(Sn[Mn]/wt,He[Mn])}else if(te.isInstancedMesh)Ct.renderInstances(Be,Qt,te.count);else if(se.isInstancedBufferGeometry){const Sn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,He=Math.min(se.instanceCount,Sn);Ct.renderInstances(Be,Qt,He)}else Ct.render(Be,Qt)};function Mt(b,G,se,J){D!==null&&b.isNodeMaterial&&D.setObject(J,b),Et===!0&&K.setState(b,se,!1),b.transparent===!0&&b.side===vi&&b.forceSinglePass===!1?(b.side=jn,b.needsUpdate=!0,gt(b,G,J),b.side=Ss,b.needsUpdate=!0,gt(b,G,J),b.side=vi):gt(b,G,J)}this.compile=function(b,G,se=null){se===null&&(se=b),D!==null&&D.renderStart(b,G,se),E=I.get(se),E.init(G),S.push(E),se.traverseVisible(function(te){te.isLight&&te.layers.test(G.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),b!==se&&b.traverseVisible(function(te){te.isLight&&te.layers.test(G.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),Je=this.localClippingEnabled,Et=K.init(this.clippingPlanes,Je),Et===!0&&K.setGlobalState(this.clippingPlanes,G),D!==null&&le.render(E.state.shadowsArray,se,G);const J=new Set;return b.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Te=te.material;if(Te)if(Array.isArray(Te))for(let Ie=0;Ie<Te.length;Ie++){const Ee=Te[Ie];Mt(Ee,se,G,te),J.add(Ee)}else Mt(Te,se,G,te),J.add(Te)}),E=S.pop(),D!==null&&D.renderEnd(),J},this.compileAsync=function(b,G,se=null){const J=this.compile(b,G,se);return new Promise(te=>{function Te(){if(J.forEach(function(Ie){const Ce=Me.get(Ie).currentProgram;(Ce===void 0||Ce.isReady())&&J.delete(Ie)}),J.size===0){te(b);return}setTimeout(Te,10)}et.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Zt=null;function di(b){Zt&&Zt(b)}function yn(){ce.stop()}function Vn(){ce.start()}const ce=new Gx;ce.setAnimationLoop(di),typeof self<"u"&&ce.setContext(self),this.setAnimationLoop=function(b){Zt=b,fe.setAnimationLoop(b),b===null?ce.stop():ce.start()},fe.addEventListener("sessionstart",yn),fe.addEventListener("sessionend",Vn),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(b,G);const se=fe.enabled===!0&&fe.isPresenting===!0,J=C!==null&&(W===null||se)&&C.begin(A,W);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(G),G=fe.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,G,W),E=I.get(b,S.length),E.init(G),E.state.textureUnits=Ve.getTextureUnits(),S.push(E),rt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?nt.setFromArrayCamera(G):Ae.setFromProjectionMatrix(rt,Ni,G.reversedDepth),Je=this.localClippingEnabled,Et=K.init(this.clippingPlanes,Je),w=oe.get(b,g.length),w.init(),g.push(w),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){const Ie=A.xr.getDepthSensingMesh();Ie!==null&&Le(Ie,G,-1/0,A.sortObjects)}Le(b,G,0,A.sortObjects),w.finish(),D!==null&&D.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(De,Qe),It=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,It&&N.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),Et===!0&&K.beginShadows();const te=E.state.shadowsArray;if(le.render(te,b,G),Et===!0&&K.endShadows(),(J&&C.hasRenderPass())===!1){const Ie=w.opaque,Ee=w.transmissive;if(E.setupLights(),G.isArrayCamera){const Ce=G.cameras;if(Ee.length>0)for(let he=0,ke=Ce.length;he<ke;he++){const ut=Ce[he];ot(Ie,Ee,b,ut)}It&&N.render(b);for(let he=0,ke=Ce.length;he<ke;he++){const ut=Ce[he];ge(w,b,ut,ut.viewport)}}else Ee.length>0&&ot(Ie,Ee,b,G),It&&N.render(b),ge(w,b,G)}W!==null&&U===0&&(Ve.updateMultisampleRenderTarget(W),Ve.updateRenderTargetMipmap(W)),J&&C.end(A),b.isScene===!0&&b.onAfterRender(A,b,G),ie.resetDefaultState(),B=-1,q=null,S.pop(),S.length>0?(E=S[S.length-1],Ve.setTextureUnits(E.state.textureUnits),Et===!0&&K.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,D!==null&&D.renderEnd()};function Le(b,G,se,J){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)se=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){const Ie=G.isArrayCamera?nt:Ae;if(!b.frustumCulled||b.intersectsFrustum(Ie)){J&&St.setFromMatrixPosition(b.matrixWorld).applyMatrix4(rt);const Ee=V.update(b),Ce=b.material;Ce.visible&&w.push(b,Ee,Ce,se,St.z,null,G)}}else if(b.isMesh||b.isLine||b.isPoints){const Ie=G.isArrayCamera?nt:Ae;if(!b.frustumCulled||b.intersectsFrustum(Ie)){const Ee=V.update(b),Ce=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),St.copy(b.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),St.copy(Ee.boundingSphere.center)),St.applyMatrix4(b.matrixWorld).applyMatrix4(rt)),Array.isArray(Ce)){const he=Ee.groups;for(let ke=0,ut=he.length;ke<ut;ke++){const Be=he[ke],ct=Ce[Be.materialIndex];ct&&ct.visible&&w.push(b,Ee,ct,se,St.z,Be,G)}}else Ce.visible&&w.push(b,Ee,Ce,se,St.z,null,G)}}}const Te=b.children;for(let Ie=0,Ee=Te.length;Ie<Ee;Ie++)Le(Te[Ie],G,se,J)}function ge(b,G,se,J){const{opaque:te,transmissive:Te,transparent:Ie}=b;E.setupLightsView(se),Et===!0&&K.setGlobalState(A.clippingPlanes,se),J&&xe.viewport(ne.copy(J)),te.length>0&&je(te,G,se),Te.length>0&&je(Te,G,se),Ie.length>0&&je(Ie,G,se),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function ot(b,G,se,J){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[J.id]===void 0){const Be=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[J.id]=new Bn(1,1,{generateMipmaps:!0,type:Be?kn:oi,minFilter:Dr,samples:Math.max(4,ht.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const Te=E.state.transmissionRenderTarget[J.id],Ie=J.viewport||ne;Te.setSize(Ie.z*A.transmissionResolutionScale,Ie.w*A.transmissionResolutionScale);const Ee=A.getRenderTarget(),Ce=A.getActiveCubeFace(),he=A.getActiveMipmapLevel();A.setRenderTarget(Te),A.getClearColor(Z),de=A.getClearAlpha(),de<1&&A.setClearColor(16777215,.5),A.clear(),It&&N.render(se);const ke=A.toneMapping;A.toneMapping=ar;const ut=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),E.setupLightsView(J),Et===!0&&K.setGlobalState(A.clippingPlanes,J),je(b,se,J),Ve.updateMultisampleRenderTarget(Te),Ve.updateRenderTargetMipmap(Te),et.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ct=0,Qt=G.length;ct<Qt;ct++){const Lt=G[ct],{object:Ct,geometry:Sn,material:He,group:Dn}=Lt;if(He.side===vi&&Ct.layers.test(J.layers)){const wt=He.side;He.side=jn,He.needsUpdate=!0,Ne(Ct,se,J,Sn,He,Dn),He.side=wt,He.needsUpdate=!0,Be=!0}}Be===!0&&(Ve.updateMultisampleRenderTarget(Te),Ve.updateRenderTargetMipmap(Te))}A.setRenderTarget(Ee,Ce,he),A.setClearColor(Z,de),ut!==void 0&&(J.viewport=ut),A.toneMapping=ke}function je(b,G,se){const J=G.isScene===!0?G.overrideMaterial:null;for(let te=0,Te=b.length;te<Te;te++){const Ie=b[te],{object:Ee,geometry:Ce,group:he}=Ie;let ke=Ie.material;ke.allowOverride===!0&&J!==null&&(ke=J),Ee.layers.test(se.layers)&&Ne(Ee,G,se,Ce,ke,he)}}function Ne(b,G,se,J,te,Te){D!==null&&te.isNodeMaterial&&D.setObject(b,te),b.onBeforeRender(A,G,se,J,te,Te),b.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),te.onBeforeRender(A,G,se,J,b,Te),te.transparent===!0&&te.side===vi&&te.forceSinglePass===!1?(te.side=jn,te.needsUpdate=!0,A.renderBufferDirect(se,G,J,te,b,Te),te.side=Ss,te.needsUpdate=!0,A.renderBufferDirect(se,G,J,te,b,Te),te.side=vi):A.renderBufferDirect(se,G,J,te,b,Te),b.onAfterRender(A,G,se,J,te,Te)}function Pt(b){let G=0;for(const se of b)se.texture!==null&&G++;return G}function gt(b,G,se){G.isScene!==!0&&(G=lt);const J=Me.get(b),te=E.state.lights,Te=E.state.shadowsArray,Ie=te.state.version,Ee=k.getParameters(b,te.state,Te,G,se,E.state.lightProbeGridArray),Ce=k.getProgramCacheKey(Ee);let he=J.programs;J.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?G.environment:null,J.fog=G.fog;const ke=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;J.envMap=P.get(b.envMap||J.environment,ke),J.envMapRotation=J.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,he===void 0&&(b.addEventListener("dispose",Ye),he=new Map,J.programs=he,J.programVariants=new Map);let ut=he.get(Ce);if(ut!==void 0){if(J.currentProgram===ut&&J.lightsStateVersion===Ie)return qi(b,Ee),ut}else Ee.uniforms=k.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,se,Ee),b.onBeforeCompile(Ee,A),ut=k.acquireProgram(Ee,Ce),he.set(Ce,ut),J.uniforms=Ee.uniforms;const Be=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Be.clippingPlanes=K.uniform),qi(b,Ee),J.needsLights=ko(b),J.lightsStateVersion=Ie,J.needsLights&&(Be.ambientLightColor.value=te.state.ambient,Be.lightProbe.value=te.state.probe,Be.sunLights.value=te.state.sun,Be.sunLightShadows.value=te.state.sunShadow,Be.directionalLights.value=te.state.directional,Be.directionalLightShadows.value=te.state.directionalShadow,Be.spotLights.value=te.state.spot,Be.spotLightShadows.value=te.state.spotShadow,Be.rectAreaLights.value=te.state.rectArea,Be.ltc_1.value=te.state.rectAreaLTC1,Be.ltc_2.value=te.state.rectAreaLTC2,Be.pointLights.value=te.state.point,Be.pointLightShadows.value=te.state.pointShadow,Be.hemisphereLights.value=te.state.hemi,Be.sunShadowMatrix.value=te.state.sunShadowMatrix,Be.sunShadowCascade.value=te.state.sunShadowCascade,Be.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Be.spotLightMatrix.value=te.state.spotLightMatrix,Be.spotLightMap.value=te.state.spotLightMap,Be.pointShadowMatrix.value=te.state.pointShadowMatrix),J.numLightProbeGrids=Pt(E.state.lightProbeGridArray),J.currentProgram=ut,J.uniformsList=null,ut}function hn(b,G,se,J,te){const Te=Me.get(b),Ie=Te.currentProgram.id+","+J+","+te;let Ee=Te.programVariants.get(Ie);return Ee===void 0?(Ee=gt(b,G,se),Te.programVariants.set(Ie,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=J,Te.toneMapping=te),Ee}function Yt(b){if(b.uniformsList===null){const G=b.currentProgram.getUniforms();b.uniformsList=Ru.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function qi(b,G){const se=Me.get(b);se.outputColorSpace=G.outputColorSpace,se.batching=G.batching,se.batchingColor=G.batchingColor,se.instancing=G.instancing,se.instancingColor=G.instancingColor,se.instancingMorph=G.instancingMorph,se.skinning=G.skinning,se.morphTargets=G.morphTargets,se.morphNormals=G.morphNormals,se.morphColors=G.morphColors,se.morphTargetsCount=G.morphTargetsCount,se.numClippingPlanes=G.numClippingPlanes,se.numIntersection=G.numClipIntersection,se.vertexAlphas=G.vertexAlphas,se.vertexTangents=G.vertexTangents,se.toneMapping=G.toneMapping}function ti(b,G,se,J,te){G.isScene!==!0&&(G=lt),Ve.resetTextureUnits();const Te=G.fog,Ie=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?G.environment:null,Ee=W===null?A.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:dt.workingColorSpace,Ce=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,he=P.get(J.envMap||Ie,Ce),ke=J.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ut=!!se.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Be=!!se.morphAttributes.position,ct=!!se.morphAttributes.normal,Qt=!!se.morphAttributes.color;let Lt=ar;J.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Lt=A.toneMapping);const Ct=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Sn=Ct!==void 0?Ct.length:0,He=Me.get(J),Dn=E.state.lights;if(Et===!0&&(Je===!0||b!==q)){const Bt=b===q&&J.id===B;K.setState(J,b,Bt)}let wt=!1,es=!1;J.version===He.__version?He.needsLights&&He.lightsStateVersion!==Dn.state.version||te.isBatchedMesh&&He.batching===!1||!te.isBatchedMesh&&He.batching===!0||te.isBatchedMesh&&He.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&He.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&He.instancing===!1||!te.isInstancedMesh&&He.instancing===!0||te.isSkinnedMesh&&He.skinning===!1||!te.isSkinnedMesh&&He.skinning===!0||te.isInstancedMesh&&He.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&He.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&He.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&He.instancingMorph===!1&&te.morphTexture!==null||He.envMap!==he||J.fog===!0&&He.fog!==Te||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==K.numPlanes||He.numIntersection!==K.numIntersection)||He.vertexAlphas!==ke||He.vertexTangents!==ut||He.morphTargets!==Be||He.morphNormals!==ct||He.morphColors!==Qt||He.morphTargetsCount!==Sn||He.numLightProbeGrids!==Pt(E.state.lightProbeGridArray)?wt=!0:(He.outputColorSpace!==Ee||He.toneMapping!==Lt)&&(es=!0):(wt=!0,He.__version=J.version);let Mn=He.currentProgram;(wt===!0||es===!0)&&(Mn=es===!0?hn(J,G,te,Ee,Lt):gt(J,G,te),D&&J.isNodeMaterial&&D.onUpdateProgram(J,Mn,He));let ol=!1,pr=!1,ts=!1;const _t=Mn.getUniforms(),pn=He.uniforms;if(xe.useProgram(Mn.program)&&(ol=!0,pr=!0,ts=!0),J.id!==B&&(B=J.id,pr=!0),ol||q!==b){xe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),_t.setValue(X,"projectionMatrix",b.projectionMatrix),_t.setValue(X,"viewMatrix",b.matrixWorldInverse);const ln=_t.map.cameraPosition;ln!==void 0&&ln.setValue(X,Ot.setFromMatrixPosition(b.matrixWorld)),ht.logarithmicDepthBuffer&&_t.setValue(X,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&_t.setValue(X,"isOrthographic",b.isOrthographicCamera===!0),q!==b&&(q=b,pr=!0,ts=!0)}if(He.needsLights&&(Dn.state.sunShadowMap.length>0&&_t.setValue(X,"sunShadowMap",Dn.state.sunShadowMap,Ve),Dn.state.directionalShadowMap.length>0&&_t.setValue(X,"directionalShadowMap",Dn.state.directionalShadowMap,Ve),Dn.state.spotShadowMap.length>0&&_t.setValue(X,"spotShadowMap",Dn.state.spotShadowMap,Ve),Dn.state.pointShadowMap.length>0&&_t.setValue(X,"pointShadowMap",Dn.state.pointShadowMap,Ve)),te.isSkinnedMesh){_t.setOptional(X,te,"bindMatrix"),_t.setOptional(X,te,"bindMatrixInverse");const Bt=te.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),_t.setValue(X,"boneTexture",Bt.boneTexture,Ve))}te.isBatchedMesh&&(_t.setOptional(X,te,"batchingTexture"),_t.setValue(X,"batchingTexture",te._matricesTexture,Ve),_t.setOptional(X,te,"batchingIdTexture"),_t.setValue(X,"batchingIdTexture",te._indirectTexture,Ve),_t.setOptional(X,te,"batchingColorTexture"),te._colorsTexture!==null&&_t.setValue(X,"batchingColorTexture",te._colorsTexture,Ve));const wi=se.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&ee.update(te,se,Mn),(pr||He.receiveShadow!==te.receiveShadow)&&(He.receiveShadow=te.receiveShadow,_t.setValue(X,"receiveShadow",te.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&G.environment!==null&&(pn.envMapIntensity.value=G.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Bb()),pr){if(_t.setValue(X,"toneMappingExposure",A.toneMappingExposure),He.needsLights&&zo(pn,ts),Te&&J.fog===!0&&re.refreshFogUniforms(pn,Te),re.refreshMaterialUniforms(pn,J,_e,me,E.state.transmissionRenderTarget[b.id]),He.needsLights&&He.numLightProbeGrids>0){const Bt=y;let ln=0;for(const $i of E.state.lightProbeGridArray)$i.texture!==null&&(Bt.textures[ln]=$i.texture,Bt.min[ln]=$i.boundingBox.min,Bt.max[ln]=$i.boundingBox.max,Bt.resolution[ln]=$i.resolution,ln++);for(const $i in Bt)Bt[$i].length=ln;pn.probesSH.value=Bt.textures,pn.probesMin.value=Bt.min,pn.probesMax.value=Bt.max,pn.probesResolution.value=Bt.resolution}Ru.upload(X,Yt(He),pn,Ve)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ru.upload(X,Yt(He),pn,Ve),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&_t.setValue(X,"center",te.center),_t.setValue(X,"modelViewMatrix",te.modelViewMatrix),_t.setValue(X,"normalMatrix",te.normalMatrix),_t.setValue(X,"modelMatrix",te.matrixWorld),J.uniformsGroups!==void 0){const Bt=J.uniformsGroups;for(let ln=0,$i=Bt.length;ln<$i;ln++){const gm=Bt[ln];ue.update(gm,Mn),ue.bind(gm,Mn)}}return Mn}function zo(b,G){b.ambientLightColor.needsUpdate=G,b.lightProbe.needsUpdate=G,b.sunLights.needsUpdate=G,b.sunLightShadows.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function ko(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(b,G,se){const J=Me.get(b);J.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Me.get(b.texture).__webglTexture=G,Me.get(b.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:se,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){const se=Me.get(b);se.__webglFramebuffer=G,se.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,se=0){W=b,H=G,U=se;let J=null,te=!1,Te=!1;if(b){const Ee=Me.get(b);if(Ee.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(X.FRAMEBUFFER,Ee.__webglFramebuffer),ne.copy(b.viewport),ae.copy(b.scissor),we=b.scissorTest,xe.viewport(ne),xe.scissor(ae),xe.setScissorTest(we),B=-1;return}else if(Ee.__webglFramebuffer===void 0)Ve.setupRenderTarget(b);else if(Ee.__hasExternalTextures)Ve.rebindTextures(b,Me.get(b.texture).__webglTexture,Me.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ke=b.depthTexture;if(Ee.__boundDepthTexture!==ke){if(ke!==null&&Me.has(ke)&&(b.width!==ke.image.width||b.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(b)}}const Ce=b.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);const he=Me.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(he[G])?J=he[G][se]:J=he[G],te=!0):b.samples>0&&Ve.useMultisampledRTT(b)===!1?J=Me.get(b).__webglMultisampledFramebuffer:Array.isArray(he)?J=he[se]:J=he,ne.copy(b.viewport),ae.copy(b.scissor),we=b.scissorTest}else ne.copy(Ue).multiplyScalar(_e).floor(),ae.copy(Ke).multiplyScalar(_e).floor(),we=Xe;if(se!==0&&(J=F),xe.bindFramebuffer(X.FRAMEBUFFER,J)&&xe.drawBuffers(b,J),xe.viewport(ne),xe.scissor(ae),xe.setScissorTest(we),te){const Ee=Me.get(b.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ee.__webglTexture,se)}else if(Te){const Ee=G;for(let Ce=0;Ce<b.textures.length;Ce++){const he=Me.get(b.textures[Ce]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ce,he.__webglTexture,se,Ee)}}else if(b!==null&&se!==0){const Ee=Me.get(b.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ee.__webglTexture,se)}B=-1};function Ls(b){const G=Me.get(b);return(G.__readFormat!==b.format||G.__readType!==b.type)&&(G.__readFormat=b.format,G.__readType=b.type,G.__formatReadable=ht.textureFormatReadable(b.format),G.__typeReadable=ht.textureTypeReadable(b.type)),G}this.readRenderTargetPixels=function(b,G,se,J,te,Te,Ie,Ee=0){if(!(b&&b.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Me.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ce=Ce[Ie],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){xe.bindFramebuffer(X.FRAMEBUFFER,Ce);try{const he=b.textures[Ee],ke=he.format,ut=he.type;b.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ee);const Be=Ls(he);if(Be.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-J&&se>=0&&se<=b.height-te&&X.readPixels(G,se,J,te,Q.convert(ke),Q.convert(ut),Te)}finally{const he=W!==null?Me.get(W).__webglFramebuffer:null;xe.bindFramebuffer(X.FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(b,G,se,J,te,Te,Ie,Ee=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Me.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ce=Ce[Ie],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(G>=0&&G<=b.width-J&&se>=0&&se<=b.height-te){xe.bindFramebuffer(X.FRAMEBUFFER,Ce);const he=b.textures[Ee],ke=he.format,ut=he.type;b.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ee);const Be=Ls(he);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,ct),X.bufferData(X.PIXEL_PACK_BUFFER,Te.byteLength,X.STREAM_READ),X.readPixels(G,se,J,te,Q.convert(ke),Q.convert(ut),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);const Qt=W!==null?Me.get(W).__webglFramebuffer:null;xe.bindFramebuffer(X.FRAMEBUFFER,Qt);const Lt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await a1(X,Lt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,ct),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Te),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(ct),X.deleteSync(Lt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,se=0){const J=Math.pow(2,-se),te=Math.floor(b.image.width*J),Te=Math.floor(b.image.height*J),Ie=G!==null?G.x:0,Ee=G!==null?G.y:0;Ve.setTexture2D(b,0),X.copyTexSubImage2D(X.TEXTURE_2D,se,0,0,Ie,Ee,te,Te),xe.unbindTexture()},this.copyTextureToTexture=function(b,G,se=null,J=null,te=0,Te=0){let Ie,Ee,Ce,he,ke,ut,Be,ct,Qt;const Lt=b.isCompressedTexture?b.mipmaps[Te]:b.image;if(se!==null)Ie=se.max.x-se.min.x,Ee=se.max.y-se.min.y,Ce=se.isBox3?se.max.z-se.min.z:1,he=se.min.x,ke=se.min.y,ut=se.isBox3?se.min.z:0;else{const _t=Math.pow(2,-te);Ie=Math.floor(Lt.width*_t),Ee=Math.floor(Lt.height*_t),b.isDataArrayTexture?Ce=Lt.depth:b.isData3DTexture?Ce=Math.floor(Lt.depth*_t):Ce=1,he=0,ke=0,ut=0}J!==null?(Be=J.x,ct=J.y,Qt=J.z):(Be=0,ct=0,Qt=0);const Ct=Q.convert(G.format),Sn=Q.convert(G.type);let He;G.isData3DTexture?(Ve.setTexture3D(G,0),He=X.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ve.setTexture2DArray(G,0),He=X.TEXTURE_2D_ARRAY):(Ve.setTexture2D(G,0),He=X.TEXTURE_2D),xe.activeTexture(X.TEXTURE0),xe.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,G.flipY),xe.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),xe.pixelStorei(X.UNPACK_ALIGNMENT,G.unpackAlignment);const Dn=xe.getParameter(X.UNPACK_ROW_LENGTH),wt=xe.getParameter(X.UNPACK_IMAGE_HEIGHT),es=xe.getParameter(X.UNPACK_SKIP_PIXELS),Mn=xe.getParameter(X.UNPACK_SKIP_ROWS),ol=xe.getParameter(X.UNPACK_SKIP_IMAGES);xe.pixelStorei(X.UNPACK_ROW_LENGTH,Lt.width),xe.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Lt.height),xe.pixelStorei(X.UNPACK_SKIP_PIXELS,he),xe.pixelStorei(X.UNPACK_SKIP_ROWS,ke),xe.pixelStorei(X.UNPACK_SKIP_IMAGES,ut);const pr=b.isDataArrayTexture||b.isData3DTexture,ts=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){const _t=Me.get(b),pn=Me.get(G),wi=Me.get(_t.__renderTarget),Bt=Me.get(pn.__renderTarget);xe.bindFramebuffer(X.READ_FRAMEBUFFER,wi.__webglFramebuffer),xe.bindFramebuffer(X.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let ln=0;ln<Ce;ln++)pr&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Me.get(b).__webglTexture,te,ut+ln),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Me.get(G).__webglTexture,Te,Qt+ln)),X.blitFramebuffer(he,ke,he+Ie,ke+Ee,Be,ct,Be+Ie,ct+Ee,X.DEPTH_BUFFER_BIT,X.NEAREST);xe.bindFramebuffer(X.READ_FRAMEBUFFER,null),xe.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(te!==0||b.isRenderTargetTexture||Me.has(b)){const _t=Me.get(b),pn=Me.get(G);xe.bindFramebuffer(X.READ_FRAMEBUFFER,O),xe.bindFramebuffer(X.DRAW_FRAMEBUFFER,$);for(let wi=0;wi<Ce;wi++)pr?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,_t.__webglTexture,te,ut+wi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,_t.__webglTexture,te),ts?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,pn.__webglTexture,Te,Qt+wi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,pn.__webglTexture,Te),te!==0?X.blitFramebuffer(he,ke,he+Ie,ke+Ee,Be,ct,Be+Ie,ct+Ee,X.COLOR_BUFFER_BIT,X.NEAREST):ts?X.copyTexSubImage3D(He,Te,Be,ct,Qt+wi,he,ke,Ie,Ee):X.copyTexSubImage2D(He,Te,Be,ct,he,ke,Ie,Ee);xe.bindFramebuffer(X.READ_FRAMEBUFFER,null),xe.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else ts?b.isDataTexture||b.isData3DTexture?X.texSubImage3D(He,Te,Be,ct,Qt,Ie,Ee,Ce,Ct,Sn,Lt.data):G.isCompressedArrayTexture?X.compressedTexSubImage3D(He,Te,Be,ct,Qt,Ie,Ee,Ce,Ct,Lt.data):X.texSubImage3D(He,Te,Be,ct,Qt,Ie,Ee,Ce,Ct,Sn,Lt):b.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Te,Be,ct,Ie,Ee,Ct,Sn,Lt.data):b.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Te,Be,ct,Lt.width,Lt.height,Ct,Lt.data):X.texSubImage2D(X.TEXTURE_2D,Te,Be,ct,Ie,Ee,Ct,Sn,Lt);xe.pixelStorei(X.UNPACK_ROW_LENGTH,Dn),xe.pixelStorei(X.UNPACK_IMAGE_HEIGHT,wt),xe.pixelStorei(X.UNPACK_SKIP_PIXELS,es),xe.pixelStorei(X.UNPACK_SKIP_ROWS,Mn),xe.pixelStorei(X.UNPACK_SKIP_IMAGES,ol),Te===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&X.generateMipmap(He),xe.unbindTexture()},this.initRenderTarget=function(b){Me.get(b).__webglFramebuffer===void 0&&Ve.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ve.setTextureCube(b,0):b.isData3DTexture?Ve.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ve.setTexture2DArray(b,0):Ve.setTexture2D(b,0),xe.unbindTexture()},this.resetState=function(){H=0,U=0,W=null,xe.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),n.unpackColorSpace=dt._getUnpackColorSpace()}}const Cu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Oo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Gb=new sm(-1,1,1,-1,0,1);class Vb extends Kt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}}const Wb=new Vb;class am{constructor(e){this._mesh=new Oe(Wb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Gb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Xb extends Oo{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Kn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ja.clone(e.uniforms),this.material=new Kn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new am(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Dg extends Oo{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Yb extends Oo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class qb{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new Ge);this._width=i.width,this._height=i.height,n=new Bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xb(Cu),this.copyPass.material.blending=ps,this.timer=new Y1}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Dg!==void 0&&(o instanceof Dg?i=!0:o instanceof Yb&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $b extends Oo{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new qe}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const Kb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Do extends Oo{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ge(e.x,e.y):new Ge(256,256),this.clearColor=new qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Bn(s,o,{type:kn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new Bn(s,o,{type:kn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const c=new Bn(s,o,{type:kn,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+h,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),s=Math.round(s/2),o=Math.round(o/2)}const a=Kb;this.highPassUniforms=ja.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ge(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ja.clone(Cu.uniforms),this.blendMaterial=new Kn({uniforms:this.copyUniforms,vertexShader:Cu.vertexShader,fragmentShader:Cu.fragmentShader,premultipliedAlpha:!0,blending:Xr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qe,this._oldClearAlpha=1,this._basic=new Co,this._fsQuad=new am(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ge(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Do.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Do.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Kn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ge(.5,.5)},direction:{value:new Ge(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Kn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Do.BlurDirectionX=new Ge(1,0);Do.BlurDirectionY=new Ge(0,1);const tu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Zb extends Oo{constructor(){super(),this.isOutputPass=!0,this.uniforms=ja.clone(tu.uniforms),this.material=new zx({name:tu.name,uniforms:this.uniforms,vertexShader:tu.vertexShader,fragmentShader:tu.fragmentShader}),this._fsQuad=new am(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===Tt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Op?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ic?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Hp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===kp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Qb{constructor(e,n,i){this.particles=n,this.terrain=i,this.tiles=[],this.debris=[],this.tileHits=0,this.debrisHits=0;const r=new bt(.55,.07,.38),s=new ft({color:10504236,roughness:.7}),o=new Ja(.86,1,40).rotateX(-Math.PI/2);for(let f=0;f<10;f+=1){const c=new Oe(r,s);c.castShadow=!0,c.visible=!1,e.add(c);const m=new Co({color:16734762,transparent:!0,opacity:0,depthWrite:!1,blending:Xr}),_=new Oe(o,m);_.visible=!1,e.add(_),this.tiles.push({active:!1,x:0,z:0,ground:0,left:0,total:1,mesh:c,ring:_,ringMaterial:m,spin:0})}const a=new bt(1,.7,1),l=new Xn(.28,.32,2.4,8).rotateZ(Math.PI/2),u=new Xn(.42,.42,.9,12),h=[new ft({color:6965802,roughness:.8}),new ft({color:4864554,roughness:.9}),new ft({color:3824234,roughness:.5,metalness:.3})];for(let f=0;f<12;f+=1){const c=f%3,m=new Oe(c===0?a:c===1?l:u,h[c]);m.castShadow=!0,m.visible=!1,e.add(m),this.debris.push({active:!1,x:0,z:0,vx:0,vz:0,life:0,mesh:m,radius:c===1?1.2:.75,bob:Math.random()*6})}}get debrisAfloat(){let e=0;for(const n of this.debris)n.active&&(e+=1);return e}clear(){for(const e of this.tiles)e.active=!1,e.mesh.visible=!1,e.ring.visible=!1;for(const e of this.debris)e.active=!1,e.mesh.visible=!1;this.tileHits=0,this.debrisHits=0}sinkNear(e,n,i){for(const r of this.debris)if(!(!r.active||r.life<=.6)&&Math.hypot(r.x-e,r.z-n)<i)return r.life=.6,r.vx=0,r.vz=0,!0;return!1}dropTile(e,n,i,r){const s=this.tiles.find(o=>!o.active);s&&(s.active=!0,s.x=e,s.z=n,s.ground=this.terrain.groundY(e,n),s.left=i,s.total=i,s.spin=(Math.random()-.5)*14,s.ring.position.set(e,s.ground+.06,n),s.ring.visible=!0,r.sound("tileWarn"))}launch(e,n,i,r,s){const o=this.debris.find(l=>!l.active);if(!o)return!1;const a=Math.hypot(i-e,r-n)||1;return o.active=!0,o.x=e,o.z=n,o.vx=(i-e)/a*s,o.vz=(r-n)/a*s,o.life=22,o.mesh.visible=!0,o.mesh.rotation.set(0,Math.random()*Math.PI,0),!0}update(e,n,i,r,s,o){for(const a of this.tiles){if(!a.active)continue;a.left-=e;const l=1-a.left/a.total;a.ring.scale.setScalar(1.35-l*.55),a.ringMaterial.opacity=.25+l*.7,a.ring.position.y=Math.max(a.ground,i)+.06;const u=Math.min(.6,a.total);if(a.left<u){a.mesh.visible=!0;const h=1-a.left/u;a.mesh.position.set(a.x+(1-h)*1.4,a.ground+.1+(1-h*h)*10,a.z),a.mesh.rotation.set(n*a.spin,n*a.spin*.5,.3)}if(a.left<=0){a.active=!1,a.mesh.visible=!1,a.ring.visible=!1;const h=Math.max(a.ground,i)+.1;this.particles.burst(a.x,h,a.z,22,3.2,2.2,.6,.75,.32,.2,-8),o.sound("tileSmash"),Math.hypot(r.x-a.x,r.z-a.z)<1.25&&r.feet-r.ground<1.3&&o.hurt(s,a.x,a.z,"tile")&&(this.tileHits+=1)}}for(const a of this.debris){if(!a.active)continue;a.life-=e;const l=r.x-a.x,u=r.z-a.z,h=Math.hypot(l,u)||1,f=h<14?.9:.25;a.vx+=l/h*f*e,a.vz+=(u/h*f+.3)*e;const c=Math.hypot(a.vx,a.vz);c>4.2&&(a.vx*=4.2/c,a.vz*=4.2/c);const m=a.x+a.vx*e,_=a.z+a.vz*e;if(this.terrain.groundY(m,_)>i-.2||Math.abs(m)>36||_>27?(a.vx*=-.4,a.vz*=-.4,(this.terrain.groundY(a.x,a.z)>i-.3||c<.3)&&(a.life=Math.min(a.life,.6))):(a.x=m,a.z=_),a.bob+=e,a.mesh.position.set(a.x,i+.12+Math.sin(a.bob*2.4)*.08,a.z),a.mesh.rotation.y+=e*.4,a.mesh.rotation.x=Math.sin(a.bob*1.7)*.12,a.life<=.6&&(a.mesh.position.y-=(.6-Math.max(0,a.life))*1.4),a.life<=0){a.active=!1,a.mesh.visible=!1;continue}const v=r.feet<i+.25,d=Math.hypot(r.x-a.x,r.z-a.z);v&&d<a.radius+.4&&(o.hurt(s*.8,a.x,a.z,"debris")&&(this.debrisHits+=1,o.sound("debrisHit"),this.particles.burst(a.x,i+.2,a.z,18,2.5,1.6,.5,.6,.7,.8,-6)),a.vx=-a.vx*.6+(Math.random()-.5),a.vz=-a.vz*.6)}}}function Es(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function ms(t,e,n,i){const r=new Float32Array(t*t),s=Es(i);let o=.5,a=0,l=e;for(let u=0;u<n;u+=1){const h=new Float32Array(l*l);for(let c=0;c<h.length;c+=1)h[c]=s();const f=t/l;for(let c=0;c<t;c+=1){const m=c/f,_=Math.floor(m)%l,M=(_+1)%l;let v=m-Math.floor(m);v=v*v*(3-2*v);for(let d=0;d<t;d+=1){const p=d/f,x=Math.floor(p)%l,y=(x+1)%l;let w=p-Math.floor(p);w=w*w*(3-2*w);const E=h[_*l+x],g=h[_*l+y],S=h[M*l+x],C=h[M*l+y];r[c*t+d]+=o*(E+(g-E)*w+(S-E)*v+(E-g-S+C)*w*v)}}a+=o,o*=.5,l*=2}for(let u=0;u<r.length;u+=1)r[u]/=a;return r}function hc(t,e,n){const i=new Nx(t);return e&&(i.wrapS=Ms,i.wrapT=Ms),n&&(i.colorSpace=Wn),i.anisotropy=8,i.needsUpdate=!0,i}function pc(t){return t.getContext("2d")}function Jb(t,e){const i=t.canvas2d(512,512),r=pc(i),s=r.createImageData(512,512),o=ms(512,4,6,e),a=ms(512,3,4,e+11),l=ms(512,64,2,e+23);for(let h=0;h<512*512;h+=1){const f=.3+o[h]*1.15+(l[h]-.5)*.5;let c=.4*f,m=.42*f,_=.47*f;const M=Math.min(1,Math.max(0,(a[h]-.54)*7));c+=(.2*f-c)*M*.8,m+=(.33*f-m)*M*.8,_+=(.17*f-_)*M*.8,s.data[h*4]=Math.min(255,c*255),s.data[h*4+1]=Math.min(255,m*255),s.data[h*4+2]=Math.min(255,_*255),s.data[h*4+3]=255}r.putImageData(s,0,0);const u=Es(e+5);r.lineCap="round";for(let h=0;h<14;h+=1){let f=u()*512,c=u()*512,m=u()*Math.PI*2;r.strokeStyle=`rgba(12, 13, 16, ${.35+u()*.4})`,r.lineWidth=.8+u()*1.6,r.beginPath(),r.moveTo(f,c);const _=6+Math.floor(u()*10);for(let M=0;M<_;M+=1)m+=(u()-.5)*1.1,f+=Math.cos(m)*(8+u()*14),c+=Math.sin(m)*(8+u()*14),r.lineTo(f,c);r.stroke()}return hc(i,!0,!0)}function jb(t,e){const s=t.canvas2d(1024,1024),o=pc(s),a=t.canvas2d(1024,1024),l=pc(a),u=Es(e);o.fillStyle="#0d100b",o.fillRect(0,0,1024,1024),l.fillStyle="#000",l.fillRect(0,0,1024,1024);const h=[];for(let w=0;w<8*8;w+=1)h.push([(u()-.5)*128*.4,(u()-.5)*128*.4]);const f=(w,E)=>{const g=h[(E%8+8)%8*8+(w%8+8)%8];return[w*128+g[0],E*128+g[1]]},c=(w,E,g)=>[w[0]+(E[0]-w[0])*g,w[1]+(E[1]-w[1])*g],m=w=>{const E=w.reduce((D,F)=>D+F[0],0)/w.length,g=w.reduce((D,F)=>D+F[1],0)/w.length,S=74+Math.floor(u()*58),C=Math.floor(u()*12)-4,A=140+Math.floor(u()*100),L=.84+u()*.04;for(const D of[o,l]){D.fillStyle=D===o?`rgb(${S+C}, ${S+Math.floor(C/2)}, ${S+5-C})`:`rgb(${A}, ${A}, ${A})`,D.strokeStyle=D.fillStyle,D.lineJoin="round",D.lineWidth=9;for(let F=-1024;F<=1024;F+=1024)for(let O=-1024;O<=1024;O+=1024)D.beginPath(),w.forEach(($,H)=>{const U=E+($[0]-E)*L+O,W=g+($[1]-g)*L+F;H===0?D.moveTo(U,W):D.lineTo(U,W)}),D.closePath(),D.fill(),D.stroke()}};for(let w=0;w<8;w+=1)for(let E=0;E<8;E+=1){const g=f(E,w),S=f(E+1,w),C=f(E+1,w+1),A=f(E,w+1),L=u();if(L<.22){const D=.35+u()*.3;m([g,c(g,S,D),c(A,C,D),A]),m([c(g,S,D),S,C,c(A,C,D)])}else if(L<.44){const D=.35+u()*.3;m([g,S,c(S,C,D),c(g,A,D)]),m([c(g,A,D),c(S,C,D),C,A])}else m([g,S,C,A])}const _=o.getImageData(0,0,1024,1024),M=l.getImageData(0,0,1024,1024),v=ms(1024,4,7,e+3),d=ms(1024,5,5,e+17),p=ms(1024,128,2,e+29);for(let w=0;w<1024*1024;w+=1){const E=.9+p[w]*.2,g=(.45+v[w]*1.1)*E,S=_.data[w*4]<40,C=Math.min(1,Math.max(0,(d[w]-(S?.28:.55))*6));let A=_.data[w*4]*g,L=_.data[w*4+1]*g,D=_.data[w*4+2]*g;A+=(40*g-A)*C*.85,L+=(66*g-L)*C*.85,D+=(36*g-D)*C*.85,_.data[w*4]=Math.min(255,A),_.data[w*4+1]=Math.min(255,L),_.data[w*4+2]=Math.min(255,D);const F=Math.min(255,M.data[w*4]*(.6+v[w]*.7)*E+C*40);M.data[w*4]=F,M.data[w*4+1]=F,M.data[w*4+2]=F}const x=new Float32Array(1024*1024);for(let w=0;w<1024*1024;w+=1)x[w]=M.data[w*4];const y=1023;for(let w=0;w<3;w+=1)for(let E=0;E<1024;E+=1)for(let g=0;g<1024;g+=1){const S=E*1024+g;x[S]=(x[S]*2+x[E*1024+(g+1&y)]+x[E*1024+(g-1&y)]+x[(E+1&y)*1024+g]+x[(E-1&y)*1024+g])/6}for(let w=0;w<1024*1024;w+=1)M.data[w*4]=x[w],M.data[w*4+1]=x[w],M.data[w*4+2]=x[w];return o.putImageData(_,0,0),l.putImageData(M,0,0),{map:hc(s,!0,!0),bump:hc(a,!0,!1)}}function e2(t){const n=t.canvas2d(128,128),i=pc(n),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.55)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.12)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),hc(n,!1,!0)}const qt=5,lm=9,Ci=3,Ar=2,Pu=34,cn=27,Rn=7.1,Ut=t=>.6+Ar*t,$r=t=>cn-(lm+Ci)*t,Fn=t=>$r(t)-lm,Js=t=>$r(t)-lm/2,t2=Fn(qt-1)+.6,n2=cn-.6;class i2{constructor(){this.openings=[],this.posts=[],this.blocks=[];for(let e=0;e<qt-1;e+=1){const n=e%2===0;this.openings.push({band:e,x0:n?27.6:-Pu-1,x1:n?Pu+1:-27.6,open:!0})}}terraceAt(e){for(let n=0;n<qt;n+=1)if(e<=$r(n)+.001&&e>=Fn(n)-(n===qt-1?20:0))return n;return e>$r(0)?0:-1}bandAt(e){for(let n=0;n<qt-1;n+=1)if(e<Fn(n)&&e>Fn(n)-Ci)return n;return-1}openingAt(e,n){for(const i of this.openings)if(i.open&&i.band===e&&n>i.x0+.35&&n<i.x1-.35)return i;return null}groundY(e,n){if(n>cn)return-2.5;const i=this.terraceAt(n);if(i>=0)return Ut(i);const r=this.bandAt(n);if(r<0)return Ut(qt-1);const s=(Fn(r)-n)/Ci;return this.openingAt(r,e)?Ut(r)+Ar*Math.min(1,Math.max(0,s)):Ut(r+1)}walkable(e,n,i){if(Math.abs(e)>Pu||n<t2||n>n2)return!1;const r=this.bandAt(n);if(r>=0&&!this.openingAt(r,e))return!1;for(const s of this.posts){const o=e-s.x,a=n-s.z;if(o*o+a*a<(s.r+i)*(s.r+i))return!1}for(const s of this.blocks)if(e>s.x0-i&&e<s.x1+i&&n>s.z0-i&&n<s.z1+i)return!1;return!0}move(e,n,i,r,s,o){if(this.walkable(i,r,s)){o.x=i,o.z=r;return}if(this.walkable(i,n,s)){o.x=i,o.z=n;return}if(this.walkable(e,r,s)){o.x=e,o.z=r;return}o.x=e,o.z=n}reset(){for(const e of this.openings)e.x1-e.x0<6&&(e.open=!1)}}const Oh=4,mc=3,r2=4.4,s2=["Chai stall","Spice seller","Mango cart","Noodle stand","Silk bolts","Brass lamps","Marigold stall","Sweet shop","Tea leaves","Fish fry","Bangle seller","Kite maker"],o2=["awning","sandbag","lantern","lantern","awning","sandbag","sandbag","lantern","awning","awning","sandbag","lantern"],a2=[14173487,3116931,14722342,9060256,3960777,13193519,14711334,13778026,5216826,12729131,2981808,14266410],nu=2,Sr=46;function um(t){return t.getContext("2d")}function cm(t,e){const n=new Nx(t);return n.colorSpace=Wn,n.anisotropy=4,n.needsUpdate=!0,n}function l2(t,e,n){const i=t.canvas2d(256,256),r=um(i),s=Es(n),o=`#${e.getHexString()}`;r.fillStyle="#efe4cf",r.fillRect(0,0,256,256);const a=6+Math.floor(s()*3),l=256/a;for(let h=0;h<a;h+=2)r.fillStyle=o,r.fillRect(h*l,0,l,256);for(let h=0;h<900;h+=1)r.fillStyle=`rgba(20, 16, 12, ${s()*.08})`,r.fillRect(s()*256,s()*256,2+s()*6,1+s()*3);const u=r.createLinearGradient(0,0,0,256);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.35)"),r.fillStyle=u,r.fillRect(0,0,256,256),r.fillStyle=o;for(let h=0;h<256;h+=32)r.beginPath(),r.arc(h+16,236,16,0,Math.PI),r.fill();return cm(i)}function Ig(t,e){const n=t.canvas2d(256,256),i=um(n),r=Es(e),s=["#6b5a4a","#5a6470","#7a5f52","#59604f","#6f6a5c"];i.fillStyle=s[Math.floor(r()*s.length)],i.fillRect(0,0,256,256);for(let o=0;o<1400;o+=1)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,240,220"}, ${r()*.06})`,i.fillRect(r()*256,r()*256,3+r()*12,2+r()*8);for(let o=0;o<2;o+=1)for(let a=0;a<3;a+=1){const l=22+a*78,u=40+o*110,h=r()<.55;if(i.fillStyle="#2a211a",i.fillRect(l-4,u-4,58,76),h){const f=i.createLinearGradient(l,u,l,u+68);f.addColorStop(0,"#ffcf7a"),f.addColorStop(1,"#e08a3a"),i.fillStyle=f}else i.fillStyle="#141820";i.fillRect(l,u,50,68),i.fillStyle="#2a211a",i.fillRect(l+23,u,4,68),i.fillRect(l,u+32,50,4)}return cm(n)}function u2(t){const e=t.canvas2d(64,512),n=um(e);n.fillStyle="#e9e2d0",n.fillRect(0,0,64,512);for(let i=0;i<16;i+=1)n.fillStyle=i<3?"#c0281e":"#1d1d1d",n.fillRect(0,i*32,i%2===0?64:34,6);return cm(e)}function c2(){const e=ms(256,8,4,77),n=new Uint8Array(256*256*4);for(let r=0;r<256;r+=1)for(let s=0;s<256;s+=1){const o=r*256+s,a=e[r*256+(s+1)%256]-e[r*256+(s+256-1)%256],l=e[(r+1)%256*256+s]-e[(r+256-1)%256*256+s],u=-a*6,h=-l*6,f=Math.hypot(u,h,1);n[o*4]=Math.round((u/f*.5+.5)*255),n[o*4+1]=Math.round((h/f*.5+.5)*255),n[o*4+2]=Math.round((1/f*.5+.5)*255),n[o*4+3]=255}const i=new Jp(n,256,256,Ii);return i.wrapS=Ms,i.wrapT=Ms,i.needsUpdate=!0,i}function f2(t,e){const n=new i2,i=t.quality==="high",r=t.quality==="low";e.background=new qe(659223),e.fog=new Zp(725273,r?.03:.024);const s=new kx(6057878,2234383,.75);e.add(s);const o=new Nh(10335464,.65);o.position.set(-18,40,22),o.castShadow=!0;const a=i?2048:1024;o.shadow.mapSize.set(a,a),o.shadow.camera.left=-30,o.shadow.camera.right=30,o.shadow.camera.top=30,o.shadow.camera.bottom=-30,o.shadow.camera.near=1,o.shadow.camera.far=120,o.shadow.bias=-6e-4,o.shadow.normalBias=.05,e.add(o),e.add(o.target);const l=[];for(let R=0;R<(r?3:5);R+=1){const V=new ma(16752714,0,13,1.6);e.add(V),l.push(V)}const u=new ma(16765594,14,9,1.5);e.add(u);const h=jb(t,3);h.map.repeat.set(10,1.2),h.bump.repeat.set(10,1.2);const f=new ft({map:h.map,bumpMap:h.bump,bumpScale:1.2,roughness:.35,metalness:.05,color:10130570}),c=Jb(t,9);c.repeat.set(1,1);const m=new ft({map:c,roughness:.55,color:9079952}),_=new ft({color:5978914,roughness:.7}),M=new ft({color:3810838,roughness:.8}),v=new ft({color:9069112,roughness:.6}),d=new ft({color:4860450,roughness:.6,flatShading:!0}),p=new ft({color:11901546,roughness:.95}),x=e2(t);for(let R=0;R<qt;R+=1){const V=$r(R),k=R===qt-1?-60:Fn(R),re=Ut(R),oe=V-k,I=new Oe(new bt(Sr*2,re+5,oe),f);I.position.set(0,(re-5)/2,(V+k)/2),I.receiveShadow=!0,e.add(I);const K=new Oe(new bt(Sr*2,.25,.4),m);K.position.set(0,re+.12,V-.2),K.castShadow=!0,K.receiveShadow=!0,R>0&&e.add(K)}const y=new Oe(new bt(Sr*2,3.4,.8),m);y.position.set(0,Ut(0)-1.6,cn+.4),y.receiveShadow=!0,e.add(y);const w=Math.round(Sr*2/nu),E=new bt(nu,1,Ci),g=new Xl(E,m,w*(qt-1));g.castShadow=!0,g.receiveShadow=!0;const S=new At,C=new Cs,A=new Y,L=new Y,D=(R,V)=>{const k=Math.floor(R/w),re=R%w,oe=-Sr+nu*(re+.5),I=Ut(k+1),K=Ut(k)-.5,le=(I-K)*V+.001;A.set(oe,K+le/2-(1-V)*.5,Fn(k)-Ci/2),L.set(1,le,1),S.compose(A,C,L),g.setMatrixAt(R,S)};for(let R=0;R<g.count;R+=1)D(R,1);e.add(g);const F=(R,V,k)=>{const re=[];for(let oe=0;oe<w;oe+=1){const I=-Sr+nu*(oe+.5);I>V&&I<k&&re.push(R*w+oe)}return re},O=(R,V,k,re)=>{const oe=new rn,I=k-V,K=7,le=Ut(R)-.6;for(let N=0;N<K;N+=1){const ee=Ut(R)+(N+1)/K*Ar,j=new Oe(new bt(I,ee-le,Ci/K+.02),re);j.position.set((V+k)/2,(ee+le)/2,Fn(R)-(N+.5)*(Ci/K)),j.castShadow=!0,j.receiveShadow=!0,oe.add(j)}for(const N of[V+.1,k-.1]){const ee=new Oe(new bt(.12,.12,Math.hypot(Ci,Ar)+.3),M);ee.position.set(N,Ut(R)+Ar/2+1,Fn(R)-Ci/2),ee.rotation.x=Math.atan2(Ar,Ci),oe.add(ee);for(const j of[Fn(R)-.1,Fn(R)-Ci+.1]){const z=new Oe(new Xn(.06,.06,1.1,6),M);z.position.set(N,(j===Fn(R)-.1?Ut(R):Ut(R+1))+.55,j),oe.add(z)}}return oe};for(const R of n.openings){const V=Math.max(R.x0,-Sr),k=Math.min(R.x1,Sr);e.add(O(R.band,V,k,m));for(const re of F(R.band,V,k))D(re,0)}const $=[],H=[],U=[],W=new fc(.13,0),B=new Xl(W,new ft({roughness:.6}),12*14);B.castShadow=!0;let q=0;const ne=new Xn(.17,.17,.36,10,1);ne.scale(1,1,1);const ae=new Xn(.07,.07,2.6,6),we=new sr(.42,10,6);we.scale(1,.42,.6);const Z=Es(41);for(let R=0;R<12;R+=1){const V=Math.floor(R/3),k=R%3,oe=(V%2===0?[-18,0,16]:[-16,2,18])[k],I=Js(V)-1,K=Ut(V),le=new qe(a2[R]),N=o2[R],ee=new rn;ee.position.set(oe,K,I),e.add(ee);const j=new Oe(new bt(3.6,.16,2.6),M);j.position.y=.08,j.receiveShadow=!0,j.castShadow=!0,ee.add(j);for(const ze of[-1.7,1.7])for(const it of[-1.2,1.2]){const Mt=new Oe(ae,_);Mt.position.set(ze,1.3,it),Mt.castShadow=!0,ee.add(Mt)}const z=new Oe(new bt(3.3,.95,.7),_);z.position.set(0,.62,.8),z.castShadow=!0,z.receiveShadow=!0,ee.add(z);const Q=new Oe(new bt(3.2,1.4,.5),M);Q.position.set(0,.85,-.95),Q.castShadow=!0,ee.add(Q);const ie=new Oe(new bt(3.6,.12,.12),M);ie.position.set(0,2.4,1.2),ee.add(ie);for(let ze=0;ze<14;ze+=1){const it=ze<9;A.set(oe+(it?-1.35+ze/8*2.7:-1.2+(ze-9)/4*2.4)+(Z()-.5)*.12,K+(it?1.2:1.66),I+(it?.8+(Z()-.5)*.3:-.95)),L.setScalar(.7+Z()*.6),S.compose(A,C,L),B.setMatrixAt(q,S),B.setColorAt(q,new qe().setHSL((R*.13+Z()*.25)%1,.65,.45)),q+=1}const ue=new rn;ue.position.set(0,2.7,-1.3);const ye=new Oe(new Nr(4,3.2,8,6).rotateX(-Math.PI/2).translate(0,0,1.6),new ft({map:l2(t,le,R*7+3),side:vi,roughness:.75}));ye.castShadow=!0,ue.add(ye),ee.add(ue);const fe=new ft({color:2759184,emissive:new qe(16751162),emissiveIntensity:.3,roughness:.4}),Re=new Oe(new sr(.2,12,8),fe);Re.position.set(0,2.05,1.2),ee.add(Re);const We=[];if(N==="sandbag")for(let ze=0;ze<Oh;ze+=1){const it=new Oe(we,p);it.position.set(ze<3?-1+ze*1:0,ze<3?.2+(ze===1?.02:0):.52,1.75),it.rotation.y=(Z()-.5)*.3,it.castShadow=!0,it.visible=!1,ee.add(it),We.push(it)}const Se=[];if(N==="lantern")for(let ze=0;ze<mc;ze+=1){const it=new ft({color:le,emissive:le,emissiveIntensity:1.6,roughness:.5}),Mt=new Oe(ne,it);Mt.position.set(-1.2+ze*1.2,2.05,1.25),Mt.visible=!1,ee.add(Mt),Se.push(Mt)}let Ye=null;if(V<qt-1){Ye={band:V,x0:oe-2,x1:oe+2,open:!1},n.openings.push(Ye);const ze=O(V,oe-2,oe+2,v);ze.visible=!1,e.add(ze),H.push({opening:Ye,stairs:ze,segments:F(V,oe-2,oe+2),band:V,rise:0})}n.blocks.push({x0:oe-1.8,z0:I-1.3,x1:oe+1.8,z1:I+1.3}),$.push({index:R,name:s2[R],kind:N,terrace:V,x:oe,z:I,floor:K,color:le,saved:!1,lost:!1,crank:0,bags:0,hung:0,opening:Ye,group:ee,awningPivot:ue,bagMeshes:We,hookLanterns:Se,glow:fe,raise:N==="awning"?0:1,sink:0})}B.count=q,B.instanceMatrix.needsUpdate=!0,B.instanceColor&&(B.instanceColor.needsUpdate=!0),e.add(B);for(let R=0;R<qt-1;R+=1){const V=R%2===0?8:-7,k=Js(R)-1.2;U.push({x:V,z:k,terrace:R,terraceY:Ut(R)}),n.posts.push({x:V,z:k,r:1});const re=new rn;for(let K=0;K<9;K+=1){const le=K<5?0:K<8?1:2,N=le===0?K:le===1?K-5:0,ee=le===0?5:le===1?3:1,j=new Oe(we,p);j.position.set((N-(ee-1)/2)*.42,.18+le*.3,(Z()-.5)*.3),j.rotation.y=Math.PI/2+(Z()-.5)*.4,j.castShadow=!0,j.receiveShadow=!0,re.add(j)}re.position.set(V,Ut(R),k),e.add(re);const oe=new Oe(new Xn(.05,.05,2.2,5),M);oe.position.set(V+1.1,Ut(R)+1.1,k),e.add(oe);const I=new Oe(new Nr(.7,.45),new ft({color:4161488,emissive:1920922,emissiveIntensity:.8,side:vi}));I.position.set(V+1.47,Ut(R)+1.95,k),e.add(I)}const de=[],pe=[];for(const R of $)if(R.kind==="lantern")for(let V=0;V<mc;V+=1){const k=new ft({color:R.color,emissive:R.color,emissiveIntensity:1.8,roughness:.5});pe.push(k);const re=new rn,oe=new Oe(ne,k);oe.castShadow=!0,re.add(oe);const I=new Oe(new Xn(.1,.18,.08,10),M);I.position.y=.22,re.add(I);const K=new L1(new Px({map:x,color:R.color,transparent:!0,opacity:.5,blending:Xr,depthWrite:!1}));K.scale.setScalar(1.4),re.add(K),e.add(re),de.push({x:0,y:0,z:0,held:!1,gone:!1,mesh:re,home:R.index})}const me=new sr(.07,6,4),_e=new Co({color:16777215}),De=new Xl(me,_e,900);let Qe=0;const Ue=new ft({color:1710618,emissive:16761466,emissiveIntensity:2.2}),Ke=[];for(let R=0;R<qt;R+=1){const V=Ut(R),k=$r(R)-.6,re=R===qt-1?[-24,-6,6,24]:[-25,-8,9,25];for(const I of re){if(R===0&&I===9)continue;const K=new Oe(new Xn(.08,.11,4.6,6),M);K.position.set(I,V+2.3,k),K.castShadow=!0,e.add(K);const le=new Oe(new bt(.34,.42,.34),Ue);le.position.set(I,V+4.5,k),e.add(le),n.posts.push({x:I,z:k,r:.25})}const oe=new rn;e.add(oe),Ke.push(oe);for(let I=0;I<3&&Qe<De.count-40;I+=1){const K=Js(R)+3.2-I*.4,le=-32+I*3,N=32-I*2,ee=36;for(let j=0;j<=ee&&Qe<De.count;j+=1){const z=j/ee;A.set(le+(N-le)*z,V+4.4-Math.sin(z*Math.PI)*1.1-I*.25,K+Math.sin(z*Math.PI*3)*.6),L.setScalar(1),S.compose(A,C,L),De.setMatrixAt(Qe,S);const Q=[.08,.02,.13,.95,.55][(j+I)%5];De.setColorAt(Qe,new qe().setHSL(Q,.9,.62).multiplyScalar(2.2)),Qe+=1}}}De.count=Qe,De.instanceMatrix.needsUpdate=!0,De.instanceColor&&(De.instanceColor.needsUpdate=!0),e.add(De);const Xe=[0,1,2,3].map(R=>new ft({map:Ig(t,100+R),roughness:.85,emissive:16777215,emissiveMap:Ig(t,100+R),emissiveIntensity:0}));for(const R of Xe)R.emissiveIntensity=.35;for(let R=0;R<qt;R+=1)for(const V of[-1,1]){if(R===0&&V===1)continue;const k=6+Z()*3,re=4.5+Z()*3,oe=d2,I=new Oe(new bt(k,re,oe),Xe[Math.floor(Z()*4)]),K=V*(Pu+1.2+k/2+.6);I.position.set(K,Ut(R)+re/2,Js(R)),I.castShadow=!0,I.receiveShadow=!0,e.add(I);const le=new Oe(new Ca(Math.max(k,oe)*.75,2.4,4).rotateY(Math.PI/4),d);le.scale.set(k/Math.max(k,oe),1,oe/Math.max(k,oe)),le.position.set(K,Ut(R)+re+1.2,Js(R)),le.castShadow=!0,e.add(le)}for(let R=0;R<7;R+=1){const V=7+Z()*3,k=6+Z()*5,re=-36+R*12+(Z()-.5)*2;if(Math.abs(re)<9)continue;const oe=new Oe(new bt(V,k,7),Xe[R%4]);oe.position.set(re,Ut(qt-1)+k/2,Fn(qt-1)-5),oe.castShadow=!0,e.add(oe);const I=new Oe(new Ca(V*.78,2.6,4).rotateY(Math.PI/4),d);I.position.set(re,Ut(qt-1)+k+1.3,Fn(qt-1)-5),e.add(I)}const Ae=Ut(qt-1),nt=Fn(qt-1)-2,Et=new Oe(new bt(12,1,6),m);Et.position.set(0,Ae+.5,nt),Et.receiveShadow=!0,e.add(Et);for(const R of[-5,-1.7,1.7,5]){const V=new Oe(new Xn(.3,.34,4.4,10),new ft({color:10103326,roughness:.5}));V.position.set(R,Ae+3.2,nt+2.2),V.castShadow=!0,e.add(V)}for(let R=0;R<3;R+=1){const V=9-R*2.4,k=new Oe(new Ca(V,1.8,4,1,!0).rotateY(Math.PI/4),d);k.scale.set(1,1,.6),k.position.set(0,Ae+6.2+R*1.7,nt),k.castShadow=!0,e.add(k)}const Je=new ma(16747066,22,16,1.6);Je.position.set(0,Ae+3,nt+2.5),e.add(Je),n.blocks.push({x0:-6,z0:nt-3,x1:6,z1:nt+2.6});const rt=new Oe(new bt(400,1,60),new ft({color:1709842,roughness:1}));rt.position.set(0,-3,cn+30),e.add(rt);const Ot=new Nr(240,60,48,12).rotateX(-Math.PI/2),St=Ot.attributes.position;for(let R=0;R<St.count;R+=1){const V=St.getZ(R)+30,k=St.getX(R);St.setY(R,Math.max(0,V-2)*.32+Math.sin(k*.11)*1.4+Math.sin(k*.033+1)*3-1.5)}Ot.computeVertexNormals();const lt=new Oe(Ot,new ft({color:1911324,roughness:1}));lt.position.set(0,0,cn+20),lt.receiveShadow=!0,e.add(lt);const It=new fc(1.8,0),zt=new Xl(It,new ft({color:2046498,roughness:.9,flatShading:!0}),60);for(let R=0;R<60;R+=1){const V=-110+R*3.7+(Z()-.5)*3,k=cn+26+Z()*30,re=Math.max(0,k-cn-22)*.32+Math.sin(V*.11)*1.4+Math.sin(V*.033+1)*3+.5;A.set(V,re,k),L.set(1+Z(),1.4+Z()*1.4,1+Z()),S.compose(A,C,L),zt.setMatrixAt(R,S)}e.add(zt);const X=41,st=new rn,et=new Oe(new bt(4.2,.5,30),m);et.position.set(0,Rn+.25,cn+13),st.add(et);for(const R of[cn+4,cn+12,cn+20]){const V=new Oe(new bt(3.6,Rn+3,1.6),m);V.position.set(0,(Rn-3)/2,R),V.castShadow=!0,st.add(V)}for(let R=0;R<14;R+=1)for(const V of[-1.95,1.95]){const k=new Oe(new bt(.18,.8,.18),M);k.position.set(V,Rn+.9,cn+.5+R*2.1),st.add(k)}for(const R of[cn+1,cn+13,cn+25]){const V=new Oe(new sr(.25,10,8),Ue);V.position.set(1.95,Rn+1.6,R),st.add(V)}const ht=new Oe(new bt(.5,Rn+2.5,.12),new ft({map:u2(t),roughness:.6}));ht.position.set(-1.9,(Rn-2.5)/2,cn+3.15),st.add(ht),st.position.x=X,e.add(st);const xe=new ma(16761466,18,18,1.6);xe.position.set(X,Rn+2.2,cn+6),e.add(xe);const mt=c2();mt.repeat.set(24,24);const Me=new Oe(new Nr(260,200,1,1).rotateX(-Math.PI/2),new ft({color:2897200,roughness:.12,metalness:.35,transparent:!0,opacity:.86,normalMap:mt,normalScale:new Ge(.6,.6)}));Me.position.set(0,0,20),Me.receiveShadow=!0,e.add(Me);let Ve=0;const P=[];return{terrain:n,stalls:$,lanterns:de,depots:U,lanternGeometry:ne,playerLight:u,dropLantern(R,V,k){const re=de[R];re.held=!1,re.x=V,re.z=k,re.y=n.groundY(V,k)},openShortcut(R){for(const V of H)V.opening===R.opening&&(V.opening.open=!0,V.stairs.visible=!0)},reset(R){const V=Es(R);n.reset();for(const k of H){k.rise=0,k.stairs.visible=!1,k.stairs.position.y=-Ar-.5;for(const re of k.segments)D(re,1)}g.instanceMatrix.needsUpdate=!0;for(const k of $){k.saved=!1,k.lost=!1,k.crank=0,k.bags=0,k.hung=0,k.raise=k.kind==="awning"?0:1,k.sink=0;for(const re of k.bagMeshes)re.visible=!1;for(const re of k.hookLanterns)re.visible=!1;k.group.rotation.set(0,0,0),k.group.position.y=k.floor}for(const k of de){const re=$[k.home];let oe=re.x,I=re.z+3;for(let K=0;K<40;K+=1){const le=V()*Math.PI*2,N=4+V()*6,ee=re.x+Math.cos(le)*N,j=re.z+Math.sin(le)*N;if(!(n.terraceAt(j)!==re.terrace||!n.walkable(ee,j,.6))){oe=ee,I=j;break}}k.x=oe,k.z=I,k.y=n.groundY(oe,I),k.held=!1,k.gone=!1,k.mesh.visible=!0}},setLevel(R){Me.position.y=R},flash(R){Ve=Math.max(Ve,R)},update(R,V,k,re){Ve=Math.max(0,Ve-R*3),s.intensity=.75+Ve*3.5,o.intensity=.65+Ve*4,o.position.set(k.x-18,40,k.z+22),o.target.position.set(k.x,0,k.z),mt.offset.set(V*.012,V*.03);for(const I of $){const K=I.lost?0:I.kind==="awning"?I.saved?1:I.crank:1;I.raise+=(K-I.raise)*Math.min(1,R*6);const le=(I.saved?.02:.08)*Math.sin(V*(3+I.index*.3)+I.index)*(.5+re);I.awningPivot.rotation.x=1.3-I.raise*1+le+(I.lost?.25:0),I.lost&&(I.sink=Math.min(1,I.sink+R*.5),I.group.rotation.z=I.sink*.09*(I.index%2===0?1:-1));const N=I.lost?0:I.saved?3.2:.35+.15*Math.sin(V*9+I.index);I.glow.emissiveIntensity+=(N-I.glow.emissiveIntensity)*Math.min(1,R*5);for(let ee=0;ee<I.hookLanterns.length;ee+=1){const j=I.hookLanterns[ee];j.rotation.z=Math.sin(V*2.2+ee)*.15*(.4+re)}}let oe=!1;for(const I of H){if(!I.opening.open||I.rise>=1)continue;I.rise=Math.min(1,I.rise+R*1.4);const K=1-Math.pow(1-I.rise,3);I.stairs.position.y=(-Ar-.5)*(1-K);for(const le of I.segments)D(le,1-K);oe=!0}oe&&(g.instanceMatrix.needsUpdate=!0);for(const I of de){if(I.mesh.visible=!I.gone,I.gone||I.held)continue;const K=Me.position.y,le=n.groundY(I.x,I.z);if(K>le+.15){const N=I.x+Math.sin(V*.3+I.home)*.25*R,ee=I.z+.35*R;n.walkable(N,ee,.3)&&(I.x=N,I.z=ee),I.y=K+.05+Math.sin(V*2+I.x)*.05}else I.y=le+.2;I.mesh.position.set(I.x,I.y+.18,I.z),I.mesh.rotation.z=Math.sin(V*1.7+I.x)*.2}for(let I=0;I<Ke.length;I+=1)Ke[I].rotation.x=Math.sin(V*1.3+I)*.004*(1+re*2);for(const I of pe)I.emissiveIntensity=1.6+Math.sin(V*7+I.id)*.25;P.length=0;for(const I of $)I.lost||P.push(I);P.sort((I,K)=>Math.hypot(I.x-k.x,I.z-k.z)-Math.hypot(K.x-k.x,K.z-k.z));for(let I=0;I<l.length;I+=1){const K=l[I],le=P[I];if(!le){K.intensity=0;continue}K.position.set(le.x,le.floor+2,le.z+1.6),K.color.copy(le.color).lerp(new qe(16756832),.6);const N=le.saved?26:8+3*Math.sin(V*11+I);K.intensity+=(N-K.intensity)*Math.min(1,R*4)}}}}const d2=8.4;function Gf(t,e,n){return t?{l:t.left,t:t.top,r:t.right,b:t.bottom}:{l:e,t:n,r:e,b:n}}let Ng=null,iu=null;function h2(t){if(iu&&t===Ng)return iu;const{width:e,height:n,inset:i,free:r}=t,s=e-i.right,o=Gf(t.objective,i.left,i.top),a=Gf(t.pause,s,i.top),l=Gf(t.actions,s,n-i.bottom);let u=s;for(const f of[t.pause,t.counters])f&&f.top+f.bottom<n&&f.left>o.r&&(u=Math.min(u,f.left));const h=t.shape==="upright";return Ng=t,iu={shape:h?"upright":t.shape==="short"?"side":"wide",touch:t.touch,objective:o,pause:a,buttons:l,clear:{l:r.left+(h?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:o.r+8,t:i.top+8,r:u-8,b:Math.max(i.top+8,r.top)},tight:!h&&t.shape==="short"&&r.bottom-r.top<150},iu}const mn=new Y,Vf=new Y,p2="600 12px system-ui, -apple-system, Segoe UI, sans-serif",Mr=[];function m2(t){const e=t.getContext("2d");e&&e.clearRect(0,0,t.width,t.height)}function g2(t,e,n){const i=t.getContext("2d");if(!i)return;const r=t.width,s=t.height;i.clearRect(0,0,r,s);const o=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.35,r/2,s/2,Math.hypot(r,s)*.56);o.addColorStop(0,"rgba(0, 0, 0, 0)"),o.addColorStop(1,"rgba(0, 0, 0, 0.5)"),i.fillStyle=o,i.fillRect(0,0,r,s);const a=Math.max(0,.55-n.health)/.55,l=n.reducedMotion?.8:.7+.3*Math.sin(n.time*5),u=Math.min(.75,a*.4*l+(n.reducedMotion?0:n.hurt*.5));if(u>.01){const L=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.3,r/2,s/2,Math.hypot(r,s)*.55);L.addColorStop(0,"rgba(190, 30, 20, 0)"),L.addColorStop(1,`rgba(190, 30, 20, ${u.toFixed(3)})`),i.fillStyle=L,i.fillRect(0,0,r,s)}const h=n.camera;h.getWorldDirection(Vf);const f=Math.atan2(Vf.x,-Vf.z),c=h2(e),m=c.shape!=="wide";let _=Math.min(360,r*.5),M=r/2,v=18,d=0,p=r,x=0,y=s;if(m){const L=c.slot.r-c.slot.l;c.shape==="side"&&L>=150?(_=Math.min(360,L),M=(c.slot.l+c.slot.r)/2,v=c.slot.t+10,x=c.clear.t):(_=Math.min(360,c.clear.r-c.clear.l),M=(c.clear.l+c.clear.r)/2,v=c.clear.t+10,x=v+24),p=c.shape==="side"?c.clear.r:r,y=Math.max(x+60,c.clear.b)}i.font=p2,i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(8, 12, 20, 0.45)",i.fillRect(M-_/2,v-10,_,20);const w=Math.PI*.6,E=L=>{let D=L-f;for(;D>Math.PI;)D-=Math.PI*2;for(;D<-Math.PI;)D+=Math.PI*2;return Math.abs(D)>w?null:M+D/w*(_/2-8)},g=[["N",0],["E",Math.PI/2],["S",Math.PI],["W",-Math.PI/2]];for(const[L,D]of g){const F=E(D);F!==null&&(i.fillStyle=L==="N"?"rgba(255, 230, 190, 0.95)":"rgba(210, 220, 240, 0.6)",i.fillText(L,F,v))}for(let L=0;L<8;L+=1){const D=E(L/8*Math.PI*2+Math.PI/8);D!==null&&(i.fillStyle="rgba(210, 220, 240, 0.3)",i.fillRect(D-.5,v-4,1,8))}i.fillStyle="rgba(255, 230, 190, 0.9)",i.beginPath(),i.moveTo(M,v+15),i.lineTo(M-5,v+21),i.lineTo(M+5,v+21),i.closePath(),i.fill();const S=m?34:46;Mr.length=0;const C=Math.tan(h.fov*Math.PI/360);if(m)for(const L of n.markers){if(Math.hypot(L.x-n.playerX,L.z-n.playerZ)<6||(mn.set(L.x,L.y,L.z).applyMatrix4(h.matrixWorldInverse),mn.z>=-.1))continue;const D=r/2+mn.x/(-mn.z*C*h.aspect)*(r/2),F=s/2-mn.y/(-mn.z*C)*(s/2);D>d+S&&D<p-S&&F>x+12&&F<y-26&&Mr.push(D,F+9,24,16)}const A=(L,D,F,O)=>{for(let $=0;$<Mr.length;$+=4)if(Math.abs(Mr[$]-L)<Mr[$+2]+F&&Math.abs(Mr[$+1]-D)<Mr[$+3]+O)return!0;return!1};for(const L of n.markers){const D=Math.hypot(L.x-n.playerX,L.z-n.playerZ),F=Math.atan2(L.x-h.position.x,-(L.z-h.position.z)),O=E(F);i.fillStyle=L.color,O!==null&&(i.beginPath(),i.arc(O,v+6,3,0,Math.PI*2),i.fill()),mn.set(L.x,L.y,L.z).applyMatrix4(h.matrixWorldInverse);const $=-mn.z;let H=0,U=0,W=!1;if($>.1&&(H=r/2+mn.x/($*C*h.aspect)*(r/2),U=s/2-mn.y/($*C)*(s/2),W=m?H>d+S&&H<p-S&&U>x+12&&U<y-26:H>S&&H<r-S&&U>S+30&&U<s-S),D<6)continue;const B=L.urgent&&!n.reducedMotion?1+.15*Math.sin(n.time*6):1;if(W){const q=6*B;i.globalAlpha=Math.min(1,.35+D/40),i.beginPath(),i.moveTo(H,U-q),i.lineTo(H+q,U),i.lineTo(H,U+q),i.lineTo(H-q,U),i.closePath(),i.fill(),i.fillStyle="rgba(240, 236, 226, 0.9)",i.fillText(L.label?`${L.label} ${Math.round(D)} m`:`${Math.round(D)} m`,H,U+q+11),i.globalAlpha=1}else{let q=mn.x,ne=-mn.y;$<=.1&&(ne=Math.abs(ne)+Math.abs(mn.z)*.5+.001,Math.abs(q)<.001&&(q=.001));const ae=Math.atan2(ne,q),we=m?(p-d)/2-S:r/2-S,Z=m?Math.max(20,(y-x)/2-18):s/2-S-10,de=1/Math.max(Math.abs(Math.cos(ae))/we,Math.abs(Math.sin(ae))/Z);let pe=(m?(d+p)/2:r/2)+Math.cos(ae)*de,me=m?(x+y)/2+Math.sin(ae)*de:Math.min(s-124,s/2+10+Math.sin(ae)*de);!m&&c.touch&&pe>c.buttons.l-30&&me>c.buttons.t-24&&me<c.buttons.b+24&&(pe=c.buttons.l-30);const _e=`${Math.round(D)} m`,De=pe-Math.cos(ae)*26,Qe=-Math.sin(ae)*20;let Ue=!0;if(m){const Ke=i.measureText(_e).width/2+3;Ue=!1;for(let Xe=0;Xe<28&&!Ue;Xe+=1)for(const Ae of Xe===0?[1]:[1,-1]){const nt=me+Ae*Xe*8;if(!(nt<x+10||nt>y-10)&&!(A(pe,nt,13,10)||A(De,nt+Qe,Ke,9))){me=nt,Ue=!0;break}}Ue&&Mr.push(pe,me,13,10,De,me+Qe,Ke,9)}i.save(),i.translate(pe,me),i.rotate(ae),i.beginPath(),i.moveTo(11*B,0),i.lineTo(-6,-7*B),i.lineTo(-2,0),i.lineTo(-6,7*B),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(240, 236, 226, 0.85)",Ue&&i.fillText(_e,De,me+Qe)}}if(n.channel){mn.set(n.channel.x,n.channel.y,n.channel.z).applyMatrix4(h.matrixWorldInverse);const L=-mn.z;if(L>.1){const D=r/2+mn.x/(L*C*h.aspect)*(r/2),F=s/2-mn.y/(L*C)*(s/2);i.lineWidth=5,i.lineCap="round",i.strokeStyle="rgba(10, 14, 22, 0.6)",i.beginPath(),i.arc(D,F,20,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(255, 190, 110, 0.95)",i.beginPath(),i.arc(D,F,20,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,n.channel.progress)),i.stroke()}}}const v2=`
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
}`,_2=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,fo=class fo{constructor(e){this.count=0,this.geometry=new Kt,this.capacity=e,this.data=new Float32Array(e*fo.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new ei(this.positions,3).setUsage(Au)),this.geometry.setAttribute("aColor",new ei(this.colors,4).setUsage(Au)),this.geometry.setAttribute("aSize",new ei(this.sizes,1).setUsage(Au)),this.material=new Kn({vertexShader:v2,fragmentShader:_2,uniforms:{uScale:{value:600}},blending:Xr,depthWrite:!1,transparent:!0}),this.points=new O1(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const n=this.count*fo.STRIDE,i=this.data;i[n]=e.x,i[n+1]=e.y,i[n+2]=e.z,i[n+3]=e.vx,i[n+4]=e.vy,i[n+5]=e.vz,i[n+6]=e.life,i[n+7]=e.life,i[n+8]=e.size,i[n+9]=e.r,i[n+10]=e.g,i[n+11]=e.b,i[n+12]=e.lift??0,i[n+13]=e.drag??0,this.count+=1}burst(e,n,i,r,s,o,a,l,u,h,f=0){for(let c=0;c<r;c+=1){const m=Math.random()*Math.PI*2,_=Math.random()*2-1,M=Math.sqrt(1-_*_),v=s*(.35+Math.random()*.65);this.emit({x:e,y:n,z:i,vx:Math.cos(m)*M*v,vy:_*v*.6+s*.2,vz:Math.sin(m)*M*v,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:u,b:h,lift:f,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,n,i){const r=this.data,s=fo.STRIDE;let o=0;for(;o<this.count;){const a=o*s;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const f=this.count*s;if(f!==a)for(let c=0;c<s;c+=1)r[a+c]=r[f+c];continue}const l=Math.max(0,1-r[a+13]*e);r[a+3]*=l,r[a+4]=r[a+4]*l+r[a+12]*e,r[a+5]*=l,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const u=r[a+6]/r[a+7],h=Math.min(1,u*2.5)*Math.min(1,(1-u)*8);this.positions[o*3]=r[a],this.positions[o*3+1]=r[a+1],this.positions[o*3+2]=r[a+2],this.colors[o*4]=r[a+9],this.colors[o*4+1]=r[a+10],this.colors[o*4+2]=r[a+11],this.colors[o*4+3]=h,this.sizes[o]=r[a+8]*(.6+.4*u),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=n/(2*Math.tan(i*Math.PI/360))}};fo.STRIDE=14;let zh=fo;function x2(){const t=new rn,e=new rn;t.add(e);const n=new ft({color:15909424,roughness:.35,metalness:.05}),i=new ft({color:2306634,roughness:.8}),r=new ft({color:10119752,roughness:.7}),s=new ft({color:1776411,roughness:.6}),o=new Oe(new cc(.3,.55,4,12),n);o.position.y=1.15,o.castShadow=!0,e.add(o);const a=new Oe(new Xn(.32,.4,.35,12,1,!0),n);a.position.y=.78,a.castShadow=!0,e.add(a);const l=new Oe(new sr(.2,14,10),r);l.position.y=1.72,l.castShadow=!0,e.add(l);const u=new Oe(new sr(.25,14,10,0,Math.PI*2,0,Math.PI*.62),n);u.position.set(0,1.76,-.04),u.rotation.x=-.35,u.castShadow=!0,e.add(u);const h=(p,x,y)=>{const w=new rn,E=new Oe(new cc(p,x,3,8),y);return E.position.y=-x/2-p,E.castShadow=!0,w.add(E),{pivot:w,mesh:E}},f=[-1,1].map(p=>{const x=h(.1,.55,i);x.pivot.position.set(p*.13,.82,0);const y=new Oe(new bt(.18,.14,.3),s);return y.position.set(0,-.78,.05),x.pivot.add(y),t.add(x.pivot),x.pivot}),c=[-1,1].map(p=>{const x=h(.08,.48,n);return x.pivot.position.set(p*.38,1.42,0),e.add(x.pivot),x.pivot}),m=new Oe(new sr(.42,10,6).scale(1,.45,.62),new ft({color:11901546,roughness:.95}));m.position.set(0,1.62,.02),m.rotation.z=.2,m.castShadow=!0,e.add(m);const _=new rn;_.position.set(.18,1.15,.5),e.add(_);const M=new ft({color:16740416,emissive:16740416,emissiveIntensity:2,roughness:.5}),v=new Oe(new Xn(.17,.17,.36,10),M);_.add(v);let d=0;return{group:t,hand:_,update(p,x){d+=p*(4+x.speed*9)*(x.speed>.05?1:0);const y=Math.sin(d)*.85*Math.min(1,x.speed*1.3);f[0].rotation.x=y,f[1].rotation.x=-y,x.airborne&&(f[0].rotation.x=-.6,f[1].rotation.x=.3);const w=Math.abs(Math.cos(d))*.06*x.speed;if(e.position.y=w-x.wade*.05,e.rotation.x=x.dashing?.45:x.speed*.16+(x.carry==="sandbag"?.12:0),m.visible=x.carry==="sandbag",v.visible=x.carry==="lantern",x.carry==="lantern"&&(M.color.copy(x.carryColour),M.emissive.copy(x.carryColour),v.rotation.x=Math.sin(x.time*6)*.25*x.speed),x.carry==="sandbag")c[0].rotation.x=Math.PI*.92,c[1].rotation.x=Math.PI*.92;else if(x.cranking){const E=x.time*9;c[0].rotation.x=-1.2+Math.sin(E)*.5,c[1].rotation.x=-1.2+Math.cos(E)*.5}else x.carry==="lantern"?(c[0].rotation.x=-y*.8,c[1].rotation.x=-1.1):(c[0].rotation.x=-y*.9,c[1].rotation.x=y*.9);c[0].rotation.z=-.12,c[1].rotation.z=.12}}}const y2=196,Ug=[0,2,4,7,9,12,14,16,19],jt=t=>y2*Math.pow(2,t/12);function S2(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.gain.value=.9,i.connect(n);const r=e.createConvolver(),s=Math.floor(e.sampleRate*1.6),o=e.createBuffer(2,s,e.sampleRate);for(let H=0;H<2;H+=1){const U=o.getChannelData(H);for(let W=0;W<s;W+=1)U[W]=(Math.random()*2-1)*Math.pow(1-W/s,3)}r.buffer=o;const a=e.createGain();a.gain.value=.25,r.connect(a),a.connect(i);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),u=l.getChannelData(0);for(let H=0;H<u.length;H+=1)u[H]=Math.random()*2-1;const h=e.createBuffer(1,e.sampleRate*3,e.sampleRate),f=h.getChannelData(0);let c=0;for(let H=0;H<f.length;H+=1)c=(c+.02*(Math.random()*2-1))/1.02,f[H]=c*3.5;const m=H=>{const U=e.createBufferSource();return U.buffer=H,U.loop=!0,U.start(),U},_=e.createBiquadFilter();_.type="highpass",_.frequency.value=3200;const M=e.createBiquadFilter();M.type="bandpass",M.frequency.value=900,M.Q.value=.6;const v=e.createGain();v.gain.value=.1;const d=m(l);d.connect(_),d.connect(M),_.connect(v),M.connect(v),v.connect(i);const p=e.createBiquadFilter();p.type="lowpass",p.frequency.value=300;const x=e.createGain();x.gain.value=.05,m(h).connect(p),p.connect(x),x.connect(i);const y=e.createBiquadFilter();y.type="bandpass",y.frequency.value=500,y.Q.value=1.2;const w=e.createGain();w.gain.value=0,m(l).connect(y),y.connect(w),w.connect(i);const E=e.createGain();E.gain.value=0;const g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=500;for(const H of[jt(-12),jt(-5),jt(-12)*1.004]){const U=e.createOscillator();U.type="sawtooth",U.frequency.value=H,U.connect(g),U.start()}g.connect(E),E.connect(i);const S=(H,U,W,B,q)=>{H.gain.cancelScheduledValues(U),H.gain.setValueAtTime(1e-4,U),H.gain.linearRampToValueAtTime(W,U+B),H.gain.exponentialRampToValueAtTime(1e-4,U+B+q)},C=(H,U,W,B,q=0,ne=0,ae=.3)=>{const we=e.currentTime+ne,Z=e.createOscillator();Z.type=U,Z.frequency.setValueAtTime(H,we),q>0&&Z.frequency.exponentialRampToValueAtTime(q,we+W);const de=e.createGain();if(S(de,we,B,.008,W),Z.connect(de),de.connect(i),ae>0){const pe=e.createGain();pe.gain.value=ae,de.connect(pe),pe.connect(r)}Z.start(we),Z.stop(we+W+.1)},A=(H,U,W,B,q=0,ne=0,ae=l)=>{const we=e.currentTime+q,Z=e.createBufferSource();Z.buffer=ae;const de=e.createBiquadFilter();de.type=U,de.frequency.setValueAtTime(W,we),ne>0&&de.frequency.exponentialRampToValueAtTime(ne,we+H);const pe=e.createGain();S(pe,we,B,.005,H),Z.connect(de),de.connect(pe),pe.connect(i),Z.start(we,Math.random()*1.5),Z.stop(we+H+.1)},L=(H,U,W=0)=>{const B=e.currentTime+W,q=e.createOscillator();q.type="sawtooth",q.frequency.value=H;const ne=e.createBiquadFilter();ne.type="lowpass",ne.frequency.setValueAtTime(H*6,B),ne.frequency.exponentialRampToValueAtTime(H*1.2,B+.4);const ae=e.createGain();S(ae,B,U,.004,.9),q.connect(ne),ne.connect(ae),ae.connect(i);const we=e.createGain();we.gain.value=.5,ae.connect(we),we.connect(r),q.start(B),q.stop(B+1.1)};let D=0,F=0,O=0;const $={pick:()=>{A(.12,"lowpass",700,.3),C(330,"triangle",.12,.12,440)},place:()=>{A(.22,"lowpass",380,.55,0,120,h),C(120,"sine",.18,.3,70)},hang:()=>{C(jt(12),"sine",.5,.14),C(jt(19),"sine",.6,.1,0,.06)},drop:()=>{A(.2,"lowpass",500,.35,0,150)},save:()=>{[0,4,7,12,16].forEach((H,U)=>L(jt(H+12),.16,U*.07)),C(jt(24),"sine",1.2,.08,0,.35)},lost:()=>{C(jt(-12),"triangle",1.6,.22,jt(-17)),A(1,"lowpass",400,.35,0,90,h)},hit:()=>{C(160,"square",.16,.18,70,0,0),A(.15,"bandpass",1400,.3)},tileWarn:()=>{C(1500,"sine",.08,.05,1100,0,.1)},tileSmash:()=>{A(.3,"highpass",2200,.4),A(.18,"bandpass",900,.3),C(820,"triangle",.06,.08,600)},debrisHit:()=>{A(.35,"lowpass",600,.6,0,100,h),C(95,"sine",.3,.3,50)},splash:()=>{A(.4,"bandpass",1200,.3,0,400)},dash:()=>{A(.28,"bandpass",600,.35,0,2600)},jump:()=>{C(240,"sine",.15,.1,420,0,.1)},land:()=>{A(.1,"lowpass",300,.25)},tick:()=>{A(.03,"bandpass",3e3+Math.random()*400,.25),C(2200,"square",.02,.03,0,0,0)},shortcut:()=>{A(.6,"lowpass",220,.6,0,60,h),[0,.12,.24,.36].forEach((H,U)=>C(180-U*15,"triangle",.12,.2,0,H,.2))},win:()=>{[0,4,7,12,16,19,24].forEach((H,U)=>L(jt(H+12),.2,U*.11))},lose:()=>{[12,9,7,4,0,-5].forEach((H,U)=>L(jt(H),.18,U*.2)),A(2.5,"lowpass",300,.4,.2,60,h)},step:()=>{A(.05,"lowpass",900+Math.random()*400,.12)},wade:()=>{A(.18,"bandpass",600+Math.random()*300,.18,0,300)},empty:()=>{C(200,"square",.08,.06,160,0,0)},ready:()=>{C(jt(19),"sine",.15,.06)},drainOpen:()=>{A(.9,"bandpass",900,.4,0,180),C(520,"sine",.5,.12,140,.05),[0,.1,.2].forEach(H=>C(300+Math.random()*300,"sine",.08,.06,150,H))},clog:()=>{A(.25,"lowpass",300,.5,0,90,h),C(110,"triangle",.25,.18,70)},crackle:()=>{for(let H=0;H<5;H+=1)A(.03,"highpass",4e3+Math.random()*3e3,.18,H*.05+Math.random()*.03)},zap:()=>{A(.5,"highpass",2500,.6,0,800),C(90,"sawtooth",.4,.25,40),C(1800,"square",.15,.08,300)},surge:()=>{C(jt(-24),"sawtooth",2.4,.18,jt(-29),0,.3),C(jt(-17),"sawtooth",2.4,.12,jt(-22),.15,.3),A(3,"lowpass",200,.7,0,50,h)},chain:()=>{[7,12,16].forEach((H,U)=>L(jt(H+12),.12,U*.05))},shelter:()=>{C(jt(7),"sine",.6,.07),C(jt(14),"sine",.7,.05,0,.08)}};return{play(H){$[H]()},thunder(H,U){A(.25,"highpass",1200,.25*U,H),A(3.2,"lowpass",260,.9*U,H+.05,45,h),A(2,"lowpass",140,.6*U,H+.5,40,h)},update(H,U){const W=e.currentTime;if(v.gain.setTargetAtTime(.08+U.storm*.14,W,.5),M.frequency.setTargetAtTime(700+U.storm*600,W,.5),x.gain.setTargetAtTime(.06+U.danger*.3,W,.5),p.frequency.setTargetAtTime(220+U.danger*300,W,.5),w.gain.setTargetAtTime(U.wade*.12,W,.1),E.gain.setTargetAtTime(U.playing?.025+U.danger*.02:.012,W,.6),g.frequency.setTargetAtTime(380+U.danger*600,W,.6),D-=H,D<=0){D=U.playing?.36-U.danger*.12:.6,F+=1,F%16===0&&(O+=1);const q=[0,2,4,3,5,4,2,1,0,3,6,5,4,2,3,1],ne=q[(F+O*3)%q.length];(U.playing?F%4===3:F%2===1)||L(jt(Ug[(ne+O%2*2)%Ug.length]),U.playing?.07:.045),U.playing&&F%4===0&&A(.12,"lowpass",160,.25+U.danger*.15,0,60,h),U.playing&&U.danger>.5&&F%2===1&&A(.04,"highpass",5e3,.06)}}}}const M2=2.2,ru=1.4,kh=4.6;class w2{constructor(e,n,i){this.particles=n,this.terrain=i,this.drains=[],this.strike={x:0,z:0,ground:0,left:0,total:1,wet:!1,active:!1},this.posts=[],this.boltLife=0;for(let c=0;c<qt-1;c+=1)for(const m of[-25,-8,9,25])c===0&&m===9||this.posts.push({x:m,z:$r(c)-.6,y:Ut(c)});const r=new ft({color:2764598,roughness:.45,metalness:.7}),s=new ft({color:4930082,roughness:1}),o=new ft({color:4020774,roughness:.9}),a=new bt(1.5,.06,.12),l=new bt(1.8,.08,1.4),u=new Ja(.2,.75,24,1,0,Math.PI*1.6).rotateX(-Math.PI/2),h=[];for(let c=0;c<3;c+=1){const m=$r(c)-1.7,_=c%2===0?[-16,18,-3,3,-20,14]:[-18,16,2,-2,-12,12];let M=0;for(const v of _){if(M>=2)break;i.walkable(v,m,1.3)&&(h.push([v,m]),M+=1)}}for(const[c,m]of h){const _=i.terraceAt(m),M=i.groundY(c,m),v=new rn;v.position.set(c,M,m);const d=new Oe(l,r);d.position.y=.02,d.receiveShadow=!0,v.add(d);for(let g=0;g<5;g+=1){const S=new Oe(a,r);S.position.set(0,.08,-.5+g*.25),v.add(S)}const p=new ft({color:1717584,emissive:3837183,emissiveIntensity:.6}),x=new Oe(new im(.95,.05,6,24).rotateX(Math.PI/2),p);x.position.y=.1,v.add(x);const y=new rn;for(let g=0;g<7;g+=1){const S=new Oe(new nm(.22+g%3*.06,0),g%2===0?s:o);S.position.set(Math.cos(g*2.4)*.45,.16+g%2*.08,Math.sin(g*2.4)*.35),S.rotation.set(g,g*.7,0),S.castShadow=!0,y.add(S)}v.add(y);const w=new Co({color:8374527,transparent:!0,opacity:.5,blending:Xr,depthWrite:!1,side:vi}),E=new Oe(u,w);E.position.y=.14,v.add(E),e.add(v),this.drains.push({x:c,z:m,floor:M,terrace:_,clogged:!1,clear:0,clogIn:30,group:v,pile:y,swirl:E,swirlMaterial:w,glow:p})}this.ringMaterial=new Co({color:7320831,transparent:!0,opacity:0,blending:Xr,depthWrite:!1}),this.ring=new Oe(new Ja(kh-.35,kh,48).rotateX(-Math.PI/2),this.ringMaterial),this.ring.visible=!1,e.add(this.ring),this.boltPositions=new Float32Array(12*3);const f=new Kt;f.setAttribute("position",new ei(this.boltPositions,3)),this.boltMaterial=new em({color:15134975,transparent:!0,opacity:0,toneMapped:!1}),this.bolt=new Dx(f,this.boltMaterial),this.bolt.frustumCulled=!1,this.bolt.visible=!1,e.add(this.bolt),this.light=new ma(9225471,0,16,1.4),e.add(this.light)}working(e){let n=0;for(const i of this.drains)!i.clogged&&e<i.floor+ru&&(n+=1);return n}useful(e){let n=0;for(const i of this.drains)e<i.floor+ru&&(n+=1);return n}reset(e){this.drains.forEach((n,i)=>{n.clogged=!1,n.clear=0,n.clogIn=(i===0?26:34+i*11+Math.random()*10)/e}),this.strike.active=!1,this.ring.visible=!1,this.bolt.visible=!1,this.light.intensity=0,this.boltLife=0}nearestClogged(e,n,i){let r=null,s=1.9;for(const o of this.drains){if(!o.clogged||i>=o.floor+ru)continue;const a=Math.hypot(o.x-e,o.z-n);a<s&&(s=a,r=o)}return r}clog(e,n){e.clogged=!0,e.clear=0,this.particles.burst(e.x,Math.max(e.floor,n)+.3,e.z,16,2,.8,.45,.55,.4,.2,-6)}open(e,n,i){e.clogged=!1,e.clear=0,e.clogIn=(48+Math.random()*22)/i;const r=Math.max(e.floor,n)+.2;this.particles.burst(e.x,r,e.z,40,3.5,1.1,.4,.5,.9,1.8,-5),this.particles.burst(e.x,r,e.z,18,1.5,.9,.5,.45,.35,.2,-7)}call(e,n,i,r){const s=this.posts.filter(h=>Math.hypot(h.x-e,h.z-n)<22);if(s.length===0)return!1;const o=s.filter(h=>i>h.y+.05),a=o.length>0&&Math.random()<.8?o:s,l=a[Math.floor(Math.random()*a.length)],u=this.strike;return u.active=!0,u.x=l.x,u.z=l.z,u.ground=l.y,u.total=r,u.left=r,u.wet=i>l.y+.05,this.ring.visible=u.wet,u.wet}update(e,n,i,r){for(const l of this.drains){const u=i>=l.floor+ru;l.pile.visible=l.clogged,l.pile.scale.setScalar(l.clogged?1-l.clear*.6:1),l.swirl.visible=!l.clogged&&!u,l.swirl.rotation.y=-n*4,l.swirl.position.y=Math.max(.14,i-l.floor+.04),l.swirlMaterial.opacity=.35+.2*Math.sin(n*6+l.x);const h=l.clogged&&!u?.6+1.4*(.5+.5*Math.sin(n*5))+l.clear*3:u?.1:1.6;if(l.glow.emissive.setHex(l.clogged?16742954:3837183),l.glow.emissiveIntensity+=(h-l.glow.emissiveIntensity)*Math.min(1,e*8),!l.clogged&&!u&&i>l.floor-.05&&Math.random()<e*10){const f=Math.random()*Math.PI*2;this.particles.emit({x:l.x+Math.cos(f)*.9,y:i+.05,z:l.z+Math.sin(f)*.9,vx:-Math.cos(f)*1.4-Math.sin(f),vy:.1,vz:-Math.sin(f)*1.4+Math.cos(f),life:.6,size:.1,r:.4,g:.7,b:1.1})}}this.boltLife=Math.max(0,this.boltLife-e),this.bolt.visible=this.boltLife>0,this.boltMaterial.opacity=Math.min(1,this.boltLife*6),this.light.intensity=this.boltLife>0?60*this.boltLife:0;const s=this.strike;if(!s.active)return this.ring.visible=!1,"";const o=s.left;s.left-=e,s.wet=s.wet||i>s.ground+.05,this.ring.visible=s.wet,this.ring.position.set(s.x,Math.max(i,s.ground)+.05,s.z);const a=s.ground+4.5;if(s.left>0){const l=1-s.left/s.total;return this.ring.scale.setScalar(.4+.6*l),this.ringMaterial.opacity=.25+.6*l*(r?1:.7+.3*Math.sin(n*12)),this.light.intensity=4+10*l,this.light.position.set(s.x,a,s.z),Math.random()<e*(8+20*l)&&this.particles.emit({x:s.x+(Math.random()-.5)*.4,y:a+(Math.random()-.5)*.4,z:s.z+(Math.random()-.5)*.4,vx:(Math.random()-.5)*3,vy:Math.random()*2,vz:(Math.random()-.5)*3,life:.3,size:.12,r:.8,g:1.2,b:2.2,lift:-6}),""}if(o>0){let l=s.x+(Math.random()-.5)*6,u=s.z+(Math.random()-.5)*6;for(let f=0;f<12;f+=1){const c=f/11,m=a+(1-c)*34;l+=(s.x-l)*c+(f<11?(Math.random()-.5)*2.2:0),u+=(s.z-u)*c+(f<11?(Math.random()-.5)*2.2:0),this.boltPositions[f*3]=f===11?s.x:l,this.boltPositions[f*3+1]=m,this.boltPositions[f*3+2]=f===11?s.z:u}const h=this.bolt.geometry.getAttribute("position");return h.needsUpdate=!0,this.boltLife=.35,this.light.position.set(s.x,a,s.z),this.ring.scale.setScalar(1),this.particles.burst(s.x,a,s.z,40,6,.7,.4,1.2,1.6,2.6,-8),s.wet&&this.particles.burst(s.x,Math.max(i,s.ground)+.1,s.z,50,5,.6,.3,.7,1.2,2.4,-3),"strike"}return this.ringMaterial.opacity=Math.max(0,.9+s.left),s.left<-.8?(s.active=!1,this.ring.visible=!1,""):s.wet?"live":""}}function E2(t,e,n){const s=new Float32Array(n*6),o=new Float32Array(n);for(let d=0;d<n;d+=1)s[d*6]=(Math.random()-.5)*22*2,s[d*6+1]=Math.random()*16,s[d*6+2]=(Math.random()-.5)*22*2,o[d]=16+Math.random()*8;const a=new Kt,l=new ei(s,3).setUsage(Au);a.setAttribute("position",l);const u=new em({color:10466512,transparent:!0,opacity:.32,depthWrite:!1}),h=new U1(a,u);h.frustumCulled=!1,t.add(h);const f=new Float32Array(n*3);for(let d=0;d<n;d+=1)f[d*3]=s[d*6],f[d*3+1]=s[d*6+1],f[d*3+2]=s[d*6+2];let c=.3,m=6,_=0,M=8,v=0;return{get wind(){return c},get strike(){return v},reset(){m=6,_=0,M=6+Math.random()*6},update(d,p,x,y,w){v=0,m-=d,m<=0&&(_=1,m=7+Math.random()*9-y*4),_=Math.max(0,_-d*.35),c=.25+y*.35+_*.5+Math.sin(p*.7)*.05,M-=d,M<=0&&(v=.6+Math.random()*.4,M=9+Math.random()*14-y*5);const E=c*.35,g=c*.12,S=1+y*.3,C=Math.floor(n*(.55+y*.45));for(let A=0;A<n;A+=1){let L=f[A*3+1]-o[A]*S*d,D=f[A*3]+o[A]*E*d,F=f[A*3+2]+o[A]*g*d;const O=x.y-4+L;(O<w||L<0)&&(A%23===0&&O<w+1&&e.emit({x:x.x+D,y:w+.03,z:x.z+F,vx:0,vy:1.2,vz:0,life:.25,size:.06,r:.5,g:.6,b:.75,lift:-6}),L=16,D=(Math.random()-.5)*22*2,F=(Math.random()-.5)*22*2),D>22&&(D-=22*2),F>22&&(F-=22*2),f[A*3]=D,f[A*3+1]=L,f[A*3+2]=F;const $=.5+o[A]*.02,H=A>=C?-1e3:0;s[A*6]=x.x+D,s[A*6+1]=x.y-4+L+H,s[A*6+2]=x.z+F,s[A*6+3]=x.x+D-E*$,s[A*6+4]=x.y-4+L+$+H,s[A*6+5]=x.z+F-g*$}l.needsUpdate=!0,u.opacity=.25+y*.15}}}const Fg={standard:{floodSeconds:300,damage:.2,hazardPace:1,warn:1.15,drain:.1,gulp:7,strikeEvery:15,surgeRise:.8},calm:{floodSeconds:370,damage:.15,hazardPace:.8,warn:1.35,drain:.12,gulp:8,strikeEvery:21,surgeRise:.55},deluge:{floodSeconds:255,damage:.25,hazardPace:1.25,warn:.95,drain:.085,gulp:6,strikeEvery:11,surgeRise:1}},Zs=40,Wf=14,Og=30,pi=8,T2=.4,Xf=6.4,zg=.7,A2=15,b2=.18,R2=2.8,sa=2,C2=6.4,P2=19,Yf=4,qf=Js(0)+2.5,oa=.05,kg=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`,aa=t=>Math.max(0,Math.min(1,t));function L2(t){const e=new bx,n=new si(58,16/9,.1,400);t.renderer.toneMappingExposure=1.1;const i=f2(t,e),r=i.terrain,s=new zh(t.quality==="low"?800:2e3);e.add(s.points);const o=E2(e,s,t.quality==="low"?1400:t.quality==="medium"?2600:4e3),a=new Qb(e,s,r),l=new w2(e,s,r),u=S2(t),h=x2();h.group.name="runner",e.add(h.group);const f=new Y(Yf,0,qf),c=new Y,m=new Y,_=new Y(Yf,2,qf),M={x:0,z:0},v=new qe(16740416),d=new Ge;let p=Fg.standard,x="standard",y=Math.PI,w=0,E=.42,g=0,S=0,C=0,A=0,L=0,D=1,F=oa,O=0,$=0,H=10,U=0,W=0,B=sa,q=0,ne=0,ae="none",we=-1,Z=0,de=0,pe=0,me=0,_e=4,De=12,Qe=0,Ue=0,Ke=!1,Xe=!1,Ae="none",nt="none",Et=null,Je=!1,rt=!1,Ot=0,St=0,lt="waiting",It=150,zt=0,X=Zs+10,st=0,et=0,ht=-100,xe=0,mt=0,Me=null,Ve=!1,P=!1,T=!1,R=null;const V=()=>p.hazardPace*(lt==="rising"||lt==="done"&&S<It+Wf+30?1.5:1),k=()=>lt==="warned"?"Dam failing":lt==="rising"?"Surge":S<Zs?"Drizzle":lt==="done"?"Last stand":"Rising",re=ce=>{const Le=ce/p.floodSeconds;return oa+(Rn-oa)*(.55*Le+.45*Le*Le)},oe=()=>r.groundY(f.x,f.z),I=()=>`best-${x}`,K=()=>i.stalls.filter(ce=>!ce.saved&&!ce.lost).length,le=ce=>{ae==="lantern"&&we>=0?i.dropLantern(we,f.x,f.z):ae==="sandbag"&&ce&&s.burst(f.x,oe()+1,f.z,16,2,1,.5,.7,.6,.4,-6),ae="none",we=-1},N={hurt(ce,Le,ge,ot){if(Ke||O>0)return!1;if(ot==="tile"&&Me)return s.burst(f.x,Me.floor+2.6,f.z,18,2.5,.6,.35,1.4,1,.5,-6),Me.glow.emissiveIntensity=6,!1;D=Math.max(0,D-ce),O=1,$=1,H=0;const je=Math.hypot(f.x-Le,f.z-ge)||1;c.x+=(f.x-Le)/je*6,c.z+=(f.z-ge)/je*6,t.reducedMotion||(g=Math.max(g,.3)),u.play("hit"),ae!=="none"&&(t.hud.say(ae==="sandbag"?"Knocked down. The sandbag split.":"Knocked down. You dropped the lantern.",2.5),le(!0));for(const Ne of i.stalls)Ne.kind==="awning"&&!Ne.saved&&(Ne.crank=Math.max(0,Ne.crank-.35));for(const Ne of l.drains)Ne.clear=Math.max(0,Ne.clear-.4);return ot==="shock"&&(mt+=1,s.burst(f.x,oe()+1,f.z,30,4,.5,.3,.8,1.3,2.4,-4),t.hud.say("Shocked. Stay out of the blue ring when a lamp post crackles.",3)),s.burst(f.x,oe()+1.2,f.z,12,3,.6,.35,1.6,.5,.3,-4),ot==="debris"&&!rt&&(rt=!0,t.hud.say("Debris rides the flood. Jump it, or keep out of deep water.",4)),!0},sound(ce){u.play(ce)}},ee=()=>{Ke=!0,L=1;const ce=Math.max(0,Rn-F);A+=Math.round(D*400+ce*150),u.play("win"),t.store.set(I(),Math.max(Math.floor(A),Number(t.store.get(I()))||0)),t.end({won:!0,title:"The market stands",reason:`Eight stalls saved with the water ${ce.toFixed(1)} m under the bridge deck.`,results:[{label:"Time",value:kg(S)},{label:"Stalls saved",value:`${Z} of 12`},{label:"Drains cleared",value:String(xe)},{label:"Best chain",value:`x${et}`},{label:"Lanterns hung",value:String(me)},{label:"Bridge clearance",value:`${ce.toFixed(1)} m`}]})},j=(ce,Le)=>{Ke=!0,u.play("lose"),le(!1),s.burst(f.x,oe()+1,f.z,40,4,1.2,.5,.6,.7,.9,-4),t.store.set(I(),Math.max(Math.floor(A),Number(t.store.get(I()))||0)),t.end({won:!1,title:ce,reason:Le,results:[{label:"Time",value:kg(S)},{label:"Stalls saved",value:`${Z} of ${pi}`},{label:"Stalls lost",value:String(de)},{label:"Drains cleared",value:String(xe)},{label:"Sandbags laid",value:String(pe)},{label:"Lanterns hung",value:String(me)}]})},z=ce=>{ce.saved=!0,Z+=1;const Le=Math.max(0,Rn-F);A+=500+Math.round(Le*40),D=Math.min(1,D+.15),B=sa,st=S-ht<Og?st+1:1,ht=S,et=Math.max(et,st);const ge=(st-1)*150;if(A+=ge,u.play("save"),st>=2&&setTimeout(()=>u.play("chain"),380),s.burst(ce.x,ce.floor+2.4,ce.z+1,70,5,2,.4,ce.color.r*2.4,ce.color.g*2.4,ce.color.b*2.4,1.5),Z>=pi){ee();return}ce.opening?(i.openShortcut(ce),setTimeout(()=>u.play("shortcut"),250),t.hud.say(`${ce.name} saved${st>=2?`, chain x${st} +${ge}`:""}. A stair drops through the wall above it. ${pi-Z} to go.`,4.5)):t.hud.say(`${ce.name} saved${st>=2?`, chain x${st} +${ge}`:""}. ${pi-Z} to go.`,3.5),Z===1&&ce.kind==="awning"&&setTimeout(()=>{Ke||t.hud.say("A raised awning is shelter: tiles can't reach you under it, and strength comes back.",4.5)},4800)},Q=()=>{let ce=null,Le=3.4;for(const ge of i.stalls){if(ge.saved||ge.lost)continue;const ot=Math.hypot(ge.x-f.x,ge.z+1.4-f.z);ot<Le&&(Le=ot,ce=ge)}return ce},ie=()=>{let ce=-1,Le=1.7;return i.lanterns.forEach((ge,ot)=>{if(ge.held||ge.gone)return;const je=Math.hypot(ge.x-f.x,ge.z-f.z);je<Le&&Math.abs(ge.y-(oe()+U))<1.6&&(Le=je,ce=ot)}),ce},ue=()=>Math.min(...i.depots.map(ce=>Math.hypot(ce.x-f.x,ce.z-f.z))),ye=()=>ue()<2.3,fe=ce=>ce<0?99:Math.hypot(i.lanterns[ce].x-f.x,i.lanterns[ce].z-f.z),Re=(ce,Le)=>{const ge=Q(),ot=ae==="none"?ie():-1,je=l.nearestClogged(f.x,f.z,F);Ae="none",U<.3&&(ae==="sandbag"&&ge&&ge.kind==="sandbag"?Ae="bag":ae==="lantern"&&ge&&ge.kind==="lantern"?Ae="hang":ae==="none"&&ge&&ge.kind==="awning"?Ae="crank":je?Ae="drain":ae==="none"&&ot>=0&&(!ye()||fe(ot)<ue()-.6)?Ae="takeLantern":ae==="none"&&ye()?Ae="takeBag":ae==="none"&&ot>=0&&(Ae="takeLantern"));const Ne=ce.device==="touch"?"Work":ce.device==="gamepad"?"X":"E";(Ae!==nt||ge!==Et&&Ae!=="none"&&Ae!=="drain"||Ae==="drain"&&je!==R)&&(Ae==="drain"?t.hud.say(`Hold ${Ne} to clear the drain. Open drains slow the flood.`,2.5):Ae==="crank"&&ge?t.hud.say(`Hold ${Ne} to crank up the ${ge.name} awning`,2.5):Ae==="bag"&&ge?t.hud.say(`Press ${Ne} to lay a sandbag at the ${ge.name}`,2.5):Ae==="hang"&&ge?t.hud.say(`Press ${Ne} to hang the lantern at the ${ge.name}`,2.5):Ae==="takeBag"?t.hud.say(`Press ${Ne} to shoulder a sandbag`,2.5):Ae==="takeLantern"&&t.hud.say(`Press ${Ne} to pick up the lantern`,2.5)),nt=Ae,Et=ge,R=je;let Pt=!1;if(Ae==="crank"&&ge&&ce.held("use"))Pt=!0,ge.crank=Math.min(1,ge.crank+Le/r2),Qe-=Le,Qe<=0&&(Qe=.11,u.play("tick")),ge.crank>=1&&z(ge);else if(Ae==="drain"&&je&&ce.held("use")){if(Pt=!0,je.clear=Math.min(1,je.clear+Le/M2),Qe-=Le,Qe<=0&&(Qe=.16,u.play("drop"),s.burst(je.x,Math.max(je.floor,F)+.3,je.z,4,2.2,.6,.35,.5,.38,.2,-7)),je.clear>=1){l.open(je,F,V()),Ot=Math.max(0,Ot-p.gulp),xe+=1,A+=120,u.play("drainOpen");const gt=l.working(F);t.hud.say(`Drain cleared. ${gt} of ${l.useful(F)} drains carry the water away.`,3)}}else ce.pressed("use")&&(Ae==="bag"&&ge?(ae="none",ge.bagMeshes[ge.bags].visible=!0,ge.bags+=1,pe+=1,A+=40,u.play("place"),s.burst(ge.x,ge.floor+.3,ge.z+1.7,14,1.5,.6,.6,.6,.5,.35,-6),ge.bags>=Oh?z(ge):t.hud.say(`Sandbags: ${ge.bags} of ${Oh} at the ${ge.name}`,2.5)):Ae==="hang"&&ge&&we>=0?(i.lanterns[we].gone=!0,ae="none",we=-1,ge.hookLanterns[ge.hung].visible=!0,ge.hung+=1,me+=1,A+=40,u.play("hang"),ge.hung>=mc?z(ge):t.hud.say(`Lanterns: ${ge.hung} of ${mc} at the ${ge.name}`,2.5)):Ae==="takeBag"?(ae="sandbag",u.play("pick")):Ae==="takeLantern"&&ot>=0?(ae="lantern",we=ot,i.lanterns[ot].held=!0,v.copy(i.stalls[i.lanterns[ot].home].color),u.play("pick"),u.play("hang")):ae!=="none"?(u.play("drop"),t.hud.say(ae==="sandbag"?"You dropped the sandbag.":"You set the lantern down.",2),le(!0)):u.play("empty"));if(!Pt)for(const gt of i.stalls)gt.kind==="awning"&&!gt.saved&&!gt.lost&&gt!==ge&&(gt.crank=Math.max(0,gt.crank-Le*.05));return{stall:Ae==="drain"?null:ge,cranking:Pt,drain:Ae==="drain"?je:null}},We=(ce,Le)=>{const ge=p.hazardPace*(lt==="rising"?1.5:1);if(_e-=ce,_e<=0){_e=(6.2-Le*4)/ge*(S<Zs?1.4:1);const ot=p.warn*.7,je=Math.random()*Math.PI*2,Ne=S<Zs?2.1+Math.random()*.8:Math.random()*1.1;if(a.dropTile(f.x+c.x*ot+Math.cos(je)*Ne,f.z+c.z*ot+Math.sin(je)*Ne,p.warn,N),Le>.45&&Math.random()<Le*.6){const Pt=Math.random()*Math.PI*2;a.dropTile(f.x+Math.cos(Pt)*3,f.z+Math.sin(Pt)*3,p.warn+.3,N)}}De-=S<Zs?0:ce,De<=0&&(De=(8-Le*5)/ge,a.debrisAfloat<2+Le*6&&Se(Le))},Se=ce=>{for(let Le=0;Le<14;Le+=1){const ge=Math.random()*Math.PI*2,ot=11+Math.random()*12,je=f.x+Math.cos(ge)*ot,Ne=f.z+Math.sin(ge)*ot;if(!(Math.abs(je)>33||Ne>26.5||r.groundY(je,Ne)>F-.6))return a.launch(je,Ne,f.x,f.z,2+Math.random()*1.4+ce)?(u.play("splash"),!0):!1}return!1},Ye=(ce,Le,ge)=>{for(const Ne of l.drains){if(Ne.clogged||F>=Ne.floor+1.4)continue;Ne.clogIn-=ce;const Pt=F>Ne.floor+.15&&a.sinkNear(Ne.x,Ne.z,1.4);if(Ne.clogIn>0&&!Pt)continue;l.clog(Ne,F),Math.hypot(Ne.x-f.x,Ne.z-f.z)<28&&u.play("clog"),Ve?Pt&&t.hud.say("Debris jammed a drain.",2.5):(Ve=!0,t.hud.say("A drain has clogged and the water climbs faster. Find the orange grate and hold Work to clear it.",5))}if(S>Zs&&(X-=ce),X<=0&&!l.strike.active){X=(p.strikeEvery-Le*p.strikeEvery*.45)/(lt==="rising"?1.8:1);const Ne=l.call(f.x,f.z,F,1.9*p.warn);u.play("crackle"),Ne&&!P&&(P=!0,t.hud.say("A lamp post in the water is crackling. Get out of the blue ring before the lightning hits.",4))}l.strike.active&&l.strike.left>0&&Math.random()<ce*4&&u.play("crackle");const ot=l.update(ce,C,F,t.reducedMotion);if(ot==="strike"&&(u.play("zap"),u.thunder(.05,1),i.flash(t.reducedMotion?.15:1),t.reducedMotion||(g=Math.max(g,.18))),ot==="strike"||ot==="live"){const Ne=l.strike;ge+U<F+.25&&F>ge&&Math.hypot(f.x-Ne.x,f.z-Ne.z)<kh&&N.hurt(p.damage*1.25,Ne.x,Ne.z,"shock")}if(lt==="waiting"&&S>=It-10)lt="warned",u.play("surge"),t.hud.say("The dam upstream is failing. A surge is coming in 10 seconds: get to higher ground.",6);else if(lt==="warned"&&S>=It){lt="rising",zt=0,u.play("surge"),u.thunder(0,1),i.flash(t.reducedMotion?.15:1),t.reducedMotion||(g=Math.max(g,.6));for(let Ne=0;Ne<4;Ne+=1)Se(1);t.hud.say("The dam broke. The surge is here.",4)}else if(lt==="rising"){zt+=ce,St+=p.surgeRise*ce/Wf,t.reducedMotion||(g=Math.max(g,.06));for(let Ne=0;Ne<3;Ne+=1)s.emit({x:f.x+(Math.random()-.5)*30,y:F+.1,z:f.z+4+Math.random()*10,vx:0,vy:2+Math.random()*2,vz:-1.5,life:.8,size:.25,r:.5,g:.6,b:.7,lift:-6});zt>=Wf&&(lt="done",t.hud.say("The surge has passed. The water keeps rising: save what you can.",4))}const je=Me;Me=null;for(const Ne of i.stalls)if(!(!Ne.saved||Ne.lost||Ne.kind!=="awning")&&Math.abs(f.x-Ne.x)<2.2&&f.z>Ne.z+.9&&f.z<Ne.z+3.1&&Math.abs(ge-Ne.floor)<.3){Me=Ne;break}Me&&Me!==je&&(u.play("shelter"),T||(T=!0,t.hud.say("Sheltered. Tiles break on the awning and your strength comes back.",3))),Me&&(Me.glow.emissiveIntensity=Math.max(Me.glow.emissiveIntensity,4+Math.sin(C*4)))},ze=(ce,Le,ge)=>{const ot=f.x,je=f.z,Ne=Math.max(oe()+U,F)+1.5;Le?_.set(ot,Ne,je):_.lerp(new Y(ot,Ne,je),1-Math.exp(-ce*9));const Pt=Math.cos(E)*ge;let gt=_.x+Math.sin(w)*Pt,hn=_.z+Math.cos(w)*Pt;gt=Math.max(-40,Math.min(40,gt)),hn=Math.min(44,hn);let Yt=_.y+Math.sin(E)*ge;Yt=Math.max(Yt,r.groundY(gt,hn)+.8,F+.6),n.position.set(gt,Yt,hn),g>.001&&(n.position.x+=(Math.random()-.5)*g,n.position.y+=(Math.random()-.5)*g,g*=Math.max(0,1-ce*7)),n.lookAt(_.x,_.y+.6,_.z)},it=(ce,Le,ge,ot,je)=>{C+=ce;const Pt=oe()+U;h.group.position.set(f.x,Pt,f.z),h.group.rotation.y=y;const gt=aa((F-Pt)/1.1);if(h.update(ce,{time:C,speed:Le,carry:ae,carryColour:v,cranking:ge,airborne:U>.05,dashing:q>0,wade:gt}),h.group.visible=!(O>0&&!Ke&&!t.reducedMotion&&Math.floor(C*14)%2===0),ae==="lantern"&&we>=0){const hn=i.lanterns[we];h.group.updateMatrixWorld(!0);const Yt=new Y;h.hand.getWorldPosition(Yt),hn.x=Yt.x,hn.z=Yt.z,hn.y=Yt.y,hn.mesh.visible=!1}i.playerLight.position.set(f.x+Math.sin(y)*.6,Pt+2.2,f.z+Math.cos(y)*.6),i.playerLight.color.set(ae==="lantern"?v:new qe(16765594)),i.playerLight.intensity=ae==="lantern"?22:12,i.setLevel(F),o.update(ce,C,n.position,ot,F),o.strike>0&&(i.flash(t.reducedMotion?.12:o.strike),u.thunder(.3+Math.random()*1.4,o.strike)),i.update(ce,C,_,o.wind),t.renderer.getDrawingBufferSize(d),s.update(ce,d.y,n.fov),u.update(ce,{storm:ot,wade:gt,danger:aa((F-1)/(Rn-1)),playing:je}),gt>.05&&Le>.2&&Math.random()<ce*20&&s.emit({x:f.x+(Math.random()-.5)*.6,y:F+.05,z:f.z+(Math.random()-.5)*.6,vx:Math.random()-.5,vy:1.2,vz:Math.random()-.5,life:.4,size:.08,r:.6,g:.7,b:.8,lift:-7})};let Mt=null;const Zt=new Ge;let di="";const Vn={scene:e,camera:n,render:ce=>{if(t.quality==="low"){ce.render(e,n);return}if(ce.getDrawingBufferSize(Zt),!Mt){const ge=new Bn(Zt.x,Zt.y,{type:kn,samples:t.quality==="high"?4:0});Mt=new qb(ce,ge),Mt.addPass(new $b(e,n)),Mt.addPass(new Do(new Ge(Zt.x/2,Zt.y/2),.55,.6,.95)),Mt.addPass(new Zb)}const Le=`${Zt.x}x${Zt.y}`;Le!==di&&(di=Le,Mt.setSize(Zt.x,Zt.y)),Mt.render()},start(ce){const Le=ce.difficulty;x=Le==="calm"||Le==="deluge"?Le:"standard",p=Fg[x],f.set(Yf,0,qf),c.set(0,0,0),y=Math.PI,w=0,E=.42,S=0,A=0,L=0,D=1,F=oa,O=0,$=0,H=10,U=0,W=0,B=sa,q=0,ne=0,ae="none",we=-1,Z=0,de=0,pe=0,me=0,_e=6,De=6,Qe=0,Ue=0,Ot=0,St=0,lt="waiting",It=p.floodSeconds*.5,zt=0,X=8,st=0,et=0,ht=-100,xe=0,mt=0,Me=null,Ve=!1,P=!1,T=!1,R=null,t.hud.counter("dry","Still dry",null),Ae="none",nt="none",Et=null,Je=!1,rt=!1,Ke=!1,Xe=!0,i.reset(Math.floor(Math.random()*1e5)),i.setLevel(F),a.clear(),l.reset(p.hazardPace),o.reset(),s.clear(),ze(0,!0,8.5);const ge=Number(t.store.get(I()))||0;t.hud.crosshair(!1),t.hud.say(`The river is rising. Follow a marker to a stall and save it.${ge>0?` Best so far: ${ge}.`:""}`,6)},update(ce,Le){S+=ce,O=Math.max(0,O-ce),$=Math.max(0,$-ce*2.5),H+=ce;const ge=aa(S/p.floodSeconds),ot=Math.min(.6,p.drain*l.working(F));Ot+=ce*(1-ot),F=re(Ot)+St,w-=Le.look.x,E=Math.max(.08,Math.min(1.2,E-Le.look.y));let je=-Math.sin(w)*Le.move.y+Math.cos(w)*Le.move.x,Ne=-Math.cos(w)*Le.move.y-Math.sin(w)*Le.move.x;const Pt=Math.hypot(je,Ne);Pt>1&&(je/=Pt,Ne/=Pt);const{stall:gt,cranking:hn,drain:Yt}=Re(Le,ce);hn&&(je*=.1,Ne*=.1);const qi=oe(),ti=F-(qi+U);let zo=Xf*(ae==="sandbag"?zg:1);ti>0&&U<.05&&(zo*=1-Math.min(.55,ti*.5)),B<sa?(ne+=ce,ne>=R2&&(ne=0,B+=1,u.play("ready"))):ne=0;const ko=ae==="sandbag";if((Le.pressed("dash")||Le.pressed("jump"))&&ko&&(u.play("empty"),Je||(Je=!0,t.hud.say("Too heavy to dash or jump with a sandbag.",2.5))),Le.pressed("dash")&&!ko&&B>0&&q<=0&&(B-=1,q=b2,Pt>.2?m.set(je,0,Ne).normalize():m.set(Math.sin(y),0,Math.cos(y)),O=Math.max(O,.3),u.play("dash")),Le.pressed("jump")&&!ko&&U<=.001&&(W=C2,u.play("jump")),(U>0||W>0)&&(W-=P2*ce,U+=W*ce,U<=0&&(U=0,W=0,u.play(F>qi?"splash":"land"))),q>0){q-=ce,c.copy(m).multiplyScalar(A2*(ti>.3?.7:1));for(let he=0;he<2;he+=1)s.emit({x:f.x+(Math.random()-.5)*.5,y:qi+U+.3+Math.random(),z:f.z+(Math.random()-.5)*.5,vx:0,vy:.3,vz:0,life:.4,size:.22,r:1.4,g:1.1,b:.3})}else{const he=Math.min(1,ce*(U>0?4:12));c.x+=(je*zo-c.x)*he,c.z+=(Ne*zo-c.z)*he}ti>.6&&U<.05&&(c.z+=(ti-.6)*1.2*ce);const Ls=f.x,b=f.z;r.move(Ls,b,Ls+c.x*ce,b+c.z*ce,T2,M),f.x=M.x,f.z=M.z;const G=Math.hypot(f.x-Ls,f.z-b),se=G/Math.max(ce,1e-4);if(se>.4&&!hn){let he=Math.atan2(c.x,c.z)-y;for(;he>Math.PI;)he-=Math.PI*2;for(;he<-Math.PI;)he+=Math.PI*2;y+=he*Math.min(1,ce*12)}else hn&&gt?y=Math.atan2(gt.x-f.x,gt.z-f.z):hn&&Yt&&(y=Math.atan2(Yt.x-f.x,Yt.z-f.z));U<=0&&(Ue+=G,Ue>1.5&&(Ue=0,u.play(ti>.15?"wade":"step"))),ti>.8?(D=Math.max(0,D-(ti-.8)*.16*ce),rt||(rt=!0,t.hud.say("The water is too deep here. Get to higher ground.",4))):Me&&ti<.1?D=Math.min(1,D+.05*ce):ti<.1&&H>5&&(D=Math.min(1,D+.012*ce));for(const he of i.stalls)he.saved||he.lost||F<he.floor+.45||(he.lost=!0,de+=1,u.play("lost"),t.hud.say(`The ${he.name} went under.`,3.5));for(const he of i.lanterns)!he.held&&!he.gone&&he.z>26.2&&(he.gone=!0);Ye(ce,ge,qi),We(ce,ge),a.update(ce,C,F,{x:f.x,z:f.z,feet:qi+U,ground:qi,vx:c.x,vz:c.z},p.damage,N),L=Math.max(L,Z/pi),ze(ce,!1,8.5),it(ce,Math.min(1,se/Xf),hn,ge,!0);const J=t.hud,te=K(),Te=Math.max(0,Rn-F);J.objective(`Save ${pi} stalls before the bridge floods: ${Z} of ${pi}`),J.meter("health",Me?"Strength (sheltered)":"Strength",D),J.meter("bridge","Bridge clear",aa(Te/(Rn-oa))),J.counter("saved","Saved",`${Z} of ${pi}, ${te} left`),J.counter("drains","Drains open",`${l.working(F)} / ${l.useful(F)}`),J.counter("carry","Carrying",ae==="sandbag"?"Sandbag":ae==="lantern"?"Lantern":"Nothing"),J.counter("dash","Dash",String(B)),J.counter("storm","Storm",st>=2&&S-ht<Og?`${k()}, chain x${st}`:k()),J.counter("score","Score",String(Math.floor(A)));const Ie=[],Ee=ae==="sandbag"?"sandbag":ae==="lantern"?"lantern":"";for(const he of i.stalls){if(he.saved||he.lost||Ee!==""&&he.kind!==Ee)continue;const ke=he.kind==="awning"?"rgba(255, 211, 106, 0.95)":he.kind==="sandbag"?"rgba(222, 196, 140, 0.95)":"rgba(255, 128, 96, 0.95)";Ie.push({x:he.x,y:he.floor+3.4,z:he.z,color:ke,urgent:Ee!==""||F>he.floor-.6,label:he.kind==="awning"?"Awning":he.kind==="sandbag"?"Sandbags":"Lanterns"})}if(ae==="none"){if(i.stalls.some(ke=>ke.kind==="sandbag"&&!ke.saved&&!ke.lost))for(const ke of i.depots)Math.hypot(ke.x-f.x,ke.z-f.z)<26&&Ie.push({x:ke.x,y:ke.terraceY+2.4,z:ke.z,color:"rgba(120, 175, 255, 0.95)",label:"Depot"});for(const ke of i.lanterns)!ke.gone&&!ke.held&&Math.hypot(ke.x-f.x,ke.z-f.z)<16&&Ie.push({x:ke.x,y:ke.y+1,z:ke.z,color:"rgba(255, 170, 120, 0.9)",label:"Lantern"})}if(ae!=="sandbag")for(const he of l.drains)!he.clogged||F>=he.floor+1.4||Math.hypot(he.x-f.x,he.z-f.z)>30||Ie.push({x:he.x,y:Math.max(he.floor,F)+1.4,z:he.z,color:"rgba(255, 140, 70, 0.95)",urgent:F>he.floor-.3,label:"Drain"});const Ce=Ae==="crank"&&gt&&gt.crank>0?{x:gt.x,y:gt.floor+3,z:gt.z+.5,progress:gt.crank}:Ae==="drain"&&Yt&&Yt.clear>0?{x:Yt.x,y:Math.max(Yt.floor,F)+1.2,z:Yt.z,progress:Yt.clear}:null;g2(J.canvas,J.layout(),{camera:n,markers:Ie,playerX:f.x,playerZ:f.z,health:D,hurt:$,channel:Ce,reducedMotion:t.reducedMotion,time:C}),!Ke&&(D<=0?j("The flood took you",ti>.8?"The water was too deep and too strong, and it pulled you under.":"The storm knocked you down one time too many."):F>=Rn?j("The bridge went under",`The river reached the bridge deck with ${Z} of ${pi} stalls saved.`):Z+te<pi&&j("Too many stalls went under",`Only ${Z+te} stalls could still be saved, and the market needed ${pi}.`))},idle(ce){w+=ce*(Xe?.08:.05),Xe||(E=.5),$=Math.max(0,$-ce*2.5),c.set(0,0,0),q=0,ze(ce,!1,Xe?9:15),it(ce,0,!1,Xe?aa(S/p.floodSeconds):.25,!1),m2(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(A)),progress:L,health:D,stats:{moveSpeed:Xf*(ae==="sandbag"?zg:1),carryCapacity:1,dashCharges:B,maxDash:sa,hitDamage:p.damage,stallsSaved:Z,stallsNeeded:pi,waterLevel:Math.round(F*100)/100,bridgeClearance:Math.round(Math.max(0,Rn-F)*100)/100,drainsOpen:l.working(F),floodSlowdown:Math.round(Math.min(.6,p.drain*l.working(F))*100)/100,chain:st,shocks:mt}}}};return E=.5,ze(0,!0,15),Vn}const D2={title:"Monsoon",tagline:"Save the night market before the river takes the bridge.",briefing:"The monsoon has broken over the hillside market and the river is climbing the street. Raise awnings, stack sandbags and gather the lanterns the wind tore loose. Every stall you save drops a stair through the wall above it. Save eight before the water reaches the bridge deck.",theme:{accent:"#ffb347",ink:"#f1ece2",surface:"#0b1320"},actions:{use:"Work",dash:"Dash",jump:"Jump"},options:[{id:"difficulty",label:"Storm",choices:[{id:"standard",label:"Monsoon"},{id:"calm",label:"Light rain"},{id:"deluge",label:"Deluge"}]}],setup:L2},I2=["primary","secondary","jump","dash","use"],Bg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Hg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},su={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},N2={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},$f=56,U2=.16;class F2{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,$f);this.stickVector={x:s/a*(l/$f),y:-o/a*(l/$f)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var c,m;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const _ of n)su[_]&&a.add(su[_]);for(const _ of this.tapped)su[_]&&a.add(su[_]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const _ of l){if(!_||!_.connected)continue;const M=w=>Math.abs(_.axes[w]??0)>U2?_.axes[w]:0,v=M(0),d=M(1),p=M(2),x=M(3);let y=v!==0||d!==0||p!==0||x!==0;i+=v,r-=d,s+=p*2.6*e,o-=x*1.8*e;for(const[w,E]of Object.entries(N2))(c=_.buttons[Number(w)])!=null&&c.pressed&&(a.add(E),y=!0);(m=_.buttons[9])!=null&&m.pressed&&(u=!0),y&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const h=Math.hypot(i,r);h>1&&(i/=h,r/=h);const f=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*f,y:o*f*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const O2=[],Kf={items:O2},Gg=Kf==null?void 0:Kf.items,fm=(Array.isArray(Gg)?Gg:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),z2=new Set(fm.map(t=>t.id)),Vg=fm.some(t=>t.kind==="coin"),ou={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},k2={low:1,medium:1.5,high:2},B2={low:1e6,medium:16e5,high:16e5},Bh=new Set,Nn=t=>(t&&Bh.size<4e3&&Bh.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...Bh],writable:!1,configurable:!1});function be(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function H2(t,e){var j;await My();let n={...ou},i={},r=0;try{const z=JSON.parse(wn.loadSaved()||"{}");if(z&&typeof z=="object"){const Q=z.settings||{};n={volume:typeof Q.volume=="number"?Math.min(1,Math.max(0,Q.volume)):ou.volume,sensitivity:typeof Q.sensitivity=="number"?Math.min(3,Math.max(.2,Q.sensitivity)):ou.sensitivity,invertY:Q.invertY===!0,quality:["low","medium","high"].includes(Q.quality)?Q.quality:ou.quality,reducedMotion:typeof Q.reducedMotion=="boolean"?Q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},z.store&&typeof z.store=="object"&&(i=z.store),typeof z.best=="number"&&Number.isFinite(z.best)&&(r=Math.max(0,Math.floor(z.best)))}}catch{}const s=()=>wn.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=be("canvas",{id:"toki-view",tabindex:0}),h=be("canvas",{id:"toki-hud-canvas"}),f=be("div",{class:"toki-objective"}),c=be("div",{class:"toki-meters"}),m=be("div",{class:"toki-counters"}),_=be("div",{class:"toki-say",role:"status"}),M=be("div",{class:"toki-crosshair",hidden:!0}),v=be("div",{class:"toki-say-room"},[_]),d=be("div",{id:"toki-hud"},[f,c,m,v,M]),p=be("div",{class:"toki-safe"}),x=be("div",{class:"toki-stick",hidden:!0},[be("div",{class:"toki-knob"})]),y=be("div",{class:"toki-touch-buttons",hidden:!0}),w=be("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>It()}),E=be("div",{id:"toki-screen",hidden:!0}),g=be("div",{id:"toki-shell"},[u,h,d,x,y,w,E,p]);g.style.setProperty("--accent",t.theme.accent),g.style.setProperty("--ink",t.theme.ink),g.style.setProperty("--surface",t.theme.surface),e.replaceChildren(g),document.title=t.title;const S=new Hb({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=ox,S.toneMapping=Ic,S.info.autoReset=!1;let C=1,A=0,L=!1;const D=()=>{const z=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Q=Math.sqrt(B2[n.quality]/z),ie=Math.min(window.devicePixelRatio||1,k2[n.quality],Q)*C;Math.abs(ie-S.getPixelRatio())>.01&&S.setPixelRatio(ie)};D();const F=new AudioContext,O=F.createGain(),$=F.createAnalyser();$.fftSize=512,O.gain.value=n.volume,O.connect($),$.connect(F.destination);const H=new Float32Array($.fftSize);let U=0;const W=new Map,B=new Map;let q=0,ne=null,ae=!1;const we=[],Z=()=>{const z=g.getBoundingClientRect(),Q=e.clientWidth||1,ie=e.clientHeight||1,ue=Le=>{const ge=Le.getBoundingClientRect();return ge.width<1||ge.height<1?null:Object.freeze({left:Math.floor(ge.left-z.left),top:Math.floor(ge.top-z.top),right:Math.ceil(ge.right-z.left),bottom:Math.ceil(ge.bottom-z.top)})},ye=window.getComputedStyle(p),fe=Le=>Math.max(0,Math.round(parseFloat(Le)||0)),Re=Object.freeze({top:fe(ye.paddingTop),right:fe(ye.paddingRight),bottom:fe(ye.paddingBottom),left:fe(ye.paddingLeft)}),We=window.getComputedStyle(g).getPropertyValue("--toki-shape").trim(),Se=ue(f),Ye=ue(c),ze=ue(m),it=ue(v),Mt=ue(y),Zt=ue(w);let di=Re.left,yn=Re.top,Vn=Q-Re.right,ce=ie-Re.bottom;for(const Le of[Se,Zt,ze,Ye,it])Le&&(Le.top+Le.bottom<ie?yn=Math.max(yn,Le.bottom):ce=Math.min(ce,Le.top));return Mt&&Mt.top<ce&&Mt.bottom>yn&&((Mt.left-di)*(ce-yn)>=(Vn-di)*(Mt.top-yn)?Vn=Math.min(Vn,Mt.left):ce=Mt.top),Vn=Math.max(di,Vn),ce=Math.max(yn,ce),Object.freeze({width:Q,height:ie,shape:We==="upright"||We==="short"?We:"wide",touch:!w.hidden,inset:Re,objective:Se,meters:Ye,counters:ze,say:it,actions:Mt,pause:Zt,free:Object.freeze({left:di,top:yn,right:Vn,bottom:ce})})},de={layout(){return ne??(ne=Z())},onLayout(z){typeof z=="function"&&we.length<8&&we.push(z)},objective(z){f.textContent!==z&&(ne=null),f.textContent=Nn(z),f.hidden=!z},meter(z,Q,ie){let ue=W.get(z);if(ie===null){ue==null||ue.row.remove(),W.delete(z),ne=null;return}if(!ue){ne=null;const ye=be("div",{class:"toki-meter-fill"}),fe=be("div",{class:"toki-meter"},[be("span",{text:Nn(Q)}),be("div",{class:"toki-meter-track"},[ye])]);c.append(fe),ue={row:fe,fill:ye},W.set(z,ue)}ue.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ie))*100)}%`},counter(z,Q,ie){let ue=B.get(z);if(ie===null){ue==null||ue.row.remove(),B.delete(z),ne=null;return}if(!ue){ne=null;const ye=be("strong"),fe=be("div",{class:"toki-counter"},[be("span",{text:Nn(Q)}),ye]);m.append(fe),ue={row:fe,value:ye},B.set(z,ue)}ue.value.textContent!==ie&&((ue.value.textContent||"").length!==ie.length&&(ne=null),ue.value.textContent=Nn(ie))},say(z,Q=4){_.textContent=Nn(z),_.hidden=!z,ne=null,window.clearTimeout(q),z&&(q=window.setTimeout(()=>{_.hidden=!0,ne=null},Q*1e3))},crosshair(z){M.hidden=!z},canvas:h},pe=()=>{var z;de.objective("");for(const Q of[...W.keys()])de.meter(Q,"",null);for(const Q of[...B.keys()])de.counter(Q,"",null);de.say(""),de.crosshair(!1),(z=h.getContext("2d"))==null||z.clearRect(0,0,h.width,h.height)};let me=a?"preview":"title",_e=!1,De={title:"",reason:"",results:[],newBest:!1};const Qe=(z,Q)=>typeof z=="string"||typeof z=="number"?String(z).replace(/\s+/g," ").trim().slice(0,Q):"",Ue={renderer:S,audio:{ctx:F,out:O},hud:de,owns:z=>z2.has(z)&&wn.owns(z),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(z,Q){const ie=document.createElement("canvas");return ie.width=Math.max(1,Math.min(4096,Math.floor(z))),ie.height=Math.max(1,Math.min(4096,Math.floor(Q))),ie},end(z){if(me!=="playing")return;me="ended",_e=!!(z!=null&&z.won),Xe.releaseAll(),Et();const Q=Math.max(0,Math.floor(Je.snapshot().score||0)),ie=(Array.isArray(z==null?void 0:z.results)?z.results:[]).slice(0,6).map(ye=>({label:Qe(ye==null?void 0:ye.label,24),value:Qe(ye==null?void 0:ye.value,24)})).filter(ye=>ye.label&&ye.value),ue=Q>r;ue&&(r=Q,s()),De={title:Qe(z==null?void 0:z.title,40),reason:Qe(z==null?void 0:z.reason,160),results:ie,newBest:ue},wn.gameOver(Q,_e),V("ended")},store:{get:z=>i[z],set(z,Q){z.length>32||Object.keys(i).length>=16&&!(z in i)||(i[z]=typeof Q=="string"?Q.slice(0,120):Q,s())}}};if(a){const z=(o.get("preview")||"").split(",").filter(Boolean);wn.setOwnedForPreview(z),d.hidden=!0;const Q=new bx;Q.background=new qe(1645345),Q.add(new kx(14673663,2105898,1.1));const ie=new Nh(16777215,2.4);ie.position.set(3,5,4),ie.castShadow=!0,Q.add(ie);const ue=new Nh(10467327,1.2);ue.position.set(-4,2,-3),Q.add(ue);const ye=new Oe(new tm(1.6,48),new ft({color:2369070,roughness:.9}));ye.rotation.x=-Math.PI/2,ye.receiveShadow=!0,Q.add(ye);const fe=t.preview?t.preview(Ue,z):new rn,Re=new Jr().setFromObject(fe),We=Re.getSize(new Y),Se=Re.getCenter(new Y),Ye=1.5/Math.max(We.x,We.y,We.z,.001),ze=new rn;fe.position.sub(Se),ze.add(fe),ze.scale.setScalar(Ye),ze.position.y=We.y*Ye/2+.02,Q.add(ze);const it=new si(38,1,.1,50);it.position.set(2.1,1.5,2.6),it.lookAt(0,.7,0);const Mt=()=>{const yn=e.clientWidth||1,Vn=e.clientHeight||1;S.setSize(yn,Vn,!1),it.aspect=yn/Vn,it.updateProjectionMatrix()};new ResizeObserver(Mt).observe(e),Mt();let Zt=0;const di=yn=>{l||(ze.rotation.y=yn*6e-4),S.info.reset(),S.render(Q,it),Zt+=1,wn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Zt,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,audioPeak:0,camera:[it.position.x,it.position.y,it.position.z],yaw:0,pitch:0,device:"keyboard"}),Zt===3&&wn.ready(),window.requestAnimationFrame(di)};window.requestAnimationFrame(di);return}const Ke=I2.filter(z=>typeof t.actions[z]=="string"),Xe=new F2({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{me==="playing"?It():me==="paused"&&et==="pause"&&zt()},onTouch:()=>{ht=!0,xe()},onStick:z=>{x.hidden=!z,z&&(x.style.left=`${z.x}px`,x.style.top=`${z.y}px`,x.firstElementChild.style.transform=`translate(${z.dx}px, ${z.dy}px)`)}});for(const z of Ke){const Q=be("button",{type:"button",class:`toki-touch toki-touch-${z}`,text:Nn(t.actions[z])}),ie=ue=>ye=>{ye.preventDefault(),Xe.setTouchAction(z,ue)};Q.addEventListener("pointerdown",ie(!0));for(const ue of["pointerup","pointercancel","pointerleave"])Q.addEventListener(ue,ie(!1));y.append(Q)}let Ae=!1;const nt=()=>{var z;if(Xe.device==="keyboard")try{const Q=u.requestPointerLock();(z=Q==null?void 0:Q.catch)==null||z.call(Q,()=>{})}catch{}},Et=()=>{document.pointerLockElement&&document.exitPointerLock(),Ae=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Ae=!0:Ae&&me==="playing"&&(Ae=!1,It())}),document.addEventListener("visibilitychange",()=>{document.hidden&&me==="playing"&&It()}),u.addEventListener("pointerdown",z=>{window.focus(),me==="playing"&&z.pointerType==="mouse"&&nt()});const Je=t.setup(Ue),rt={};for(const z of t.options||[])rt[z.id]=((j=z.choices[0])==null?void 0:j.id)??"";let Ot=0,St=0;const lt=()=>{pe(),Xe.releaseAll(),Je.start({...rt}),Ot=0,St=0,U=0,me="playing",V(null),F.resume(),wn.gameplayStart(),nt(),L=!1,A=0},It=()=>{me==="playing"&&(me="paused",Xe.releaseAll(),Et(),F.suspend(),V("pause"))},zt=()=>{me==="paused"&&(me="playing",V(null),F.resume(),nt())},X=()=>{pe(),me="title",F.resume(),V("title")};wn.onPause(()=>It()),wn.onContinue(()=>{me!=="ended"||_e||!Vg||!Je.resume||(Xe.releaseAll(),Je.resume(),me="playing",V(null),F.resume())}),window.addEventListener("keydown",z=>{z.code!=="Enter"||z.repeat||et!=="title"&&et!=="ended"&&et!=="pause"||(z.preventDefault(),et==="pause"?zt():lt())});const st=z=>{var Q;z&&(window.parent===window||(Q=navigator.userActivation)!=null&&Q.hasBeenActive)&&z.focus({preventScroll:!0})};let et=null,ht=!1;function xe(){const z=ht&&et===null;y.hidden===z&&(ne=null,ae=!0),y.hidden=!z,w.hidden=!z}let mt="title";const Me=(z,Q,ie,ue=!1)=>be("button",{id:z,type:"button",class:ue?"toki-button toki-primary":"toki-button",text:Q,onclick:ie}),Ve=(z,Q,ie,ue)=>be("div",{class:"toki-field"},[be("span",{class:"toki-label",text:z}),be("div",{class:"toki-segmented",role:"group","aria-label":z},Q.map(ye=>be("button",{type:"button",class:"toki-segment","aria-pressed":String(ie()===ye.id),text:ye.label,onclick:()=>{ue(ye.id),V(et)}})))]),P=(z,Q,ie,ue,ye,fe)=>{const Re=be("input",{type:"range",min:Q,max:ie,step:ue,value:ye,"aria-label":z,oninput:()=>{fe(Number(Re.value)),s()}});return be("label",{class:"toki-field"},[be("span",{class:"toki-label",text:z}),Re])},T=(z,Q,ie)=>{const ue=be("input",{type:"checkbox","aria-label":z,oninput:()=>{ie(ue.checked),s()}});return ue.checked=Q,be("label",{class:"toki-field toki-toggle"},[be("span",{class:"toki-label",text:z}),ue])},R=()=>fm.length>0&&wn.hasStore()?Me("toki-store","Store",()=>wn.openStore()):null;function V(z){if(et=z,xe(),E.hidden=z===null,E.dataset.screen=z??"",d.hidden=me!=="playing"&&me!=="paused",ne=null,z===null){E.replaceChildren(),st(u);return}let Q;if(z==="title")Q=be("div",{class:"toki-panel toki-title"},[be("h1",{text:Nn(t.title)}),be("p",{class:"toki-tagline",text:Nn(t.tagline)}),be("p",{class:"toki-briefing",text:Nn(t.briefing)}),...(t.options||[]).map(ie=>Ve(Nn(ie.label),ie.choices.map(ue=>({id:ue.id,label:Nn(ue.label)})),()=>rt[ie.id],ue=>{rt[ie.id]=ue})),be("div",{class:"toki-row"},[Me("toki-play","Play",lt,!0),R(),Me("toki-settings","Settings",()=>{mt="title",V("settings")}),Me("toki-controls","Controls",()=>{mt="title",V("controls")})])]);else if(z==="pause")Q=be("div",{class:"toki-panel"},[be("h2",{text:"Paused"}),be("div",{class:"toki-column"},[Me("toki-resume","Resume",zt,!0),R(),Me("toki-settings","Settings",()=>{mt="pause",V("settings")}),Me("toki-controls","Controls",()=>{mt="pause",V("controls")}),Me("toki-restart","Restart",lt),Me("toki-title","Quit to title",X)])]);else if(z==="ended"){const ie=Math.max(0,Math.floor(Je.snapshot().score||0)),ue=ye=>ye.toLocaleString("en-US");Q=be("div",{class:`toki-panel toki-ended ${_e?"toki-won":"toki-lost"}`},[be("p",{class:"toki-tagline",text:_e?"Run complete":"Run over"}),be("h2",{text:Nn(De.title)||(_e?"You made it":"Not this time")}),De.reason?be("p",{class:"toki-briefing",text:Nn(De.reason)}):null,be("div",{class:"toki-scoreline"},[be("div",{class:"toki-score"},[be("span",{class:"toki-label",text:"Score"}),be("strong",{text:ue(ie)})]),be("div",{class:"toki-score toki-best"},[be("span",{class:"toki-label",text:De.newBest?"New best":"Best"}),be("strong",{text:ue(Math.max(r,ie))})])]),De.results.length?be("dl",{class:"toki-results"},De.results.flatMap(ye=>[be("dt",{text:Nn(ye.label)}),be("dd",{text:Nn(ye.value)})])):null,be("div",{class:"toki-row"},[Me("toki-again","Play again",lt,!0),!_e&&Vg&&Je.resume&&wn.hasContinue()?Me("toki-continue","Continue",()=>wn.offerContinue()):null,R(),Me("toki-title","Title",X)])])}else if(z==="settings")Q=be("div",{class:"toki-panel"},[be("h2",{text:"Settings"}),P("Volume",0,1,.05,n.volume,ie=>{n.volume=ie,O.gain.value=ie}),P("Look sensitivity",.2,3,.1,n.sensitivity,ie=>{n.sensitivity=ie}),T("Invert look up and down",n.invertY,ie=>{n.invertY=ie}),Ve("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,ie=>{n.quality=ie,S.shadowMap.enabled=ie!=="low",C=1,L=!1,A=0,D(),s()}),T("Reduce motion",n.reducedMotion,ie=>{n.reducedMotion=ie}),be("div",{class:"toki-row"},[Me("toki-back","Back",()=>V(mt),!0)])]);else{const ie=[["Move",Bg[0][1],"Left stick"],["Look",Bg[1][1],"Right stick"],...Ke.map(ue=>[t.actions[ue],Hg[ue].keyboard,Hg[ue].controller]),["Pause","Esc or P","Start"]];Q=be("div",{class:"toki-panel"},[be("h2",{text:"Controls"}),be("table",{class:"toki-table"},[be("thead",{},[be("tr",{},[be("th",{text:""}),be("th",{text:"Keyboard and mouse"}),be("th",{text:"Controller"})])]),be("tbody",{},ie.map(([ue,ye,fe])=>be("tr",{},[be("th",{text:ue}),be("td",{text:ye}),be("td",{text:fe})])))]),be("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),be("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),be("div",{class:"toki-row"},[Me("toki-back","Back",()=>V(mt),!0)])])}E.replaceChildren(Q),E.scrollTop=0,st(Q.querySelector(".toki-primary"))}const k=()=>{var ie;const z=e.clientWidth||1,Q=e.clientHeight||1;D(),S.setSize(z,Q,!1),Je.camera.aspect=z/Q,Je.camera.updateProjectionMatrix(),h.width=z,h.height=Q,ne=null,ae=!0,(ie=Je.resize)==null||ie.call(Je,z,Q)};new ResizeObserver(k).observe(e),k();const re=new Y,oe=new Y,I=[];let K=performance.now(),le=0,N=0;const ee=z=>{var Se;const Q=(z-K)/1e3;K=z;const ie=Math.min(Math.max(Q,0),1/20);if(N+=1,ae){ae=!1;const Ye=de.layout();for(const ze of we)ze(Ye)}me==="playing"?(Xe.beginFrame(ie),Je.update(ie,Xe),Ot+=1,St+=ie):(me==="title"||me==="ended")&&((Se=Je.idle)==null||Se.call(Je,ie)),S.info.reset(),Je.render?Je.render(S):S.render(Je.scene,Je.camera);const ue=Q>.25;me!=="paused"&&!ue&&(I.push(Q),I.length>90&&I.shift());const ye=I.reduce((Ye,ze)=>Ye+ze,0)/Math.max(1,I.length),fe=ye>0?1/ye:0;if(N%6===0&&F.state==="running"){$.getFloatTimeDomainData(H);let Ye=0;for(let ze=0;ze<H.length;ze+=1)Ye+=H[ze]*H[ze];U=Math.max(U,Math.sqrt(Ye/H.length))}if(ue)le=0;else if(me!=="paused"&&I.length>=45&&!L){if(A>0)fe<A*1.1&&(L=!0,C=1,D(),I.length=0),A=0,le=0;else if(le=fe<50?le+Q:0,le>1.5&&C>.5){const Ye=C===1;Ye&&(A=fe),C=Math.max(.5,C*(Ye?.7:.85)),D(),le=0,I.length=0}}const Re=Je.snapshot();Je.camera.getWorldPosition(oe),Je.camera.getWorldDirection(re);const We={phase:me,score:Math.max(0,Math.floor(Re.score||0)),progress:Math.min(1,Math.max(0,Re.progress||0)),health:Math.min(1,Math.max(0,Re.health??1)),stats:Re.stats||{},tick:Ot,runSeconds:St,fps:fe,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,audioPeak:U,camera:[oe.x,oe.y,oe.z],yaw:Math.atan2(re.x,re.z),pitch:Math.asin(Math.max(-1,Math.min(1,re.y))),device:Xe.device};wn.report(We),N===2&&wn.ready(),window.requestAnimationFrame(ee)};V("title"),window.requestAnimationFrame(ee)}function G2(){const t=va.useRef(null),e=va.useRef(!1);return va.useEffect(()=>{e.current||!t.current||(e.current=!0,H2(D2,t.current))},[]),tv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}sx(document.getElementById("root")).render(tv.jsx(G2,{}));
