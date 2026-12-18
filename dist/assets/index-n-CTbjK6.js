(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Dg={exports:{}},ic={},Ig={exports:{}},et={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bo=Symbol.for("react.element"),Xx=Symbol.for("react.portal"),Yx=Symbol.for("react.fragment"),qx=Symbol.for("react.strict_mode"),$x=Symbol.for("react.profiler"),Kx=Symbol.for("react.provider"),Zx=Symbol.for("react.context"),Qx=Symbol.for("react.forward_ref"),Jx=Symbol.for("react.suspense"),jx=Symbol.for("react.memo"),eS=Symbol.for("react.lazy"),am=Symbol.iterator;function tS(t){return t===null||typeof t!="object"?null:(t=am&&t[am]||t["@@iterator"],typeof t=="function"?t:null)}var Ng={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ug=Object.assign,Fg={};function Sa(t,e,n){this.props=t,this.context=e,this.refs=Fg,this.updater=n||Ng}Sa.prototype.isReactComponent={};Sa.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Sa.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Og(){}Og.prototype=Sa.prototype;function Th(t,e,n){this.props=t,this.context=e,this.refs=Fg,this.updater=n||Ng}var Ah=Th.prototype=new Og;Ah.constructor=Th;Ug(Ah,Sa.prototype);Ah.isPureReactComponent=!0;var om=Array.isArray,zg=Object.prototype.hasOwnProperty,bh={current:null},Bg={key:!0,ref:!0,__self:!0,__source:!0};function kg(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)zg.call(e,i)&&!Bg.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Bo,type:t,key:s,ref:a,props:r,_owner:bh.current}}function nS(t,e){return{$$typeof:Bo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Rh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Bo}function iS(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var lm=/\/+/g;function wc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?iS(""+t.key):e.toString(36)}function ql(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Bo:case Xx:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+wc(a,0):i,om(r)?(n="",t!=null&&(n=t.replace(lm,"$&/")+"/"),ql(r,e,n,"",function(u){return u})):r!=null&&(Rh(r)&&(r=nS(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(lm,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",om(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+wc(s,o);a+=ql(s,e,n,l,r)}else if(l=tS(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+wc(s,o++),a+=ql(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function qo(t,e,n){if(t==null)return t;var i=[],r=0;return ql(t,i,"","",function(s){return e.call(n,s,r++)}),i}function rS(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Dn={current:null},$l={transition:null},sS={ReactCurrentDispatcher:Dn,ReactCurrentBatchConfig:$l,ReactCurrentOwner:bh};function Hg(){throw Error("act(...) is not supported in production builds of React.")}et.Children={map:qo,forEach:function(t,e,n){qo(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return qo(t,function(){e++}),e},toArray:function(t){return qo(t,function(e){return e})||[]},only:function(t){if(!Rh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};et.Component=Sa;et.Fragment=Yx;et.Profiler=$x;et.PureComponent=Th;et.StrictMode=qx;et.Suspense=Jx;et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=sS;et.act=Hg;et.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Ug({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=bh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)zg.call(e,l)&&!Bg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:Bo,type:t.type,key:r,ref:s,props:i,_owner:a}};et.createContext=function(t){return t={$$typeof:Zx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Kx,_context:t},t.Consumer=t};et.createElement=kg;et.createFactory=function(t){var e=kg.bind(null,t);return e.type=t,e};et.createRef=function(){return{current:null}};et.forwardRef=function(t){return{$$typeof:Qx,render:t}};et.isValidElement=Rh;et.lazy=function(t){return{$$typeof:eS,_payload:{_status:-1,_result:t},_init:rS}};et.memo=function(t,e){return{$$typeof:jx,type:t,compare:e===void 0?null:e}};et.startTransition=function(t){var e=$l.transition;$l.transition={};try{t()}finally{$l.transition=e}};et.unstable_act=Hg;et.useCallback=function(t,e){return Dn.current.useCallback(t,e)};et.useContext=function(t){return Dn.current.useContext(t)};et.useDebugValue=function(){};et.useDeferredValue=function(t){return Dn.current.useDeferredValue(t)};et.useEffect=function(t,e){return Dn.current.useEffect(t,e)};et.useId=function(){return Dn.current.useId()};et.useImperativeHandle=function(t,e,n){return Dn.current.useImperativeHandle(t,e,n)};et.useInsertionEffect=function(t,e){return Dn.current.useInsertionEffect(t,e)};et.useLayoutEffect=function(t,e){return Dn.current.useLayoutEffect(t,e)};et.useMemo=function(t,e){return Dn.current.useMemo(t,e)};et.useReducer=function(t,e,n){return Dn.current.useReducer(t,e,n)};et.useRef=function(t){return Dn.current.useRef(t)};et.useState=function(t){return Dn.current.useState(t)};et.useSyncExternalStore=function(t,e,n){return Dn.current.useSyncExternalStore(t,e,n)};et.useTransition=function(){return Dn.current.useTransition()};et.version="18.3.1";Ig.exports=et;var no=Ig.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var aS=no,oS=Symbol.for("react.element"),lS=Symbol.for("react.fragment"),uS=Object.prototype.hasOwnProperty,cS=aS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,fS={key:!0,ref:!0,__self:!0,__source:!0};function Gg(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)uS.call(e,i)&&!fS.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:oS,type:t,key:s,ref:a,props:r,_owner:cS.current}}ic.Fragment=lS;ic.jsx=Gg;ic.jsxs=Gg;Dg.exports=ic;var Vg=Dg.exports;const dS="arcade-sdk",hS="arcade-host",Wg=2,Uf=/^[a-z][a-z0-9-]{1,23}$/,Xg=4096;let Kl={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},um=!1,Ff=new Set,Of="",zf=null,io=!1,Bf=null,$a=!1,Zl="",Ka=null;function Kr(t){window.parent!==window&&window.parent.postMessage({ns:dS,v:Wg,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==hS||e.v!==Wg||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Ff=new Set(e.owned.filter(n=>typeof n=="string"&&Uf.test(n))),typeof e.saved=="string"&&e.saved.length<=Xg&&(Of=e.saved),$a=e.store===!0,Zl=typeof e.coin=="string"&&Uf.test(e.coin)?e.coin:"",Ka==null||Ka(),Ka=null):e.type==="continue"&&io&&zf?(io=!1,zf()):e.type==="pause"&&Bf&&Bf())});function pS(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);Ka=()=>{window.clearTimeout(n),e()},Kr({type:"hello"})})}const hn={ready(){um||(um=!0,Kr({type:"ready"}))},gameplayStart(){io=!1,Kr({type:"gameplayStart"})},gameOver(t,e){io=!e,Kr({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){Kl=t},owns(t){return Ff.has(t)},setOwnedForPreview(t){Ff=new Set(t.filter(e=>Uf.test(e)))},onContinue(t){zf=t},onPause(t){Bf=t},hasStore(){return $a},hasContinue(){return $a&&Zl!==""},openStore(){$a&&Kr({type:"store"})},offerContinue(){$a&&Zl&&io&&Kr({type:"store",item:Zl})},loadSaved(){return Of},save(t){t.length>Xg||(Of=t,Kr({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Kl,stats:{...Kl.stats},camera:[...Kl.camera]}),writable:!1,configurable:!1});var Yg={exports:{}},ii={},qg={exports:{}},$g={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(Y,H){var J=Y.length;Y.push(H);e:for(;0<J;){var j=J-1>>>1,ce=Y[j];if(0<r(ce,H))Y[j]=H,Y[J]=ce,J=j;else break e}}function n(Y){return Y.length===0?null:Y[0]}function i(Y){if(Y.length===0)return null;var H=Y[0],J=Y.pop();if(J!==H){Y[0]=J;e:for(var j=0,ce=Y.length,ge=ce>>>1;j<ge;){var te=2*(j+1)-1,fe=Y[te],de=te+1,he=Y[de];if(0>r(fe,J))de<ce&&0>r(he,fe)?(Y[j]=he,Y[de]=J,j=de):(Y[j]=fe,Y[te]=J,j=te);else if(de<ce&&0>r(he,J))Y[j]=he,Y[de]=J,j=de;else break e}}return H}function r(Y,H){var J=Y.sortIndex-H.sortIndex;return J!==0?J:Y.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],u=[],c=1,h=null,d=3,m=!1,_=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(Y){for(var H=n(u);H!==null;){if(H.callback===null)i(u);else if(H.startTime<=Y)i(u),H.sortIndex=H.expirationTime,e(l,H);else break;H=n(u)}}function S(Y){if(M=!1,x(Y),!_)if(n(l)!==null)_=!0,B(E);else{var H=n(u);H!==null&&O(S,H.startTime-Y)}}function E(Y,H){_=!1,M&&(M=!1,f(y),y=-1),m=!0;var J=d;try{for(x(H),h=n(l);h!==null&&(!(h.expirationTime>H)||Y&&!P());){var j=h.callback;if(typeof j=="function"){h.callback=null,d=h.priorityLevel;var ce=j(h.expirationTime<=H);H=t.unstable_now(),typeof ce=="function"?h.callback=ce:h===n(l)&&i(l),x(H)}else i(l);h=n(l)}if(h!==null)var ge=!0;else{var te=n(u);te!==null&&O(S,te.startTime-H),ge=!1}return ge}finally{h=null,d=J,m=!1}}var w=!1,g=null,y=-1,L=5,b=-1;function P(){return!(t.unstable_now()-b<L)}function N(){if(g!==null){var Y=t.unstable_now();b=Y;var H=!0;try{H=g(!0,Y)}finally{H?G():(w=!1,g=null)}}else w=!1}var G;if(typeof p=="function")G=function(){p(N)};else if(typeof MessageChannel<"u"){var F=new MessageChannel,ee=F.port2;F.port1.onmessage=N,G=function(){ee.postMessage(null)}}else G=function(){v(N,0)};function B(Y){g=Y,w||(w=!0,G())}function O(Y,H){y=v(function(){Y(t.unstable_now())},H)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(Y){Y.callback=null},t.unstable_continueExecution=function(){_||m||(_=!0,B(E))},t.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):L=0<Y?Math.floor(1e3/Y):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(Y){switch(d){case 1:case 2:case 3:var H=3;break;default:H=d}var J=d;d=H;try{return Y()}finally{d=J}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(Y,H){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var J=d;d=Y;try{return H()}finally{d=J}},t.unstable_scheduleCallback=function(Y,H,J){var j=t.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?j+J:j):J=j,Y){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=J+ce,Y={id:c++,callback:H,priorityLevel:Y,startTime:J,expirationTime:ce,sortIndex:-1},J>j?(Y.sortIndex=J,e(u,Y),n(l)===null&&Y===n(u)&&(M?(f(y),y=-1):M=!0,O(S,J-j))):(Y.sortIndex=ce,e(l,Y),_||m||(_=!0,B(E))),Y},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(Y){var H=d;return function(){var J=d;d=H;try{return Y.apply(this,arguments)}finally{d=J}}}})($g);qg.exports=$g;var mS=qg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gS=no,ni=mS;function pe(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Kg=new Set,go={};function ps(t,e){aa(t,e),aa(t+"Capture",e)}function aa(t,e){for(go[t]=e,t=0;t<e.length;t++)Kg.add(e[t])}var er=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),kf=Object.prototype.hasOwnProperty,vS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,cm={},fm={};function _S(t){return kf.call(fm,t)?!0:kf.call(cm,t)?!1:vS.test(t)?fm[t]=!0:(cm[t]=!0,!1)}function xS(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function SS(t,e,n,i){if(e===null||typeof e>"u"||xS(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function In(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var cn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){cn[t]=new In(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];cn[e]=new In(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){cn[t]=new In(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){cn[t]=new In(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){cn[t]=new In(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){cn[t]=new In(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){cn[t]=new In(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){cn[t]=new In(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){cn[t]=new In(t,5,!1,t.toLowerCase(),null,!1,!1)});var Ch=/[\-:]([a-z])/g;function Ph(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Ch,Ph);cn[e]=new In(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Ch,Ph);cn[e]=new In(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Ch,Ph);cn[e]=new In(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){cn[t]=new In(t,1,!1,t.toLowerCase(),null,!1,!1)});cn.xlinkHref=new In("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){cn[t]=new In(t,1,!1,t.toLowerCase(),null,!0,!0)});function Lh(t,e,n,i){var r=cn.hasOwnProperty(e)?cn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(SS(e,n,r,i)&&(n=null),i||r===null?_S(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var rr=gS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,$o=Symbol.for("react.element"),ks=Symbol.for("react.portal"),Hs=Symbol.for("react.fragment"),Dh=Symbol.for("react.strict_mode"),Hf=Symbol.for("react.profiler"),Zg=Symbol.for("react.provider"),Qg=Symbol.for("react.context"),Ih=Symbol.for("react.forward_ref"),Gf=Symbol.for("react.suspense"),Vf=Symbol.for("react.suspense_list"),Nh=Symbol.for("react.memo"),pr=Symbol.for("react.lazy"),Jg=Symbol.for("react.offscreen"),dm=Symbol.iterator;function Aa(t){return t===null||typeof t!="object"?null:(t=dm&&t[dm]||t["@@iterator"],typeof t=="function"?t:null)}var zt=Object.assign,Tc;function Za(t){if(Tc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Tc=e&&e[1]||""}return`
`+Tc+t}var Ac=!1;function bc(t,e){if(!t||Ac)return"";Ac=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{Ac=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Za(t):""}function yS(t){switch(t.tag){case 5:return Za(t.type);case 16:return Za("Lazy");case 13:return Za("Suspense");case 19:return Za("SuspenseList");case 0:case 2:case 15:return t=bc(t.type,!1),t;case 11:return t=bc(t.type.render,!1),t;case 1:return t=bc(t.type,!0),t;default:return""}}function Wf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Hs:return"Fragment";case ks:return"Portal";case Hf:return"Profiler";case Dh:return"StrictMode";case Gf:return"Suspense";case Vf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Qg:return(t.displayName||"Context")+".Consumer";case Zg:return(t._context.displayName||"Context")+".Provider";case Ih:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Nh:return e=t.displayName||null,e!==null?e:Wf(t.type)||"Memo";case pr:e=t._payload,t=t._init;try{return Wf(t(e))}catch{}}return null}function MS(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Wf(e);case 8:return e===Dh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Nr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function ES(t){var e=jg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ko(t){t._valueTracker||(t._valueTracker=ES(t))}function ev(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=jg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function vu(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Xf(t,e){var n=e.checked;return zt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function hm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Nr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function tv(t,e){e=e.checked,e!=null&&Lh(t,"checked",e,!1)}function Yf(t,e){tv(t,e);var n=Nr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?qf(t,e.type,n):e.hasOwnProperty("defaultValue")&&qf(t,e.type,Nr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function pm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function qf(t,e,n){(e!=="number"||vu(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Qa=Array.isArray;function js(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Nr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function $f(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(pe(91));return zt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function mm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(pe(92));if(Qa(n)){if(1<n.length)throw Error(pe(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Nr(n)}}function nv(t,e){var n=Nr(e.value),i=Nr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function gm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function iv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Kf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?iv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Zo,rv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Zo=Zo||document.createElement("div"),Zo.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Zo.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function vo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ro={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},wS=["Webkit","ms","Moz","O"];Object.keys(ro).forEach(function(t){wS.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ro[e]=ro[t]})});function sv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ro.hasOwnProperty(t)&&ro[t]?(""+e).trim():e+"px"}function av(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=sv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var TS=zt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Zf(t,e){if(e){if(TS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(pe(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(pe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(pe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(pe(62))}}function Qf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Jf=null;function Uh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var jf=null,ea=null,ta=null;function vm(t){if(t=Go(t)){if(typeof jf!="function")throw Error(pe(280));var e=t.stateNode;e&&(e=lc(e),jf(t.stateNode,t.type,e))}}function ov(t){ea?ta?ta.push(t):ta=[t]:ea=t}function lv(){if(ea){var t=ea,e=ta;if(ta=ea=null,vm(t),e)for(t=0;t<e.length;t++)vm(e[t])}}function uv(t,e){return t(e)}function cv(){}var Rc=!1;function fv(t,e,n){if(Rc)return t(e,n);Rc=!0;try{return uv(t,e,n)}finally{Rc=!1,(ea!==null||ta!==null)&&(cv(),lv())}}function _o(t,e){var n=t.stateNode;if(n===null)return null;var i=lc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(pe(231,e,typeof n));return n}var ed=!1;if(er)try{var ba={};Object.defineProperty(ba,"passive",{get:function(){ed=!0}}),window.addEventListener("test",ba,ba),window.removeEventListener("test",ba,ba)}catch{ed=!1}function AS(t,e,n,i,r,s,a,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(c){this.onError(c)}}var so=!1,_u=null,xu=!1,td=null,bS={onError:function(t){so=!0,_u=t}};function RS(t,e,n,i,r,s,a,o,l){so=!1,_u=null,AS.apply(bS,arguments)}function CS(t,e,n,i,r,s,a,o,l){if(RS.apply(this,arguments),so){if(so){var u=_u;so=!1,_u=null}else throw Error(pe(198));xu||(xu=!0,td=u)}}function ms(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function dv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function _m(t){if(ms(t)!==t)throw Error(pe(188))}function PS(t){var e=t.alternate;if(!e){if(e=ms(t),e===null)throw Error(pe(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return _m(r),t;if(s===i)return _m(r),e;s=s.sibling}throw Error(pe(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(pe(189))}}if(n.alternate!==i)throw Error(pe(190))}if(n.tag!==3)throw Error(pe(188));return n.stateNode.current===n?t:e}function hv(t){return t=PS(t),t!==null?pv(t):null}function pv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=pv(t);if(e!==null)return e;t=t.sibling}return null}var mv=ni.unstable_scheduleCallback,xm=ni.unstable_cancelCallback,LS=ni.unstable_shouldYield,DS=ni.unstable_requestPaint,kt=ni.unstable_now,IS=ni.unstable_getCurrentPriorityLevel,Fh=ni.unstable_ImmediatePriority,gv=ni.unstable_UserBlockingPriority,Su=ni.unstable_NormalPriority,NS=ni.unstable_LowPriority,vv=ni.unstable_IdlePriority,rc=null,Ui=null;function US(t){if(Ui&&typeof Ui.onCommitFiberRoot=="function")try{Ui.onCommitFiberRoot(rc,t,void 0,(t.current.flags&128)===128)}catch{}}var Ai=Math.clz32?Math.clz32:zS,FS=Math.log,OS=Math.LN2;function zS(t){return t>>>=0,t===0?32:31-(FS(t)/OS|0)|0}var Qo=64,Jo=4194304;function Ja(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function yu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=Ja(o):(s&=a,s!==0&&(i=Ja(s)))}else a=n&~r,a!==0?i=Ja(a):s!==0&&(i=Ja(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ai(e),r=1<<n,i|=t[n],e&=~r;return i}function BS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function kS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-Ai(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=BS(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function nd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function _v(){var t=Qo;return Qo<<=1,!(Qo&4194240)&&(Qo=64),t}function Cc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function ko(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ai(e),t[e]=n}function HS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ai(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Oh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ai(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var xt=0;function xv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Sv,zh,yv,Mv,Ev,id=!1,jo=[],Ar=null,br=null,Rr=null,xo=new Map,So=new Map,_r=[],GS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Sm(t,e){switch(t){case"focusin":case"focusout":Ar=null;break;case"dragenter":case"dragleave":br=null;break;case"mouseover":case"mouseout":Rr=null;break;case"pointerover":case"pointerout":xo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":So.delete(e.pointerId)}}function Ra(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Go(e),e!==null&&zh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function VS(t,e,n,i,r){switch(e){case"focusin":return Ar=Ra(Ar,t,e,n,i,r),!0;case"dragenter":return br=Ra(br,t,e,n,i,r),!0;case"mouseover":return Rr=Ra(Rr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return xo.set(s,Ra(xo.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,So.set(s,Ra(So.get(s)||null,t,e,n,i,r)),!0}return!1}function wv(t){var e=Jr(t.target);if(e!==null){var n=ms(e);if(n!==null){if(e=n.tag,e===13){if(e=dv(n),e!==null){t.blockedOn=e,Ev(t.priority,function(){yv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ql(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=rd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Jf=i,n.target.dispatchEvent(i),Jf=null}else return e=Go(n),e!==null&&zh(e),t.blockedOn=n,!1;e.shift()}return!0}function ym(t,e,n){Ql(t)&&n.delete(e)}function WS(){id=!1,Ar!==null&&Ql(Ar)&&(Ar=null),br!==null&&Ql(br)&&(br=null),Rr!==null&&Ql(Rr)&&(Rr=null),xo.forEach(ym),So.forEach(ym)}function Ca(t,e){t.blockedOn===e&&(t.blockedOn=null,id||(id=!0,ni.unstable_scheduleCallback(ni.unstable_NormalPriority,WS)))}function yo(t){function e(r){return Ca(r,t)}if(0<jo.length){Ca(jo[0],t);for(var n=1;n<jo.length;n++){var i=jo[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Ar!==null&&Ca(Ar,t),br!==null&&Ca(br,t),Rr!==null&&Ca(Rr,t),xo.forEach(e),So.forEach(e),n=0;n<_r.length;n++)i=_r[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<_r.length&&(n=_r[0],n.blockedOn===null);)wv(n),n.blockedOn===null&&_r.shift()}var na=rr.ReactCurrentBatchConfig,Mu=!0;function XS(t,e,n,i){var r=xt,s=na.transition;na.transition=null;try{xt=1,Bh(t,e,n,i)}finally{xt=r,na.transition=s}}function YS(t,e,n,i){var r=xt,s=na.transition;na.transition=null;try{xt=4,Bh(t,e,n,i)}finally{xt=r,na.transition=s}}function Bh(t,e,n,i){if(Mu){var r=rd(t,e,n,i);if(r===null)Bc(t,e,i,Eu,n),Sm(t,i);else if(VS(r,t,e,n,i))i.stopPropagation();else if(Sm(t,i),e&4&&-1<GS.indexOf(t)){for(;r!==null;){var s=Go(r);if(s!==null&&Sv(s),s=rd(t,e,n,i),s===null&&Bc(t,e,i,Eu,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Bc(t,e,i,null,n)}}var Eu=null;function rd(t,e,n,i){if(Eu=null,t=Uh(i),t=Jr(t),t!==null)if(e=ms(t),e===null)t=null;else if(n=e.tag,n===13){if(t=dv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Eu=t,null}function Tv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(IS()){case Fh:return 1;case gv:return 4;case Su:case NS:return 16;case vv:return 536870912;default:return 16}default:return 16}}var yr=null,kh=null,Jl=null;function Av(){if(Jl)return Jl;var t,e=kh,n=e.length,i,r="value"in yr?yr.value:yr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return Jl=r.slice(t,1<i?1-i:void 0)}function jl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function el(){return!0}function Mm(){return!1}function ri(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?el:Mm,this.isPropagationStopped=Mm,this}return zt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=el)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=el)},persist:function(){},isPersistent:el}),e}var ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Hh=ri(ya),Ho=zt({},ya,{view:0,detail:0}),qS=ri(Ho),Pc,Lc,Pa,sc=zt({},Ho,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Pa&&(Pa&&t.type==="mousemove"?(Pc=t.screenX-Pa.screenX,Lc=t.screenY-Pa.screenY):Lc=Pc=0,Pa=t),Pc)},movementY:function(t){return"movementY"in t?t.movementY:Lc}}),Em=ri(sc),$S=zt({},sc,{dataTransfer:0}),KS=ri($S),ZS=zt({},Ho,{relatedTarget:0}),Dc=ri(ZS),QS=zt({},ya,{animationName:0,elapsedTime:0,pseudoElement:0}),JS=ri(QS),jS=zt({},ya,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),ey=ri(jS),ty=zt({},ya,{data:0}),wm=ri(ty),ny={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},iy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ry={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function sy(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=ry[t])?!!e[t]:!1}function Gh(){return sy}var ay=zt({},Ho,{key:function(t){if(t.key){var e=ny[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=jl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?iy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gh,charCode:function(t){return t.type==="keypress"?jl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?jl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),oy=ri(ay),ly=zt({},sc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Tm=ri(ly),uy=zt({},Ho,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gh}),cy=ri(uy),fy=zt({},ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),dy=ri(fy),hy=zt({},sc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),py=ri(hy),my=[9,13,27,32],Vh=er&&"CompositionEvent"in window,ao=null;er&&"documentMode"in document&&(ao=document.documentMode);var gy=er&&"TextEvent"in window&&!ao,bv=er&&(!Vh||ao&&8<ao&&11>=ao),Am=" ",bm=!1;function Rv(t,e){switch(t){case"keyup":return my.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Gs=!1;function vy(t,e){switch(t){case"compositionend":return Cv(e);case"keypress":return e.which!==32?null:(bm=!0,Am);case"textInput":return t=e.data,t===Am&&bm?null:t;default:return null}}function _y(t,e){if(Gs)return t==="compositionend"||!Vh&&Rv(t,e)?(t=Av(),Jl=kh=yr=null,Gs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return bv&&e.locale!=="ko"?null:e.data;default:return null}}var xy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!xy[t.type]:e==="textarea"}function Pv(t,e,n,i){ov(i),e=wu(e,"onChange"),0<e.length&&(n=new Hh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var oo=null,Mo=null;function Sy(t){Hv(t,0)}function ac(t){var e=Xs(t);if(ev(e))return t}function yy(t,e){if(t==="change")return e}var Lv=!1;if(er){var Ic;if(er){var Nc="oninput"in document;if(!Nc){var Cm=document.createElement("div");Cm.setAttribute("oninput","return;"),Nc=typeof Cm.oninput=="function"}Ic=Nc}else Ic=!1;Lv=Ic&&(!document.documentMode||9<document.documentMode)}function Pm(){oo&&(oo.detachEvent("onpropertychange",Dv),Mo=oo=null)}function Dv(t){if(t.propertyName==="value"&&ac(Mo)){var e=[];Pv(e,Mo,t,Uh(t)),fv(Sy,e)}}function My(t,e,n){t==="focusin"?(Pm(),oo=e,Mo=n,oo.attachEvent("onpropertychange",Dv)):t==="focusout"&&Pm()}function Ey(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ac(Mo)}function wy(t,e){if(t==="click")return ac(e)}function Ty(t,e){if(t==="input"||t==="change")return ac(e)}function Ay(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ri=typeof Object.is=="function"?Object.is:Ay;function Eo(t,e){if(Ri(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!kf.call(e,r)||!Ri(t[r],e[r]))return!1}return!0}function Lm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Dm(t,e){var n=Lm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Lm(n)}}function Iv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Iv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Nv(){for(var t=window,e=vu();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=vu(t.document)}return e}function Wh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function by(t){var e=Nv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Iv(n.ownerDocument.documentElement,n)){if(i!==null&&Wh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Dm(n,s);var a=Dm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Ry=er&&"documentMode"in document&&11>=document.documentMode,Vs=null,sd=null,lo=null,ad=!1;function Im(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ad||Vs==null||Vs!==vu(i)||(i=Vs,"selectionStart"in i&&Wh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),lo&&Eo(lo,i)||(lo=i,i=wu(sd,"onSelect"),0<i.length&&(e=new Hh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Vs)))}function tl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ws={animationend:tl("Animation","AnimationEnd"),animationiteration:tl("Animation","AnimationIteration"),animationstart:tl("Animation","AnimationStart"),transitionend:tl("Transition","TransitionEnd")},Uc={},Uv={};er&&(Uv=document.createElement("div").style,"AnimationEvent"in window||(delete Ws.animationend.animation,delete Ws.animationiteration.animation,delete Ws.animationstart.animation),"TransitionEvent"in window||delete Ws.transitionend.transition);function oc(t){if(Uc[t])return Uc[t];if(!Ws[t])return t;var e=Ws[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Uv)return Uc[t]=e[n];return t}var Fv=oc("animationend"),Ov=oc("animationiteration"),zv=oc("animationstart"),Bv=oc("transitionend"),kv=new Map,Nm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function zr(t,e){kv.set(t,e),ps(e,[t])}for(var Fc=0;Fc<Nm.length;Fc++){var Oc=Nm[Fc],Cy=Oc.toLowerCase(),Py=Oc[0].toUpperCase()+Oc.slice(1);zr(Cy,"on"+Py)}zr(Fv,"onAnimationEnd");zr(Ov,"onAnimationIteration");zr(zv,"onAnimationStart");zr("dblclick","onDoubleClick");zr("focusin","onFocus");zr("focusout","onBlur");zr(Bv,"onTransitionEnd");aa("onMouseEnter",["mouseout","mouseover"]);aa("onMouseLeave",["mouseout","mouseover"]);aa("onPointerEnter",["pointerout","pointerover"]);aa("onPointerLeave",["pointerout","pointerover"]);ps("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ps("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ps("onBeforeInput",["compositionend","keypress","textInput","paste"]);ps("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ps("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ps("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ja="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ly=new Set("cancel close invalid load scroll toggle".split(" ").concat(ja));function Um(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,CS(i,e,void 0,t),t.currentTarget=null}function Hv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;Um(r,o,u),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;Um(r,o,u),s=l}}}if(xu)throw t=td,xu=!1,td=null,t}function bt(t,e){var n=e[fd];n===void 0&&(n=e[fd]=new Set);var i=t+"__bubble";n.has(i)||(Gv(e,t,2,!1),n.add(i))}function zc(t,e,n){var i=0;e&&(i|=4),Gv(n,t,i,e)}var nl="_reactListening"+Math.random().toString(36).slice(2);function wo(t){if(!t[nl]){t[nl]=!0,Kg.forEach(function(n){n!=="selectionchange"&&(Ly.has(n)||zc(n,!1,t),zc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[nl]||(e[nl]=!0,zc("selectionchange",!1,e))}}function Gv(t,e,n,i){switch(Tv(e)){case 1:var r=XS;break;case 4:r=YS;break;default:r=Bh}n=r.bind(null,e,n,t),r=void 0,!ed||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Bc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Jr(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}fv(function(){var u=s,c=Uh(n),h=[];e:{var d=kv.get(t);if(d!==void 0){var m=Hh,_=t;switch(t){case"keypress":if(jl(n)===0)break e;case"keydown":case"keyup":m=oy;break;case"focusin":_="focus",m=Dc;break;case"focusout":_="blur",m=Dc;break;case"beforeblur":case"afterblur":m=Dc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Em;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=KS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=cy;break;case Fv:case Ov:case zv:m=JS;break;case Bv:m=dy;break;case"scroll":m=qS;break;case"wheel":m=py;break;case"copy":case"cut":case"paste":m=ey;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Tm}var M=(e&4)!==0,v=!M&&t==="scroll",f=M?d!==null?d+"Capture":null:d;M=[];for(var p=u,x;p!==null;){x=p;var S=x.stateNode;if(x.tag===5&&S!==null&&(x=S,f!==null&&(S=_o(p,f),S!=null&&M.push(To(p,S,x)))),v)break;p=p.return}0<M.length&&(d=new m(d,_,null,n,c),h.push({event:d,listeners:M}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",d&&n!==Jf&&(_=n.relatedTarget||n.fromElement)&&(Jr(_)||_[tr]))break e;if((m||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,m?(_=n.relatedTarget||n.toElement,m=u,_=_?Jr(_):null,_!==null&&(v=ms(_),_!==v||_.tag!==5&&_.tag!==6)&&(_=null)):(m=null,_=u),m!==_)){if(M=Em,S="onMouseLeave",f="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(M=Tm,S="onPointerLeave",f="onPointerEnter",p="pointer"),v=m==null?d:Xs(m),x=_==null?d:Xs(_),d=new M(S,p+"leave",m,n,c),d.target=v,d.relatedTarget=x,S=null,Jr(c)===u&&(M=new M(f,p+"enter",_,n,c),M.target=x,M.relatedTarget=v,S=M),v=S,m&&_)t:{for(M=m,f=_,p=0,x=M;x;x=Ss(x))p++;for(x=0,S=f;S;S=Ss(S))x++;for(;0<p-x;)M=Ss(M),p--;for(;0<x-p;)f=Ss(f),x--;for(;p--;){if(M===f||f!==null&&M===f.alternate)break t;M=Ss(M),f=Ss(f)}M=null}else M=null;m!==null&&Fm(h,d,m,M,!1),_!==null&&v!==null&&Fm(h,v,_,M,!0)}}e:{if(d=u?Xs(u):window,m=d.nodeName&&d.nodeName.toLowerCase(),m==="select"||m==="input"&&d.type==="file")var E=yy;else if(Rm(d))if(Lv)E=Ty;else{E=Ey;var w=My}else(m=d.nodeName)&&m.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(E=wy);if(E&&(E=E(t,u))){Pv(h,E,n,c);break e}w&&w(t,d,u),t==="focusout"&&(w=d._wrapperState)&&w.controlled&&d.type==="number"&&qf(d,"number",d.value)}switch(w=u?Xs(u):window,t){case"focusin":(Rm(w)||w.contentEditable==="true")&&(Vs=w,sd=u,lo=null);break;case"focusout":lo=sd=Vs=null;break;case"mousedown":ad=!0;break;case"contextmenu":case"mouseup":case"dragend":ad=!1,Im(h,n,c);break;case"selectionchange":if(Ry)break;case"keydown":case"keyup":Im(h,n,c)}var g;if(Vh)e:{switch(t){case"compositionstart":var y="onCompositionStart";break e;case"compositionend":y="onCompositionEnd";break e;case"compositionupdate":y="onCompositionUpdate";break e}y=void 0}else Gs?Rv(t,n)&&(y="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(y="onCompositionStart");y&&(bv&&n.locale!=="ko"&&(Gs||y!=="onCompositionStart"?y==="onCompositionEnd"&&Gs&&(g=Av()):(yr=c,kh="value"in yr?yr.value:yr.textContent,Gs=!0)),w=wu(u,y),0<w.length&&(y=new wm(y,t,null,n,c),h.push({event:y,listeners:w}),g?y.data=g:(g=Cv(n),g!==null&&(y.data=g)))),(g=gy?vy(t,n):_y(t,n))&&(u=wu(u,"onBeforeInput"),0<u.length&&(c=new wm("onBeforeInput","beforeinput",null,n,c),h.push({event:c,listeners:u}),c.data=g))}Hv(h,e)})}function To(t,e,n){return{instance:t,listener:e,currentTarget:n}}function wu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=_o(t,n),s!=null&&i.unshift(To(t,s,r)),s=_o(t,e),s!=null&&i.push(To(t,s,r))),t=t.return}return i}function Ss(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Fm(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,r?(l=_o(n,s),l!=null&&a.unshift(To(n,l,o))):r||(l=_o(n,s),l!=null&&a.push(To(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var Dy=/\r\n?/g,Iy=/\u0000|\uFFFD/g;function Om(t){return(typeof t=="string"?t:""+t).replace(Dy,`
`).replace(Iy,"")}function il(t,e,n){if(e=Om(e),Om(t)!==e&&n)throw Error(pe(425))}function Tu(){}var od=null,ld=null;function ud(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var cd=typeof setTimeout=="function"?setTimeout:void 0,Ny=typeof clearTimeout=="function"?clearTimeout:void 0,zm=typeof Promise=="function"?Promise:void 0,Uy=typeof queueMicrotask=="function"?queueMicrotask:typeof zm<"u"?function(t){return zm.resolve(null).then(t).catch(Fy)}:cd;function Fy(t){setTimeout(function(){throw t})}function kc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),yo(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);yo(e)}function Cr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Bm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Ma=Math.random().toString(36).slice(2),Ni="__reactFiber$"+Ma,Ao="__reactProps$"+Ma,tr="__reactContainer$"+Ma,fd="__reactEvents$"+Ma,Oy="__reactListeners$"+Ma,zy="__reactHandles$"+Ma;function Jr(t){var e=t[Ni];if(e)return e;for(var n=t.parentNode;n;){if(e=n[tr]||n[Ni]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Bm(t);t!==null;){if(n=t[Ni])return n;t=Bm(t)}return e}t=n,n=t.parentNode}return null}function Go(t){return t=t[Ni]||t[tr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Xs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(pe(33))}function lc(t){return t[Ao]||null}var dd=[],Ys=-1;function Br(t){return{current:t}}function Rt(t){0>Ys||(t.current=dd[Ys],dd[Ys]=null,Ys--)}function Tt(t,e){Ys++,dd[Ys]=t.current,t.current=e}var Ur={},yn=Br(Ur),kn=Br(!1),ss=Ur;function oa(t,e){var n=t.type.contextTypes;if(!n)return Ur;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Hn(t){return t=t.childContextTypes,t!=null}function Au(){Rt(kn),Rt(yn)}function km(t,e,n){if(yn.current!==Ur)throw Error(pe(168));Tt(yn,e),Tt(kn,n)}function Vv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(pe(108,MS(t)||"Unknown",r));return zt({},n,i)}function bu(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Ur,ss=yn.current,Tt(yn,t),Tt(kn,kn.current),!0}function Hm(t,e,n){var i=t.stateNode;if(!i)throw Error(pe(169));n?(t=Vv(t,e,ss),i.__reactInternalMemoizedMergedChildContext=t,Rt(kn),Rt(yn),Tt(yn,t)):Rt(kn),Tt(kn,n)}var Yi=null,uc=!1,Hc=!1;function Wv(t){Yi===null?Yi=[t]:Yi.push(t)}function By(t){uc=!0,Wv(t)}function kr(){if(!Hc&&Yi!==null){Hc=!0;var t=0,e=xt;try{var n=Yi;for(xt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Yi=null,uc=!1}catch(r){throw Yi!==null&&(Yi=Yi.slice(t+1)),mv(Fh,kr),r}finally{xt=e,Hc=!1}}return null}var qs=[],$s=0,Ru=null,Cu=0,ai=[],oi=0,as=null,qi=1,$i="";function Zr(t,e){qs[$s++]=Cu,qs[$s++]=Ru,Ru=t,Cu=e}function Xv(t,e,n){ai[oi++]=qi,ai[oi++]=$i,ai[oi++]=as,as=t;var i=qi;t=$i;var r=32-Ai(i)-1;i&=~(1<<r),n+=1;var s=32-Ai(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,qi=1<<32-Ai(e)+r|n<<r|i,$i=s+t}else qi=1<<s|n<<r|i,$i=t}function Xh(t){t.return!==null&&(Zr(t,1),Xv(t,1,0))}function Yh(t){for(;t===Ru;)Ru=qs[--$s],qs[$s]=null,Cu=qs[--$s],qs[$s]=null;for(;t===as;)as=ai[--oi],ai[oi]=null,$i=ai[--oi],ai[oi]=null,qi=ai[--oi],ai[oi]=null}var ei=null,jn=null,Lt=!1,yi=null;function Yv(t,e){var n=ui(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Gm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,ei=t,jn=Cr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,ei=t,jn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=as!==null?{id:qi,overflow:$i}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ui(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,ei=t,jn=null,!0):!1;default:return!1}}function hd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function pd(t){if(Lt){var e=jn;if(e){var n=e;if(!Gm(t,e)){if(hd(t))throw Error(pe(418));e=Cr(n.nextSibling);var i=ei;e&&Gm(t,e)?Yv(i,n):(t.flags=t.flags&-4097|2,Lt=!1,ei=t)}}else{if(hd(t))throw Error(pe(418));t.flags=t.flags&-4097|2,Lt=!1,ei=t}}}function Vm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;ei=t}function rl(t){if(t!==ei)return!1;if(!Lt)return Vm(t),Lt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!ud(t.type,t.memoizedProps)),e&&(e=jn)){if(hd(t))throw qv(),Error(pe(418));for(;e;)Yv(t,e),e=Cr(e.nextSibling)}if(Vm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(pe(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){jn=Cr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}jn=null}}else jn=ei?Cr(t.stateNode.nextSibling):null;return!0}function qv(){for(var t=jn;t;)t=Cr(t.nextSibling)}function la(){jn=ei=null,Lt=!1}function qh(t){yi===null?yi=[t]:yi.push(t)}var ky=rr.ReactCurrentBatchConfig;function La(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(pe(309));var i=n.stateNode}if(!i)throw Error(pe(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(pe(284));if(!n._owner)throw Error(pe(290,t))}return t}function sl(t,e){throw t=Object.prototype.toString.call(e),Error(pe(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Wm(t){var e=t._init;return e(t._payload)}function $v(t){function e(f,p){if(t){var x=f.deletions;x===null?(f.deletions=[p],f.flags|=16):x.push(p)}}function n(f,p){if(!t)return null;for(;p!==null;)e(f,p),p=p.sibling;return null}function i(f,p){for(f=new Map;p!==null;)p.key!==null?f.set(p.key,p):f.set(p.index,p),p=p.sibling;return f}function r(f,p){return f=Ir(f,p),f.index=0,f.sibling=null,f}function s(f,p,x){return f.index=x,t?(x=f.alternate,x!==null?(x=x.index,x<p?(f.flags|=2,p):x):(f.flags|=2,p)):(f.flags|=1048576,p)}function a(f){return t&&f.alternate===null&&(f.flags|=2),f}function o(f,p,x,S){return p===null||p.tag!==6?(p=$c(x,f.mode,S),p.return=f,p):(p=r(p,x),p.return=f,p)}function l(f,p,x,S){var E=x.type;return E===Hs?c(f,p,x.props.children,S,x.key):p!==null&&(p.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===pr&&Wm(E)===p.type)?(S=r(p,x.props),S.ref=La(f,p,x),S.return=f,S):(S=au(x.type,x.key,x.props,null,f.mode,S),S.ref=La(f,p,x),S.return=f,S)}function u(f,p,x,S){return p===null||p.tag!==4||p.stateNode.containerInfo!==x.containerInfo||p.stateNode.implementation!==x.implementation?(p=Kc(x,f.mode,S),p.return=f,p):(p=r(p,x.children||[]),p.return=f,p)}function c(f,p,x,S,E){return p===null||p.tag!==7?(p=ns(x,f.mode,S,E),p.return=f,p):(p=r(p,x),p.return=f,p)}function h(f,p,x){if(typeof p=="string"&&p!==""||typeof p=="number")return p=$c(""+p,f.mode,x),p.return=f,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case $o:return x=au(p.type,p.key,p.props,null,f.mode,x),x.ref=La(f,null,p),x.return=f,x;case ks:return p=Kc(p,f.mode,x),p.return=f,p;case pr:var S=p._init;return h(f,S(p._payload),x)}if(Qa(p)||Aa(p))return p=ns(p,f.mode,x,null),p.return=f,p;sl(f,p)}return null}function d(f,p,x,S){var E=p!==null?p.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return E!==null?null:o(f,p,""+x,S);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case $o:return x.key===E?l(f,p,x,S):null;case ks:return x.key===E?u(f,p,x,S):null;case pr:return E=x._init,d(f,p,E(x._payload),S)}if(Qa(x)||Aa(x))return E!==null?null:c(f,p,x,S,null);sl(f,x)}return null}function m(f,p,x,S,E){if(typeof S=="string"&&S!==""||typeof S=="number")return f=f.get(x)||null,o(p,f,""+S,E);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case $o:return f=f.get(S.key===null?x:S.key)||null,l(p,f,S,E);case ks:return f=f.get(S.key===null?x:S.key)||null,u(p,f,S,E);case pr:var w=S._init;return m(f,p,x,w(S._payload),E)}if(Qa(S)||Aa(S))return f=f.get(x)||null,c(p,f,S,E,null);sl(p,S)}return null}function _(f,p,x,S){for(var E=null,w=null,g=p,y=p=0,L=null;g!==null&&y<x.length;y++){g.index>y?(L=g,g=null):L=g.sibling;var b=d(f,g,x[y],S);if(b===null){g===null&&(g=L);break}t&&g&&b.alternate===null&&e(f,g),p=s(b,p,y),w===null?E=b:w.sibling=b,w=b,g=L}if(y===x.length)return n(f,g),Lt&&Zr(f,y),E;if(g===null){for(;y<x.length;y++)g=h(f,x[y],S),g!==null&&(p=s(g,p,y),w===null?E=g:w.sibling=g,w=g);return Lt&&Zr(f,y),E}for(g=i(f,g);y<x.length;y++)L=m(g,f,y,x[y],S),L!==null&&(t&&L.alternate!==null&&g.delete(L.key===null?y:L.key),p=s(L,p,y),w===null?E=L:w.sibling=L,w=L);return t&&g.forEach(function(P){return e(f,P)}),Lt&&Zr(f,y),E}function M(f,p,x,S){var E=Aa(x);if(typeof E!="function")throw Error(pe(150));if(x=E.call(x),x==null)throw Error(pe(151));for(var w=E=null,g=p,y=p=0,L=null,b=x.next();g!==null&&!b.done;y++,b=x.next()){g.index>y?(L=g,g=null):L=g.sibling;var P=d(f,g,b.value,S);if(P===null){g===null&&(g=L);break}t&&g&&P.alternate===null&&e(f,g),p=s(P,p,y),w===null?E=P:w.sibling=P,w=P,g=L}if(b.done)return n(f,g),Lt&&Zr(f,y),E;if(g===null){for(;!b.done;y++,b=x.next())b=h(f,b.value,S),b!==null&&(p=s(b,p,y),w===null?E=b:w.sibling=b,w=b);return Lt&&Zr(f,y),E}for(g=i(f,g);!b.done;y++,b=x.next())b=m(g,f,y,b.value,S),b!==null&&(t&&b.alternate!==null&&g.delete(b.key===null?y:b.key),p=s(b,p,y),w===null?E=b:w.sibling=b,w=b);return t&&g.forEach(function(N){return e(f,N)}),Lt&&Zr(f,y),E}function v(f,p,x,S){if(typeof x=="object"&&x!==null&&x.type===Hs&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case $o:e:{for(var E=x.key,w=p;w!==null;){if(w.key===E){if(E=x.type,E===Hs){if(w.tag===7){n(f,w.sibling),p=r(w,x.props.children),p.return=f,f=p;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===pr&&Wm(E)===w.type){n(f,w.sibling),p=r(w,x.props),p.ref=La(f,w,x),p.return=f,f=p;break e}n(f,w);break}else e(f,w);w=w.sibling}x.type===Hs?(p=ns(x.props.children,f.mode,S,x.key),p.return=f,f=p):(S=au(x.type,x.key,x.props,null,f.mode,S),S.ref=La(f,p,x),S.return=f,f=S)}return a(f);case ks:e:{for(w=x.key;p!==null;){if(p.key===w)if(p.tag===4&&p.stateNode.containerInfo===x.containerInfo&&p.stateNode.implementation===x.implementation){n(f,p.sibling),p=r(p,x.children||[]),p.return=f,f=p;break e}else{n(f,p);break}else e(f,p);p=p.sibling}p=Kc(x,f.mode,S),p.return=f,f=p}return a(f);case pr:return w=x._init,v(f,p,w(x._payload),S)}if(Qa(x))return _(f,p,x,S);if(Aa(x))return M(f,p,x,S);sl(f,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,p!==null&&p.tag===6?(n(f,p.sibling),p=r(p,x),p.return=f,f=p):(n(f,p),p=$c(x,f.mode,S),p.return=f,f=p),a(f)):n(f,p)}return v}var ua=$v(!0),Kv=$v(!1),Pu=Br(null),Lu=null,Ks=null,$h=null;function Kh(){$h=Ks=Lu=null}function Zh(t){var e=Pu.current;Rt(Pu),t._currentValue=e}function md(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function ia(t,e){Lu=t,$h=Ks=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(On=!0),t.firstContext=null)}function fi(t){var e=t._currentValue;if($h!==t)if(t={context:t,memoizedValue:e,next:null},Ks===null){if(Lu===null)throw Error(pe(308));Ks=t,Lu.dependencies={lanes:0,firstContext:t}}else Ks=Ks.next=t;return e}var jr=null;function Qh(t){jr===null?jr=[t]:jr.push(t)}function Zv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Qh(e)):(n.next=r.next,r.next=n),e.interleaved=n,nr(t,i)}function nr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var mr=!1;function Jh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Qv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Qi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Pr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ut&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,nr(t,n)}return r=i.interleaved,r===null?(e.next=e,Qh(i)):(e.next=r.next,r.next=e),i.interleaved=e,nr(t,n)}function eu(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Oh(t,n)}}function Xm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Du(t,e,n,i){var r=t.updateQueue;mr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?s=u:a.next=u,a=l;var c=t.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==a&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;a=0,c=u=l=null,o=s;do{var d=o.lane,m=o.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:m,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var _=t,M=o;switch(d=e,m=n,M.tag){case 1:if(_=M.payload,typeof _=="function"){h=_.call(m,h,d);break e}h=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=M.payload,d=typeof _=="function"?_.call(m,h,d):_,d==null)break e;h=zt({},h,d);break e;case 2:mr=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[o]:d.push(o))}else m={eventTime:m,lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=m,l=h):c=c.next=m,a|=d;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;d=o,o=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ls|=a,t.lanes=a,t.memoizedState=h}}function Ym(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(pe(191,r));r.call(i)}}}var Vo={},Fi=Br(Vo),bo=Br(Vo),Ro=Br(Vo);function es(t){if(t===Vo)throw Error(pe(174));return t}function jh(t,e){switch(Tt(Ro,e),Tt(bo,t),Tt(Fi,Vo),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Kf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Kf(e,t)}Rt(Fi),Tt(Fi,e)}function ca(){Rt(Fi),Rt(bo),Rt(Ro)}function Jv(t){es(Ro.current);var e=es(Fi.current),n=Kf(e,t.type);e!==n&&(Tt(bo,t),Tt(Fi,n))}function ep(t){bo.current===t&&(Rt(Fi),Rt(bo))}var Ut=Br(0);function Iu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Gc=[];function tp(){for(var t=0;t<Gc.length;t++)Gc[t]._workInProgressVersionPrimary=null;Gc.length=0}var tu=rr.ReactCurrentDispatcher,Vc=rr.ReactCurrentBatchConfig,os=0,Ot=null,Yt=null,en=null,Nu=!1,uo=!1,Co=0,Hy=0;function pn(){throw Error(pe(321))}function np(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ri(t[n],e[n]))return!1;return!0}function ip(t,e,n,i,r,s){if(os=s,Ot=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,tu.current=t===null||t.memoizedState===null?Xy:Yy,t=n(i,r),uo){s=0;do{if(uo=!1,Co=0,25<=s)throw Error(pe(301));s+=1,en=Yt=null,e.updateQueue=null,tu.current=qy,t=n(i,r)}while(uo)}if(tu.current=Uu,e=Yt!==null&&Yt.next!==null,os=0,en=Yt=Ot=null,Nu=!1,e)throw Error(pe(300));return t}function rp(){var t=Co!==0;return Co=0,t}function Di(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?Ot.memoizedState=en=t:en=en.next=t,en}function di(){if(Yt===null){var t=Ot.alternate;t=t!==null?t.memoizedState:null}else t=Yt.next;var e=en===null?Ot.memoizedState:en.next;if(e!==null)en=e,Yt=t;else{if(t===null)throw Error(pe(310));Yt=t,t={memoizedState:Yt.memoizedState,baseState:Yt.baseState,baseQueue:Yt.baseQueue,queue:Yt.queue,next:null},en===null?Ot.memoizedState=en=t:en=en.next=t}return en}function Po(t,e){return typeof e=="function"?e(t):e}function Wc(t){var e=di(),n=e.queue;if(n===null)throw Error(pe(311));n.lastRenderedReducer=t;var i=Yt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,u=s;do{var c=u.lane;if((os&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=h,a=i):l=l.next=h,Ot.lanes|=c,ls|=c}u=u.next}while(u!==null&&u!==s);l===null?a=i:l.next=o,Ri(i,e.memoizedState)||(On=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Ot.lanes|=s,ls|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Xc(t){var e=di(),n=e.queue;if(n===null)throw Error(pe(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);Ri(s,e.memoizedState)||(On=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function jv(){}function e_(t,e){var n=Ot,i=di(),r=e(),s=!Ri(i.memoizedState,r);if(s&&(i.memoizedState=r,On=!0),i=i.queue,sp(i_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||en!==null&&en.memoizedState.tag&1){if(n.flags|=2048,Lo(9,n_.bind(null,n,i,r,e),void 0,null),tn===null)throw Error(pe(349));os&30||t_(n,e,r)}return r}function t_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function n_(t,e,n,i){e.value=n,e.getSnapshot=i,r_(e)&&s_(t)}function i_(t,e,n){return n(function(){r_(e)&&s_(t)})}function r_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ri(t,n)}catch{return!0}}function s_(t){var e=nr(t,1);e!==null&&bi(e,t,1,-1)}function qm(t){var e=Di();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:t},e.queue=t,t=t.dispatch=Wy.bind(null,Ot,t),[e.memoizedState,t]}function Lo(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function a_(){return di().memoizedState}function nu(t,e,n,i){var r=Di();Ot.flags|=t,r.memoizedState=Lo(1|e,n,void 0,i===void 0?null:i)}function cc(t,e,n,i){var r=di();i=i===void 0?null:i;var s=void 0;if(Yt!==null){var a=Yt.memoizedState;if(s=a.destroy,i!==null&&np(i,a.deps)){r.memoizedState=Lo(e,n,s,i);return}}Ot.flags|=t,r.memoizedState=Lo(1|e,n,s,i)}function $m(t,e){return nu(8390656,8,t,e)}function sp(t,e){return cc(2048,8,t,e)}function o_(t,e){return cc(4,2,t,e)}function l_(t,e){return cc(4,4,t,e)}function u_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function c_(t,e,n){return n=n!=null?n.concat([t]):null,cc(4,4,u_.bind(null,e,t),n)}function ap(){}function f_(t,e){var n=di();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&np(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function d_(t,e){var n=di();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&np(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function h_(t,e,n){return os&21?(Ri(n,e)||(n=_v(),Ot.lanes|=n,ls|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,On=!0),t.memoizedState=n)}function Gy(t,e){var n=xt;xt=n!==0&&4>n?n:4,t(!0);var i=Vc.transition;Vc.transition={};try{t(!1),e()}finally{xt=n,Vc.transition=i}}function p_(){return di().memoizedState}function Vy(t,e,n){var i=Dr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},m_(t))g_(e,n);else if(n=Zv(t,e,n,i),n!==null){var r=Cn();bi(n,t,i,r),v_(n,e,i)}}function Wy(t,e,n){var i=Dr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(m_(t))g_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,Ri(o,a)){var l=e.interleaved;l===null?(r.next=r,Qh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Zv(t,e,r,i),n!==null&&(r=Cn(),bi(n,t,i,r),v_(n,e,i))}}function m_(t){var e=t.alternate;return t===Ot||e!==null&&e===Ot}function g_(t,e){uo=Nu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function v_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Oh(t,n)}}var Uu={readContext:fi,useCallback:pn,useContext:pn,useEffect:pn,useImperativeHandle:pn,useInsertionEffect:pn,useLayoutEffect:pn,useMemo:pn,useReducer:pn,useRef:pn,useState:pn,useDebugValue:pn,useDeferredValue:pn,useTransition:pn,useMutableSource:pn,useSyncExternalStore:pn,useId:pn,unstable_isNewReconciler:!1},Xy={readContext:fi,useCallback:function(t,e){return Di().memoizedState=[t,e===void 0?null:e],t},useContext:fi,useEffect:$m,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,nu(4194308,4,u_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return nu(4194308,4,t,e)},useInsertionEffect:function(t,e){return nu(4,2,t,e)},useMemo:function(t,e){var n=Di();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Di();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=Vy.bind(null,Ot,t),[i.memoizedState,t]},useRef:function(t){var e=Di();return t={current:t},e.memoizedState=t},useState:qm,useDebugValue:ap,useDeferredValue:function(t){return Di().memoizedState=t},useTransition:function(){var t=qm(!1),e=t[0];return t=Gy.bind(null,t[1]),Di().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ot,r=Di();if(Lt){if(n===void 0)throw Error(pe(407));n=n()}else{if(n=e(),tn===null)throw Error(pe(349));os&30||t_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,$m(i_.bind(null,i,s,t),[t]),i.flags|=2048,Lo(9,n_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Di(),e=tn.identifierPrefix;if(Lt){var n=$i,i=qi;n=(i&~(1<<32-Ai(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Co++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=Hy++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Yy={readContext:fi,useCallback:f_,useContext:fi,useEffect:sp,useImperativeHandle:c_,useInsertionEffect:o_,useLayoutEffect:l_,useMemo:d_,useReducer:Wc,useRef:a_,useState:function(){return Wc(Po)},useDebugValue:ap,useDeferredValue:function(t){var e=di();return h_(e,Yt.memoizedState,t)},useTransition:function(){var t=Wc(Po)[0],e=di().memoizedState;return[t,e]},useMutableSource:jv,useSyncExternalStore:e_,useId:p_,unstable_isNewReconciler:!1},qy={readContext:fi,useCallback:f_,useContext:fi,useEffect:sp,useImperativeHandle:c_,useInsertionEffect:o_,useLayoutEffect:l_,useMemo:d_,useReducer:Xc,useRef:a_,useState:function(){return Xc(Po)},useDebugValue:ap,useDeferredValue:function(t){var e=di();return Yt===null?e.memoizedState=t:h_(e,Yt.memoizedState,t)},useTransition:function(){var t=Xc(Po)[0],e=di().memoizedState;return[t,e]},useMutableSource:jv,useSyncExternalStore:e_,useId:p_,unstable_isNewReconciler:!1};function _i(t,e){if(t&&t.defaultProps){e=zt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function gd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:zt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var fc={isMounted:function(t){return(t=t._reactInternals)?ms(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Cn(),r=Dr(t),s=Qi(i,r);s.payload=e,n!=null&&(s.callback=n),e=Pr(t,s,r),e!==null&&(bi(e,t,r,i),eu(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Cn(),r=Dr(t),s=Qi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Pr(t,s,r),e!==null&&(bi(e,t,r,i),eu(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Cn(),i=Dr(t),r=Qi(n,i);r.tag=2,e!=null&&(r.callback=e),e=Pr(t,r,i),e!==null&&(bi(e,t,i,n),eu(e,t,i))}};function Km(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Eo(n,i)||!Eo(r,s):!0}function __(t,e,n){var i=!1,r=Ur,s=e.contextType;return typeof s=="object"&&s!==null?s=fi(s):(r=Hn(e)?ss:yn.current,i=e.contextTypes,s=(i=i!=null)?oa(t,r):Ur),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=fc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Zm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&fc.enqueueReplaceState(e,e.state,null)}function vd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Jh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=fi(s):(s=Hn(e)?ss:yn.current,r.context=oa(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(gd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&fc.enqueueReplaceState(r,r.state,null),Du(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function fa(t,e){try{var n="",i=e;do n+=yS(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Yc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function _d(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var $y=typeof WeakMap=="function"?WeakMap:Map;function x_(t,e,n){n=Qi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Ou||(Ou=!0,Rd=i),_d(t,e)},n}function S_(t,e,n){n=Qi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){_d(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){_d(t,e),typeof i!="function"&&(Lr===null?Lr=new Set([this]):Lr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Qm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new $y;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=lM.bind(null,t,e,n),e.then(t,t))}function Jm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function jm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Qi(-1,1),e.tag=2,Pr(n,e,1))),n.lanes|=1),t)}var Ky=rr.ReactCurrentOwner,On=!1;function Rn(t,e,n,i){e.child=t===null?Kv(e,null,n,i):ua(e,t.child,n,i)}function e0(t,e,n,i,r){n=n.render;var s=e.ref;return ia(e,r),i=ip(t,e,n,i,s,r),n=rp(),t!==null&&!On?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ir(t,e,r)):(Lt&&n&&Xh(e),e.flags|=1,Rn(t,e,i,r),e.child)}function t0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!pp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,y_(t,e,s,i,r)):(t=au(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:Eo,n(a,i)&&t.ref===e.ref)return ir(t,e,r)}return e.flags|=1,t=Ir(s,i),t.ref=e.ref,t.return=e,e.child=t}function y_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Eo(s,i)&&t.ref===e.ref)if(On=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(On=!0);else return e.lanes=t.lanes,ir(t,e,r)}return xd(t,e,n,i,r)}function M_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Tt(Qs,Zn),Zn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Tt(Qs,Zn),Zn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Tt(Qs,Zn),Zn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Tt(Qs,Zn),Zn|=i;return Rn(t,e,r,n),e.child}function E_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function xd(t,e,n,i,r){var s=Hn(n)?ss:yn.current;return s=oa(e,s),ia(e,r),n=ip(t,e,n,i,s,r),i=rp(),t!==null&&!On?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ir(t,e,r)):(Lt&&i&&Xh(e),e.flags|=1,Rn(t,e,n,r),e.child)}function n0(t,e,n,i,r){if(Hn(n)){var s=!0;bu(e)}else s=!1;if(ia(e,r),e.stateNode===null)iu(t,e),__(e,n,i),vd(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,u=n.contextType;typeof u=="object"&&u!==null?u=fi(u):(u=Hn(n)?ss:yn.current,u=oa(e,u));var c=n.getDerivedStateFromProps,h=typeof c=="function"||typeof a.getSnapshotBeforeUpdate=="function";h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==u)&&Zm(e,a,i,u),mr=!1;var d=e.memoizedState;a.state=d,Du(e,i,a,r),l=e.memoizedState,o!==i||d!==l||kn.current||mr?(typeof c=="function"&&(gd(e,n,c,i),l=e.memoizedState),(o=mr||Km(e,n,o,i,d,l,u))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=u,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,Qv(t,e),o=e.memoizedProps,u=e.type===e.elementType?o:_i(e.type,o),a.props=u,h=e.pendingProps,d=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=fi(l):(l=Hn(n)?ss:yn.current,l=oa(e,l));var m=n.getDerivedStateFromProps;(c=typeof m=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==h||d!==l)&&Zm(e,a,i,l),mr=!1,d=e.memoizedState,a.state=d,Du(e,i,a,r);var _=e.memoizedState;o!==h||d!==_||kn.current||mr?(typeof m=="function"&&(gd(e,n,m,i),_=e.memoizedState),(u=mr||Km(e,n,u,i,d,_,l)||!1)?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,_,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,_,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),a.props=i,a.state=_,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return Sd(t,e,n,i,s,r)}function Sd(t,e,n,i,r,s){E_(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Hm(e,n,!1),ir(t,e,s);i=e.stateNode,Ky.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=ua(e,t.child,null,s),e.child=ua(e,null,o,s)):Rn(t,e,o,s),e.memoizedState=i.state,r&&Hm(e,n,!0),e.child}function w_(t){var e=t.stateNode;e.pendingContext?km(t,e.pendingContext,e.pendingContext!==e.context):e.context&&km(t,e.context,!1),jh(t,e.containerInfo)}function i0(t,e,n,i,r){return la(),qh(r),e.flags|=256,Rn(t,e,n,i),e.child}var yd={dehydrated:null,treeContext:null,retryLane:0};function Md(t){return{baseLanes:t,cachePool:null,transitions:null}}function T_(t,e,n){var i=e.pendingProps,r=Ut.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Tt(Ut,r&1),t===null)return pd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=pc(a,i,0,null),t=ns(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Md(n),e.memoizedState=yd,t):op(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return Zy(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Ir(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Ir(o,s):(s=ns(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?Md(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=yd,i}return s=t.child,t=s.sibling,i=Ir(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function op(t,e){return e=pc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function al(t,e,n,i){return i!==null&&qh(i),ua(e,t.child,null,n),t=op(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Zy(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=Yc(Error(pe(422))),al(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=pc({mode:"visible",children:i.children},r,0,null),s=ns(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ua(e,t.child,null,a),e.child.memoizedState=Md(a),e.memoizedState=yd,s);if(!(e.mode&1))return al(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(pe(419)),i=Yc(s,i,void 0),al(t,e,a,i)}if(o=(a&t.childLanes)!==0,On||o){if(i=tn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,nr(t,r),bi(i,t,r,-1))}return hp(),i=Yc(Error(pe(421))),al(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=uM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,jn=Cr(r.nextSibling),ei=e,Lt=!0,yi=null,t!==null&&(ai[oi++]=qi,ai[oi++]=$i,ai[oi++]=as,qi=t.id,$i=t.overflow,as=e),e=op(e,i.children),e.flags|=4096,e)}function r0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),md(t.return,e,n)}function qc(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function A_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Rn(t,e,i.children,n),i=Ut.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&r0(t,n,e);else if(t.tag===19)r0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Tt(Ut,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Iu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),qc(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Iu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}qc(e,!0,n,null,s);break;case"together":qc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function iu(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function ir(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ls|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(pe(153));if(e.child!==null){for(t=e.child,n=Ir(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Ir(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Qy(t,e,n){switch(e.tag){case 3:w_(e),la();break;case 5:Jv(e);break;case 1:Hn(e.type)&&bu(e);break;case 4:jh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Tt(Pu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Tt(Ut,Ut.current&1),e.flags|=128,null):n&e.child.childLanes?T_(t,e,n):(Tt(Ut,Ut.current&1),t=ir(t,e,n),t!==null?t.sibling:null);Tt(Ut,Ut.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return A_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Tt(Ut,Ut.current),i)break;return null;case 22:case 23:return e.lanes=0,M_(t,e,n)}return ir(t,e,n)}var b_,Ed,R_,C_;b_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Ed=function(){};R_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,es(Fi.current);var s=null;switch(n){case"input":r=Xf(t,r),i=Xf(t,i),s=[];break;case"select":r=zt({},r,{value:void 0}),i=zt({},i,{value:void 0}),s=[];break;case"textarea":r=$f(t,r),i=$f(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Tu)}Zf(n,i);var a;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var o=r[u];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(go.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(o=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(go.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&bt("scroll",t),s||o===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};C_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Da(t,e){if(!Lt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function mn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Jy(t,e,n){var i=e.pendingProps;switch(Yh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return mn(e),null;case 1:return Hn(e.type)&&Au(),mn(e),null;case 3:return i=e.stateNode,ca(),Rt(kn),Rt(yn),tp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(rl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,yi!==null&&(Ld(yi),yi=null))),Ed(t,e),mn(e),null;case 5:ep(e);var r=es(Ro.current);if(n=e.type,t!==null&&e.stateNode!=null)R_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(pe(166));return mn(e),null}if(t=es(Fi.current),rl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Ni]=e,i[Ao]=s,t=(e.mode&1)!==0,n){case"dialog":bt("cancel",i),bt("close",i);break;case"iframe":case"object":case"embed":bt("load",i);break;case"video":case"audio":for(r=0;r<ja.length;r++)bt(ja[r],i);break;case"source":bt("error",i);break;case"img":case"image":case"link":bt("error",i),bt("load",i);break;case"details":bt("toggle",i);break;case"input":hm(i,s),bt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},bt("invalid",i);break;case"textarea":mm(i,s),bt("invalid",i)}Zf(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&il(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&il(i.textContent,o,t),r=["children",""+o]):go.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&bt("scroll",i)}switch(n){case"input":Ko(i),pm(i,s,!0);break;case"textarea":Ko(i),gm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Tu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=iv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Ni]=e,t[Ao]=i,b_(t,e,!1,!1),e.stateNode=t;e:{switch(a=Qf(n,i),n){case"dialog":bt("cancel",t),bt("close",t),r=i;break;case"iframe":case"object":case"embed":bt("load",t),r=i;break;case"video":case"audio":for(r=0;r<ja.length;r++)bt(ja[r],t);r=i;break;case"source":bt("error",t),r=i;break;case"img":case"image":case"link":bt("error",t),bt("load",t),r=i;break;case"details":bt("toggle",t),r=i;break;case"input":hm(t,i),r=Xf(t,i),bt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=zt({},i,{value:void 0}),bt("invalid",t);break;case"textarea":mm(t,i),r=$f(t,i),bt("invalid",t);break;default:r=i}Zf(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?av(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&rv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&vo(t,l):typeof l=="number"&&vo(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(go.hasOwnProperty(s)?l!=null&&s==="onScroll"&&bt("scroll",t):l!=null&&Lh(t,s,l,a))}switch(n){case"input":Ko(t),pm(t,i,!1);break;case"textarea":Ko(t),gm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Nr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?js(t,!!i.multiple,s,!1):i.defaultValue!=null&&js(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Tu)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return mn(e),null;case 6:if(t&&e.stateNode!=null)C_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(pe(166));if(n=es(Ro.current),es(Fi.current),rl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ni]=e,(s=i.nodeValue!==n)&&(t=ei,t!==null))switch(t.tag){case 3:il(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&il(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ni]=e,e.stateNode=i}return mn(e),null;case 13:if(Rt(Ut),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Lt&&jn!==null&&e.mode&1&&!(e.flags&128))qv(),la(),e.flags|=98560,s=!1;else if(s=rl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(pe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(pe(317));s[Ni]=e}else la(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;mn(e),s=!1}else yi!==null&&(Ld(yi),yi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ut.current&1?qt===0&&(qt=3):hp())),e.updateQueue!==null&&(e.flags|=4),mn(e),null);case 4:return ca(),Ed(t,e),t===null&&wo(e.stateNode.containerInfo),mn(e),null;case 10:return Zh(e.type._context),mn(e),null;case 17:return Hn(e.type)&&Au(),mn(e),null;case 19:if(Rt(Ut),s=e.memoizedState,s===null)return mn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Da(s,!1);else{if(qt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Iu(t),a!==null){for(e.flags|=128,Da(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Tt(Ut,Ut.current&1|2),e.child}t=t.sibling}s.tail!==null&&kt()>da&&(e.flags|=128,i=!0,Da(s,!1),e.lanes=4194304)}else{if(!i)if(t=Iu(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Da(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Lt)return mn(e),null}else 2*kt()-s.renderingStartTime>da&&n!==1073741824&&(e.flags|=128,i=!0,Da(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=kt(),e.sibling=null,n=Ut.current,Tt(Ut,i?n&1|2:n&1),e):(mn(e),null);case 22:case 23:return dp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Zn&1073741824&&(mn(e),e.subtreeFlags&6&&(e.flags|=8192)):mn(e),null;case 24:return null;case 25:return null}throw Error(pe(156,e.tag))}function jy(t,e){switch(Yh(e),e.tag){case 1:return Hn(e.type)&&Au(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ca(),Rt(kn),Rt(yn),tp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return ep(e),null;case 13:if(Rt(Ut),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(pe(340));la()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Rt(Ut),null;case 4:return ca(),null;case 10:return Zh(e.type._context),null;case 22:case 23:return dp(),null;case 24:return null;default:return null}}var ol=!1,xn=!1,eM=typeof WeakSet=="function"?WeakSet:Set,Le=null;function Zs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Bt(t,e,i)}else n.current=null}function wd(t,e,n){try{n()}catch(i){Bt(t,e,i)}}var s0=!1;function tM(t,e){if(od=Mu,t=Nv(),Wh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,u=0,c=0,h=t,d=null;t:for(;;){for(var m;h!==n||r!==0&&h.nodeType!==3||(o=a+r),h!==s||i!==0&&h.nodeType!==3||(l=a+i),h.nodeType===3&&(a+=h.nodeValue.length),(m=h.firstChild)!==null;)d=h,h=m;for(;;){if(h===t)break t;if(d===n&&++u===r&&(o=a),d===s&&++c===i&&(l=a),(m=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=m}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(ld={focusedElem:t,selectionRange:n},Mu=!1,Le=e;Le!==null;)if(e=Le,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Le=t;else for(;Le!==null;){e=Le;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var M=_.memoizedProps,v=_.memoizedState,f=e.stateNode,p=f.getSnapshotBeforeUpdate(e.elementType===e.type?M:_i(e.type,M),v);f.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(pe(163))}}catch(S){Bt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,Le=t;break}Le=e.return}return _=s0,s0=!1,_}function co(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&wd(e,n,s)}r=r.next}while(r!==i)}}function dc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Td(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function P_(t){var e=t.alternate;e!==null&&(t.alternate=null,P_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ni],delete e[Ao],delete e[fd],delete e[Oy],delete e[zy])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function L_(t){return t.tag===5||t.tag===3||t.tag===4}function a0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||L_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ad(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Tu));else if(i!==4&&(t=t.child,t!==null))for(Ad(t,e,n),t=t.sibling;t!==null;)Ad(t,e,n),t=t.sibling}function bd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(bd(t,e,n),t=t.sibling;t!==null;)bd(t,e,n),t=t.sibling}var an=null,Si=!1;function ar(t,e,n){for(n=n.child;n!==null;)D_(t,e,n),n=n.sibling}function D_(t,e,n){if(Ui&&typeof Ui.onCommitFiberUnmount=="function")try{Ui.onCommitFiberUnmount(rc,n)}catch{}switch(n.tag){case 5:xn||Zs(n,e);case 6:var i=an,r=Si;an=null,ar(t,e,n),an=i,Si=r,an!==null&&(Si?(t=an,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):an.removeChild(n.stateNode));break;case 18:an!==null&&(Si?(t=an,n=n.stateNode,t.nodeType===8?kc(t.parentNode,n):t.nodeType===1&&kc(t,n),yo(t)):kc(an,n.stateNode));break;case 4:i=an,r=Si,an=n.stateNode.containerInfo,Si=!0,ar(t,e,n),an=i,Si=r;break;case 0:case 11:case 14:case 15:if(!xn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&wd(n,e,a),r=r.next}while(r!==i)}ar(t,e,n);break;case 1:if(!xn&&(Zs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){Bt(n,e,o)}ar(t,e,n);break;case 21:ar(t,e,n);break;case 22:n.mode&1?(xn=(i=xn)||n.memoizedState!==null,ar(t,e,n),xn=i):ar(t,e,n);break;default:ar(t,e,n)}}function o0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new eM),e.forEach(function(i){var r=cM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function pi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:an=o.stateNode,Si=!1;break e;case 3:an=o.stateNode.containerInfo,Si=!0;break e;case 4:an=o.stateNode.containerInfo,Si=!0;break e}o=o.return}if(an===null)throw Error(pe(160));D_(s,a,r),an=null,Si=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Bt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)I_(e,t),e=e.sibling}function I_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(pi(e,t),Ci(t),i&4){try{co(3,t,t.return),dc(3,t)}catch(M){Bt(t,t.return,M)}try{co(5,t,t.return)}catch(M){Bt(t,t.return,M)}}break;case 1:pi(e,t),Ci(t),i&512&&n!==null&&Zs(n,n.return);break;case 5:if(pi(e,t),Ci(t),i&512&&n!==null&&Zs(n,n.return),t.flags&32){var r=t.stateNode;try{vo(r,"")}catch(M){Bt(t,t.return,M)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&tv(r,s),Qf(o,a);var u=Qf(o,s);for(a=0;a<l.length;a+=2){var c=l[a],h=l[a+1];c==="style"?av(r,h):c==="dangerouslySetInnerHTML"?rv(r,h):c==="children"?vo(r,h):Lh(r,c,h,u)}switch(o){case"input":Yf(r,s);break;case"textarea":nv(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?js(r,!!s.multiple,m,!1):d!==!!s.multiple&&(s.defaultValue!=null?js(r,!!s.multiple,s.defaultValue,!0):js(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ao]=s}catch(M){Bt(t,t.return,M)}}break;case 6:if(pi(e,t),Ci(t),i&4){if(t.stateNode===null)throw Error(pe(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(M){Bt(t,t.return,M)}}break;case 3:if(pi(e,t),Ci(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{yo(e.containerInfo)}catch(M){Bt(t,t.return,M)}break;case 4:pi(e,t),Ci(t);break;case 13:pi(e,t),Ci(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(cp=kt())),i&4&&o0(t);break;case 22:if(c=n!==null&&n.memoizedState!==null,t.mode&1?(xn=(u=xn)||c,pi(e,t),xn=u):pi(e,t),Ci(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!c&&t.mode&1)for(Le=t,c=t.child;c!==null;){for(h=Le=c;Le!==null;){switch(d=Le,m=d.child,d.tag){case 0:case 11:case 14:case 15:co(4,d,d.return);break;case 1:Zs(d,d.return);var _=d.stateNode;if(typeof _.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(M){Bt(i,n,M)}}break;case 5:Zs(d,d.return);break;case 22:if(d.memoizedState!==null){u0(h);continue}}m!==null?(m.return=d,Le=m):u0(h)}c=c.sibling}e:for(c=null,h=t;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=h.stateNode,l=h.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=sv("display",a))}catch(M){Bt(t,t.return,M)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(M){Bt(t,t.return,M)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:pi(e,t),Ci(t),i&4&&o0(t);break;case 21:break;default:pi(e,t),Ci(t)}}function Ci(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(L_(n)){var i=n;break e}n=n.return}throw Error(pe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(vo(r,""),i.flags&=-33);var s=a0(t);bd(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=a0(t);Ad(t,o,a);break;default:throw Error(pe(161))}}catch(l){Bt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function nM(t,e,n){Le=t,N_(t)}function N_(t,e,n){for(var i=(t.mode&1)!==0;Le!==null;){var r=Le,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||ol;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||xn;o=ol;var u=xn;if(ol=a,(xn=l)&&!u)for(Le=r;Le!==null;)a=Le,l=a.child,a.tag===22&&a.memoizedState!==null?c0(r):l!==null?(l.return=a,Le=l):c0(r);for(;s!==null;)Le=s,N_(s),s=s.sibling;Le=r,ol=o,xn=u}l0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Le=s):l0(t)}}function l0(t){for(;Le!==null;){var e=Le;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:xn||dc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!xn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:_i(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Ym(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Ym(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&yo(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(pe(163))}xn||e.flags&512&&Td(e)}catch(d){Bt(e,e.return,d)}}if(e===t){Le=null;break}if(n=e.sibling,n!==null){n.return=e.return,Le=n;break}Le=e.return}}function u0(t){for(;Le!==null;){var e=Le;if(e===t){Le=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Le=n;break}Le=e.return}}function c0(t){for(;Le!==null;){var e=Le;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{dc(4,e)}catch(l){Bt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Bt(e,r,l)}}var s=e.return;try{Td(e)}catch(l){Bt(e,s,l)}break;case 5:var a=e.return;try{Td(e)}catch(l){Bt(e,a,l)}}}catch(l){Bt(e,e.return,l)}if(e===t){Le=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Le=o;break}Le=e.return}}var iM=Math.ceil,Fu=rr.ReactCurrentDispatcher,lp=rr.ReactCurrentOwner,ci=rr.ReactCurrentBatchConfig,ut=0,tn=null,Wt=null,un=0,Zn=0,Qs=Br(0),qt=0,Do=null,ls=0,hc=0,up=0,fo=null,Fn=null,cp=0,da=1/0,Xi=null,Ou=!1,Rd=null,Lr=null,ll=!1,Mr=null,zu=0,ho=0,Cd=null,ru=-1,su=0;function Cn(){return ut&6?kt():ru!==-1?ru:ru=kt()}function Dr(t){return t.mode&1?ut&2&&un!==0?un&-un:ky.transition!==null?(su===0&&(su=_v()),su):(t=xt,t!==0||(t=window.event,t=t===void 0?16:Tv(t.type)),t):1}function bi(t,e,n,i){if(50<ho)throw ho=0,Cd=null,Error(pe(185));ko(t,n,i),(!(ut&2)||t!==tn)&&(t===tn&&(!(ut&2)&&(hc|=n),qt===4&&xr(t,un)),Gn(t,i),n===1&&ut===0&&!(e.mode&1)&&(da=kt()+500,uc&&kr()))}function Gn(t,e){var n=t.callbackNode;kS(t,e);var i=yu(t,t===tn?un:0);if(i===0)n!==null&&xm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&xm(n),e===1)t.tag===0?By(f0.bind(null,t)):Wv(f0.bind(null,t)),Uy(function(){!(ut&6)&&kr()}),n=null;else{switch(xv(i)){case 1:n=Fh;break;case 4:n=gv;break;case 16:n=Su;break;case 536870912:n=vv;break;default:n=Su}n=G_(n,U_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function U_(t,e){if(ru=-1,su=0,ut&6)throw Error(pe(327));var n=t.callbackNode;if(ra()&&t.callbackNode!==n)return null;var i=yu(t,t===tn?un:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Bu(t,i);else{e=i;var r=ut;ut|=2;var s=O_();(tn!==t||un!==e)&&(Xi=null,da=kt()+500,ts(t,e));do try{aM();break}catch(o){F_(t,o)}while(!0);Kh(),Fu.current=s,ut=r,Wt!==null?e=0:(tn=null,un=0,e=qt)}if(e!==0){if(e===2&&(r=nd(t),r!==0&&(i=r,e=Pd(t,r))),e===1)throw n=Do,ts(t,0),xr(t,i),Gn(t,kt()),n;if(e===6)xr(t,i);else{if(r=t.current.alternate,!(i&30)&&!rM(r)&&(e=Bu(t,i),e===2&&(s=nd(t),s!==0&&(i=s,e=Pd(t,s))),e===1))throw n=Do,ts(t,0),xr(t,i),Gn(t,kt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(pe(345));case 2:Qr(t,Fn,Xi);break;case 3:if(xr(t,i),(i&130023424)===i&&(e=cp+500-kt(),10<e)){if(yu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Cn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=cd(Qr.bind(null,t,Fn,Xi),e);break}Qr(t,Fn,Xi);break;case 4:if(xr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-Ai(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=kt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*iM(i/1960))-i,10<i){t.timeoutHandle=cd(Qr.bind(null,t,Fn,Xi),i);break}Qr(t,Fn,Xi);break;case 5:Qr(t,Fn,Xi);break;default:throw Error(pe(329))}}}return Gn(t,kt()),t.callbackNode===n?U_.bind(null,t):null}function Pd(t,e){var n=fo;return t.current.memoizedState.isDehydrated&&(ts(t,e).flags|=256),t=Bu(t,e),t!==2&&(e=Fn,Fn=n,e!==null&&Ld(e)),t}function Ld(t){Fn===null?Fn=t:Fn.push.apply(Fn,t)}function rM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Ri(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function xr(t,e){for(e&=~up,e&=~hc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ai(e),i=1<<n;t[n]=-1,e&=~i}}function f0(t){if(ut&6)throw Error(pe(327));ra();var e=yu(t,0);if(!(e&1))return Gn(t,kt()),null;var n=Bu(t,e);if(t.tag!==0&&n===2){var i=nd(t);i!==0&&(e=i,n=Pd(t,i))}if(n===1)throw n=Do,ts(t,0),xr(t,e),Gn(t,kt()),n;if(n===6)throw Error(pe(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Qr(t,Fn,Xi),Gn(t,kt()),null}function fp(t,e){var n=ut;ut|=1;try{return t(e)}finally{ut=n,ut===0&&(da=kt()+500,uc&&kr())}}function us(t){Mr!==null&&Mr.tag===0&&!(ut&6)&&ra();var e=ut;ut|=1;var n=ci.transition,i=xt;try{if(ci.transition=null,xt=1,t)return t()}finally{xt=i,ci.transition=n,ut=e,!(ut&6)&&kr()}}function dp(){Zn=Qs.current,Rt(Qs)}function ts(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,Ny(n)),Wt!==null)for(n=Wt.return;n!==null;){var i=n;switch(Yh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Au();break;case 3:ca(),Rt(kn),Rt(yn),tp();break;case 5:ep(i);break;case 4:ca();break;case 13:Rt(Ut);break;case 19:Rt(Ut);break;case 10:Zh(i.type._context);break;case 22:case 23:dp()}n=n.return}if(tn=t,Wt=t=Ir(t.current,null),un=Zn=e,qt=0,Do=null,up=hc=ls=0,Fn=fo=null,jr!==null){for(e=0;e<jr.length;e++)if(n=jr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}jr=null}return t}function F_(t,e){do{var n=Wt;try{if(Kh(),tu.current=Uu,Nu){for(var i=Ot.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Nu=!1}if(os=0,en=Yt=Ot=null,uo=!1,Co=0,lp.current=null,n===null||n.return===null){qt=1,Do=e,Wt=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=un,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=o,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var m=Jm(a);if(m!==null){m.flags&=-257,jm(m,a,o,s,e),m.mode&1&&Qm(s,u,e),e=m,l=u;var _=e.updateQueue;if(_===null){var M=new Set;M.add(l),e.updateQueue=M}else _.add(l);break e}else{if(!(e&1)){Qm(s,u,e),hp();break e}l=Error(pe(426))}}else if(Lt&&o.mode&1){var v=Jm(a);if(v!==null){!(v.flags&65536)&&(v.flags|=256),jm(v,a,o,s,e),qh(fa(l,o));break e}}s=l=fa(l,o),qt!==4&&(qt=2),fo===null?fo=[s]:fo.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=x_(s,l,e);Xm(s,f);break e;case 1:o=l;var p=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof p.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Lr===null||!Lr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=S_(s,o,e);Xm(s,S);break e}}s=s.return}while(s!==null)}B_(n)}catch(E){e=E,Wt===n&&n!==null&&(Wt=n=n.return);continue}break}while(!0)}function O_(){var t=Fu.current;return Fu.current=Uu,t===null?Uu:t}function hp(){(qt===0||qt===3||qt===2)&&(qt=4),tn===null||!(ls&268435455)&&!(hc&268435455)||xr(tn,un)}function Bu(t,e){var n=ut;ut|=2;var i=O_();(tn!==t||un!==e)&&(Xi=null,ts(t,e));do try{sM();break}catch(r){F_(t,r)}while(!0);if(Kh(),ut=n,Fu.current=i,Wt!==null)throw Error(pe(261));return tn=null,un=0,qt}function sM(){for(;Wt!==null;)z_(Wt)}function aM(){for(;Wt!==null&&!LS();)z_(Wt)}function z_(t){var e=H_(t.alternate,t,Zn);t.memoizedProps=t.pendingProps,e===null?B_(t):Wt=e,lp.current=null}function B_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=jy(n,e),n!==null){n.flags&=32767,Wt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{qt=6,Wt=null;return}}else if(n=Jy(n,e,Zn),n!==null){Wt=n;return}if(e=e.sibling,e!==null){Wt=e;return}Wt=e=t}while(e!==null);qt===0&&(qt=5)}function Qr(t,e,n){var i=xt,r=ci.transition;try{ci.transition=null,xt=1,oM(t,e,n,i)}finally{ci.transition=r,xt=i}return null}function oM(t,e,n,i){do ra();while(Mr!==null);if(ut&6)throw Error(pe(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(pe(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(HS(t,s),t===tn&&(Wt=tn=null,un=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ll||(ll=!0,G_(Su,function(){return ra(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=ci.transition,ci.transition=null;var a=xt;xt=1;var o=ut;ut|=4,lp.current=null,tM(t,n),I_(n,t),by(ld),Mu=!!od,ld=od=null,t.current=n,nM(n),DS(),ut=o,xt=a,ci.transition=s}else t.current=n;if(ll&&(ll=!1,Mr=t,zu=r),s=t.pendingLanes,s===0&&(Lr=null),US(n.stateNode),Gn(t,kt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Ou)throw Ou=!1,t=Rd,Rd=null,t;return zu&1&&t.tag!==0&&ra(),s=t.pendingLanes,s&1?t===Cd?ho++:(ho=0,Cd=t):ho=0,kr(),null}function ra(){if(Mr!==null){var t=xv(zu),e=ci.transition,n=xt;try{if(ci.transition=null,xt=16>t?16:t,Mr===null)var i=!1;else{if(t=Mr,Mr=null,zu=0,ut&6)throw Error(pe(331));var r=ut;for(ut|=4,Le=t.current;Le!==null;){var s=Le,a=s.child;if(Le.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(Le=u;Le!==null;){var c=Le;switch(c.tag){case 0:case 11:case 15:co(8,c,s)}var h=c.child;if(h!==null)h.return=c,Le=h;else for(;Le!==null;){c=Le;var d=c.sibling,m=c.return;if(P_(c),c===u){Le=null;break}if(d!==null){d.return=m,Le=d;break}Le=m}}}var _=s.alternate;if(_!==null){var M=_.child;if(M!==null){_.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}Le=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Le=a;else e:for(;Le!==null;){if(s=Le,s.flags&2048)switch(s.tag){case 0:case 11:case 15:co(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Le=f;break e}Le=s.return}}var p=t.current;for(Le=p;Le!==null;){a=Le;var x=a.child;if(a.subtreeFlags&2064&&x!==null)x.return=a,Le=x;else e:for(a=p;Le!==null;){if(o=Le,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:dc(9,o)}}catch(E){Bt(o,o.return,E)}if(o===a){Le=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,Le=S;break e}Le=o.return}}if(ut=r,kr(),Ui&&typeof Ui.onPostCommitFiberRoot=="function")try{Ui.onPostCommitFiberRoot(rc,t)}catch{}i=!0}return i}finally{xt=n,ci.transition=e}}return!1}function d0(t,e,n){e=fa(n,e),e=x_(t,e,1),t=Pr(t,e,1),e=Cn(),t!==null&&(ko(t,1,e),Gn(t,e))}function Bt(t,e,n){if(t.tag===3)d0(t,t,n);else for(;e!==null;){if(e.tag===3){d0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Lr===null||!Lr.has(i))){t=fa(n,t),t=S_(e,t,1),e=Pr(e,t,1),t=Cn(),e!==null&&(ko(e,1,t),Gn(e,t));break}}e=e.return}}function lM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Cn(),t.pingedLanes|=t.suspendedLanes&n,tn===t&&(un&n)===n&&(qt===4||qt===3&&(un&130023424)===un&&500>kt()-cp?ts(t,0):up|=n),Gn(t,e)}function k_(t,e){e===0&&(t.mode&1?(e=Jo,Jo<<=1,!(Jo&130023424)&&(Jo=4194304)):e=1);var n=Cn();t=nr(t,e),t!==null&&(ko(t,e,n),Gn(t,n))}function uM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),k_(t,n)}function cM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(pe(314))}i!==null&&i.delete(e),k_(t,n)}var H_;H_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||kn.current)On=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return On=!1,Qy(t,e,n);On=!!(t.flags&131072)}else On=!1,Lt&&e.flags&1048576&&Xv(e,Cu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;iu(t,e),t=e.pendingProps;var r=oa(e,yn.current);ia(e,n),r=ip(null,e,i,t,r,n);var s=rp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Hn(i)?(s=!0,bu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Jh(e),r.updater=fc,e.stateNode=r,r._reactInternals=e,vd(e,i,t,n),e=Sd(null,e,i,!0,s,n)):(e.tag=0,Lt&&s&&Xh(e),Rn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(iu(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=dM(i),t=_i(i,t),r){case 0:e=xd(null,e,i,t,n);break e;case 1:e=n0(null,e,i,t,n);break e;case 11:e=e0(null,e,i,t,n);break e;case 14:e=t0(null,e,i,_i(i.type,t),n);break e}throw Error(pe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_i(i,r),xd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_i(i,r),n0(t,e,i,r,n);case 3:e:{if(w_(e),t===null)throw Error(pe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Qv(t,e),Du(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=fa(Error(pe(423)),e),e=i0(t,e,i,n,r);break e}else if(i!==r){r=fa(Error(pe(424)),e),e=i0(t,e,i,n,r);break e}else for(jn=Cr(e.stateNode.containerInfo.firstChild),ei=e,Lt=!0,yi=null,n=Kv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(la(),i===r){e=ir(t,e,n);break e}Rn(t,e,i,n)}e=e.child}return e;case 5:return Jv(e),t===null&&pd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,ud(i,r)?a=null:s!==null&&ud(i,s)&&(e.flags|=32),E_(t,e),Rn(t,e,a,n),e.child;case 6:return t===null&&pd(e),null;case 13:return T_(t,e,n);case 4:return jh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ua(e,null,i,n):Rn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_i(i,r),e0(t,e,i,r,n);case 7:return Rn(t,e,e.pendingProps,n),e.child;case 8:return Rn(t,e,e.pendingProps.children,n),e.child;case 12:return Rn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Tt(Pu,i._currentValue),i._currentValue=a,s!==null)if(Ri(s.value,a)){if(s.children===r.children&&!kn.current){e=ir(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Qi(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),md(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(pe(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),md(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Rn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ia(e,n),r=fi(r),i=i(r),e.flags|=1,Rn(t,e,i,n),e.child;case 14:return i=e.type,r=_i(i,e.pendingProps),r=_i(i.type,r),t0(t,e,i,r,n);case 15:return y_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_i(i,r),iu(t,e),e.tag=1,Hn(i)?(t=!0,bu(e)):t=!1,ia(e,n),__(e,i,r),vd(e,i,r,n),Sd(null,e,i,!0,t,n);case 19:return A_(t,e,n);case 22:return M_(t,e,n)}throw Error(pe(156,e.tag))};function G_(t,e){return mv(t,e)}function fM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ui(t,e,n,i){return new fM(t,e,n,i)}function pp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function dM(t){if(typeof t=="function")return pp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Ih)return 11;if(t===Nh)return 14}return 2}function Ir(t,e){var n=t.alternate;return n===null?(n=ui(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function au(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")pp(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Hs:return ns(n.children,r,s,e);case Dh:a=8,r|=8;break;case Hf:return t=ui(12,n,e,r|2),t.elementType=Hf,t.lanes=s,t;case Gf:return t=ui(13,n,e,r),t.elementType=Gf,t.lanes=s,t;case Vf:return t=ui(19,n,e,r),t.elementType=Vf,t.lanes=s,t;case Jg:return pc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Zg:a=10;break e;case Qg:a=9;break e;case Ih:a=11;break e;case Nh:a=14;break e;case pr:a=16,i=null;break e}throw Error(pe(130,t==null?t:typeof t,""))}return e=ui(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ns(t,e,n,i){return t=ui(7,t,i,e),t.lanes=n,t}function pc(t,e,n,i){return t=ui(22,t,i,e),t.elementType=Jg,t.lanes=n,t.stateNode={isHidden:!1},t}function $c(t,e,n){return t=ui(6,t,null,e),t.lanes=n,t}function Kc(t,e,n){return e=ui(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function hM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Cc(0),this.expirationTimes=Cc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Cc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function mp(t,e,n,i,r,s,a,o,l){return t=new hM(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ui(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Jh(s),t}function pM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ks,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function V_(t){if(!t)return Ur;t=t._reactInternals;e:{if(ms(t)!==t||t.tag!==1)throw Error(pe(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Hn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(pe(171))}if(t.tag===1){var n=t.type;if(Hn(n))return Vv(t,n,e)}return e}function W_(t,e,n,i,r,s,a,o,l){return t=mp(n,i,!0,t,r,s,a,o,l),t.context=V_(null),n=t.current,i=Cn(),r=Dr(n),s=Qi(i,r),s.callback=e??null,Pr(n,s,r),t.current.lanes=r,ko(t,r,i),Gn(t,i),t}function mc(t,e,n,i){var r=e.current,s=Cn(),a=Dr(r);return n=V_(n),e.context===null?e.context=n:e.pendingContext=n,e=Qi(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Pr(r,e,a),t!==null&&(bi(t,r,a,s),eu(t,r,a)),a}function ku(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function h0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function gp(t,e){h0(t,e),(t=t.alternate)&&h0(t,e)}function mM(){return null}var X_=typeof reportError=="function"?reportError:function(t){console.error(t)};function vp(t){this._internalRoot=t}gc.prototype.render=vp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(pe(409));mc(t,e,null,null)};gc.prototype.unmount=vp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;us(function(){mc(null,t,null,null)}),e[tr]=null}};function gc(t){this._internalRoot=t}gc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Mv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<_r.length&&e!==0&&e<_r[n].priority;n++);_r.splice(n,0,t),n===0&&wv(t)}};function _p(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function vc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function p0(){}function gM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=ku(a);s.call(u)}}var a=W_(e,i,t,0,null,!1,!1,"",p0);return t._reactRootContainer=a,t[tr]=a.current,wo(t.nodeType===8?t.parentNode:t),us(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var u=ku(l);o.call(u)}}var l=mp(t,0,!1,null,null,!1,!1,"",p0);return t._reactRootContainer=l,t[tr]=l.current,wo(t.nodeType===8?t.parentNode:t),us(function(){mc(e,l,n,i)}),l}function _c(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=ku(a);o.call(l)}}mc(e,a,t,r)}else a=gM(n,e,t,r,i);return ku(a)}Sv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ja(e.pendingLanes);n!==0&&(Oh(e,n|1),Gn(e,kt()),!(ut&6)&&(da=kt()+500,kr()))}break;case 13:us(function(){var i=nr(t,1);if(i!==null){var r=Cn();bi(i,t,1,r)}}),gp(t,1)}};zh=function(t){if(t.tag===13){var e=nr(t,134217728);if(e!==null){var n=Cn();bi(e,t,134217728,n)}gp(t,134217728)}};yv=function(t){if(t.tag===13){var e=Dr(t),n=nr(t,e);if(n!==null){var i=Cn();bi(n,t,e,i)}gp(t,e)}};Mv=function(){return xt};Ev=function(t,e){var n=xt;try{return xt=t,e()}finally{xt=n}};jf=function(t,e,n){switch(e){case"input":if(Yf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=lc(i);if(!r)throw Error(pe(90));ev(i),Yf(i,r)}}}break;case"textarea":nv(t,n);break;case"select":e=n.value,e!=null&&js(t,!!n.multiple,e,!1)}};uv=fp;cv=us;var vM={usingClientEntryPoint:!1,Events:[Go,Xs,lc,ov,lv,fp]},Ia={findFiberByHostInstance:Jr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},_M={bundleType:Ia.bundleType,version:Ia.version,rendererPackageName:Ia.rendererPackageName,rendererConfig:Ia.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:rr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=hv(t),t===null?null:t.stateNode},findFiberByHostInstance:Ia.findFiberByHostInstance||mM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ul=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ul.isDisabled&&ul.supportsFiber)try{rc=ul.inject(_M),Ui=ul}catch{}}ii.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vM;ii.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_p(e))throw Error(pe(200));return pM(t,e,null,n)};ii.createRoot=function(t,e){if(!_p(t))throw Error(pe(299));var n=!1,i="",r=X_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=mp(t,1,!1,null,null,n,!1,i,r),t[tr]=e.current,wo(t.nodeType===8?t.parentNode:t),new vp(e)};ii.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(pe(188)):(t=Object.keys(t).join(","),Error(pe(268,t)));return t=hv(e),t=t===null?null:t.stateNode,t};ii.flushSync=function(t){return us(t)};ii.hydrate=function(t,e,n){if(!vc(e))throw Error(pe(200));return _c(null,t,e,!0,n)};ii.hydrateRoot=function(t,e,n){if(!_p(t))throw Error(pe(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=X_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=W_(e,null,t,1,n??null,r,!1,s,a),t[tr]=e.current,wo(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new gc(e)};ii.render=function(t,e,n){if(!vc(e))throw Error(pe(200));return _c(null,t,e,!1,n)};ii.unmountComponentAtNode=function(t){if(!vc(t))throw Error(pe(40));return t._reactRootContainer?(us(function(){_c(null,null,t,!1,function(){t._reactRootContainer=null,t[tr]=null})}),!0):!1};ii.unstable_batchedUpdates=fp;ii.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!vc(n))throw Error(pe(200));if(t==null||t._reactInternals===void 0)throw Error(pe(38));return _c(t,e,n,!1,i)};ii.version="18.3.1-next-f1338f8080-20240426";function Y_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Y_)}catch(t){console.error(t)}}Y_(),Yg.exports=ii;var xM=Yg.exports,q_,m0=xM;q_=m0.createRoot,m0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xp="187",SM=0,g0=1,yM=2,ou=1,$_=2,eo=3,cs=0,Vn=1,Mi=2,is=0,po=1,ha=2,v0=3,_0=4,MM=5,zs=100,EM=101,wM=102,TM=103,AM=104,bM=200,RM=201,CM=202,PM=203,K_=204,Z_=205,LM=206,DM=207,IM=208,NM=209,UM=210,FM=211,OM=212,zM=213,BM=214,Dd=0,Id=1,Nd=2,Io=3,Ud=4,Fd=5,Od=6,zd=7,Q_=0,kM=1,HM=2,Ji=0,Sp=1,yp=2,Mp=3,xc=4,Ep=5,wp=6,Tp=7,J_=300,pa=301,No=302,Zc=303,Qc=304,fs=1e3,Ki=1001,Bd=1002,ln=1003,GM=1004,cl=1005,zn=1006,Jc=1007,Er=1008,Jn=1009,j_=1010,ex=1011,Uo=1012,Ap=1013,Oi=1014,Ei=1015,Pn=1016,bp=1017,Rp=1018,ma=1020,tx=35902,nx=35899,ix=1021,rx=1022,wi=1023,Fr=1026,wr=1027,Cp=1028,Pp=1029,ds=1030,Lp=1031,Dp=1033,lu=33776,uu=33777,cu=33778,fu=33779,kd=35840,Hd=35841,Gd=35842,Vd=35843,Wd=36196,Xd=37492,Yd=37496,qd=37488,$d=37489,Hu=37490,Kd=37491,Zd=37808,Qd=37809,Jd=37810,jd=37811,eh=37812,th=37813,nh=37814,ih=37815,rh=37816,sh=37817,ah=37818,oh=37819,lh=37820,uh=37821,ch=36492,fh=36494,dh=36495,hh=36283,ph=36284,Gu=36285,mh=36286,VM=3200,gh=0,WM=1,Sr="",Nn="srgb",Vu="srgb-linear",Wu="linear",vt="srgb",jc=7680,XM=519,YM=512,qM=513,$M=514,sx=515,KM=516,ZM=517,ax=518,ox=519,lx=35044,du=35048,x0="300 es",Ti=2e3,Fo=2001;function QM(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Xu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function JM(){const t=Xu("canvas");return t.style.display="block",t}const S0={};function Yu(...t){const e="THREE."+t.shift();console.log(e,...t)}function ux(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function We(...t){t=ux(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function ht(...t){t=ux(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function hu(...t){const e=t.join(" ");e in S0||(S0[e]=!0,We(...t))}function jM(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const e1={[Dd]:Dd,[Nd]:Od,[Ud]:Ud,[Io]:Fd,[Id]:Id,[Od]:Nd,[zd]:zd,[Fd]:Io};class gs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ef=Math.PI/180,vh=180/Math.PI;function vs(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[t&255]+gn[t>>8&255]+gn[t>>16&255]+gn[t>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[n&63|128]+gn[n>>8&255]+"-"+gn[n>>16&255]+gn[n>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function st(t,e,n){return Math.max(e,Math.min(n,t))}function t1(t,e){return(t%e+e)%e}function tf(t,e,n){return(1-n)*t+n*e}function n1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Sc(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cx(t,e){if(e.constructor===Float32Array)return t;const n=Sc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function fx(t,e){if(e.constructor===Float32Array)return t;const n=Sc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Kp=class Kp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kp.prototype.isVector2=!0;let Ue=Kp;class _s{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],d=s[a+0],m=s[a+1],_=s[a+2],M=s[a+3];if(h!==M||l!==d||u!==m||c!==_){let v=l*d+u*m+c*_+h*M;v<0&&(d=-d,m=-m,_=-_,M=-M,v=-v);let f=1-o;if(v<.9995){const p=Math.acos(v),x=Math.sin(p);f=Math.sin(f*p)/x,o=Math.sin(o*p)/x,l=l*f+d*o,u=u*f+m*o,c=c*f+_*o,h=h*f+M*o}else{l=l*f+d*o,u=u*f+m*o,c=c*f+_*o,h=h*f+M*o;const p=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=p,u*=p,c*=p,h*=p}}e[n]=l,e[n+1]=u,e[n+2]=c,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[a],d=s[a+1],m=s[a+2],_=s[a+3];return e[n]=o*_+c*h+l*m-u*d,e[n+1]=l*_+c*d+u*h-o*m,e[n+2]=u*_+c*m+o*d-l*h,e[n+3]=c*_-o*h-l*d-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(r/2),h=o(s/2),d=l(i/2),m=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=d*c*h+u*m*_,this._y=u*m*h-d*c*_,this._z=u*c*_+d*m*h,this._w=u*c*h-d*m*_;break;case"YXZ":this._x=d*c*h+u*m*_,this._y=u*m*h-d*c*_,this._z=u*c*_-d*m*h,this._w=u*c*h+d*m*_;break;case"ZXY":this._x=d*c*h-u*m*_,this._y=u*m*h+d*c*_,this._z=u*c*_+d*m*h,this._w=u*c*h-d*m*_;break;case"ZYX":this._x=d*c*h-u*m*_,this._y=u*m*h+d*c*_,this._z=u*c*_-d*m*h,this._w=u*c*h+d*m*_;break;case"YZX":this._x=d*c*h+u*m*_,this._y=u*m*h+d*c*_,this._z=u*c*_-d*m*h,this._w=u*c*h-d*m*_;break;case"XZY":this._x=d*c*h-u*m*_,this._y=u*m*h-d*c*_,this._z=u*c*_+d*m*h,this._w=u*c*h+d*m*_;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],u=n[2],c=n[6],h=n[10],d=i+o+h;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(c-l)*m,this._y=(s-u)*m,this._z=(a-r)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(c-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+u)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(s-u)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+c)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(a-r)/m,this._x=(s+u)/m,this._y=(l+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,u=n._z,c=n._w;return this._x=i*c+a*o+r*u-s*l,this._y=r*c+a*l+s*o-i*u,this._z=s*c+a*u+i*l-r*o,this._w=a*c-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,n=Math.sin(n*u)/c,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Zp=class Zp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(y0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(y0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),c=2*(o*n-s*r),h=2*(s*i-a*n);return this.x=n+l*u+a*h-o*c,this.y=i+l*c+o*u-s*h,this.z=r+l*h+s*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this.z=st(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this.z=st(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nf.copy(this).projectOnVector(e),this.sub(nf)}reflect(e){return this.sub(nf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zp.prototype.isVector3=!0;let K=Zp;const nf=new K,y0=new _s,Qp=class Qp{constructor(e,n,i,r,s,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u)}set(e,n,i,r,s,a,o,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=n,c[4]=s,c[5]=l,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],m=i[5],_=i[8],M=r[0],v=r[3],f=r[6],p=r[1],x=r[4],S=r[7],E=r[2],w=r[5],g=r[8];return s[0]=a*M+o*p+l*E,s[3]=a*v+o*x+l*w,s[6]=a*f+o*S+l*g,s[1]=u*M+c*p+h*E,s[4]=u*v+c*x+h*w,s[7]=u*f+c*S+h*g,s[2]=d*M+m*p+_*E,s[5]=d*v+m*x+_*w,s[8]=d*f+m*S+_*g,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return n*a*c-n*o*u-i*s*c+i*o*l+r*s*u-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],h=c*a-o*u,d=o*l-c*s,m=u*s-a*l,_=n*h+i*d+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=h*M,e[1]=(r*u-c*i)*M,e[2]=(o*i-r*a)*M,e[3]=d*M,e[4]=(c*n-r*l)*M,e[5]=(r*s-o*n)*M,e[6]=m*M,e[7]=(i*l-u*n)*M,e[8]=(a*n-i*s)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+n,0,0,1),this}scale(e,n){return hu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rf.makeScale(e,n)),this}rotate(e){return hu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rf.makeRotation(-e)),this}translate(e,n){return hu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Qp.prototype.isMatrix3=!0;let qe=Qp;const rf=new qe,M0=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),E0=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i1(){const t={enabled:!0,workingColorSpace:Vu,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===vt&&(r.r=ji(r.r),r.g=ji(r.g),r.b=ji(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(r.r=sa(r.r),r.g=sa(r.g),r.b=sa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Sr?Wu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Vu]:{primaries:e,whitePoint:i,transfer:Wu,toXYZ:M0,fromXYZ:E0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:M0,fromXYZ:E0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),t}const rt=i1();function ji(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function sa(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let ys;class r1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ys===void 0&&(ys=Xu("canvas")),ys.width=e.width,ys.height=e.height;const r=ys.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ys}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Xu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ji(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ji(n[i]/255)*255):n[i]=ji(n[i]);return{data:n,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let s1=0;class Ip{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(sf(r[a].image)):s.push(sf(r[a]))}else s=sf(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function sf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?r1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let a1=0;const af=new K;class Sn extends gs{constructor(e=Sn.DEFAULT_IMAGE,n=Sn.DEFAULT_MAPPING,i=Ki,r=Ki,s=zn,a=Er,o=wi,l=Jn,u=Sn.DEFAULT_ANISOTROPY,c=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=vs(),this.name="",this.source=new Ip(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(af).x}get height(){return this.source.getSize(af).y}get depth(){return this.source.getSize(af).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){We(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){We(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==J_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fs:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case Bd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fs:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case Bd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=J_;Sn.DEFAULT_ANISOTROPY=1;const Jp=class Jp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],m=l[5],_=l[9],M=l[2],v=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-M)<.01&&Math.abs(_-v)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+M)<.1&&Math.abs(_+v)<.1&&Math.abs(u+m+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(u+1)/2,S=(m+1)/2,E=(f+1)/2,w=(c+d)/4,g=(h+M)/4,y=(_+v)/4;return x>S&&x>E?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=w/i,s=g/i):S>E?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=w/r,s=y/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=g/s,r=y/s),this.set(i,r,s,n),this}let p=Math.sqrt((v-_)*(v-_)+(h-M)*(h-M)+(d-c)*(d-c));return Math.abs(p)<.001&&(p=1),this.x=(v-_)/p,this.y=(h-M)/p,this.z=(d-c)/p,this.w=Math.acos((u+m+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=st(this.x,e.x,n.x),this.y=st(this.y,e.y,n.y),this.z=st(this.z,e.z,n.z),this.w=st(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=st(this.x,e,n),this.y=st(this.y,e,n),this.z=st(this.z,e,n),this.w=st(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jp.prototype.isVector4=!0;let Ft=Jp;class o1 extends gs{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ft(0,0,e,n),this.scissorTest=!1,this.viewport=new Ft(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Sn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Ip(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends o1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class dx extends Sn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class l1 extends Sn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const nc=class nc{constructor(e,n,i,r,s,a,o,l,u,c,h,d,m,_,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u,c,h,d,m,_,M,v)}set(e,n,i,r,s,a,o,l,u,c,h,d,m,_,M,v){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=u,f[6]=c,f[10]=h,f[14]=d,f[3]=m,f[7]=_,f[11]=M,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ms.setFromMatrixColumn(e,0).length(),s=1/Ms.setFromMatrixColumn(e,1).length(),a=1/Ms.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=a*c,m=a*h,_=o*c,M=o*h;n[0]=l*c,n[4]=-l*h,n[8]=u,n[1]=m+_*u,n[5]=d-M*u,n[9]=-o*l,n[2]=M-d*u,n[6]=_+m*u,n[10]=a*l}else if(e.order==="YXZ"){const d=l*c,m=l*h,_=u*c,M=u*h;n[0]=d+M*o,n[4]=_*o-m,n[8]=a*u,n[1]=a*h,n[5]=a*c,n[9]=-o,n[2]=m*o-_,n[6]=M+d*o,n[10]=a*l}else if(e.order==="ZXY"){const d=l*c,m=l*h,_=u*c,M=u*h;n[0]=d-M*o,n[4]=-a*h,n[8]=_+m*o,n[1]=m+_*o,n[5]=a*c,n[9]=M-d*o,n[2]=-a*u,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const d=a*c,m=a*h,_=o*c,M=o*h;n[0]=l*c,n[4]=_*u-m,n[8]=d*u+M,n[1]=l*h,n[5]=M*u+d,n[9]=m*u-_,n[2]=-u,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const d=a*l,m=a*u,_=o*l,M=o*u;n[0]=l*c,n[4]=M-d*h,n[8]=_*h+m,n[1]=h,n[5]=a*c,n[9]=-o*c,n[2]=-u*c,n[6]=m*h+_,n[10]=d-M*h}else if(e.order==="XZY"){const d=a*l,m=a*u,_=o*l,M=o*u;n[0]=l*c,n[4]=-h,n[8]=u*c,n[1]=d*h+M,n[5]=a*c,n[9]=m*h-_,n[2]=_*h-m,n[6]=o*c,n[10]=M*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(u1,e,c1)}lookAt(e,n,i){const r=this.elements;return Yn.subVectors(e,n),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),or.crossVectors(i,Yn),or.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),or.crossVectors(i,Yn)),or.normalize(),fl.crossVectors(Yn,or),r[0]=or.x,r[4]=fl.x,r[8]=Yn.x,r[1]=or.y,r[5]=fl.y,r[9]=Yn.y,r[2]=or.z,r[6]=fl.z,r[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],m=i[13],_=i[2],M=i[6],v=i[10],f=i[14],p=i[3],x=i[7],S=i[11],E=i[15],w=r[0],g=r[4],y=r[8],L=r[12],b=r[1],P=r[5],N=r[9],G=r[13],F=r[2],ee=r[6],B=r[10],O=r[14],Y=r[3],H=r[7],J=r[11],j=r[15];return s[0]=a*w+o*b+l*F+u*Y,s[4]=a*g+o*P+l*ee+u*H,s[8]=a*y+o*N+l*B+u*J,s[12]=a*L+o*G+l*O+u*j,s[1]=c*w+h*b+d*F+m*Y,s[5]=c*g+h*P+d*ee+m*H,s[9]=c*y+h*N+d*B+m*J,s[13]=c*L+h*G+d*O+m*j,s[2]=_*w+M*b+v*F+f*Y,s[6]=_*g+M*P+v*ee+f*H,s[10]=_*y+M*N+v*B+f*J,s[14]=_*L+M*G+v*O+f*j,s[3]=p*w+x*b+S*F+E*Y,s[7]=p*g+x*P+S*ee+E*H,s[11]=p*y+x*N+S*B+E*J,s[15]=p*L+x*G+S*O+E*j,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],m=e[14],_=e[3],M=e[7],v=e[11],f=e[15],p=l*m-u*d,x=o*m-u*h,S=o*d-l*h,E=a*m-u*c,w=a*d-l*c,g=a*h-o*c;return n*(M*p-v*x+f*S)-i*(_*p-v*E+f*w)+r*(_*x-M*E+f*g)-s*(_*S-M*w+v*g)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],u=e[6],c=e[10];return n*(a*c-o*u)-i*(s*c-o*l)+r*(s*u-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],m=e[11],_=e[12],M=e[13],v=e[14],f=e[15],p=n*o-i*a,x=n*l-r*a,S=n*u-s*a,E=i*l-r*o,w=i*u-s*o,g=r*u-s*l,y=c*M-h*_,L=c*v-d*_,b=c*f-m*_,P=h*v-d*M,N=h*f-m*M,G=d*f-m*v,F=p*G-x*N+S*P+E*b-w*L+g*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ee=1/F;return e[0]=(o*G-l*N+u*P)*ee,e[1]=(r*N-i*G-s*P)*ee,e[2]=(M*g-v*w+f*E)*ee,e[3]=(d*w-h*g-m*E)*ee,e[4]=(l*b-a*G-u*L)*ee,e[5]=(n*G-r*b+s*L)*ee,e[6]=(v*S-_*g-f*x)*ee,e[7]=(c*g-d*S+m*x)*ee,e[8]=(a*N-o*b+u*y)*ee,e[9]=(i*b-n*N-s*y)*ee,e[10]=(_*w-M*S+f*p)*ee,e[11]=(h*S-c*w-m*p)*ee,e[12]=(o*L-a*P-l*y)*ee,e[13]=(n*P-i*L+r*y)*ee,e[14]=(M*x-_*E-v*p)*ee,e[15]=(c*E-h*x+d*p)*ee,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,c=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,c*o+i,c*l-r*a,0,u*l-r*o,c*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,u=s+s,c=a+a,h=o+o,d=s*u,m=s*c,_=s*h,M=a*c,v=a*h,f=o*h,p=l*u,x=l*c,S=l*h,E=i.x,w=i.y,g=i.z;return r[0]=(1-(M+f))*E,r[1]=(m+S)*E,r[2]=(_-x)*E,r[3]=0,r[4]=(m-S)*w,r[5]=(1-(d+f))*w,r[6]=(v+p)*w,r[7]=0,r[8]=(_+x)*g,r[9]=(v-p)*g,r[10]=(1-(d+M))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Ms.set(r[0],r[1],r[2]).length();const o=Ms.set(r[4],r[5],r[6]).length(),l=Ms.set(r[8],r[9],r[10]).length();s<0&&(a=-a),mi.copy(this);const u=1/a,c=1/o,h=1/l;return mi.elements[0]*=u,mi.elements[1]*=u,mi.elements[2]*=u,mi.elements[4]*=c,mi.elements[5]*=c,mi.elements[6]*=c,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,n.setFromRotationMatrix(mi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=Ti,l=!1){const u=this.elements,c=2*s/(n-e),h=2*s/(i-r),d=(n+e)/(n-e),m=(i+r)/(i-r);let _,M;if(l)_=s/(a-s),M=a*s/(a-s);else if(o===Ti)_=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===Fo)_=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=h,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Ti,l=!1){const u=this.elements,c=2/(n-e),h=2/(i-r),d=-(n+e)/(n-e),m=-(i+r)/(i-r);let _,M;if(l)_=1/(a-s),M=a/(a-s);else if(o===Ti)_=-2/(a-s),M=-(a+s)/(a-s);else if(o===Fo)_=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=h,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=_,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};nc.prototype.isMatrix4=!0;let _t=nc;const Ms=new K,mi=new _t,u1=new K(0,0,0),c1=new K(1,1,1),or=new K,fl=new K,Yn=new K,w0=new _t,T0=new _s;class Or{constructor(e=0,n=0,i=0,r=Or.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],c=r[9],h=r[2],d=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-st(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,m),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return w0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(w0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return T0.setFromEuler(this),this.setFromQuaternion(T0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Or.DEFAULT_ORDER="XYZ";class hx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let f1=0;const A0=new K,Es=new _s,ki=new _t,dl=new K,Na=new K,d1=new K,h1=new _s,b0=new K(1,0,0),R0=new K(0,1,0),C0=new K(0,0,1),P0={type:"added"},p1={type:"removed"},ws={type:"childadded",child:null},of={type:"childremoved",child:null};class Xt extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();const e=new K,n=new Or,i=new _s,r=new K(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new qe}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Es.setFromAxisAngle(e,n),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,n){return Es.setFromAxisAngle(e,n),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(b0,e)}rotateY(e){return this.rotateOnAxis(R0,e)}rotateZ(e){return this.rotateOnAxis(C0,e)}translateOnAxis(e,n){return A0.copy(e).applyQuaternion(this.quaternion),this.position.add(A0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(b0,e)}translateY(e){return this.translateOnAxis(R0,e)}translateZ(e){return this.translateOnAxis(C0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?dl.copy(e):dl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Na,dl,this.up):ki.lookAt(dl,Na,this.up),this.quaternion.setFromRotationMatrix(ki),r&&(ki.extractRotation(r.matrixWorld),Es.setFromRotationMatrix(ki),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(P0),ws.child=e,this.dispatchEvent(ws),ws.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(p1),of.child=e,this.dispatchEvent(of),of.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(P0),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,e,d1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,h1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),u=a(e.textures),c=a(e.images),h=a(e.shapes),d=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const l=[];for(const u in o){const c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Xt.DEFAULT_UP=new K(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class on extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const m1={type:"move"};class lf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const M of e.hand.values()){const v=n.getJointPose(M,i),f=this._getHandJoint(u,M);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),m=.02,_=.005;u.inputState.pinching&&d>m+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=m-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(m1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new on;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const px={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},lr={h:0,s:0,l:0},hl={h:0,s:0,l:0};function uf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ge{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=rt.workingColorSpace){return this.r=e,this.g=n,this.b=i,rt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=rt.workingColorSpace){if(e=t1(e,1),n=st(n,0,1),i=st(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=uf(a,s,e+1/3),this.g=uf(a,s,e),this.b=uf(a,s,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,n=Nn){function i(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:We("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Nn){const i=px[e.toLowerCase()];return i!==void 0?this.setHex(i,n):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return rt.workingToColorSpace(vn.copy(this),e),Math.round(st(vn.r*255,0,255))*65536+Math.round(st(vn.g*255,0,255))*256+Math.round(st(vn.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=rt.workingColorSpace){rt.workingToColorSpace(vn.copy(this),n);const i=vn.r,r=vn.g,s=vn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,u;const c=(o+a)/2;if(o===a)l=0,u=0;else{const h=a-o;switch(u=c<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,n=rt.workingColorSpace){return rt.workingToColorSpace(vn.copy(this),n),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Nn){rt.workingToColorSpace(vn.copy(this),e);const n=vn.r,i=vn.g,r=vn.b;return e!==Nn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(lr),this.setHSL(lr.h+e,lr.s+n,lr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(lr),e.getHSL(hl);const i=tf(lr.h,hl.h,n),r=tf(lr.s,hl.s,n),s=tf(lr.l,hl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new Ge;Ge.NAMES=px;class Np{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=n}clone(){return new Np(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class mx extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Or,this.environmentIntensity=1,this.environmentRotation=new Or,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const gi=new K,Hi=new K,cf=new K,Gi=new K,Ts=new K,As=new K,L0=new K,ff=new K,df=new K,hf=new K,pf=new Ft,mf=new Ft,gf=new Ft;class li{constructor(e=new K,n=new K,i=new K){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),gi.subVectors(e,n),r.cross(gi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){gi.subVectors(r,n),Hi.subVectors(i,n),cf.subVectors(e,n);const a=gi.dot(gi),o=gi.dot(Hi),l=gi.dot(cf),u=Hi.dot(Hi),c=Hi.dot(cf),h=a*u-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,m=(u*l-o*c)*d,_=(a*c-o*l)*d;return s.set(1-m-_,_,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return pf.setScalar(0),mf.setScalar(0),gf.setScalar(0),pf.fromBufferAttribute(e,n),mf.fromBufferAttribute(e,i),gf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(pf,s.x),a.addScaledVector(mf,s.y),a.addScaledVector(gf,s.z),a}static isFrontFacing(e,n,i,r){return gi.subVectors(i,n),Hi.subVectors(e,n),gi.cross(Hi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),gi.cross(Hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return li.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return li.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Ts.subVectors(r,i),As.subVectors(s,i),ff.subVectors(e,i);const l=Ts.dot(ff),u=As.dot(ff);if(l<=0&&u<=0)return n.copy(i);df.subVectors(e,r);const c=Ts.dot(df),h=As.dot(df);if(c>=0&&h<=c)return n.copy(r);const d=l*h-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),n.copy(i).addScaledVector(Ts,a);hf.subVectors(e,s);const m=Ts.dot(hf),_=As.dot(hf);if(_>=0&&m<=_)return n.copy(s);const M=m*u-l*_;if(M<=0&&u>=0&&_<=0)return o=u/(u-_),n.copy(i).addScaledVector(As,o);const v=c*_-m*h;if(v<=0&&h-c>=0&&m-_>=0)return L0.subVectors(s,r),o=(h-c)/(h-c+(m-_)),n.copy(r).addScaledVector(L0,o);const f=1/(v+M+d);return a=M*f,o=d*f,n.copy(i).addScaledVector(Ts,a).addScaledVector(As,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Hr{constructor(e=new K(1/0,1/0,1/0),n=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(vi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(vi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=vi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(s,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pl.copy(i.boundingBox)),pl.applyMatrix4(e.matrixWorld),this.union(pl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ua),ml.subVectors(this.max,Ua),bs.subVectors(e.a,Ua),Rs.subVectors(e.b,Ua),Cs.subVectors(e.c,Ua),ur.subVectors(Rs,bs),cr.subVectors(Cs,Rs),Xr.subVectors(bs,Cs);let n=[0,-ur.z,ur.y,0,-cr.z,cr.y,0,-Xr.z,Xr.y,ur.z,0,-ur.x,cr.z,0,-cr.x,Xr.z,0,-Xr.x,-ur.y,ur.x,0,-cr.y,cr.x,0,-Xr.y,Xr.x,0];return!vf(n,bs,Rs,Cs,ml)||(n=[1,0,0,0,1,0,0,0,1],!vf(n,bs,Rs,Cs,ml))?!1:(gl.crossVectors(ur,cr),n=[gl.x,gl.y,gl.z],vf(n,bs,Rs,Cs,ml))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Vi=[new K,new K,new K,new K,new K,new K,new K,new K],vi=new K,pl=new Hr,bs=new K,Rs=new K,Cs=new K,ur=new K,cr=new K,Xr=new K,Ua=new K,ml=new K,gl=new K,Yr=new K;function vf(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Yr.fromArray(t,s);const o=r.x*Math.abs(Yr.x)+r.y*Math.abs(Yr.y)+r.z*Math.abs(Yr.z),l=e.dot(Yr),u=n.dot(Yr),c=i.dot(Yr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}const Gt=new K,vl=new Ue;let g1=0;class ti extends gs{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=lx,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=e!==void 0?Sc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)vl.fromBufferAttribute(this,n),vl.applyMatrix3(e),this.setXY(n,vl.x,vl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Gt.fromBufferAttribute(this,n),Gt.applyMatrix3(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Gt.fromBufferAttribute(this,n),Gt.applyMatrix4(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Gt.fromBufferAttribute(this,n),Gt.applyNormalMatrix(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Gt.fromBufferAttribute(this,n),Gt.transformDirection(e),this.setXYZ(n,Gt.x,Gt.y,Gt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):cx(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):fx(e,this.array)}}class gx extends ti{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class vx extends ti{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class mt extends ti{constructor(e,n,i){super(new Float32Array(e),n,i)}}const v1=new Hr,Fa=new K,_f=new K;class xs{constructor(e=new K,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):v1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fa.subVectors(e,this.center);const n=Fa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Fa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_f.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fa.copy(e.center).add(_f)),this.expandByPoint(Fa.copy(e.center).sub(_f))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let _1=0;const si=new _t,xf=new Xt,Ps=new K,qn=new Hr,Oa=new Hr,Jt=new K;class Zt extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(QM(e)?vx:gx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,n,i){return si.makeTranslation(e,n,i),this.applyMatrix4(si),this}scale(e,n,i){return si.makeScale(e,n,i),this.applyMatrix4(si),this}lookAt(e){return xf.lookAt(e),xf.updateMatrix(),this.applyMatrix4(xf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(qn.min,Oa.min),qn.expandByPoint(Jt),Jt.addVectors(qn.max,Oa.max),qn.expandByPoint(Jt)):(qn.expandByPoint(Oa.min),qn.expandByPoint(Oa.max))}qn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Jt));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)Jt.fromBufferAttribute(o,u),l&&(Ps.fromBufferAttribute(e,u),Jt.add(Ps)),r=Math.max(r,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ti(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],u=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new K,l[L]=new K;const c=new K,h=new K,d=new K,m=new Ue,_=new Ue,M=new Ue,v=new K,f=new K;function p(L,b,P){u[L]=u[b]=u[P]=1,c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,P),m.fromBufferAttribute(s,L),_.fromBufferAttribute(s,b),M.fromBufferAttribute(s,P),h.sub(c),d.sub(c),_.sub(m),M.sub(m);const N=1/(_.x*M.y-M.x*_.y);isFinite(N)&&(v.copy(h).multiplyScalar(M.y).addScaledVector(d,-_.y).multiplyScalar(N),f.copy(d).multiplyScalar(_.x).addScaledVector(h,-M.x).multiplyScalar(N),o[L].add(v),o[b].add(v),o[P].add(v),l[L].add(f),l[b].add(f),l[P].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,b=x.length;L<b;++L){const P=x[L],N=P.start,G=P.count;for(let F=N,ee=N+G;F<ee;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const S=new K,E=new K,w=new K,g=new K;function y(L){w.fromBufferAttribute(r,L),g.copy(w);const b=o[L];S.copy(b),S.sub(w.multiplyScalar(w.dot(b))).normalize(),E.crossVectors(g,b);const N=E.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,N)}for(let L=0,b=i.count;L<b;++L)u[L]&&y(L);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new ti(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const r=new K,s=new K,a=new K,o=new K,l=new K,u=new K,c=new K,h=new K;if(e)for(let d=0,m=e.count;d<m;d+=3){const _=e.getX(d+0),M=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,M),a.fromBufferAttribute(n,v),c.subVectors(a,s),h.subVectors(r,s),c.cross(h),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),o.add(c),l.add(c),u.add(c),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,m=n.count;d<m;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),c.subVectors(a,s),h.subVectors(r,s),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Jt.fromBufferAttribute(e,n),Jt.normalize(),e.setXYZ(n,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){const u=o.array,c=o.itemSize,h=o.normalized,d=new u.constructor(l.length*c);let m=0,_=0;for(let M=0,v=l.length;M<v;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*c;for(let f=0;f<c;f++)d[_++]=u[m++]}return new ti(d,c,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Zt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],u=e(l,i);n.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let c=0,h=u.length;c<h;c++){const d=u[c],m=e(d,i);l.push(m)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const u=a[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){const m=u[h];c.push(m.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(n))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let d=0,m=h.length;d<m;d++)c.push(h[d].clone(n));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,c=a.length;u<c;u++){const h=a[u];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class x1{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=lx,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=D0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=D0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function D0(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=vs()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const wn=new K;class qu{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Sc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)wn.fromBufferAttribute(this,n),wn.applyMatrix4(e),this.setXYZ(n,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)wn.fromBufferAttribute(this,n),wn.applyNormalMatrix(e),this.setXYZ(n,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)wn.fromBufferAttribute(this,n),wn.transformDirection(e),this.setXYZ(n,wn.x,wn.y,wn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Yu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new ti(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new qu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Yu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):cx(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):fx(e,this.data.array)}}const Sf=new K,S1=new K,y1=new qe;class gr{constructor(e=new K(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Sf.subVectors(i,n).cross(S1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Sf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||y1.getNormalMatrix(e),r=this.coplanarPoint(Sf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let M1=0;class Gr extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=po,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=K_,this.blendDst=Z_,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=XM,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jc,this.stencilZFail=jc,this.stencilZPass=jc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){We(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){We(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new gr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class _x extends Gr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ls;const za=new K,Ds=new K,Is=new K,Ns=new Ue,Ba=new Ue,xx=new _t,_l=new K,ka=new K,xl=new K,I0=new Ue,yf=new Ue,N0=new Ue;class E1 extends Xt{constructor(e=new _x){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new Zt;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new x1(n,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new qu(i,3,0,!1)),Ls.setAttribute("uv",new qu(i,2,3,!1))}this.geometry=Ls,this.material=e,this.center=new Ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),xx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Is.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Is.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Sl(_l.set(-.5,-.5,0),Is,a,Ds,r,s),Sl(ka.set(.5,-.5,0),Is,a,Ds,r,s),Sl(xl.set(.5,.5,0),Is,a,Ds,r,s),I0.set(0,0),yf.set(1,0),N0.set(1,1);let o=e.ray.intersectTriangle(_l,ka,xl,!1,za);if(o===null&&(Sl(ka.set(-.5,.5,0),Is,a,Ds,r,s),yf.set(0,1),o=e.ray.intersectTriangle(_l,xl,ka,!1,za),o===null))return;const l=e.ray.origin.distanceTo(za);l<e.near||l>e.far||n.push({distance:l,point:za.clone(),uv:li.getInterpolation(za,_l,ka,xl,I0,yf,N0,new Ue),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function Sl(t,e,n,i,r,s){Ns.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(Ba.x=s*Ns.x-r*Ns.y,Ba.y=r*Ns.x+s*Ns.y):Ba.copy(Ns),t.copy(e),t.x+=Ba.x,t.y+=Ba.y,t.applyMatrix4(xx)}const Wi=new K,Mf=new K,yl=new K,Ml=new K;class Up{constructor(e=new K,n=new K(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Wi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,n),Wi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Mf.copy(e).add(n).multiplyScalar(.5),yl.copy(n).sub(e).normalize(),Ml.copy(this.origin).sub(Mf);const s=e.distanceTo(n)*.5,a=-this.direction.dot(yl),o=Ml.dot(this.direction),l=-Ml.dot(yl),u=Ml.lengthSq(),c=Math.abs(1-a*a);let h,d,m,_;if(c>0)if(h=a*l-o,d=a*o-l,_=s*c,h>=0)if(d>=-_)if(d<=_){const M=1/c;h*=M,d*=M,m=h*(h+a*d+2*o)+d*(a*h+d+2*l)+u}else d=s,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*l)+u;else d<=-_?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),m=-h*h+d*(d+2*l)+u):d<=_?(h=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+u):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),m=-h*h+d*(d+2*l)+u);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Mf).addScaledVector(yl,d),m}intersectSphere(e,n){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);const i=Wi.dot(this.direction),r=Wi.dot(Wi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,h=e.x-a.x,d=e.y-a.y,m=e.z-a.z,_=n.x-a.x,M=n.y-a.y,v=n.z-a.z,f=i.x-a.x,p=i.y-a.y,x=i.z-a.z,S=Math.abs(l),E=Math.abs(u),w=Math.abs(c);let g,y,L,b,P,N,G,F,ee,B,O,Y;if(S>=E&&S>=w?(L=l,N=h,ee=_,Y=f,l>=0?(g=u,y=c,b=d,P=m,G=M,F=v,B=p,O=x):(g=c,y=u,b=m,P=d,G=v,F=M,B=x,O=p)):E>=w?(L=u,N=d,ee=M,Y=p,u>=0?(g=c,y=l,b=m,P=h,G=v,F=_,B=x,O=f):(g=l,y=c,b=h,P=m,G=_,F=v,B=f,O=x)):(L=c,N=m,ee=v,Y=x,c>=0?(g=l,y=u,b=h,P=d,G=_,F=M,B=f,O=p):(g=u,y=l,b=d,P=h,G=M,F=_,B=p,O=f)),L===0)return null;const H=g/L,J=y/L,j=1/L,ce=b-H*N,ge=P-J*N,te=G-H*ee,fe=F-J*ee,de=B-H*Y,he=O-J*Y,me=de*fe-he*te,be=ce*he-ge*de,Ke=te*ge-fe*ce;if(r){if(me<0||be<0||Ke<0)return null}else if((me<0||be<0||Ke<0)&&(me>0||be>0||Ke>0))return null;const Re=me+be+Ke;if(Re===0)return null;const Ye=j*(me*N+be*ee+Ke*Y);return(Re>0?Ye<0:Ye>0)?null:this.at(Ye/Re,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yc extends Gr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Or,this.combine=Q_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const U0=new _t,qr=new Up,El=new xs,F0=new K,wl=new K,Tl=new K,Al=new K,Ef=new K,bl=new K,O0=new K,Rl=new K;class ze extends Xt{constructor(e=new Zt,n=new yc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){bl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=o[l],h=s[l];c!==0&&(Ef.fromBufferAttribute(h,e),a?bl.addScaledVector(Ef,c):bl.addScaledVector(Ef.sub(n),c))}n.add(bl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),El.copy(i.boundingSphere),El.applyMatrix4(s),qr.copy(e.ray).recast(e.near),!(El.containsPoint(qr.origin)===!1&&(qr.intersectSphere(El,F0)===null||qr.origin.distanceToSquared(F0)>(e.far-e.near)**2))&&(U0.copy(s).invert(),qr.copy(e.ray).applyMatrix4(U0),!(i.boundingBox!==null&&qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,qr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){const v=d[_],f=a[v.materialIndex],p=Math.max(v.start,m.start),x=Math.min(o.count,Math.min(v.start+v.count,m.start+m.count));for(let S=p,E=x;S<E;S+=3){const w=o.getX(S),g=o.getX(S+1),y=o.getX(S+2);r=Cl(this,f,e,i,u,c,h,w,g,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const _=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let v=_,f=M;v<f;v+=3){const p=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);r=Cl(this,a,e,i,u,c,h,p,x,S),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){const v=d[_],f=a[v.materialIndex],p=Math.max(v.start,m.start),x=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let S=p,E=x;S<E;S+=3){const w=S,g=S+1,y=S+2;r=Cl(this,f,e,i,u,c,h,w,g,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const _=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let v=_,f=M;v<f;v+=3){const p=v,x=v+1,S=v+2;r=Cl(this,a,e,i,u,c,h,p,x,S),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function w1(t,e,n,i,r,s,a,o){let l;if(e.side===Vn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===cs,o),l===null)return null;Rl.copy(o),Rl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Rl);return u<n.near||u>n.far?null:{distance:u,point:Rl.clone(),object:t}}function Cl(t,e,n,i,r,s,a,o,l,u){t.getVertexPosition(o,wl),t.getVertexPosition(l,Tl),t.getVertexPosition(u,Al);const c=w1(t,e,n,i,wl,Tl,Al,O0);if(c){const h=new K;li.getBarycoord(O0,wl,Tl,Al,h),r&&(c.uv=li.getInterpolatedAttribute(r,o,l,u,h,new Ue)),s&&(c.uv1=li.getInterpolatedAttribute(s,o,l,u,h,new Ue)),a&&(c.normal=li.getInterpolatedAttribute(a,o,l,u,h,new K),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:l,c:u,normal:new K,materialIndex:0};li.getNormal(wl,Tl,Al,d.normal),c.face=d,c.barycoord=h}return c}class Fp extends Sn{constructor(e=null,n=1,i=1,r,s,a,o,l,u=ln,c=ln,h,d){super(null,a,o,l,u,c,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class z0 extends ti{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Us=new _t,B0=new _t,Pl=[],k0=new Hr,T1=new _t,Ha=new ze,Ga=new xs;class Ll extends ze{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new z0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,T1)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Hr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Us),k0.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(k0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Us),Ga.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Ga)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(i),e.ray.intersectsSphere(Ga)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Us),B0.multiplyMatrices(i,Us),Ha.matrixWorld=B0,Ha.raycast(e,Pl);for(let a=0,o=Pl.length;a<o;a++){const l=Pl[a];l.instanceId=s,l.object=this,n.push(l)}Pl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new z0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fp(new Float32Array(r*this.count),r,this.count,Cp,Ei));const s=this.morphTexture.source.data.data;let a=0;for(let u=0;u<i.length;u++)a+=i[u];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $r=new xs,A1=new Ue(.5,.5),Dl=new K;class Oo{constructor(e=new gr,n=new gr,i=new gr,r=new gr,s=new gr,a=new gr){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ti,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],u=s[3],c=s[4],h=s[5],d=s[6],m=s[7],_=s[8],M=s[9],v=s[10],f=s[11],p=s[12],x=s[13],S=s[14],E=s[15];if(r[0].setComponents(u-a,m-c,f-_,E-p).normalize(),r[1].setComponents(u+a,m+c,f+_,E+p).normalize(),r[2].setComponents(u+o,m+h,f+M,E+x).normalize(),r[3].setComponents(u-o,m-h,f-M,E-x).normalize(),i)r[4].setComponents(l,d,v,S).normalize(),r[5].setComponents(u-l,m-d,f-v,E-S).normalize();else if(r[4].setComponents(u-l,m-d,f-v,E-S).normalize(),n===Ti)r[5].setComponents(u+l,m+d,f+v,E+S).normalize();else if(n===Fo)r[5].setComponents(l,d,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(e){$r.center.set(0,0,0);const n=A1.distanceTo(e.center);return $r.radius=.7071067811865476+n,$r.applyMatrix4(e.matrixWorld),this.intersectsSphere($r)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Dl.x=r.normal.x>0?e.max.x:e.min.x,Dl.y=r.normal.y>0?e.max.y:e.min.y,Dl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const H0=new _t;class Op{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];H0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Oo),i[r].setFromProjectionMatrix(H0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Oo),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Op().copy(this)}}class Sx extends Gr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $u=new K,Ku=new K,G0=new _t,Va=new Up,Il=new xs,wf=new K,V0=new K;class b1 extends Xt{constructor(e=new Zt,n=new Sx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)$u.fromBufferAttribute(n,r-1),Ku.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=$u.distanceTo(Ku);e.setAttribute("lineDistance",new mt(i,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(r),Il.radius+=s,e.ray.intersectsSphere(Il)===!1)return;G0.copy(r).invert(),Va.copy(e.ray).applyMatrix4(G0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){const m=Math.max(0,a.start),_=Math.min(c.count,a.start+a.count);for(let M=m,v=_-1;M<v;M+=u){const f=c.getX(M),p=c.getX(M+1),x=Nl(this,e,Va,l,f,p,M);x&&n.push(x)}if(this.isLineLoop){const M=c.getX(_-1),v=c.getX(m),f=Nl(this,e,Va,l,M,v,_-1);f&&n.push(f)}}else{const m=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let M=m,v=_-1;M<v;M+=u){const f=Nl(this,e,Va,l,M,M+1,M);f&&n.push(f)}if(this.isLineLoop){const M=Nl(this,e,Va,l,_-1,m,_-1);M&&n.push(M)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Nl(t,e,n,i,r,s,a){const o=t.geometry.attributes.position;if($u.fromBufferAttribute(o,r),Ku.fromBufferAttribute(o,s),n.distanceSqToSegment($u,Ku,wf,V0)>i)return;wf.applyMatrix4(t.matrixWorld);const u=e.ray.origin.distanceTo(wf);if(!(u<e.near||u>e.far))return{distance:u,point:V0.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}const W0=new K,X0=new K;class R1 extends b1{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)W0.fromBufferAttribute(n,r),X0.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+W0.distanceTo(X0);e.setAttribute("lineDistance",new mt(i,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class C1 extends Gr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Y0=new _t,_h=new Up,Ul=new xs,Fl=new K;class P1 extends Xt{constructor(e=new Zt,n=new C1){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(r),Ul.radius+=s,e.ray.intersectsSphere(Ul)===!1)return;Y0.copy(r).invert(),_h.copy(e.ray).applyMatrix4(Y0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=i.index,h=i.attributes.position;if(u!==null){const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=d,M=m;_<M;_++){const v=u.getX(_);Fl.fromBufferAttribute(h,v),q0(Fl,v,l,r,e,n,this)}}else{const d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=d,M=m;_<M;_++)Fl.fromBufferAttribute(h,_),q0(Fl,_,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function q0(t,e,n,i,r,s,a){const o=_h.distanceSqToPoint(t);if(o<n){const l=new K;_h.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class yx extends Sn{constructor(e=[],n=pa,i,r,s,a,o,l,u,c){super(e,n,i,r,s,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Mx extends Sn{constructor(e,n,i,r,s,a,o,l,u){super(e,n,i,r,s,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ga extends Sn{constructor(e,n,i=Oi,r,s,a,o=ln,l=ln,u,c=Fr,h=1){if(c!==Fr&&c!==wr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:h};super(d,r,s,a,o,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ip(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Ex extends ga{constructor(e,n=Oi,i=pa,r,s,a=ln,o=ln,l,u=Fr){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,n,i,r,s,a,o,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class wx extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Mt extends Zt{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],u=[],c=[],h=[];let d=0,m=0;_("z","y","x",-1,-1,i,n,e,a,s,0),_("z","y","x",1,-1,i,n,-e,a,s,1),_("x","z","y",1,1,e,i,n,r,a,2),_("x","z","y",1,-1,e,i,-n,r,a,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(h,2));function _(M,v,f,p,x,S,E,w,g,y,L){const b=S/g,P=E/y,N=S/2,G=E/2,F=w/2,ee=g+1,B=y+1;let O=0,Y=0;const H=new K;for(let J=0;J<B;J++){const j=J*P-G;for(let ce=0;ce<ee;ce++){const ge=ce*b-N;H[M]=ge*p,H[v]=j*x,H[f]=F,u.push(H.x,H.y,H.z),H[M]=0,H[v]=0,H[f]=w>0?1:-1,c.push(H.x,H.y,H.z),h.push(ce/g),h.push(1-J/y),O+=1}}for(let J=0;J<y;J++)for(let j=0;j<g;j++){const ce=d+j+ee*J,ge=d+j+ee*(J+1),te=d+(j+1)+ee*(J+1),fe=d+(j+1)+ee*J;l.push(ce,ge,fe),l.push(ge,te,fe),Y+=6}o.addGroup(m,Y,L),m+=Y,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Zu extends Zt{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],u=[],c=n/2,h=Math.PI/2*e,d=n,m=2*h+d,_=i*2+s,M=r+1,v=new K,f=new K;for(let p=0;p<=_;p++){let x=0,S=0,E=0,w=0;if(p<=i){const L=p/i,b=L*Math.PI/2;S=-c-e*Math.cos(b),E=e*Math.sin(b),w=-e*Math.cos(b),x=L*h}else if(p<=i+s){const L=(p-i)/s;S=-c+L*n,E=e,w=0,x=h+L*d}else{const L=(p-i-s)/i,b=L*Math.PI/2;S=c+e*Math.sin(b),E=e*Math.cos(b),w=e*Math.sin(b),x=h+d+L*h}const g=Math.max(0,Math.min(1,x/m));let y=0;p===0?y=.5/r:p===_&&(y=-.5/r);for(let L=0;L<=r;L++){const b=L/r,P=b*Math.PI*2,N=Math.sin(P),G=Math.cos(P);f.x=-E*G,f.y=S,f.z=E*N,o.push(f.x,f.y,f.z),v.set(-E*G,w,E*N),v.normalize(),l.push(v.x,v.y,v.z),u.push(b+y,g)}if(p>0){const L=(p-1)*M;for(let b=0;b<r;b++){const P=L+b,N=L+b+1,G=p*M+b,F=p*M+b+1;a.push(P,N,G),a.push(N,F,G)}}}this.setIndex(a),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class zp extends Zt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],a=[],o=[],l=[],u=new K,c=new Ue;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=n;h++,d+=3){const m=i+h/n*r;u.x=e*Math.cos(m),u.y=e*Math.sin(m),a.push(u.x,u.y,u.z),o.push(0,0,1),c.x=(a[d]/e+1)/2,c.y=(a[d+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(o,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Un extends Zt{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],h=[],d=[],m=[];let _=0;const M=[],v=i/2;let f=0;p(),a===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(m,2));function p(){const S=new K,E=new K;let w=0;const g=(n-e)/i;for(let y=0;y<=s;y++){const L=[],b=y/s,P=b*(n-e)+e;for(let N=0;N<=r;N++){const G=N/r,F=G*l+o,ee=Math.sin(F),B=Math.cos(F);E.x=P*ee,E.y=-b*i+v,E.z=P*B,h.push(E.x,E.y,E.z),S.set(ee,g,B).normalize(),d.push(S.x,S.y,S.z),m.push(G,1-b),L.push(_++)}M.push(L)}for(let y=0;y<r;y++)for(let L=0;L<s;L++){const b=M[L][y],P=M[L+1][y],N=M[L+1][y+1],G=M[L][y+1];(e>0||L!==0)&&(c.push(b,P,G),w+=3),(n>0||L!==s-1)&&(c.push(P,N,G),w+=3)}u.addGroup(f,w,0),f+=w}function x(S){const E=_,w=new Ue,g=new K;let y=0;const L=S===!0?e:n,b=S===!0?1:-1;for(let N=1;N<=r;N++)h.push(0,v*b,0),d.push(0,b,0),m.push(.5,.5),_++;const P=_;for(let N=0;N<=r;N++){const F=N/r*l+o,ee=Math.cos(F),B=Math.sin(F);g.x=L*B,g.y=v*b,g.z=L*ee,h.push(g.x,g.y,g.z),d.push(0,b,0),w.x=ee*.5+.5,w.y=B*.5*b+.5,m.push(w.x,w.y),_++}for(let N=0;N<r;N++){const G=E+N,F=P+N;S===!0?c.push(F,F+1,G):c.push(F+1,F,G),y+=3}u.addGroup(f,y,S===!0?1:2),f+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class mo extends Un{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new mo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bp extends Zt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],a=[];o(r),u(i),c(),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(s.slice(),3)),this.setAttribute("uv",new mt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(p){const x=new K,S=new K,E=new K;for(let w=0;w<n.length;w+=3)m(n[w+0],x),m(n[w+1],S),m(n[w+2],E),l(x,S,E,p)}function l(p,x,S,E){const w=E+1,g=[];for(let y=0;y<=w;y++){g[y]=[];const L=p.clone().lerp(S,y/w),b=x.clone().lerp(S,y/w),P=w-y;for(let N=0;N<=P;N++)N===0&&y===w?g[y][N]=L:g[y][N]=L.clone().lerp(b,N/P)}for(let y=0;y<w;y++)for(let L=0;L<2*(w-y)-1;L++){const b=Math.floor(L/2);L%2===0?(d(g[y][b+1]),d(g[y+1][b]),d(g[y][b])):(d(g[y][b+1]),d(g[y+1][b+1]),d(g[y+1][b]))}}function u(p){const x=new K;for(let S=0;S<s.length;S+=3)x.x=s[S+0],x.y=s[S+1],x.z=s[S+2],x.normalize().multiplyScalar(p),s[S+0]=x.x,s[S+1]=x.y,s[S+2]=x.z}function c(){const p=new K;for(let x=0;x<s.length;x+=3){p.x=s[x+0],p.y=s[x+1],p.z=s[x+2];const S=v(p)/2/Math.PI+.5,E=f(p)/Math.PI+.5;a.push(S,1-E)}_(),h()}function h(){for(let p=0;p<a.length;p+=6){const x=a[p+0],S=a[p+2],E=a[p+4],w=Math.max(x,S,E),g=Math.min(x,S,E);w>.9&&g<.1&&(x<.2&&(a[p+0]+=1),S<.2&&(a[p+2]+=1),E<.2&&(a[p+4]+=1))}}function d(p){s.push(p.x,p.y,p.z)}function m(p,x){const S=p*3;x.x=e[S+0],x.y=e[S+1],x.z=e[S+2]}function _(){const p=new K,x=new K,S=new K,E=new K,w=new Ue,g=new Ue,y=new Ue;for(let L=0,b=0;L<s.length;L+=9,b+=6){p.set(s[L+0],s[L+1],s[L+2]),x.set(s[L+3],s[L+4],s[L+5]),S.set(s[L+6],s[L+7],s[L+8]),w.set(a[b+0],a[b+1]),g.set(a[b+2],a[b+3]),y.set(a[b+4],a[b+5]),E.copy(p).add(x).add(S).divideScalar(3);const P=v(E);M(w,b+0,p,P),M(g,b+2,x,P),M(y,b+4,S,P)}}function M(p,x,S,E){E<0&&p.x===1&&(a[x]=p.x-1),S.x===0&&S.z===0&&(a[x]=E/2/Math.PI+.5)}function v(p){return Math.atan2(p.z,-p.x)}function f(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bp(e.vertices,e.indices,e.radius,e.detail)}}class Qu extends Bp{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Qu(e.radius,e.detail)}}class Tr extends Zt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),u=o+1,c=l+1,h=e/o,d=n/l,m=[],_=[],M=[],v=[];for(let f=0;f<c;f++){const p=f*d-a;for(let x=0;x<u;x++){const S=x*h-s;_.push(S,-p,0),M.push(0,0,1),v.push(x/o),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let p=0;p<o;p++){const x=p+u*f,S=p+u*(f+1),E=p+1+u*(f+1),w=p+1+u*f;m.push(x,S,w),m.push(S,E,w)}this.setIndex(m),this.setAttribute("position",new mt(_,3)),this.setAttribute("normal",new mt(M,3)),this.setAttribute("uv",new mt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.width,e.height,e.widthSegments,e.heightSegments)}}class kp extends Zt{constructor(e=.5,n=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],u=[],c=[];let h=e;const d=(n-e)/r,m=new K,_=new Ue;for(let M=0;M<=r;M++){for(let v=0;v<=i;v++){const f=s+v/i*a;m.x=h*Math.cos(f),m.y=h*Math.sin(f),l.push(m.x,m.y,m.z),u.push(0,0,1),_.x=(m.x/n+1)/2,_.y=(m.y/n+1)/2,c.push(_.x,_.y)}h+=d}for(let M=0;M<r;M++){const v=M*(i+1);for(let f=0;f<i;f++){const p=f+v,x=p,S=p+i+1,E=p+i+2,w=p+1;o.push(x,S,w),o.push(S,E,w)}}this.setIndex(o),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kp(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Zi extends Zt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let u=0;const c=[],h=new K,d=new K,m=[],_=[],M=[],v=[];for(let f=0;f<=i;f++){const p=[],x=f/i,S=a+x*o,E=e*Math.cos(S),w=Math.sqrt(e*e-E*E);let g=0;f===0&&a===0?g=.5/n:f===i&&l===Math.PI&&(g=-.5/n);for(let y=0;y<=n;y++){const L=y/n,b=r+L*s;h.x=-w*Math.cos(b),h.y=E,h.z=w*Math.sin(b),_.push(h.x,h.y,h.z),d.copy(h).normalize(),M.push(d.x,d.y,d.z),v.push(L+g,1-x),p.push(u++)}c.push(p)}for(let f=0;f<i;f++)for(let p=0;p<n;p++){const x=c[f][p+1],S=c[f][p],E=c[f+1][p],w=c[f+1][p+1];(f!==0||a>0)&&m.push(x,S,w),(f!==i-1||l<Math.PI)&&m.push(S,E,w)}this.setIndex(m),this.setAttribute("position",new mt(_,3)),this.setAttribute("normal",new mt(M,3)),this.setAttribute("uv",new mt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function va(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if($0(r))r.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if($0(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function An(t){const e={};for(let n=0;n<t.length;n++){const i=va(t[n]);for(const r in i)e[r]=i[r]}return e}function $0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function L1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Tx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const zo={clone:va,merge:An};var D1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bn extends Gr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D1,this.fragmentShader=I1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=va(e.uniforms),this.uniformsGroups=L1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ue().fromArray(r.value);break;case"v3":this.uniforms[i].value=new K().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(r.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ax extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class dt extends Gr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Or,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class N1 extends Gr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=VM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class U1 extends Gr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Hp extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class bx extends Hp{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Tf=new _t,K0=new K,Z0=new K;class Rx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oo,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;K0.setFromMatrixPosition(e.matrixWorld),n.position.copy(K0),Z0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Z0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Tf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Tf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Fo||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),n.multiply(Tf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ol=new K,zl=new _s,Pi=new K;class Cx extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ol,zl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,zl,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Ol,zl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,zl,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const fr=new K,Q0=new Ue,J0=new Ue;class Qn extends Cx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=vh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ef*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vh*2*Math.atan(Math.tan(ef*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fr.x,fr.y).multiplyScalar(-e/fr.z),fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fr.x,fr.y).multiplyScalar(-e/fr.z)}getViewSize(e,n){return this.getViewBounds(e,Q0,J0),n.subVectors(J0,Q0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(ef*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class F1 extends Rx{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0}}class Bl extends Hp{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new F1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Gp extends Cx{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class O1 extends Rx{constructor(){super(new Gp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xh extends Hp{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new O1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Fs=-90,Os=1;class Sh extends Xt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Qn(Fs,Os,e,n);r.layers=this.layers,this.add(r);const s=new Qn(Fs,Os,e,n);s.layers=this.layers,this.add(s);const a=new Qn(Fs,Os,e,n);a.layers=this.layers,this.add(a);const o=new Qn(Fs,Os,e,n);o.layers=this.layers,this.add(o);const l=new Qn(Fs,Os,e,n);l.layers=this.layers,this.add(l);const u=new Qn(Fs,Os,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const u of n)this.remove(u);if(e===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(h,d,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class z1 extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class B1{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=k1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function k1(){this._document.hidden===!1&&this.reset()}function j0(t,e,n,i){const r=H1(i);switch(n){case ix:return t*e;case Cp:return t*e/r.components*r.byteLength;case Pp:return t*e/r.components*r.byteLength;case ds:return t*e*2/r.components*r.byteLength;case Lp:return t*e*2/r.components*r.byteLength;case rx:return t*e*3/r.components*r.byteLength;case wi:return t*e*4/r.components*r.byteLength;case Dp:return t*e*4/r.components*r.byteLength;case lu:case uu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case cu:case fu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Hd:case Vd:return Math.max(t,16)*Math.max(e,8)/4;case kd:case Gd:return Math.max(t,8)*Math.max(e,8)/2;case Wd:case Xd:case qd:case $d:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Yd:case Hu:case Kd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Zd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Qd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Jd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case jd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case eh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case th:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case nh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case ih:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case rh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case sh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case ah:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case oh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case lh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case uh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case ch:case fh:case dh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case hh:case ph:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Gu:case mh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function H1(t){switch(t){case Jn:case j_:return{byteLength:1,components:1};case Uo:case ex:case Pn:return{byteLength:2,components:1};case bp:case Rp:return{byteLength:2,components:4};case Oi:case Ap:case Ei:return{byteLength:4,components:1};case tx:case nx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xp}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Px(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function G1(t){const e=new WeakMap;function n(o,l){const u=o.array,c=o.usage,h=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,c),o.onUploadCallback();let m;if(u instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=t.SHORT;else if(u instanceof Uint32Array)m=t.UNSIGNED_INT;else if(u instanceof Int32Array)m=t.INT;else if(u instanceof Int8Array)m=t.BYTE;else if(u instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,u){const c=l.array,h=l.updateRanges;if(t.bindBuffer(u,o),h.length===0)t.bufferSubData(u,0,c);else{h.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<h.length;m++){const _=h[d],M=h[m];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++d,h[d]=M)}h.length=d+1;for(let m=0,_=h.length;m<_;m++){const M=h[m];t.bufferSubData(u,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,n(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:r,remove:s,update:a}}var V1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W1=`#ifdef USE_ALPHAHASH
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
#endif`,X1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K1=`#ifdef USE_AOMAP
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
#endif`,Z1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q1=`#ifdef USE_BATCHING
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
#endif`,J1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nE=`#ifdef USE_IRIDESCENCE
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
#endif`,iE=`#ifdef USE_BUMPMAP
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
#endif`,rE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,aE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dE=`#define PI 3.141592653589793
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
} // validated`,hE=`vec3 transformedNormal = objectNormal;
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
#endif`,pE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_E="gl_FragColor = linearToOutputTexel( gl_FragColor );",xE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,SE=`#ifdef USE_ENVMAP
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
#endif`,yE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ME=`#ifdef USE_ENVMAP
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
#endif`,EE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wE=`#ifdef USE_ENVMAP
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
#endif`,TE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,AE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,RE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,CE=`#ifdef USE_GRADIENTMAP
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
}`,PE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,LE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,DE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,IE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,NE=`#ifdef USE_ENVMAP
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
#endif`,UE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,FE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,OE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,BE=`PhysicalMaterial material;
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
#endif`,kE=`uniform sampler2D dfgLUT;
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
}`,HE=`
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
#endif`,GE=`#if defined( RE_IndirectDiffuse )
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
#endif`,VE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,WE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,XE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,YE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$E=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,KE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ZE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,QE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,JE=`#if defined( USE_POINTS_UV )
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
#endif`,jE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ew=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nw=`#if defined( USE_MORPHCOLORS )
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
#endif`,iw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rw=`#ifdef USE_MORPHTARGETS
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
#endif`,sw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ow=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fw=`#ifdef USE_NORMALMAP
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
#endif`,dw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_w=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ew=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ww=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Aw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bw=`float getShadowMask() {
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
}`,Rw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cw=`#ifdef USE_SKINNING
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
#endif`,Pw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lw=`#ifdef USE_SKINNING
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
#endif`,Dw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fw=`#ifdef USE_TRANSMISSION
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
#endif`,Ow=`#ifdef USE_TRANSMISSION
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
#endif`,zw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vw=`uniform sampler2D t2D;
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
}`,Ww=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xw=`uniform float backgroundBlurriness;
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
}`,Yw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$w=`#include <common>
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
}`,Kw=`#if DEPTH_PACKING == 3200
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
}`,Zw=`#define DISTANCE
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
}`,Qw=`#define DISTANCE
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
}`,Jw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eT=`uniform float scale;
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
}`,tT=`uniform vec3 diffuse;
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
}`,nT=`#include <common>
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
}`,iT=`uniform vec3 diffuse;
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
}`,rT=`#define LAMBERT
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
}`,sT=`#define LAMBERT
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
}`,aT=`#define MATCAP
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
}`,oT=`#define MATCAP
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
}`,lT=`#define NORMAL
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
}`,uT=`#define NORMAL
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
}`,cT=`#define PHONG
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
}`,fT=`#define PHONG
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
}`,dT=`#define STANDARD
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
}`,hT=`#define STANDARD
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
}`,pT=`#define TOON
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
}`,mT=`#define TOON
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
}`,gT=`uniform float size;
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
}`,vT=`uniform vec3 diffuse;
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
}`,_T=`#include <common>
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
}`,xT=`uniform vec3 color;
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
}`,ST=`uniform float rotation;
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
}`,yT=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:V1,alphahash_pars_fragment:W1,alphamap_fragment:X1,alphamap_pars_fragment:Y1,alphatest_fragment:q1,alphatest_pars_fragment:$1,aomap_fragment:K1,aomap_pars_fragment:Z1,batching_pars_vertex:Q1,batching_vertex:J1,begin_vertex:j1,beginnormal_vertex:eE,bsdfs:tE,iridescence_fragment:nE,bumpmap_pars_fragment:iE,clipping_planes_fragment:rE,clipping_planes_pars_fragment:sE,clipping_planes_pars_vertex:aE,clipping_planes_vertex:oE,color_fragment:lE,color_pars_fragment:uE,color_pars_vertex:cE,color_vertex:fE,common:dE,defaultnormal_vertex:hE,displacementmap_pars_vertex:pE,displacementmap_vertex:mE,emissivemap_fragment:gE,emissivemap_pars_fragment:vE,colorspace_fragment:_E,colorspace_pars_fragment:xE,envmap_fragment:SE,envmap_common_pars_fragment:yE,envmap_pars_fragment:ME,envmap_pars_vertex:EE,envmap_physical_pars_fragment:NE,envmap_vertex:wE,fog_vertex:TE,fog_pars_vertex:AE,fog_fragment:bE,fog_pars_fragment:RE,gradientmap_pars_fragment:CE,lightmap_pars_fragment:PE,lights_lambert_fragment:LE,lights_lambert_pars_fragment:DE,lights_pars_begin:IE,lights_toon_fragment:UE,lights_toon_pars_fragment:FE,lights_phong_fragment:OE,lights_phong_pars_fragment:zE,lights_physical_fragment:BE,lights_physical_pars_fragment:kE,lights_fragment_begin:HE,lights_fragment_maps:GE,lights_fragment_end:VE,lightprobes_pars_fragment:WE,logdepthbuf_fragment:XE,logdepthbuf_pars_fragment:YE,logdepthbuf_pars_vertex:qE,logdepthbuf_vertex:$E,map_fragment:KE,map_pars_fragment:ZE,map_particle_fragment:QE,map_particle_pars_fragment:JE,metalnessmap_fragment:jE,metalnessmap_pars_fragment:ew,morphinstance_vertex:tw,morphcolor_vertex:nw,morphnormal_vertex:iw,morphtarget_pars_vertex:rw,morphtarget_vertex:sw,normal_fragment_begin:aw,normal_fragment_maps:ow,normal_pars_fragment:lw,normal_pars_vertex:uw,normal_vertex:cw,normalmap_pars_fragment:fw,clearcoat_normal_fragment_begin:dw,clearcoat_normal_fragment_maps:hw,clearcoat_pars_fragment:pw,iridescence_pars_fragment:mw,opaque_fragment:gw,packing:vw,premultiplied_alpha_fragment:_w,project_vertex:xw,dithering_fragment:Sw,dithering_pars_fragment:yw,roughnessmap_fragment:Mw,roughnessmap_pars_fragment:Ew,shadowmap_pars_fragment:ww,shadowmap_pars_vertex:Tw,shadowmap_vertex:Aw,shadowmask_pars_fragment:bw,skinbase_vertex:Rw,skinning_pars_vertex:Cw,skinning_vertex:Pw,skinnormal_vertex:Lw,specularmap_fragment:Dw,specularmap_pars_fragment:Iw,tonemapping_fragment:Nw,tonemapping_pars_fragment:Uw,transmission_fragment:Fw,transmission_pars_fragment:Ow,uv_pars_fragment:zw,uv_pars_vertex:Bw,uv_vertex:kw,worldpos_vertex:Hw,background_vert:Gw,background_frag:Vw,backgroundCube_vert:Ww,backgroundCube_frag:Xw,cube_vert:Yw,cube_frag:qw,depth_vert:$w,depth_frag:Kw,distance_vert:Zw,distance_frag:Qw,equirect_vert:Jw,equirect_frag:jw,linedashed_vert:eT,linedashed_frag:tT,meshbasic_vert:nT,meshbasic_frag:iT,meshlambert_vert:rT,meshlambert_frag:sT,meshmatcap_vert:aT,meshmatcap_frag:oT,meshnormal_vert:lT,meshnormal_frag:uT,meshphong_vert:cT,meshphong_frag:fT,meshphysical_vert:dT,meshphysical_frag:hT,meshtoon_vert:pT,meshtoon_frag:mT,points_vert:gT,points_frag:vT,shadow_vert:_T,shadow_frag:xT,sprite_vert:ST,sprite_frag:yT},we={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Ii={basic:{uniforms:An([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:An([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:An([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:An([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:An([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:An([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:An([we.points,we.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:An([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:An([we.common,we.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:An([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:An([we.sprite,we.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:An([we.common,we.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:An([we.lights,we.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Ii.physical={uniforms:An([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const kl={r:0,b:0,g:0},MT=new _t,Lx=new qe;Lx.set(-1,0,0,0,1,0,0,0,1);function ET(t,e,n,i,r,s){const a=new Ge(0);let o=r===!0?0:1,l,u,c=null,h=0,d=null;function m(p){let x=p.isScene===!0?p.background:null;if(x&&x.isTexture){const S=p.backgroundBlurriness>0;x=e.get(x,S)}return x}function _(p){let x=!1;const S=m(p);S===null?v(a,o):S&&S.isColor&&(v(S,1),x=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function M(p,x){const S=m(x);S&&S.isCubeTexture?(u===void 0&&(u=new ze(new Mt(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:va(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(MT.makeRotationFromEuler(x.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Lx),u.material.toneMapped=rt.getTransfer(S.colorSpace)!==vt,(c!==S||h!==S.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,c=S,h=S.version,d=t.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ze(new Tr(2,2),new Bn({name:"BackgroundMaterial",uniforms:va(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=rt.getTransfer(S.colorSpace)!==vt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||h!==S.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,c=S,h=S.version,d=t.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function v(p,x){p.getRGB(kl,Tx(t)),n.buffers.color.setClear(kl.r,kl.g,kl.b,x,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(p,x=1){a.set(p),o=x,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(p){o=p,v(a,o)},render:_,addToRenderList:M,dispose:f}}function wT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(P,N,G,F,ee){let B=!1;const O=h(P,F,G,N);s!==O&&(s=O,u(s.object)),B=m(P,F,G,ee),B&&_(P,F,G,ee),ee!==null&&e.update(ee,t.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,S(P,N,G,F),ee!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function l(){return t.createVertexArray()}function u(P){return t.bindVertexArray(P)}function c(P){return t.deleteVertexArray(P)}function h(P,N,G,F){const ee=F.wireframe===!0;let B=i[N.id];B===void 0&&(B={},i[N.id]=B);const O=P.isInstancedMesh===!0?P.id:0;let Y=B[O];Y===void 0&&(Y={},B[O]=Y);let H=Y[G.id];H===void 0&&(H={},Y[G.id]=H);let J=H[ee];return J===void 0&&(J=d(l()),H[ee]=J),J}function d(P){const N=[],G=[],F=[];for(let ee=0;ee<n;ee++)N[ee]=0,G[ee]=0,F[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:F,object:P,attributes:{},index:null}}function m(P,N,G,F){const ee=s.attributes,B=N.attributes;let O=0;const Y=G.getAttributes();for(const H in Y)if(Y[H].location>=0){const j=ee[H];let ce=B[H];if(ce===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(ce=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(ce=P.instanceColor)),j===void 0||j.attribute!==ce||ce&&j.data!==ce.data)return!0;O++}return s.attributesNum!==O||s.index!==F}function _(P,N,G,F){const ee={},B=N.attributes;let O=0;const Y=G.getAttributes();for(const H in Y)if(Y[H].location>=0){let j=B[H];j===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(j=P.instanceColor));const ce={};ce.attribute=j,j&&j.data&&(ce.data=j.data),ee[H]=ce,O++}s.attributes=ee,s.attributesNum=O,s.index=F}function M(){const P=s.newAttributes;for(let N=0,G=P.length;N<G;N++)P[N]=0}function v(P){f(P,0)}function f(P,N){const G=s.newAttributes,F=s.enabledAttributes,ee=s.attributeDivisors;G[P]=1,F[P]===0&&(t.enableVertexAttribArray(P),F[P]=1),ee[P]!==N&&(t.vertexAttribDivisor(P,N),ee[P]=N)}function p(){const P=s.newAttributes,N=s.enabledAttributes;for(let G=0,F=N.length;G<F;G++)N[G]!==P[G]&&(t.disableVertexAttribArray(G),N[G]=0)}function x(P,N,G,F,ee,B,O){O===!0?t.vertexAttribIPointer(P,N,G,ee,B):t.vertexAttribPointer(P,N,G,F,ee,B)}function S(P,N,G,F){M();const ee=F.attributes,B=G.getAttributes(),O=N.defaultAttributeValues;for(const Y in B){const H=B[Y];if(H.location>=0){let J=ee[Y];if(J===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){const j=J.normalized,ce=J.itemSize,ge=e.get(J);if(ge===void 0)continue;const te=ge.buffer,fe=ge.type,de=ge.bytesPerElement,he=fe===t.INT||fe===t.UNSIGNED_INT||J.gpuType===Ap;if(J.isInterleavedBufferAttribute){const me=J.data,be=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Ke=J.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Re=0;Re<H.locationSize;Re++)f(H.location+Re,me.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Re=0;Re<H.locationSize;Re++)v(H.location+Re);t.bindBuffer(t.ARRAY_BUFFER,te);for(let Re=0;Re<H.locationSize;Re++)x(H.location+Re,ce/H.locationSize,fe,j,be*de,(Ke+ce/H.locationSize*Re)*de,he)}else{if(J.isInstancedBufferAttribute){for(let me=0;me<H.locationSize;me++)f(H.location+me,J.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let me=0;me<H.locationSize;me++)v(H.location+me);t.bindBuffer(t.ARRAY_BUFFER,te);for(let me=0;me<H.locationSize;me++)x(H.location+me,ce/H.locationSize,fe,j,ce*de,ce/H.locationSize*me*de,he)}}else if(O!==void 0){const j=O[Y];if(j!==void 0)switch(j.length){case 2:t.vertexAttrib2fv(H.location,j);break;case 3:t.vertexAttrib3fv(H.location,j);break;case 4:t.vertexAttrib4fv(H.location,j);break;default:t.vertexAttrib1fv(H.location,j)}}}}p()}function E(){L();for(const P in i){const N=i[P];for(const G in N){const F=N[G];for(const ee in F){const B=F[ee];for(const O in B)c(B[O].object),delete B[O];delete F[ee]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;const N=i[P.id];for(const G in N){const F=N[G];for(const ee in F){const B=F[ee];for(const O in B)c(B[O].object),delete B[O];delete F[ee]}}delete i[P.id]}function g(P){for(const N in i){const G=i[N];for(const F in G){const ee=G[F];if(ee[P.id]===void 0)continue;const B=ee[P.id];for(const O in B)c(B[O].object),delete B[O];delete ee[P.id]}}}function y(P){for(const N in i){const G=i[N],F=P.isInstancedMesh===!0?P.id:0,ee=G[F];if(ee!==void 0){for(const B in ee){const O=ee[B];for(const Y in O)c(O[Y].object),delete O[Y];delete ee[B]}delete G[F],Object.keys(G).length===0&&delete i[N]}}}function L(){b(),a=!0,s!==r&&(s=r,u(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:v,disableUnusedAttributes:p}}function TT(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function a(l,u,c){c!==0&&(t.drawArraysInstanced(i,l,u,c),n.update(u,i,c))}function o(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let m=0;m<c;m++)d+=u[m];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function AT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(g){return!(g!==wi&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const y=g===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Jn&&g!==Ei&&!y&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const c=l(u);c!==u&&(We("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),p=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:p,maxVaryings:x,maxFragmentUniforms:S,maxSamples:E,samples:w}}function bT(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new gr,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const m=h.length!==0||d||i!==0||r;return r=d,i=h.length,m},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){n=c(h,d,0)},this.setState=function(h,d,m){const _=h.clippingPlanes,M=h.clipIntersection,v=h.clipShadows,f=t.get(h);if(!r||_===null||_.length===0||s&&!v)s?c(null):u();else{const p=s?0:i,x=p*4;let S=f.clippingState||null;l.value=S,S=c(_,d,x,m);for(let E=0;E!==x;++E)S[E]=n[E];f.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=p}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,d,m,_){const M=h!==null?h.length:0;let v=null;if(M!==0){if(v=l.value,_!==!0||v===null){const f=m+M*4,p=d.matrixWorldInverse;o.getNormalMatrix(p),(v===null||v.length<f)&&(v=new Float32Array(f));for(let x=0,S=m;x!==M;++x,S+=4)a.copy(h[x]).applyMatrix4(p,o),a.normal.toArray(v,S),v[S+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class Vp extends Ln{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new yx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Mt(5,5,5),s=new Bn({name:"CubemapFromEquirect",uniforms:va(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vn,blending:is});s.uniforms.tEquirect.value=n;const a=new ze(r,s),o=n.minFilter;return n.minFilter===Er&&(n.minFilter=zn),new Sh(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const eg=256,RT=3,CT=20,Dx=256,Ix=16,PT=3,LT=new K,DT=new Ge;class Ju{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Sh(1,10,null),this._boxMesh=new ze(new Mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=LT}=s,l=this._renderer;this._setSize(a);const u=this._allocateTarget(),c=this._getSourceTarget(!0);n>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(DT));const v=new Sh(i,r,c);return v.position.copy(o),v.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=_,e.background=M,n>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ig(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ng(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(eg,n1(e))}_fromTexture(e,n){e.mapping===pa||e.mapping===No?this._setSize(e.image.length===0?eg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=tg(e,!1,!1),i=Math.log2(e)-RT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=tg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===pa||e.mapping===No?(this._cubemapMaterial===null&&(this._cubemapMaterial=ig()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ng()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=IT(),this._integrationMaterial=NT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Ix);for(let a=0;a<=i;a++){const o=Ju.lodToRoughness(a,i);if(a>i-PT)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(Dx*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=UT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function tg(t,e,n){return new Vp(t,{minFilter:Er,generateMipmaps:e,type:Pn,colorSpace:Vu,depthBuffer:n})}function Wo(t,e,n){return new Bn({name:t,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:n,side:Vn,blending:is,depthTest:!1,depthWrite:!1})}function IT(){return Wo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dx}u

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
	`)}function NT(){return Wo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ix}},`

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
	`)}function UT(){return Wo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${CT}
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
	`)}function ng(){return Wo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ig(){return Wo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function FT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,m=!1){return d==null?null:m?a(d):s(d)}function s(d){if(d&&d.isTexture){const m=d.mapping;if(m===Zc||m===Qc)if(e.has(d)){const _=e.get(d).texture;return o(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const M=new Vp(_.height);return M.fromEquirectangularTexture(t,d),e.set(d,M),d.addEventListener("dispose",u),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const m=d.mapping,_=m===Zc||m===Qc,M=m===pa||m===No;if(_||M){let v=n.get(d);const f=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Ju(t)),v=_?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),v.texture;if(v!==void 0)return v.texture;{const p=d.image;return _&&p&&p.height>0||M&&p&&l(p)?(i===null&&(i=new Ju(t)),v=_?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),d.addEventListener("dispose",c),v.texture):null}}}return d}function o(d,m){return m===Zc?d.mapping=pa:m===Qc&&(d.mapping=No),d}function l(d){let m=0;const _=6;for(let M=0;M<_;M++)d[M]!==void 0&&m++;return m===_}function u(d){const m=d.target;m.removeEventListener("dispose",u);const _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function c(d){const m=d.target;m.removeEventListener("dispose",c);const _=n.get(m);_!==void 0&&(n.delete(m),_.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function OT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&hu("WebGLRenderer: "+i+" extension not supported."),r}}}function zT(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const v in _.attributes)e.remove(_.attributes[v]);_.removeEventListener("dispose",o),delete r[_.id],a.unregister(_);const M=s.get(_);M&&(e.remove(M),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function u(_,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),n.memory.geometries++),M}function c(_){const M=_.attributes;for(const v in M)e.update(M[v],t.ARRAY_BUFFER)}function h(_){const M=_.index,v=_.attributes.position;let f=0;if(v===void 0)return;const p=M!==null?M.array.length:v.array.length/3-1,x=v.count>=65535?vx:gx,S=new x(Math.ceil(p/3)*6,1),E=S.array;if(M!==null){const g=M.array;f=M.version;for(let y=0,L=0;y<p;y+=3){const b=g[y+0],P=g[y+1],N=g[y+2];E[L++]=b,E[L++]=P,E[L++]=P,E[L++]=N,E[L++]=N,E[L++]=b}}else{f=v.version;for(let g=0,y=0;g<p;g+=3){const L=g+0,b=g+1,P=g+2;E[y++]=L,E[y++]=b,E[y++]=b,E[y++]=P,E[y++]=P,E[y++]=L}}S.version=f;const w=s.get(_);w&&e.remove(w),s.set(_,S)}function d(_){const M=s.get(_);if(M){const v=_.index;v!==null&&M.version<v.version&&h(_)}else h(_);return s.get(_)}function m(){for(const _ in r){const M=r[_].deref();M!==void 0&&l(M)}}return{get:u,update:c,getWireframeAttribute:d,dispose:m}}function BT(t,e,n){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,d){t.drawElements(i,d,s,h*a),n.update(d,i,1)}function u(h,d,m){m!==0&&(t.drawElementsInstanced(i,d,s,h*a,m),n.update(d,i,m))}function c(h,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,m);let M=0;for(let v=0;v<m;v++)M+=d[v];n.update(M,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function kT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function HT(t,e,n){const i=new WeakMap,r=new Ft;function s(a,o,l){const u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0;let d=i.get(o);if(d===void 0||d.count!==h){let b=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var m=b;d!==void 0&&d.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let S=0;_===!0&&(S=1),M===!0&&(S=2),v===!0&&(S=3);let E=o.attributes.position.count*S,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const g=new Float32Array(E*w*4*h),y=new dx(g,E,w,h);y.type=Ei,y.needsUpdate=!0;const L=S*4;for(let P=0;P<h;P++){const N=f[P],G=p[P],F=x[P],ee=E*w*4*P;for(let B=0;B<N.count;B++){const O=B*L;_===!0&&(r.fromBufferAttribute(N,B),g[ee+O+0]=r.x,g[ee+O+1]=r.y,g[ee+O+2]=r.z,g[ee+O+3]=0),M===!0&&(r.fromBufferAttribute(G,B),g[ee+O+4]=r.x,g[ee+O+5]=r.y,g[ee+O+6]=r.z,g[ee+O+7]=0),v===!0&&(r.fromBufferAttribute(F,B),g[ee+O+8]=r.x,g[ee+O+9]=r.y,g[ee+O+10]=r.z,g[ee+O+11]=F.itemSize===4?r.w:1)}}d={count:h,texture:y,size:new Ue(E,w)},i.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let _=0;for(let v=0;v<u.length;v++)_+=u[v];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",M),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function GT(t,e,n,i,r){let s=new WeakMap;function a(u){const c=r.render.frame,h=u.geometry,d=e.get(u,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const m=u.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return d}function o(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:a,dispose:o}}const VT={[Sp]:"LINEAR_TONE_MAPPING",[yp]:"REINHARD_TONE_MAPPING",[Mp]:"CINEON_TONE_MAPPING",[xc]:"ACES_FILMIC_TONE_MAPPING",[wp]:"AGX_TONE_MAPPING",[Tp]:"NEUTRAL_TONE_MAPPING",[Ep]:"CUSTOM_TONE_MAPPING"};function WT(t,e,n,i,r,s){const a=new Ln(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,u=null;const c=new Zt;c.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new mt([0,2,0,0,2,0],2));const h=new Ax({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ze(c,h),m=new Gp(-1,1,1,-1,0,1);let _=null,M=null,v=!1,f,p=null,x=[],S=!1;this.setSize=function(E,w){a.setSize(E,w),o!==null&&o.setSize(E,w),l!==null&&l.setSize(E,w);for(let g=0;g<x.length;g++){const y=x[g];y.setSize&&y.setSize(E,w)}},this.setEffects=function(E){x=E,S=x.length>0&&x[0].isRenderPass===!0;const w=a.width,g=a.height;x.length>0&&o===null&&(o=new Ln(w,g,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(w,g,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));const y=r===!0&&x.some(L=>L.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&u===null&&(u=new ga(w,g),s===!0&&(u.format=wr,u.type=ma)),a.dispose(),a.depthTexture=y?u:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let L=0;L<x.length;L++){const b=x[L];b.setSize&&b.setSize(w,g),y&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(u)}},this.begin=function(E,w){if(v||E.toneMapping===Ji&&x.length===0)return!1;if(p=w,w!==null){const g=w.width,y=w.height;(a.width!==g||a.height!==y)&&this.setSize(g,y)}return S===!1&&E.setRenderTarget(a),f=E.toneMapping,E.toneMapping=Ji,!0},this.hasRenderPass=function(){return S},this.end=function(E,w){E.toneMapping=f,v=!0;let g=a,y=o;for(let L=0;L<x.length;L++){const b=x[L];b.enabled!==!1&&(b.render(E,y,g,w),b.needsSwap!==!1&&(g=y,y=y===o?l:o))}if(_!==E.outputColorSpace||M!==E.toneMapping){_=E.outputColorSpace,M=E.toneMapping,h.defines={},rt.getTransfer(_)===vt&&(h.defines.SRGB_TRANSFER="");const L=VT[M];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,E.setRenderTarget(p),E.render(d,m),p=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const Nx=new Sn,Ux=new ga(1,1),Fx=new Ex(1),Ox=new dx,zx=new l1,Bx=new yx,rg=[],sg=[],ag=new Float32Array(16),og=new Float32Array(9),lg=new Float32Array(4);function Ea(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=rg[r];if(s===void 0&&(s=new Float32Array(r),rg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function $t(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Kt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Mc(t,e){let n=sg[e];n===void 0&&(n=new Int32Array(e),sg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function XT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function YT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2fv(this.addr,e),Kt(n,e)}}function qT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if($t(n,e))return;t.uniform3fv(this.addr,e),Kt(n,e)}}function $T(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4fv(this.addr,e),Kt(n,e)}}function KT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Kt(n,e)}else{if($t(n,i))return;lg.set(i),t.uniformMatrix2fv(this.addr,!1,lg),Kt(n,i)}}function ZT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Kt(n,e)}else{if($t(n,i))return;og.set(i),t.uniformMatrix3fv(this.addr,!1,og),Kt(n,i)}}function QT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Kt(n,e)}else{if($t(n,i))return;ag.set(i),t.uniformMatrix4fv(this.addr,!1,ag),Kt(n,i)}}function JT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function jT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2iv(this.addr,e),Kt(n,e)}}function eA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if($t(n,e))return;t.uniform3iv(this.addr,e),Kt(n,e)}}function tA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4iv(this.addr,e),Kt(n,e)}}function nA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function iA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2uiv(this.addr,e),Kt(n,e)}}function rA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if($t(n,e))return;t.uniform3uiv(this.addr,e),Kt(n,e)}}function sA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4uiv(this.addr,e),Kt(n,e)}}function Ec(t){return t.version===0&&(t.compareFunction=ox,t.needsUpdate=!0),t}function aA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Ec(Ux):s=Nx,n.setTexture2D(e||s,r)}function oA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||zx,r)}function lA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Ec(Fx):s=Bx,n.setTextureCube(e||s,r)}function uA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Ox,r)}function cA(t){switch(t){case 5126:return XT;case 35664:return YT;case 35665:return qT;case 35666:return $T;case 35674:return KT;case 35675:return ZT;case 35676:return QT;case 5124:case 35670:return JT;case 35667:case 35671:return jT;case 35668:case 35672:return eA;case 35669:case 35673:return tA;case 5125:return nA;case 36294:return iA;case 36295:return rA;case 36296:return sA;case 35678:case 36198:case 36298:case 36306:case 35682:return aA;case 35679:case 36299:case 36307:return oA;case 35680:case 36300:case 36308:case 36293:return lA;case 36289:case 36303:case 36311:case 36292:return uA}}function fA(t,e){t.uniform1fv(this.addr,e)}function dA(t,e){const n=Ea(e,this.size,2);t.uniform2fv(this.addr,n)}function hA(t,e){const n=Ea(e,this.size,3);t.uniform3fv(this.addr,n)}function pA(t,e){const n=Ea(e,this.size,4);t.uniform4fv(this.addr,n)}function mA(t,e){const n=Ea(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function gA(t,e){const n=Ea(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function vA(t,e){const n=Ea(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function _A(t,e){t.uniform1iv(this.addr,e)}function xA(t,e){t.uniform2iv(this.addr,e)}function SA(t,e){t.uniform3iv(this.addr,e)}function yA(t,e){t.uniform4iv(this.addr,e)}function MA(t,e){t.uniform1uiv(this.addr,e)}function EA(t,e){t.uniform2uiv(this.addr,e)}function wA(t,e){t.uniform3uiv(this.addr,e)}function TA(t,e){t.uniform4uiv(this.addr,e)}function AA(t,e,n){const i=this.cache,r=e.length,s=Mc(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Kt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=Ec(Ux):a=Nx;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function bA(t,e,n){const i=this.cache,r=e.length,s=Mc(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Kt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||zx,s[a])}function RA(t,e,n){const i=this.cache,r=e.length,s=Mc(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Kt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Ec(Fx):a=Bx;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function CA(t,e,n){const i=this.cache,r=e.length,s=Mc(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Kt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||Ox,s[a])}function PA(t){switch(t){case 5126:return fA;case 35664:return dA;case 35665:return hA;case 35666:return pA;case 35674:return mA;case 35675:return gA;case 35676:return vA;case 5124:case 35670:return _A;case 35667:case 35671:return xA;case 35668:case 35672:return SA;case 35669:case 35673:return yA;case 5125:return MA;case 36294:return EA;case 36295:return wA;case 36296:return TA;case 35678:case 36198:case 36298:case 36306:case 35682:return AA;case 35679:case 36299:case 36307:return bA;case 35680:case 36300:case 36308:case 36293:return RA;case 36289:case 36303:case 36311:case 36292:return CA}}class LA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=cA(n.type)}}class DA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=PA(n.type)}}class IA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Af=/(\w+)(\])?(\[|\.)?/g;function ug(t,e){t.seq.push(e),t.map[e.id]=e}function NA(t,e,n){const i=t.name,r=i.length;for(Af.lastIndex=0;;){const s=Af.exec(i),a=Af.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===r){ug(n,u===void 0?new LA(o,t,e):new DA(o,t,e));break}else{let h=n.map[o];h===void 0&&(h=new IA(o),ug(n,h)),n=h}}}class pu{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);NA(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function cg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const UA=37297;let FA=0;function OA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const fg=new qe;function zA(t){rt._getMatrix(fg,rt.workingColorSpace,t);const e=`mat3( ${fg.elements.map(n=>n.toFixed(4))} )`;switch(rt.getTransfer(t)){case Wu:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function dg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+OA(t.getShaderSource(e),o)}else return s}function BA(t,e){const n=zA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const kA={[Sp]:"Linear",[yp]:"Reinhard",[Mp]:"Cineon",[xc]:"ACESFilmic",[wp]:"AgX",[Tp]:"Neutral",[Ep]:"Custom"};function HA(t,e){const n=kA[e];return n===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Hl=new K;function GA(){rt.getLuminanceCoefficients(Hl);const t=Hl.x.toFixed(4),e=Hl.y.toFixed(4),n=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function WA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function XA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function to(t){return t!==""}function hg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const YA=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(t){return t.replace(YA,qA)}function qA(t,e){const n=Qe[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yh(n)}const $A=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mg(t){return t.replace($A,KA)}function KA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gg(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const ZA={[ou]:"SHADOWMAP_TYPE_PCF",[eo]:"SHADOWMAP_TYPE_VSM"};function QA(t){return ZA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const JA={[No]:"ENVMAP_MODE_REFRACTION"};function jA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":JA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const eb={[Q_]:"ENVMAP_BLENDING_MULTIPLY",[kM]:"ENVMAP_BLENDING_MIX",[HM]:"ENVMAP_BLENDING_ADD"};function tb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":eb[t.combine]||"ENVMAP_BLENDING_NONE"}function nb(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=QA(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=jA(n),h=tb(n),d=VA(n),m=WA(s),_=r.createProgram();let M,v,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(to).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(to).join(`
`),v.length>0&&(v+=`
`)):(M=[gg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),v=[gg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ji?"#define TONE_MAPPING":"",n.toneMapping!==Ji?Qe.tonemapping_pars_fragment:"",n.toneMapping!==Ji?HA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,BA("linearToOutputTexel",n.outputColorSpace),GA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(to).join(`
`)),a=yh(a),a=hg(a,n),a=pg(a,n),o=yh(o),o=hg(o,n),o=pg(o,n),a=mg(a),o=mg(o),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",n.glslVersion===x0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===x0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const p=f+M+a,x=f+v+o,S=cg(r,r.VERTEX_SHADER,p),E=cg(r,r.FRAGMENT_SHADER,x);r.attachShader(_,S),r.attachShader(_,E),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function w(b){if(t.debug.checkShaderErrors){const P=r.getProgramInfoLog(_)||"",N=r.getShaderInfoLog(S)||"",G=r.getShaderInfoLog(E)||"",F=P.trim(),ee=N.trim(),B=G.trim();let O=!0,Y=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(O=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,_,S,E);else{const H=dg(r,S,"vertex"),J=dg(r,E,"fragment");ht("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+F+`
`+H+`
`+J)}else F!==""?We("WebGLProgram: Program Info Log:",F):(ee===""||B==="")&&(Y=!1);Y&&(b.diagnostics={runnable:O,programLog:F,vertexShader:{log:ee,prefix:M},fragmentShader:{log:B,prefix:v}})}r.deleteShader(S),r.deleteShader(E),g=new pu(r,_),y=XA(r,_)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(_,UA)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=FA++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}let ib=0;class rb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new sb(e),n.set(e,i)),i}}class sb{constructor(e){this.id=ib++,this.code=e,this.usedTimes=0}}function ab(t){return t===ds||t===Hu||t===Gu}function ob(t,e,n,i,r,s){const a=new hx,o=new rb,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,y,L,b,P,N){const G=b.fog,F=P.geometry,ee=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?b.environment:null,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,O=e.get(g.envMap||ee,B),Y=d[g.type];let H=i.precision;g.precision!==null&&(H=i.getMaxPrecision(g.precision),H!==g.precision&&We("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));const J=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,j=J!==void 0?J.length:0;let ce=0;F.morphAttributes.position!==void 0&&(ce=1),F.morphAttributes.normal!==void 0&&(ce=2),F.morphAttributes.color!==void 0&&(ce=3);let ge,te,fe,de;if(Y){const _e=Ii[Y];ge=_e.vertexShader,te=_e.fragmentShader}else{ge=g.vertexShader,te=g.fragmentShader;const _e=o.getVertexShaderStage(g),ke=o.getFragmentShaderStage(g);o.update(g,_e,ke),fe=_e.id,de=ke.id}const he=t.getRenderTarget(),me=t.state.buffers.depth.getReversed(),be=P.isInstancedMesh===!0,Ke=P.isBatchedMesh===!0,Re=!!g.map,Ye=!!g.matcap,Ce=!!O,He=Ce&&O.isPMREMTexture===!0,je=!!g.aoMap,gt=!!g.lightMap,Xe=!!g.bumpMap&&g.wireframe===!1,at=!!g.normalMap,Et=!!g.displacementMap,ot=!!g.emissiveMap,Dt=!!g.metalnessMap,Ct=!!g.roughnessMap,It=g.anisotropy>0,$=g.clearcoat>0,St=g.diffuseRoughness>0,Ze=g.dispersion>0,ct=g.retroreflectivity>0,xe=g.iridescence>0,ft=g.sheen>0,Te=g.transmission>0,Be=It&&!!g.anisotropyMap,D=$&&!!g.clearcoatMap,T=$&&!!g.clearcoatNormalMap,C=$&&!!g.clearcoatRoughnessMap,V=St&&!!g.diffuseRoughnessMap,k=xe&&!!g.iridescenceMap,se=xe&&!!g.iridescenceThicknessMap,le=ft&&!!g.sheenColorMap,R=ft&&!!g.sheenRoughnessMap,z=!!g.specularMap,W=!!g.specularColorMap,I=!!g.specularIntensityMap,Z=Te&&!!g.transmissionMap,Q=Te&&!!g.thicknessMap,U=!!g.gradientMap,q=!!g.alphaMap,ne=g.alphaTest>0,oe=!!g.alphaHash,ve=!!g.extensions;let ue=Ji;g.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(ue=t.toneMapping);const Me=He?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Oe={shaderID:Y,shaderType:g.type,shaderName:g.name,vertexShader:ge,fragmentShader:te,defines:g.defines,customVertexShaderID:fe,customFragmentShaderID:de,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:Ke,batchingColor:Ke&&P._colorsTexture!==null,instancing:be,instancingColor:be&&P.instanceColor!==null,instancingMorph:be&&P.morphTexture!==null,outputColorSpace:he===null?t.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Re,matcap:Ye,envMap:Ce,envMapMode:Ce&&O.mapping,envMapPMREM:He,envMapMaxLod:He?Me.length-1:null,envMapSize:He?Me[0].width:null,aoMap:je,lightMap:gt,bumpMap:Xe,normalMap:at,displacementMap:Et,emissiveMap:ot,normalMapObjectSpace:at&&g.normalMapType===WM,normalMapTangentSpace:at&&g.normalMapType===gh,packedNormalMap:at&&g.normalMapType===gh&&ab(g.normalMap.format),metalnessMap:Dt,roughnessMap:Ct,anisotropy:It,anisotropyMap:Be,clearcoat:$,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:C,diffuseRoughness:St,diffuseRoughnessMap:V,dispersion:Ze,retroreflection:ct,iridescence:xe,iridescenceMap:k,iridescenceThicknessMap:se,sheen:ft,sheenColorMap:le,sheenRoughnessMap:R,specularMap:z,specularColorMap:W,specularIntensityMap:I,transmission:Te,transmissionMap:Z,thicknessMap:Q,gradientMap:U,opaque:g.transparent===!1&&g.blending===po&&g.alphaToCoverage===!1,alphaMap:q,alphaTest:ne,alphaHash:oe,combine:g.combine,mapUv:Re&&m(g.map.channel),aoMapUv:je&&m(g.aoMap.channel),lightMapUv:gt&&m(g.lightMap.channel),bumpMapUv:Xe&&m(g.bumpMap.channel),normalMapUv:at&&m(g.normalMap.channel),displacementMapUv:Et&&m(g.displacementMap.channel),emissiveMapUv:ot&&m(g.emissiveMap.channel),metalnessMapUv:Dt&&m(g.metalnessMap.channel),roughnessMapUv:Ct&&m(g.roughnessMap.channel),anisotropyMapUv:Be&&m(g.anisotropyMap.channel),clearcoatMapUv:D&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:k&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:se&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:le&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:R&&m(g.sheenRoughnessMap.channel),specularMapUv:z&&m(g.specularMap.channel),specularColorMapUv:W&&m(g.specularColorMap.channel),specularIntensityMapUv:I&&m(g.specularIntensityMap.channel),transmissionMapUv:Z&&m(g.transmissionMap.channel),thicknessMapUv:Q&&m(g.thicknessMap.channel),alphaMapUv:q&&m(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(at||It),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Re||q),fog:!!G,useFog:g.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&at===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ce,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:N.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:ue,decodeVideoTexture:Re&&g.map.isVideoTexture===!0&&rt.getTransfer(g.map.colorSpace)===vt,decodeVideoTextureEmissive:ot&&g.emissiveMap.isVideoTexture===!0&&rt.getTransfer(g.emissiveMap.colorSpace)===vt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Mi,flipSided:g.side===Vn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ve&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&g.extensions.multiDraw===!0||Ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function M(g){const y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(const L in g.defines)y.push(L),y.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(v(y,g),f(y,g),y.push(t.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function v(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function f(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function p(g){const y=d[g.type];let L;if(y){const b=Ii[y];L=zo.clone(b.uniforms)}else L=g.uniforms;return L}function x(g,y){let L=c.get(y);return L!==void 0?++L.usedTimes:(L=new nb(t,y,g,r),u.push(L),c.set(y,L)),L}function S(g){if(--g.usedTimes===0){const y=u.indexOf(g);u[y]=u[u.length-1],u.pop(),c.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:p,acquireProgram:x,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:w}}function lb(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function ub(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function vg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function _g(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,_,M,v,f){let p=t[e];return p===void 0?(p={id:d.id,object:d,geometry:m,material:_,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:v,group:f},t[e]=p):(p.id=d.id,p.object=d,p.geometry=m,p.material=_,p.materialVariant=a(d),p.groupOrder=M,p.renderOrder=d.renderOrder,p.z=v,p.group=f),e++,p}function l(d,m,_,M,v,f,p){p.reversedDepth===!0&&(v=-v);const x=o(d,m,_,M,v,f);_.transmission>0?i.push(x):_.transparent===!0?r.push(x):n.push(x)}function u(d,m,_,M,v,f){const p=o(d,m,_,M,v,f);_.transmission>0?i.unshift(p):_.transparent===!0?r.unshift(p):n.unshift(p)}function c(d,m){n.length>1&&n.sort(d||ub),i.length>1&&i.sort(m||vg),r.length>1&&r.sort(m||vg)}function h(){for(let d=e,m=t.length;d<m;d++){const _=t[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function cb(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new _g,t.set(i,[a])):r>=s.length?(a=new _g,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function fb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new K,color:new Ge};break;case"SpotLight":n={position:new K,direction:new K,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new K,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":n={direction:new K,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":n={color:new Ge,position:new K,halfWidth:new K,halfHeight:new K};break}return t[e.id]=n,n}}}function db(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let hb=0;function pb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function mb(t){const e=new fb,n=db(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new K);const r=new K,s=new _t,a=new _t;function o(u){let c=0,h=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let m=0,_=0,M=0,v=0,f=0,p=0,x=0,S=0,E=0,w=0,g=0,y=0,L=0,b=0;u.sort(pb);for(let N=0,G=u.length;N<G;N++){const F=u[N],ee=F.color,B=F.intensity,O=F.distance;let Y=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ds?Y=F.shadow.map.texture:Y=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)c+=ee.r*B,h+=ee.g*B,d+=ee.b*B;else if(F.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(F.sh.coefficients[H],B);b++}else if(F.isSunLight){const H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const J=F.shadow,j=n.get(F);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[_]=j,i.sunShadowMap[_]=Y;const ce=J.getViewportCount();for(let ge=0;ge<ce;ge++)i.sunShadowMatrix[M+ge]=J.getMatrix(ge),i.sunShadowCascade[M+ge]=J._cascadeData[ge];M+=ce,_++}i.sun[m]=H,m++}else if(F.isDirectionalLight){const H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const J=F.shadow,j=n.get(F);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,i.directionalShadow[v]=j,i.directionalShadowMap[v]=Y,i.directionalShadowMatrix[v]=F.shadow.matrix,E++}i.directional[v]=H,v++}else if(F.isSpotLight){const H=e.get(F);H.position.setFromMatrixPosition(F.matrixWorld),H.color.copy(ee).multiplyScalar(B),H.distance=O,H.coneCos=Math.cos(F.angle),H.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),H.decay=F.decay,i.spot[p]=H;const J=F.shadow;if(F.map&&(i.spotLightMap[y]=F.map,y++,J.updateMatrices(F),F.castShadow&&L++),i.spotLightMatrix[p]=J.matrix,F.castShadow){const j=n.get(F);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,i.spotShadow[p]=j,i.spotShadowMap[p]=Y,g++}p++}else if(F.isRectAreaLight){const H=e.get(F);H.color.copy(ee).multiplyScalar(B),H.halfWidth.set(F.width*.5,0,0),H.halfHeight.set(0,F.height*.5,0),i.rectArea[x]=H,x++}else if(F.isPointLight){const H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),H.distance=F.distance,H.decay=F.decay,F.castShadow){const J=F.shadow,j=n.get(F);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,j.shadowCameraNear=J.camera.near,j.shadowCameraFar=J.camera.far,i.pointShadow[f]=j,i.pointShadowMap[f]=Y,i.pointShadowMatrix[f]=F.shadow.matrix,w++}i.point[f]=H,f++}else if(F.isHemisphereLight){const H=e.get(F);H.skyColor.copy(F.color).multiplyScalar(B),H.groundColor.copy(F.groundColor).multiplyScalar(B),i.hemi[S]=H,S++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=d;const P=i.hash;(P.sunLength!==m||P.directionalLength!==v||P.pointLength!==f||P.spotLength!==p||P.rectAreaLength!==x||P.hemiLength!==S||P.numSunShadows!==_||P.numDirectionalShadows!==E||P.numPointShadows!==w||P.numSpotShadows!==g||P.numSpotMaps!==y||P.numLightProbes!==b)&&(i.sun.length=m,i.directional.length=v,i.spot.length=p,i.rectArea.length=x,i.point.length=f,i.hemi.length=S,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+y-L,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=b,P.sunLength=m,P.directionalLength=v,P.pointLength=f,P.spotLength=p,P.rectAreaLength=x,P.hemiLength=S,P.numSunShadows=_,P.numDirectionalShadows=E,P.numPointShadows=w,P.numSpotShadows=g,P.numSpotMaps=y,P.numLightProbes=b,i.version=hb++)}function l(u,c){let h=0,d=0,m=0,_=0,M=0,v=0;const f=c.matrixWorldInverse;for(let p=0,x=u.length;p<x;p++){const S=u[p];if(S.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),h++}else if(S.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),d++}else if(S.isSpotLight){const E=i.spot[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),_++}else if(S.isRectAreaLight){const E=i.rectArea[M];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),a.identity(),s.copy(S.matrixWorld),s.premultiply(f),a.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){const E=i.point[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),m++}else if(S.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),v++}}}return{setup:o,setupView:l,state:i}}function xg(t){const e=new mb(t),n=[],i=[],r=[];function s(h){c.camera=h,n.length=0,i.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):n.push(h)}function o(h){i.push(h)}function l(){e.setup(n),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function u(h){e.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function gb(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new xg(t),e.set(r,[o])):s>=a.length?(o=new xg(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_b=`uniform sampler2D shadow_pass;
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
}`,xb=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Sb=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Sg=new _t,Wa=new K,bf=new K;function yb(t,e,n){let i=new Oo;const r=new Ue,s=new Ue,a=new Ft,o=new N1,l=new U1,u={},c=n.maxTextureSize,h={[cs]:Vn,[Vn]:cs,[Mi]:Mi},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:vb,fragmentShader:_b}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const _=new Zt;_.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ze(_,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ou;let f=this.type;this.render=function(w,g,y){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===$_&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ou);const L=t.getRenderTarget(),b=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),N=t.state;N.setBlending(is),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const G=f!==this.type;G&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(ee=>ee.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,ee=w.length;F<ee;F++){const B=w[F],O=B.shadow;if(O===void 0){We("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const Y=O.getFrameExtents();r.multiply(Y),s.copy(O.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/Y.x),r.x=s.x*Y.x,O.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/Y.y),r.y=s.y*Y.y,O.mapSize.y=s.y));const H=t.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||G===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===eo){if(B.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ln(r.x,r.y,{format:ds,type:Pn,minFilter:zn,magFilter:zn,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new ga(r.x,r.y,Ei),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=Fr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ln,O.map.depthTexture.magFilter=ln}else B.isPointLight?(O.map=new Vp(r.x),O.map.depthTexture=new Ex(r.x,Oi)):(O.map=new Ln(r.x,r.y),O.map.depthTexture=new ga(r.x,r.y,Oi)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=Fr,this.type===ou?(O.map.depthTexture.compareFunction=H?ax:sx,O.map.depthTexture.minFilter=zn,O.map.depthTexture.magFilter=zn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ln,O.map.depthTexture.magFilter=ln);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);const J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,y);const j=O.camera.layers.mask&4294967294?O.camera.layers:y.layers;for(let ce=0;ce<J;ce++){const ge=O.getCamera(ce);if(B.isPointLight){const te=O.camera,fe=O.matrix,de=B.distance||te.far;de!==te.far&&(te.far=de,te.updateProjectionMatrix()),Wa.setFromMatrixPosition(B.matrixWorld),te.position.copy(Wa),bf.copy(te.position),bf.add(xb[ce]),te.up.copy(Sb[ce]),te.lookAt(bf),te.updateMatrixWorld(),fe.makeTranslation(-Wa.x,-Wa.y,-Wa.z),Sg.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Sg,te.coordinateSystem,te.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)t.setRenderTarget(O.map,ce),t.clear();else{ce===0&&(t.setRenderTarget(O.map),t.clear());const te=O.getViewport(ce);a.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),N.viewport(a)}i=O.getFrustum(ce),S(g,y,ge,B,j,this.type)}O.isPointLightShadow!==!0&&this.type===eo&&p(O,y),O.needsUpdate=!1}f=this.type,v.needsUpdate=!1,t.setRenderTarget(L,b,P)};function p(w,g){const y=e.update(M);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ln(r.x,r.y,{format:ds,type:Pn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(g,null,y,d,M,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(g,null,y,m,M,null)}function x(w,g,y,L){let b=null;const P=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)b=P;else if(b=y.isPointLight===!0?l:o,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const N=b.uuid,G=g.uuid;let F=u[N];F===void 0&&(F={},u[N]=F);let ee=F[G];ee===void 0&&(ee=b.clone(),F[G]=ee,g.addEventListener("dispose",E)),b=ee}if(b.visible=g.visible,b.wireframe=g.wireframe,L===eo?b.side=g.shadowSide!==null?g.shadowSide:g.side:b.side=g.shadowSide!==null?g.shadowSide:h[g.side],b.alphaMap=g.alphaMap,b.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,b.map=g.map,b.clipShadows=g.clipShadows,b.clippingPlanes=g.clippingPlanes,b.clipIntersection=g.clipIntersection,b.displacementMap=g.displacementMap,b.displacementScale=g.displacementScale,b.displacementBias=g.displacementBias,b.wireframeLinewidth=g.wireframeLinewidth,b.linewidth=g.linewidth,y.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const N=t.properties.get(b);N.light=y}return b}function S(w,g,y,L,b,P){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===eo)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const F=e.update(w),ee=w.material;if(Array.isArray(ee)){const B=F.groups;for(let O=0,Y=B.length;O<Y;O++){const H=B[O],J=ee[H.materialIndex];if(J&&J.visible){const j=x(w,J,L,P);w.onBeforeShadow(t,w,g,y,F,j,H),t.renderBufferDirect(y,null,F,j,w,H),w.onAfterShadow(t,w,g,y,F,j,H)}}}else if(ee.visible){const B=x(w,ee,L,P);w.onBeforeShadow(t,w,g,y,F,B,null),t.renderBufferDirect(y,null,F,B,w,null),w.onAfterShadow(t,w,g,y,F,B,null)}}const G=w.children;for(let F=0,ee=G.length;F<ee;F++)S(G[F],g,y,L,b,P)}function E(w){w.target.removeEventListener("dispose",E);for(const y in u){const L=u[y],b=w.target.uuid;b in L&&(L[b].dispose(),delete L[b])}}}function Mb(t,e){function n(){let I=!1;const Z=new Ft;let Q=null;const U=new Ft(0,0,0,0);return{setMask:function(q){Q!==q&&!I&&(t.colorMask(q,q,q,q),Q=q)},setLocked:function(q){I=q},setClear:function(q,ne,oe,ve,ue){ue===!0&&(q*=ve,ne*=ve,oe*=ve),Z.set(q,ne,oe,ve),U.equals(Z)===!1&&(t.clearColor(q,ne,oe,ve),U.copy(Z))},reset:function(){I=!1,Q=null,U.set(-1,0,0,0)}}}function i(){let I=!1,Z=!1,Q=null,U=null,q=null;return{setReversed:function(ne){if(Z!==ne){const oe=e.get("EXT_clip_control");ne?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),Z=ne;const ve=q;q=null,this.setClear(ve)}},getReversed:function(){return Z},setTest:function(ne){ne?me(t.DEPTH_TEST):be(t.DEPTH_TEST)},setMask:function(ne){Q!==ne&&!I&&(t.depthMask(ne),Q=ne)},setFunc:function(ne){if(Z&&(ne=e1[ne]),U!==ne){switch(ne){case Dd:t.depthFunc(t.NEVER);break;case Id:t.depthFunc(t.ALWAYS);break;case Nd:t.depthFunc(t.LESS);break;case Io:t.depthFunc(t.LEQUAL);break;case Ud:t.depthFunc(t.EQUAL);break;case Fd:t.depthFunc(t.GEQUAL);break;case Od:t.depthFunc(t.GREATER);break;case zd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}U=ne}},setLocked:function(ne){I=ne},setClear:function(ne){q!==ne&&(q=ne,Z&&(ne=1-ne),t.clearDepth(ne))},reset:function(){I=!1,Q=null,U=null,q=null,Z=!1}}}function r(){let I=!1,Z=null,Q=null,U=null,q=null,ne=null,oe=null,ve=null,ue=null;return{setTest:function(Me){I||(Me?me(t.STENCIL_TEST):be(t.STENCIL_TEST))},setMask:function(Me){Z!==Me&&!I&&(t.stencilMask(Me),Z=Me)},setFunc:function(Me,Oe,_e){(Q!==Me||U!==Oe||q!==_e)&&(t.stencilFunc(Me,Oe,_e),Q=Me,U=Oe,q=_e)},setOp:function(Me,Oe,_e){(ne!==Me||oe!==Oe||ve!==_e)&&(t.stencilOp(Me,Oe,_e),ne=Me,oe=Oe,ve=_e)},setLocked:function(Me){I=Me},setClear:function(Me){ue!==Me&&(t.clearStencil(Me),ue=Me)},reset:function(){I=!1,Z=null,Q=null,U=null,q=null,ne=null,oe=null,ve=null,ue=null}}}const s=new n,a=new i,o=new r;let l={};const u=new WeakMap;let c={},h={},d={},m=new WeakMap,_=[],M=null,v=!1,f=null,p=null,x=null,S=null,E=null,w=null,g=null,y=new Ge(0,0,0),L=0,b=!1,P=null,N=null,G=null,F=null,ee=null;const B=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Y=0;const H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=Y>=2);let J=null,j={};const ce=t.getParameter(t.SCISSOR_BOX),ge=t.getParameter(t.VIEWPORT),te=new Ft().fromArray(ce),fe=new Ft().fromArray(ge);function de(I,Z,Q,U){const q=new Uint8Array(4),ne=t.createTexture();t.bindTexture(I,ne),t.texParameteri(I,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(I,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let oe=0;oe<Q;oe++)I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY?t.texImage3D(Z,0,t.RGBA,1,1,U,0,t.RGBA,t.UNSIGNED_BYTE,q):t.texImage2D(Z+oe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,q);return ne}const he={};he[t.TEXTURE_2D]=de(t.TEXTURE_2D,t.TEXTURE_2D,1),he[t.TEXTURE_CUBE_MAP]=de(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[t.TEXTURE_2D_ARRAY]=de(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),he[t.TEXTURE_3D]=de(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(t.DEPTH_TEST),a.setFunc(Io),Xe(!1),at(g0),me(t.CULL_FACE),je(is);function me(I){c[I]!==!0&&(t.enable(I),c[I]=!0)}function be(I){c[I]!==!1&&(t.disable(I),c[I]=!1)}function Ke(I,Z){return d[I]!==Z?(t.bindFramebuffer(I,Z),d[I]=Z,I===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=Z),I===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=Z),!0):!1}function Re(I,Z){let Q=_,U=!1;if(I){Q=m.get(Z),Q===void 0&&(Q=[],m.set(Z,Q));const q=I.textures;if(Q.length!==q.length||Q[0]!==t.COLOR_ATTACHMENT0){for(let ne=0,oe=q.length;ne<oe;ne++)Q[ne]=t.COLOR_ATTACHMENT0+ne;Q.length=q.length,U=!0}}else Q[0]!==t.BACK&&(Q[0]=t.BACK,U=!0);U&&t.drawBuffers(Q)}function Ye(I){return M!==I?(t.useProgram(I),M=I,!0):!1}const Ce={[zs]:t.FUNC_ADD,[EM]:t.FUNC_SUBTRACT,[wM]:t.FUNC_REVERSE_SUBTRACT};Ce[TM]=t.MIN,Ce[AM]=t.MAX;const He={[bM]:t.ZERO,[RM]:t.ONE,[CM]:t.SRC_COLOR,[K_]:t.SRC_ALPHA,[UM]:t.SRC_ALPHA_SATURATE,[IM]:t.DST_COLOR,[LM]:t.DST_ALPHA,[PM]:t.ONE_MINUS_SRC_COLOR,[Z_]:t.ONE_MINUS_SRC_ALPHA,[NM]:t.ONE_MINUS_DST_COLOR,[DM]:t.ONE_MINUS_DST_ALPHA,[FM]:t.CONSTANT_COLOR,[OM]:t.ONE_MINUS_CONSTANT_COLOR,[zM]:t.CONSTANT_ALPHA,[BM]:t.ONE_MINUS_CONSTANT_ALPHA};function je(I,Z,Q,U,q,ne,oe,ve,ue,Me){if(I===is){v===!0&&(be(t.BLEND),v=!1);return}if(v===!1&&(me(t.BLEND),v=!0),I!==MM){if(I!==f||Me!==b){if((p!==zs||E!==zs)&&(t.blendEquation(t.FUNC_ADD),p=zs,E=zs),Me)switch(I){case po:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ha:t.blendFunc(t.ONE,t.ONE);break;case v0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case _0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ht("WebGLState: Invalid blending: ",I);break}else switch(I){case po:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ha:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case v0:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _0:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",I);break}x=null,S=null,w=null,g=null,y.set(0,0,0),L=0,f=I,b=Me}return}q=q||Z,ne=ne||Q,oe=oe||U,(Z!==p||q!==E)&&(t.blendEquationSeparate(Ce[Z],Ce[q]),p=Z,E=q),(Q!==x||U!==S||ne!==w||oe!==g)&&(t.blendFuncSeparate(He[Q],He[U],He[ne],He[oe]),x=Q,S=U,w=ne,g=oe),(ve.equals(y)===!1||ue!==L)&&(t.blendColor(ve.r,ve.g,ve.b,ue),y.copy(ve),L=ue),f=I,b=!1}function gt(I,Z){I.side===Mi?be(t.CULL_FACE):me(t.CULL_FACE);let Q=I.side===Vn;Z&&(Q=!Q),Xe(Q),I.blending===po&&I.transparent===!1?je(is):je(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const U=I.stencilWrite;o.setTest(U),U&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ot(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?me(t.SAMPLE_ALPHA_TO_COVERAGE):be(t.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(I){P!==I&&(I?t.frontFace(t.CW):t.frontFace(t.CCW),P=I)}function at(I){I!==SM?(me(t.CULL_FACE),I!==N&&(I===g0?t.cullFace(t.BACK):I===yM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):be(t.CULL_FACE),N=I}function Et(I){I!==G&&(O&&t.lineWidth(I),G=I)}function ot(I,Z,Q){I?(me(t.POLYGON_OFFSET_FILL),(F!==Z||ee!==Q)&&(F=Z,ee=Q,a.getReversed()&&(Z=-Z,Q=-Q),t.polygonOffset(Z,Q))):be(t.POLYGON_OFFSET_FILL)}function Dt(I){I?me(t.SCISSOR_TEST):be(t.SCISSOR_TEST)}function Ct(I){I===void 0&&(I=t.TEXTURE0+B-1),J!==I&&(t.activeTexture(I),J=I)}function It(I,Z,Q){Q===void 0&&(J===null?Q=t.TEXTURE0+B-1:Q=J);let U=j[Q];U===void 0&&(U={type:void 0,texture:void 0},j[Q]=U),(U.type!==I||U.texture!==Z)&&(J!==Q&&(t.activeTexture(Q),J=Q),t.bindTexture(I,Z||he[I]),U.type=I,U.texture=Z)}function $(){const I=j[J];I!==void 0&&I.type!==void 0&&(t.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function St(){try{t.compressedTexImage2D(...arguments)}catch(I){ht("WebGLState:",I)}}function Ze(){try{t.compressedTexImage3D(...arguments)}catch(I){ht("WebGLState:",I)}}function ct(){try{t.texSubImage2D(...arguments)}catch(I){ht("WebGLState:",I)}}function xe(){try{t.texSubImage3D(...arguments)}catch(I){ht("WebGLState:",I)}}function ft(){try{t.compressedTexSubImage2D(...arguments)}catch(I){ht("WebGLState:",I)}}function Te(){try{t.compressedTexSubImage3D(...arguments)}catch(I){ht("WebGLState:",I)}}function Be(){try{t.texStorage2D(...arguments)}catch(I){ht("WebGLState:",I)}}function D(){try{t.texStorage3D(...arguments)}catch(I){ht("WebGLState:",I)}}function T(){try{t.texImage2D(...arguments)}catch(I){ht("WebGLState:",I)}}function C(){try{t.texImage3D(...arguments)}catch(I){ht("WebGLState:",I)}}function V(I){return h[I]!==void 0?h[I]:t.getParameter(I)}function k(I,Z){h[I]!==Z&&(t.pixelStorei(I,Z),h[I]=Z)}function se(I){te.equals(I)===!1&&(t.scissor(I.x,I.y,I.z,I.w),te.copy(I))}function le(I){fe.equals(I)===!1&&(t.viewport(I.x,I.y,I.z,I.w),fe.copy(I))}function R(I,Z){let Q=u.get(Z);Q===void 0&&(Q=new WeakMap,u.set(Z,Q));let U=Q.get(I);U===void 0&&(U=t.getUniformBlockIndex(Z,I.name),t.uniformBlockBinding(Z,U,U),Q.set(I,U))}function z(I,Z,Q){const q=u.get(Z).get(I);l[q]!==Q&&(t.bindBufferBase(t.UNIFORM_BUFFER,q,Q),l[q]=Q)}function W(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),c={},h={},J=null,j={},d={},l={},m=new WeakMap,_=[],M=null,v=!1,f=null,p=null,x=null,S=null,E=null,w=null,g=null,y=new Ge(0,0,0),L=0,b=!1,P=null,N=null,G=null,F=null,ee=null,te.set(0,0,t.canvas.width,t.canvas.height),fe.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:me,disable:be,bindFramebuffer:Ke,drawBuffers:Re,useProgram:Ye,setBlending:je,setMaterial:gt,setFlipSided:Xe,setCullFace:at,setLineWidth:Et,setPolygonOffset:ot,setScissorTest:Dt,activeTexture:Ct,bindTexture:It,unbindTexture:$,compressedTexImage2D:St,compressedTexImage3D:Ze,texImage2D:T,texImage3D:C,pixelStorei:k,getParameter:V,updateUBOMapping:R,uniformBlockBinding:z,texStorage2D:Be,texStorage3D:D,texSubImage2D:ct,texSubImage3D:xe,compressedTexSubImage2D:ft,compressedTexSubImage3D:Te,scissor:se,viewport:le,reset:W}}function Eb(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ue,c=new WeakMap,h=new Set;let d;const m=new WeakMap,_=new Set,M=new FinalizationRegistry(D=>_.delete(D));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(D,T){return v?new OffscreenCanvas(D,T):Xu("canvas")}function p(D,T,C){let V=1;const k=Be(D);if((k.width>C||k.height>C)&&(V=C/Math.max(k.width,k.height)),V<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const se=Math.floor(V*k.width),le=Math.floor(V*k.height);d===void 0&&(d=f(se,le));const R=T?f(se,le):d;return R.width=se,R.height=le,R.getContext("2d").drawImage(D,0,0,se,le),We("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+se+"x"+le+")."),R}else return"data"in D&&We("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),D;return D}function x(D){return D.generateMipmaps}function S(D){t.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?t.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(D,T,C,V,k,se=!1){if(D!==null){if(t[D]!==void 0)return t[D];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let le;V&&(le=e.get("EXT_texture_norm16"),le||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let R=T;if(T===t.RED&&(C===t.FLOAT&&(R=t.R32F),C===t.HALF_FLOAT&&(R=t.R16F),C===t.UNSIGNED_BYTE&&(R=t.R8),C===t.UNSIGNED_SHORT&&le&&(R=le.R16_EXT),C===t.SHORT&&le&&(R=le.R16_SNORM_EXT)),T===t.RED_INTEGER&&(C===t.UNSIGNED_BYTE&&(R=t.R8UI),C===t.UNSIGNED_SHORT&&(R=t.R16UI),C===t.UNSIGNED_INT&&(R=t.R32UI),C===t.BYTE&&(R=t.R8I),C===t.SHORT&&(R=t.R16I),C===t.INT&&(R=t.R32I)),T===t.RG&&(C===t.FLOAT&&(R=t.RG32F),C===t.HALF_FLOAT&&(R=t.RG16F),C===t.UNSIGNED_BYTE&&(R=t.RG8),C===t.UNSIGNED_SHORT&&le&&(R=le.RG16_EXT),C===t.SHORT&&le&&(R=le.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(C===t.UNSIGNED_BYTE&&(R=t.RG8UI),C===t.UNSIGNED_SHORT&&(R=t.RG16UI),C===t.UNSIGNED_INT&&(R=t.RG32UI),C===t.BYTE&&(R=t.RG8I),C===t.SHORT&&(R=t.RG16I),C===t.INT&&(R=t.RG32I)),T===t.RGB_INTEGER&&(C===t.UNSIGNED_BYTE&&(R=t.RGB8UI),C===t.UNSIGNED_SHORT&&(R=t.RGB16UI),C===t.UNSIGNED_INT&&(R=t.RGB32UI),C===t.BYTE&&(R=t.RGB8I),C===t.SHORT&&(R=t.RGB16I),C===t.INT&&(R=t.RGB32I)),T===t.RGBA_INTEGER&&(C===t.UNSIGNED_BYTE&&(R=t.RGBA8UI),C===t.UNSIGNED_SHORT&&(R=t.RGBA16UI),C===t.UNSIGNED_INT&&(R=t.RGBA32UI),C===t.BYTE&&(R=t.RGBA8I),C===t.SHORT&&(R=t.RGBA16I),C===t.INT&&(R=t.RGBA32I)),T===t.RGB&&(C===t.UNSIGNED_SHORT&&le&&(R=le.RGB16_EXT),C===t.SHORT&&le&&(R=le.RGB16_SNORM_EXT),C===t.UNSIGNED_INT_5_9_9_9_REV&&(R=t.RGB9_E5),C===t.UNSIGNED_INT_10F_11F_11F_REV&&(R=t.R11F_G11F_B10F)),T===t.RGBA){const z=se?Wu:rt.getTransfer(k);C===t.FLOAT&&(R=t.RGBA32F),C===t.HALF_FLOAT&&(R=t.RGBA16F),C===t.UNSIGNED_BYTE&&(R=z===vt?t.SRGB8_ALPHA8:t.RGBA8),C===t.UNSIGNED_SHORT&&le&&(R=le.RGBA16_EXT),C===t.SHORT&&le&&(R=le.RGBA16_SNORM_EXT),C===t.UNSIGNED_SHORT_4_4_4_4&&(R=t.RGBA4),C===t.UNSIGNED_SHORT_5_5_5_1&&(R=t.RGB5_A1)}return(R===t.R16F||R===t.R32F||R===t.RG16F||R===t.RG32F||R===t.RGBA16F||R===t.RGBA32F)&&e.get("EXT_color_buffer_float"),R}function g(D,T){let C;return D?T===null||T===Oi||T===ma?C=t.DEPTH24_STENCIL8:T===Ei?C=t.DEPTH32F_STENCIL8:T===Uo&&(C=t.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Oi||T===ma?C=t.DEPTH_COMPONENT24:T===Ei?C=t.DEPTH_COMPONENT32F:T===Uo&&(C=t.DEPTH_COMPONENT16),C}function y(D,T){return x(D)===!0||D.isFramebufferTexture&&D.minFilter!==ln&&D.minFilter!==zn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function L(D){const T=new WeakRef(D);i.get(D).__ref=T,_.add(T),M.register(D,T,T)}function b(D){const T=i.get(D).__ref;T!==void 0&&(_.delete(T),M.unregister(T))}function P(D){G(D.target)}function N(D){F(D.target)}function G(D){D.removeEventListener("dispose",P),b(D),B(D),D.isVideoTexture&&c.delete(D),D.isHTMLTexture&&h.delete(D)}function F(D){D.removeEventListener("dispose",N),b(D),Y(D)}function ee(){for(const D of _){const T=D.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):G(T))}_.clear(),h.clear()}function B(D){const T=i.get(D);if(T.__webglInit===void 0)return;const C=D.source,V=m.get(C);if(V){const k=V[T.__cacheKey];k.usedTimes--,k.usedTimes===0&&O(D),Object.keys(V).length===0&&m.delete(C)}i.remove(D)}function O(D){const T=i.get(D);t.deleteTexture(T.__webglTexture);const C=D.source,V=m.get(C);delete V[T.__cacheKey],a.memory.textures--}function Y(D){const T=i.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();const C=D.depthTexture;if(C&&C.renderTarget===D&&G(C),D.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(T.__webglFramebuffer[k]))for(let se=0;se<T.__webglFramebuffer[k].length;se++)t.deleteFramebuffer(T.__webglFramebuffer[k][se]);else t.deleteFramebuffer(T.__webglFramebuffer[k]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[k])}else{if(Array.isArray(T.__webglFramebuffer))for(let k=0;k<T.__webglFramebuffer.length;k++)t.deleteFramebuffer(T.__webglFramebuffer[k]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let k=0;k<T.__webglColorRenderbuffer.length;k++)T.__webglColorRenderbuffer[k]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[k]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=D.textures;for(let k=0,se=V.length;k<se;k++){const le=i.get(V[k]);le.__webglTexture&&(t.deleteTexture(le.__webglTexture),a.memory.textures--),i.remove(V[k])}i.remove(D)}let H=0;function J(){H=0}function j(){return H}function ce(D){H=D}function ge(){const D=H;return D>=r.maxTextures&&We("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,D}function te(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function fe(D,T){const C=i.get(D);if(D.isVideoTexture&&ft(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&C.__version!==D.version){const V=D.image;if(V===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(C,D,T);return}}else D.isExternalTexture&&(C.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,C.__webglTexture,t.TEXTURE0+T)}function de(D,T){const C=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&C.__version!==D.version){gt(C,D,T);return}else D.isExternalTexture&&(C.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,C.__webglTexture,t.TEXTURE0+T)}function he(D,T){const C=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&C.__version!==D.version){gt(C,D,T);return}n.bindTexture(t.TEXTURE_3D,C.__webglTexture,t.TEXTURE0+T)}function me(D,T){const C=i.get(D);if(D.version>0&&C.__version!==D.version){Xe(C,D,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+T)}const be={[fs]:t.REPEAT,[Ki]:t.CLAMP_TO_EDGE,[Bd]:t.MIRRORED_REPEAT},Ke={[ln]:t.NEAREST,[GM]:t.NEAREST_MIPMAP_NEAREST,[cl]:t.NEAREST_MIPMAP_LINEAR,[zn]:t.LINEAR,[Jc]:t.LINEAR_MIPMAP_NEAREST,[Er]:t.LINEAR_MIPMAP_LINEAR},Re={[YM]:t.NEVER,[ox]:t.ALWAYS,[qM]:t.LESS,[sx]:t.LEQUAL,[$M]:t.EQUAL,[ax]:t.GEQUAL,[KM]:t.GREATER,[ZM]:t.NOTEQUAL};function Ye(D,T){if(T.type===Ei&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===zn||T.magFilter===Jc||T.magFilter===cl||T.magFilter===Er||T.minFilter===zn||T.minFilter===Jc||T.minFilter===cl||T.minFilter===Er)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(D,t.TEXTURE_WRAP_S,be[T.wrapS]),t.texParameteri(D,t.TEXTURE_WRAP_T,be[T.wrapT]),(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)&&t.texParameteri(D,t.TEXTURE_WRAP_R,be[T.wrapR]),t.texParameteri(D,t.TEXTURE_MAG_FILTER,Ke[T.magFilter]),t.texParameteri(D,t.TEXTURE_MIN_FILTER,Ke[T.minFilter]),T.compareFunction&&(t.texParameteri(D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(D,t.TEXTURE_COMPARE_FUNC,Re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ln||T.minFilter!==cl&&T.minFilter!==Er||T.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const C=e.get("EXT_texture_filter_anisotropic");t.texParameterf(D,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ce(D,T){let C=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",P),L(T));const V=T.source;let k=m.get(V);k===void 0&&(k={},m.set(V,k));const se=te(T);if(se!==D.__cacheKey){k[se]===void 0&&(k[se]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,C=!0),k[se].usedTimes++;const le=k[D.__cacheKey];le!==void 0&&(k[D.__cacheKey].usedTimes--,le.usedTimes===0&&O(T)),D.__cacheKey=se,D.__webglTexture=k[se].texture}return C}function He(D,T,C){return Math.floor(Math.floor(D/C)/T)}function je(D,T,C,V){const se=D.updateRanges;if(se.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,C,V,T.data);else{se.sort((I,Z)=>I.start-Z.start);let le=0;for(let I=1;I<se.length;I++){const Z=se[le],Q=se[I],U=Z.start+Z.count,q=He(Q.start,T.width,4),ne=He(Z.start,T.width,4);Q.start<=U+1&&q===ne&&He(Q.start+Q.count-1,T.width,4)===q?Z.count=Math.max(Z.count,Q.start+Q.count-Z.start):(++le,se[le]=Q)}se.length=le+1;const R=n.getParameter(t.UNPACK_ROW_LENGTH),z=n.getParameter(t.UNPACK_SKIP_PIXELS),W=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let I=0,Z=se.length;I<Z;I++){const Q=se[I],U=Math.floor(Q.start/4),q=Math.ceil(Q.count/4),ne=U%T.width,oe=Math.floor(U/T.width),ve=q,ue=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(t.UNPACK_SKIP_ROWS,oe),n.texSubImage2D(t.TEXTURE_2D,0,ne,oe,ve,ue,C,V,T.data)}D.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,R),n.pixelStorei(t.UNPACK_SKIP_PIXELS,z),n.pixelStorei(t.UNPACK_SKIP_ROWS,W)}}function gt(D,T,C){let V=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(V=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(V=t.TEXTURE_3D);const k=Ce(D,T),se=T.source;n.bindTexture(V,D.__webglTexture,t.TEXTURE0+C);const le=i.get(se);if(se.version!==le.__version||k===!0){if(n.activeTexture(t.TEXTURE0+C),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ue=rt.getPrimaries(rt.workingColorSpace),Me=T.colorSpace===Sr?null:rt.getPrimaries(T.colorSpace),Oe=T.colorSpace===Sr||ue===Me?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let z=p(T.image,!1,r.maxTextureSize);z=Te(T,z);const W=s.convert(T.format,T.colorSpace),I=s.convert(T.type);let Z=w(T.internalFormat,W,I,T.normalized,T.colorSpace,T.isVideoTexture);Ye(V,T);let Q;const U=T.mipmaps,q=T.isVideoTexture!==!0,ne=le.__version===void 0||k===!0,oe=se.dataReady,ve=y(T,z);if(T.isDepthTexture)Z=g(T.format===wr,T.type),ne&&(q?n.texStorage2D(t.TEXTURE_2D,1,Z,z.width,z.height):n.texImage2D(t.TEXTURE_2D,0,Z,z.width,z.height,0,W,I,null));else if(T.isDataTexture)if(U.length>0){q&&ne&&n.texStorage2D(t.TEXTURE_2D,ve,Z,U[0].width,U[0].height);for(let ue=0,Me=U.length;ue<Me;ue++)Q=U[ue],q?oe&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,Q.width,Q.height,W,I,Q.data):n.texImage2D(t.TEXTURE_2D,ue,Z,Q.width,Q.height,0,W,I,Q.data);T.generateMipmaps=!1}else q?(ne&&n.texStorage2D(t.TEXTURE_2D,ve,Z,z.width,z.height),oe&&je(T,z,W,I)):n.texImage2D(t.TEXTURE_2D,0,Z,z.width,z.height,0,W,I,z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){q&&ne&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ve,Z,U[0].width,U[0].height,z.depth);for(let ue=0,Me=U.length;ue<Me;ue++)if(Q=U[ue],T.format!==wi)if(W!==null)if(q){if(oe)if(T.layerUpdates.size>0){const Oe=j0(Q.width,Q.height,T.format,T.type);for(const _e of T.layerUpdates){const ke=Q.data.subarray(_e*Oe/Q.data.BYTES_PER_ELEMENT,(_e+1)*Oe/Q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,_e,Q.width,Q.height,1,W,ke)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,Q.width,Q.height,z.depth,W,Q.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ue,Z,Q.width,Q.height,z.depth,0,Q.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?oe&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,Q.width,Q.height,z.depth,W,I,Q.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ue,Z,Q.width,Q.height,z.depth,0,W,I,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{q&&ne&&n.texStorage2D(t.TEXTURE_2D,ve,Z,U[0].width,U[0].height);for(let ue=0,Me=U.length;ue<Me;ue++)Q=U[ue],T.format!==wi?W!==null?q?oe&&n.compressedTexSubImage2D(t.TEXTURE_2D,ue,0,0,Q.width,Q.height,W,Q.data):n.compressedTexImage2D(t.TEXTURE_2D,ue,Z,Q.width,Q.height,0,Q.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?oe&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,Q.width,Q.height,W,I,Q.data):n.texImage2D(t.TEXTURE_2D,ue,Z,Q.width,Q.height,0,W,I,Q.data)}else if(T.isDataArrayTexture)if(q){if(ne&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ve,Z,z.width,z.height,z.depth),oe)if(T.layerUpdates.size>0){const ue=j0(z.width,z.height,T.format,T.type);for(const Me of T.layerUpdates){const Oe=z.data.subarray(Me*ue/z.data.BYTES_PER_ELEMENT,(Me+1)*ue/z.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Me,z.width,z.height,1,W,I,Oe)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,W,I,z.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Z,z.width,z.height,z.depth,0,W,I,z.data);else if(T.isData3DTexture)q?(ne&&n.texStorage3D(t.TEXTURE_3D,ve,Z,z.width,z.height,z.depth),oe&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,W,I,z.data)):n.texImage3D(t.TEXTURE_3D,0,Z,z.width,z.height,z.depth,0,W,I,z.data);else if(T.isFramebufferTexture){if(ne)if(q)n.texStorage2D(t.TEXTURE_2D,ve,Z,z.width,z.height);else{let ue=z.width,Me=z.height;for(let Oe=0;Oe<ve;Oe++)n.texImage2D(t.TEXTURE_2D,Oe,Z,ue,Me,0,W,I,null),ue>>=1,Me>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const ue=t.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),z.parentNode!==ue){ue.appendChild(z),h.add(T),ue.onpaint=Me=>{const Oe=Me.changedElements;for(const _e of h)Oe.includes(_e.image)&&(_e.needsUpdate=!0)},ue.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,z);else{const Oe=t.RGBA,_e=t.RGBA,ke=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Oe,_e,ke,z)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(U.length>0){if(q&&ne){const ue=Be(U[0]);n.texStorage2D(t.TEXTURE_2D,ve,Z,ue.width,ue.height)}for(let ue=0,Me=U.length;ue<Me;ue++)Q=U[ue],q?oe&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,W,I,Q):n.texImage2D(t.TEXTURE_2D,ue,Z,W,I,Q);T.generateMipmaps=!1}else if(q){if(ne){const ue=Be(z);n.texStorage2D(t.TEXTURE_2D,ve,Z,ue.width,ue.height)}oe&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,W,I,z)}else n.texImage2D(t.TEXTURE_2D,0,Z,W,I,z);x(T)&&T.mipmapsAutoUpdate===!0&&S(V),le.__version=se.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Xe(D,T,C){if(T.image.length!==6)return;const V=Ce(D,T),k=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+C);const se=i.get(k);if(k.version!==se.__version||V===!0){n.activeTexture(t.TEXTURE0+C);const le=rt.getPrimaries(rt.workingColorSpace),R=T.colorSpace===Sr?null:rt.getPrimaries(T.colorSpace),z=T.colorSpace===Sr||le===R?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);const W=T.isCompressedTexture||T.image[0].isCompressedTexture,I=T.image[0]&&T.image[0].isDataTexture,Z=[];for(let _e=0;_e<6;_e++)!W&&!I?Z[_e]=p(T.image[_e],!0,r.maxCubemapSize):Z[_e]=I?T.image[_e].image:T.image[_e],Z[_e]=Te(T,Z[_e]);const Q=Z[0],U=s.convert(T.format,T.colorSpace),q=s.convert(T.type);let ne=w(T.internalFormat,U,q,T.normalized,T.colorSpace);const oe=T.isVideoTexture!==!0,ve=se.__version===void 0||V===!0,ue=k.dataReady;let Me=y(T,Q);Ye(t.TEXTURE_CUBE_MAP,T);let Oe;if(T.isDepthTexture){if(ne=g(T.format===wr,T.type),ve)if(oe)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ne,Q.width,Q.height);else for(let _e=0;_e<6;_e++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ne,Q.width,Q.height,0,U,q,null)}else if(W){oe&&ve&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Me,ne,Q.width,Q.height);for(let _e=0;_e<6;_e++){Oe=Z[_e].mipmaps;for(let ke=0;ke<Oe.length;ke++){const Pe=Oe[ke];T.format!==wi?U!==null?oe?ue&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke,0,0,Pe.width,Pe.height,U,Pe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke,ne,Pe.width,Pe.height,0,Pe.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke,0,0,Pe.width,Pe.height,U,q,Pe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke,ne,Pe.width,Pe.height,0,U,q,Pe.data)}}}else{if(Oe=T.mipmaps,oe&&ve){Oe.length>0&&Me++;const _e=Be(Z[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Me,ne,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(I){oe?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Z[_e].width,Z[_e].height,U,q,Z[_e].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ne,Z[_e].width,Z[_e].height,0,U,q,Z[_e].data);for(let ke=0;ke<Oe.length;ke++){const Je=Oe[ke].image[_e].image;oe?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke+1,0,0,Je.width,Je.height,U,q,Je.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke+1,ne,Je.width,Je.height,0,U,q,Je.data)}}else{oe?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,U,q,Z[_e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ne,U,q,Z[_e]);for(let ke=0;ke<Oe.length;ke++){const Pe=Oe[ke];oe?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke+1,0,0,U,q,Pe.image[_e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ke+1,ne,U,q,Pe.image[_e])}}}x(T)&&T.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),se.__version=k.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function at(D,T,C,V,k,se){const le=s.convert(C.format,C.colorSpace),R=s.convert(C.type),z=w(C.internalFormat,le,R,C.normalized,C.colorSpace),W=i.get(T),I=i.get(C);if(I.__renderTarget=T,!W.__hasExternalTextures){const Z=Math.max(1,T.width>>se),Q=Math.max(1,T.height>>se);k===t.TEXTURE_3D||k===t.TEXTURE_2D_ARRAY?n.texImage3D(k,se,z,Z,Q,T.depth,0,le,R,null):n.texImage2D(k,se,z,Z,Q,0,le,R,null)}n.bindFramebuffer(t.FRAMEBUFFER,D),xe(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,V,k,I.__webglTexture,0,ct(T)):(k===t.TEXTURE_2D||k>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,V,k,I.__webglTexture,se),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Et(D,T,C){if(t.bindRenderbuffer(t.RENDERBUFFER,D),T.depthBuffer){const V=T.depthTexture,k=V&&V.isDepthTexture?V.type:null,se=g(T.stencilBuffer,k),le=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;xe(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ct(T),se,T.width,T.height):C?t.renderbufferStorageMultisample(t.RENDERBUFFER,ct(T),se,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,se,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,D)}else{const V=T.textures;for(let k=0;k<V.length;k++){const se=V[k],le=s.convert(se.format,se.colorSpace),R=s.convert(se.type),z=w(se.internalFormat,le,R,se.normalized,se.colorSpace);xe(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ct(T),z,T.width,T.height):C?t.renderbufferStorageMultisample(t.RENDERBUFFER,ct(T),z,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,z,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ot(D,T,C){const V=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const k=i.get(T.depthTexture);k.__renderTarget=T;const se=V?T.depthTexture.image[0]:T.depthTexture.image;(!k.__webglTexture||se.width!==T.width||se.height!==T.height)&&(se.width=T.width,se.height=T.height,T.depthTexture.needsUpdate=!0),V?me(T.depthTexture,0):fe(T.depthTexture,0);const le=k.__webglTexture,R=ct(T),z=V?t.TEXTURE_CUBE_MAP_POSITIVE_X+C:t.TEXTURE_2D,W=T.depthTexture.format===wr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Fr)xe(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,W,z,le,0,R):t.framebufferTexture2D(t.FRAMEBUFFER,W,z,le,0);else if(T.depthTexture.format===wr)xe(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,W,z,le,0,R):t.framebufferTexture2D(t.FRAMEBUFFER,W,z,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(D){const T=i.get(D),C=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const V=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),V){const k=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,V.removeEventListener("dispose",k)};V.addEventListener("dispose",k),T.__depthDisposeCallback=k}T.__boundDepthTexture=V}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(C)for(let V=0;V<6;V++)ot(T.__webglFramebuffer[V],D,V);else D.texture.mipmaps.length>0?ot(T.__webglFramebuffer[0],D,0):ot(T.__webglFramebuffer,D,0);else if(C){T.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[V]),T.__webglDepthbuffer[V]===void 0)T.__webglDepthbuffer[V]=t.createRenderbuffer(),Et(T.__webglDepthbuffer[V],D,!1);else{const k=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer[V];t.bindRenderbuffer(t.RENDERBUFFER,se),t.framebufferRenderbuffer(t.FRAMEBUFFER,k,t.RENDERBUFFER,se)}}else if(D.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Et(T.__webglDepthbuffer,D,!1);else{const k=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,se),t.framebufferRenderbuffer(t.FRAMEBUFFER,k,t.RENDERBUFFER,se)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ct(D,T,C){const V=i.get(D);T!==void 0&&at(V.__webglFramebuffer,D,D.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),C!==void 0&&Dt(D)}function It(D){const T=D.texture,C=i.get(D),V=i.get(T);D.addEventListener("dispose",N),L(D);const k=D.textures,se=D.isWebGLCubeRenderTarget===!0,le=k.length>1;if(le||(V.__webglTexture===void 0&&(V.__webglTexture=t.createTexture()),V.__version=T.version,a.memory.textures++),se){C.__webglFramebuffer=[];for(let R=0;R<6;R++)if(T.mipmaps.length>0){C.__webglFramebuffer[R]=[];for(let z=0;z<T.mipmaps.length;z++)C.__webglFramebuffer[R][z]=t.createFramebuffer()}else C.__webglFramebuffer[R]=t.createFramebuffer()}else{if(T.mipmaps.length>0){C.__webglFramebuffer=[];for(let R=0;R<T.mipmaps.length;R++)C.__webglFramebuffer[R]=t.createFramebuffer()}else C.__webglFramebuffer=t.createFramebuffer();if(le)for(let R=0,z=k.length;R<z;R++){const W=i.get(k[R]);W.__webglTexture===void 0&&(W.__webglTexture=t.createTexture(),a.memory.textures++)}if(D.samples>0&&xe(D)===!1){C.__webglMultisampledFramebuffer=t.createFramebuffer(),C.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let R=0;R<k.length;R++){const z=k[R];C.__webglColorRenderbuffer[R]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,C.__webglColorRenderbuffer[R]);const W=s.convert(z.format,z.colorSpace),I=s.convert(z.type),Z=w(z.internalFormat,W,I,z.normalized,z.colorSpace,D.isXRRenderTarget===!0),Q=ct(D);t.renderbufferStorageMultisample(t.RENDERBUFFER,Q,Z,D.width,D.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+R,t.RENDERBUFFER,C.__webglColorRenderbuffer[R])}t.bindRenderbuffer(t.RENDERBUFFER,null),D.depthBuffer&&(C.__webglDepthRenderbuffer=t.createRenderbuffer(),Et(C.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(se){n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture),Ye(t.TEXTURE_CUBE_MAP,T);for(let R=0;R<6;R++)if(T.mipmaps.length>0)for(let z=0;z<T.mipmaps.length;z++)at(C.__webglFramebuffer[R][z],D,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+R,z);else at(C.__webglFramebuffer[R],D,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+R,0);x(T)?S(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(le){for(let R=0,z=k.length;R<z;R++){const W=k[R],I=i.get(W);let Z=t.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Z=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Z,I.__webglTexture),Ye(Z,W),at(C.__webglFramebuffer,D,W,t.COLOR_ATTACHMENT0+R,Z,0),x(W)&&S(Z)}n.unbindTexture()}else{let R=t.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(R=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(R,V.__webglTexture),Ye(R,T),T.mipmaps.length>0)for(let z=0;z<T.mipmaps.length;z++)at(C.__webglFramebuffer[z],D,T,t.COLOR_ATTACHMENT0,R,z);else at(C.__webglFramebuffer,D,T,t.COLOR_ATTACHMENT0,R,0);x(T)?S(R):T.mipmaps.length>0&&t.texParameteri(R,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}D.depthBuffer&&Dt(D)}function $(D){const T=D.textures;for(let C=0,V=T.length;C<V;C++){const k=T[C];if(x(k)&&k.mipmapsAutoUpdate===!0){const se=E(D),le=i.get(k).__webglTexture;n.bindTexture(se,le),S(se),n.unbindTexture()}}}const St=[];function Ze(D){if(D.samples>0){if(xe(D)===!1){const T=D.textures,C=D.width,V=D.height;let k=t.COLOR_BUFFER_BIT;const se=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,le=i.get(D),R=T.length>1;if(R)for(let W=0;W<T.length;W++)n.bindFramebuffer(t.FRAMEBUFFER,le.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+W,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,le.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+W,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let W=0;W<T.length;W++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(k|=t.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(k|=t.STENCIL_BUFFER_BIT)),R){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,le.__webglColorRenderbuffer[W]);const I=i.get(T[W]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,I,0)}t.blitFramebuffer(0,0,C,V,0,0,C,V,k,t.NEAREST),l===!0&&(St.length=0,St.push(t.COLOR_ATTACHMENT0+W),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&St.push(se),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,St))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),R)for(let W=0;W<T.length;W++){n.bindFramebuffer(t.FRAMEBUFFER,le.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+W,t.RENDERBUFFER,le.__webglColorRenderbuffer[W]);const I=i.get(T[W]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,le.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+W,t.TEXTURE_2D,I,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){const T=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function ct(D){return Math.min(r.maxSamples,D.samples)}function xe(D){const T=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ft(D){const T=a.render.frame;c.get(D)!==T&&(c.set(D,T),D.update())}function Te(D,T){const C=D.colorSpace,V=D.format,k=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||C!==Vu&&C!==Sr&&(rt.getTransfer(C)===vt?(V!==wi||k!==Jn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",C)),T}function Be(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=ge,this.resetTextureUnits=J,this.getTextureUnits=j,this.setTextureUnits=ce,this.setTexture2D=fe,this.setTexture2DArray=de,this.setTexture3D=he,this.setTextureCube=me,this.rebindTextures=Ct,this.setupRenderTarget=It,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=xe,this.dispose=ee}function wb(t,e){function n(i,r=Sr){let s;const a=rt.getTransfer(r);if(i===Jn)return t.UNSIGNED_BYTE;if(i===bp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Rp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===tx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===nx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===j_)return t.BYTE;if(i===ex)return t.SHORT;if(i===Uo)return t.UNSIGNED_SHORT;if(i===Ap)return t.INT;if(i===Oi)return t.UNSIGNED_INT;if(i===Ei)return t.FLOAT;if(i===Pn)return t.HALF_FLOAT;if(i===ix)return t.ALPHA;if(i===rx)return t.RGB;if(i===wi)return t.RGBA;if(i===Fr)return t.DEPTH_COMPONENT;if(i===wr)return t.DEPTH_STENCIL;if(i===Cp)return t.RED;if(i===Pp)return t.RED_INTEGER;if(i===ds)return t.RG;if(i===Lp)return t.RG_INTEGER;if(i===Dp)return t.RGBA_INTEGER;if(i===lu||i===uu||i===cu||i===fu)if(a===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===lu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===lu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kd||i===Hd||i===Gd||i===Vd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===kd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Gd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wd||i===Xd||i===Yd||i===qd||i===$d||i===Hu||i===Kd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Wd||i===Xd)return a===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Yd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===qd)return s.COMPRESSED_R11_EAC;if(i===$d)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Hu)return s.COMPRESSED_RG11_EAC;if(i===Kd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zd||i===Qd||i===Jd||i===jd||i===eh||i===th||i===nh||i===ih||i===rh||i===sh||i===ah||i===oh||i===lh||i===uh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Zd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===th)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ih)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ah)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ch||i===fh||i===dh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ch)return a===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hh||i===ph||i===Gu||i===mh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===hh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ph)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ma?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const Tb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ab=`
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

}`;class bb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new wx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Bn({vertexShader:Tb,fragmentShader:Ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ze(new Tr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rb extends gs{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,u=null,c=null,h=null,d=null,m=null,_=null;const M=typeof XRWebGLBinding<"u",v=new bb,f={},p=n.getContextAttributes();let x=null,S=null;const E=[],w=[],g=new Ue;let y=null,L=null;const b=new Qn;b.viewport=new Ft;const P=new Qn;P.viewport=new Ft;const N=[b,P],G=new z1;let F=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let fe=E[te];return fe===void 0&&(fe=new lf,E[te]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(te){let fe=E[te];return fe===void 0&&(fe=new lf,E[te]=fe),fe.getGripSpace()},this.getHand=function(te){let fe=E[te];return fe===void 0&&(fe=new lf,E[te]=fe),fe.getHandSpace()};function B(te){const fe=w.indexOf(te.inputSource);if(fe===-1)return;const de=E[fe];de!==void 0&&(de.update(te.inputSource,te.frame,u||a),de.dispatchEvent({type:te.type,data:te.inputSource}))}function O(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",Y);for(let te=0;te<E.length;te++){const fe=w[te];fe!==null&&(w[te]=null,E[te].disconnect(fe))}F=null,ee=null,v.reset();for(const te in f)delete f[te];if(e.setRenderTarget(x),m=null,d=null,h=null,r=null,S=null,ge.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),L!==null){const te=L.camera;te.fov=L.fov,te.zoom=L.zoom,te.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(te){u=te},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",O),r.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0&&await n.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,he=null,me=null;p.depth&&(me=p.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,de=p.stencil?wr:Fr,he=p.stencil?ma:Oi);const be={colorFormat:n.RGBA8,depthFormat:me,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(be),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Ln(d.textureWidth,d.textureHeight,{format:wi,type:Jn,depthTexture:new ga(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const de={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,de),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Ln(m.framebufferWidth,m.framebufferHeight,{format:wi,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),ge.setContext(r),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(te){for(let fe=0;fe<te.removed.length;fe++){const de=te.removed[fe],he=w.indexOf(de);he>=0&&(w[he]=null,E[he].disconnect(de))}for(let fe=0;fe<te.added.length;fe++){const de=te.added[fe];let he=w.indexOf(de);if(he===-1){for(let be=0;be<E.length;be++)if(be>=w.length){w.push(de),he=be;break}else if(w[be]===null){w[be]=de,he=be;break}if(he===-1)break}const me=E[he];me&&me.connect(de)}}function H(te,fe){fe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(fe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let fe=te.near,de=te.far;v.texture!==null&&(v.depthNear>0&&(fe=v.depthNear),v.depthFar>0&&(de=v.depthFar)),G.near=P.near=b.near=fe,G.far=P.far=b.far=de,(F!==G.near||ee!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),F=G.near,ee=G.far),G.layers.mask=te.layers.mask|6,b.layers.mask=G.layers.mask&-5,P.layers.mask=G.layers.mask&-3;const he=te.parent,me=G.cameras;H(G,he);for(let be=0;be<me.length;be++)H(me[be],he);G.projectionMatrix.copy(b.projectionMatrix),G.projectionMatrixInverse.copy(b.projectionMatrixInverse),L===null&&te.isPerspectiveCamera&&(L={camera:te,fov:te.fov,zoom:te.zoom}),J(te,G,he)};function J(te,fe,de){de===null?te.matrix.copy(fe.matrixWorld):(te.matrix.copy(de.matrixWorld),te.matrix.invert(),te.matrix.multiply(fe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=vh*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=te)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(G)},this.getCameraTexture=function(te){return f[te]};let j=null;function ce(te,fe){if(c=fe.getViewerPose(u||a),_=fe,c!==null){const de=c.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let he=!1;de.length!==G.cameras.length&&(G.cameras.length=0,he=!0);for(let Re=0;Re<de.length;Re++){const Ye=de[Re];let Ce=null;if(m!==null)Ce=m.getViewport(Ye);else{const je=h.getViewSubImage(d,Ye);Ce=je.viewport,Re===0&&(e.setRenderTargetTextures(S,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(S))}let He=N[Re];He===void 0&&(He=new Qn,He.layers.enable(Re),He.viewport=new Ft,N[Re]=He),He.matrix.fromArray(Ye.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(Ye.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Re===0&&(G.matrix.copy(He.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),he===!0&&G.cameras.push(He)}const me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=i.getBinding();const Re=h.getDepthInformation(de[0]);Re&&Re.isValid&&Re.texture&&v.init(Re,r.renderState)}if(me&&me.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let Re=0;Re<de.length;Re++){const Ye=de[Re].camera;if(Ye){let Ce=f[Ye];Ce||(Ce=new wx,f[Ye]=Ce);const He=h.getCameraImage(Ye);Ce.sourceTexture=He}}}}for(let de=0;de<E.length;de++){const he=w[de],me=E[de];he!==null&&me!==void 0&&me.update(he,fe,u||a)}j&&j(te,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),_=null}const ge=new Px;ge.setAnimationLoop(ce),this.setAnimationLoop=function(te){j=te},this.dispose=function(){}}}const Cb=new _t,kx=new qe;kx.set(-1,0,0,0,1,0,0,0,1);function Pb(t,e){function n(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function i(v,f){f.color.getRGB(v.fogColor.value,Tx(t)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function r(v,f,p,x,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(v,f):f.isMeshLambertMaterial?(s(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(v,f),h(v,f)):f.isMeshPhongMaterial?(s(v,f),c(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(v,f),d(v,f),f.isMeshPhysicalMaterial&&m(v,f,S)):f.isMeshMatcapMaterial?(s(v,f),_(v,f)):f.isMeshDepthMaterial?s(v,f):f.isMeshDistanceMaterial?(s(v,f),M(v,f)):f.isMeshNormalMaterial?s(v,f):f.isLineBasicMaterial?(a(v,f),f.isLineDashedMaterial&&o(v,f)):f.isPointsMaterial?l(v,f,p,x):f.isSpriteMaterial?u(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,n(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===Vn&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,n(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===Vn&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,n(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,n(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const p=e.get(f),x=p.envMap,S=p.envMapRotation;x&&(v.envMap.value=x,v.envMapRotation.value.setFromMatrix4(Cb.makeRotationFromEuler(S)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(kx),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,v.aoMapTransform))}function a(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform))}function o(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,p,x){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*p,v.scale.value=x*.5,f.map&&(v.map.value=f.map,n(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function c(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function h(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function d(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function m(v,f,p){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Vn&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=p.texture,v.transmissionSamplerSize.value.set(p.width,p.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,f){f.matcap&&(v.matcap.value=f.matcap)}function M(v,f){const p=e.get(f).light;v.referencePosition.value.setFromMatrixPosition(p.matrixWorld),v.nearDistance.value=p.shadow.camera.near,v.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Lb(t,e,n,i){let r={},s={};function a(p,x){const S=x.program;i.uniformBlockBinding(p,S,r[p.id])}function o(p,x){let S=r[p.id];S===void 0&&(_(p),S=l(p),r[p.id]=S,p.addEventListener("dispose",v));const E=x.program;i.updateUBOMapping(p,E);const w=e.render.frame;s[p.id]!==w&&(u(p),s[p.id]=w)}function l(p){const x=t.createBuffer(),S=p.__size,E=p.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,S,E),t.bindBuffer(t.UNIFORM_BUFFER,null),x}function u(p){const x=r[p.id],S=p.uniforms,E=p.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let w=0,g=S.length;w<g;w++){const y=S[w];if(Array.isArray(y))for(let L=0,b=y.length;L<b;L++)c(y[L],w,L,E);else c(y,w,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function c(p,x,S,E){if(d(p,x,S,E)===!0){const w=p.__offset,g=p.value;if(Array.isArray(g)){let y=0;for(let L=0;L<g.length;L++){const b=g[L],P=M(b,!0);h(b,p.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,p.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,p.__data)}}function h(p,x,S){typeof p=="number"||typeof p=="boolean"?x[S]=p:p.isMatrix3?(x[S]=p.elements[0],x[S+1]=p.elements[1],x[S+2]=p.elements[2],x[S+3]=0,x[S+4]=p.elements[3],x[S+5]=p.elements[4],x[S+6]=p.elements[5],x[S+7]=0,x[S+8]=p.elements[6],x[S+9]=p.elements[7],x[S+10]=p.elements[8],x[S+11]=0):ArrayBuffer.isView(p)?x.set(p.subarray(0,x.length-S),S):p.toArray(x,S)}function d(p,x,S,E){const w=p.value,g=x+"_"+S;if(Array.isArray(w)){E[g]===void 0&&(E[g]=[]);const y=E[g];let L=!1;for(let b=0;b<w.length;b++)m(w[b],y,b)===!0&&(L=!0);return L}return m(w,E,g)}function m(p,x,S){if(x[S]===void 0)return typeof p=="number"||typeof p=="boolean"?x[S]=p:ArrayBuffer.isView(p)?x[S]=p.slice():x[S]=p.clone(),!0;{const E=x[S];if(typeof p=="number"||typeof p=="boolean"){if(E!==p)return x[S]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(E.equals(p)===!1)return E.copy(p),!0}}return!1}function _(p){const x=p.uniforms;let S=0;const E=16;for(let g=0,y=x.length;g<y;g++){const L=Array.isArray(x[g])?x[g]:[x[g]];for(let b=0,P=L.length;b<P;b++){const N=L[b],G=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(x[g])||Array.isArray(N.value);let ee=S;for(let O=0,Y=G.length;O<Y;O++){const H=G[O],J=M(H,F),j=S%E,ce=j%J.boundary,ge=j+ce;S+=ce,ge!==0&&E-ge<J.storage&&(S+=E-ge),O===0&&(ee=S),S+=J.storage}const B=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new B((S-ee)/Float32Array.BYTES_PER_ELEMENT),N.__offset=ee}}const w=S%E;return w>0&&(S+=E-w),p.__size=S,p.__cache={},this}function M(p,x){const S={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(S.boundary=4,S.storage=4):p.isVector2?(S.boundary=8,S.storage=8):p.isVector3||p.isColor?(S.boundary=16,S.storage=12):p.isVector4?(S.boundary=16,S.storage=16):p.isMatrix3?(S.boundary=16,S.storage=48):p.isMatrix4?(S.boundary=16,S.storage=64):p.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(S.boundary=16,S.storage=p.byteLength):We("WebGLRenderer: Unsupported uniform value type.",p),x===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function v(p){const x=p.target;x.removeEventListener("dispose",v),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function f(){for(const p in r)t.deleteBuffer(r[p]);r={},s={}}return{bind:a,update:o,dispose:f}}const Db=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Li=null;function Ib(){return Li===null&&(Li=new Fp(Db,16,16,ds,Pn),Li.name="DFG_LUT",Li.minFilter=zn,Li.magFilter=zn,Li.wrapS=Ki,Li.wrapT=Ki,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}class Nb{constructor(e={}){const{canvas:n=JM(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Jn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;const M=m,v=new Set([Dp,Lp,Pp]),f=new Set([Jn,Oi,Uo,ma,bp,Rp]),p=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const g=[],y=[];let L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let P=!1,N=null,G=null,F=null,ee=null;this._outputColorSpace=Nn;let B=0,O=0,Y=null,H=-1,J=null;const j=new Ft,ce=new Ft;let ge=null;const te=new Ge(0);let fe=0,de=n.width,he=n.height,me=1,be=null,Ke=null;const Re=new Ft(0,0,de,he),Ye=new Ft(0,0,de,he);let Ce=!1;const He=new Oo,je=new Op;let gt=!1,Xe=!1;const at=new _t,Et=new K,ot=new Ft,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function It(){return Y===null?me:1}let $=i;function St(A,X){return n.getContext(A,X)}let Ze,ct,xe,ft,Te,Be,D,T,C,V,k,se,le,R,z,W,I,Z,Q,U,q,ne,oe;try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${xp}`),n.addEventListener("webglcontextlost",Me,!1),n.addEventListener("webglcontextrestored",Oe,!1),n.addEventListener("webglcontextcreationerror",_e,!1),$===null){const X="webgl2";if($=St(X,A),$===null)throw St(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(A){throw n.removeEventListener("webglcontextlost",Me,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",_e,!1),ht("WebGLRenderer: "+A.message),A}function ve(){Ze=new OT($),Ze.init(),q=new wb($,Ze),ct=new AT($,Ze,e,q),xe=new Mb($,Ze),ct.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),G=$.createFramebuffer(),F=$.createFramebuffer(),ee=$.createFramebuffer(),ft=new kT($),Te=new lb,Be=new Eb($,Ze,xe,Te,ct,q,ft),D=new FT(b),T=new G1($),ne=new wT($,T),C=new zT($,T,ft,ne),V=new GT($,C,T,ne,ft),Z=new HT($,ct,Be),z=new bT(Te),k=new ob(b,D,Ze,ct,ne,z),se=new Pb(b,Te),le=new cb,R=new gb(Ze),I=new ET(b,D,xe,V,_,l),W=new yb(b,V,ct),oe=new Lb($,ft,ct,xe),Q=new TT($,Ze,ft),U=new BT($,Ze,ft),ft.programs=k.programs,b.capabilities=ct,b.extensions=Ze,b.properties=Te,b.renderLists=le,b.shadowMap=W,b.state=xe,b.info=ft}M!==Jn&&(L=new WT(M,n.width,n.height,o,r,s));const ue=new Rb(b,$);this.xr=ue,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const A=Ze.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ze.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(A){A!==void 0&&(me=A,this.setSize(de,he,!1))},this.getSize=function(A){return A.set(de,he)},this.setSize=function(A,X,ae=!0){if(ue.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}de=A,he=X,n.width=Math.floor(A*me),n.height=Math.floor(X*me),ae===!0&&(n.style.width=A+"px",n.style.height=X+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(de*me,he*me).floor()},this.setDrawingBufferSize=function(A,X,ae){de=A,he=X,me=ae,n.width=Math.floor(A*ae),n.height=Math.floor(X*ae),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(M===Jn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(j)},this.getViewport=function(A){return A.copy(Re)},this.setViewport=function(A,X,ae,ie){A.isVector4?Re.set(A.x,A.y,A.z,A.w):Re.set(A,X,ae,ie),xe.viewport(j.copy(Re).multiplyScalar(It()).round())},this.getScissor=function(A){return A.copy(Ye)},this.setScissor=function(A,X,ae,ie){A.isVector4?Ye.set(A.x,A.y,A.z,A.w):Ye.set(A,X,ae,ie),xe.scissor(ce.copy(Ye).multiplyScalar(It()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(A){xe.setScissorTest(Ce=A)},this.setOpaqueSort=function(A){be=A},this.setTransparentSort=function(A){Ke=A},this.getClearColor=function(A){return A.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,ae=!0){let ie=0;if(A){let re=!1;if(Y!==null){const ye=Y.texture.format;re=v.has(ye)}if(re){const ye=Y.texture.type,De=f.has(ye),Se=I.getClearColor(),Ae=I.getClearAlpha(),Fe=Se.r,$e=Se.g,nt=Se.b;De?(p[0]=Fe,p[1]=$e,p[2]=nt,p[3]=Ae,$.clearBufferuiv($.COLOR,0,p)):(x[0]=Fe,x[1]=$e,x[2]=nt,x[3]=Ae,$.clearBufferiv($.COLOR,0,x))}else ie|=$.COLOR_BUFFER_BIT}X&&(ie|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ie|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&$.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){n.removeEventListener("webglcontextlost",Me,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",_e,!1),I.dispose(),le.dispose(),R.dispose(),Be.dispose(),Te.dispose(),D.dispose(),V.dispose(),C.dispose(),ne.dispose(),oe.dispose(),k.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",nn),ue.removeEventListener("sessionend",Ve),tt.stop()};function Me(A){A.preventDefault(),Yu("WebGLRenderer: Context Lost."),P=!0}function Oe(){Yu("WebGLRenderer: Context Restored."),P=!1;const A=ft.autoReset,X=W.enabled,ae=W.autoUpdate,ie=W.needsUpdate,re=W.type;ve(),ft.autoReset=A,W.enabled=X,W.autoUpdate=ae,W.needsUpdate=ie,W.type=re}function _e(A){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ke(A){const X=A.target;X.removeEventListener("dispose",ke),Pe(X)}function Pe(A){Je(A),Te.remove(A)}function Je(A){const X=Te.get(A).programs;X!==void 0&&(X.forEach(function(ae){k.releaseProgram(ae)}),A.isShaderMaterial&&k.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,ae,ie,re,ye){X===null&&(X=Dt);const De=re.isMesh&&re.matrixWorld.determinantAffine()<0,Se=Gx(A,X,ae,ie,re);xe.setMaterial(ie,De);let Ae=ae.index,Fe=1;if(ie.wireframe===!0){if(Ae=C.getWireframeAttribute(ae),Ae===void 0)return;Fe=2}const $e=ae.drawRange,nt=ae.attributes.position;let Ie=$e.start*Fe,it=($e.start+$e.count)*Fe;ye!==null&&(Ie=Math.max(Ie,ye.start*Fe),it=Math.min(it,(ye.start+ye.count)*Fe)),Ae!==null?(Ie=Math.max(Ie,0),it=Math.min(it,Ae.count)):nt!=null&&(Ie=Math.max(Ie,0),it=Math.min(it,nt.count));const Ht=it-Ie;if(Ht<0||Ht===1/0)return;ne.setup(re,ie,Se,ae,Ae);let wt,yt=Q;if(Ae!==null&&(wt=T.get(Ae),yt=U,yt.setIndex(wt)),re.isMesh)ie.wireframe===!0?(xe.setLineWidth(ie.wireframeLinewidth*It()),yt.setMode($.LINES)):yt.setMode($.TRIANGLES);else if(re.isLine){let fn=ie.linewidth;fn===void 0&&(fn=1),xe.setLineWidth(fn*It()),re.isLineSegments?yt.setMode($.LINES):re.isLineLoop?yt.setMode($.LINE_LOOP):yt.setMode($.LINE_STRIP)}else re.isPoints?yt.setMode($.POINTS):re.isSprite&&yt.setMode($.TRIANGLES);if(re.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))yt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{const fn=re._multiDrawStarts,Ne=re._multiDrawCounts,En=re._multiDrawCount,pt=Ae?T.get(Ae).bytesPerElement:1,Vr=Te.get(ie).currentProgram.getUniforms();for(let dn=0;dn<En;dn++)Vr.setValue($,"_gl_DrawID",dn),yt.render(fn[dn]/pt,Ne[dn])}else if(re.isInstancedMesh)yt.renderInstances(Ie,Ht,re.count);else if(ae.isInstancedBufferGeometry){const fn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ne=Math.min(ae.instanceCount,fn);yt.renderInstances(Ie,Ht,Ne)}else yt.render(Ie,Ht)};function At(A,X,ae,ie){N!==null&&A.isNodeMaterial&&N.setObject(ie,A),gt===!0&&z.setState(A,ae,!1),A.transparent===!0&&A.side===Mi&&A.forceSinglePass===!1?(A.side=Vn,A.needsUpdate=!0,Ta(A,X,ie),A.side=cs,A.needsUpdate=!0,Ta(A,X,ie),A.side=Mi):Ta(A,X,ie)}this.compile=function(A,X,ae=null){ae===null&&(ae=A),N!==null&&N.renderStart(A,X,ae),w=R.get(ae),w.init(X),y.push(w),ae.traverseVisible(function(re){re.isLight&&re.layers.test(X.layers)&&(w.pushLight(re),re.castShadow&&w.pushShadow(re))}),A!==ae&&A.traverseVisible(function(re){re.isLight&&re.layers.test(X.layers)&&(w.pushLight(re),re.castShadow&&w.pushShadow(re))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),Xe=this.localClippingEnabled,gt=z.init(this.clippingPlanes,Xe),gt===!0&&z.setGlobalState(this.clippingPlanes,X),N!==null&&W.render(w.state.shadowsArray,ae,X);const ie=new Set;return A.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;const ye=re.material;if(ye)if(Array.isArray(ye))for(let De=0;De<ye.length;De++){const Se=ye[De];At(Se,ae,X,re),ie.add(Se)}else At(ye,ae,X,re),ie.add(ye)}),w=y.pop(),N!==null&&N.renderEnd(),ie},this.compileAsync=function(A,X,ae=null){const ie=this.compile(A,X,ae);return new Promise(re=>{function ye(){if(ie.forEach(function(De){const Ae=Te.get(De).currentProgram;(Ae===void 0||Ae.isReady())&&ie.delete(De)}),ie.size===0){re(A);return}setTimeout(ye,10)}Ze.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Mn=null;function Wn(A){Mn&&Mn(A)}function nn(){tt.stop()}function Ve(){tt.start()}const tt=new Px;tt.setAnimationLoop(Wn),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(A){Mn=A,ue.setAnimationLoop(A),A===null?tt.stop():tt.start()},ue.addEventListener("sessionstart",nn),ue.addEventListener("sessionend",Ve),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(A,X);const ae=ue.enabled===!0&&ue.isPresenting===!0,ie=L!==null&&(Y===null||ae)&&L.begin(b,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(X),X=ue.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,X,Y),w=R.get(A,y.length),w.init(X),w.state.textureUnits=Be.getTextureUnits(),y.push(w),at.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?je.setFromArrayCamera(X):He.setFromProjectionMatrix(at,Ti,X.reversedDepth),Xe=this.localClippingEnabled,gt=z.init(this.clippingPlanes,Xe),E=le.get(A,g.length),E.init(),g.push(E),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const De=b.xr.getDepthSensingMesh();De!==null&&Xn(De,X,-1/0,b.sortObjects)}Xn(A,X,0,b.sortObjects),E.finish(),N!==null&&N.updateLights(w.state.lightsArray),b.sortObjects===!0&&E.sort(be,Ke),Ct=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Ct&&I.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),gt===!0&&z.beginShadows();const re=w.state.shadowsArray;if(W.render(re,A,X),gt===!0&&z.endShadows(),(ie&&L.hasRenderPass())===!1){const De=E.opaque,Se=E.transmissive;if(w.setupLights(),X.isArrayCamera){const Ae=X.cameras;if(Se.length>0)for(let Fe=0,$e=Ae.length;Fe<$e;Fe++){const nt=Ae[Fe];jp(De,Se,A,nt)}Ct&&I.render(A);for(let Fe=0,$e=Ae.length;Fe<$e;Fe++){const nt=Ae[Fe];zi(E,A,nt,nt.viewport)}}else Se.length>0&&jp(De,Se,A,X),Ct&&I.render(A),zi(E,A,X)}Y!==null&&O===0&&(Be.updateMultisampleRenderTarget(Y),Be.updateRenderTargetMipmap(Y)),ie&&L.end(b),A.isScene===!0&&A.onAfterRender(b,A,X),ne.resetDefaultState(),H=-1,J=null,y.pop(),y.length>0?(w=y[y.length-1],Be.setTextureUnits(w.state.textureUnits),gt===!0&&z.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,N!==null&&N.renderEnd()};function Xn(A,X,ae,ie){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)ae=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const De=X.isArrayCamera?je:He;if(!A.frustumCulled||A.intersectsFrustum(De)){ie&&ot.setFromMatrixPosition(A.matrixWorld).applyMatrix4(at);const Se=V.update(A),Ae=A.material;Ae.visible&&E.push(A,Se,Ae,ae,ot.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){const De=X.isArrayCamera?je:He;if(!A.frustumCulled||A.intersectsFrustum(De)){const Se=V.update(A),Ae=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ot.copy(A.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),ot.copy(Se.boundingSphere.center)),ot.applyMatrix4(A.matrixWorld).applyMatrix4(at)),Array.isArray(Ae)){const Fe=Se.groups;for(let $e=0,nt=Fe.length;$e<nt;$e++){const Ie=Fe[$e],it=Ae[Ie.materialIndex];it&&it.visible&&E.push(A,Se,it,ae,ot.z,Ie,X)}}else Ae.visible&&E.push(A,Se,Ae,ae,ot.z,null,X)}}}const ye=A.children;for(let De=0,Se=ye.length;De<Se;De++)Xn(ye[De],X,ae,ie)}function zi(A,X,ae,ie){const{opaque:re,transmissive:ye,transparent:De}=A;w.setupLightsView(ae),gt===!0&&z.setGlobalState(b.clippingPlanes,ae),ie&&xe.viewport(j.copy(ie)),re.length>0&&Xo(re,X,ae),ye.length>0&&Xo(ye,X,ae),De.length>0&&Xo(De,X,ae),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function jp(A,X,ae,ie){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ie.id]===void 0){const Ie=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ie.id]=new Ln(1,1,{generateMipmaps:!0,type:Ie?Pn:Jn,minFilter:Er,samples:Math.max(4,ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}const ye=w.state.transmissionRenderTarget[ie.id],De=ie.viewport||j;ye.setSize(De.z*b.transmissionResolutionScale,De.w*b.transmissionResolutionScale);const Se=b.getRenderTarget(),Ae=b.getActiveCubeFace(),Fe=b.getActiveMipmapLevel();b.setRenderTarget(ye),b.getClearColor(te),fe=b.getClearAlpha(),fe<1&&b.setClearColor(16777215,.5),b.clear(),Ct&&I.render(ae);const $e=b.toneMapping;b.toneMapping=Ji;const nt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),w.setupLightsView(ie),gt===!0&&z.setGlobalState(b.clippingPlanes,ie),Xo(A,ae,ie),Be.updateMultisampleRenderTarget(ye),Be.updateRenderTargetMipmap(ye),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let it=0,Ht=X.length;it<Ht;it++){const wt=X[it],{object:yt,geometry:fn,material:Ne,group:En}=wt;if(Ne.side===Mi&&yt.layers.test(ie.layers)){const pt=Ne.side;Ne.side=Vn,Ne.needsUpdate=!0,em(yt,ae,ie,fn,Ne,En),Ne.side=pt,Ne.needsUpdate=!0,Ie=!0}}Ie===!0&&(Be.updateMultisampleRenderTarget(ye),Be.updateRenderTargetMipmap(ye))}b.setRenderTarget(Se,Ae,Fe),b.setClearColor(te,fe),nt!==void 0&&(ie.viewport=nt),b.toneMapping=$e}function Xo(A,X,ae){const ie=X.isScene===!0?X.overrideMaterial:null;for(let re=0,ye=A.length;re<ye;re++){const De=A[re],{object:Se,geometry:Ae,group:Fe}=De;let $e=De.material;$e.allowOverride===!0&&ie!==null&&($e=ie),Se.layers.test(ae.layers)&&em(Se,X,ae,Ae,$e,Fe)}}function em(A,X,ae,ie,re,ye){N!==null&&re.isNodeMaterial&&N.setObject(A,re),A.onBeforeRender(b,X,ae,ie,re,ye),A.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),re.onBeforeRender(b,X,ae,ie,A,ye),re.transparent===!0&&re.side===Mi&&re.forceSinglePass===!1?(re.side=Vn,re.needsUpdate=!0,b.renderBufferDirect(ae,X,ie,re,A,ye),re.side=cs,re.needsUpdate=!0,b.renderBufferDirect(ae,X,ie,re,A,ye),re.side=Mi):b.renderBufferDirect(ae,X,ie,re,A,ye),A.onAfterRender(b,X,ae,ie,re,ye)}function tm(A){let X=0;for(const ae of A)ae.texture!==null&&X++;return X}function Ta(A,X,ae){X.isScene!==!0&&(X=Dt);const ie=Te.get(A),re=w.state.lights,ye=w.state.shadowsArray,De=re.state.version,Se=k.getParameters(A,re.state,ye,X,ae,w.state.lightProbeGridArray),Ae=k.getProgramCacheKey(Se);let Fe=ie.programs;ie.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,ie.fog=X.fog;const $e=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ie.envMap=D.get(A.envMap||ie.environment,$e),ie.envMapRotation=ie.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",ke),Fe=new Map,ie.programs=Fe,ie.programVariants=new Map);let nt=Fe.get(Ae);if(nt!==void 0){if(ie.currentProgram===nt&&ie.lightsStateVersion===De)return im(A,Se),nt}else Se.uniforms=k.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,ae,Se),A.onBeforeCompile(Se,b),nt=k.acquireProgram(Se,Ae),Fe.set(Ae,nt),ie.uniforms=Se.uniforms;const Ie=ie.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=z.uniform),im(A,Se),ie.needsLights=Wx(A),ie.lightsStateVersion=De,ie.needsLights&&(Ie.ambientLightColor.value=re.state.ambient,Ie.lightProbe.value=re.state.probe,Ie.sunLights.value=re.state.sun,Ie.sunLightShadows.value=re.state.sunShadow,Ie.directionalLights.value=re.state.directional,Ie.directionalLightShadows.value=re.state.directionalShadow,Ie.spotLights.value=re.state.spot,Ie.spotLightShadows.value=re.state.spotShadow,Ie.rectAreaLights.value=re.state.rectArea,Ie.ltc_1.value=re.state.rectAreaLTC1,Ie.ltc_2.value=re.state.rectAreaLTC2,Ie.pointLights.value=re.state.point,Ie.pointLightShadows.value=re.state.pointShadow,Ie.hemisphereLights.value=re.state.hemi,Ie.sunShadowMatrix.value=re.state.sunShadowMatrix,Ie.sunShadowCascade.value=re.state.sunShadowCascade,Ie.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Ie.spotLightMatrix.value=re.state.spotLightMatrix,Ie.spotLightMap.value=re.state.spotLightMap,Ie.pointShadowMatrix.value=re.state.pointShadowMatrix),ie.numLightProbeGrids=tm(w.state.lightProbeGridArray),ie.currentProgram=nt,ie.uniformsList=null,nt}function Hx(A,X,ae,ie,re){const ye=Te.get(A),De=ye.currentProgram.id+","+ie+","+re;let Se=ye.programVariants.get(De);return Se===void 0?(Se=Ta(A,X,ae),ye.programVariants.set(De,Se)):(ye.currentProgram=Se,ye.uniformsList=null,ye.outputColorSpace=ie,ye.toneMapping=re),Se}function nm(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=pu.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function im(A,X){const ae=Te.get(A);ae.outputColorSpace=X.outputColorSpace,ae.batching=X.batching,ae.batchingColor=X.batchingColor,ae.instancing=X.instancing,ae.instancingColor=X.instancingColor,ae.instancingMorph=X.instancingMorph,ae.skinning=X.skinning,ae.morphTargets=X.morphTargets,ae.morphNormals=X.morphNormals,ae.morphColors=X.morphColors,ae.morphTargetsCount=X.morphTargetsCount,ae.numClippingPlanes=X.numClippingPlanes,ae.numIntersection=X.numClipIntersection,ae.vertexAlphas=X.vertexAlphas,ae.vertexTangents=X.vertexTangents,ae.toneMapping=X.toneMapping}function Gx(A,X,ae,ie,re){X.isScene!==!0&&(X=Dt),Be.resetTextureUnits();const ye=X.fog,De=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?X.environment:null,Se=Y===null?b.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:rt.workingColorSpace,Ae=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Fe=D.get(ie.envMap||De,Ae),$e=ie.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,nt=!!ae.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ie=!!ae.morphAttributes.position,it=!!ae.morphAttributes.normal,Ht=!!ae.morphAttributes.color;let wt=Ji;ie.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(wt=b.toneMapping);const yt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,fn=yt!==void 0?yt.length:0,Ne=Te.get(ie),En=w.state.lights;if(gt===!0&&(Xe===!0||A!==J)){const Nt=A===J&&ie.id===H;z.setState(ie,A,Nt)}let pt=!1,Vr=!1;ie.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==En.state.version||re.isBatchedMesh&&Ne.batching===!1||!re.isBatchedMesh&&Ne.batching===!0||re.isBatchedMesh&&Ne.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Ne.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Ne.instancing===!1||!re.isInstancedMesh&&Ne.instancing===!0||re.isSkinnedMesh&&Ne.skinning===!1||!re.isSkinnedMesh&&Ne.skinning===!0||re.isInstancedMesh&&Ne.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Ne.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Ne.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Ne.instancingMorph===!1&&re.morphTexture!==null||Ne.envMap!==Fe||ie.fog===!0&&Ne.fog!==ye||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==z.numPlanes||Ne.numIntersection!==z.numIntersection)||Ne.vertexAlphas!==$e||Ne.vertexTangents!==nt||Ne.morphTargets!==Ie||Ne.morphNormals!==it||Ne.morphColors!==Ht||Ne.morphTargetsCount!==fn||Ne.numLightProbeGrids!==tm(w.state.lightProbeGridArray)?pt=!0:(Ne.outputColorSpace!==Se||Ne.toneMapping!==wt)&&(Vr=!0):(pt=!0,Ne.__version=ie.version);let dn=Ne.currentProgram;(pt===!0||Vr===!0)&&(dn=Vr===!0?Hx(ie,X,re,Se,wt):Ta(ie,X,re),N&&ie.isNodeMaterial&&N.onUpdateProgram(ie,dn,Ne));let Yo=!1,sr=!1,Wr=!1;const lt=dn.getUniforms(),rn=Ne.uniforms;if(xe.useProgram(dn.program)&&(Yo=!0,sr=!0,Wr=!0),ie.id!==H&&(H=ie.id,sr=!0),Yo||J!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),lt.setValue($,"projectionMatrix",A.projectionMatrix),lt.setValue($,"viewMatrix",A.matrixWorldInverse);const Qt=lt.map.cameraPosition;Qt!==void 0&&Qt.setValue($,Et.setFromMatrixPosition(A.matrixWorld)),ct.logarithmicDepthBuffer&&lt.setValue($,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&lt.setValue($,"isOrthographic",A.isOrthographicCamera===!0),J!==A&&(J=A,sr=!0,Wr=!0)}if(Ne.needsLights&&(En.state.sunShadowMap.length>0&&lt.setValue($,"sunShadowMap",En.state.sunShadowMap,Be),En.state.directionalShadowMap.length>0&&lt.setValue($,"directionalShadowMap",En.state.directionalShadowMap,Be),En.state.spotShadowMap.length>0&&lt.setValue($,"spotShadowMap",En.state.spotShadowMap,Be),En.state.pointShadowMap.length>0&&lt.setValue($,"pointShadowMap",En.state.pointShadowMap,Be)),re.isSkinnedMesh){lt.setOptional($,re,"bindMatrix"),lt.setOptional($,re,"bindMatrixInverse");const Nt=re.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),lt.setValue($,"boneTexture",Nt.boneTexture,Be))}re.isBatchedMesh&&(lt.setOptional($,re,"batchingTexture"),lt.setValue($,"batchingTexture",re._matricesTexture,Be),lt.setOptional($,re,"batchingIdTexture"),lt.setValue($,"batchingIdTexture",re._indirectTexture,Be),lt.setOptional($,re,"batchingColorTexture"),re._colorsTexture!==null&&lt.setValue($,"batchingColorTexture",re._colorsTexture,Be));const hi=ae.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&Z.update(re,ae,dn),(sr||Ne.receiveShadow!==re.receiveShadow)&&(Ne.receiveShadow=re.receiveShadow,lt.setValue($,"receiveShadow",re.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&X.environment!==null&&(rn.envMapIntensity.value=X.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=Ib()),sr){if(lt.setValue($,"toneMappingExposure",b.toneMappingExposure),Ne.needsLights&&Vx(rn,Wr),ye&&ie.fog===!0&&se.refreshFogUniforms(rn,ye),se.refreshMaterialUniforms(rn,ie,me,he,w.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const Nt=S;let Qt=0;for(const Bi of w.state.lightProbeGridArray)Bi.texture!==null&&(Nt.textures[Qt]=Bi.texture,Nt.min[Qt]=Bi.boundingBox.min,Nt.max[Qt]=Bi.boundingBox.max,Nt.resolution[Qt]=Bi.resolution,Qt++);for(const Bi in Nt)Nt[Bi].length=Qt;rn.probesSH.value=Nt.textures,rn.probesMin.value=Nt.min,rn.probesMax.value=Nt.max,rn.probesResolution.value=Nt.resolution}pu.upload($,nm(Ne),rn,Be)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(pu.upload($,nm(Ne),rn,Be),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&lt.setValue($,"center",re.center),lt.setValue($,"modelViewMatrix",re.modelViewMatrix),lt.setValue($,"normalMatrix",re.normalMatrix),lt.setValue($,"modelMatrix",re.matrixWorld),ie.uniformsGroups!==void 0){const Nt=ie.uniformsGroups;for(let Qt=0,Bi=Nt.length;Qt<Bi;Qt++){const sm=Nt[Qt];oe.update(sm,dn),oe.bind(sm,dn)}}return dn}function Vx(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Wx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,X,ae){const ie=Te.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Te.get(A.texture).__webglTexture=X,Te.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ae,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const ae=Te.get(A);ae.__webglFramebuffer=X,ae.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,ae=0){Y=A,B=X,O=ae;let ie=null,re=!1,ye=!1;if(A){const Se=Te.get(A);if(Se.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer($.FRAMEBUFFER,Se.__webglFramebuffer),j.copy(A.viewport),ce.copy(A.scissor),ge=A.scissorTest,xe.viewport(j),xe.scissor(ce),xe.setScissorTest(ge),H=-1;return}else if(Se.__webglFramebuffer===void 0)Be.setupRenderTarget(A);else if(Se.__hasExternalTextures)Be.rebindTextures(A,Te.get(A.texture).__webglTexture,Te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const $e=A.depthTexture;if(Se.__boundDepthTexture!==$e){if($e!==null&&Te.has($e)&&(A.width!==$e.image.width||A.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(A)}}const Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ye=!0);const Fe=Te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Fe[X])?ie=Fe[X][ae]:ie=Fe[X],re=!0):A.samples>0&&Be.useMultisampledRTT(A)===!1?ie=Te.get(A).__webglMultisampledFramebuffer:Array.isArray(Fe)?ie=Fe[ae]:ie=Fe,j.copy(A.viewport),ce.copy(A.scissor),ge=A.scissorTest}else j.copy(Re).multiplyScalar(me).floor(),ce.copy(Ye).multiplyScalar(me).floor(),ge=Ce;if(ae!==0&&(ie=G),xe.bindFramebuffer($.FRAMEBUFFER,ie)&&xe.drawBuffers(A,ie),xe.viewport(j),xe.scissor(ce),xe.setScissorTest(ge),re){const Se=Te.get(A.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+X,Se.__webglTexture,ae)}else if(ye){const Se=X;for(let Ae=0;Ae<A.textures.length;Ae++){const Fe=Te.get(A.textures[Ae]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Ae,Fe.__webglTexture,ae,Se)}}else if(A!==null&&ae!==0){const Se=Te.get(A.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Se.__webglTexture,ae)}H=-1};function rm(A){const X=Te.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=ct.textureFormatReadable(A.format),X.__typeReadable=ct.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,ae,ie,re,ye,De,Se=0){if(!(A&&A.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){xe.bindFramebuffer($.FRAMEBUFFER,Ae);try{const Fe=A.textures[Se],$e=Fe.format,nt=Fe.type;A.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Se);const Ie=rm(Fe);if(Ie.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-ie&&ae>=0&&ae<=A.height-re&&$.readPixels(X,ae,ie,re,q.convert($e),q.convert(nt),ye)}finally{const Fe=Y!==null?Te.get(Y).__webglFramebuffer:null;xe.bindFramebuffer($.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,X,ae,ie,re,ye,De,Se=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Ae=Ae[De],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(X>=0&&X<=A.width-ie&&ae>=0&&ae<=A.height-re){xe.bindFramebuffer($.FRAMEBUFFER,Ae);const Fe=A.textures[Se],$e=Fe.format,nt=Fe.type;A.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Se);const Ie=rm(Fe);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const it=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,it),$.bufferData($.PIXEL_PACK_BUFFER,ye.byteLength,$.STREAM_READ),$.readPixels(X,ae,ie,re,q.convert($e),q.convert(nt),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);const Ht=Y!==null?Te.get(Y).__webglFramebuffer:null;xe.bindFramebuffer($.FRAMEBUFFER,Ht);const wt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await jM($,wt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,it),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,ye),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(it),$.deleteSync(wt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,ae=0){const ie=Math.pow(2,-ae),re=Math.floor(A.image.width*ie),ye=Math.floor(A.image.height*ie),De=X!==null?X.x:0,Se=X!==null?X.y:0;Be.setTexture2D(A,0),$.copyTexSubImage2D($.TEXTURE_2D,ae,0,0,De,Se,re,ye),xe.unbindTexture()},this.copyTextureToTexture=function(A,X,ae=null,ie=null,re=0,ye=0){let De,Se,Ae,Fe,$e,nt,Ie,it,Ht;const wt=A.isCompressedTexture?A.mipmaps[ye]:A.image;if(ae!==null)De=ae.max.x-ae.min.x,Se=ae.max.y-ae.min.y,Ae=ae.isBox3?ae.max.z-ae.min.z:1,Fe=ae.min.x,$e=ae.min.y,nt=ae.isBox3?ae.min.z:0;else{const lt=Math.pow(2,-re);De=Math.floor(wt.width*lt),Se=Math.floor(wt.height*lt),A.isDataArrayTexture?Ae=wt.depth:A.isData3DTexture?Ae=Math.floor(wt.depth*lt):Ae=1,Fe=0,$e=0,nt=0}ie!==null?(Ie=ie.x,it=ie.y,Ht=ie.z):(Ie=0,it=0,Ht=0);const yt=q.convert(X.format),fn=q.convert(X.type);let Ne;X.isData3DTexture?(Be.setTexture3D(X,0),Ne=$.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Be.setTexture2DArray(X,0),Ne=$.TEXTURE_2D_ARRAY):(Be.setTexture2D(X,0),Ne=$.TEXTURE_2D),xe.activeTexture($.TEXTURE0),xe.pixelStorei($.UNPACK_FLIP_Y_WEBGL,X.flipY),xe.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),xe.pixelStorei($.UNPACK_ALIGNMENT,X.unpackAlignment);const En=xe.getParameter($.UNPACK_ROW_LENGTH),pt=xe.getParameter($.UNPACK_IMAGE_HEIGHT),Vr=xe.getParameter($.UNPACK_SKIP_PIXELS),dn=xe.getParameter($.UNPACK_SKIP_ROWS),Yo=xe.getParameter($.UNPACK_SKIP_IMAGES);xe.pixelStorei($.UNPACK_ROW_LENGTH,wt.width),xe.pixelStorei($.UNPACK_IMAGE_HEIGHT,wt.height),xe.pixelStorei($.UNPACK_SKIP_PIXELS,Fe),xe.pixelStorei($.UNPACK_SKIP_ROWS,$e),xe.pixelStorei($.UNPACK_SKIP_IMAGES,nt);const sr=A.isDataArrayTexture||A.isData3DTexture,Wr=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const lt=Te.get(A),rn=Te.get(X),hi=Te.get(lt.__renderTarget),Nt=Te.get(rn.__renderTarget);xe.bindFramebuffer($.READ_FRAMEBUFFER,hi.__webglFramebuffer),xe.bindFramebuffer($.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Qt=0;Qt<Ae;Qt++)sr&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Te.get(A).__webglTexture,re,nt+Qt),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Te.get(X).__webglTexture,ye,Ht+Qt)),$.blitFramebuffer(Fe,$e,Fe+De,$e+Se,Ie,it,Ie+De,it+Se,$.DEPTH_BUFFER_BIT,$.NEAREST);xe.bindFramebuffer($.READ_FRAMEBUFFER,null),xe.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(re!==0||A.isRenderTargetTexture||Te.has(A)){const lt=Te.get(A),rn=Te.get(X);xe.bindFramebuffer($.READ_FRAMEBUFFER,F),xe.bindFramebuffer($.DRAW_FRAMEBUFFER,ee);for(let hi=0;hi<Ae;hi++)sr?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,lt.__webglTexture,re,nt+hi):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,lt.__webglTexture,re),Wr?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,rn.__webglTexture,ye,Ht+hi):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,rn.__webglTexture,ye),re!==0?$.blitFramebuffer(Fe,$e,Fe+De,$e+Se,Ie,it,Ie+De,it+Se,$.COLOR_BUFFER_BIT,$.NEAREST):Wr?$.copyTexSubImage3D(Ne,ye,Ie,it,Ht+hi,Fe,$e,De,Se):$.copyTexSubImage2D(Ne,ye,Ie,it,Fe,$e,De,Se);xe.bindFramebuffer($.READ_FRAMEBUFFER,null),xe.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Wr?A.isDataTexture||A.isData3DTexture?$.texSubImage3D(Ne,ye,Ie,it,Ht,De,Se,Ae,yt,fn,wt.data):X.isCompressedArrayTexture?$.compressedTexSubImage3D(Ne,ye,Ie,it,Ht,De,Se,Ae,yt,wt.data):$.texSubImage3D(Ne,ye,Ie,it,Ht,De,Se,Ae,yt,fn,wt):A.isDataTexture?$.texSubImage2D($.TEXTURE_2D,ye,Ie,it,De,Se,yt,fn,wt.data):A.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,ye,Ie,it,wt.width,wt.height,yt,wt.data):$.texSubImage2D($.TEXTURE_2D,ye,Ie,it,De,Se,yt,fn,wt);xe.pixelStorei($.UNPACK_ROW_LENGTH,En),xe.pixelStorei($.UNPACK_IMAGE_HEIGHT,pt),xe.pixelStorei($.UNPACK_SKIP_PIXELS,Vr),xe.pixelStorei($.UNPACK_SKIP_ROWS,dn),xe.pixelStorei($.UNPACK_SKIP_IMAGES,Yo),ye===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&$.generateMipmap(Ne),xe.unbindTexture()},this.initRenderTarget=function(A){Te.get(A).__webglFramebuffer===void 0&&Be.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Be.setTextureCube(A,0):A.isData3DTexture?Be.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Be.setTexture2DArray(A,0):Be.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){B=0,O=0,Y=null,xe.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),n.unpackColorSpace=rt._getUnpackColorSpace()}}const mu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class wa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ub=new Gp(-1,1,1,-1,0,1);class Fb extends Zt{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}}const Ob=new Fb;class Wp{constructor(e){this._mesh=new ze(Ob,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ub)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class zb extends wa{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Bn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=zo.clone(e.uniforms),this.material=new Bn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Wp(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class yg extends wa{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Bb extends wa{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class kb{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new Ue);this._width=i.width,this._height=i.height,n=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new zb(mu),this.copyPass.material.blending=is,this.timer=new B1}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}yg!==void 0&&(a instanceof yg?i=!0:a instanceof Bb&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Hb extends wa{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ge}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const Gb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class _a extends wa{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ue(e.x,e.y):new Ue(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(s,a,{type:Pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new Ln(s,a,{type:Pn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new Ln(s,a,{type:Pn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}const o=Gb;this.highPassUniforms=zo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Bn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ue(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=zo.clone(mu.uniforms),this.blendMaterial=new Bn({uniforms:this.copyUniforms,vertexShader:mu.vertexShader,fragmentShader:mu.fragmentShader,premultipliedAlpha:!0,blending:ha,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new yc,this._fsQuad=new Wp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ue(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=_a.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=_a.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let a=0;a<e;a++)n.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=n[a],l=a+1<e?n[a+1]:0,u=o+l;r.push((a*o+(a+1)*l)/u),s.push(u)}return new Bn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ue(.5,.5)},direction:{value:new Ue(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Bn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}_a.BlurDirectionX=new Ue(1,0);_a.BlurDirectionY=new Ue(0,1);const Gl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Vb extends wa{constructor(){super(),this.isOutputPass=!0,this.uniforms=zo.clone(Gl.uniforms),this.material=new Ax({name:Gl.name,uniforms:this.uniforms,vertexShader:Gl.vertexShader,fragmentShader:Gl.fragmentShader}),this._fsQuad=new Wp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},rt.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===yp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Mp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Tp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ep&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Wb{constructor(e,n,i){this.particles=n,this.terrain=i,this.tiles=[],this.debris=[],this.tileHits=0,this.debrisHits=0;const r=new Mt(.55,.07,.38),s=new dt({color:10504236,roughness:.7}),a=new kp(.86,1,40).rotateX(-Math.PI/2);for(let h=0;h<10;h+=1){const d=new ze(r,s);d.castShadow=!0,d.visible=!1,e.add(d);const m=new yc({color:16734762,transparent:!0,opacity:0,depthWrite:!1,blending:ha}),_=new ze(a,m);_.visible=!1,e.add(_),this.tiles.push({active:!1,x:0,z:0,ground:0,left:0,total:1,mesh:d,ring:_,ringMaterial:m,spin:0})}const o=new Mt(1,.7,1),l=new Un(.28,.32,2.4,8).rotateZ(Math.PI/2),u=new Un(.42,.42,.9,12),c=[new dt({color:6965802,roughness:.8}),new dt({color:4864554,roughness:.9}),new dt({color:3824234,roughness:.5,metalness:.3})];for(let h=0;h<12;h+=1){const d=h%3,m=new ze(d===0?o:d===1?l:u,c[d]);m.castShadow=!0,m.visible=!1,e.add(m),this.debris.push({active:!1,x:0,z:0,vx:0,vz:0,life:0,mesh:m,radius:d===1?1.2:.75,bob:Math.random()*6})}}get debrisAfloat(){let e=0;for(const n of this.debris)n.active&&(e+=1);return e}clear(){for(const e of this.tiles)e.active=!1,e.mesh.visible=!1,e.ring.visible=!1;for(const e of this.debris)e.active=!1,e.mesh.visible=!1;this.tileHits=0,this.debrisHits=0}dropTile(e,n,i,r){const s=this.tiles.find(a=>!a.active);s&&(s.active=!0,s.x=e,s.z=n,s.ground=this.terrain.groundY(e,n),s.left=i,s.total=i,s.spin=(Math.random()-.5)*14,s.ring.position.set(e,s.ground+.06,n),s.ring.visible=!0,r.sound("tileWarn"))}launch(e,n,i,r,s){const a=this.debris.find(l=>!l.active);if(!a)return!1;const o=Math.hypot(i-e,r-n)||1;return a.active=!0,a.x=e,a.z=n,a.vx=(i-e)/o*s,a.vz=(r-n)/o*s,a.life=22,a.mesh.visible=!0,a.mesh.rotation.set(0,Math.random()*Math.PI,0),!0}update(e,n,i,r,s,a){for(const o of this.tiles){if(!o.active)continue;o.left-=e;const l=1-o.left/o.total;o.ring.scale.setScalar(1.35-l*.55),o.ringMaterial.opacity=.25+l*.7,o.ring.position.y=Math.max(o.ground,i)+.06;const u=Math.min(.6,o.total);if(o.left<u){o.mesh.visible=!0;const c=1-o.left/u;o.mesh.position.set(o.x+(1-c)*1.4,o.ground+.1+(1-c*c)*10,o.z),o.mesh.rotation.set(n*o.spin,n*o.spin*.5,.3)}if(o.left<=0){o.active=!1,o.mesh.visible=!1,o.ring.visible=!1;const c=Math.max(o.ground,i)+.1;this.particles.burst(o.x,c,o.z,22,3.2,2.2,.6,.75,.32,.2,-8),a.sound("tileSmash"),Math.hypot(r.x-o.x,r.z-o.z)<1.25&&r.feet-r.ground<1.3&&a.hurt(s,o.x,o.z,"tile")&&(this.tileHits+=1)}}for(const o of this.debris){if(!o.active)continue;o.life-=e;const l=r.x-o.x,u=r.z-o.z,c=Math.hypot(l,u)||1,h=c<14?.9:.25;o.vx+=l/c*h*e,o.vz+=(u/c*h+.3)*e;const d=Math.hypot(o.vx,o.vz);d>4.2&&(o.vx*=4.2/d,o.vz*=4.2/d);const m=o.x+o.vx*e,_=o.z+o.vz*e;if(this.terrain.groundY(m,_)>i-.2||Math.abs(m)>36||_>27?(o.vx*=-.4,o.vz*=-.4,(this.terrain.groundY(o.x,o.z)>i-.3||d<.3)&&(o.life=Math.min(o.life,.6))):(o.x=m,o.z=_),o.bob+=e,o.mesh.position.set(o.x,i+.12+Math.sin(o.bob*2.4)*.08,o.z),o.mesh.rotation.y+=e*.4,o.mesh.rotation.x=Math.sin(o.bob*1.7)*.12,o.life<=.6&&(o.mesh.position.y-=(.6-Math.max(0,o.life))*1.4),o.life<=0){o.active=!1,o.mesh.visible=!1;continue}const v=r.feet<i+.25,f=Math.hypot(r.x-o.x,r.z-o.z);v&&f<o.radius+.4&&(a.hurt(s*.8,o.x,o.z,"debris")&&(this.debrisHits+=1,a.sound("debrisHit"),this.particles.burst(o.x,i+.2,o.z,18,2.5,1.6,.5,.6,.7,.8,-6)),o.vx=-o.vx*.6+(Math.random()-.5),o.vz=-o.vz*.6)}}}function hs(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function rs(t,e,n,i){const r=new Float32Array(t*t),s=hs(i);let a=.5,o=0,l=e;for(let u=0;u<n;u+=1){const c=new Float32Array(l*l);for(let d=0;d<c.length;d+=1)c[d]=s();const h=t/l;for(let d=0;d<t;d+=1){const m=d/h,_=Math.floor(m)%l,M=(_+1)%l;let v=m-Math.floor(m);v=v*v*(3-2*v);for(let f=0;f<t;f+=1){const p=f/h,x=Math.floor(p)%l,S=(x+1)%l;let E=p-Math.floor(p);E=E*E*(3-2*E);const w=c[_*l+x],g=c[_*l+S],y=c[M*l+x],L=c[M*l+S];r[d*t+f]+=a*(w+(g-w)*E+(y-w)*v+(w-g-y+L)*E*v)}}o+=a,a*=.5,l*=2}for(let u=0;u<r.length;u+=1)r[u]/=o;return r}function ju(t,e,n){const i=new Mx(t);return e&&(i.wrapS=fs,i.wrapT=fs),n&&(i.colorSpace=Nn),i.anisotropy=8,i.needsUpdate=!0,i}function ec(t){return t.getContext("2d")}function Xb(t,e){const i=t.canvas2d(512,512),r=ec(i),s=r.createImageData(512,512),a=rs(512,4,6,e),o=rs(512,3,4,e+11),l=rs(512,64,2,e+23);for(let c=0;c<512*512;c+=1){const h=.3+a[c]*1.15+(l[c]-.5)*.5;let d=.4*h,m=.42*h,_=.47*h;const M=Math.min(1,Math.max(0,(o[c]-.54)*7));d+=(.2*h-d)*M*.8,m+=(.33*h-m)*M*.8,_+=(.17*h-_)*M*.8,s.data[c*4]=Math.min(255,d*255),s.data[c*4+1]=Math.min(255,m*255),s.data[c*4+2]=Math.min(255,_*255),s.data[c*4+3]=255}r.putImageData(s,0,0);const u=hs(e+5);r.lineCap="round";for(let c=0;c<14;c+=1){let h=u()*512,d=u()*512,m=u()*Math.PI*2;r.strokeStyle=`rgba(12, 13, 16, ${.35+u()*.4})`,r.lineWidth=.8+u()*1.6,r.beginPath(),r.moveTo(h,d);const _=6+Math.floor(u()*10);for(let M=0;M<_;M+=1)m+=(u()-.5)*1.1,h+=Math.cos(m)*(8+u()*14),d+=Math.sin(m)*(8+u()*14),r.lineTo(h,d);r.stroke()}return ju(i,!0,!0)}function Yb(t,e){const s=t.canvas2d(1024,1024),a=ec(s),o=t.canvas2d(1024,1024),l=ec(o),u=hs(e);a.fillStyle="#0d100b",a.fillRect(0,0,1024,1024),l.fillStyle="#000",l.fillRect(0,0,1024,1024);const c=[];for(let E=0;E<8*8;E+=1)c.push([(u()-.5)*128*.4,(u()-.5)*128*.4]);const h=(E,w)=>{const g=c[(w%8+8)%8*8+(E%8+8)%8];return[E*128+g[0],w*128+g[1]]},d=(E,w,g)=>[E[0]+(w[0]-E[0])*g,E[1]+(w[1]-E[1])*g],m=E=>{const w=E.reduce((N,G)=>N+G[0],0)/E.length,g=E.reduce((N,G)=>N+G[1],0)/E.length,y=74+Math.floor(u()*58),L=Math.floor(u()*12)-4,b=140+Math.floor(u()*100),P=.84+u()*.04;for(const N of[a,l]){N.fillStyle=N===a?`rgb(${y+L}, ${y+Math.floor(L/2)}, ${y+5-L})`:`rgb(${b}, ${b}, ${b})`,N.strokeStyle=N.fillStyle,N.lineJoin="round",N.lineWidth=9;for(let G=-1024;G<=1024;G+=1024)for(let F=-1024;F<=1024;F+=1024)N.beginPath(),E.forEach((ee,B)=>{const O=w+(ee[0]-w)*P+F,Y=g+(ee[1]-g)*P+G;B===0?N.moveTo(O,Y):N.lineTo(O,Y)}),N.closePath(),N.fill(),N.stroke()}};for(let E=0;E<8;E+=1)for(let w=0;w<8;w+=1){const g=h(w,E),y=h(w+1,E),L=h(w+1,E+1),b=h(w,E+1),P=u();if(P<.22){const N=.35+u()*.3;m([g,d(g,y,N),d(b,L,N),b]),m([d(g,y,N),y,L,d(b,L,N)])}else if(P<.44){const N=.35+u()*.3;m([g,y,d(y,L,N),d(g,b,N)]),m([d(g,b,N),d(y,L,N),L,b])}else m([g,y,L,b])}const _=a.getImageData(0,0,1024,1024),M=l.getImageData(0,0,1024,1024),v=rs(1024,4,7,e+3),f=rs(1024,5,5,e+17),p=rs(1024,128,2,e+29);for(let E=0;E<1024*1024;E+=1){const w=.9+p[E]*.2,g=(.45+v[E]*1.1)*w,y=_.data[E*4]<40,L=Math.min(1,Math.max(0,(f[E]-(y?.28:.55))*6));let b=_.data[E*4]*g,P=_.data[E*4+1]*g,N=_.data[E*4+2]*g;b+=(40*g-b)*L*.85,P+=(66*g-P)*L*.85,N+=(36*g-N)*L*.85,_.data[E*4]=Math.min(255,b),_.data[E*4+1]=Math.min(255,P),_.data[E*4+2]=Math.min(255,N);const G=Math.min(255,M.data[E*4]*(.6+v[E]*.7)*w+L*40);M.data[E*4]=G,M.data[E*4+1]=G,M.data[E*4+2]=G}const x=new Float32Array(1024*1024);for(let E=0;E<1024*1024;E+=1)x[E]=M.data[E*4];const S=1023;for(let E=0;E<3;E+=1)for(let w=0;w<1024;w+=1)for(let g=0;g<1024;g+=1){const y=w*1024+g;x[y]=(x[y]*2+x[w*1024+(g+1&S)]+x[w*1024+(g-1&S)]+x[(w+1&S)*1024+g]+x[(w-1&S)*1024+g])/6}for(let E=0;E<1024*1024;E+=1)M.data[E*4]=x[E],M.data[E*4+1]=x[E],M.data[E*4+2]=x[E];return a.putImageData(_,0,0),l.putImageData(M,0,0),{map:ju(s,!0,!0),bump:ju(o,!0,!1)}}function qb(t){const n=t.canvas2d(128,128),i=ec(n),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.55)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.12)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),ju(n,!1,!0)}const Vt=5,Xp=9,xi=3,vr=2,gu=34,jt=27,_n=7.1,Pt=t=>.6+vr*t,xa=t=>jt-(Xp+xi)*t,bn=t=>xa(t)-Xp,Bs=t=>xa(t)-Xp/2,$b=bn(Vt-1)+.6,Kb=jt-.6;class Zb{constructor(){this.openings=[],this.posts=[],this.blocks=[];for(let e=0;e<Vt-1;e+=1){const n=e%2===0;this.openings.push({band:e,x0:n?27.6:-gu-1,x1:n?gu+1:-27.6,open:!0})}}terraceAt(e){for(let n=0;n<Vt;n+=1)if(e<=xa(n)+.001&&e>=bn(n)-(n===Vt-1?20:0))return n;return e>xa(0)?0:-1}bandAt(e){for(let n=0;n<Vt-1;n+=1)if(e<bn(n)&&e>bn(n)-xi)return n;return-1}openingAt(e,n){for(const i of this.openings)if(i.open&&i.band===e&&n>i.x0+.35&&n<i.x1-.35)return i;return null}groundY(e,n){if(n>jt)return-2.5;const i=this.terraceAt(n);if(i>=0)return Pt(i);const r=this.bandAt(n);if(r<0)return Pt(Vt-1);const s=(bn(r)-n)/xi;return this.openingAt(r,e)?Pt(r)+vr*Math.min(1,Math.max(0,s)):Pt(r+1)}walkable(e,n,i){if(Math.abs(e)>gu||n<$b||n>Kb)return!1;const r=this.bandAt(n);if(r>=0&&!this.openingAt(r,e))return!1;for(const s of this.posts){const a=e-s.x,o=n-s.z;if(a*a+o*o<(s.r+i)*(s.r+i))return!1}for(const s of this.blocks)if(e>s.x0-i&&e<s.x1+i&&n>s.z0-i&&n<s.z1+i)return!1;return!0}move(e,n,i,r,s,a){if(this.walkable(i,r,s)){a.x=i,a.z=r;return}if(this.walkable(i,n,s)){a.x=i,a.z=n;return}if(this.walkable(e,r,s)){a.x=e,a.z=r;return}a.x=e,a.z=n}reset(){for(const e of this.openings)e.x1-e.x0<6&&(e.open=!1)}}const Mh=3,tc=3,Qb=3.2,Jb=["Chai stall","Spice seller","Mango cart","Noodle stand","Silk bolts","Brass lamps","Marigold stall","Sweet shop","Tea leaves","Fish fry","Bangle seller","Kite maker"],jb=["awning","sandbag","lantern","lantern","awning","sandbag","sandbag","lantern","awning","awning","sandbag","lantern"],eR=[14173487,3116931,14722342,9060256,3960777,13193519,14711334,13778026,5216826,12729131,2981808,14266410],Vl=2,dr=46;function Yp(t){return t.getContext("2d")}function qp(t,e){const n=new Mx(t);return n.colorSpace=Nn,n.anisotropy=4,n.needsUpdate=!0,n}function tR(t,e,n){const i=t.canvas2d(256,256),r=Yp(i),s=hs(n),a=`#${e.getHexString()}`;r.fillStyle="#efe4cf",r.fillRect(0,0,256,256);const o=6+Math.floor(s()*3),l=256/o;for(let c=0;c<o;c+=2)r.fillStyle=a,r.fillRect(c*l,0,l,256);for(let c=0;c<900;c+=1)r.fillStyle=`rgba(20, 16, 12, ${s()*.08})`,r.fillRect(s()*256,s()*256,2+s()*6,1+s()*3);const u=r.createLinearGradient(0,0,0,256);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,0.35)"),r.fillStyle=u,r.fillRect(0,0,256,256),r.fillStyle=a;for(let c=0;c<256;c+=32)r.beginPath(),r.arc(c+16,236,16,0,Math.PI),r.fill();return qp(i)}function Mg(t,e){const n=t.canvas2d(256,256),i=Yp(n),r=hs(e),s=["#6b5a4a","#5a6470","#7a5f52","#59604f","#6f6a5c"];i.fillStyle=s[Math.floor(r()*s.length)],i.fillRect(0,0,256,256);for(let a=0;a<1400;a+=1)i.fillStyle=`rgba(${r()<.5?"0,0,0":"255,240,220"}, ${r()*.06})`,i.fillRect(r()*256,r()*256,3+r()*12,2+r()*8);for(let a=0;a<2;a+=1)for(let o=0;o<3;o+=1){const l=22+o*78,u=40+a*110,c=r()<.55;if(i.fillStyle="#2a211a",i.fillRect(l-4,u-4,58,76),c){const h=i.createLinearGradient(l,u,l,u+68);h.addColorStop(0,"#ffcf7a"),h.addColorStop(1,"#e08a3a"),i.fillStyle=h}else i.fillStyle="#141820";i.fillRect(l,u,50,68),i.fillStyle="#2a211a",i.fillRect(l+23,u,4,68),i.fillRect(l,u+32,50,4)}return qp(n)}function nR(t){const e=t.canvas2d(64,512),n=Yp(e);n.fillStyle="#e9e2d0",n.fillRect(0,0,64,512);for(let i=0;i<16;i+=1)n.fillStyle=i<3?"#c0281e":"#1d1d1d",n.fillRect(0,i*32,i%2===0?64:34,6);return qp(e)}function iR(){const e=rs(256,8,4,77),n=new Uint8Array(256*256*4);for(let r=0;r<256;r+=1)for(let s=0;s<256;s+=1){const a=r*256+s,o=e[r*256+(s+1)%256]-e[r*256+(s+256-1)%256],l=e[(r+1)%256*256+s]-e[(r+256-1)%256*256+s],u=-o*6,c=-l*6,h=Math.hypot(u,c,1);n[a*4]=Math.round((u/h*.5+.5)*255),n[a*4+1]=Math.round((c/h*.5+.5)*255),n[a*4+2]=Math.round((1/h*.5+.5)*255),n[a*4+3]=255}const i=new Fp(n,256,256,wi);return i.wrapS=fs,i.wrapT=fs,i.needsUpdate=!0,i}function rR(t,e){const n=new Zb,i=t.quality==="high",r=t.quality==="low";e.background=new Ge(659223),e.fog=new Np(725273,r?.03:.024);const s=new bx(6057878,2234383,.75);e.add(s);const a=new xh(10335464,.65);a.position.set(-18,40,22),a.castShadow=!0;const o=i?2048:1024;a.shadow.mapSize.set(o,o),a.shadow.camera.left=-30,a.shadow.camera.right=30,a.shadow.camera.top=30,a.shadow.camera.bottom=-30,a.shadow.camera.near=1,a.shadow.camera.far=120,a.shadow.bias=-6e-4,a.shadow.normalBias=.05,e.add(a),e.add(a.target);const l=[];for(let C=0;C<(r?3:5);C+=1){const V=new Bl(16752714,0,13,1.6);e.add(V),l.push(V)}const u=new Bl(16765594,14,9,1.5);e.add(u);const c=Yb(t,3);c.map.repeat.set(10,1.2),c.bump.repeat.set(10,1.2);const h=new dt({map:c.map,bumpMap:c.bump,bumpScale:1.2,roughness:.35,metalness:.05,color:10130570}),d=Xb(t,9);d.repeat.set(1,1);const m=new dt({map:d,roughness:.55,color:9079952}),_=new dt({color:5978914,roughness:.7}),M=new dt({color:3810838,roughness:.8}),v=new dt({color:9069112,roughness:.6}),f=new dt({color:4860450,roughness:.6,flatShading:!0}),p=new dt({color:11901546,roughness:.95}),x=qb(t);for(let C=0;C<Vt;C+=1){const V=xa(C),k=C===Vt-1?-60:bn(C),se=Pt(C),le=V-k,R=new ze(new Mt(dr*2,se+5,le),h);R.position.set(0,(se-5)/2,(V+k)/2),R.receiveShadow=!0,e.add(R);const z=new ze(new Mt(dr*2,.25,.4),m);z.position.set(0,se+.12,V-.2),z.castShadow=!0,z.receiveShadow=!0,C>0&&e.add(z)}const S=new ze(new Mt(dr*2,3.4,.8),m);S.position.set(0,Pt(0)-1.6,jt+.4),S.receiveShadow=!0,e.add(S);const E=Math.round(dr*2/Vl),w=new Mt(Vl,1,xi),g=new Ll(w,m,E*(Vt-1));g.castShadow=!0,g.receiveShadow=!0;const y=new _t,L=new _s,b=new K,P=new K,N=(C,V)=>{const k=Math.floor(C/E),se=C%E,le=-dr+Vl*(se+.5),R=Pt(k+1),z=Pt(k)-.5,W=(R-z)*V+.001;b.set(le,z+W/2-(1-V)*.5,bn(k)-xi/2),P.set(1,W,1),y.compose(b,L,P),g.setMatrixAt(C,y)};for(let C=0;C<g.count;C+=1)N(C,1);e.add(g);const G=(C,V,k)=>{const se=[];for(let le=0;le<E;le+=1){const R=-dr+Vl*(le+.5);R>V&&R<k&&se.push(C*E+le)}return se},F=(C,V,k,se)=>{const le=new on,R=k-V,z=7,W=Pt(C)-.6;for(let I=0;I<z;I+=1){const Z=Pt(C)+(I+1)/z*vr,Q=new ze(new Mt(R,Z-W,xi/z+.02),se);Q.position.set((V+k)/2,(Z+W)/2,bn(C)-(I+.5)*(xi/z)),Q.castShadow=!0,Q.receiveShadow=!0,le.add(Q)}for(const I of[V+.1,k-.1]){const Z=new ze(new Mt(.12,.12,Math.hypot(xi,vr)+.3),M);Z.position.set(I,Pt(C)+vr/2+1,bn(C)-xi/2),Z.rotation.x=Math.atan2(vr,xi),le.add(Z);for(const Q of[bn(C)-.1,bn(C)-xi+.1]){const U=new ze(new Un(.06,.06,1.1,6),M);U.position.set(I,(Q===bn(C)-.1?Pt(C):Pt(C+1))+.55,Q),le.add(U)}}return le};for(const C of n.openings){const V=Math.max(C.x0,-dr),k=Math.min(C.x1,dr);e.add(F(C.band,V,k,m));for(const se of G(C.band,V,k))N(se,0)}const ee=[],B=[],O=[],Y=new Qu(.13,0),H=new Ll(Y,new dt({roughness:.6}),12*14);H.castShadow=!0;let J=0;const j=new Un(.17,.17,.36,10,1);j.scale(1,1,1);const ce=new Un(.07,.07,2.6,6),ge=new Zi(.42,10,6);ge.scale(1,.42,.6);const te=hs(41);for(let C=0;C<12;C+=1){const V=Math.floor(C/3),k=C%3,le=(V%2===0?[-18,0,16]:[-16,2,18])[k],R=Bs(V)-1,z=Pt(V),W=new Ge(eR[C]),I=jb[C],Z=new on;Z.position.set(le,z,R),e.add(Z);const Q=new ze(new Mt(3.6,.16,2.6),M);Q.position.y=.08,Q.receiveShadow=!0,Q.castShadow=!0,Z.add(Q);for(const Pe of[-1.7,1.7])for(const Je of[-1.2,1.2]){const At=new ze(ce,_);At.position.set(Pe,1.3,Je),At.castShadow=!0,Z.add(At)}const U=new ze(new Mt(3.3,.95,.7),_);U.position.set(0,.62,.8),U.castShadow=!0,U.receiveShadow=!0,Z.add(U);const q=new ze(new Mt(3.2,1.4,.5),M);q.position.set(0,.85,-.95),q.castShadow=!0,Z.add(q);const ne=new ze(new Mt(3.6,.12,.12),M);ne.position.set(0,2.4,1.2),Z.add(ne);for(let Pe=0;Pe<14;Pe+=1){const Je=Pe<9;b.set(le+(Je?-1.35+Pe/8*2.7:-1.2+(Pe-9)/4*2.4)+(te()-.5)*.12,z+(Je?1.2:1.66),R+(Je?.8+(te()-.5)*.3:-.95)),P.setScalar(.7+te()*.6),y.compose(b,L,P),H.setMatrixAt(J,y),H.setColorAt(J,new Ge().setHSL((C*.13+te()*.25)%1,.65,.45)),J+=1}const oe=new on;oe.position.set(0,2.7,-1.3);const ve=new ze(new Tr(4,3.2,8,6).rotateX(-Math.PI/2).translate(0,0,1.6),new dt({map:tR(t,W,C*7+3),side:Mi,roughness:.75}));ve.castShadow=!0,oe.add(ve),Z.add(oe);const ue=new dt({color:2759184,emissive:new Ge(16751162),emissiveIntensity:.3,roughness:.4}),Me=new ze(new Zi(.2,12,8),ue);Me.position.set(0,2.05,1.2),Z.add(Me);const Oe=[];if(I==="sandbag")for(let Pe=0;Pe<Mh;Pe+=1){const Je=new ze(ge,p);Je.position.set(-1+Pe*1,.2+(Pe===1?.02:0),1.75),Je.rotation.y=(te()-.5)*.3,Je.castShadow=!0,Je.visible=!1,Z.add(Je),Oe.push(Je)}const _e=[];if(I==="lantern")for(let Pe=0;Pe<tc;Pe+=1){const Je=new dt({color:W,emissive:W,emissiveIntensity:1.6,roughness:.5}),At=new ze(j,Je);At.position.set(-1.2+Pe*1.2,2.05,1.25),At.visible=!1,Z.add(At),_e.push(At)}let ke=null;if(V<Vt-1){ke={band:V,x0:le-2,x1:le+2,open:!1},n.openings.push(ke);const Pe=F(V,le-2,le+2,v);Pe.visible=!1,e.add(Pe),B.push({opening:ke,stairs:Pe,segments:G(V,le-2,le+2),band:V,rise:0})}n.blocks.push({x0:le-1.8,z0:R-1.3,x1:le+1.8,z1:R+1.3}),ee.push({index:C,name:Jb[C],kind:I,terrace:V,x:le,z:R,floor:z,color:W,saved:!1,lost:!1,crank:0,bags:0,hung:0,opening:ke,group:Z,awningPivot:oe,bagMeshes:Oe,hookLanterns:_e,glow:ue,raise:I==="awning"?0:1,sink:0})}H.count=J,H.instanceMatrix.needsUpdate=!0,H.instanceColor&&(H.instanceColor.needsUpdate=!0),e.add(H);for(let C=0;C<Vt-1;C+=1){const V=C%2===0?8:-7,k=Bs(C)-1.2;O.push({x:V,z:k,terrace:C,terraceY:Pt(C)}),n.posts.push({x:V,z:k,r:1});const se=new on;for(let z=0;z<9;z+=1){const W=z<5?0:z<8?1:2,I=W===0?z:W===1?z-5:0,Z=W===0?5:W===1?3:1,Q=new ze(ge,p);Q.position.set((I-(Z-1)/2)*.42,.18+W*.3,(te()-.5)*.3),Q.rotation.y=Math.PI/2+(te()-.5)*.4,Q.castShadow=!0,Q.receiveShadow=!0,se.add(Q)}se.position.set(V,Pt(C),k),e.add(se);const le=new ze(new Un(.05,.05,2.2,5),M);le.position.set(V+1.1,Pt(C)+1.1,k),e.add(le);const R=new ze(new Tr(.7,.45),new dt({color:4161488,emissive:1920922,emissiveIntensity:.8,side:Mi}));R.position.set(V+1.47,Pt(C)+1.95,k),e.add(R)}const fe=[],de=[];for(const C of ee)if(C.kind==="lantern")for(let V=0;V<tc;V+=1){const k=new dt({color:C.color,emissive:C.color,emissiveIntensity:1.8,roughness:.5});de.push(k);const se=new on,le=new ze(j,k);le.castShadow=!0,se.add(le);const R=new ze(new Un(.1,.18,.08,10),M);R.position.y=.22,se.add(R);const z=new E1(new _x({map:x,color:C.color,transparent:!0,opacity:.5,blending:ha,depthWrite:!1}));z.scale.setScalar(1.4),se.add(z),e.add(se),fe.push({x:0,y:0,z:0,held:!1,gone:!1,mesh:se,home:C.index})}const he=new Zi(.07,6,4),me=new yc({color:16777215}),be=new Ll(he,me,900);let Ke=0;const Re=new dt({color:1710618,emissive:16761466,emissiveIntensity:2.2}),Ye=[];for(let C=0;C<Vt;C+=1){const V=Pt(C),k=xa(C)-.6,se=C===Vt-1?[-24,-6,6,24]:[-25,-8,9,25];for(const R of se){if(C===0&&R===9)continue;const z=new ze(new Un(.08,.11,4.6,6),M);z.position.set(R,V+2.3,k),z.castShadow=!0,e.add(z);const W=new ze(new Mt(.34,.42,.34),Re);W.position.set(R,V+4.5,k),e.add(W),n.posts.push({x:R,z:k,r:.25})}const le=new on;e.add(le),Ye.push(le);for(let R=0;R<3&&Ke<be.count-40;R+=1){const z=Bs(C)+3.2-R*.4,W=-32+R*3,I=32-R*2,Z=36;for(let Q=0;Q<=Z&&Ke<be.count;Q+=1){const U=Q/Z;b.set(W+(I-W)*U,V+4.4-Math.sin(U*Math.PI)*1.1-R*.25,z+Math.sin(U*Math.PI*3)*.6),P.setScalar(1),y.compose(b,L,P),be.setMatrixAt(Ke,y);const q=[.08,.02,.13,.95,.55][(Q+R)%5];be.setColorAt(Ke,new Ge().setHSL(q,.9,.62).multiplyScalar(2.2)),Ke+=1}}}be.count=Ke,be.instanceMatrix.needsUpdate=!0,be.instanceColor&&(be.instanceColor.needsUpdate=!0),e.add(be);const Ce=[0,1,2,3].map(C=>new dt({map:Mg(t,100+C),roughness:.85,emissive:16777215,emissiveMap:Mg(t,100+C),emissiveIntensity:0}));for(const C of Ce)C.emissiveIntensity=.35;for(let C=0;C<Vt;C+=1)for(const V of[-1,1]){if(C===0&&V===1)continue;const k=6+te()*3,se=4.5+te()*3,le=sR,R=new ze(new Mt(k,se,le),Ce[Math.floor(te()*4)]),z=V*(gu+1.2+k/2+.6);R.position.set(z,Pt(C)+se/2,Bs(C)),R.castShadow=!0,R.receiveShadow=!0,e.add(R);const W=new ze(new mo(Math.max(k,le)*.75,2.4,4).rotateY(Math.PI/4),f);W.scale.set(k/Math.max(k,le),1,le/Math.max(k,le)),W.position.set(z,Pt(C)+se+1.2,Bs(C)),W.castShadow=!0,e.add(W)}for(let C=0;C<7;C+=1){const V=7+te()*3,k=6+te()*5,se=-36+C*12+(te()-.5)*2;if(Math.abs(se)<9)continue;const le=new ze(new Mt(V,k,7),Ce[C%4]);le.position.set(se,Pt(Vt-1)+k/2,bn(Vt-1)-5),le.castShadow=!0,e.add(le);const R=new ze(new mo(V*.78,2.6,4).rotateY(Math.PI/4),f);R.position.set(se,Pt(Vt-1)+k+1.3,bn(Vt-1)-5),e.add(R)}const He=Pt(Vt-1),je=bn(Vt-1)-2,gt=new ze(new Mt(12,1,6),m);gt.position.set(0,He+.5,je),gt.receiveShadow=!0,e.add(gt);for(const C of[-5,-1.7,1.7,5]){const V=new ze(new Un(.3,.34,4.4,10),new dt({color:10103326,roughness:.5}));V.position.set(C,He+3.2,je+2.2),V.castShadow=!0,e.add(V)}for(let C=0;C<3;C+=1){const V=9-C*2.4,k=new ze(new mo(V,1.8,4,1,!0).rotateY(Math.PI/4),f);k.scale.set(1,1,.6),k.position.set(0,He+6.2+C*1.7,je),k.castShadow=!0,e.add(k)}const Xe=new Bl(16747066,22,16,1.6);Xe.position.set(0,He+3,je+2.5),e.add(Xe),n.blocks.push({x0:-6,z0:je-3,x1:6,z1:je+2.6});const at=new ze(new Mt(400,1,60),new dt({color:1709842,roughness:1}));at.position.set(0,-3,jt+30),e.add(at);const Et=new Tr(240,60,48,12).rotateX(-Math.PI/2),ot=Et.attributes.position;for(let C=0;C<ot.count;C+=1){const V=ot.getZ(C)+30,k=ot.getX(C);ot.setY(C,Math.max(0,V-2)*.32+Math.sin(k*.11)*1.4+Math.sin(k*.033+1)*3-1.5)}Et.computeVertexNormals();const Dt=new ze(Et,new dt({color:1911324,roughness:1}));Dt.position.set(0,0,jt+20),Dt.receiveShadow=!0,e.add(Dt);const Ct=new Qu(1.8,0),It=new Ll(Ct,new dt({color:2046498,roughness:.9,flatShading:!0}),60);for(let C=0;C<60;C+=1){const V=-110+C*3.7+(te()-.5)*3,k=jt+26+te()*30,se=Math.max(0,k-jt-22)*.32+Math.sin(V*.11)*1.4+Math.sin(V*.033+1)*3+.5;b.set(V,se,k),P.set(1+te(),1.4+te()*1.4,1+te()),y.compose(b,L,P),It.setMatrixAt(C,y)}e.add(It);const $=41,St=new on,Ze=new ze(new Mt(4.2,.5,30),m);Ze.position.set(0,_n+.25,jt+13),St.add(Ze);for(const C of[jt+4,jt+12,jt+20]){const V=new ze(new Mt(3.6,_n+3,1.6),m);V.position.set(0,(_n-3)/2,C),V.castShadow=!0,St.add(V)}for(let C=0;C<14;C+=1)for(const V of[-1.95,1.95]){const k=new ze(new Mt(.18,.8,.18),M);k.position.set(V,_n+.9,jt+.5+C*2.1),St.add(k)}for(const C of[jt+1,jt+13,jt+25]){const V=new ze(new Zi(.25,10,8),Re);V.position.set(1.95,_n+1.6,C),St.add(V)}const ct=new ze(new Mt(.5,_n+2.5,.12),new dt({map:nR(t),roughness:.6}));ct.position.set(-1.9,(_n-2.5)/2,jt+3.15),St.add(ct),St.position.x=$,e.add(St);const xe=new Bl(16761466,18,18,1.6);xe.position.set($,_n+2.2,jt+6),e.add(xe);const ft=iR();ft.repeat.set(24,24);const Te=new ze(new Tr(260,200,1,1).rotateX(-Math.PI/2),new dt({color:2897200,roughness:.12,metalness:.35,transparent:!0,opacity:.86,normalMap:ft,normalScale:new Ue(.6,.6)}));Te.position.set(0,0,20),Te.receiveShadow=!0,e.add(Te);let Be=0;const D=[];return{terrain:n,stalls:ee,lanterns:fe,depots:O,lanternGeometry:j,playerLight:u,dropLantern(C,V,k){const se=fe[C];se.held=!1,se.x=V,se.z=k,se.y=n.groundY(V,k)},openShortcut(C){for(const V of B)V.opening===C.opening&&(V.opening.open=!0,V.stairs.visible=!0)},reset(C){const V=hs(C);n.reset();for(const k of B){k.rise=0,k.stairs.visible=!1,k.stairs.position.y=-vr-.5;for(const se of k.segments)N(se,1)}g.instanceMatrix.needsUpdate=!0;for(const k of ee){k.saved=!1,k.lost=!1,k.crank=0,k.bags=0,k.hung=0,k.raise=k.kind==="awning"?0:1,k.sink=0;for(const se of k.bagMeshes)se.visible=!1;for(const se of k.hookLanterns)se.visible=!1;k.group.rotation.set(0,0,0),k.group.position.y=k.floor}for(const k of fe){const se=ee[k.home];let le=se.x,R=se.z+3;for(let z=0;z<40;z+=1){const W=V()*Math.PI*2,I=4+V()*6,Z=se.x+Math.cos(W)*I,Q=se.z+Math.sin(W)*I;if(!(n.terraceAt(Q)!==se.terrace||!n.walkable(Z,Q,.6))){le=Z,R=Q;break}}k.x=le,k.z=R,k.y=n.groundY(le,R),k.held=!1,k.gone=!1,k.mesh.visible=!0}},setLevel(C){Te.position.y=C},flash(C){Be=Math.max(Be,C)},update(C,V,k,se){Be=Math.max(0,Be-C*3),s.intensity=.75+Be*3.5,a.intensity=.65+Be*4,a.position.set(k.x-18,40,k.z+22),a.target.position.set(k.x,0,k.z),ft.offset.set(V*.012,V*.03);for(const R of ee){const z=R.lost?0:R.kind==="awning"?R.saved?1:R.crank:1;R.raise+=(z-R.raise)*Math.min(1,C*6);const W=(R.saved?.02:.08)*Math.sin(V*(3+R.index*.3)+R.index)*(.5+se);R.awningPivot.rotation.x=1.3-R.raise*1+W+(R.lost?.25:0),R.lost&&(R.sink=Math.min(1,R.sink+C*.5),R.group.rotation.z=R.sink*.09*(R.index%2===0?1:-1));const I=R.lost?0:R.saved?3.2:.35+.15*Math.sin(V*9+R.index);R.glow.emissiveIntensity+=(I-R.glow.emissiveIntensity)*Math.min(1,C*5);for(let Z=0;Z<R.hookLanterns.length;Z+=1){const Q=R.hookLanterns[Z];Q.rotation.z=Math.sin(V*2.2+Z)*.15*(.4+se)}}let le=!1;for(const R of B){if(!R.opening.open||R.rise>=1)continue;R.rise=Math.min(1,R.rise+C*1.4);const z=1-Math.pow(1-R.rise,3);R.stairs.position.y=(-vr-.5)*(1-z);for(const W of R.segments)N(W,1-z);le=!0}le&&(g.instanceMatrix.needsUpdate=!0);for(const R of fe){if(R.mesh.visible=!R.gone,R.gone||R.held)continue;const z=Te.position.y,W=n.groundY(R.x,R.z);if(z>W+.15){const I=R.x+Math.sin(V*.3+R.home)*.25*C,Z=R.z+.35*C;n.walkable(I,Z,.3)&&(R.x=I,R.z=Z),R.y=z+.05+Math.sin(V*2+R.x)*.05}else R.y=W+.2;R.mesh.position.set(R.x,R.y+.18,R.z),R.mesh.rotation.z=Math.sin(V*1.7+R.x)*.2}for(let R=0;R<Ye.length;R+=1)Ye[R].rotation.x=Math.sin(V*1.3+R)*.004*(1+se*2);for(const R of de)R.emissiveIntensity=1.6+Math.sin(V*7+R.id)*.25;D.length=0;for(const R of ee)R.lost||D.push(R);D.sort((R,z)=>Math.hypot(R.x-k.x,R.z-k.z)-Math.hypot(z.x-k.x,z.z-k.z));for(let R=0;R<l.length;R+=1){const z=l[R],W=D[R];if(!W){z.intensity=0;continue}z.position.set(W.x,W.floor+2,W.z+1.6),z.color.copy(W.color).lerp(new Ge(16756832),.6);const I=W.saved?26:8+3*Math.sin(V*11+R);z.intensity+=(I-z.intensity)*Math.min(1,C*4)}}}}const sR=8.4;function Rf(t,e,n){return t?{l:t.left,t:t.top,r:t.right,b:t.bottom}:{l:e,t:n,r:e,b:n}}let Eg=null,Wl=null;function aR(t){if(Wl&&t===Eg)return Wl;const{width:e,height:n,inset:i,free:r}=t,s=e-i.right,a=Rf(t.objective,i.left,i.top),o=Rf(t.pause,s,i.top),l=Rf(t.actions,s,n-i.bottom);let u=s;for(const h of[t.pause,t.counters])h&&h.top+h.bottom<n&&h.left>a.r&&(u=Math.min(u,h.left));const c=t.shape==="upright";return Eg=t,Wl={shape:c?"upright":t.shape==="short"?"side":"wide",touch:t.touch,objective:a,pause:o,buttons:l,clear:{l:r.left+(c?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:a.r+8,t:i.top+8,r:u-8,b:Math.max(i.top+8,r.top)},tight:!c&&t.shape==="short"&&r.bottom-r.top<150},Wl}const sn=new K,Cf=new K,oR="600 12px system-ui, -apple-system, Segoe UI, sans-serif",hr=[];function lR(t){const e=t.getContext("2d");e&&e.clearRect(0,0,t.width,t.height)}function uR(t,e,n){const i=t.getContext("2d");if(!i)return;const r=t.width,s=t.height;i.clearRect(0,0,r,s);const a=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.35,r/2,s/2,Math.hypot(r,s)*.56);a.addColorStop(0,"rgba(0, 0, 0, 0)"),a.addColorStop(1,"rgba(0, 0, 0, 0.5)"),i.fillStyle=a,i.fillRect(0,0,r,s);const o=Math.max(0,.55-n.health)/.55,l=n.reducedMotion?.8:.7+.3*Math.sin(n.time*5),u=Math.min(.75,o*.4*l+(n.reducedMotion?0:n.hurt*.5));if(u>.01){const P=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.3,r/2,s/2,Math.hypot(r,s)*.55);P.addColorStop(0,"rgba(190, 30, 20, 0)"),P.addColorStop(1,`rgba(190, 30, 20, ${u.toFixed(3)})`),i.fillStyle=P,i.fillRect(0,0,r,s)}const c=n.camera;c.getWorldDirection(Cf);const h=Math.atan2(Cf.x,-Cf.z),d=aR(e),m=d.shape!=="wide";let _=Math.min(360,r*.5),M=r/2,v=18,f=0,p=r,x=0,S=s;if(m){const P=d.slot.r-d.slot.l;d.shape==="side"&&P>=150?(_=Math.min(360,P),M=(d.slot.l+d.slot.r)/2,v=d.slot.t+10,x=d.clear.t):(_=Math.min(360,d.clear.r-d.clear.l),M=(d.clear.l+d.clear.r)/2,v=d.clear.t+10,x=v+24),p=d.shape==="side"?d.clear.r:r,S=Math.max(x+60,d.clear.b)}i.font=oR,i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(8, 12, 20, 0.45)",i.fillRect(M-_/2,v-10,_,20);const E=Math.PI*.6,w=P=>{let N=P-h;for(;N>Math.PI;)N-=Math.PI*2;for(;N<-Math.PI;)N+=Math.PI*2;return Math.abs(N)>E?null:M+N/E*(_/2-8)},g=[["N",0],["E",Math.PI/2],["S",Math.PI],["W",-Math.PI/2]];for(const[P,N]of g){const G=w(N);G!==null&&(i.fillStyle=P==="N"?"rgba(255, 230, 190, 0.95)":"rgba(210, 220, 240, 0.6)",i.fillText(P,G,v))}for(let P=0;P<8;P+=1){const N=w(P/8*Math.PI*2+Math.PI/8);N!==null&&(i.fillStyle="rgba(210, 220, 240, 0.3)",i.fillRect(N-.5,v-4,1,8))}i.fillStyle="rgba(255, 230, 190, 0.9)",i.beginPath(),i.moveTo(M,v+15),i.lineTo(M-5,v+21),i.lineTo(M+5,v+21),i.closePath(),i.fill();const y=m?34:46;hr.length=0;const L=Math.tan(c.fov*Math.PI/360);if(m)for(const P of n.markers){if(Math.hypot(P.x-n.playerX,P.z-n.playerZ)<6||(sn.set(P.x,P.y,P.z).applyMatrix4(c.matrixWorldInverse),sn.z>=-.1))continue;const N=r/2+sn.x/(-sn.z*L*c.aspect)*(r/2),G=s/2-sn.y/(-sn.z*L)*(s/2);N>f+y&&N<p-y&&G>x+12&&G<S-26&&hr.push(N,G+9,24,16)}const b=(P,N,G,F)=>{for(let ee=0;ee<hr.length;ee+=4)if(Math.abs(hr[ee]-P)<hr[ee+2]+G&&Math.abs(hr[ee+1]-N)<hr[ee+3]+F)return!0;return!1};for(const P of n.markers){const N=Math.hypot(P.x-n.playerX,P.z-n.playerZ),G=Math.atan2(P.x-c.position.x,-(P.z-c.position.z)),F=w(G);i.fillStyle=P.color,F!==null&&(i.beginPath(),i.arc(F,v+6,3,0,Math.PI*2),i.fill()),sn.set(P.x,P.y,P.z).applyMatrix4(c.matrixWorldInverse);const ee=-sn.z;let B=0,O=0,Y=!1;if(ee>.1&&(B=r/2+sn.x/(ee*L*c.aspect)*(r/2),O=s/2-sn.y/(ee*L)*(s/2),Y=m?B>f+y&&B<p-y&&O>x+12&&O<S-26:B>y&&B<r-y&&O>y+30&&O<s-y),N<6)continue;const H=P.urgent&&!n.reducedMotion?1+.15*Math.sin(n.time*6):1;if(Y){const J=6*H;i.globalAlpha=Math.min(1,.35+N/40),i.beginPath(),i.moveTo(B,O-J),i.lineTo(B+J,O),i.lineTo(B,O+J),i.lineTo(B-J,O),i.closePath(),i.fill(),i.fillStyle="rgba(240, 236, 226, 0.9)",i.fillText(P.label?`${P.label} ${Math.round(N)} m`:`${Math.round(N)} m`,B,O+J+11),i.globalAlpha=1}else{let J=sn.x,j=-sn.y;ee<=.1&&(j=Math.abs(j)+Math.abs(sn.z)*.5+.001,Math.abs(J)<.001&&(J=.001));const ce=Math.atan2(j,J),ge=m?(p-f)/2-y:r/2-y,te=m?Math.max(20,(S-x)/2-18):s/2-y-10,fe=1/Math.max(Math.abs(Math.cos(ce))/ge,Math.abs(Math.sin(ce))/te);let de=(m?(f+p)/2:r/2)+Math.cos(ce)*fe,he=m?(x+S)/2+Math.sin(ce)*fe:Math.min(s-124,s/2+10+Math.sin(ce)*fe);!m&&d.touch&&de>d.buttons.l-30&&he>d.buttons.t-24&&he<d.buttons.b+24&&(de=d.buttons.l-30);const me=`${Math.round(N)} m`,be=de-Math.cos(ce)*26,Ke=-Math.sin(ce)*20;let Re=!0;if(m){const Ye=i.measureText(me).width/2+3;Re=!1;for(let Ce=0;Ce<28&&!Re;Ce+=1)for(const He of Ce===0?[1]:[1,-1]){const je=he+He*Ce*8;if(!(je<x+10||je>S-10)&&!(b(de,je,13,10)||b(be,je+Ke,Ye,9))){he=je,Re=!0;break}}Re&&hr.push(de,he,13,10,be,he+Ke,Ye,9)}i.save(),i.translate(de,he),i.rotate(ce),i.beginPath(),i.moveTo(11*H,0),i.lineTo(-6,-7*H),i.lineTo(-2,0),i.lineTo(-6,7*H),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(240, 236, 226, 0.85)",Re&&i.fillText(me,be,he+Ke)}}if(n.channel){sn.set(n.channel.x,n.channel.y,n.channel.z).applyMatrix4(c.matrixWorldInverse);const P=-sn.z;if(P>.1){const N=r/2+sn.x/(P*L*c.aspect)*(r/2),G=s/2-sn.y/(P*L)*(s/2);i.lineWidth=5,i.lineCap="round",i.strokeStyle="rgba(10, 14, 22, 0.6)",i.beginPath(),i.arc(N,G,20,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(255, 190, 110, 0.95)",i.beginPath(),i.arc(N,G,20,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,n.channel.progress)),i.stroke()}}}const cR=`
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
}`,fR=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Js=class Js{constructor(e){this.count=0,this.geometry=new Zt,this.capacity=e,this.data=new Float32Array(e*Js.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new ti(this.positions,3).setUsage(du)),this.geometry.setAttribute("aColor",new ti(this.colors,4).setUsage(du)),this.geometry.setAttribute("aSize",new ti(this.sizes,1).setUsage(du)),this.material=new Bn({vertexShader:cR,fragmentShader:fR,uniforms:{uScale:{value:600}},blending:ha,depthWrite:!1,transparent:!0}),this.points=new P1(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const n=this.count*Js.STRIDE,i=this.data;i[n]=e.x,i[n+1]=e.y,i[n+2]=e.z,i[n+3]=e.vx,i[n+4]=e.vy,i[n+5]=e.vz,i[n+6]=e.life,i[n+7]=e.life,i[n+8]=e.size,i[n+9]=e.r,i[n+10]=e.g,i[n+11]=e.b,i[n+12]=e.lift??0,i[n+13]=e.drag??0,this.count+=1}burst(e,n,i,r,s,a,o,l,u,c,h=0){for(let d=0;d<r;d+=1){const m=Math.random()*Math.PI*2,_=Math.random()*2-1,M=Math.sqrt(1-_*_),v=s*(.35+Math.random()*.65);this.emit({x:e,y:n,z:i,vx:Math.cos(m)*M*v,vy:_*v*.6+s*.2,vz:Math.sin(m)*M*v,life:a*(.5+Math.random()*.5),size:o*(.6+Math.random()*.8),r:l,g:u,b:c,lift:h,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,n,i){const r=this.data,s=Js.STRIDE;let a=0;for(;a<this.count;){const o=a*s;if(r[o+6]-=e,r[o+6]<=0){this.count-=1;const h=this.count*s;if(h!==o)for(let d=0;d<s;d+=1)r[o+d]=r[h+d];continue}const l=Math.max(0,1-r[o+13]*e);r[o+3]*=l,r[o+4]=r[o+4]*l+r[o+12]*e,r[o+5]*=l,r[o]+=r[o+3]*e,r[o+1]+=r[o+4]*e,r[o+2]+=r[o+5]*e;const u=r[o+6]/r[o+7],c=Math.min(1,u*2.5)*Math.min(1,(1-u)*8);this.positions[a*3]=r[o],this.positions[a*3+1]=r[o+1],this.positions[a*3+2]=r[o+2],this.colors[a*4]=r[o+9],this.colors[a*4+1]=r[o+10],this.colors[a*4+2]=r[o+11],this.colors[a*4+3]=c,this.sizes[a]=r[o+8]*(.6+.4*u),a+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=n/(2*Math.tan(i*Math.PI/360))}};Js.STRIDE=14;let Eh=Js;function dR(){const t=new on,e=new on;t.add(e);const n=new dt({color:15909424,roughness:.35,metalness:.05}),i=new dt({color:2306634,roughness:.8}),r=new dt({color:10119752,roughness:.7}),s=new dt({color:1776411,roughness:.6}),a=new ze(new Zu(.3,.55,4,12),n);a.position.y=1.15,a.castShadow=!0,e.add(a);const o=new ze(new Un(.32,.4,.35,12,1,!0),n);o.position.y=.78,o.castShadow=!0,e.add(o);const l=new ze(new Zi(.2,14,10),r);l.position.y=1.72,l.castShadow=!0,e.add(l);const u=new ze(new Zi(.25,14,10,0,Math.PI*2,0,Math.PI*.62),n);u.position.set(0,1.76,-.04),u.rotation.x=-.35,u.castShadow=!0,e.add(u);const c=(p,x,S)=>{const E=new on,w=new ze(new Zu(p,x,3,8),S);return w.position.y=-x/2-p,w.castShadow=!0,E.add(w),{pivot:E,mesh:w}},h=[-1,1].map(p=>{const x=c(.1,.55,i);x.pivot.position.set(p*.13,.82,0);const S=new ze(new Mt(.18,.14,.3),s);return S.position.set(0,-.78,.05),x.pivot.add(S),t.add(x.pivot),x.pivot}),d=[-1,1].map(p=>{const x=c(.08,.48,n);return x.pivot.position.set(p*.38,1.42,0),e.add(x.pivot),x.pivot}),m=new ze(new Zi(.42,10,6).scale(1,.45,.62),new dt({color:11901546,roughness:.95}));m.position.set(0,1.62,.02),m.rotation.z=.2,m.castShadow=!0,e.add(m);const _=new on;_.position.set(.18,1.15,.5),e.add(_);const M=new dt({color:16740416,emissive:16740416,emissiveIntensity:2,roughness:.5}),v=new ze(new Un(.17,.17,.36,10),M);_.add(v);let f=0;return{group:t,hand:_,update(p,x){f+=p*(4+x.speed*9)*(x.speed>.05?1:0);const S=Math.sin(f)*.85*Math.min(1,x.speed*1.3);h[0].rotation.x=S,h[1].rotation.x=-S,x.airborne&&(h[0].rotation.x=-.6,h[1].rotation.x=.3);const E=Math.abs(Math.cos(f))*.06*x.speed;if(e.position.y=E-x.wade*.05,e.rotation.x=x.dashing?.45:x.speed*.16+(x.carry==="sandbag"?.12:0),m.visible=x.carry==="sandbag",v.visible=x.carry==="lantern",x.carry==="lantern"&&(M.color.copy(x.carryColour),M.emissive.copy(x.carryColour),v.rotation.x=Math.sin(x.time*6)*.25*x.speed),x.carry==="sandbag")d[0].rotation.x=Math.PI*.92,d[1].rotation.x=Math.PI*.92;else if(x.cranking){const w=x.time*9;d[0].rotation.x=-1.2+Math.sin(w)*.5,d[1].rotation.x=-1.2+Math.cos(w)*.5}else x.carry==="lantern"?(d[0].rotation.x=-S*.8,d[1].rotation.x=-1.1):(d[0].rotation.x=-S*.9,d[1].rotation.x=S*.9);d[0].rotation.z=-.12,d[1].rotation.z=.12}}}const hR=196,wg=[0,2,4,7,9,12,14,16,19],$n=t=>hR*Math.pow(2,t/12);function pR(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.gain.value=.9,i.connect(n);const r=e.createConvolver(),s=Math.floor(e.sampleRate*1.6),a=e.createBuffer(2,s,e.sampleRate);for(let B=0;B<2;B+=1){const O=a.getChannelData(B);for(let Y=0;Y<s;Y+=1)O[Y]=(Math.random()*2-1)*Math.pow(1-Y/s,3)}r.buffer=a;const o=e.createGain();o.gain.value=.25,r.connect(o),o.connect(i);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),u=l.getChannelData(0);for(let B=0;B<u.length;B+=1)u[B]=Math.random()*2-1;const c=e.createBuffer(1,e.sampleRate*3,e.sampleRate),h=c.getChannelData(0);let d=0;for(let B=0;B<h.length;B+=1)d=(d+.02*(Math.random()*2-1))/1.02,h[B]=d*3.5;const m=B=>{const O=e.createBufferSource();return O.buffer=B,O.loop=!0,O.start(),O},_=e.createBiquadFilter();_.type="highpass",_.frequency.value=3200;const M=e.createBiquadFilter();M.type="bandpass",M.frequency.value=900,M.Q.value=.6;const v=e.createGain();v.gain.value=.1;const f=m(l);f.connect(_),f.connect(M),_.connect(v),M.connect(v),v.connect(i);const p=e.createBiquadFilter();p.type="lowpass",p.frequency.value=300;const x=e.createGain();x.gain.value=.05,m(c).connect(p),p.connect(x),x.connect(i);const S=e.createBiquadFilter();S.type="bandpass",S.frequency.value=500,S.Q.value=1.2;const E=e.createGain();E.gain.value=0,m(l).connect(S),S.connect(E),E.connect(i);const w=e.createGain();w.gain.value=0;const g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=500;for(const B of[$n(-12),$n(-5),$n(-12)*1.004]){const O=e.createOscillator();O.type="sawtooth",O.frequency.value=B,O.connect(g),O.start()}g.connect(w),w.connect(i);const y=(B,O,Y,H,J)=>{B.gain.cancelScheduledValues(O),B.gain.setValueAtTime(1e-4,O),B.gain.linearRampToValueAtTime(Y,O+H),B.gain.exponentialRampToValueAtTime(1e-4,O+H+J)},L=(B,O,Y,H,J=0,j=0,ce=.3)=>{const ge=e.currentTime+j,te=e.createOscillator();te.type=O,te.frequency.setValueAtTime(B,ge),J>0&&te.frequency.exponentialRampToValueAtTime(J,ge+Y);const fe=e.createGain();if(y(fe,ge,H,.008,Y),te.connect(fe),fe.connect(i),ce>0){const de=e.createGain();de.gain.value=ce,fe.connect(de),de.connect(r)}te.start(ge),te.stop(ge+Y+.1)},b=(B,O,Y,H,J=0,j=0,ce=l)=>{const ge=e.currentTime+J,te=e.createBufferSource();te.buffer=ce;const fe=e.createBiquadFilter();fe.type=O,fe.frequency.setValueAtTime(Y,ge),j>0&&fe.frequency.exponentialRampToValueAtTime(j,ge+B);const de=e.createGain();y(de,ge,H,.005,B),te.connect(fe),fe.connect(de),de.connect(i),te.start(ge,Math.random()*1.5),te.stop(ge+B+.1)},P=(B,O,Y=0)=>{const H=e.currentTime+Y,J=e.createOscillator();J.type="sawtooth",J.frequency.value=B;const j=e.createBiquadFilter();j.type="lowpass",j.frequency.setValueAtTime(B*6,H),j.frequency.exponentialRampToValueAtTime(B*1.2,H+.4);const ce=e.createGain();y(ce,H,O,.004,.9),J.connect(j),j.connect(ce),ce.connect(i);const ge=e.createGain();ge.gain.value=.5,ce.connect(ge),ge.connect(r),J.start(H),J.stop(H+1.1)};let N=0,G=0,F=0;const ee={pick:()=>{b(.12,"lowpass",700,.3),L(330,"triangle",.12,.12,440)},place:()=>{b(.22,"lowpass",380,.55,0,120,c),L(120,"sine",.18,.3,70)},hang:()=>{L($n(12),"sine",.5,.14),L($n(19),"sine",.6,.1,0,.06)},drop:()=>{b(.2,"lowpass",500,.35,0,150)},save:()=>{[0,4,7,12,16].forEach((B,O)=>P($n(B+12),.16,O*.07)),L($n(24),"sine",1.2,.08,0,.35)},lost:()=>{L($n(-12),"triangle",1.6,.22,$n(-17)),b(1,"lowpass",400,.35,0,90,c)},hit:()=>{L(160,"square",.16,.18,70,0,0),b(.15,"bandpass",1400,.3)},tileWarn:()=>{L(1500,"sine",.08,.05,1100,0,.1)},tileSmash:()=>{b(.3,"highpass",2200,.4),b(.18,"bandpass",900,.3),L(820,"triangle",.06,.08,600)},debrisHit:()=>{b(.35,"lowpass",600,.6,0,100,c),L(95,"sine",.3,.3,50)},splash:()=>{b(.4,"bandpass",1200,.3,0,400)},dash:()=>{b(.28,"bandpass",600,.35,0,2600)},jump:()=>{L(240,"sine",.15,.1,420,0,.1)},land:()=>{b(.1,"lowpass",300,.25)},tick:()=>{b(.03,"bandpass",3e3+Math.random()*400,.25),L(2200,"square",.02,.03,0,0,0)},shortcut:()=>{b(.6,"lowpass",220,.6,0,60,c),[0,.12,.24,.36].forEach((B,O)=>L(180-O*15,"triangle",.12,.2,0,B,.2))},win:()=>{[0,4,7,12,16,19,24].forEach((B,O)=>P($n(B+12),.2,O*.11))},lose:()=>{[12,9,7,4,0,-5].forEach((B,O)=>P($n(B),.18,O*.2)),b(2.5,"lowpass",300,.4,.2,60,c)},step:()=>{b(.05,"lowpass",900+Math.random()*400,.12)},wade:()=>{b(.18,"bandpass",600+Math.random()*300,.18,0,300)},empty:()=>{L(200,"square",.08,.06,160,0,0)},ready:()=>{L($n(19),"sine",.15,.06)}};return{play(B){ee[B]()},thunder(B,O){b(.25,"highpass",1200,.25*O,B),b(3.2,"lowpass",260,.9*O,B+.05,45,c),b(2,"lowpass",140,.6*O,B+.5,40,c)},update(B,O){const Y=e.currentTime;if(v.gain.setTargetAtTime(.08+O.storm*.14,Y,.5),M.frequency.setTargetAtTime(700+O.storm*600,Y,.5),x.gain.setTargetAtTime(.06+O.danger*.3,Y,.5),p.frequency.setTargetAtTime(220+O.danger*300,Y,.5),E.gain.setTargetAtTime(O.wade*.12,Y,.1),w.gain.setTargetAtTime(O.playing?.025+O.danger*.02:.012,Y,.6),g.frequency.setTargetAtTime(380+O.danger*600,Y,.6),N-=B,N<=0){N=O.playing?.36-O.danger*.12:.6,G+=1,G%16===0&&(F+=1);const J=[0,2,4,3,5,4,2,1,0,3,6,5,4,2,3,1],j=J[(G+F*3)%J.length];(O.playing?G%4===3:G%2===1)||P($n(wg[(j+F%2*2)%wg.length]),O.playing?.07:.045),O.playing&&G%4===0&&b(.12,"lowpass",160,.25+O.danger*.15,0,60,c),O.playing&&O.danger>.5&&G%2===1&&b(.04,"highpass",5e3,.06)}}}}function mR(t,e,n){const s=new Float32Array(n*6),a=new Float32Array(n);for(let f=0;f<n;f+=1)s[f*6]=(Math.random()-.5)*22*2,s[f*6+1]=Math.random()*16,s[f*6+2]=(Math.random()-.5)*22*2,a[f]=16+Math.random()*8;const o=new Zt,l=new ti(s,3).setUsage(du);o.setAttribute("position",l);const u=new Sx({color:10466512,transparent:!0,opacity:.32,depthWrite:!1}),c=new R1(o,u);c.frustumCulled=!1,t.add(c);const h=new Float32Array(n*3);for(let f=0;f<n;f+=1)h[f*3]=s[f*6],h[f*3+1]=s[f*6+1],h[f*3+2]=s[f*6+2];let d=.3,m=6,_=0,M=8,v=0;return{get wind(){return d},get strike(){return v},reset(){m=6,_=0,M=6+Math.random()*6},update(f,p,x,S,E){v=0,m-=f,m<=0&&(_=1,m=7+Math.random()*9-S*4),_=Math.max(0,_-f*.35),d=.25+S*.35+_*.5+Math.sin(p*.7)*.05,M-=f,M<=0&&(v=.6+Math.random()*.4,M=9+Math.random()*14-S*5);const w=d*.35,g=d*.12,y=1+S*.3,L=Math.floor(n*(.55+S*.45));for(let b=0;b<n;b+=1){let P=h[b*3+1]-a[b]*y*f,N=h[b*3]+a[b]*w*f,G=h[b*3+2]+a[b]*g*f;const F=x.y-4+P;(F<E||P<0)&&(b%23===0&&F<E+1&&e.emit({x:x.x+N,y:E+.03,z:x.z+G,vx:0,vy:1.2,vz:0,life:.25,size:.06,r:.5,g:.6,b:.75,lift:-6}),P=16,N=(Math.random()-.5)*22*2,G=(Math.random()-.5)*22*2),N>22&&(N-=22*2),G>22&&(G-=22*2),h[b*3]=N,h[b*3+1]=P,h[b*3+2]=G;const ee=.5+a[b]*.02,B=b>=L?-1e3:0;s[b*6]=x.x+N,s[b*6+1]=x.y-4+P+B,s[b*6+2]=x.z+G,s[b*6+3]=x.x+N-w*ee,s[b*6+4]=x.y-4+P+ee+B,s[b*6+5]=x.z+G-g*ee}l.needsUpdate=!0,u.opacity=.25+S*.15}}}const Tg={standard:{floodSeconds:340,damage:.2,hazardPace:1,warn:1.15},calm:{floodSeconds:410,damage:.15,hazardPace:.8,warn:1.35},deluge:{floodSeconds:290,damage:.25,hazardPace:1.25,warn:.95}},Kn=8,gR=.4,Pf=6.4,Ag=.7,vR=15,_R=.18,xR=2.8,Xa=2,SR=6.4,yR=19,Lf=4,Df=Bs(0)+2.5,Ya=.05,bg=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`,qa=t=>Math.max(0,Math.min(1,t));function MR(t){const e=new mx,n=new Qn(58,16/9,.1,400);t.renderer.toneMappingExposure=1.1;const i=rR(t,e),r=i.terrain,s=new Eh(t.quality==="low"?800:2e3);e.add(s.points);const a=mR(e,s,t.quality==="low"?1400:t.quality==="medium"?2600:4e3),o=new Wb(e,s,r),l=pR(t),u=dR();e.add(u.group);const c=new K(Lf,0,Df),h=new K,d=new K,m=new K(Lf,2,Df),_={x:0,z:0},M=new Ge(16740416),v=new Ue;let f=Tg.standard,p="standard",x=Math.PI,S=0,E=.42,w=0,g=0,y=0,L=0,b=0,P=1,N=Ya,G=0,F=0,ee=10,B=0,O=0,Y=Xa,H=0,J=0,j="none",ce=-1,ge=0,te=0,fe=0,de=0,he=4,me=12,be=0,Ke=0,Re=!1,Ye=!1,Ce="none",He="none",je=null,gt=!1,Xe=!1;const at=R=>{const z=R/f.floodSeconds;return Ya+(_n-Ya)*(.55*z+.45*z*z)},Et=()=>r.groundY(c.x,c.z),ot=()=>`best-${p}`,Dt=()=>i.stalls.filter(R=>!R.saved&&!R.lost).length,Ct=R=>{j==="lantern"&&ce>=0?i.dropLantern(ce,c.x,c.z):j==="sandbag"&&R&&s.burst(c.x,Et()+1,c.z,16,2,1,.5,.7,.6,.4,-6),j="none",ce=-1},It={hurt(R,z,W,I){if(Re||G>0)return!1;P=Math.max(0,P-R),G=1,F=1,ee=0;const Z=Math.hypot(c.x-z,c.z-W)||1;h.x+=(c.x-z)/Z*6,h.z+=(c.z-W)/Z*6,t.reducedMotion||(w=Math.max(w,.3)),l.play("hit"),j!=="none"&&(t.hud.say(j==="sandbag"?"Knocked down. The sandbag split.":"Knocked down. You dropped the lantern.",2.5),Ct(!0));for(const Q of i.stalls)Q.kind==="awning"&&!Q.saved&&(Q.crank=Math.max(0,Q.crank-.35));return s.burst(c.x,Et()+1.2,c.z,12,3,.6,.35,1.6,.5,.3,-4),I==="debris"&&!Xe&&(Xe=!0,t.hud.say("Debris rides the flood. Jump it, or keep out of deep water.",4)),!0},sound(R){l.play(R)}},$=()=>{Re=!0,b=1;const R=Math.max(0,_n-N);L+=Math.round(P*400+R*150),l.play("win"),t.store.set(ot(),Math.max(Math.floor(L),Number(t.store.get(ot()))||0)),t.end({won:!0,title:"The market stands",reason:`Eight stalls saved with the water ${R.toFixed(1)} m under the bridge deck.`,results:[{label:"Time",value:bg(g)},{label:"Stalls saved",value:`${ge} of 12`},{label:"Sandbags laid",value:String(fe)},{label:"Lanterns hung",value:String(de)},{label:"Bridge clearance",value:`${R.toFixed(1)} m`}]})},St=(R,z)=>{Re=!0,l.play("lose"),Ct(!1),s.burst(c.x,Et()+1,c.z,40,4,1.2,.5,.6,.7,.9,-4),t.store.set(ot(),Math.max(Math.floor(L),Number(t.store.get(ot()))||0)),t.end({won:!1,title:R,reason:z,results:[{label:"Time",value:bg(g)},{label:"Stalls saved",value:`${ge} of ${Kn}`},{label:"Stalls lost",value:String(te)},{label:"Sandbags laid",value:String(fe)},{label:"Lanterns hung",value:String(de)}]})},Ze=R=>{R.saved=!0,ge+=1;const z=Math.max(0,_n-N);if(L+=500+Math.round(z*40),P=Math.min(1,P+.15),Y=Xa,l.play("save"),s.burst(R.x,R.floor+2.4,R.z+1,70,5,2,.4,R.color.r*2.4,R.color.g*2.4,R.color.b*2.4,1.5),ge>=Kn){$();return}R.opening?(i.openShortcut(R),setTimeout(()=>l.play("shortcut"),250),t.hud.say(`${R.name} saved. A stair drops through the wall above it. ${Kn-ge} to go.`,4.5)):t.hud.say(`${R.name} saved. ${Kn-ge} to go.`,3.5)},ct=()=>{let R=null,z=3.4;for(const W of i.stalls){if(W.saved||W.lost)continue;const I=Math.hypot(W.x-c.x,W.z+1.4-c.z);I<z&&(z=I,R=W)}return R},xe=()=>{let R=-1,z=1.7;return i.lanterns.forEach((W,I)=>{if(W.held||W.gone)return;const Z=Math.hypot(W.x-c.x,W.z-c.z);Z<z&&Math.abs(W.y-(Et()+B))<1.6&&(z=Z,R=I)}),R},ft=()=>i.depots.some(R=>Math.hypot(R.x-c.x,R.z-c.z)<2.3),Te=(R,z)=>{const W=ct(),I=j==="none"?xe():-1;Ce="none",B<.3&&(j==="sandbag"&&W&&W.kind==="sandbag"?Ce="bag":j==="lantern"&&W&&W.kind==="lantern"?Ce="hang":j==="none"&&W&&W.kind==="awning"?Ce="crank":j==="none"&&I>=0?Ce="takeLantern":j==="none"&&ft()&&(Ce="takeBag"));const Z=R.device==="touch"?"Work":R.device==="gamepad"?"X":"E";(Ce!==He||W!==je&&Ce!=="none")&&(Ce==="crank"&&W?t.hud.say(`Hold ${Z} to crank up the ${W.name} awning`,2.5):Ce==="bag"&&W?t.hud.say(`Press ${Z} to lay a sandbag at the ${W.name}`,2.5):Ce==="hang"&&W?t.hud.say(`Press ${Z} to hang the lantern at the ${W.name}`,2.5):Ce==="takeBag"?t.hud.say(`Press ${Z} to shoulder a sandbag`,2.5):Ce==="takeLantern"&&t.hud.say(`Press ${Z} to pick up the lantern`,2.5)),He=Ce,je=W;let Q=!1;if(Ce==="crank"&&W&&R.held("use")?(Q=!0,W.crank=Math.min(1,W.crank+z/Qb),be-=z,be<=0&&(be=.11,l.play("tick")),W.crank>=1&&Ze(W)):R.pressed("use")&&(Ce==="bag"&&W?(j="none",W.bagMeshes[W.bags].visible=!0,W.bags+=1,fe+=1,L+=40,l.play("place"),s.burst(W.x,W.floor+.3,W.z+1.7,14,1.5,.6,.6,.6,.5,.35,-6),W.bags>=Mh?Ze(W):t.hud.say(`Sandbags: ${W.bags} of ${Mh} at the ${W.name}`,2.5)):Ce==="hang"&&W&&ce>=0?(i.lanterns[ce].gone=!0,j="none",ce=-1,W.hookLanterns[W.hung].visible=!0,W.hung+=1,de+=1,L+=40,l.play("hang"),W.hung>=tc?Ze(W):t.hud.say(`Lanterns: ${W.hung} of ${tc} at the ${W.name}`,2.5)):Ce==="takeBag"?(j="sandbag",l.play("pick")):Ce==="takeLantern"&&I>=0?(j="lantern",ce=I,i.lanterns[I].held=!0,M.copy(i.stalls[i.lanterns[I].home].color),l.play("pick"),l.play("hang")):j!=="none"?(l.play("drop"),t.hud.say(j==="sandbag"?"You dropped the sandbag.":"You set the lantern down.",2),Ct(!0)):l.play("empty")),!Q)for(const U of i.stalls)U.kind==="awning"&&!U.saved&&!U.lost&&U!==W&&(U.crank=Math.max(0,U.crank-z*.05));return{stall:W,cranking:Q}},Be=(R,z)=>{const W=f.hazardPace;if(he-=R,he<=0){he=(6.2-z*4)/W;const I=f.warn*.7,Z=Math.random()*Math.PI*2,Q=Math.random()*1.1;if(o.dropTile(c.x+h.x*I+Math.cos(Z)*Q,c.z+h.z*I+Math.sin(Z)*Q,f.warn,It),z>.45&&Math.random()<z*.6){const U=Math.random()*Math.PI*2;o.dropTile(c.x+Math.cos(U)*3,c.z+Math.sin(U)*3,f.warn+.3,It)}}if(me-=R,me<=0&&(me=(8-z*5)/W,o.debrisAfloat<2+z*6))for(let I=0;I<14;I+=1){const Z=Math.random()*Math.PI*2,Q=11+Math.random()*12,U=c.x+Math.cos(Z)*Q,q=c.z+Math.sin(Z)*Q;if(!(Math.abs(U)>33||q>26.5||r.groundY(U,q)>N-.6)){o.launch(U,q,c.x,c.z,2+Math.random()*1.4+z)&&l.play("splash");break}}},D=(R,z,W)=>{const I=c.x,Z=c.z,Q=Math.max(Et()+B,N)+1.5;z?m.set(I,Q,Z):m.lerp(new K(I,Q,Z),1-Math.exp(-R*9));const U=Math.cos(E)*W;let q=m.x+Math.sin(S)*U,ne=m.z+Math.cos(S)*U;q=Math.max(-40,Math.min(40,q)),ne=Math.min(44,ne);let oe=m.y+Math.sin(E)*W;oe=Math.max(oe,r.groundY(q,ne)+.8,N+.6),n.position.set(q,oe,ne),w>.001&&(n.position.x+=(Math.random()-.5)*w,n.position.y+=(Math.random()-.5)*w,w*=Math.max(0,1-R*7)),n.lookAt(m.x,m.y+.6,m.z)},T=(R,z,W,I,Z)=>{y+=R;const U=Et()+B;u.group.position.set(c.x,U,c.z),u.group.rotation.y=x;const q=qa((N-U)/1.1);if(u.update(R,{time:y,speed:z,carry:j,carryColour:M,cranking:W,airborne:B>.05,dashing:H>0,wade:q}),u.group.visible=!(G>0&&!Re&&!t.reducedMotion&&Math.floor(y*14)%2===0),j==="lantern"&&ce>=0){const ne=i.lanterns[ce];u.group.updateMatrixWorld(!0);const oe=new K;u.hand.getWorldPosition(oe),ne.x=oe.x,ne.z=oe.z,ne.y=oe.y,ne.mesh.visible=!1}i.playerLight.position.set(c.x+Math.sin(x)*.6,U+2.2,c.z+Math.cos(x)*.6),i.playerLight.color.set(j==="lantern"?M:new Ge(16765594)),i.playerLight.intensity=j==="lantern"?22:12,i.setLevel(N),a.update(R,y,n.position,I,N),a.strike>0&&(i.flash(t.reducedMotion?.12:a.strike),l.thunder(.3+Math.random()*1.4,a.strike)),i.update(R,y,m,a.wind),t.renderer.getDrawingBufferSize(v),s.update(R,v.y,n.fov),l.update(R,{storm:I,wade:q,danger:qa((N-1)/(_n-1)),playing:Z}),q>.05&&z>.2&&Math.random()<R*20&&s.emit({x:c.x+(Math.random()-.5)*.6,y:N+.05,z:c.z+(Math.random()-.5)*.6,vx:Math.random()-.5,vy:1.2,vz:Math.random()-.5,life:.4,size:.08,r:.6,g:.7,b:.8,lift:-7})};let C=null;const V=new Ue;let k="";const le={scene:e,camera:n,render:R=>{if(t.quality==="low"){R.render(e,n);return}if(R.getDrawingBufferSize(V),!C){const W=new Ln(V.x,V.y,{type:Pn,samples:t.quality==="high"?4:0});C=new kb(R,W),C.addPass(new Hb(e,n)),C.addPass(new _a(new Ue(V.x/2,V.y/2),.55,.6,.95)),C.addPass(new Vb)}const z=`${V.x}x${V.y}`;z!==k&&(k=z,C.setSize(V.x,V.y)),C.render()},start(R){const z=R.difficulty;p=z==="calm"||z==="deluge"?z:"standard",f=Tg[p],c.set(Lf,0,Df),h.set(0,0,0),x=Math.PI,S=0,E=.42,g=0,L=0,b=0,P=1,N=Ya,G=0,F=0,ee=10,B=0,O=0,Y=Xa,H=0,J=0,j="none",ce=-1,ge=0,te=0,fe=0,de=0,he=4,me=14,be=0,Ke=0,Ce="none",He="none",je=null,gt=!1,Xe=!1,Re=!1,Ye=!0,i.reset(Math.floor(Math.random()*1e5)),i.setLevel(N),o.clear(),a.reset(),s.clear(),D(0,!0,8.5);const W=Number(t.store.get(ot()))||0;t.hud.crosshair(!1),t.hud.say(`The river is rising. Save ${Kn} stalls before it reaches the bridge.${W>0?` Best so far: ${W}.`:""}`,6)},update(R,z){g+=R,G=Math.max(0,G-R),F=Math.max(0,F-R*2.5),ee+=R;const W=qa(g/f.floodSeconds);N=at(g),S-=z.look.x,E=Math.max(.08,Math.min(1.2,E-z.look.y));let I=-Math.sin(S)*z.move.y+Math.cos(S)*z.move.x,Z=-Math.cos(S)*z.move.y-Math.sin(S)*z.move.x;const Q=Math.hypot(I,Z);Q>1&&(I/=Q,Z/=Q);const{stall:U,cranking:q}=Te(z,R);q&&(I*=.1,Z*=.1);const ne=Et(),oe=N-(ne+B);let ve=Pf*(j==="sandbag"?Ag:1);oe>0&&B<.05&&(ve*=1-Math.min(.55,oe*.5)),Y<Xa?(J+=R,J>=xR&&(J=0,Y+=1,l.play("ready"))):J=0;const ue=j==="sandbag";if((z.pressed("dash")||z.pressed("jump"))&&ue&&(l.play("empty"),gt||(gt=!0,t.hud.say("Too heavy to dash or jump with a sandbag.",2.5))),z.pressed("dash")&&!ue&&Y>0&&H<=0&&(Y-=1,H=_R,Q>.2?d.set(I,0,Z).normalize():d.set(Math.sin(x),0,Math.cos(x)),G=Math.max(G,.3),l.play("dash")),z.pressed("jump")&&!ue&&B<=.001&&(O=SR,l.play("jump")),(B>0||O>0)&&(O-=yR*R,B+=O*R,B<=0&&(B=0,O=0,l.play(N>ne?"splash":"land"))),H>0){H-=R,h.copy(d).multiplyScalar(vR*(oe>.3?.7:1));for(let Ve=0;Ve<2;Ve+=1)s.emit({x:c.x+(Math.random()-.5)*.5,y:ne+B+.3+Math.random(),z:c.z+(Math.random()-.5)*.5,vx:0,vy:.3,vz:0,life:.4,size:.22,r:1.4,g:1.1,b:.3})}else{const Ve=Math.min(1,R*(B>0?4:12));h.x+=(I*ve-h.x)*Ve,h.z+=(Z*ve-h.z)*Ve}oe>.6&&B<.05&&(h.z+=(oe-.6)*1.2*R);const Me=c.x,Oe=c.z;r.move(Me,Oe,Me+h.x*R,Oe+h.z*R,gR,_),c.x=_.x,c.z=_.z;const _e=Math.hypot(c.x-Me,c.z-Oe),ke=_e/Math.max(R,1e-4);if(ke>.4&&!q){let Ve=Math.atan2(h.x,h.z)-x;for(;Ve>Math.PI;)Ve-=Math.PI*2;for(;Ve<-Math.PI;)Ve+=Math.PI*2;x+=Ve*Math.min(1,R*12)}else q&&U&&(x=Math.atan2(U.x-c.x,U.z-c.z));B<=0&&(Ke+=_e,Ke>1.5&&(Ke=0,l.play(oe>.15?"wade":"step"))),oe>.8?(P=Math.max(0,P-(oe-.8)*.16*R),Xe||(Xe=!0,t.hud.say("The water is too deep here. Get to higher ground.",4))):oe<.1&&ee>5&&(P=Math.min(1,P+.012*R));for(const Ve of i.stalls)Ve.saved||Ve.lost||N<Ve.floor+.45||(Ve.lost=!0,te+=1,l.play("lost"),t.hud.say(`The ${Ve.name} went under.`,3.5));for(const Ve of i.lanterns)!Ve.held&&!Ve.gone&&Ve.z>26.2&&(Ve.gone=!0);Be(R,W),o.update(R,y,N,{x:c.x,z:c.z,feet:ne+B,ground:ne,vx:h.x,vz:h.z},f.damage,It),b=Math.max(b,ge/Kn),D(R,!1,8.5),T(R,Math.min(1,ke/Pf),q,W,!0);const Pe=t.hud,Je=Dt(),At=Math.max(0,_n-N);Pe.objective(`Save ${Kn} stalls before the bridge floods: ${ge} of ${Kn}`),Pe.meter("health","Strength",P),Pe.meter("bridge","Bridge clear",qa(At/(_n-Ya))),Pe.counter("saved","Saved",`${ge} / ${Kn}`),Pe.counter("dry","Still dry",String(Je)),Pe.counter("carry","Carrying",j==="sandbag"?"Sandbag":j==="lantern"?"Lantern":"Nothing"),Pe.counter("dash","Dash",String(Y)),Pe.counter("score","Score",String(Math.floor(L)));const Mn=[],Wn=j==="sandbag"?"sandbag":j==="lantern"?"lantern":"";for(const Ve of i.stalls){if(Ve.saved||Ve.lost||Wn!==""&&Ve.kind!==Wn)continue;const tt=Ve.kind==="awning"?"rgba(255, 211, 106, 0.95)":Ve.kind==="sandbag"?"rgba(222, 196, 140, 0.95)":"rgba(255, 128, 96, 0.95)";Mn.push({x:Ve.x,y:Ve.floor+3.4,z:Ve.z,color:tt,urgent:Wn!==""||N>Ve.floor-.6,label:Ve.kind==="awning"?"Awning":Ve.kind==="sandbag"?"Sandbags":"Lanterns"})}if(j==="none"){if(i.stalls.some(tt=>tt.kind==="sandbag"&&!tt.saved&&!tt.lost))for(const tt of i.depots)Math.hypot(tt.x-c.x,tt.z-c.z)<26&&Mn.push({x:tt.x,y:tt.terraceY+2.4,z:tt.z,color:"rgba(120, 175, 255, 0.95)",label:"Depot"});for(const tt of i.lanterns)!tt.gone&&!tt.held&&Math.hypot(tt.x-c.x,tt.z-c.z)<16&&Mn.push({x:tt.x,y:tt.y+1,z:tt.z,color:"rgba(255, 170, 120, 0.9)",label:"Lantern"})}const nn=Ce==="crank"&&U&&U.crank>0?{x:U.x,y:U.floor+3,z:U.z+.5,progress:U.crank}:null;uR(Pe.canvas,Pe.layout(),{camera:n,markers:Mn,playerX:c.x,playerZ:c.z,health:P,hurt:F,channel:nn,reducedMotion:t.reducedMotion,time:y}),!Re&&(P<=0?St("The flood took you",oe>.8?"The water was too deep and too strong, and it pulled you under.":"The storm knocked you down one time too many."):N>=_n?St("The bridge went under",`The river reached the bridge deck with ${ge} of ${Kn} stalls saved.`):ge+Je<Kn&&St("Too many stalls went under",`Only ${ge+Je} stalls could still be saved, and the market needed ${Kn}.`))},idle(R){S+=R*(Ye?.08:.05),Ye||(E=.5),F=Math.max(0,F-R*2.5),h.set(0,0,0),H=0,D(R,!1,Ye?9:15),T(R,0,!1,Ye?qa(g/f.floodSeconds):.25,!1),lR(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(L)),progress:b,health:P,stats:{moveSpeed:Pf*(j==="sandbag"?Ag:1),carryCapacity:1,dashCharges:Y,maxDash:Xa,hitDamage:f.damage,stallsSaved:ge,stallsNeeded:Kn,waterLevel:Math.round(N*100)/100,bridgeClearance:Math.round(Math.max(0,_n-N)*100)/100}}}};return E=.5,D(0,!0,15),le}const ER={title:"Monsoon",tagline:"Save the night market before the river takes the bridge.",briefing:"The monsoon has broken over the hillside market and the river is climbing the street. Raise awnings, stack sandbags and gather the lanterns the wind tore loose. Every stall you save drops a stair through the wall above it. Save eight before the water reaches the bridge deck.",theme:{accent:"#ffb347",ink:"#f1ece2",surface:"#0b1320"},actions:{use:"Work",dash:"Dash",jump:"Jump"},options:[{id:"difficulty",label:"Storm",choices:[{id:"standard",label:"Monsoon"},{id:"calm",label:"Light rain"},{id:"deluge",label:"Deluge"}]}],setup:MR},wR=["primary","secondary","jump","dash","use"],Rg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Cg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Xl={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},TR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},If=56,AR=.16;class bR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,l=Math.min(o,If);this.stickVector={x:s/o*(l/If),y:-a/o*(l/If)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/o*l,dy:a/o*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,m;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const _ of n)Xl[_]&&o.add(Xl[_]);for(const _ of this.tapped)Xl[_]&&o.add(Xl[_]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const _ of l){if(!_||!_.connected)continue;const M=E=>Math.abs(_.axes[E]??0)>AR?_.axes[E]:0,v=M(0),f=M(1),p=M(2),x=M(3);let S=v!==0||f!==0||p!==0||x!==0;i+=v,r-=f,s+=p*2.6*e,a-=x*1.8*e;for(const[E,w]of Object.entries(TR))(d=_.buttons[Number(E)])!=null&&d.pressed&&(o.add(w),S=!0);(m=_.buttons[9])!=null&&m.pressed&&(u=!0),S&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:a*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const RR=[],Nf={items:RR},Pg=Nf==null?void 0:Nf.items,$p=(Array.isArray(Pg)?Pg:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),CR=new Set($p.map(t=>t.id)),Lg=$p.some(t=>t.kind==="coin"),Yl={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},PR={low:1,medium:1.5,high:2},LR={low:1e6,medium:16e5,high:16e5},wh=new Set,Tn=t=>(t&&wh.size<4e3&&wh.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...wh],writable:!1,configurable:!1});function Ee(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function DR(t,e){var Q;await pS();let n={...Yl},i={},r=0;try{const U=JSON.parse(hn.loadSaved()||"{}");if(U&&typeof U=="object"){const q=U.settings||{};n={volume:typeof q.volume=="number"?Math.min(1,Math.max(0,q.volume)):Yl.volume,sensitivity:typeof q.sensitivity=="number"?Math.min(3,Math.max(.2,q.sensitivity)):Yl.sensitivity,invertY:q.invertY===!0,quality:["low","medium","high"].includes(q.quality)?q.quality:Yl.quality,reducedMotion:typeof q.reducedMotion=="boolean"?q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},U.store&&typeof U.store=="object"&&(i=U.store),typeof U.best=="number"&&Number.isFinite(U.best)&&(r=Math.max(0,Math.floor(U.best)))}}catch{}const s=()=>hn.save(JSON.stringify({settings:n,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),l=a.has("still"),u=Ee("canvas",{id:"toki-view",tabindex:0}),c=Ee("canvas",{id:"toki-hud-canvas"}),h=Ee("div",{class:"toki-objective"}),d=Ee("div",{class:"toki-meters"}),m=Ee("div",{class:"toki-counters"}),_=Ee("div",{class:"toki-say",role:"status"}),M=Ee("div",{class:"toki-crosshair",hidden:!0}),v=Ee("div",{class:"toki-say-room"},[_]),f=Ee("div",{id:"toki-hud"},[h,d,m,v,M]),p=Ee("div",{class:"toki-safe"}),x=Ee("div",{class:"toki-stick",hidden:!0},[Ee("div",{class:"toki-knob"})]),S=Ee("div",{class:"toki-touch-buttons",hidden:!0}),E=Ee("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ct()}),w=Ee("div",{id:"toki-screen",hidden:!0}),g=Ee("div",{id:"toki-shell"},[u,c,f,x,S,E,w,p]);g.style.setProperty("--accent",t.theme.accent),g.style.setProperty("--ink",t.theme.ink),g.style.setProperty("--surface",t.theme.surface),e.replaceChildren(g),document.title=t.title;const y=new Nb({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});y.shadowMap.enabled=n.quality!=="low",y.shadowMap.type=$_,y.toneMapping=xc,y.info.autoReset=!1;let L=1,b=0,P=!1;const N=()=>{const U=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),q=Math.sqrt(LR[n.quality]/U),ne=Math.min(window.devicePixelRatio||1,PR[n.quality],q)*L;Math.abs(ne-y.getPixelRatio())>.01&&y.setPixelRatio(ne)};N();const G=new AudioContext,F=G.createGain(),ee=G.createAnalyser();ee.fftSize=512,F.gain.value=n.volume,F.connect(ee),ee.connect(G.destination);const B=new Float32Array(ee.fftSize);let O=0;const Y=new Map,H=new Map;let J=0,j=null,ce=!1;const ge=[],te=()=>{const U=g.getBoundingClientRect(),q=e.clientWidth||1,ne=e.clientHeight||1,oe=Xn=>{const zi=Xn.getBoundingClientRect();return zi.width<1||zi.height<1?null:Object.freeze({left:Math.floor(zi.left-U.left),top:Math.floor(zi.top-U.top),right:Math.ceil(zi.right-U.left),bottom:Math.ceil(zi.bottom-U.top)})},ve=window.getComputedStyle(p),ue=Xn=>Math.max(0,Math.round(parseFloat(Xn)||0)),Me=Object.freeze({top:ue(ve.paddingTop),right:ue(ve.paddingRight),bottom:ue(ve.paddingBottom),left:ue(ve.paddingLeft)}),Oe=window.getComputedStyle(g).getPropertyValue("--toki-shape").trim(),_e=oe(h),ke=oe(d),Pe=oe(m),Je=oe(v),At=oe(S),Mn=oe(E);let Wn=Me.left,nn=Me.top,Ve=q-Me.right,tt=ne-Me.bottom;for(const Xn of[_e,Mn,Pe,ke,Je])Xn&&(Xn.top+Xn.bottom<ne?nn=Math.max(nn,Xn.bottom):tt=Math.min(tt,Xn.top));return At&&At.top<tt&&At.bottom>nn&&((At.left-Wn)*(tt-nn)>=(Ve-Wn)*(At.top-nn)?Ve=Math.min(Ve,At.left):tt=At.top),Ve=Math.max(Wn,Ve),tt=Math.max(nn,tt),Object.freeze({width:q,height:ne,shape:Oe==="upright"||Oe==="short"?Oe:"wide",touch:!E.hidden,inset:Me,objective:_e,meters:ke,counters:Pe,say:Je,actions:At,pause:Mn,free:Object.freeze({left:Wn,top:nn,right:Ve,bottom:tt})})},fe={layout(){return j??(j=te())},onLayout(U){typeof U=="function"&&ge.length<8&&ge.push(U)},objective(U){h.textContent!==U&&(j=null),h.textContent=Tn(U),h.hidden=!U},meter(U,q,ne){let oe=Y.get(U);if(ne===null){oe==null||oe.row.remove(),Y.delete(U),j=null;return}if(!oe){j=null;const ve=Ee("div",{class:"toki-meter-fill"}),ue=Ee("div",{class:"toki-meter"},[Ee("span",{text:Tn(q)}),Ee("div",{class:"toki-meter-track"},[ve])]);d.append(ue),oe={row:ue,fill:ve},Y.set(U,oe)}oe.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ne))*100)}%`},counter(U,q,ne){let oe=H.get(U);if(ne===null){oe==null||oe.row.remove(),H.delete(U),j=null;return}if(!oe){j=null;const ve=Ee("strong"),ue=Ee("div",{class:"toki-counter"},[Ee("span",{text:Tn(q)}),ve]);m.append(ue),oe={row:ue,value:ve},H.set(U,oe)}oe.value.textContent!==ne&&((oe.value.textContent||"").length!==ne.length&&(j=null),oe.value.textContent=Tn(ne))},say(U,q=4){_.textContent=Tn(U),_.hidden=!U,j=null,window.clearTimeout(J),U&&(J=window.setTimeout(()=>{_.hidden=!0,j=null},q*1e3))},crosshair(U){M.hidden=!U},canvas:c},de=()=>{var U;fe.objective("");for(const q of[...Y.keys()])fe.meter(q,"",null);for(const q of[...H.keys()])fe.counter(q,"",null);fe.say(""),fe.crosshair(!1),(U=c.getContext("2d"))==null||U.clearRect(0,0,c.width,c.height)};let he=o?"preview":"title",me=!1,be={title:"",reason:"",results:[],newBest:!1};const Ke=(U,q)=>typeof U=="string"||typeof U=="number"?String(U).replace(/\s+/g," ").trim().slice(0,q):"",Re={renderer:y,audio:{ctx:G,out:F},hud:fe,owns:U=>CR.has(U)&&hn.owns(U),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(U,q){const ne=document.createElement("canvas");return ne.width=Math.max(1,Math.min(4096,Math.floor(U))),ne.height=Math.max(1,Math.min(4096,Math.floor(q))),ne},end(U){if(he!=="playing")return;he="ended",me=!!(U!=null&&U.won),Ce.releaseAll(),gt();const q=Math.max(0,Math.floor(Xe.snapshot().score||0)),ne=(Array.isArray(U==null?void 0:U.results)?U.results:[]).slice(0,6).map(ve=>({label:Ke(ve==null?void 0:ve.label,24),value:Ke(ve==null?void 0:ve.value,24)})).filter(ve=>ve.label&&ve.value),oe=q>r;oe&&(r=q,s()),be={title:Ke(U==null?void 0:U.title,40),reason:Ke(U==null?void 0:U.reason,160),results:ne,newBest:oe},hn.gameOver(q,me),V("ended")},store:{get:U=>i[U],set(U,q){U.length>32||Object.keys(i).length>=16&&!(U in i)||(i[U]=typeof q=="string"?q.slice(0,120):q,s())}}};if(o){const U=(a.get("preview")||"").split(",").filter(Boolean);hn.setOwnedForPreview(U),f.hidden=!0;const q=new mx;q.background=new Ge(1645345),q.add(new bx(14673663,2105898,1.1));const ne=new xh(16777215,2.4);ne.position.set(3,5,4),ne.castShadow=!0,q.add(ne);const oe=new xh(10467327,1.2);oe.position.set(-4,2,-3),q.add(oe);const ve=new ze(new zp(1.6,48),new dt({color:2369070,roughness:.9}));ve.rotation.x=-Math.PI/2,ve.receiveShadow=!0,q.add(ve);const ue=t.preview?t.preview(Re,U):new on,Me=new Hr().setFromObject(ue),Oe=Me.getSize(new K),_e=Me.getCenter(new K),ke=1.5/Math.max(Oe.x,Oe.y,Oe.z,.001),Pe=new on;ue.position.sub(_e),Pe.add(ue),Pe.scale.setScalar(ke),Pe.position.y=Oe.y*ke/2+.02,q.add(Pe);const Je=new Qn(38,1,.1,50);Je.position.set(2.1,1.5,2.6),Je.lookAt(0,.7,0);const At=()=>{const nn=e.clientWidth||1,Ve=e.clientHeight||1;y.setSize(nn,Ve,!1),Je.aspect=nn/Ve,Je.updateProjectionMatrix()};new ResizeObserver(At).observe(e),At();let Mn=0;const Wn=nn=>{l||(Pe.rotation.y=nn*6e-4),y.info.reset(),y.render(q,Je),Mn+=1,hn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Mn,runSeconds:0,fps:0,triangles:y.info.render.triangles,drawCalls:y.info.render.calls,shadows:!0,audioPeak:0,camera:[Je.position.x,Je.position.y,Je.position.z],yaw:0,pitch:0,device:"keyboard"}),Mn===3&&hn.ready(),window.requestAnimationFrame(Wn)};window.requestAnimationFrame(Wn);return}const Ye=wR.filter(U=>typeof t.actions[U]=="string"),Ce=new bR({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{he==="playing"?Ct():he==="paused"&&Ze==="pause"&&It()},onTouch:()=>{ct=!0,xe()},onStick:U=>{x.hidden=!U,U&&(x.style.left=`${U.x}px`,x.style.top=`${U.y}px`,x.firstElementChild.style.transform=`translate(${U.dx}px, ${U.dy}px)`)}});for(const U of Ye){const q=Ee("button",{type:"button",class:`toki-touch toki-touch-${U}`,text:Tn(t.actions[U])}),ne=oe=>ve=>{ve.preventDefault(),Ce.setTouchAction(U,oe)};q.addEventListener("pointerdown",ne(!0));for(const oe of["pointerup","pointercancel","pointerleave"])q.addEventListener(oe,ne(!1));S.append(q)}let He=!1;const je=()=>{var U;if(Ce.device==="keyboard")try{const q=u.requestPointerLock();(U=q==null?void 0:q.catch)==null||U.call(q,()=>{})}catch{}},gt=()=>{document.pointerLockElement&&document.exitPointerLock(),He=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?He=!0:He&&he==="playing"&&(He=!1,Ct())}),document.addEventListener("visibilitychange",()=>{document.hidden&&he==="playing"&&Ct()}),u.addEventListener("pointerdown",U=>{window.focus(),he==="playing"&&U.pointerType==="mouse"&&je()});const Xe=t.setup(Re),at={};for(const U of t.options||[])at[U.id]=((Q=U.choices[0])==null?void 0:Q.id)??"";let Et=0,ot=0;const Dt=()=>{de(),Ce.releaseAll(),Xe.start({...at}),Et=0,ot=0,O=0,he="playing",V(null),G.resume(),hn.gameplayStart(),je(),P=!1,b=0},Ct=()=>{he==="playing"&&(he="paused",Ce.releaseAll(),gt(),G.suspend(),V("pause"))},It=()=>{he==="paused"&&(he="playing",V(null),G.resume(),je())},$=()=>{de(),he="title",G.resume(),V("title")};hn.onPause(()=>Ct()),hn.onContinue(()=>{he!=="ended"||me||!Lg||!Xe.resume||(Ce.releaseAll(),Xe.resume(),he="playing",V(null),G.resume())}),window.addEventListener("keydown",U=>{U.code!=="Enter"||U.repeat||Ze!=="title"&&Ze!=="ended"&&Ze!=="pause"||(U.preventDefault(),Ze==="pause"?It():Dt())});const St=U=>{var q;U&&(window.parent===window||(q=navigator.userActivation)!=null&&q.hasBeenActive)&&U.focus({preventScroll:!0})};let Ze=null,ct=!1;function xe(){const U=ct&&Ze===null;S.hidden===U&&(j=null,ce=!0),S.hidden=!U,E.hidden=!U}let ft="title";const Te=(U,q,ne,oe=!1)=>Ee("button",{id:U,type:"button",class:oe?"toki-button toki-primary":"toki-button",text:q,onclick:ne}),Be=(U,q,ne,oe)=>Ee("div",{class:"toki-field"},[Ee("span",{class:"toki-label",text:U}),Ee("div",{class:"toki-segmented",role:"group","aria-label":U},q.map(ve=>Ee("button",{type:"button",class:"toki-segment","aria-pressed":String(ne()===ve.id),text:ve.label,onclick:()=>{oe(ve.id),V(Ze)}})))]),D=(U,q,ne,oe,ve,ue)=>{const Me=Ee("input",{type:"range",min:q,max:ne,step:oe,value:ve,"aria-label":U,oninput:()=>{ue(Number(Me.value)),s()}});return Ee("label",{class:"toki-field"},[Ee("span",{class:"toki-label",text:U}),Me])},T=(U,q,ne)=>{const oe=Ee("input",{type:"checkbox","aria-label":U,oninput:()=>{ne(oe.checked),s()}});return oe.checked=q,Ee("label",{class:"toki-field toki-toggle"},[Ee("span",{class:"toki-label",text:U}),oe])},C=()=>$p.length>0&&hn.hasStore()?Te("toki-store","Store",()=>hn.openStore()):null;function V(U){if(Ze=U,xe(),w.hidden=U===null,w.dataset.screen=U??"",f.hidden=he!=="playing"&&he!=="paused",j=null,U===null){w.replaceChildren(),St(u);return}let q;if(U==="title")q=Ee("div",{class:"toki-panel toki-title"},[Ee("h1",{text:Tn(t.title)}),Ee("p",{class:"toki-tagline",text:Tn(t.tagline)}),Ee("p",{class:"toki-briefing",text:Tn(t.briefing)}),...(t.options||[]).map(ne=>Be(Tn(ne.label),ne.choices.map(oe=>({id:oe.id,label:Tn(oe.label)})),()=>at[ne.id],oe=>{at[ne.id]=oe})),Ee("div",{class:"toki-row"},[Te("toki-play","Play",Dt,!0),C(),Te("toki-settings","Settings",()=>{ft="title",V("settings")}),Te("toki-controls","Controls",()=>{ft="title",V("controls")})])]);else if(U==="pause")q=Ee("div",{class:"toki-panel"},[Ee("h2",{text:"Paused"}),Ee("div",{class:"toki-column"},[Te("toki-resume","Resume",It,!0),C(),Te("toki-settings","Settings",()=>{ft="pause",V("settings")}),Te("toki-controls","Controls",()=>{ft="pause",V("controls")}),Te("toki-restart","Restart",Dt),Te("toki-title","Quit to title",$)])]);else if(U==="ended"){const ne=Math.max(0,Math.floor(Xe.snapshot().score||0)),oe=ve=>ve.toLocaleString("en-US");q=Ee("div",{class:`toki-panel toki-ended ${me?"toki-won":"toki-lost"}`},[Ee("p",{class:"toki-tagline",text:me?"Run complete":"Run over"}),Ee("h2",{text:Tn(be.title)||(me?"You made it":"Not this time")}),be.reason?Ee("p",{class:"toki-briefing",text:Tn(be.reason)}):null,Ee("div",{class:"toki-scoreline"},[Ee("div",{class:"toki-score"},[Ee("span",{class:"toki-label",text:"Score"}),Ee("strong",{text:oe(ne)})]),Ee("div",{class:"toki-score toki-best"},[Ee("span",{class:"toki-label",text:be.newBest?"New best":"Best"}),Ee("strong",{text:oe(Math.max(r,ne))})])]),be.results.length?Ee("dl",{class:"toki-results"},be.results.flatMap(ve=>[Ee("dt",{text:Tn(ve.label)}),Ee("dd",{text:Tn(ve.value)})])):null,Ee("div",{class:"toki-row"},[Te("toki-again","Play again",Dt,!0),!me&&Lg&&Xe.resume&&hn.hasContinue()?Te("toki-continue","Continue",()=>hn.offerContinue()):null,C(),Te("toki-title","Title",$)])])}else if(U==="settings")q=Ee("div",{class:"toki-panel"},[Ee("h2",{text:"Settings"}),D("Volume",0,1,.05,n.volume,ne=>{n.volume=ne,F.gain.value=ne}),D("Look sensitivity",.2,3,.1,n.sensitivity,ne=>{n.sensitivity=ne}),T("Invert look up and down",n.invertY,ne=>{n.invertY=ne}),Be("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,ne=>{n.quality=ne,y.shadowMap.enabled=ne!=="low",L=1,P=!1,b=0,N(),s()}),T("Reduce motion",n.reducedMotion,ne=>{n.reducedMotion=ne}),Ee("div",{class:"toki-row"},[Te("toki-back","Back",()=>V(ft),!0)])]);else{const ne=[["Move",Rg[0][1],"Left stick"],["Look",Rg[1][1],"Right stick"],...Ye.map(oe=>[t.actions[oe],Cg[oe].keyboard,Cg[oe].controller]),["Pause","Esc or P","Start"]];q=Ee("div",{class:"toki-panel"},[Ee("h2",{text:"Controls"}),Ee("table",{class:"toki-table"},[Ee("thead",{},[Ee("tr",{},[Ee("th",{text:""}),Ee("th",{text:"Keyboard and mouse"}),Ee("th",{text:"Controller"})])]),Ee("tbody",{},ne.map(([oe,ve,ue])=>Ee("tr",{},[Ee("th",{text:oe}),Ee("td",{text:ve}),Ee("td",{text:ue})])))]),Ee("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ee("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ee("div",{class:"toki-row"},[Te("toki-back","Back",()=>V(ft),!0)])])}w.replaceChildren(q),w.scrollTop=0,St(q.querySelector(".toki-primary"))}const k=()=>{var ne;const U=e.clientWidth||1,q=e.clientHeight||1;N(),y.setSize(U,q,!1),Xe.camera.aspect=U/q,Xe.camera.updateProjectionMatrix(),c.width=U,c.height=q,j=null,ce=!0,(ne=Xe.resize)==null||ne.call(Xe,U,q)};new ResizeObserver(k).observe(e),k();const se=new K,le=new K,R=[];let z=performance.now(),W=0,I=0;const Z=U=>{var _e;const q=(U-z)/1e3;z=U;const ne=Math.min(Math.max(q,0),1/20);if(I+=1,ce){ce=!1;const ke=fe.layout();for(const Pe of ge)Pe(ke)}he==="playing"?(Ce.beginFrame(ne),Xe.update(ne,Ce),Et+=1,ot+=ne):(he==="title"||he==="ended")&&((_e=Xe.idle)==null||_e.call(Xe,ne)),y.info.reset(),Xe.render?Xe.render(y):y.render(Xe.scene,Xe.camera);const oe=q>.25;he!=="paused"&&!oe&&(R.push(q),R.length>90&&R.shift());const ve=R.reduce((ke,Pe)=>ke+Pe,0)/Math.max(1,R.length),ue=ve>0?1/ve:0;if(I%6===0&&G.state==="running"){ee.getFloatTimeDomainData(B);let ke=0;for(let Pe=0;Pe<B.length;Pe+=1)ke+=B[Pe]*B[Pe];O=Math.max(O,Math.sqrt(ke/B.length))}if(oe)W=0;else if(he!=="paused"&&R.length>=45&&!P){if(b>0)ue<b*1.1&&(P=!0,L=1,N(),R.length=0),b=0,W=0;else if(W=ue<50?W+q:0,W>1.5&&L>.5){const ke=L===1;ke&&(b=ue),L=Math.max(.5,L*(ke?.7:.85)),N(),W=0,R.length=0}}const Me=Xe.snapshot();Xe.camera.getWorldPosition(le),Xe.camera.getWorldDirection(se);const Oe={phase:he,score:Math.max(0,Math.floor(Me.score||0)),progress:Math.min(1,Math.max(0,Me.progress||0)),health:Math.min(1,Math.max(0,Me.health??1)),stats:Me.stats||{},tick:Et,runSeconds:ot,fps:ue,triangles:y.info.render.triangles,drawCalls:y.info.render.calls,shadows:y.shadowMap.enabled,audioPeak:O,camera:[le.x,le.y,le.z],yaw:Math.atan2(se.x,se.z),pitch:Math.asin(Math.max(-1,Math.min(1,se.y))),device:Ce.device};hn.report(Oe),I===2&&hn.ready(),window.requestAnimationFrame(Z)};V("title"),window.requestAnimationFrame(Z)}function IR(){const t=no.useRef(null),e=no.useRef(!1);return no.useEffect(()=>{e.current||!t.current||(e.current=!0,DR(ER,t.current))},[]),Vg.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}q_(document.getElementById("root")).render(Vg.jsx(IR,{}));
