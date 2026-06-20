(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(l){if(l.ep)return;l.ep=!0;const i=n(l);fetch(l.href,i)}})();function oc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Ka={exports:{}},el={},Ya={exports:{}},T={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yn=Symbol.for("react.element"),ac=Symbol.for("react.portal"),sc=Symbol.for("react.fragment"),uc=Symbol.for("react.strict_mode"),cc=Symbol.for("react.profiler"),dc=Symbol.for("react.provider"),fc=Symbol.for("react.context"),pc=Symbol.for("react.forward_ref"),mc=Symbol.for("react.suspense"),hc=Symbol.for("react.memo"),gc=Symbol.for("react.lazy"),bo=Symbol.iterator;function vc(e){return e===null||typeof e!="object"?null:(e=bo&&e[bo]||e["@@iterator"],typeof e=="function"?e:null)}var Ga={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Xa=Object.assign,Za={};function ln(e,t,n){this.props=e,this.context=t,this.refs=Za,this.updater=n||Ga}ln.prototype.isReactComponent={};ln.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};ln.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ja(){}Ja.prototype=ln.prototype;function Fi(e,t,n){this.props=e,this.context=t,this.refs=Za,this.updater=n||Ga}var Ai=Fi.prototype=new Ja;Ai.constructor=Fi;Xa(Ai,ln.prototype);Ai.isPureReactComponent=!0;var Oo=Array.isArray,qa=Object.prototype.hasOwnProperty,Ui={current:null},es={key:!0,ref:!0,__self:!0,__source:!0};function ts(e,t,n){var r,l={},i=null,o=null;if(t!=null)for(r in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(i=""+t.key),t)qa.call(t,r)&&!es.hasOwnProperty(r)&&(l[r]=t[r]);var s=arguments.length-2;if(s===1)l.children=n;else if(1<s){for(var u=Array(s),d=0;d<s;d++)u[d]=arguments[d+2];l.children=u}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)l[r]===void 0&&(l[r]=s[r]);return{$$typeof:Yn,type:e,key:i,ref:o,props:l,_owner:Ui.current}}function xc(e,t){return{$$typeof:Yn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function $i(e){return typeof e=="object"&&e!==null&&e.$$typeof===Yn}function yc(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Mo=/\/+/g;function yl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?yc(""+e.key):t.toString(36)}function xr(e,t,n,r,l){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Yn:case ac:o=!0}}if(o)return o=e,l=l(o),e=r===""?"."+yl(o,0):r,Oo(l)?(n="",e!=null&&(n=e.replace(Mo,"$&/")+"/"),xr(l,t,n,"",function(d){return d})):l!=null&&($i(l)&&(l=xc(l,n+(!l.key||o&&o.key===l.key?"":(""+l.key).replace(Mo,"$&/")+"/")+e)),t.push(l)),1;if(o=0,r=r===""?".":r+":",Oo(e))for(var s=0;s<e.length;s++){i=e[s];var u=r+yl(i,s);o+=xr(i,t,n,u,l)}else if(u=vc(e),typeof u=="function")for(e=u.call(e),s=0;!(i=e.next()).done;)i=i.value,u=r+yl(i,s++),o+=xr(i,t,n,u,l);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function tr(e,t,n){if(e==null)return e;var r=[],l=0;return xr(e,r,"","",function(i){return t.call(n,i,l++)}),r}function _c(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var se={current:null},yr={transition:null},wc={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:yr,ReactCurrentOwner:Ui};function ns(){throw Error("act(...) is not supported in production builds of React.")}T.Children={map:tr,forEach:function(e,t,n){tr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return tr(e,function(){t++}),t},toArray:function(e){return tr(e,function(t){return t})||[]},only:function(e){if(!$i(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};T.Component=ln;T.Fragment=sc;T.Profiler=cc;T.PureComponent=Fi;T.StrictMode=uc;T.Suspense=mc;T.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=wc;T.act=ns;T.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Xa({},e.props),l=e.key,i=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,o=Ui.current),t.key!==void 0&&(l=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(u in t)qa.call(t,u)&&!es.hasOwnProperty(u)&&(r[u]=t[u]===void 0&&s!==void 0?s[u]:t[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){s=Array(u);for(var d=0;d<u;d++)s[d]=arguments[d+2];r.children=s}return{$$typeof:Yn,type:e.type,key:l,ref:i,props:r,_owner:o}};T.createContext=function(e){return e={$$typeof:fc,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:dc,_context:e},e.Consumer=e};T.createElement=ts;T.createFactory=function(e){var t=ts.bind(null,e);return t.type=e,t};T.createRef=function(){return{current:null}};T.forwardRef=function(e){return{$$typeof:pc,render:e}};T.isValidElement=$i;T.lazy=function(e){return{$$typeof:gc,_payload:{_status:-1,_result:e},_init:_c}};T.memo=function(e,t){return{$$typeof:hc,type:e,compare:t===void 0?null:t}};T.startTransition=function(e){var t=yr.transition;yr.transition={};try{e()}finally{yr.transition=t}};T.unstable_act=ns;T.useCallback=function(e,t){return se.current.useCallback(e,t)};T.useContext=function(e){return se.current.useContext(e)};T.useDebugValue=function(){};T.useDeferredValue=function(e){return se.current.useDeferredValue(e)};T.useEffect=function(e,t){return se.current.useEffect(e,t)};T.useId=function(){return se.current.useId()};T.useImperativeHandle=function(e,t,n){return se.current.useImperativeHandle(e,t,n)};T.useInsertionEffect=function(e,t){return se.current.useInsertionEffect(e,t)};T.useLayoutEffect=function(e,t){return se.current.useLayoutEffect(e,t)};T.useMemo=function(e,t){return se.current.useMemo(e,t)};T.useReducer=function(e,t,n){return se.current.useReducer(e,t,n)};T.useRef=function(e){return se.current.useRef(e)};T.useState=function(e){return se.current.useState(e)};T.useSyncExternalStore=function(e,t,n){return se.current.useSyncExternalStore(e,t,n)};T.useTransition=function(){return se.current.useTransition()};T.version="18.3.1";Ya.exports=T;var F=Ya.exports;const kc=oc(F);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jc=F,Sc=Symbol.for("react.element"),Nc=Symbol.for("react.fragment"),Ec=Object.prototype.hasOwnProperty,Cc=jc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,zc={key:!0,ref:!0,__self:!0,__source:!0};function rs(e,t,n){var r,l={},i=null,o=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(o=t.ref);for(r in t)Ec.call(t,r)&&!zc.hasOwnProperty(r)&&(l[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)l[r]===void 0&&(l[r]=t[r]);return{$$typeof:Sc,type:e,key:i,ref:o,props:l,_owner:Cc.current}}el.Fragment=Nc;el.jsx=rs;el.jsxs=rs;Ka.exports=el;var a=Ka.exports,Wl={},ls={exports:{}},ye={},is={exports:{}},os={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(S,z){var P=S.length;S.push(z);e:for(;0<P;){var W=P-1>>>1,X=S[W];if(0<l(X,z))S[W]=z,S[P]=X,P=W;else break e}}function n(S){return S.length===0?null:S[0]}function r(S){if(S.length===0)return null;var z=S[0],P=S.pop();if(P!==z){S[0]=P;e:for(var W=0,X=S.length,qn=X>>>1;W<qn;){var gt=2*(W+1)-1,xl=S[gt],vt=gt+1,er=S[vt];if(0>l(xl,P))vt<X&&0>l(er,xl)?(S[W]=er,S[vt]=P,W=vt):(S[W]=xl,S[gt]=P,W=gt);else if(vt<X&&0>l(er,P))S[W]=er,S[vt]=P,W=vt;else break e}}return z}function l(S,z){var P=S.sortIndex-z.sortIndex;return P!==0?P:S.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var u=[],d=[],m=1,g=null,h=3,y=!1,_=!1,w=!1,D=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function p(S){for(var z=n(d);z!==null;){if(z.callback===null)r(d);else if(z.startTime<=S)r(d),z.sortIndex=z.expirationTime,t(u,z);else break;z=n(d)}}function v(S){if(w=!1,p(S),!_)if(n(u)!==null)_=!0,gl(j);else{var z=n(d);z!==null&&vl(v,z.startTime-S)}}function j(S,z){_=!1,w&&(w=!1,f(C),C=-1),y=!0;var P=h;try{for(p(z),g=n(u);g!==null&&(!(g.expirationTime>z)||S&&!Ce());){var W=g.callback;if(typeof W=="function"){g.callback=null,h=g.priorityLevel;var X=W(g.expirationTime<=z);z=e.unstable_now(),typeof X=="function"?g.callback=X:g===n(u)&&r(u),p(z)}else r(u);g=n(u)}if(g!==null)var qn=!0;else{var gt=n(d);gt!==null&&vl(v,gt.startTime-z),qn=!1}return qn}finally{g=null,h=P,y=!1}}var N=!1,E=null,C=-1,H=5,L=-1;function Ce(){return!(e.unstable_now()-L<H)}function sn(){if(E!==null){var S=e.unstable_now();L=S;var z=!0;try{z=E(!0,S)}finally{z?un():(N=!1,E=null)}}else N=!1}var un;if(typeof c=="function")un=function(){c(sn)};else if(typeof MessageChannel<"u"){var Ro=new MessageChannel,ic=Ro.port2;Ro.port1.onmessage=sn,un=function(){ic.postMessage(null)}}else un=function(){D(sn,0)};function gl(S){E=S,N||(N=!0,un())}function vl(S,z){C=D(function(){S(e.unstable_now())},z)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(S){S.callback=null},e.unstable_continueExecution=function(){_||y||(_=!0,gl(j))},e.unstable_forceFrameRate=function(S){0>S||125<S?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<S?Math.floor(1e3/S):5},e.unstable_getCurrentPriorityLevel=function(){return h},e.unstable_getFirstCallbackNode=function(){return n(u)},e.unstable_next=function(S){switch(h){case 1:case 2:case 3:var z=3;break;default:z=h}var P=h;h=z;try{return S()}finally{h=P}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(S,z){switch(S){case 1:case 2:case 3:case 4:case 5:break;default:S=3}var P=h;h=S;try{return z()}finally{h=P}},e.unstable_scheduleCallback=function(S,z,P){var W=e.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?W+P:W):P=W,S){case 1:var X=-1;break;case 2:X=250;break;case 5:X=1073741823;break;case 4:X=1e4;break;default:X=5e3}return X=P+X,S={id:m++,callback:z,priorityLevel:S,startTime:P,expirationTime:X,sortIndex:-1},P>W?(S.sortIndex=P,t(d,S),n(u)===null&&S===n(d)&&(w?(f(C),C=-1):w=!0,vl(v,P-W))):(S.sortIndex=X,t(u,S),_||y||(_=!0,gl(j))),S},e.unstable_shouldYield=Ce,e.unstable_wrapCallback=function(S){var z=h;return function(){var P=h;h=z;try{return S.apply(this,arguments)}finally{h=P}}}})(os);is.exports=os;var Pc=is.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tc=F,xe=Pc;function x(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var as=new Set,Ln={};function Tt(e,t){Zt(e,t),Zt(e+"Capture",t)}function Zt(e,t){for(Ln[e]=t,e=0;e<t.length;e++)as.add(t[e])}var We=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ql=Object.prototype.hasOwnProperty,Lc=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Do={},Fo={};function Ic(e){return Ql.call(Fo,e)?!0:Ql.call(Do,e)?!1:Lc.test(e)?Fo[e]=!0:(Do[e]=!0,!1)}function Rc(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function bc(e,t,n,r){if(t===null||typeof t>"u"||Rc(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ue(e,t,n,r,l,i,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=o}var te={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){te[e]=new ue(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];te[t]=new ue(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){te[e]=new ue(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){te[e]=new ue(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){te[e]=new ue(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){te[e]=new ue(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){te[e]=new ue(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){te[e]=new ue(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){te[e]=new ue(e,5,!1,e.toLowerCase(),null,!1,!1)});var Vi=/[\-:]([a-z])/g;function Bi(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Vi,Bi);te[t]=new ue(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Vi,Bi);te[t]=new ue(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Vi,Bi);te[t]=new ue(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){te[e]=new ue(e,1,!1,e.toLowerCase(),null,!1,!1)});te.xlinkHref=new ue("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){te[e]=new ue(e,1,!1,e.toLowerCase(),null,!0,!0)});function Hi(e,t,n,r){var l=te.hasOwnProperty(t)?te[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(bc(t,n,l,r)&&(n=null),r||l===null?Ic(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Ge=Tc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,nr=Symbol.for("react.element"),Rt=Symbol.for("react.portal"),bt=Symbol.for("react.fragment"),Wi=Symbol.for("react.strict_mode"),Kl=Symbol.for("react.profiler"),ss=Symbol.for("react.provider"),us=Symbol.for("react.context"),Qi=Symbol.for("react.forward_ref"),Yl=Symbol.for("react.suspense"),Gl=Symbol.for("react.suspense_list"),Ki=Symbol.for("react.memo"),Ze=Symbol.for("react.lazy"),cs=Symbol.for("react.offscreen"),Ao=Symbol.iterator;function cn(e){return e===null||typeof e!="object"?null:(e=Ao&&e[Ao]||e["@@iterator"],typeof e=="function"?e:null)}var V=Object.assign,_l;function xn(e){if(_l===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);_l=t&&t[1]||""}return`
`+_l+e}var wl=!1;function kl(e,t){if(!e||wl)return"";wl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var r=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){r=d}e.call(t.prototype)}else{try{throw Error()}catch(d){r=d}e()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var l=d.stack.split(`
`),i=r.stack.split(`
`),o=l.length-1,s=i.length-1;1<=o&&0<=s&&l[o]!==i[s];)s--;for(;1<=o&&0<=s;o--,s--)if(l[o]!==i[s]){if(o!==1||s!==1)do if(o--,s--,0>s||l[o]!==i[s]){var u=`
`+l[o].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=o&&0<=s);break}}}finally{wl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?xn(e):""}function Oc(e){switch(e.tag){case 5:return xn(e.type);case 16:return xn("Lazy");case 13:return xn("Suspense");case 19:return xn("SuspenseList");case 0:case 2:case 15:return e=kl(e.type,!1),e;case 11:return e=kl(e.type.render,!1),e;case 1:return e=kl(e.type,!0),e;default:return""}}function Xl(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case bt:return"Fragment";case Rt:return"Portal";case Kl:return"Profiler";case Wi:return"StrictMode";case Yl:return"Suspense";case Gl:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case us:return(e.displayName||"Context")+".Consumer";case ss:return(e._context.displayName||"Context")+".Provider";case Qi:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ki:return t=e.displayName||null,t!==null?t:Xl(e.type)||"Memo";case Ze:t=e._payload,e=e._init;try{return Xl(e(t))}catch{}}return null}function Mc(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Xl(t);case 8:return t===Wi?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function dt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ds(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Dc(e){var t=ds(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function rr(e){e._valueTracker||(e._valueTracker=Dc(e))}function fs(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=ds(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Tr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Zl(e,t){var n=t.checked;return V({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Uo(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=dt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ps(e,t){t=t.checked,t!=null&&Hi(e,"checked",t,!1)}function Jl(e,t){ps(e,t);var n=dt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ql(e,t.type,n):t.hasOwnProperty("defaultValue")&&ql(e,t.type,dt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function $o(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ql(e,t,n){(t!=="number"||Tr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var yn=Array.isArray;function Wt(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+dt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function ei(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(x(91));return V({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Vo(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(x(92));if(yn(n)){if(1<n.length)throw Error(x(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:dt(n)}}function ms(e,t){var n=dt(t.value),r=dt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Bo(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function hs(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ti(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?hs(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var lr,gs=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(lr=lr||document.createElement("div"),lr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=lr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function In(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var kn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Fc=["Webkit","ms","Moz","O"];Object.keys(kn).forEach(function(e){Fc.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),kn[t]=kn[e]})});function vs(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||kn.hasOwnProperty(e)&&kn[e]?(""+t).trim():t+"px"}function xs(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=vs(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var Ac=V({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ni(e,t){if(t){if(Ac[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(x(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(x(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(x(61))}if(t.style!=null&&typeof t.style!="object")throw Error(x(62))}}function ri(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var li=null;function Yi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ii=null,Qt=null,Kt=null;function Ho(e){if(e=Zn(e)){if(typeof ii!="function")throw Error(x(280));var t=e.stateNode;t&&(t=il(t),ii(e.stateNode,e.type,t))}}function ys(e){Qt?Kt?Kt.push(e):Kt=[e]:Qt=e}function _s(){if(Qt){var e=Qt,t=Kt;if(Kt=Qt=null,Ho(e),t)for(e=0;e<t.length;e++)Ho(t[e])}}function ws(e,t){return e(t)}function ks(){}var jl=!1;function js(e,t,n){if(jl)return e(t,n);jl=!0;try{return ws(e,t,n)}finally{jl=!1,(Qt!==null||Kt!==null)&&(ks(),_s())}}function Rn(e,t){var n=e.stateNode;if(n===null)return null;var r=il(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(x(231,t,typeof n));return n}var oi=!1;if(We)try{var dn={};Object.defineProperty(dn,"passive",{get:function(){oi=!0}}),window.addEventListener("test",dn,dn),window.removeEventListener("test",dn,dn)}catch{oi=!1}function Uc(e,t,n,r,l,i,o,s,u){var d=Array.prototype.slice.call(arguments,3);try{t.apply(n,d)}catch(m){this.onError(m)}}var jn=!1,Lr=null,Ir=!1,ai=null,$c={onError:function(e){jn=!0,Lr=e}};function Vc(e,t,n,r,l,i,o,s,u){jn=!1,Lr=null,Uc.apply($c,arguments)}function Bc(e,t,n,r,l,i,o,s,u){if(Vc.apply(this,arguments),jn){if(jn){var d=Lr;jn=!1,Lr=null}else throw Error(x(198));Ir||(Ir=!0,ai=d)}}function Lt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Ss(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Wo(e){if(Lt(e)!==e)throw Error(x(188))}function Hc(e){var t=e.alternate;if(!t){if(t=Lt(e),t===null)throw Error(x(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return Wo(l),e;if(i===r)return Wo(l),t;i=i.sibling}throw Error(x(188))}if(n.return!==r.return)n=l,r=i;else{for(var o=!1,s=l.child;s;){if(s===n){o=!0,n=l,r=i;break}if(s===r){o=!0,r=l,n=i;break}s=s.sibling}if(!o){for(s=i.child;s;){if(s===n){o=!0,n=i,r=l;break}if(s===r){o=!0,r=i,n=l;break}s=s.sibling}if(!o)throw Error(x(189))}}if(n.alternate!==r)throw Error(x(190))}if(n.tag!==3)throw Error(x(188));return n.stateNode.current===n?e:t}function Ns(e){return e=Hc(e),e!==null?Es(e):null}function Es(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Es(e);if(t!==null)return t;e=e.sibling}return null}var Cs=xe.unstable_scheduleCallback,Qo=xe.unstable_cancelCallback,Wc=xe.unstable_shouldYield,Qc=xe.unstable_requestPaint,Q=xe.unstable_now,Kc=xe.unstable_getCurrentPriorityLevel,Gi=xe.unstable_ImmediatePriority,zs=xe.unstable_UserBlockingPriority,Rr=xe.unstable_NormalPriority,Yc=xe.unstable_LowPriority,Ps=xe.unstable_IdlePriority,tl=null,Fe=null;function Gc(e){if(Fe&&typeof Fe.onCommitFiberRoot=="function")try{Fe.onCommitFiberRoot(tl,e,void 0,(e.current.flags&128)===128)}catch{}}var Ie=Math.clz32?Math.clz32:Jc,Xc=Math.log,Zc=Math.LN2;function Jc(e){return e>>>=0,e===0?32:31-(Xc(e)/Zc|0)|0}var ir=64,or=4194304;function _n(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function br(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,i=e.pingedLanes,o=n&268435455;if(o!==0){var s=o&~l;s!==0?r=_n(s):(i&=o,i!==0&&(r=_n(i)))}else o=n&~l,o!==0?r=_n(o):i!==0&&(r=_n(i));if(r===0)return 0;if(t!==0&&t!==r&&!(t&l)&&(l=r&-r,i=t&-t,l>=i||l===16&&(i&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Ie(t),l=1<<n,r|=e[n],t&=~l;return r}function qc(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ed(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-Ie(i),s=1<<o,u=l[o];u===-1?(!(s&n)||s&r)&&(l[o]=qc(s,t)):u<=t&&(e.expiredLanes|=s),i&=~s}}function si(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Ts(){var e=ir;return ir<<=1,!(ir&4194240)&&(ir=64),e}function Sl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Gn(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ie(t),e[t]=n}function td(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-Ie(n),i=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~i}}function Xi(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ie(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var R=0;function Ls(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Is,Zi,Rs,bs,Os,ui=!1,ar=[],rt=null,lt=null,it=null,bn=new Map,On=new Map,qe=[],nd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ko(e,t){switch(e){case"focusin":case"focusout":rt=null;break;case"dragenter":case"dragleave":lt=null;break;case"mouseover":case"mouseout":it=null;break;case"pointerover":case"pointerout":bn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":On.delete(t.pointerId)}}function fn(e,t,n,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},t!==null&&(t=Zn(t),t!==null&&Zi(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function rd(e,t,n,r,l){switch(t){case"focusin":return rt=fn(rt,e,t,n,r,l),!0;case"dragenter":return lt=fn(lt,e,t,n,r,l),!0;case"mouseover":return it=fn(it,e,t,n,r,l),!0;case"pointerover":var i=l.pointerId;return bn.set(i,fn(bn.get(i)||null,e,t,n,r,l)),!0;case"gotpointercapture":return i=l.pointerId,On.set(i,fn(On.get(i)||null,e,t,n,r,l)),!0}return!1}function Ms(e){var t=_t(e.target);if(t!==null){var n=Lt(t);if(n!==null){if(t=n.tag,t===13){if(t=Ss(n),t!==null){e.blockedOn=t,Os(e.priority,function(){Rs(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function _r(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ci(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);li=r,n.target.dispatchEvent(r),li=null}else return t=Zn(n),t!==null&&Zi(t),e.blockedOn=n,!1;t.shift()}return!0}function Yo(e,t,n){_r(e)&&n.delete(t)}function ld(){ui=!1,rt!==null&&_r(rt)&&(rt=null),lt!==null&&_r(lt)&&(lt=null),it!==null&&_r(it)&&(it=null),bn.forEach(Yo),On.forEach(Yo)}function pn(e,t){e.blockedOn===t&&(e.blockedOn=null,ui||(ui=!0,xe.unstable_scheduleCallback(xe.unstable_NormalPriority,ld)))}function Mn(e){function t(l){return pn(l,e)}if(0<ar.length){pn(ar[0],e);for(var n=1;n<ar.length;n++){var r=ar[n];r.blockedOn===e&&(r.blockedOn=null)}}for(rt!==null&&pn(rt,e),lt!==null&&pn(lt,e),it!==null&&pn(it,e),bn.forEach(t),On.forEach(t),n=0;n<qe.length;n++)r=qe[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<qe.length&&(n=qe[0],n.blockedOn===null);)Ms(n),n.blockedOn===null&&qe.shift()}var Yt=Ge.ReactCurrentBatchConfig,Or=!0;function id(e,t,n,r){var l=R,i=Yt.transition;Yt.transition=null;try{R=1,Ji(e,t,n,r)}finally{R=l,Yt.transition=i}}function od(e,t,n,r){var l=R,i=Yt.transition;Yt.transition=null;try{R=4,Ji(e,t,n,r)}finally{R=l,Yt.transition=i}}function Ji(e,t,n,r){if(Or){var l=ci(e,t,n,r);if(l===null)bl(e,t,r,Mr,n),Ko(e,r);else if(rd(l,e,t,n,r))r.stopPropagation();else if(Ko(e,r),t&4&&-1<nd.indexOf(e)){for(;l!==null;){var i=Zn(l);if(i!==null&&Is(i),i=ci(e,t,n,r),i===null&&bl(e,t,r,Mr,n),i===l)break;l=i}l!==null&&r.stopPropagation()}else bl(e,t,r,null,n)}}var Mr=null;function ci(e,t,n,r){if(Mr=null,e=Yi(r),e=_t(e),e!==null)if(t=Lt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Ss(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Mr=e,null}function Ds(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Kc()){case Gi:return 1;case zs:return 4;case Rr:case Yc:return 16;case Ps:return 536870912;default:return 16}default:return 16}}var tt=null,qi=null,wr=null;function Fs(){if(wr)return wr;var e,t=qi,n=t.length,r,l="value"in tt?tt.value:tt.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===l[i-r];r++);return wr=l.slice(e,1<r?1-r:void 0)}function kr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function sr(){return!0}function Go(){return!1}function _e(e){function t(n,r,l,i,o){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?sr:Go,this.isPropagationStopped=Go,this}return V(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=sr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=sr)},persist:function(){},isPersistent:sr}),t}var on={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},eo=_e(on),Xn=V({},on,{view:0,detail:0}),ad=_e(Xn),Nl,El,mn,nl=V({},Xn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:to,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==mn&&(mn&&e.type==="mousemove"?(Nl=e.screenX-mn.screenX,El=e.screenY-mn.screenY):El=Nl=0,mn=e),Nl)},movementY:function(e){return"movementY"in e?e.movementY:El}}),Xo=_e(nl),sd=V({},nl,{dataTransfer:0}),ud=_e(sd),cd=V({},Xn,{relatedTarget:0}),Cl=_e(cd),dd=V({},on,{animationName:0,elapsedTime:0,pseudoElement:0}),fd=_e(dd),pd=V({},on,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),md=_e(pd),hd=V({},on,{data:0}),Zo=_e(hd),gd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=xd[e])?!!t[e]:!1}function to(){return yd}var _d=V({},Xn,{key:function(e){if(e.key){var t=gd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=kr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?vd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:to,charCode:function(e){return e.type==="keypress"?kr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?kr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),wd=_e(_d),kd=V({},nl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Jo=_e(kd),jd=V({},Xn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:to}),Sd=_e(jd),Nd=V({},on,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ed=_e(Nd),Cd=V({},nl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),zd=_e(Cd),Pd=[9,13,27,32],no=We&&"CompositionEvent"in window,Sn=null;We&&"documentMode"in document&&(Sn=document.documentMode);var Td=We&&"TextEvent"in window&&!Sn,As=We&&(!no||Sn&&8<Sn&&11>=Sn),qo=" ",ea=!1;function Us(e,t){switch(e){case"keyup":return Pd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $s(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ot=!1;function Ld(e,t){switch(e){case"compositionend":return $s(t);case"keypress":return t.which!==32?null:(ea=!0,qo);case"textInput":return e=t.data,e===qo&&ea?null:e;default:return null}}function Id(e,t){if(Ot)return e==="compositionend"||!no&&Us(e,t)?(e=Fs(),wr=qi=tt=null,Ot=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return As&&t.locale!=="ko"?null:t.data;default:return null}}var Rd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ta(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Rd[e.type]:t==="textarea"}function Vs(e,t,n,r){ys(r),t=Dr(t,"onChange"),0<t.length&&(n=new eo("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Nn=null,Dn=null;function bd(e){qs(e,0)}function rl(e){var t=Ft(e);if(fs(t))return e}function Od(e,t){if(e==="change")return t}var Bs=!1;if(We){var zl;if(We){var Pl="oninput"in document;if(!Pl){var na=document.createElement("div");na.setAttribute("oninput","return;"),Pl=typeof na.oninput=="function"}zl=Pl}else zl=!1;Bs=zl&&(!document.documentMode||9<document.documentMode)}function ra(){Nn&&(Nn.detachEvent("onpropertychange",Hs),Dn=Nn=null)}function Hs(e){if(e.propertyName==="value"&&rl(Dn)){var t=[];Vs(t,Dn,e,Yi(e)),js(bd,t)}}function Md(e,t,n){e==="focusin"?(ra(),Nn=t,Dn=n,Nn.attachEvent("onpropertychange",Hs)):e==="focusout"&&ra()}function Dd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return rl(Dn)}function Fd(e,t){if(e==="click")return rl(t)}function Ad(e,t){if(e==="input"||e==="change")return rl(t)}function Ud(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var be=typeof Object.is=="function"?Object.is:Ud;function Fn(e,t){if(be(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!Ql.call(t,l)||!be(e[l],t[l]))return!1}return!0}function la(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ia(e,t){var n=la(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=la(n)}}function Ws(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ws(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Qs(){for(var e=window,t=Tr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Tr(e.document)}return t}function ro(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function $d(e){var t=Qs(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Ws(n.ownerDocument.documentElement,n)){if(r!==null&&ro(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=ia(n,i);var o=ia(n,r);l&&o&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Vd=We&&"documentMode"in document&&11>=document.documentMode,Mt=null,di=null,En=null,fi=!1;function oa(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;fi||Mt==null||Mt!==Tr(r)||(r=Mt,"selectionStart"in r&&ro(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),En&&Fn(En,r)||(En=r,r=Dr(di,"onSelect"),0<r.length&&(t=new eo("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Mt)))}function ur(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Dt={animationend:ur("Animation","AnimationEnd"),animationiteration:ur("Animation","AnimationIteration"),animationstart:ur("Animation","AnimationStart"),transitionend:ur("Transition","TransitionEnd")},Tl={},Ks={};We&&(Ks=document.createElement("div").style,"AnimationEvent"in window||(delete Dt.animationend.animation,delete Dt.animationiteration.animation,delete Dt.animationstart.animation),"TransitionEvent"in window||delete Dt.transitionend.transition);function ll(e){if(Tl[e])return Tl[e];if(!Dt[e])return e;var t=Dt[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ks)return Tl[e]=t[n];return e}var Ys=ll("animationend"),Gs=ll("animationiteration"),Xs=ll("animationstart"),Zs=ll("transitionend"),Js=new Map,aa="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function pt(e,t){Js.set(e,t),Tt(t,[e])}for(var Ll=0;Ll<aa.length;Ll++){var Il=aa[Ll],Bd=Il.toLowerCase(),Hd=Il[0].toUpperCase()+Il.slice(1);pt(Bd,"on"+Hd)}pt(Ys,"onAnimationEnd");pt(Gs,"onAnimationIteration");pt(Xs,"onAnimationStart");pt("dblclick","onDoubleClick");pt("focusin","onFocus");pt("focusout","onBlur");pt(Zs,"onTransitionEnd");Zt("onMouseEnter",["mouseout","mouseover"]);Zt("onMouseLeave",["mouseout","mouseover"]);Zt("onPointerEnter",["pointerout","pointerover"]);Zt("onPointerLeave",["pointerout","pointerover"]);Tt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Tt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Tt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Tt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Tt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Tt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wd=new Set("cancel close invalid load scroll toggle".split(" ").concat(wn));function sa(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Bc(r,t,void 0,e),e.currentTarget=null}function qs(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],u=s.instance,d=s.currentTarget;if(s=s.listener,u!==i&&l.isPropagationStopped())break e;sa(l,s,d),i=u}else for(o=0;o<r.length;o++){if(s=r[o],u=s.instance,d=s.currentTarget,s=s.listener,u!==i&&l.isPropagationStopped())break e;sa(l,s,d),i=u}}}if(Ir)throw e=ai,Ir=!1,ai=null,e}function O(e,t){var n=t[vi];n===void 0&&(n=t[vi]=new Set);var r=e+"__bubble";n.has(r)||(eu(t,e,2,!1),n.add(r))}function Rl(e,t,n){var r=0;t&&(r|=4),eu(n,e,r,t)}var cr="_reactListening"+Math.random().toString(36).slice(2);function An(e){if(!e[cr]){e[cr]=!0,as.forEach(function(n){n!=="selectionchange"&&(Wd.has(n)||Rl(n,!1,e),Rl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[cr]||(t[cr]=!0,Rl("selectionchange",!1,t))}}function eu(e,t,n,r){switch(Ds(t)){case 1:var l=id;break;case 4:l=od;break;default:l=Ji}n=l.bind(null,t,n,e),l=void 0,!oi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function bl(e,t,n,r,l){var i=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===l||s.nodeType===8&&s.parentNode===l)break;if(o===4)for(o=r.return;o!==null;){var u=o.tag;if((u===3||u===4)&&(u=o.stateNode.containerInfo,u===l||u.nodeType===8&&u.parentNode===l))return;o=o.return}for(;s!==null;){if(o=_t(s),o===null)return;if(u=o.tag,u===5||u===6){r=i=o;continue e}s=s.parentNode}}r=r.return}js(function(){var d=i,m=Yi(n),g=[];e:{var h=Js.get(e);if(h!==void 0){var y=eo,_=e;switch(e){case"keypress":if(kr(n)===0)break e;case"keydown":case"keyup":y=wd;break;case"focusin":_="focus",y=Cl;break;case"focusout":_="blur",y=Cl;break;case"beforeblur":case"afterblur":y=Cl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Xo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=ud;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=Sd;break;case Ys:case Gs:case Xs:y=fd;break;case Zs:y=Ed;break;case"scroll":y=ad;break;case"wheel":y=zd;break;case"copy":case"cut":case"paste":y=md;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Jo}var w=(t&4)!==0,D=!w&&e==="scroll",f=w?h!==null?h+"Capture":null:h;w=[];for(var c=d,p;c!==null;){p=c;var v=p.stateNode;if(p.tag===5&&v!==null&&(p=v,f!==null&&(v=Rn(c,f),v!=null&&w.push(Un(c,v,p)))),D)break;c=c.return}0<w.length&&(h=new y(h,_,null,n,m),g.push({event:h,listeners:w}))}}if(!(t&7)){e:{if(h=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",h&&n!==li&&(_=n.relatedTarget||n.fromElement)&&(_t(_)||_[Qe]))break e;if((y||h)&&(h=m.window===m?m:(h=m.ownerDocument)?h.defaultView||h.parentWindow:window,y?(_=n.relatedTarget||n.toElement,y=d,_=_?_t(_):null,_!==null&&(D=Lt(_),_!==D||_.tag!==5&&_.tag!==6)&&(_=null)):(y=null,_=d),y!==_)){if(w=Xo,v="onMouseLeave",f="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(w=Jo,v="onPointerLeave",f="onPointerEnter",c="pointer"),D=y==null?h:Ft(y),p=_==null?h:Ft(_),h=new w(v,c+"leave",y,n,m),h.target=D,h.relatedTarget=p,v=null,_t(m)===d&&(w=new w(f,c+"enter",_,n,m),w.target=p,w.relatedTarget=D,v=w),D=v,y&&_)t:{for(w=y,f=_,c=0,p=w;p;p=It(p))c++;for(p=0,v=f;v;v=It(v))p++;for(;0<c-p;)w=It(w),c--;for(;0<p-c;)f=It(f),p--;for(;c--;){if(w===f||f!==null&&w===f.alternate)break t;w=It(w),f=It(f)}w=null}else w=null;y!==null&&ua(g,h,y,w,!1),_!==null&&D!==null&&ua(g,D,_,w,!0)}}e:{if(h=d?Ft(d):window,y=h.nodeName&&h.nodeName.toLowerCase(),y==="select"||y==="input"&&h.type==="file")var j=Od;else if(ta(h))if(Bs)j=Ad;else{j=Dd;var N=Md}else(y=h.nodeName)&&y.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(j=Fd);if(j&&(j=j(e,d))){Vs(g,j,n,m);break e}N&&N(e,h,d),e==="focusout"&&(N=h._wrapperState)&&N.controlled&&h.type==="number"&&ql(h,"number",h.value)}switch(N=d?Ft(d):window,e){case"focusin":(ta(N)||N.contentEditable==="true")&&(Mt=N,di=d,En=null);break;case"focusout":En=di=Mt=null;break;case"mousedown":fi=!0;break;case"contextmenu":case"mouseup":case"dragend":fi=!1,oa(g,n,m);break;case"selectionchange":if(Vd)break;case"keydown":case"keyup":oa(g,n,m)}var E;if(no)e:{switch(e){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else Ot?Us(e,n)&&(C="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(C="onCompositionStart");C&&(As&&n.locale!=="ko"&&(Ot||C!=="onCompositionStart"?C==="onCompositionEnd"&&Ot&&(E=Fs()):(tt=m,qi="value"in tt?tt.value:tt.textContent,Ot=!0)),N=Dr(d,C),0<N.length&&(C=new Zo(C,e,null,n,m),g.push({event:C,listeners:N}),E?C.data=E:(E=$s(n),E!==null&&(C.data=E)))),(E=Td?Ld(e,n):Id(e,n))&&(d=Dr(d,"onBeforeInput"),0<d.length&&(m=new Zo("onBeforeInput","beforeinput",null,n,m),g.push({event:m,listeners:d}),m.data=E))}qs(g,t)})}function Un(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Dr(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,i=l.stateNode;l.tag===5&&i!==null&&(l=i,i=Rn(e,n),i!=null&&r.unshift(Un(e,i,l)),i=Rn(e,t),i!=null&&r.push(Un(e,i,l))),e=e.return}return r}function It(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ua(e,t,n,r,l){for(var i=t._reactName,o=[];n!==null&&n!==r;){var s=n,u=s.alternate,d=s.stateNode;if(u!==null&&u===r)break;s.tag===5&&d!==null&&(s=d,l?(u=Rn(n,i),u!=null&&o.unshift(Un(n,u,s))):l||(u=Rn(n,i),u!=null&&o.push(Un(n,u,s)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Qd=/\r\n?/g,Kd=/\u0000|\uFFFD/g;function ca(e){return(typeof e=="string"?e:""+e).replace(Qd,`
`).replace(Kd,"")}function dr(e,t,n){if(t=ca(t),ca(e)!==t&&n)throw Error(x(425))}function Fr(){}var pi=null,mi=null;function hi(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var gi=typeof setTimeout=="function"?setTimeout:void 0,Yd=typeof clearTimeout=="function"?clearTimeout:void 0,da=typeof Promise=="function"?Promise:void 0,Gd=typeof queueMicrotask=="function"?queueMicrotask:typeof da<"u"?function(e){return da.resolve(null).then(e).catch(Xd)}:gi;function Xd(e){setTimeout(function(){throw e})}function Ol(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),Mn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);Mn(t)}function ot(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function fa(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var an=Math.random().toString(36).slice(2),De="__reactFiber$"+an,$n="__reactProps$"+an,Qe="__reactContainer$"+an,vi="__reactEvents$"+an,Zd="__reactListeners$"+an,Jd="__reactHandles$"+an;function _t(e){var t=e[De];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Qe]||n[De]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fa(e);e!==null;){if(n=e[De])return n;e=fa(e)}return t}e=n,n=e.parentNode}return null}function Zn(e){return e=e[De]||e[Qe],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Ft(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(x(33))}function il(e){return e[$n]||null}var xi=[],At=-1;function mt(e){return{current:e}}function M(e){0>At||(e.current=xi[At],xi[At]=null,At--)}function b(e,t){At++,xi[At]=e.current,e.current=t}var ft={},ie=mt(ft),fe=mt(!1),Nt=ft;function Jt(e,t){var n=e.type.contextTypes;if(!n)return ft;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},i;for(i in n)l[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function pe(e){return e=e.childContextTypes,e!=null}function Ar(){M(fe),M(ie)}function pa(e,t,n){if(ie.current!==ft)throw Error(x(168));b(ie,t),b(fe,n)}function tu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(x(108,Mc(e)||"Unknown",l));return V({},n,r)}function Ur(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||ft,Nt=ie.current,b(ie,e),b(fe,fe.current),!0}function ma(e,t,n){var r=e.stateNode;if(!r)throw Error(x(169));n?(e=tu(e,t,Nt),r.__reactInternalMemoizedMergedChildContext=e,M(fe),M(ie),b(ie,e)):M(fe),b(fe,n)}var $e=null,ol=!1,Ml=!1;function nu(e){$e===null?$e=[e]:$e.push(e)}function qd(e){ol=!0,nu(e)}function ht(){if(!Ml&&$e!==null){Ml=!0;var e=0,t=R;try{var n=$e;for(R=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}$e=null,ol=!1}catch(l){throw $e!==null&&($e=$e.slice(e+1)),Cs(Gi,ht),l}finally{R=t,Ml=!1}}return null}var Ut=[],$t=0,$r=null,Vr=0,we=[],ke=0,Et=null,Ve=1,Be="";function xt(e,t){Ut[$t++]=Vr,Ut[$t++]=$r,$r=e,Vr=t}function ru(e,t,n){we[ke++]=Ve,we[ke++]=Be,we[ke++]=Et,Et=e;var r=Ve;e=Be;var l=32-Ie(r)-1;r&=~(1<<l),n+=1;var i=32-Ie(t)+l;if(30<i){var o=l-l%5;i=(r&(1<<o)-1).toString(32),r>>=o,l-=o,Ve=1<<32-Ie(t)+l|n<<l|r,Be=i+e}else Ve=1<<i|n<<l|r,Be=e}function lo(e){e.return!==null&&(xt(e,1),ru(e,1,0))}function io(e){for(;e===$r;)$r=Ut[--$t],Ut[$t]=null,Vr=Ut[--$t],Ut[$t]=null;for(;e===Et;)Et=we[--ke],we[ke]=null,Be=we[--ke],we[ke]=null,Ve=we[--ke],we[ke]=null}var ve=null,ge=null,A=!1,Le=null;function lu(e,t){var n=je(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function ha(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,ve=e,ge=ot(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,ve=e,ge=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Et!==null?{id:Ve,overflow:Be}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=je(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,ve=e,ge=null,!0):!1;default:return!1}}function yi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function _i(e){if(A){var t=ge;if(t){var n=t;if(!ha(e,t)){if(yi(e))throw Error(x(418));t=ot(n.nextSibling);var r=ve;t&&ha(e,t)?lu(r,n):(e.flags=e.flags&-4097|2,A=!1,ve=e)}}else{if(yi(e))throw Error(x(418));e.flags=e.flags&-4097|2,A=!1,ve=e}}}function ga(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ve=e}function fr(e){if(e!==ve)return!1;if(!A)return ga(e),A=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!hi(e.type,e.memoizedProps)),t&&(t=ge)){if(yi(e))throw iu(),Error(x(418));for(;t;)lu(e,t),t=ot(t.nextSibling)}if(ga(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(x(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){ge=ot(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}ge=null}}else ge=ve?ot(e.stateNode.nextSibling):null;return!0}function iu(){for(var e=ge;e;)e=ot(e.nextSibling)}function qt(){ge=ve=null,A=!1}function oo(e){Le===null?Le=[e]:Le.push(e)}var ef=Ge.ReactCurrentBatchConfig;function hn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(x(309));var r=n.stateNode}if(!r)throw Error(x(147,e));var l=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(o){var s=l.refs;o===null?delete s[i]:s[i]=o},t._stringRef=i,t)}if(typeof e!="string")throw Error(x(284));if(!n._owner)throw Error(x(290,e))}return e}function pr(e,t){throw e=Object.prototype.toString.call(t),Error(x(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function va(e){var t=e._init;return t(e._payload)}function ou(e){function t(f,c){if(e){var p=f.deletions;p===null?(f.deletions=[c],f.flags|=16):p.push(c)}}function n(f,c){if(!e)return null;for(;c!==null;)t(f,c),c=c.sibling;return null}function r(f,c){for(f=new Map;c!==null;)c.key!==null?f.set(c.key,c):f.set(c.index,c),c=c.sibling;return f}function l(f,c){return f=ct(f,c),f.index=0,f.sibling=null,f}function i(f,c,p){return f.index=p,e?(p=f.alternate,p!==null?(p=p.index,p<c?(f.flags|=2,c):p):(f.flags|=2,c)):(f.flags|=1048576,c)}function o(f){return e&&f.alternate===null&&(f.flags|=2),f}function s(f,c,p,v){return c===null||c.tag!==6?(c=Bl(p,f.mode,v),c.return=f,c):(c=l(c,p),c.return=f,c)}function u(f,c,p,v){var j=p.type;return j===bt?m(f,c,p.props.children,v,p.key):c!==null&&(c.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===Ze&&va(j)===c.type)?(v=l(c,p.props),v.ref=hn(f,c,p),v.return=f,v):(v=Pr(p.type,p.key,p.props,null,f.mode,v),v.ref=hn(f,c,p),v.return=f,v)}function d(f,c,p,v){return c===null||c.tag!==4||c.stateNode.containerInfo!==p.containerInfo||c.stateNode.implementation!==p.implementation?(c=Hl(p,f.mode,v),c.return=f,c):(c=l(c,p.children||[]),c.return=f,c)}function m(f,c,p,v,j){return c===null||c.tag!==7?(c=St(p,f.mode,v,j),c.return=f,c):(c=l(c,p),c.return=f,c)}function g(f,c,p){if(typeof c=="string"&&c!==""||typeof c=="number")return c=Bl(""+c,f.mode,p),c.return=f,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case nr:return p=Pr(c.type,c.key,c.props,null,f.mode,p),p.ref=hn(f,null,c),p.return=f,p;case Rt:return c=Hl(c,f.mode,p),c.return=f,c;case Ze:var v=c._init;return g(f,v(c._payload),p)}if(yn(c)||cn(c))return c=St(c,f.mode,p,null),c.return=f,c;pr(f,c)}return null}function h(f,c,p,v){var j=c!==null?c.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return j!==null?null:s(f,c,""+p,v);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case nr:return p.key===j?u(f,c,p,v):null;case Rt:return p.key===j?d(f,c,p,v):null;case Ze:return j=p._init,h(f,c,j(p._payload),v)}if(yn(p)||cn(p))return j!==null?null:m(f,c,p,v,null);pr(f,p)}return null}function y(f,c,p,v,j){if(typeof v=="string"&&v!==""||typeof v=="number")return f=f.get(p)||null,s(c,f,""+v,j);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case nr:return f=f.get(v.key===null?p:v.key)||null,u(c,f,v,j);case Rt:return f=f.get(v.key===null?p:v.key)||null,d(c,f,v,j);case Ze:var N=v._init;return y(f,c,p,N(v._payload),j)}if(yn(v)||cn(v))return f=f.get(p)||null,m(c,f,v,j,null);pr(c,v)}return null}function _(f,c,p,v){for(var j=null,N=null,E=c,C=c=0,H=null;E!==null&&C<p.length;C++){E.index>C?(H=E,E=null):H=E.sibling;var L=h(f,E,p[C],v);if(L===null){E===null&&(E=H);break}e&&E&&L.alternate===null&&t(f,E),c=i(L,c,C),N===null?j=L:N.sibling=L,N=L,E=H}if(C===p.length)return n(f,E),A&&xt(f,C),j;if(E===null){for(;C<p.length;C++)E=g(f,p[C],v),E!==null&&(c=i(E,c,C),N===null?j=E:N.sibling=E,N=E);return A&&xt(f,C),j}for(E=r(f,E);C<p.length;C++)H=y(E,f,C,p[C],v),H!==null&&(e&&H.alternate!==null&&E.delete(H.key===null?C:H.key),c=i(H,c,C),N===null?j=H:N.sibling=H,N=H);return e&&E.forEach(function(Ce){return t(f,Ce)}),A&&xt(f,C),j}function w(f,c,p,v){var j=cn(p);if(typeof j!="function")throw Error(x(150));if(p=j.call(p),p==null)throw Error(x(151));for(var N=j=null,E=c,C=c=0,H=null,L=p.next();E!==null&&!L.done;C++,L=p.next()){E.index>C?(H=E,E=null):H=E.sibling;var Ce=h(f,E,L.value,v);if(Ce===null){E===null&&(E=H);break}e&&E&&Ce.alternate===null&&t(f,E),c=i(Ce,c,C),N===null?j=Ce:N.sibling=Ce,N=Ce,E=H}if(L.done)return n(f,E),A&&xt(f,C),j;if(E===null){for(;!L.done;C++,L=p.next())L=g(f,L.value,v),L!==null&&(c=i(L,c,C),N===null?j=L:N.sibling=L,N=L);return A&&xt(f,C),j}for(E=r(f,E);!L.done;C++,L=p.next())L=y(E,f,C,L.value,v),L!==null&&(e&&L.alternate!==null&&E.delete(L.key===null?C:L.key),c=i(L,c,C),N===null?j=L:N.sibling=L,N=L);return e&&E.forEach(function(sn){return t(f,sn)}),A&&xt(f,C),j}function D(f,c,p,v){if(typeof p=="object"&&p!==null&&p.type===bt&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case nr:e:{for(var j=p.key,N=c;N!==null;){if(N.key===j){if(j=p.type,j===bt){if(N.tag===7){n(f,N.sibling),c=l(N,p.props.children),c.return=f,f=c;break e}}else if(N.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===Ze&&va(j)===N.type){n(f,N.sibling),c=l(N,p.props),c.ref=hn(f,N,p),c.return=f,f=c;break e}n(f,N);break}else t(f,N);N=N.sibling}p.type===bt?(c=St(p.props.children,f.mode,v,p.key),c.return=f,f=c):(v=Pr(p.type,p.key,p.props,null,f.mode,v),v.ref=hn(f,c,p),v.return=f,f=v)}return o(f);case Rt:e:{for(N=p.key;c!==null;){if(c.key===N)if(c.tag===4&&c.stateNode.containerInfo===p.containerInfo&&c.stateNode.implementation===p.implementation){n(f,c.sibling),c=l(c,p.children||[]),c.return=f,f=c;break e}else{n(f,c);break}else t(f,c);c=c.sibling}c=Hl(p,f.mode,v),c.return=f,f=c}return o(f);case Ze:return N=p._init,D(f,c,N(p._payload),v)}if(yn(p))return _(f,c,p,v);if(cn(p))return w(f,c,p,v);pr(f,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,c!==null&&c.tag===6?(n(f,c.sibling),c=l(c,p),c.return=f,f=c):(n(f,c),c=Bl(p,f.mode,v),c.return=f,f=c),o(f)):n(f,c)}return D}var en=ou(!0),au=ou(!1),Br=mt(null),Hr=null,Vt=null,ao=null;function so(){ao=Vt=Hr=null}function uo(e){var t=Br.current;M(Br),e._currentValue=t}function wi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Gt(e,t){Hr=e,ao=Vt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(de=!0),e.firstContext=null)}function Ne(e){var t=e._currentValue;if(ao!==e)if(e={context:e,memoizedValue:t,next:null},Vt===null){if(Hr===null)throw Error(x(308));Vt=e,Hr.dependencies={lanes:0,firstContext:e}}else Vt=Vt.next=e;return t}var wt=null;function co(e){wt===null?wt=[e]:wt.push(e)}function su(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,co(t)):(n.next=l.next,l.next=n),t.interleaved=n,Ke(e,r)}function Ke(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Je=!1;function fo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function uu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function He(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function at(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,I&2){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,Ke(e,n)}return l=r.interleaved,l===null?(t.next=t,co(r)):(t.next=l.next,l.next=t),r.interleaved=t,Ke(e,n)}function jr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Xi(e,n)}}function xa(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?l=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Wr(e,t,n,r){var l=e.updateQueue;Je=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,s=l.shared.pending;if(s!==null){l.shared.pending=null;var u=s,d=u.next;u.next=null,o===null?i=d:o.next=d,o=u;var m=e.alternate;m!==null&&(m=m.updateQueue,s=m.lastBaseUpdate,s!==o&&(s===null?m.firstBaseUpdate=d:s.next=d,m.lastBaseUpdate=u))}if(i!==null){var g=l.baseState;o=0,m=d=u=null,s=i;do{var h=s.lane,y=s.eventTime;if((r&h)===h){m!==null&&(m=m.next={eventTime:y,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var _=e,w=s;switch(h=t,y=n,w.tag){case 1:if(_=w.payload,typeof _=="function"){g=_.call(y,g,h);break e}g=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=w.payload,h=typeof _=="function"?_.call(y,g,h):_,h==null)break e;g=V({},g,h);break e;case 2:Je=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,h=l.effects,h===null?l.effects=[s]:h.push(s))}else y={eventTime:y,lane:h,tag:s.tag,payload:s.payload,callback:s.callback,next:null},m===null?(d=m=y,u=g):m=m.next=y,o|=h;if(s=s.next,s===null){if(s=l.shared.pending,s===null)break;h=s,s=h.next,h.next=null,l.lastBaseUpdate=h,l.shared.pending=null}}while(!0);if(m===null&&(u=g),l.baseState=u,l.firstBaseUpdate=d,l.lastBaseUpdate=m,t=l.shared.interleaved,t!==null){l=t;do o|=l.lane,l=l.next;while(l!==t)}else i===null&&(l.shared.lanes=0);zt|=o,e.lanes=o,e.memoizedState=g}}function ya(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(x(191,l));l.call(r)}}}var Jn={},Ae=mt(Jn),Vn=mt(Jn),Bn=mt(Jn);function kt(e){if(e===Jn)throw Error(x(174));return e}function po(e,t){switch(b(Bn,t),b(Vn,e),b(Ae,Jn),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ti(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ti(t,e)}M(Ae),b(Ae,t)}function tn(){M(Ae),M(Vn),M(Bn)}function cu(e){kt(Bn.current);var t=kt(Ae.current),n=ti(t,e.type);t!==n&&(b(Vn,e),b(Ae,n))}function mo(e){Vn.current===e&&(M(Ae),M(Vn))}var U=mt(0);function Qr(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Dl=[];function ho(){for(var e=0;e<Dl.length;e++)Dl[e]._workInProgressVersionPrimary=null;Dl.length=0}var Sr=Ge.ReactCurrentDispatcher,Fl=Ge.ReactCurrentBatchConfig,Ct=0,$=null,Y=null,Z=null,Kr=!1,Cn=!1,Hn=0,tf=0;function ne(){throw Error(x(321))}function go(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!be(e[n],t[n]))return!1;return!0}function vo(e,t,n,r,l,i){if(Ct=i,$=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Sr.current=e===null||e.memoizedState===null?of:af,e=n(r,l),Cn){i=0;do{if(Cn=!1,Hn=0,25<=i)throw Error(x(301));i+=1,Z=Y=null,t.updateQueue=null,Sr.current=sf,e=n(r,l)}while(Cn)}if(Sr.current=Yr,t=Y!==null&&Y.next!==null,Ct=0,Z=Y=$=null,Kr=!1,t)throw Error(x(300));return e}function xo(){var e=Hn!==0;return Hn=0,e}function Me(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Z===null?$.memoizedState=Z=e:Z=Z.next=e,Z}function Ee(){if(Y===null){var e=$.alternate;e=e!==null?e.memoizedState:null}else e=Y.next;var t=Z===null?$.memoizedState:Z.next;if(t!==null)Z=t,Y=e;else{if(e===null)throw Error(x(310));Y=e,e={memoizedState:Y.memoizedState,baseState:Y.baseState,baseQueue:Y.baseQueue,queue:Y.queue,next:null},Z===null?$.memoizedState=Z=e:Z=Z.next=e}return Z}function Wn(e,t){return typeof t=="function"?t(e):t}function Al(e){var t=Ee(),n=t.queue;if(n===null)throw Error(x(311));n.lastRenderedReducer=e;var r=Y,l=r.baseQueue,i=n.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}r.baseQueue=l=i,n.pending=null}if(l!==null){i=l.next,r=r.baseState;var s=o=null,u=null,d=i;do{var m=d.lane;if((Ct&m)===m)u!==null&&(u=u.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:e(r,d.action);else{var g={lane:m,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};u===null?(s=u=g,o=r):u=u.next=g,$.lanes|=m,zt|=m}d=d.next}while(d!==null&&d!==i);u===null?o=r:u.next=s,be(r,t.memoizedState)||(de=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=u,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do i=l.lane,$.lanes|=i,zt|=i,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Ul(e){var t=Ee(),n=t.queue;if(n===null)throw Error(x(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var o=l=l.next;do i=e(i,o.action),o=o.next;while(o!==l);be(i,t.memoizedState)||(de=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function du(){}function fu(e,t){var n=$,r=Ee(),l=t(),i=!be(r.memoizedState,l);if(i&&(r.memoizedState=l,de=!0),r=r.queue,yo(hu.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||Z!==null&&Z.memoizedState.tag&1){if(n.flags|=2048,Qn(9,mu.bind(null,n,r,l,t),void 0,null),J===null)throw Error(x(349));Ct&30||pu(n,t,l)}return l}function pu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=$.updateQueue,t===null?(t={lastEffect:null,stores:null},$.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function mu(e,t,n,r){t.value=n,t.getSnapshot=r,gu(t)&&vu(e)}function hu(e,t,n){return n(function(){gu(t)&&vu(e)})}function gu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!be(e,n)}catch{return!0}}function vu(e){var t=Ke(e,1);t!==null&&Re(t,e,1,-1)}function _a(e){var t=Me();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Wn,lastRenderedState:e},t.queue=e,e=e.dispatch=lf.bind(null,$,e),[t.memoizedState,e]}function Qn(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=$.updateQueue,t===null?(t={lastEffect:null,stores:null},$.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function xu(){return Ee().memoizedState}function Nr(e,t,n,r){var l=Me();$.flags|=e,l.memoizedState=Qn(1|t,n,void 0,r===void 0?null:r)}function al(e,t,n,r){var l=Ee();r=r===void 0?null:r;var i=void 0;if(Y!==null){var o=Y.memoizedState;if(i=o.destroy,r!==null&&go(r,o.deps)){l.memoizedState=Qn(t,n,i,r);return}}$.flags|=e,l.memoizedState=Qn(1|t,n,i,r)}function wa(e,t){return Nr(8390656,8,e,t)}function yo(e,t){return al(2048,8,e,t)}function yu(e,t){return al(4,2,e,t)}function _u(e,t){return al(4,4,e,t)}function wu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ku(e,t,n){return n=n!=null?n.concat([e]):null,al(4,4,wu.bind(null,t,e),n)}function _o(){}function ju(e,t){var n=Ee();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&go(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Su(e,t){var n=Ee();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&go(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Nu(e,t,n){return Ct&21?(be(n,t)||(n=Ts(),$.lanes|=n,zt|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,de=!0),e.memoizedState=n)}function nf(e,t){var n=R;R=n!==0&&4>n?n:4,e(!0);var r=Fl.transition;Fl.transition={};try{e(!1),t()}finally{R=n,Fl.transition=r}}function Eu(){return Ee().memoizedState}function rf(e,t,n){var r=ut(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Cu(e))zu(t,n);else if(n=su(e,t,n,r),n!==null){var l=ae();Re(n,e,r,l),Pu(n,t,r)}}function lf(e,t,n){var r=ut(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Cu(e))zu(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var o=t.lastRenderedState,s=i(o,n);if(l.hasEagerState=!0,l.eagerState=s,be(s,o)){var u=t.interleaved;u===null?(l.next=l,co(t)):(l.next=u.next,u.next=l),t.interleaved=l;return}}catch{}finally{}n=su(e,t,l,r),n!==null&&(l=ae(),Re(n,e,r,l),Pu(n,t,r))}}function Cu(e){var t=e.alternate;return e===$||t!==null&&t===$}function zu(e,t){Cn=Kr=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Pu(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Xi(e,n)}}var Yr={readContext:Ne,useCallback:ne,useContext:ne,useEffect:ne,useImperativeHandle:ne,useInsertionEffect:ne,useLayoutEffect:ne,useMemo:ne,useReducer:ne,useRef:ne,useState:ne,useDebugValue:ne,useDeferredValue:ne,useTransition:ne,useMutableSource:ne,useSyncExternalStore:ne,useId:ne,unstable_isNewReconciler:!1},of={readContext:Ne,useCallback:function(e,t){return Me().memoizedState=[e,t===void 0?null:t],e},useContext:Ne,useEffect:wa,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Nr(4194308,4,wu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Nr(4194308,4,e,t)},useInsertionEffect:function(e,t){return Nr(4,2,e,t)},useMemo:function(e,t){var n=Me();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Me();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=rf.bind(null,$,e),[r.memoizedState,e]},useRef:function(e){var t=Me();return e={current:e},t.memoizedState=e},useState:_a,useDebugValue:_o,useDeferredValue:function(e){return Me().memoizedState=e},useTransition:function(){var e=_a(!1),t=e[0];return e=nf.bind(null,e[1]),Me().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=$,l=Me();if(A){if(n===void 0)throw Error(x(407));n=n()}else{if(n=t(),J===null)throw Error(x(349));Ct&30||pu(r,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,wa(hu.bind(null,r,i,e),[e]),r.flags|=2048,Qn(9,mu.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=Me(),t=J.identifierPrefix;if(A){var n=Be,r=Ve;n=(r&~(1<<32-Ie(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Hn++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=tf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},af={readContext:Ne,useCallback:ju,useContext:Ne,useEffect:yo,useImperativeHandle:ku,useInsertionEffect:yu,useLayoutEffect:_u,useMemo:Su,useReducer:Al,useRef:xu,useState:function(){return Al(Wn)},useDebugValue:_o,useDeferredValue:function(e){var t=Ee();return Nu(t,Y.memoizedState,e)},useTransition:function(){var e=Al(Wn)[0],t=Ee().memoizedState;return[e,t]},useMutableSource:du,useSyncExternalStore:fu,useId:Eu,unstable_isNewReconciler:!1},sf={readContext:Ne,useCallback:ju,useContext:Ne,useEffect:yo,useImperativeHandle:ku,useInsertionEffect:yu,useLayoutEffect:_u,useMemo:Su,useReducer:Ul,useRef:xu,useState:function(){return Ul(Wn)},useDebugValue:_o,useDeferredValue:function(e){var t=Ee();return Y===null?t.memoizedState=e:Nu(t,Y.memoizedState,e)},useTransition:function(){var e=Ul(Wn)[0],t=Ee().memoizedState;return[e,t]},useMutableSource:du,useSyncExternalStore:fu,useId:Eu,unstable_isNewReconciler:!1};function Pe(e,t){if(e&&e.defaultProps){t=V({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function ki(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:V({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var sl={isMounted:function(e){return(e=e._reactInternals)?Lt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=ae(),l=ut(e),i=He(r,l);i.payload=t,n!=null&&(i.callback=n),t=at(e,i,l),t!==null&&(Re(t,e,l,r),jr(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=ae(),l=ut(e),i=He(r,l);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=at(e,i,l),t!==null&&(Re(t,e,l,r),jr(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ae(),r=ut(e),l=He(n,r);l.tag=2,t!=null&&(l.callback=t),t=at(e,l,r),t!==null&&(Re(t,e,r,n),jr(t,e,r))}};function ka(e,t,n,r,l,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):t.prototype&&t.prototype.isPureReactComponent?!Fn(n,r)||!Fn(l,i):!0}function Tu(e,t,n){var r=!1,l=ft,i=t.contextType;return typeof i=="object"&&i!==null?i=Ne(i):(l=pe(t)?Nt:ie.current,r=t.contextTypes,i=(r=r!=null)?Jt(e,l):ft),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=sl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=i),t}function ja(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&sl.enqueueReplaceState(t,t.state,null)}function ji(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},fo(e);var i=t.contextType;typeof i=="object"&&i!==null?l.context=Ne(i):(i=pe(t)?Nt:ie.current,l.context=Jt(e,i)),l.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(ki(e,t,i,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&sl.enqueueReplaceState(l,l.state,null),Wr(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function nn(e,t){try{var n="",r=t;do n+=Oc(r),r=r.return;while(r);var l=n}catch(i){l=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:l,digest:null}}function $l(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Si(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var uf=typeof WeakMap=="function"?WeakMap:Map;function Lu(e,t,n){n=He(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Xr||(Xr=!0,bi=r),Si(e,t)},n}function Iu(e,t,n){n=He(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){Si(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Si(e,t),typeof r!="function"&&(st===null?st=new Set([this]):st.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function Sa(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new uf;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=jf.bind(null,e,t,n),t.then(e,e))}function Na(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Ea(e,t,n,r,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=He(-1,1),t.tag=2,at(n,t,1))),n.lanes|=1),e)}var cf=Ge.ReactCurrentOwner,de=!1;function oe(e,t,n,r){t.child=e===null?au(t,null,n,r):en(t,e.child,n,r)}function Ca(e,t,n,r,l){n=n.render;var i=t.ref;return Gt(t,l),r=vo(e,t,n,r,i,l),n=xo(),e!==null&&!de?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Ye(e,t,l)):(A&&n&&lo(t),t.flags|=1,oe(e,t,r,l),t.child)}function za(e,t,n,r,l){if(e===null){var i=n.type;return typeof i=="function"&&!zo(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,Ru(e,t,i,r,l)):(e=Pr(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&l)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:Fn,n(o,r)&&e.ref===t.ref)return Ye(e,t,l)}return t.flags|=1,e=ct(i,r),e.ref=t.ref,e.return=t,t.child=e}function Ru(e,t,n,r,l){if(e!==null){var i=e.memoizedProps;if(Fn(i,r)&&e.ref===t.ref)if(de=!1,t.pendingProps=r=i,(e.lanes&l)!==0)e.flags&131072&&(de=!0);else return t.lanes=e.lanes,Ye(e,t,l)}return Ni(e,t,n,r,l)}function bu(e,t,n){var r=t.pendingProps,l=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},b(Ht,he),he|=n;else{if(!(n&1073741824))return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,b(Ht,he),he|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,b(Ht,he),he|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,b(Ht,he),he|=r;return oe(e,t,l,n),t.child}function Ou(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ni(e,t,n,r,l){var i=pe(n)?Nt:ie.current;return i=Jt(t,i),Gt(t,l),n=vo(e,t,n,r,i,l),r=xo(),e!==null&&!de?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Ye(e,t,l)):(A&&r&&lo(t),t.flags|=1,oe(e,t,n,l),t.child)}function Pa(e,t,n,r,l){if(pe(n)){var i=!0;Ur(t)}else i=!1;if(Gt(t,l),t.stateNode===null)Er(e,t),Tu(t,n,r),ji(t,n,r,l),r=!0;else if(e===null){var o=t.stateNode,s=t.memoizedProps;o.props=s;var u=o.context,d=n.contextType;typeof d=="object"&&d!==null?d=Ne(d):(d=pe(n)?Nt:ie.current,d=Jt(t,d));var m=n.getDerivedStateFromProps,g=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function";g||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==r||u!==d)&&ja(t,o,r,d),Je=!1;var h=t.memoizedState;o.state=h,Wr(t,r,o,l),u=t.memoizedState,s!==r||h!==u||fe.current||Je?(typeof m=="function"&&(ki(t,n,m,r),u=t.memoizedState),(s=Je||ka(t,n,s,r,h,u,d))?(g||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=u),o.props=r,o.state=u,o.context=d,r=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,uu(e,t),s=t.memoizedProps,d=t.type===t.elementType?s:Pe(t.type,s),o.props=d,g=t.pendingProps,h=o.context,u=n.contextType,typeof u=="object"&&u!==null?u=Ne(u):(u=pe(n)?Nt:ie.current,u=Jt(t,u));var y=n.getDerivedStateFromProps;(m=typeof y=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s!==g||h!==u)&&ja(t,o,r,u),Je=!1,h=t.memoizedState,o.state=h,Wr(t,r,o,l);var _=t.memoizedState;s!==g||h!==_||fe.current||Je?(typeof y=="function"&&(ki(t,n,y,r),_=t.memoizedState),(d=Je||ka(t,n,d,r,h,_,u)||!1)?(m||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,_,u),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,_,u)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=_),o.props=r,o.state=_,o.context=u,r=d):(typeof o.componentDidUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),r=!1)}return Ei(e,t,n,r,i,l)}function Ei(e,t,n,r,l,i){Ou(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return l&&ma(t,n,!1),Ye(e,t,i);r=t.stateNode,cf.current=t;var s=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=en(t,e.child,null,i),t.child=en(t,null,s,i)):oe(e,t,s,i),t.memoizedState=r.state,l&&ma(t,n,!0),t.child}function Mu(e){var t=e.stateNode;t.pendingContext?pa(e,t.pendingContext,t.pendingContext!==t.context):t.context&&pa(e,t.context,!1),po(e,t.containerInfo)}function Ta(e,t,n,r,l){return qt(),oo(l),t.flags|=256,oe(e,t,n,r),t.child}var Ci={dehydrated:null,treeContext:null,retryLane:0};function zi(e){return{baseLanes:e,cachePool:null,transitions:null}}function Du(e,t,n){var r=t.pendingProps,l=U.current,i=!1,o=(t.flags&128)!==0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(l&2)!==0),s?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),b(U,l&1),e===null)return _i(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=r.children,e=r.fallback,i?(r=t.mode,i=t.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=dl(o,r,0,null),e=St(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=zi(n),t.memoizedState=Ci,e):wo(t,o));if(l=e.memoizedState,l!==null&&(s=l.dehydrated,s!==null))return df(e,t,o,r,s,l,n);if(i){i=r.fallback,o=t.mode,l=e.child,s=l.sibling;var u={mode:"hidden",children:r.children};return!(o&1)&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=u,t.deletions=null):(r=ct(l,u),r.subtreeFlags=l.subtreeFlags&14680064),s!==null?i=ct(s,i):(i=St(i,o,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,o=e.child.memoizedState,o=o===null?zi(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~n,t.memoizedState=Ci,r}return i=e.child,e=i.sibling,r=ct(i,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function wo(e,t){return t=dl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function mr(e,t,n,r){return r!==null&&oo(r),en(t,e.child,null,n),e=wo(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function df(e,t,n,r,l,i,o){if(n)return t.flags&256?(t.flags&=-257,r=$l(Error(x(422))),mr(e,t,o,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,l=t.mode,r=dl({mode:"visible",children:r.children},l,0,null),i=St(i,l,o,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,t.mode&1&&en(t,e.child,null,o),t.child.memoizedState=zi(o),t.memoizedState=Ci,i);if(!(t.mode&1))return mr(e,t,o,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var s=r.dgst;return r=s,i=Error(x(419)),r=$l(i,r,void 0),mr(e,t,o,r)}if(s=(o&e.childLanes)!==0,de||s){if(r=J,r!==null){switch(o&-o){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(r.suspendedLanes|o)?0:l,l!==0&&l!==i.retryLane&&(i.retryLane=l,Ke(e,l),Re(r,e,l,-1))}return Co(),r=$l(Error(x(421))),mr(e,t,o,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=Sf.bind(null,e),l._reactRetry=t,null):(e=i.treeContext,ge=ot(l.nextSibling),ve=t,A=!0,Le=null,e!==null&&(we[ke++]=Ve,we[ke++]=Be,we[ke++]=Et,Ve=e.id,Be=e.overflow,Et=t),t=wo(t,r.children),t.flags|=4096,t)}function La(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),wi(e.return,t,n)}function Vl(e,t,n,r,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=l)}function Fu(e,t,n){var r=t.pendingProps,l=r.revealOrder,i=r.tail;if(oe(e,t,r.children,n),r=U.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&La(e,n,t);else if(e.tag===19)La(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(b(U,r),!(t.mode&1))t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&Qr(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Vl(t,!1,l,n,i);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Qr(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Vl(t,!0,n,null,i);break;case"together":Vl(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Er(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ye(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),zt|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(x(153));if(t.child!==null){for(e=t.child,n=ct(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ct(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ff(e,t,n){switch(t.tag){case 3:Mu(t),qt();break;case 5:cu(t);break;case 1:pe(t.type)&&Ur(t);break;case 4:po(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;b(Br,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(b(U,U.current&1),t.flags|=128,null):n&t.child.childLanes?Du(e,t,n):(b(U,U.current&1),e=Ye(e,t,n),e!==null?e.sibling:null);b(U,U.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Fu(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),b(U,U.current),r)break;return null;case 22:case 23:return t.lanes=0,bu(e,t,n)}return Ye(e,t,n)}var Au,Pi,Uu,$u;Au=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Pi=function(){};Uu=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,kt(Ae.current);var i=null;switch(n){case"input":l=Zl(e,l),r=Zl(e,r),i=[];break;case"select":l=V({},l,{value:void 0}),r=V({},r,{value:void 0}),i=[];break;case"textarea":l=ei(e,l),r=ei(e,r),i=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Fr)}ni(n,r);var o;n=null;for(d in l)if(!r.hasOwnProperty(d)&&l.hasOwnProperty(d)&&l[d]!=null)if(d==="style"){var s=l[d];for(o in s)s.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Ln.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in r){var u=r[d];if(s=l!=null?l[d]:void 0,r.hasOwnProperty(d)&&u!==s&&(u!=null||s!=null))if(d==="style")if(s){for(o in s)!s.hasOwnProperty(o)||u&&u.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in u)u.hasOwnProperty(o)&&s[o]!==u[o]&&(n||(n={}),n[o]=u[o])}else n||(i||(i=[]),i.push(d,n)),n=u;else d==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,s=s?s.__html:void 0,u!=null&&s!==u&&(i=i||[]).push(d,u)):d==="children"?typeof u!="string"&&typeof u!="number"||(i=i||[]).push(d,""+u):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Ln.hasOwnProperty(d)?(u!=null&&d==="onScroll"&&O("scroll",e),i||s===u||(i=[])):(i=i||[]).push(d,u))}n&&(i=i||[]).push("style",n);var d=i;(t.updateQueue=d)&&(t.flags|=4)}};$u=function(e,t,n,r){n!==r&&(t.flags|=4)};function gn(e,t){if(!A)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function re(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function pf(e,t,n){var r=t.pendingProps;switch(io(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return re(t),null;case 1:return pe(t.type)&&Ar(),re(t),null;case 3:return r=t.stateNode,tn(),M(fe),M(ie),ho(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(fr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Le!==null&&(Di(Le),Le=null))),Pi(e,t),re(t),null;case 5:mo(t);var l=kt(Bn.current);if(n=t.type,e!==null&&t.stateNode!=null)Uu(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(x(166));return re(t),null}if(e=kt(Ae.current),fr(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[De]=t,r[$n]=i,e=(t.mode&1)!==0,n){case"dialog":O("cancel",r),O("close",r);break;case"iframe":case"object":case"embed":O("load",r);break;case"video":case"audio":for(l=0;l<wn.length;l++)O(wn[l],r);break;case"source":O("error",r);break;case"img":case"image":case"link":O("error",r),O("load",r);break;case"details":O("toggle",r);break;case"input":Uo(r,i),O("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},O("invalid",r);break;case"textarea":Vo(r,i),O("invalid",r)}ni(n,i),l=null;for(var o in i)if(i.hasOwnProperty(o)){var s=i[o];o==="children"?typeof s=="string"?r.textContent!==s&&(i.suppressHydrationWarning!==!0&&dr(r.textContent,s,e),l=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(i.suppressHydrationWarning!==!0&&dr(r.textContent,s,e),l=["children",""+s]):Ln.hasOwnProperty(o)&&s!=null&&o==="onScroll"&&O("scroll",r)}switch(n){case"input":rr(r),$o(r,i,!0);break;case"textarea":rr(r),Bo(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Fr)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{o=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=hs(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(n,{is:r.is}):(e=o.createElement(n),n==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,n),e[De]=t,e[$n]=r,Au(e,t,!1,!1),t.stateNode=e;e:{switch(o=ri(n,r),n){case"dialog":O("cancel",e),O("close",e),l=r;break;case"iframe":case"object":case"embed":O("load",e),l=r;break;case"video":case"audio":for(l=0;l<wn.length;l++)O(wn[l],e);l=r;break;case"source":O("error",e),l=r;break;case"img":case"image":case"link":O("error",e),O("load",e),l=r;break;case"details":O("toggle",e),l=r;break;case"input":Uo(e,r),l=Zl(e,r),O("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=V({},r,{value:void 0}),O("invalid",e);break;case"textarea":Vo(e,r),l=ei(e,r),O("invalid",e);break;default:l=r}ni(n,l),s=l;for(i in s)if(s.hasOwnProperty(i)){var u=s[i];i==="style"?xs(e,u):i==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&gs(e,u)):i==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&In(e,u):typeof u=="number"&&In(e,""+u):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Ln.hasOwnProperty(i)?u!=null&&i==="onScroll"&&O("scroll",e):u!=null&&Hi(e,i,u,o))}switch(n){case"input":rr(e),$o(e,r,!1);break;case"textarea":rr(e),Bo(e);break;case"option":r.value!=null&&e.setAttribute("value",""+dt(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Wt(e,!!r.multiple,i,!1):r.defaultValue!=null&&Wt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Fr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return re(t),null;case 6:if(e&&t.stateNode!=null)$u(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(x(166));if(n=kt(Bn.current),kt(Ae.current),fr(t)){if(r=t.stateNode,n=t.memoizedProps,r[De]=t,(i=r.nodeValue!==n)&&(e=ve,e!==null))switch(e.tag){case 3:dr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&dr(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[De]=t,t.stateNode=r}return re(t),null;case 13:if(M(U),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(A&&ge!==null&&t.mode&1&&!(t.flags&128))iu(),qt(),t.flags|=98560,i=!1;else if(i=fr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(x(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(x(317));i[De]=t}else qt(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;re(t),i=!1}else Le!==null&&(Di(Le),Le=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||U.current&1?G===0&&(G=3):Co())),t.updateQueue!==null&&(t.flags|=4),re(t),null);case 4:return tn(),Pi(e,t),e===null&&An(t.stateNode.containerInfo),re(t),null;case 10:return uo(t.type._context),re(t),null;case 17:return pe(t.type)&&Ar(),re(t),null;case 19:if(M(U),i=t.memoizedState,i===null)return re(t),null;if(r=(t.flags&128)!==0,o=i.rendering,o===null)if(r)gn(i,!1);else{if(G!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Qr(e),o!==null){for(t.flags|=128,gn(i,!1),r=o.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return b(U,U.current&1|2),t.child}e=e.sibling}i.tail!==null&&Q()>rn&&(t.flags|=128,r=!0,gn(i,!1),t.lanes=4194304)}else{if(!r)if(e=Qr(o),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),gn(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!A)return re(t),null}else 2*Q()-i.renderingStartTime>rn&&n!==1073741824&&(t.flags|=128,r=!0,gn(i,!1),t.lanes=4194304);i.isBackwards?(o.sibling=t.child,t.child=o):(n=i.last,n!==null?n.sibling=o:t.child=o,i.last=o)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Q(),t.sibling=null,n=U.current,b(U,r?n&1|2:n&1),t):(re(t),null);case 22:case 23:return Eo(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?he&1073741824&&(re(t),t.subtreeFlags&6&&(t.flags|=8192)):re(t),null;case 24:return null;case 25:return null}throw Error(x(156,t.tag))}function mf(e,t){switch(io(t),t.tag){case 1:return pe(t.type)&&Ar(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return tn(),M(fe),M(ie),ho(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return mo(t),null;case 13:if(M(U),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(x(340));qt()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return M(U),null;case 4:return tn(),null;case 10:return uo(t.type._context),null;case 22:case 23:return Eo(),null;case 24:return null;default:return null}}var hr=!1,le=!1,hf=typeof WeakSet=="function"?WeakSet:Set,k=null;function Bt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){B(e,t,r)}else n.current=null}function Ti(e,t,n){try{n()}catch(r){B(e,t,r)}}var Ia=!1;function gf(e,t){if(pi=Or,e=Qs(),ro(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,s=-1,u=-1,d=0,m=0,g=e,h=null;t:for(;;){for(var y;g!==n||l!==0&&g.nodeType!==3||(s=o+l),g!==i||r!==0&&g.nodeType!==3||(u=o+r),g.nodeType===3&&(o+=g.nodeValue.length),(y=g.firstChild)!==null;)h=g,g=y;for(;;){if(g===e)break t;if(h===n&&++d===l&&(s=o),h===i&&++m===r&&(u=o),(y=g.nextSibling)!==null)break;g=h,h=g.parentNode}g=y}n=s===-1||u===-1?null:{start:s,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(mi={focusedElem:e,selectionRange:n},Or=!1,k=t;k!==null;)if(t=k,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,k=e;else for(;k!==null;){t=k;try{var _=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var w=_.memoizedProps,D=_.memoizedState,f=t.stateNode,c=f.getSnapshotBeforeUpdate(t.elementType===t.type?w:Pe(t.type,w),D);f.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(x(163))}}catch(v){B(t,t.return,v)}if(e=t.sibling,e!==null){e.return=t.return,k=e;break}k=t.return}return _=Ia,Ia=!1,_}function zn(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var i=l.destroy;l.destroy=void 0,i!==void 0&&Ti(t,n,i)}l=l.next}while(l!==r)}}function ul(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Li(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Vu(e){var t=e.alternate;t!==null&&(e.alternate=null,Vu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[De],delete t[$n],delete t[vi],delete t[Zd],delete t[Jd])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Bu(e){return e.tag===5||e.tag===3||e.tag===4}function Ra(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Bu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ii(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Fr));else if(r!==4&&(e=e.child,e!==null))for(Ii(e,t,n),e=e.sibling;e!==null;)Ii(e,t,n),e=e.sibling}function Ri(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Ri(e,t,n),e=e.sibling;e!==null;)Ri(e,t,n),e=e.sibling}var q=null,Te=!1;function Xe(e,t,n){for(n=n.child;n!==null;)Hu(e,t,n),n=n.sibling}function Hu(e,t,n){if(Fe&&typeof Fe.onCommitFiberUnmount=="function")try{Fe.onCommitFiberUnmount(tl,n)}catch{}switch(n.tag){case 5:le||Bt(n,t);case 6:var r=q,l=Te;q=null,Xe(e,t,n),q=r,Te=l,q!==null&&(Te?(e=q,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):q.removeChild(n.stateNode));break;case 18:q!==null&&(Te?(e=q,n=n.stateNode,e.nodeType===8?Ol(e.parentNode,n):e.nodeType===1&&Ol(e,n),Mn(e)):Ol(q,n.stateNode));break;case 4:r=q,l=Te,q=n.stateNode.containerInfo,Te=!0,Xe(e,t,n),q=r,Te=l;break;case 0:case 11:case 14:case 15:if(!le&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var i=l,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Ti(n,t,o),l=l.next}while(l!==r)}Xe(e,t,n);break;case 1:if(!le&&(Bt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){B(n,t,s)}Xe(e,t,n);break;case 21:Xe(e,t,n);break;case 22:n.mode&1?(le=(r=le)||n.memoizedState!==null,Xe(e,t,n),le=r):Xe(e,t,n);break;default:Xe(e,t,n)}}function ba(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new hf),t.forEach(function(r){var l=Nf.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function ze(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var i=e,o=t,s=o;e:for(;s!==null;){switch(s.tag){case 5:q=s.stateNode,Te=!1;break e;case 3:q=s.stateNode.containerInfo,Te=!0;break e;case 4:q=s.stateNode.containerInfo,Te=!0;break e}s=s.return}if(q===null)throw Error(x(160));Hu(i,o,l),q=null,Te=!1;var u=l.alternate;u!==null&&(u.return=null),l.return=null}catch(d){B(l,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Wu(t,e),t=t.sibling}function Wu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ze(t,e),Oe(e),r&4){try{zn(3,e,e.return),ul(3,e)}catch(w){B(e,e.return,w)}try{zn(5,e,e.return)}catch(w){B(e,e.return,w)}}break;case 1:ze(t,e),Oe(e),r&512&&n!==null&&Bt(n,n.return);break;case 5:if(ze(t,e),Oe(e),r&512&&n!==null&&Bt(n,n.return),e.flags&32){var l=e.stateNode;try{In(l,"")}catch(w){B(e,e.return,w)}}if(r&4&&(l=e.stateNode,l!=null)){var i=e.memoizedProps,o=n!==null?n.memoizedProps:i,s=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{s==="input"&&i.type==="radio"&&i.name!=null&&ps(l,i),ri(s,o);var d=ri(s,i);for(o=0;o<u.length;o+=2){var m=u[o],g=u[o+1];m==="style"?xs(l,g):m==="dangerouslySetInnerHTML"?gs(l,g):m==="children"?In(l,g):Hi(l,m,g,d)}switch(s){case"input":Jl(l,i);break;case"textarea":ms(l,i);break;case"select":var h=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!i.multiple;var y=i.value;y!=null?Wt(l,!!i.multiple,y,!1):h!==!!i.multiple&&(i.defaultValue!=null?Wt(l,!!i.multiple,i.defaultValue,!0):Wt(l,!!i.multiple,i.multiple?[]:"",!1))}l[$n]=i}catch(w){B(e,e.return,w)}}break;case 6:if(ze(t,e),Oe(e),r&4){if(e.stateNode===null)throw Error(x(162));l=e.stateNode,i=e.memoizedProps;try{l.nodeValue=i}catch(w){B(e,e.return,w)}}break;case 3:if(ze(t,e),Oe(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Mn(t.containerInfo)}catch(w){B(e,e.return,w)}break;case 4:ze(t,e),Oe(e);break;case 13:ze(t,e),Oe(e),l=e.child,l.flags&8192&&(i=l.memoizedState!==null,l.stateNode.isHidden=i,!i||l.alternate!==null&&l.alternate.memoizedState!==null||(So=Q())),r&4&&ba(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(le=(d=le)||m,ze(t,e),le=d):ze(t,e),Oe(e),r&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!m&&e.mode&1)for(k=e,m=e.child;m!==null;){for(g=k=m;k!==null;){switch(h=k,y=h.child,h.tag){case 0:case 11:case 14:case 15:zn(4,h,h.return);break;case 1:Bt(h,h.return);var _=h.stateNode;if(typeof _.componentWillUnmount=="function"){r=h,n=h.return;try{t=r,_.props=t.memoizedProps,_.state=t.memoizedState,_.componentWillUnmount()}catch(w){B(r,n,w)}}break;case 5:Bt(h,h.return);break;case 22:if(h.memoizedState!==null){Ma(g);continue}}y!==null?(y.return=h,k=y):Ma(g)}m=m.sibling}e:for(m=null,g=e;;){if(g.tag===5){if(m===null){m=g;try{l=g.stateNode,d?(i=l.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(s=g.stateNode,u=g.memoizedProps.style,o=u!=null&&u.hasOwnProperty("display")?u.display:null,s.style.display=vs("display",o))}catch(w){B(e,e.return,w)}}}else if(g.tag===6){if(m===null)try{g.stateNode.nodeValue=d?"":g.memoizedProps}catch(w){B(e,e.return,w)}}else if((g.tag!==22&&g.tag!==23||g.memoizedState===null||g===e)&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break e;for(;g.sibling===null;){if(g.return===null||g.return===e)break e;m===g&&(m=null),g=g.return}m===g&&(m=null),g.sibling.return=g.return,g=g.sibling}}break;case 19:ze(t,e),Oe(e),r&4&&ba(e);break;case 21:break;default:ze(t,e),Oe(e)}}function Oe(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Bu(n)){var r=n;break e}n=n.return}throw Error(x(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(In(l,""),r.flags&=-33);var i=Ra(e);Ri(e,i,l);break;case 3:case 4:var o=r.stateNode.containerInfo,s=Ra(e);Ii(e,s,o);break;default:throw Error(x(161))}}catch(u){B(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function vf(e,t,n){k=e,Qu(e)}function Qu(e,t,n){for(var r=(e.mode&1)!==0;k!==null;){var l=k,i=l.child;if(l.tag===22&&r){var o=l.memoizedState!==null||hr;if(!o){var s=l.alternate,u=s!==null&&s.memoizedState!==null||le;s=hr;var d=le;if(hr=o,(le=u)&&!d)for(k=l;k!==null;)o=k,u=o.child,o.tag===22&&o.memoizedState!==null?Da(l):u!==null?(u.return=o,k=u):Da(l);for(;i!==null;)k=i,Qu(i),i=i.sibling;k=l,hr=s,le=d}Oa(e)}else l.subtreeFlags&8772&&i!==null?(i.return=l,k=i):Oa(e)}}function Oa(e){for(;k!==null;){var t=k;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:le||ul(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!le)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:Pe(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&ya(t,i,r);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}ya(t,o,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var u=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var m=d.memoizedState;if(m!==null){var g=m.dehydrated;g!==null&&Mn(g)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(x(163))}le||t.flags&512&&Li(t)}catch(h){B(t,t.return,h)}}if(t===e){k=null;break}if(n=t.sibling,n!==null){n.return=t.return,k=n;break}k=t.return}}function Ma(e){for(;k!==null;){var t=k;if(t===e){k=null;break}var n=t.sibling;if(n!==null){n.return=t.return,k=n;break}k=t.return}}function Da(e){for(;k!==null;){var t=k;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{ul(4,t)}catch(u){B(t,n,u)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(u){B(t,l,u)}}var i=t.return;try{Li(t)}catch(u){B(t,i,u)}break;case 5:var o=t.return;try{Li(t)}catch(u){B(t,o,u)}}}catch(u){B(t,t.return,u)}if(t===e){k=null;break}var s=t.sibling;if(s!==null){s.return=t.return,k=s;break}k=t.return}}var xf=Math.ceil,Gr=Ge.ReactCurrentDispatcher,ko=Ge.ReactCurrentOwner,Se=Ge.ReactCurrentBatchConfig,I=0,J=null,K=null,ee=0,he=0,Ht=mt(0),G=0,Kn=null,zt=0,cl=0,jo=0,Pn=null,ce=null,So=0,rn=1/0,Ue=null,Xr=!1,bi=null,st=null,gr=!1,nt=null,Zr=0,Tn=0,Oi=null,Cr=-1,zr=0;function ae(){return I&6?Q():Cr!==-1?Cr:Cr=Q()}function ut(e){return e.mode&1?I&2&&ee!==0?ee&-ee:ef.transition!==null?(zr===0&&(zr=Ts()),zr):(e=R,e!==0||(e=window.event,e=e===void 0?16:Ds(e.type)),e):1}function Re(e,t,n,r){if(50<Tn)throw Tn=0,Oi=null,Error(x(185));Gn(e,n,r),(!(I&2)||e!==J)&&(e===J&&(!(I&2)&&(cl|=n),G===4&&et(e,ee)),me(e,r),n===1&&I===0&&!(t.mode&1)&&(rn=Q()+500,ol&&ht()))}function me(e,t){var n=e.callbackNode;ed(e,t);var r=br(e,e===J?ee:0);if(r===0)n!==null&&Qo(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Qo(n),t===1)e.tag===0?qd(Fa.bind(null,e)):nu(Fa.bind(null,e)),Gd(function(){!(I&6)&&ht()}),n=null;else{switch(Ls(r)){case 1:n=Gi;break;case 4:n=zs;break;case 16:n=Rr;break;case 536870912:n=Ps;break;default:n=Rr}n=ec(n,Ku.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Ku(e,t){if(Cr=-1,zr=0,I&6)throw Error(x(327));var n=e.callbackNode;if(Xt()&&e.callbackNode!==n)return null;var r=br(e,e===J?ee:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=Jr(e,r);else{t=r;var l=I;I|=2;var i=Gu();(J!==e||ee!==t)&&(Ue=null,rn=Q()+500,jt(e,t));do try{wf();break}catch(s){Yu(e,s)}while(!0);so(),Gr.current=i,I=l,K!==null?t=0:(J=null,ee=0,t=G)}if(t!==0){if(t===2&&(l=si(e),l!==0&&(r=l,t=Mi(e,l))),t===1)throw n=Kn,jt(e,0),et(e,r),me(e,Q()),n;if(t===6)et(e,r);else{if(l=e.current.alternate,!(r&30)&&!yf(l)&&(t=Jr(e,r),t===2&&(i=si(e),i!==0&&(r=i,t=Mi(e,i))),t===1))throw n=Kn,jt(e,0),et(e,r),me(e,Q()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(x(345));case 2:yt(e,ce,Ue);break;case 3:if(et(e,r),(r&130023424)===r&&(t=So+500-Q(),10<t)){if(br(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){ae(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=gi(yt.bind(null,e,ce,Ue),t);break}yt(e,ce,Ue);break;case 4:if(et(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var o=31-Ie(r);i=1<<o,o=t[o],o>l&&(l=o),r&=~i}if(r=l,r=Q()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*xf(r/1960))-r,10<r){e.timeoutHandle=gi(yt.bind(null,e,ce,Ue),r);break}yt(e,ce,Ue);break;case 5:yt(e,ce,Ue);break;default:throw Error(x(329))}}}return me(e,Q()),e.callbackNode===n?Ku.bind(null,e):null}function Mi(e,t){var n=Pn;return e.current.memoizedState.isDehydrated&&(jt(e,t).flags|=256),e=Jr(e,t),e!==2&&(t=ce,ce=n,t!==null&&Di(t)),e}function Di(e){ce===null?ce=e:ce.push.apply(ce,e)}function yf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],i=l.getSnapshot;l=l.value;try{if(!be(i(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function et(e,t){for(t&=~jo,t&=~cl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ie(t),r=1<<n;e[n]=-1,t&=~r}}function Fa(e){if(I&6)throw Error(x(327));Xt();var t=br(e,0);if(!(t&1))return me(e,Q()),null;var n=Jr(e,t);if(e.tag!==0&&n===2){var r=si(e);r!==0&&(t=r,n=Mi(e,r))}if(n===1)throw n=Kn,jt(e,0),et(e,t),me(e,Q()),n;if(n===6)throw Error(x(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,yt(e,ce,Ue),me(e,Q()),null}function No(e,t){var n=I;I|=1;try{return e(t)}finally{I=n,I===0&&(rn=Q()+500,ol&&ht())}}function Pt(e){nt!==null&&nt.tag===0&&!(I&6)&&Xt();var t=I;I|=1;var n=Se.transition,r=R;try{if(Se.transition=null,R=1,e)return e()}finally{R=r,Se.transition=n,I=t,!(I&6)&&ht()}}function Eo(){he=Ht.current,M(Ht)}function jt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Yd(n)),K!==null)for(n=K.return;n!==null;){var r=n;switch(io(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Ar();break;case 3:tn(),M(fe),M(ie),ho();break;case 5:mo(r);break;case 4:tn();break;case 13:M(U);break;case 19:M(U);break;case 10:uo(r.type._context);break;case 22:case 23:Eo()}n=n.return}if(J=e,K=e=ct(e.current,null),ee=he=t,G=0,Kn=null,jo=cl=zt=0,ce=Pn=null,wt!==null){for(t=0;t<wt.length;t++)if(n=wt[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=l,r.next=o}n.pending=r}wt=null}return e}function Yu(e,t){do{var n=K;try{if(so(),Sr.current=Yr,Kr){for(var r=$.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}Kr=!1}if(Ct=0,Z=Y=$=null,Cn=!1,Hn=0,ko.current=null,n===null||n.return===null){G=1,Kn=t,K=null;break}e:{var i=e,o=n.return,s=n,u=t;if(t=ee,s.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var d=u,m=s,g=m.tag;if(!(m.mode&1)&&(g===0||g===11||g===15)){var h=m.alternate;h?(m.updateQueue=h.updateQueue,m.memoizedState=h.memoizedState,m.lanes=h.lanes):(m.updateQueue=null,m.memoizedState=null)}var y=Na(o);if(y!==null){y.flags&=-257,Ea(y,o,s,i,t),y.mode&1&&Sa(i,d,t),t=y,u=d;var _=t.updateQueue;if(_===null){var w=new Set;w.add(u),t.updateQueue=w}else _.add(u);break e}else{if(!(t&1)){Sa(i,d,t),Co();break e}u=Error(x(426))}}else if(A&&s.mode&1){var D=Na(o);if(D!==null){!(D.flags&65536)&&(D.flags|=256),Ea(D,o,s,i,t),oo(nn(u,s));break e}}i=u=nn(u,s),G!==4&&(G=2),Pn===null?Pn=[i]:Pn.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var f=Lu(i,u,t);xa(i,f);break e;case 1:s=u;var c=i.type,p=i.stateNode;if(!(i.flags&128)&&(typeof c.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(st===null||!st.has(p)))){i.flags|=65536,t&=-t,i.lanes|=t;var v=Iu(i,s,t);xa(i,v);break e}}i=i.return}while(i!==null)}Zu(n)}catch(j){t=j,K===n&&n!==null&&(K=n=n.return);continue}break}while(!0)}function Gu(){var e=Gr.current;return Gr.current=Yr,e===null?Yr:e}function Co(){(G===0||G===3||G===2)&&(G=4),J===null||!(zt&268435455)&&!(cl&268435455)||et(J,ee)}function Jr(e,t){var n=I;I|=2;var r=Gu();(J!==e||ee!==t)&&(Ue=null,jt(e,t));do try{_f();break}catch(l){Yu(e,l)}while(!0);if(so(),I=n,Gr.current=r,K!==null)throw Error(x(261));return J=null,ee=0,G}function _f(){for(;K!==null;)Xu(K)}function wf(){for(;K!==null&&!Wc();)Xu(K)}function Xu(e){var t=qu(e.alternate,e,he);e.memoizedProps=e.pendingProps,t===null?Zu(e):K=t,ko.current=null}function Zu(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=mf(n,t),n!==null){n.flags&=32767,K=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{G=6,K=null;return}}else if(n=pf(n,t,he),n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);G===0&&(G=5)}function yt(e,t,n){var r=R,l=Se.transition;try{Se.transition=null,R=1,kf(e,t,n,r)}finally{Se.transition=l,R=r}return null}function kf(e,t,n,r){do Xt();while(nt!==null);if(I&6)throw Error(x(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(x(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(td(e,i),e===J&&(K=J=null,ee=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||gr||(gr=!0,ec(Rr,function(){return Xt(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=Se.transition,Se.transition=null;var o=R;R=1;var s=I;I|=4,ko.current=null,gf(e,n),Wu(n,e),$d(mi),Or=!!pi,mi=pi=null,e.current=n,vf(n),Qc(),I=s,R=o,Se.transition=i}else e.current=n;if(gr&&(gr=!1,nt=e,Zr=l),i=e.pendingLanes,i===0&&(st=null),Gc(n.stateNode),me(e,Q()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(Xr)throw Xr=!1,e=bi,bi=null,e;return Zr&1&&e.tag!==0&&Xt(),i=e.pendingLanes,i&1?e===Oi?Tn++:(Tn=0,Oi=e):Tn=0,ht(),null}function Xt(){if(nt!==null){var e=Ls(Zr),t=Se.transition,n=R;try{if(Se.transition=null,R=16>e?16:e,nt===null)var r=!1;else{if(e=nt,nt=null,Zr=0,I&6)throw Error(x(331));var l=I;for(I|=4,k=e.current;k!==null;){var i=k,o=i.child;if(k.flags&16){var s=i.deletions;if(s!==null){for(var u=0;u<s.length;u++){var d=s[u];for(k=d;k!==null;){var m=k;switch(m.tag){case 0:case 11:case 15:zn(8,m,i)}var g=m.child;if(g!==null)g.return=m,k=g;else for(;k!==null;){m=k;var h=m.sibling,y=m.return;if(Vu(m),m===d){k=null;break}if(h!==null){h.return=y,k=h;break}k=y}}}var _=i.alternate;if(_!==null){var w=_.child;if(w!==null){_.child=null;do{var D=w.sibling;w.sibling=null,w=D}while(w!==null)}}k=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,k=o;else e:for(;k!==null;){if(i=k,i.flags&2048)switch(i.tag){case 0:case 11:case 15:zn(9,i,i.return)}var f=i.sibling;if(f!==null){f.return=i.return,k=f;break e}k=i.return}}var c=e.current;for(k=c;k!==null;){o=k;var p=o.child;if(o.subtreeFlags&2064&&p!==null)p.return=o,k=p;else e:for(o=c;k!==null;){if(s=k,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:ul(9,s)}}catch(j){B(s,s.return,j)}if(s===o){k=null;break e}var v=s.sibling;if(v!==null){v.return=s.return,k=v;break e}k=s.return}}if(I=l,ht(),Fe&&typeof Fe.onPostCommitFiberRoot=="function")try{Fe.onPostCommitFiberRoot(tl,e)}catch{}r=!0}return r}finally{R=n,Se.transition=t}}return!1}function Aa(e,t,n){t=nn(n,t),t=Lu(e,t,1),e=at(e,t,1),t=ae(),e!==null&&(Gn(e,1,t),me(e,t))}function B(e,t,n){if(e.tag===3)Aa(e,e,n);else for(;t!==null;){if(t.tag===3){Aa(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(st===null||!st.has(r))){e=nn(n,e),e=Iu(t,e,1),t=at(t,e,1),e=ae(),t!==null&&(Gn(t,1,e),me(t,e));break}}t=t.return}}function jf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=ae(),e.pingedLanes|=e.suspendedLanes&n,J===e&&(ee&n)===n&&(G===4||G===3&&(ee&130023424)===ee&&500>Q()-So?jt(e,0):jo|=n),me(e,t)}function Ju(e,t){t===0&&(e.mode&1?(t=or,or<<=1,!(or&130023424)&&(or=4194304)):t=1);var n=ae();e=Ke(e,t),e!==null&&(Gn(e,t,n),me(e,n))}function Sf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Ju(e,n)}function Nf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(x(314))}r!==null&&r.delete(t),Ju(e,n)}var qu;qu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||fe.current)de=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return de=!1,ff(e,t,n);de=!!(e.flags&131072)}else de=!1,A&&t.flags&1048576&&ru(t,Vr,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Er(e,t),e=t.pendingProps;var l=Jt(t,ie.current);Gt(t,n),l=vo(null,t,r,e,l,n);var i=xo();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,pe(r)?(i=!0,Ur(t)):i=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,fo(t),l.updater=sl,t.stateNode=l,l._reactInternals=t,ji(t,r,e,n),t=Ei(null,t,r,!0,i,n)):(t.tag=0,A&&i&&lo(t),oe(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Er(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=Cf(r),e=Pe(r,e),l){case 0:t=Ni(null,t,r,e,n);break e;case 1:t=Pa(null,t,r,e,n);break e;case 11:t=Ca(null,t,r,e,n);break e;case 14:t=za(null,t,r,Pe(r.type,e),n);break e}throw Error(x(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Pe(r,l),Ni(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Pe(r,l),Pa(e,t,r,l,n);case 3:e:{if(Mu(t),e===null)throw Error(x(387));r=t.pendingProps,i=t.memoizedState,l=i.element,uu(e,t),Wr(t,r,null,n);var o=t.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){l=nn(Error(x(423)),t),t=Ta(e,t,r,n,l);break e}else if(r!==l){l=nn(Error(x(424)),t),t=Ta(e,t,r,n,l);break e}else for(ge=ot(t.stateNode.containerInfo.firstChild),ve=t,A=!0,Le=null,n=au(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(qt(),r===l){t=Ye(e,t,n);break e}oe(e,t,r,n)}t=t.child}return t;case 5:return cu(t),e===null&&_i(t),r=t.type,l=t.pendingProps,i=e!==null?e.memoizedProps:null,o=l.children,hi(r,l)?o=null:i!==null&&hi(r,i)&&(t.flags|=32),Ou(e,t),oe(e,t,o,n),t.child;case 6:return e===null&&_i(t),null;case 13:return Du(e,t,n);case 4:return po(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=en(t,null,r,n):oe(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Pe(r,l),Ca(e,t,r,l,n);case 7:return oe(e,t,t.pendingProps,n),t.child;case 8:return oe(e,t,t.pendingProps.children,n),t.child;case 12:return oe(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,i=t.memoizedProps,o=l.value,b(Br,r._currentValue),r._currentValue=o,i!==null)if(be(i.value,o)){if(i.children===l.children&&!fe.current){t=Ye(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){o=i.child;for(var u=s.firstContext;u!==null;){if(u.context===r){if(i.tag===1){u=He(-1,n&-n),u.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var m=d.pending;m===null?u.next=u:(u.next=m.next,m.next=u),d.pending=u}}i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),wi(i.return,n,t),s.lanes|=n;break}u=u.next}}else if(i.tag===10)o=i.type===t.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(x(341));o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),wi(o,n,t),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===t){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}oe(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,Gt(t,n),l=Ne(l),r=r(l),t.flags|=1,oe(e,t,r,n),t.child;case 14:return r=t.type,l=Pe(r,t.pendingProps),l=Pe(r.type,l),za(e,t,r,l,n);case 15:return Ru(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Pe(r,l),Er(e,t),t.tag=1,pe(r)?(e=!0,Ur(t)):e=!1,Gt(t,n),Tu(t,r,l),ji(t,r,l,n),Ei(null,t,r,!0,e,n);case 19:return Fu(e,t,n);case 22:return bu(e,t,n)}throw Error(x(156,t.tag))};function ec(e,t){return Cs(e,t)}function Ef(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function je(e,t,n,r){return new Ef(e,t,n,r)}function zo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Cf(e){if(typeof e=="function")return zo(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Qi)return 11;if(e===Ki)return 14}return 2}function ct(e,t){var n=e.alternate;return n===null?(n=je(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Pr(e,t,n,r,l,i){var o=2;if(r=e,typeof e=="function")zo(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case bt:return St(n.children,l,i,t);case Wi:o=8,l|=8;break;case Kl:return e=je(12,n,t,l|2),e.elementType=Kl,e.lanes=i,e;case Yl:return e=je(13,n,t,l),e.elementType=Yl,e.lanes=i,e;case Gl:return e=je(19,n,t,l),e.elementType=Gl,e.lanes=i,e;case cs:return dl(n,l,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ss:o=10;break e;case us:o=9;break e;case Qi:o=11;break e;case Ki:o=14;break e;case Ze:o=16,r=null;break e}throw Error(x(130,e==null?e:typeof e,""))}return t=je(o,n,t,l),t.elementType=e,t.type=r,t.lanes=i,t}function St(e,t,n,r){return e=je(7,e,r,t),e.lanes=n,e}function dl(e,t,n,r){return e=je(22,e,r,t),e.elementType=cs,e.lanes=n,e.stateNode={isHidden:!1},e}function Bl(e,t,n){return e=je(6,e,null,t),e.lanes=n,e}function Hl(e,t,n){return t=je(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function zf(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Sl(0),this.expirationTimes=Sl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sl(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Po(e,t,n,r,l,i,o,s,u){return e=new zf(e,t,n,s,u),t===1?(t=1,i===!0&&(t|=8)):t=0,i=je(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},fo(i),e}function Pf(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Rt,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function tc(e){if(!e)return ft;e=e._reactInternals;e:{if(Lt(e)!==e||e.tag!==1)throw Error(x(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(pe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(x(171))}if(e.tag===1){var n=e.type;if(pe(n))return tu(e,n,t)}return t}function nc(e,t,n,r,l,i,o,s,u){return e=Po(n,r,!0,e,l,i,o,s,u),e.context=tc(null),n=e.current,r=ae(),l=ut(n),i=He(r,l),i.callback=t??null,at(n,i,l),e.current.lanes=l,Gn(e,l,r),me(e,r),e}function fl(e,t,n,r){var l=t.current,i=ae(),o=ut(l);return n=tc(n),t.context===null?t.context=n:t.pendingContext=n,t=He(i,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=at(l,t,o),e!==null&&(Re(e,l,o,i),jr(e,l,o)),o}function qr(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Ua(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function To(e,t){Ua(e,t),(e=e.alternate)&&Ua(e,t)}function Tf(){return null}var rc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Lo(e){this._internalRoot=e}pl.prototype.render=Lo.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(x(409));fl(e,t,null,null)};pl.prototype.unmount=Lo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Pt(function(){fl(null,e,null,null)}),t[Qe]=null}};function pl(e){this._internalRoot=e}pl.prototype.unstable_scheduleHydration=function(e){if(e){var t=bs();e={blockedOn:null,target:e,priority:t};for(var n=0;n<qe.length&&t!==0&&t<qe[n].priority;n++);qe.splice(n,0,e),n===0&&Ms(e)}};function Io(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ml(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function $a(){}function Lf(e,t,n,r,l){if(l){if(typeof r=="function"){var i=r;r=function(){var d=qr(o);i.call(d)}}var o=nc(t,r,e,0,null,!1,!1,"",$a);return e._reactRootContainer=o,e[Qe]=o.current,An(e.nodeType===8?e.parentNode:e),Pt(),o}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var s=r;r=function(){var d=qr(u);s.call(d)}}var u=Po(e,0,!1,null,null,!1,!1,"",$a);return e._reactRootContainer=u,e[Qe]=u.current,An(e.nodeType===8?e.parentNode:e),Pt(function(){fl(t,u,n,r)}),u}function hl(e,t,n,r,l){var i=n._reactRootContainer;if(i){var o=i;if(typeof l=="function"){var s=l;l=function(){var u=qr(o);s.call(u)}}fl(t,o,e,l)}else o=Lf(n,t,e,l,r);return qr(o)}Is=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=_n(t.pendingLanes);n!==0&&(Xi(t,n|1),me(t,Q()),!(I&6)&&(rn=Q()+500,ht()))}break;case 13:Pt(function(){var r=Ke(e,1);if(r!==null){var l=ae();Re(r,e,1,l)}}),To(e,1)}};Zi=function(e){if(e.tag===13){var t=Ke(e,134217728);if(t!==null){var n=ae();Re(t,e,134217728,n)}To(e,134217728)}};Rs=function(e){if(e.tag===13){var t=ut(e),n=Ke(e,t);if(n!==null){var r=ae();Re(n,e,t,r)}To(e,t)}};bs=function(){return R};Os=function(e,t){var n=R;try{return R=e,t()}finally{R=n}};ii=function(e,t,n){switch(t){case"input":if(Jl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=il(r);if(!l)throw Error(x(90));fs(r),Jl(r,l)}}}break;case"textarea":ms(e,n);break;case"select":t=n.value,t!=null&&Wt(e,!!n.multiple,t,!1)}};ws=No;ks=Pt;var If={usingClientEntryPoint:!1,Events:[Zn,Ft,il,ys,_s,No]},vn={findFiberByHostInstance:_t,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Rf={bundleType:vn.bundleType,version:vn.version,rendererPackageName:vn.rendererPackageName,rendererConfig:vn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ge.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ns(e),e===null?null:e.stateNode},findFiberByHostInstance:vn.findFiberByHostInstance||Tf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vr.isDisabled&&vr.supportsFiber)try{tl=vr.inject(Rf),Fe=vr}catch{}}ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=If;ye.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Io(t))throw Error(x(200));return Pf(e,t,null,n)};ye.createRoot=function(e,t){if(!Io(e))throw Error(x(299));var n=!1,r="",l=rc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Po(e,1,!1,null,null,n,!1,r,l),e[Qe]=t.current,An(e.nodeType===8?e.parentNode:e),new Lo(t)};ye.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(x(188)):(e=Object.keys(e).join(","),Error(x(268,e)));return e=Ns(t),e=e===null?null:e.stateNode,e};ye.flushSync=function(e){return Pt(e)};ye.hydrate=function(e,t,n){if(!ml(t))throw Error(x(200));return hl(null,e,t,!0,n)};ye.hydrateRoot=function(e,t,n){if(!Io(e))throw Error(x(405));var r=n!=null&&n.hydratedSources||null,l=!1,i="",o=rc;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=nc(t,null,e,1,n??null,l,!1,i,o),e[Qe]=t.current,An(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new pl(t)};ye.render=function(e,t,n){if(!ml(t))throw Error(x(200));return hl(null,e,t,!1,n)};ye.unmountComponentAtNode=function(e){if(!ml(e))throw Error(x(40));return e._reactRootContainer?(Pt(function(){hl(null,null,e,!1,function(){e._reactRootContainer=null,e[Qe]=null})}),!0):!1};ye.unstable_batchedUpdates=No;ye.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!ml(n))throw Error(x(200));if(e==null||e._reactInternals===void 0)throw Error(x(38));return hl(e,t,n,!1,r)};ye.version="18.3.1-next-f1338f8080-20240426";function lc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(lc)}catch(e){console.error(e)}}lc(),ls.exports=ye;var bf=ls.exports,Va=bf;Wl.createRoot=Va.createRoot,Wl.hydrateRoot=Va.hydrateRoot;const Ba=[{id:"home",label:"Home"},{id:"about",label:"About"},{id:"skills",label:"Skills"},{id:"projects",label:"Projects"},{id:"resume",label:"Resume"},{id:"contact",label:"Contact"}];function Of({activePage:e,onNavClick:t,isLoggedIn:n,theme:r,onToggleTheme:l}){const[i,o]=F.useState(!1),[s,u]=F.useState(!1);F.useEffect(()=>{const m=()=>o(window.scrollY>40);return window.addEventListener("scroll",m),()=>window.removeEventListener("scroll",m)},[]);const d=m=>{t(m),u(!1)};return a.jsxs(a.Fragment,{children:[a.jsx("nav",{className:`navbar${i?" navbar--scrolled":""}`,children:a.jsxs("div",{className:"navbar__inner container",children:[a.jsxs("button",{className:"navbar__logo",onClick:()=>d("home"),children:[a.jsx("span",{className:"logo-bracket",children:"<"}),a.jsx("span",{className:"logo-name",children:"Ganga"}),a.jsx("span",{className:"logo-dot",children:"."}),a.jsx("span",{className:"logo-suffix",children:"dev"}),a.jsx("span",{className:"logo-bracket",children:"/>"})]}),a.jsx("button",{className:"theme-toggle",type:"button",onClick:l,"aria-label":r==="dark"?"Switch to light mode":"Switch to dark mode",children:r==="dark"?"Light":"Dark"}),a.jsxs("ul",{className:"navbar__links",children:[Ba.map(m=>a.jsx("li",{children:a.jsx("button",{className:`nav-link${e===m.id?" nav-link--active":""}`,onClick:()=>d(m.id),children:m.label})},m.id)),a.jsx("li",{children:a.jsx("button",{className:`nav-link nav-link--admin${e==="admin"?" nav-link--active":""}`,onClick:()=>d("admin"),children:n?"⚡ Dashboard":"🔒 Admin"})})]}),a.jsxs("button",{className:`navbar__hamburger${s?" open":""}`,onClick:()=>u(!s),"aria-label":"Toggle menu",children:[a.jsx("span",{}),a.jsx("span",{}),a.jsx("span",{})]})]})}),a.jsxs("div",{className:`mobile-menu${s?" mobile-menu--open":""}`,children:[a.jsx("div",{className:"mobile-menu__overlay",onClick:()=>u(!1)}),a.jsxs("div",{className:"mobile-menu__drawer",children:[a.jsxs("div",{className:"mobile-menu__logo",children:[a.jsx("span",{className:"logo-bracket",children:"<"}),a.jsx("span",{className:"logo-name",children:"Alex"}),a.jsx("span",{className:"logo-dot",children:"."}),a.jsx("span",{className:"logo-suffix",children:"dev"}),a.jsx("span",{className:"logo-bracket",children:"/>"})]}),a.jsx("button",{className:"theme-toggle theme-toggle--mobile",type:"button",onClick:l,"aria-label":r==="dark"?"Switch to light mode":"Switch to dark mode",children:r==="dark"?"Light":"Dark"}),a.jsxs("ul",{className:"mobile-menu__links",children:[Ba.map(m=>a.jsx("li",{children:a.jsx("button",{className:`mobile-nav-link${e===m.id?" mobile-nav-link--active":""}`,onClick:()=>d(m.id),children:m.label})},m.id)),a.jsx("li",{children:a.jsx("button",{className:`mobile-nav-link mobile-nav-link--admin${e==="admin"?" mobile-nav-link--active":""}`,onClick:()=>d("admin"),children:n?"⚡ Dashboard":"🔒 Admin"})})]})]})]}),a.jsx("style",{children:`
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          height: var(--nav-height);
          z-index: 1000;
          transition: var(--transition);
          border-bottom: 1px solid transparent;
        }
        .navbar--scrolled {
          background: var(--nav-bg);
          backdrop-filter: blur(20px);
          border-bottom-color: var(--border);
        }
        .navbar__inner {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .navbar__logo {
          background: none;
          border: none;
          cursor: pointer;
          font-family: var(--font-mono);
          font-size: 1.15rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 1px;
          transition: var(--transition);
        }
        .navbar__logo:hover { transform: scale(1.04); }
        .theme-toggle {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid var(--border);
          background: var(--bg-card);
          color: var(--text-primary);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition);
          font-size: 1rem;
        }
        .theme-toggle:hover {
          color: var(--accent);
          background: var(--accent-glow2);
          transform: translateY(-1px);
        }
        .theme-toggle--mobile {
          width: 100%;
          border-radius: var(--radius-sm);
          font-size: 1rem;
          justify-content: flex-start;
          padding: 12px 14px;
        }
        .logo-bracket { color: var(--accent); }
        .logo-name { color: var(--text-primary); }
        .logo-dot { color: var(--accent); }
        .logo-suffix { color: var(--text-secondary); }
        .navbar__links {
          list-style: none;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .nav-link {
          background: none;
          border: none;
          cursor: pointer;
          font-family: var(--font-main);
          font-size: 0.88rem;
          font-weight: 500;
          color: var(--text-secondary);
          padding: 8px 14px;
          border-radius: var(--radius-sm);
          transition: var(--transition);
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 4px; left: 50%;
          transform: translateX(-50%) scaleX(0);
          width: 18px; height: 2px;
          background: var(--accent);
          border-radius: 1px;
          transition: var(--transition);
        }
        .nav-link:hover { color: var(--text-primary); }
        .nav-link:hover::after { transform: translateX(-50%) scaleX(1); }
        .nav-link--active { color: var(--accent) !important; }
        .nav-link--active::after { transform: translateX(-50%) scaleX(1); }
        .nav-link--admin {
          color: var(--accent);
          border: 1px solid var(--border);
          background: var(--accent-glow2);
        }
        .nav-link--admin:hover { background: var(--accent-glow); }
        .navbar__hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
        }
        .navbar__hamburger span {
          display: block;
          width: 22px; height: 2px;
          background: var(--text-primary);
          border-radius: 2px;
          transition: var(--transition);
          transform-origin: center;
        }
        .navbar__hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .navbar__hamburger.open span:nth-child(2) { opacity: 0; }
        .navbar__hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* Mobile */
        .mobile-menu { display: none; }
        .mobile-menu--open { display: block; }
        .mobile-menu__overlay {
          position: fixed; inset: 0;
          background: var(--bg-overlay);
          z-index: 1001;
          backdrop-filter: blur(4px);
        }
        .mobile-menu__drawer {
          position: fixed;
          top: 0; right: 0;
          width: 280px; height: 100vh;
          background: var(--bg-card);
          border-left: 1px solid var(--border);
          z-index: 1002;
          padding: 32px 24px;
          display: flex;
          flex-direction: column;
          gap: 32px;
          animation: slideInRight 0.3s ease;
        }
        .mobile-menu__logo {
          font-family: var(--font-mono);
          font-size: 1.1rem;
          display: flex;
          gap: 1px;
        }
        .mobile-menu__links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .mobile-nav-link {
          background: none;
          border: none;
          cursor: pointer;
          font-family: var(--font-main);
          font-size: 1rem;
          font-weight: 500;
          color: var(--text-secondary);
          padding: 12px 16px;
          border-radius: var(--radius-sm);
          transition: var(--transition);
          width: 100%;
          text-align: left;
        }
        .mobile-nav-link:hover { color: var(--accent); background: var(--accent-glow2); }
        .mobile-nav-link--active { color: var(--accent); background: var(--accent-glow2); }
        .mobile-nav-link--admin { color: var(--accent); }

        @media (max-width: 768px) {
          .navbar__links { display: none; }
          .navbar__hamburger { display: flex; }
        }
      `})]})}const Mf=[{label:"GitHub",href:"https://github.com/ganga-s-anil",icon:"GH"},{label:"LinkedIn",href:"https://www.linkedin.com/in/gangasanil/",icon:"LI"}];function Df({texts:e}){const t=F.useRef(null);return F.useEffect(()=>{let n=0,r=0,l=!1;const i=()=>{const o=e[n];t.current&&(t.current.textContent=o.slice(0,r)),!l&&r<o.length?(r++,setTimeout(i,80)):!l&&r===o.length?(l=!0,setTimeout(i,2e3)):l&&r>0?(r--,setTimeout(i,40)):(l=!1,n=(n+1)%e.length,setTimeout(i,400))};i()},[e]),a.jsx("span",{className:"typewriter-text",ref:t})}function Ff({onNavClick:e}){return a.jsxs("div",{className:"hero",children:[a.jsx("div",{className:"hero__grid"}),a.jsx("div",{className:"hero__glow hero__glow--1"}),a.jsx("div",{className:"hero__glow hero__glow--2"}),a.jsxs("div",{className:"container hero__inner",children:[a.jsxs("div",{className:"hero__content",children:[a.jsxs("span",{className:"hero__eyebrow mono",children:[a.jsx("span",{className:"text-accent",children:"~/"})," hello, world"]}),a.jsxs("h1",{className:"hero__name",children:["Ganga",a.jsx("br",{}),a.jsx("span",{className:"text-accent",children:"S Anil"})]}),a.jsxs("p",{className:"hero__role",children:[a.jsx(Df,{texts:["Frontend Developer","UI/UX Enthusiast"]}),a.jsx("span",{className:"cursor-blink",children:"|"})]}),a.jsx("p",{className:"hero__bio",children:"I build fast, accessible, and beautifully designed web experiences. Passionate about clean code, thoughtful architecture, and interfaces that people love using."}),a.jsxs("div",{className:"hero__cta",children:[a.jsx("button",{className:"btn btn-primary",onClick:()=>e("contact"),children:"Contact Me"}),a.jsx("a",{href:"/resume.jpeg",download:"Ganga_S_Anil_Resume",className:"btn btn-outline",children:"↓ Download CV"})]}),a.jsx("div",{className:"hero__socials",children:Mf.map(t=>a.jsx("a",{href:t.href,target:"_blank",rel:"noopener noreferrer",className:"social-link","aria-label":t.label,children:t.icon},t.label))})]}),a.jsxs("div",{className:"hero__avatar-wrap",children:[a.jsx("div",{className:"hex-ring hex-ring--outer"}),a.jsx("div",{className:"hex-ring hex-ring--mid"}),a.jsx("div",{className:"hex-avatar",children:a.jsx("div",{className:"hex-avatar__inner",children:a.jsx("div",{className:"hex-avatar__img",children:a.jsxs("svg",{viewBox:"0 0 160 160",fill:"none",children:[a.jsx("circle",{cx:"80",cy:"60",r:"32",style:{fill:"var(--accent-glow)",stroke:"var(--accent-glow-strong)",strokeWidth:1.5}}),a.jsx("circle",{cx:"80",cy:"60",r:"24",style:{fill:"var(--accent-glow-xsoft)"}}),a.jsx("ellipse",{cx:"80",cy:"130",rx:"50",ry:"28",style:{fill:"var(--accent-glow-xsoft)",stroke:"var(--accent-glow-strong)",strokeWidth:1.5}}),a.jsx("text",{x:"80",y:"68",textAnchor:"middle",style:{fill:"var(--accent)",fontSize:28,fontFamily:"monospace"},children:"G"})]})})})}),a.jsxs("div",{className:"float-badge float-badge--1",children:[a.jsx("span",{}),a.jsx("small",{})]}),a.jsxs("div",{className:"float-badge float-badge--2",children:[a.jsx("span",{}),a.jsx("small",{})]}),a.jsxs("div",{className:"float-badge float-badge--3",children:[a.jsx("span",{}),a.jsx("small",{})]})]})]}),a.jsxs("a",{href:"#about",className:"hero__scroll",onClick:t=>{t.preventDefault(),e("about")},children:[a.jsx("div",{className:"scroll-mouse",children:a.jsx("div",{className:"scroll-wheel"})}),a.jsx("span",{children:"Scroll"})]}),a.jsx("style",{children:`
        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          overflow: hidden;
          padding: calc(var(--nav-height) + 40px) 0 80px;
        }
        .hero__grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(var(--accent-glow-soft) 1px, transparent 1px),
            linear-gradient(90deg, var(--accent-glow-soft) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
        }
        .hero__glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }
        .hero__glow--1 {
          width: 500px; height: 500px;
          background: var(--accent-glow-xsoft);
          top: -100px; right: -100px;
          animation: float 8s ease-in-out infinite;
        }
        .hero__glow--2 {
          width: 400px; height: 400px;
          background: var(--accent-blue-soft);
          bottom: -80px; left: -80px;
          animation: float 10s ease-in-out infinite reverse;
        }
        .hero__inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 80px;
          position: relative;
          z-index: 1;
        }
        .hero__content {
          animation: slideInLeft 0.8s ease both;
        }
        .hero__eyebrow {
          display: inline-block;
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 20px;
          letter-spacing: 0.08em;
        }
        .hero__name {
          font-size: clamp(3rem, 6vw, 5rem);
          font-weight: 700;
          line-height: 1.05;
          margin-bottom: 20px;
        }
        .hero__role {
          font-family: var(--font-mono);
          font-size: 1.1rem;
          color: var(--text-secondary);
          margin-bottom: 24px;
          min-height: 1.6em;
        }
        .typewriter-text { color: var(--accent); }
        .cursor-blink {
          color: var(--accent);
          animation: blink 1s step-end infinite;
        }
        .hero__bio {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.75;
          max-width: 480px;
          margin-bottom: 36px;
        }
        .hero__cta {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 40px;
        }
        .hero__socials {
          display: flex;
          gap: 12px;
        }
        .social-link {
          width: 40px; height: 40px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          background: var(--bg-card);
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          color: var(--text-secondary);
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 600;
          transition: var(--transition);
        }
        .social-link:hover {
          color: var(--accent);
          border-color: var(--accent);
          background: var(--accent-glow);
          transform: translateY(-3px);
          box-shadow: var(--shadow-accent);
        }

        /* Hexagon Avatar */
        .hero__avatar-wrap {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          animation: slideInRight 0.8s ease 0.2s both;
        }
        .hex-avatar {
          width: 260px; height: 300px;
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          background: linear-gradient(145deg, var(--bg-card), var(--bg-secondary));
          border: 2px solid var(--accent);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 2;
          animation: glowPulse 4s ease-in-out infinite;
        }
        .hex-avatar__inner {
          width: 92%; height: 92%;
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          background: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .hex-avatar__img {
          width: 80%; height: 80%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hex-avatar__img svg { width: 100%; height: 100%; }
        .hex-ring {
          position: absolute;
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          z-index: 1;
          opacity: 0.3;
          animation: float 6s ease-in-out infinite;
        }
        .hex-ring--outer {
          width: 300px; height: 346px;
          background: transparent;
          border: 1px solid var(--accent);
          animation-delay: 0s;
        }
        .hex-ring--mid {
          width: 320px; height: 369px;
          background: transparent;
          border: 1px solid var(--accent);
          opacity: 0.1;
          animation-delay: -3s;
        }
        .float-badge {
          position: absolute;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 10px 16px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          z-index: 3;
          backdrop-filter: blur(8px);
        }
        .float-badge span {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--accent);
          line-height: 1;
        }
        .float-badge small {
          font-size: 0.7rem;
          color: var(--text-muted);
        }
        .float-badge--1 {
          top: 10px; right: -10px;
          animation: float 5s ease-in-out infinite;
        }
        .float-badge--2 {
          bottom: 40px; right: -20px;
          animation: float 6s ease-in-out infinite 1s;
        }
        .float-badge--3 {
          bottom: 40px; left: -10px;
          animation: float 7s ease-in-out infinite 2s;
        }

        /* Scroll hint */
        .hero__scroll {
          position: absolute;
          bottom: 32px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          color: var(--text-muted);
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          animation: fadeIn 1s ease 1s both;
          transition: var(--transition);
        }
        .hero__scroll:hover { color: var(--accent); }
        .scroll-mouse {
          width: 22px; height: 36px;
          border: 2px solid currentColor;
          border-radius: 11px;
          display: flex;
          justify-content: center;
          padding-top: 6px;
        }
        .scroll-wheel {
          width: 4px; height: 8px;
          background: currentColor;
          border-radius: 2px;
          animation: scrollDown 1.8s ease-in-out infinite;
        }
        @keyframes scrollDown {
          0%   { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(12px); }
        }

        @media (max-width: 900px) {
          .hero__inner {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 48px;
          }
          .hero__bio { margin: 0 auto 36px; }
          .hero__cta, .hero__socials { justify-content: center; }
          .float-badge--1 { top: -20px; right: 20px; }
          .float-badge--2 { bottom: -20px; right: 20px; }
          .float-badge--3 { bottom: -20px; left: 20px; }
          .hero__avatar-wrap { order: -1; }
        }
        @media (max-width: 480px) {
          .hero__name { font-size: 2.4rem; }
          .hex-avatar { width: 200px; height: 232px; }
          .hex-ring--outer { width: 230px; height: 266px; }
          .hex-ring--mid { width: 250px; height: 289px; }
        }
      `})]})}const Af=[{label:"Name",value:"Ganga S Anil"},{label:"Email",value:"gangaanil2007xyz@gmail.com"}],Uf=[{degree:"B.Tech Information Technology",school:"LBS Institute of Technology for Women, Thiruvananthapuram",year:"2025 – 2029",desc:"Pursuing a Bachelor of Technology in Information Technology, with a focus on software development. Expected graduation in 2029."}];function $f(){return a.jsxs("div",{className:"section about",children:[a.jsxs("div",{className:"container",children:[a.jsxs("div",{className:"section-header",children:[a.jsx("span",{className:"section-label",children:"01 — About"}),a.jsxs("h2",{className:"section-title",children:["Who I ",a.jsx("span",{children:"Am"})]}),a.jsx("p",{className:"section-subtitle",children:"A curious developer who loves turning ideas into functional, well-designed applications and growing through every project."}),a.jsx("div",{className:"accent-line"})]}),a.jsxs("div",{className:"about__grid",children:[a.jsxs("div",{className:"about__left",children:[a.jsx("div",{className:"about__summary card",children:a.jsxs("p",{children:["I'm a ",a.jsx("strong",{className:"text-accent",children:" Frontend Developer"})," and Engineering Student passionate about building modern, responsive, and user-friendly web applications. I enjoy turning ideas into interactive experiences using technologies like React, JavaScript, HTML, and CSS. Currently, I'm expanding my skills through hands-on projects and continuously learning new technologies to become a better developer every day."]})}),a.jsx("div",{className:"about__info-grid",children:Af.map(e=>a.jsxs("div",{className:"info-item",children:[a.jsx("span",{className:"info-label",children:e.label}),a.jsx("span",{className:"info-value",children:e.value})]},e.label))})]}),a.jsx("div",{className:"about__right",children:a.jsxs("div",{className:"timeline-block",children:[a.jsxs("h3",{className:"timeline-title",children:[a.jsx("span",{className:"text-accent",children:"◆"})," Education"]}),Uf.map((e,t)=>a.jsxs("div",{className:"timeline-item",children:[a.jsx("div",{className:"timeline-dot"}),a.jsxs("div",{className:"timeline-content card",children:[a.jsxs("div",{className:"timeline-header",children:[a.jsx("strong",{children:e.degree}),a.jsx("span",{className:"timeline-year mono",children:e.year})]}),a.jsx("span",{className:"timeline-school text-accent",children:e.school}),a.jsx("p",{className:"timeline-desc",children:e.desc})]})]},t))]})})]})]}),a.jsx("style",{children:`
        .about__grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 48px;
          align-items: start;
        }
        .about__summary {
          padding: 28px;
          margin-bottom: 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .about__summary p {
          color: var(--text-secondary);
          line-height: 1.75;
          font-size: 0.97rem;
        }
        .about__summary strong { color: var(--accent); font-weight: 600; }
        .about__info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .info-item {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 14px 16px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          transition: var(--transition);
        }
        .info-item:hover {
          border-color: var(--border-hover);
          transform: translateY(-2px);
        }
        .info-label {
          font-size: 0.72rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-family: var(--font-mono);
        }
        .info-value {
          font-size: 0.92rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        /* Timeline */
        .timeline-block { margin-bottom: 36px; }
        .timeline-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
          letter-spacing: 0.02em;
        }
        .timeline-item {
          position: relative;
          padding-left: 20px;
          margin-bottom: 16px;
        }
        .timeline-item::before {
          content: '';
          position: absolute;
          left: 7px; top: 28px;
          bottom: -16px;
          width: 1px;
          background: var(--border);
        }
        .timeline-item:last-child::before { display: none; }
        .timeline-dot {
          position: absolute;
          left: 0; top: 18px;
          width: 14px; height: 14px;
          border-radius: 50%;
          background: var(--accent);
          border: 3px solid var(--bg-primary);
          box-shadow: 0 0 10px var(--accent-highlight);
        }
        .timeline-content {
          padding: 18px 20px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .timeline-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 8px;
          flex-wrap: wrap;
        }
        .timeline-header strong {
          font-size: 0.92rem;
          font-weight: 600;
          color: var(--text-primary);
        }
        .timeline-year {
          font-size: 0.75rem;
          color: var(--text-muted);
          white-space: nowrap;
        }
        .timeline-school {
          font-size: 0.82rem;
          font-weight: 600;
        }
        .timeline-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-top: 4px;
        }

        @media (max-width: 900px) {
          .about__grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 480px) {
          .about__info-grid { grid-template-columns: 1fr; }
        }
      `})]})}const Vf=[{category:"Frontend",icon:"⬡",skills:[{name:"HTML5",level:95,color:"#e34c26"},{name:"CSS3",level:90,color:"#264de4"},{name:"JavaScript",level:92,color:"#f7df1e"},{name:"React",level:88,color:"#61dafb"}]},{category:"Tools & Design",icon:"⬡",skills:[{name:"Git & GitHub",level:90,color:"#f05032"},{name:"Figma",level:80,color:"#f24e1e"},{name:"Responsive Design",level:93,color:"#00ff88"},{name:"UI/UX Design",level:78,color:"#ff7262"}]}];function Bf({name:e,level:t,color:n}){return a.jsxs("div",{className:"skill-bar",children:[a.jsxs("div",{className:"skill-bar__header",children:[a.jsx("span",{className:"skill-bar__name",children:e}),a.jsxs("span",{className:"skill-bar__pct",children:[t,"%"]})]}),a.jsx("div",{className:"skill-bar__track",children:a.jsx("div",{className:"skill-bar__fill",style:{"--fill":`${t}%`,"--color":n}})})]})}const Hf=["React","JavaScript","Git","Figma","Linux","HTML5","CSS3",,];function Wf(){return a.jsxs("div",{className:"section skills",children:[a.jsxs("div",{className:"container",children:[a.jsxs("div",{className:"section-header",children:[a.jsx("span",{className:"section-label",children:"02 — Skills"}),a.jsxs("h2",{className:"section-title",children:["What I ",a.jsx("span",{children:"Work With"})]}),a.jsx("p",{className:"section-subtitle",children:"A toolkit built over 4 years of professional work, side projects, and endless curiosity."}),a.jsx("div",{className:"accent-line"})]}),a.jsx("div",{className:"skills__groups",children:Vf.map(e=>a.jsxs("div",{className:"skill-group card",children:[a.jsxs("div",{className:"skill-group__header",children:[a.jsx("span",{className:"skill-group__icon text-accent",children:e.icon}),a.jsx("h3",{className:"skill-group__title",children:e.category})]}),a.jsx("div",{className:"skill-bars",children:e.skills.map(t=>a.jsx(Bf,{...t},t.name))})]},e.category))}),a.jsxs("div",{className:"skills__tags",children:[a.jsx("h3",{className:"skills__tags-title mono text-muted",children:"// also familiar with"}),a.jsx("div",{className:"tech-tags",children:Hf.map(e=>a.jsx("span",{className:"tech-tag",children:e},e))})]})]}),a.jsx("style",{children:`
        .skills__groups {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 56px;
        }
        .skill-group {
          padding: 28px 24px;
        }
        .skill-group__header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
        }
        .skill-group__icon { font-size: 1.4rem; }
        .skill-group__title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
        }
        .skill-bars {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .skill-bar__header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 6px;
        }
        .skill-bar__name {
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-secondary);
        }
        .skill-bar__pct {
          font-size: 0.78rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
        }
        .skill-bar__track {
          height: 5px;
          background: var(--bg-card-soft);
          border-radius: 3px;
          overflow: hidden;
        }
        .skill-bar__fill {
          height: 100%;
          width: var(--fill);
          background: linear-gradient(90deg, var(--accent), var(--color));
          border-radius: 3px;
          animation: growBar 1.2s cubic-bezier(0.4, 0, 0.2, 1) both;
          transform-origin: left;
        }
        @keyframes growBar {
          from { width: 0; }
          to   { width: var(--fill); }
        }

        /* Tags */
        .skills__tags { text-align: center; }
        .skills__tags-title {
          font-size: 0.82rem;
          margin-bottom: 20px;
          letter-spacing: 0.05em;
        }
        .tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
        }
        .tech-tag {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          padding: 6px 14px;
          border-radius: 20px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          color: var(--text-secondary);
          transition: var(--transition);
          cursor: default;
        }
        .tech-tag:hover {
          color: var(--accent);
          border-color: var(--accent);
          background: var(--accent-glow2);
          transform: translateY(-2px);
        }

        @media (max-width: 1024px) {
          .skills__groups { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 640px) {
          .skills__groups { grid-template-columns: 1fr; }
        }
      `})]})}const Qf=[{id:1,title:"Skinth — AI Skincare Assistant",desc:"An AI-powered skincare ecommerce platform that offers personalized product recommendations based on skin concerns and ingredients. It includes product browsing, cart and checkout, order tracking, an AI chatbot assistant, and a smart expiry tracker to help users manage skincare safely and effectively.",tech:["React","Node.js","Socket.io","MongoDB"],github:"https://github.com/ganga-s-anil/skinth-app",accent:"#00ff88",icon:"⬡",featured:!0}];function Kf({project:e}){return a.jsxs("div",{className:"project-card card",style:{"--p-accent":e.accent},children:[a.jsxs("div",{className:"project-img",children:[a.jsxs("div",{className:"project-img__placeholder",children:[a.jsx("span",{className:"project-img__icon",style:{color:e.accent},children:e.icon}),a.jsxs("span",{className:"project-img__num mono",children:["0",e.id]})]}),e.featured&&a.jsx("span",{className:"project-featured",children:"Featured"})]}),a.jsxs("div",{className:"project-body",children:[a.jsx("h3",{className:"project-title",children:e.title}),a.jsx("p",{className:"project-desc",children:e.desc}),a.jsx("div",{className:"project-tech",children:e.tech.map(t=>a.jsx("span",{className:"tech-pill",children:t},t))}),a.jsx("div",{className:"project-links",children:a.jsx("a",{href:e.github,target:"_blank",rel:"noopener noreferrer",className:"btn btn-ghost",style:{fontSize:"0.82rem",padding:"8px 16px"},children:"⌥ GitHub"})})]})]})}function Yf(){return a.jsxs("div",{className:"section projects",children:[a.jsxs("div",{className:"container",children:[a.jsxs("div",{className:"section-header",children:[a.jsx("span",{className:"section-label",children:"03 — Projects"}),a.jsxs("h2",{className:"section-title",children:["Things I've ",a.jsx("span",{children:"Built"})]}),a.jsx("p",{className:"section-subtitle",children:"A selection of projects I'm proud of — from side experiments to production products."}),a.jsx("div",{className:"accent-line"})]}),a.jsx("div",{className:"projects__grid",children:Qf.map(e=>a.jsx(Kf,{project:e},e.id))})]}),a.jsx("style",{children:`
        
        .filter-btn {
          background: var(--bg-card);
          border: 1px solid var(--border);
          color: var(--text-secondary);
          padding: 8px 18px;
          border-radius: 20px;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          cursor: pointer;
          transition: var(--transition);
        }
        .filter-btn:hover { color: var(--accent); border-color: var(--accent); }
        .filter-btn--active {
          background: var(--accent-glow);
          color: var(--accent);
          border-color: var(--accent);
        }
        .projects__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .project-card {
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .project-card:hover { transform: translateY(-6px); }
        .project-img {
          height: 180px;
          background: linear-gradient(135deg, var(--bg-secondary), var(--bg-primary));
          position: relative;
          overflow: hidden;
        }
        .project-img__placeholder {
          width: 100%; height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .project-img__icon { font-size: 3rem; opacity: 0.7; }
        .project-img__num {
          font-size: 0.7rem;
          color: var(--text-muted);
          letter-spacing: 0.2em;
        }
        .project-img__overlay {
          position: absolute; inset: 0;
          background: var(--project-overlay-bg);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: var(--transition);
        }
        .project-card:hover .project-img__overlay { opacity: 1; }
        .overlay-btn {
          background: var(--accent);
          color: var(--button-primary-text);
          padding: 10px 22px;
          border-radius: var(--radius-sm);
          text-decoration: none;
          font-weight: 700;
          font-size: 0.85rem;
          transform: translateY(8px);
          transition: var(--transition);
        }
        .project-card:hover .overlay-btn { transform: translateY(0); }
        .project-featured {
          position: absolute;
          top: 12px; right: 12px;
          background: var(--accent);
          color: var(--button-primary-text);
          font-size: 0.68rem;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: 20px;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .project-body {
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          flex: 1;
        }
        .project-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.3;
        }
        .project-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.65;
          flex: 1;
        }
        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .tech-pill {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          padding: 3px 10px;
          border-radius: 12px;
          background: var(--bg-secondary);
          color: var(--text-muted);
          border: 1px solid var(--border);
        }
        .project-links {
          display: flex;
          gap: 10px;
          margin-top: 4px;
        }

        @media (max-width: 1024px) {
          .projects__grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 640px) {
          .projects__grid { grid-template-columns: 1fr; }
        }
      `})]})}function Gf(){return a.jsxs("div",{className:"section resume",children:[a.jsxs("div",{className:"container",children:[a.jsxs("div",{className:"section-header",children:[a.jsx("span",{className:"section-label",children:"04 — Resume"}),a.jsxs("h2",{className:"section-title",children:["My ",a.jsx("span",{children:"Resume"})]}),a.jsx("p",{className:"section-subtitle",children:"A snapshot of my skills and accomplishments — ready to download."}),a.jsx("div",{className:"accent-line"})]}),a.jsxs("div",{className:"resume__layout",children:[a.jsxs("div",{className:"resume__preview card",children:[a.jsxs("div",{className:"resume__mock",children:[a.jsxs("div",{className:"resume__mock-header",children:[a.jsx("div",{className:"mock-avatar"}),a.jsxs("div",{className:"mock-lines",children:[a.jsx("div",{className:"mock-line mock-line--name"}),a.jsx("div",{className:"mock-line mock-line--role"}),a.jsx("div",{className:"mock-line mock-line--contact"})]})]}),a.jsx("div",{className:"mock-divider"}),a.jsx("div",{className:"mock-sections",children:[80,60,90,50,70].map((e,t)=>a.jsx("div",{className:"mock-text",style:{width:`${e}%`}},t))}),a.jsx("div",{className:"mock-sections",style:{marginTop:16},children:[65,85,55,75].map((e,t)=>a.jsx("div",{className:"mock-text",style:{width:`${e}%`}},t))}),a.jsxs("div",{className:"resume__stamp",children:[a.jsx("span",{children:"Ganga"}),a.jsx("span",{children:"S. Anil"}),a.jsx("div",{className:"stamp-ring"})]})]}),a.jsx("div",{className:"resume__corner"})]}),a.jsxs("div",{className:"resume__info",children:[a.jsx("h3",{className:"resume__info-title",children:"Ready to bring value to your team."}),a.jsx("p",{className:"resume__info-desc",children:"My resume covers my technical skills and education. Updated as of February 2026."}),a.jsxs("div",{className:"resume__actions",children:[a.jsx("a",{href:"/resume.jpeg",download:"Ganga_S._Anil_Resume.pdf",className:"btn btn-primary",children:"↓ Download Resume (PDF)"}),a.jsx("a",{href:"/resume.jpeg",target:"_blank",rel:"noopener noreferrer",className:"btn btn-outline",children:"↗ View Online"})]}),a.jsxs("p",{className:"resume__note mono",children:[a.jsx("span",{className:"text-accent",children:"// "}),"Last updated: February 2026 · PDF, 1 page, 180 KB"]})]})]})]}),a.jsx("style",{children:`
        .resume__layout {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 56px;
          align-items: center;
        }

        /* Preview */
        .resume__preview {
          position: relative;
          padding: 0;
          overflow: hidden;
          aspect-ratio: 3/4;
          max-height: 480px;
        }
        .resume__mock {
          padding: 28px 24px;
          height: 100%;
          position: relative;
          background: linear-gradient(160deg, var(--bg-card), var(--bg-secondary));
        }
        .resume__mock-header {
          display: flex;
          gap: 16px;
          align-items: flex-start;
          margin-bottom: 20px;
        }
        .mock-avatar {
          width: 52px; height: 52px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent-dim), var(--accent-glow-strong));
          flex-shrink: 0;
        }
        .mock-lines { flex: 1; display: flex; flex-direction: column; gap: 8px; padding-top: 4px; }
        .mock-line {
          height: 10px;
          background: var(--bg-card-soft-strong);
          border-radius: 4px;
        }
        .mock-line--name { width: 60%; background: var(--accent-glow-strong); height: 12px; }
        .mock-line--role { width: 45%; }
        .mock-line--contact { width: 75%; }
        .mock-divider {
          height: 1px;
          background: var(--border);
          margin-bottom: 16px;
        }
        .mock-sections { display: flex; flex-direction: column; gap: 8px; }
        .mock-text {
          height: 8px;
          background: var(--bg-card-soft-light);
          border-radius: 3px;
        }
        .resume__stamp {
          position: absolute;
          bottom: 28px; right: 28px;
          width: 80px; height: 80px;
          border-radius: 50%;
          border: 2px solid var(--accent);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2px;
          animation: glowPulse 3s ease-in-out infinite;
        }
        .resume__stamp span {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--accent);
          line-height: 1;
        }
        .stamp-ring {
          position: absolute; inset: -6px;
          border-radius: 50%;
          border: 1px dashed var(--accent-glow-strong);
          animation: spin 10s linear infinite;
        }
        .resume__corner {
          position: absolute;
          top: 0; right: 0;
          width: 48px; height: 48px;
          background: linear-gradient(135deg, transparent 50%, var(--accent) 50%);
          opacity: 0.5;
        }

        /* Info */
        .resume__info-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.3;
          margin-bottom: 16px;
        }
        .resume__info-desc {
          color: var(--text-secondary);
          line-height: 1.75;
          font-size: 0.97rem;
          margin-bottom: 32px;
        }
        .resume__highlights {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          margin-bottom: 32px;
        }
        .highlight-item {
          padding: 16px 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          text-align: center;
        }
        .highlight-icon { font-size: 1.1rem; margin-bottom: 4px; }
        .highlight-value {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1;
        }
        .highlight-label {
          font-size: 0.7rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .resume__actions {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 20px;
        }
        .resume__note {
          font-size: 0.78rem;
          color: var(--text-muted);
        }

        @media (max-width: 900px) {
          .resume__layout { grid-template-columns: 1fr; }
          .resume__preview { max-height: 300px; }
          .resume__highlights { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 480px) {
          .resume__highlights { grid-template-columns: repeat(2, 1fr); }
        }
      `})]})}const Ha={name:"",email:"",phone:"",subject:"",message:""},Xf=[{icon:"📧",label:"Email",value:"gangaanil2007xyz@gmail.com"},{icon:"📍",label:"Location",value:"Kerala, India"},{icon:"💼",label:"LinkedIn",value:"https://www.linkedin.com/in/gangasanil/"},{icon:"🐙",label:"GitHub",value:"https://github.com/ganga-s-anil"}];function Zf(e){const t={};return e.name.trim()||(t.name="Name is required."),e.email.trim()?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email)||(t.email="Enter a valid email address."):t.email="Email is required.",e.phone.trim()?/^[0-9+\-\s()]{7,15}$/.test(e.phone)||(t.phone="Enter a valid phone number."):t.phone="Phone is required.",e.subject.trim()||(t.subject="Subject is required."),e.message.trim()?e.message.trim().length<20&&(t.message="Message must be at least 20 characters."):t.message="Message is required.",t}function Jf(e){const t=JSON.parse(localStorage.getItem("contactResponses")||"[]"),n={id:t.length>0?Math.max(...t.map(r=>r.id))+1:1,name:e.name.trim(),email:e.email.trim(),phone:e.phone.trim(),subject:e.subject.trim(),message:e.message.trim(),timestamp:new Date().toISOString()};return t.push(n),localStorage.setItem("contactResponses",JSON.stringify(t)),n}function qf({showToast:e}){const[t,n]=F.useState(Ha),[r,l]=F.useState({}),[i,o]=F.useState(!1),s=d=>{const{name:m,value:g}=d.target;n(h=>({...h,[m]:g})),r[m]&&l(h=>({...h,[m]:""}))},u=d=>{d.preventDefault();const m=Zf(t);if(Object.keys(m).length>0){l(m);return}o(!0),setTimeout(()=>{Jf(t),n(Ha),l({}),o(!1),e("Message sent! I'll get back to you soon.","success")},1e3)};return a.jsxs("div",{className:"section contact",children:[a.jsxs("div",{className:"container",children:[a.jsxs("div",{className:"section-header",children:[a.jsx("span",{className:"section-label",children:"05 — Contact"}),a.jsxs("h2",{className:"section-title",children:["Let's ",a.jsx("span",{children:"Talk"})]}),a.jsx("p",{className:"section-subtitle",children:"Have a project in mind, or just want to say hello? I'd love to hear from you."}),a.jsx("div",{className:"accent-line"})]}),a.jsxs("div",{className:"contact__layout",children:[a.jsxs("div",{className:"contact__info",children:[a.jsx("h3",{className:"contact__info-heading",children:"Open to new opportunities"}),a.jsx("p",{className:"contact__info-body",children:"Whether it's a freelance contract, or a collaboration — drop me a message and let's explore what we can build together."}),a.jsx("div",{className:"contact__cards",children:Xf.map(d=>a.jsxs("div",{className:"contact-card card",children:[a.jsx("span",{className:"contact-card__icon",children:d.icon}),a.jsxs("div",{children:[a.jsx("span",{className:"contact-card__label",children:d.label}),a.jsx("span",{className:"contact-card__value",children:d.value})]})]},d.label))}),a.jsxs("div",{className:"contact__status",children:[a.jsx("span",{className:"status-dot"}),a.jsx("span",{children:"Available for internships and freelance opportunities"})]})]}),a.jsx("div",{className:"contact__form-wrap card",children:a.jsxs("form",{onSubmit:u,className:"contact__form",noValidate:!0,children:[a.jsxs("div",{className:"form-row",children:[a.jsxs("div",{className:"form-group",children:[a.jsx("label",{htmlFor:"name",children:"Name *"}),a.jsx("input",{id:"name",name:"name",type:"text",placeholder:"Arun Kumar",value:t.name,onChange:s,className:r.name?"error":"",autoComplete:"name"}),r.name&&a.jsx("span",{className:"error-msg",children:r.name})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{htmlFor:"email",children:"Email *"}),a.jsx("input",{id:"email",name:"email",type:"email",placeholder:"arunkumar@gmail.com",value:t.email,onChange:s,className:r.email?"error":"",autoComplete:"email"}),r.email&&a.jsx("span",{className:"error-msg",children:r.email})]})]}),a.jsxs("div",{className:"form-row",children:[a.jsxs("div",{className:"form-group",children:[a.jsx("label",{htmlFor:"phone",children:"Phone *"}),a.jsx("input",{id:"phone",name:"phone",type:"tel",placeholder:"Your Phone Number",value:t.phone,onChange:s,className:r.phone?"error":"",autoComplete:"tel"}),r.phone&&a.jsx("span",{className:"error-msg",children:r.phone})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{htmlFor:"subject",children:"Subject *"}),a.jsx("input",{id:"subject",name:"subject",type:"text",placeholder:"Project Inquiry",value:t.subject,onChange:s,className:r.subject?"error":""}),r.subject&&a.jsx("span",{className:"error-msg",children:r.subject})]})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{htmlFor:"message",children:"Message *"}),a.jsx("textarea",{id:"message",name:"message",placeholder:"Tell me about your project or idea...",value:t.message,onChange:s,className:r.message?"error":"",rows:5}),r.message&&a.jsx("span",{className:"error-msg",children:r.message})]}),a.jsx("button",{type:"submit",className:`btn btn-primary contact-submit${i?" sending":""}`,disabled:i,children:i?a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"spinner"})," Sending..."]}):"→ Send Message"})]})})]})]}),a.jsx("style",{children:`
        .contact__layout {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 48px;
          align-items: start;
        }
        .contact__info-heading {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 14px;
        }
        .contact__info-body {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.7;
          margin-bottom: 28px;
        }
        .contact__cards {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 28px;
        }
        .contact-card {
          padding: 14px 18px;
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .contact-card__icon { font-size: 1.2rem; }
        .contact-card__label {
          display: block;
          font-size: 0.7rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-family: var(--font-mono);
        }
        .contact-card__value {
          display: block;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
        }
        .contact__status {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .status-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 8px var(--accent);
          animation: glowPulse 2s ease-in-out infinite;
        }

        /* Form */
        .contact__form-wrap { padding: 32px 28px; }
        .contact__form { display: flex; flex-direction: column; gap: 20px; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .contact-submit {
          align-self: flex-start;
          padding: 13px 32px;
          font-size: 0.92rem;
        }
        .contact-submit.sending { opacity: 0.75; cursor: wait; }
        .spinner {
          display: inline-block;
          width: 14px; height: 14px;
          border: 2px solid var(--spinner-border);
          border-top-color: var(--spinner-border-top);
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        @media (max-width: 900px) {
          .contact__layout { grid-template-columns: 1fr; }
          .contact__info { order: 2; }
          .contact__form-wrap { order: 1; }
        }
        @media (max-width: 540px) {
          .form-row { grid-template-columns: 1fr; }
          .contact__form-wrap { padding: 22px 16px; }
        }
      `})]})}function ep({onLogin:e}){const[t,n]=F.useState({username:"",password:""}),[r,l]=F.useState(""),[i,o]=F.useState(!1),[s,u]=F.useState(!1),d=g=>{n(h=>({...h,[g.target.name]:g.target.value})),l("")},m=g=>{if(g.preventDefault(),!t.username||!t.password){l("Please enter both username and password.");return}o(!0),setTimeout(()=>{e(t.username,t.password)||(l("Invalid credentials. Try admin / admin123."),o(!1))},800)};return a.jsxs("div",{className:"admin-login",children:[a.jsx("div",{className:"admin-login__bg"}),a.jsxs("div",{className:"admin-login__box card",children:[a.jsxs("div",{className:"admin-login__logo",children:[a.jsx("div",{className:"login-hex",children:a.jsx("span",{children:"⚙"})}),a.jsx("h1",{className:"admin-login__title",children:"Admin Portal"}),a.jsxs("p",{className:"admin-login__subtitle mono",children:[a.jsx("span",{className:"text-accent",children:"~/"})," secure access only"]})]}),a.jsxs("form",{onSubmit:m,className:"admin-login__form",noValidate:!0,children:[r&&a.jsxs("div",{className:"login-error",children:[a.jsx("span",{children:"⚠"})," ",r]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{htmlFor:"username",children:"Username"}),a.jsx("input",{id:"username",name:"username",type:"text",placeholder:"admin",value:t.username,onChange:d,autoComplete:"username",className:r?"error":""})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{htmlFor:"password",children:"Password"}),a.jsxs("div",{className:"pwd-wrap",children:[a.jsx("input",{id:"password",name:"password",type:s?"text":"password",placeholder:"••••••••",value:t.password,onChange:d,autoComplete:"current-password",className:r?"error":""}),a.jsx("button",{type:"button",className:"pwd-toggle",onClick:()=>u(g=>!g),"aria-label":s?"Hide password":"Show password",children:s?"🙈":"👁"})]})]}),a.jsx("button",{type:"submit",className:`btn btn-primary login-submit${i?" loading":""}`,disabled:i,children:i?a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"spinner"})," Authenticating..."]}):"→ Sign In"})]}),a.jsx("div",{className:"login-hint card",children:a.jsxs("span",{className:"mono text-muted",style:{fontSize:"0.75rem"},children:["Demo: ",a.jsx("span",{className:"text-accent",children:"admin"})," / ",a.jsx("span",{className:"text-accent",children:"admin123"})]})})]}),a.jsx("style",{children:`
        .admin-login {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 32px 24px;
          position: relative;
        }
        .admin-login__bg {
          position: fixed; inset: 0;
          background:
            radial-gradient(ellipse at 20% 50%, var(--accent-glow-soft) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 50%, var(--accent-blue-soft) 0%, transparent 60%);
          pointer-events: none;
        }
        .admin-login__box {
          width: 100%;
          max-width: 420px;
          padding: 40px 36px;
          position: relative;
          z-index: 1;
          animation: scaleIn 0.4s ease;
        }
        .admin-login__logo {
          text-align: center;
          margin-bottom: 32px;
        }
        .login-hex {
          width: 64px; height: 64px;
          margin: 0 auto 16px;
          background: var(--accent-glow);
          border: 1.5px solid var(--accent);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
          animation: glowPulse 3s ease-in-out infinite;
        }
        .admin-login__title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 6px;
        }
        .admin-login__subtitle {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .admin-login__form {
          display: flex;
          flex-direction: column;
          gap: 18px;
          margin-bottom: 20px;
        }
        .login-error {
          background: var(--danger-bg);
          border: 1px solid var(--danger-border);
          border-radius: var(--radius-sm);
          padding: 11px 14px;
          font-size: 0.85rem;
          color: var(--danger-text);
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .pwd-wrap {
          position: relative;
        }
        .pwd-wrap input { padding-right: 44px; }
        .pwd-toggle {
          position: absolute;
          right: 12px; top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1rem;
          opacity: 0.6;
          transition: opacity 0.2s;
        }
        .pwd-toggle:hover { opacity: 1; }
        .login-submit {
          width: 100%;
          justify-content: center;
          padding: 13px;
          font-size: 0.95rem;
        }
        .login-submit.loading { opacity: 0.75; cursor: wait; }
        .spinner {
          display: inline-block;
          width: 14px; height: 14px;
          border: 2px solid var(--spinner-border);
          border-top-color: var(--spinner-border-top);
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        .login-hint {
          padding: 12px 16px;
          text-align: center;
          background: var(--bg-secondary);
        }
      `})]})}const Wa=[{id:"overview",label:"Overview"},{id:"projects",label:"Projects"},{id:"responses",label:"Responses"},{id:"settings",label:"Settings"}],tp=[{id:1,name:"Skinth — AI Skincare Assistant",tech:"React • Node.js",status:"Live"}],Qa=[{id:1,text:"New message from Priya about a landing page.",time:"2h ago"},{id:2,text:"Profile views increased by 3% this week.",time:"2d ago"},{id:3,text:"Message reply draft saved for Rahul.",time:"4d ago"}],np=[{title:"Conversions",value:"14%",detail:"Monthly growth"},{title:"Engagement",value:"12%",detail:"Across portfolio"},{title:"New Visitors",value:"5",detail:"Last 7 days"}];function rp(e){return e?new Date(e).toLocaleString([],{dateStyle:"medium",timeStyle:"short"}):"Unknown date"}function lp({onLogout:e}){var s;const[t,n]=F.useState("overview"),[r,l]=F.useState([]);F.useEffect(()=>{const d=[...JSON.parse(localStorage.getItem("contactResponses")||"[]")].sort((m,g)=>new Date(g.timestamp||g.date)-new Date(m.timestamp||m.date));l(d)},[]);const i=r.length,o=[{title:"Total Projects",value:2,subtitle:"Active and archived"},{title:"Messages Received",value:i,subtitle:"Responses from visitors"},{title:"Profile Views",value:20,subtitle:"Last 30 days"}];return a.jsxs("div",{className:"admin-dashboard",children:[a.jsxs("aside",{className:"admin-dashboard__sidebar",children:[a.jsxs("div",{className:"sidebar__brand",children:[a.jsx("div",{className:"brand__mark"}),a.jsxs("div",{children:[a.jsx("h2",{children:"Ganga Admin"}),a.jsx("p",{children:"Portfolio control panel"})]})]}),a.jsx("nav",{className:"sidebar__nav",children:Wa.map(u=>a.jsx("button",{className:`sidebar__item${t===u.id?" active":""}`,onClick:()=>n(u.id),children:u.label},u.id))}),a.jsx("div",{className:"sidebar__footer",children:a.jsx("button",{className:"btn btn-ghost sidebar__logout",onClick:e,children:"Log out"})})]}),a.jsxs("main",{className:"admin-dashboard__main",children:[a.jsxs("header",{className:"dashboard__topbar",children:[a.jsxs("div",{children:[a.jsx("p",{className:"dashboard__eyebrow",children:"Admin Dashboard"}),a.jsx("h1",{children:((s=Wa.find(u=>u.id===t))==null?void 0:s.label)||"Overview"}),a.jsx("p",{className:"dashboard__subtitle",children:"A frontend-only mock dashboard for portfolio management, styled to match your site."})]}),a.jsx("div",{className:"dashboard__actions",children:a.jsx("button",{className:"btn btn-outline",onClick:()=>n("overview"),children:"Back to Overview"})})]}),a.jsxs("section",{className:"dashboard__body",children:[t==="overview"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"overview__stats",children:o.map(u=>a.jsxs("article",{className:"stat-card card",children:[a.jsx("span",{className:"stat-card__label",children:u.title}),a.jsx("h2",{children:u.value.toLocaleString()}),a.jsx("p",{children:u.subtitle})]},u.title))}),a.jsxs("div",{className:"overview__grid",children:[a.jsxs("div",{className:"panel card",children:[a.jsxs("div",{className:"panel__header",children:[a.jsx("h3",{children:"Analytics snapshot"}),a.jsx("span",{children:"Updated just now"})]}),a.jsx("div",{className:"analytics__grid",children:np.map(u=>a.jsxs("div",{className:"analytics-card",children:[a.jsx("span",{children:u.title}),a.jsx("strong",{children:u.value}),a.jsx("small",{children:u.detail})]},u.title))}),a.jsxs("div",{className:"analytics__chart",children:[a.jsx("div",{className:"chart-bar",style:{"--w":"62%"},children:a.jsx("span",{children:"Projects"})}),a.jsx("div",{className:"chart-bar",style:{"--w":"78%"},children:a.jsx("span",{children:"Visitors"})}),a.jsx("div",{className:"chart-bar",style:{"--w":"54%"},children:a.jsx("span",{children:"Leads"})})]})]}),a.jsxs("div",{className:"panel card panel--activity",children:[a.jsxs("div",{className:"panel__header",children:[a.jsx("h3",{children:"Recent activity"}),a.jsxs("span",{children:[Qa.length," items"]})]}),a.jsx("div",{className:"activity__list",children:Qa.map(u=>a.jsxs("div",{className:"activity-item",children:[a.jsx("p",{children:u.text}),a.jsx("span",{children:u.time})]},u.id))})]})]})]}),t==="projects"&&a.jsxs("section",{className:"section-panel",children:[a.jsxs("div",{className:"section-panel__header",children:[a.jsxs("div",{children:[a.jsx("h2",{children:"Project library"}),a.jsx("p",{children:"Manage your sample project cards and review status."})]}),a.jsx("button",{className:"btn btn-primary",children:"Add Project"})]}),a.jsx("div",{className:"project-list",children:tp.map(u=>a.jsxs("div",{className:"project-row card",children:[a.jsxs("div",{children:[a.jsx("h3",{children:u.name}),a.jsx("p",{children:u.tech})]}),a.jsxs("div",{className:"project-row__meta",children:[a.jsx("span",{className:"status-chip status-chip--active",children:u.status}),a.jsxs("div",{className:"project-row__actions",children:[a.jsx("button",{className:"btn btn-ghost",children:"Edit"}),a.jsx("button",{className:"btn btn-outline",children:"Delete"})]})]})]},u.id))})]}),t==="responses"&&a.jsxs("section",{className:"section-panel",children:[a.jsx("div",{className:"section-panel__header",children:a.jsxs("div",{children:[a.jsx("h2",{children:"Responses"}),a.jsx("p",{children:"Contact form submissions from visitors, with timestamps and message details."})]})}),a.jsx("div",{className:"message-grid",children:r.map(u=>a.jsxs("article",{className:"message-card card",children:[a.jsxs("div",{className:"message-card__top",children:[a.jsxs("div",{children:[a.jsx("h3",{children:u.name}),a.jsx("p",{className:"message-card__email",children:u.email})]}),a.jsx("span",{children:rp(u.timestamp)})]}),a.jsx("p",{className:"message-card__subject",children:u.subject}),a.jsx("p",{className:"message-card__preview",children:u.message})]},u.id))}),r.length===0&&a.jsx("div",{className:"message-empty card",children:a.jsx("p",{children:"No responses received yet. Messages submitted through the contact form will show up here."})})]}),t==="analytics"&&a.jsxs("section",{className:"section-panel",children:[a.jsx("div",{className:"section-panel__header",children:a.jsxs("div",{children:[a.jsx("h2",{children:"Analytics"}),a.jsx("p",{children:"Review visitor trends and conversions at a glance."})]})}),a.jsxs("div",{className:"analytics-panel card",children:[a.jsxs("div",{className:"analytics-panel__stats",children:[a.jsxs("div",{className:"analytics-panel__item",children:[a.jsx("span",{children:"Weekly traffic"}),a.jsx("strong",{children:"1,230"})]}),a.jsxs("div",{className:"analytics-panel__item",children:[a.jsx("span",{children:"Conversion rate"}),a.jsx("strong",{children:"8.2%"})]}),a.jsxs("div",{className:"analytics-panel__item",children:[a.jsx("span",{children:"Return visitors"}),a.jsx("strong",{children:"44%"})]})]}),a.jsxs("div",{className:"analytics-chart card",children:[a.jsxs("div",{className:"chart-legend",children:[a.jsx("span",{className:"legend-dot legend-dot--accent"})," Views",a.jsx("span",{className:"legend-dot legend-dot--soft"})," Interactions"]}),a.jsxs("div",{className:"line-chart",children:[a.jsx("div",{className:"data-point",style:{left:"8%"}}),a.jsx("div",{className:"data-point",style:{left:"26%"}}),a.jsx("div",{className:"data-point",style:{left:"44%"}}),a.jsx("div",{className:"data-point",style:{left:"62%"}}),a.jsx("div",{className:"data-point",style:{left:"80%"}})]})]})]})]}),t==="settings"&&a.jsxs("section",{className:"section-panel",children:[a.jsx("div",{className:"section-panel__header",children:a.jsxs("div",{children:[a.jsx("h2",{children:"Settings"}),a.jsx("p",{children:"Static settings preview for a polished dashboard experience."})]})}),a.jsxs("div",{className:"settings-grid",children:[a.jsxs("div",{className:"settings-card card",children:[a.jsx("h3",{children:"Theme"}),a.jsx("p",{children:"Theme settings are controlled in the main portfolio header."})]}),a.jsxs("div",{className:"settings-card card",children:[a.jsx("h3",{children:"Profile"}),a.jsx("p",{children:"Update your profile info, links, and portfolio status."})]}),a.jsxs("div",{className:"settings-card card",children:[a.jsx("h3",{children:"Notifications"}),a.jsx("p",{children:"Enable or disable mock notifications and alerts."})]}),a.jsxs("div",{className:"settings-card card",children:[a.jsx("h3",{children:"Security"}),a.jsx("p",{children:"Mock login security and admin access controls."})]})]})]})]})]}),a.jsx("style",{children:`
        .admin-dashboard {
          display: grid;
          grid-template-columns: 280px 1fr;
          min-height: 100vh;
          background: radial-gradient(circle at top, rgba(0,0,0,0.14), transparent 30%), var(--bg-primary);
          color: var(--text-primary);
        }

        .admin-dashboard__sidebar {
          display: flex;
          flex-direction: column;
          gap: 24px;
          padding: 28px 22px;
          border-right: 1px solid var(--border);
          background: rgba(15, 23, 42, 0.95);
          backdrop-filter: blur(20px);
        }

        .sidebar__brand {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .brand__mark {
          width: 46px;
          height: 46px;
          border-radius: 16px;
          display: grid;
          place-items: center;
          background: var(--accent-glow);
          color: var(--accent);
          font-size: 1.3rem;
          border: 1px solid var(--accent);
        }

        .sidebar__brand h2 {
          margin: 0;
          font-size: 1.15rem;
          letter-spacing: 0.02em;
        }

        .sidebar__brand p {
          margin: 4px 0 0;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .sidebar__nav {
          display: grid;
          gap: 8px;
        }

        .sidebar__item {
          width: 100%;
          background: transparent;
          border: 1px solid transparent;
          color: var(--text-secondary);
          text-align: left;
          padding: 14px 18px;
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: var(--transition);
          font-family: var(--font-main);
          font-size: 0.95rem;
        }

        .sidebar__item:hover,
        .sidebar__item.active {
          background: var(--bg-card);
          color: var(--text-primary);
          border-color: var(--border);
        }

        .sidebar__footer {
          margin-top: auto;
        }

        .sidebar__logout {
          width: 100%;
        }

        .admin-dashboard__main {
          padding: 28px 32px 40px;
          display: flex;
          flex-direction: column;
          gap: 26px;
        }

        .dashboard__topbar {
          display: flex;
          justify-content: space-between;
          gap: 24px;
          align-items: flex-start;
          flex-wrap: wrap;
        }

        .dashboard__eyebrow {
          margin-bottom: 12px;
          color: var(--accent);
          text-transform: uppercase;
          letter-spacing: 0.22em;
          font-size: 0.78rem;
        }

        .dashboard__topbar h1 {
          margin: 0;
          font-size: clamp(2rem, 2.5vw, 2.4rem);
        }

        .dashboard__subtitle {
          margin-top: 12px;
          max-width: 620px;
          color: var(--text-secondary);
          line-height: 1.7;
        }

        .dashboard__actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .dashboard__body {
          display: grid;
          gap: 24px;
        }

        .overview__stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .stat-card {
          padding: 24px;
          border-radius: var(--radius-lg);
          background: rgba(15, 23, 42, 0.92);
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
        }

        .stat-card__label {
          display: block;
          margin-bottom: 14px;
          color: var(--text-secondary);
          text-transform: uppercase;
          font-size: 0.8rem;
          letter-spacing: 0.14em;
        }

        .stat-card h2 {
          margin: 0;
          font-size: 2rem;
        }

        .stat-card p {
          margin: 10px 0 0;
          color: var(--text-secondary);
        }

        .overview__grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 20px;
        }

        .panel {
          padding: 24px;
          border-radius: var(--radius-lg);
          border: 1px solid var(--border);
          background: rgba(15, 23, 42, 0.85);
          box-shadow: var(--shadow);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .panel__header {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          align-items: center;
        }

        .panel__header h3,
        .section-panel__header h2 {
          margin: 0;
          font-size: 1.15rem;
        }

        .panel__header span,
        .section-panel__header p {
          color: var(--text-secondary);
          font-size: 0.95rem;
        }

        .analytics__grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }

        .analytics-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 18px;
        }

        .analytics-card span {
          display: block;
          color: var(--text-secondary);
          margin-bottom: 10px;
          font-size: 0.88rem;
        }

        .analytics-card strong {
          display: block;
          font-size: 1.5rem;
        }

        .analytics-card small {
          color: var(--text-muted);
        }

        .analytics__chart {
          display: grid;
          gap: 14px;
        }

        .chart-bar {
          position: relative;
          height: 14px;
          background: var(--bg-card);
          border-radius: 999px;
          overflow: hidden;
        }

        .chart-bar::before {
          content: '';
          position: absolute;
          inset: 0;
          width: var(--w);
          background: linear-gradient(90deg, var(--accent), transparent);
          border-radius: inherit;
        }

        .chart-bar span {
          position: relative;
          z-index: 1;
          color: var(--text-secondary);
          font-size: 0.82rem;
          padding-left: 12px;
        }

        .panel--activity .activity__list {
          display: grid;
          gap: 14px;
        }

        .activity-item {
          padding: 16px;
          border-radius: var(--radius-sm);
          background: rgba(255,255,255,0.03);
          border: 1px solid var(--border);
        }

        .activity-item p {
          margin: 0 0 8px;
          color: var(--text-primary);
        }

        .activity-item span {
          color: var(--text-secondary);
          font-size: 0.85rem;
        }

        .section-panel {
          display: grid;
          gap: 18px;
        }

        .section-panel__header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
        }

        .section-panel__header p {
          margin: 4px 0 0;
          color: var(--text-secondary);
          max-width: 600px;
          line-height: 1.6;
        }

        .project-list {
          display: grid;
          gap: 14px;
        }

        .project-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          padding: 20px;
          border-radius: var(--radius-sm);
          background: rgba(18, 24, 38, 0.92);
          border: 1px solid var(--border);
        }

        .project-row h3 {
          margin: 0 0 6px;
          font-size: 1rem;
        }

        .project-row p {
          margin: 0;
          color: var(--text-secondary);
          font-size: 0.92rem;
        }

        .project-row__meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 14px;
        }

        .project-row__actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .status-chip {
          padding: 7px 12px;
          border-radius: 999px;
          background: rgba(0, 255, 136, 0.08);
          color: var(--accent);
          font-size: 0.8rem;
          font-weight: 600;
        }

        .status-chip--active {
          background: rgba(0, 255, 136, 0.12);
        }

        .message-grid {
          display: grid;
          gap: 14px;
        }

        .message-card {
          padding: 22px;
          border-radius: var(--radius-sm);
          background: rgba(15, 23, 42, 0.9);
          border: 1px solid var(--border);
        }

        .message-card__top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 14px;
        }

        .message-card h3 {
          margin: 0;
          font-size: 1rem;
        }

        .message-card__email {
          margin: 6px 0 0;
          color: var(--text-secondary);
        }

        .message-card__subject {
          margin: 0;
          color: var(--accent);
          font-weight: 600;
        }

        .message-card__preview {
          margin: 10px 0 0;
          color: var(--text-secondary);
          line-height: 1.7;
        }

        .analytics-panel {
          display: grid;
          gap: 18px;
        }

        .analytics-panel__stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .analytics-panel__item {
          padding: 18px;
          border-radius: var(--radius-sm);
          background: var(--bg-card);
          color: var(--text-primary);
          border: 1px solid var(--border);
        }

        .analytics-panel__item span {
          display: block;
          color: var(--text-secondary);
          margin-bottom: 10px;
          font-size: 0.9rem;
        }

        .analytics-panel__item strong {
          font-size: 1.6rem;
        }

        .analytics-chart {
          padding: 20px;
          display: grid;
          gap: 18px;
          border-radius: var(--radius-sm);
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid var(--border);
        }

        .chart-legend {
          display: flex;
          gap: 16px;
          align-items: center;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .legend-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          display: inline-block;
          margin-right: 8px;
        }

        .legend-dot--accent { background: var(--accent); }
        .legend-dot--soft { background: var(--text-secondary); }

        .line-chart {
          position: relative;
          height: 220px;
          background: linear-gradient(180deg, rgba(255,255,255,0.04), transparent);
          border-radius: var(--radius-sm);
          overflow: hidden;
        }

        .data-point {
          position: absolute;
          bottom: 12px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 16px rgba(0,255,136,0.25);
        }

        .settings-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }

        .settings-card {
          padding: 22px;
          border-radius: var(--radius-sm);
          background: rgba(15, 23, 42, 0.9);
          border: 1px solid var(--border);
        }

        .settings-card h3 {
          margin: 0 0 10px;
        }

        .settings-card p {
          margin: 0;
          color: var(--text-secondary);
          line-height: 1.7;
        }

        @media (max-width: 1100px) {
          .admin-dashboard { grid-template-columns: 1fr; }
          .admin-dashboard__sidebar { flex-direction: row; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; border-right: none; border-bottom: 1px solid var(--border); }
          .sidebar__nav { grid-auto-flow: column; overflow-x: auto; width: 100%; padding-bottom: 8px; }
          .sidebar__item { white-space: nowrap; }
          .admin-dashboard__main { padding: 24px 20px 32px; }
          .overview__grid { grid-template-columns: 1fr; }
          .analytics__grid { grid-template-columns: 1fr; }
          .analytics-panel__stats { grid-template-columns: 1fr; }
          .settings-grid { grid-template-columns: 1fr; }
        }

        @media (max-width: 760px) {
          .dashboard__topbar { flex-direction: column; }
          .dashboard__actions { width: 100%; justify-content: flex-start; }
          .overview__stats { grid-template-columns: 1fr; }
          .sidebar__nav { grid-auto-flow: row; }
          .sidebar__item { width: 100%; }
        }
      `})]})}function ip(){return a.jsx("footer",{className:"footer",children:a.jsx("p",{children:"© 2026 Portfolio Website. All Rights Reserved."})})}function op(){const[e,t]=F.useState("home"),[n,r]=F.useState(!1),[l,i]=F.useState(null),[o,s]=F.useState("dark");F.useEffect(()=>{const y=localStorage.getItem("isLoggedIn")==="true";r(y);const _=localStorage.getItem("theme");s(_==="light"?"light":"dark")},[]),F.useEffect(()=>{document.documentElement.dataset.theme=o,localStorage.setItem("theme",o)},[o]);const u=()=>{s(y=>y==="dark"?"light":"dark")},d=(y,_="success")=>{i({message:y,type:_}),setTimeout(()=>i(null),3500)},m=(y,_)=>y==="admin"&&_==="admin123"?(localStorage.setItem("isLoggedIn","true"),r(!0),t("admin"),d("Welcome back, Admin!","success"),!0):!1,g=()=>{localStorage.removeItem("isLoggedIn"),r(!1),t("home"),d("Logged out successfully.","success")},h=y=>{t(y),y!=="admin"&&setTimeout(()=>{const _=document.getElementById(y);_&&_.scrollIntoView({behavior:"smooth"})},50)};return a.jsxs("div",{className:"app",children:[a.jsx(Of,{activePage:e,onNavClick:h,isLoggedIn:n,theme:o,onToggleTheme:u}),e==="admin"?n?a.jsx(lp,{onLogout:g,showToast:d}):a.jsx(ep,{onLogin:m}):a.jsxs("main",{children:[a.jsx("section",{id:"home",children:a.jsx(Ff,{onNavClick:h})}),a.jsx("section",{id:"about",children:a.jsx($f,{})}),a.jsx("section",{id:"skills",children:a.jsx(Wf,{})}),a.jsx("section",{id:"projects",children:a.jsx(Yf,{})}),a.jsx("section",{id:"resume",children:a.jsx(Gf,{})}),a.jsx("section",{id:"contact",children:a.jsx(qf,{showToast:d})})]}),e!=="admin"&&a.jsx(ip,{onNavClick:h}),l&&a.jsxs("div",{className:`toast toast-${l.type}`,children:[a.jsx("span",{children:l.type==="success"?"✓":"✕"}),l.message]})]})}Wl.createRoot(document.getElementById("root")).render(a.jsx(kc.StrictMode,{children:a.jsx(op,{})}));
