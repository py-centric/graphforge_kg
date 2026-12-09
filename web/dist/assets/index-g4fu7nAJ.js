(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();function Jy(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Xh={exports:{}},Jo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uv;function $y(){if(Uv)return Jo;Uv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:h,ref:u!==void 0?u:null,props:f}}return Jo.Fragment=n,Jo.jsx=a,Jo.jsxs=a,Jo}var Nv;function tM(){return Nv||(Nv=1,Xh.exports=$y()),Xh.exports}var re=tM(),qh={exports:{}},ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lv;function eM(){if(Lv)return ne;Lv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function R(C){return C===null||typeof C!="object"?null:(C=M&&C[M]||C["@@iterator"],typeof C=="function"?C:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function O(C,Z,pt){this.props=C,this.context=Z,this.refs=S,this.updater=pt||D}O.prototype.isReactComponent={},O.prototype.setState=function(C,Z){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,Z,"setState")},O.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function L(){}L.prototype=O.prototype;function w(C,Z,pt){this.props=C,this.context=Z,this.refs=S,this.updater=pt||D}var q=w.prototype=new L;q.constructor=w,y(q,O.prototype),q.isPureReactComponent=!0;var I=Array.isArray;function P(){}var B={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function A(C,Z,pt){var ut=pt.ref;return{$$typeof:o,type:C,key:Z,ref:ut!==void 0?ut:null,props:pt}}function H(C,Z){return A(C.type,Z,C.props)}function ot(C){return typeof C=="object"&&C!==null&&C.$$typeof===o}function st(C){var Z={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(pt){return Z[pt]})}var gt=/\/+/g;function ht(C,Z){return typeof C=="object"&&C!==null&&C.key!=null?st(""+C.key):Z.toString(36)}function W(C){switch(C.status){case"fulfilled":return C.value;case"rejected":throw C.reason;default:switch(typeof C.status=="string"?C.then(P,P):(C.status="pending",C.then(function(Z){C.status==="pending"&&(C.status="fulfilled",C.value=Z)},function(Z){C.status==="pending"&&(C.status="rejected",C.reason=Z)})),C.status){case"fulfilled":return C.value;case"rejected":throw C.reason}}throw C}function at(C,Z,pt,ut,bt){var Ut=typeof C;(Ut==="undefined"||Ut==="boolean")&&(C=null);var Bt=!1;if(C===null)Bt=!0;else switch(Ut){case"bigint":case"string":case"number":Bt=!0;break;case"object":switch(C.$$typeof){case o:case n:Bt=!0;break;case v:return Bt=C._init,at(Bt(C._payload),Z,pt,ut,bt)}}if(Bt)return bt=bt(C),Bt=ut===""?"."+ht(C,0):ut,I(bt)?(pt="",Bt!=null&&(pt=Bt.replace(gt,"$&/")+"/"),at(bt,Z,pt,"",function(De){return De})):bt!=null&&(ot(bt)&&(bt=H(bt,pt+(bt.key==null||C&&C.key===bt.key?"":(""+bt.key).replace(gt,"$&/")+"/")+Bt)),Z.push(bt)),1;Bt=0;var Et=ut===""?".":ut+":";if(I(C))for(var Rt=0;Rt<C.length;Rt++)ut=C[Rt],Ut=Et+ht(ut,Rt),Bt+=at(ut,Z,pt,Ut,bt);else if(Rt=R(C),typeof Rt=="function")for(C=Rt.call(C),Rt=0;!(ut=C.next()).done;)ut=ut.value,Ut=Et+ht(ut,Rt++),Bt+=at(ut,Z,pt,Ut,bt);else if(Ut==="object"){if(typeof C.then=="function")return at(W(C),Z,pt,ut,bt);throw Z=String(C),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return Bt}function Q(C,Z,pt){if(C==null)return C;var ut=[],bt=0;return at(C,ut,"","",function(Ut){return Z.call(pt,Ut,bt++)}),ut}function St(C){if(C._status===-1){var Z=C._result,pt=Z();pt.then(function(ut){(C._status===0||C._status===-1)&&(C._status=1,C._result=ut,pt.status===void 0&&(pt.status="fulfilled",pt.value=ut))},function(ut){(C._status===0||C._status===-1)&&(C._status=2,C._result=ut,pt.status===void 0&&(pt.status="rejected",pt.reason=ut))}),C._status===-1&&(C._status=0,C._result=pt)}if(C._status===1)return C._result.default;throw C._result}var xt=typeof reportError=="function"?reportError:function(C){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof C=="object"&&C!==null&&typeof C.message=="string"?String(C.message):String(C),error:C});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",C);return}console.error(C)};function Gt(C){var Z=B.T,pt={};pt.types=Z!==null?Z.types:null,B.T=pt;try{var ut=C(),bt=B.S;bt!==null&&bt(pt,ut),typeof ut=="object"&&ut!==null&&typeof ut.then=="function"&&ut.then(P,xt)}catch(Ut){xt(Ut)}finally{Z!==null&&pt.types!==null&&(Z.types=pt.types),B.T=Z}}function te(C){var Z=B.T;if(Z!==null){var pt=Z.types;pt===null?Z.types=[C]:pt.indexOf(C)===-1&&pt.push(C)}else Gt(te.bind(null,C))}var ye={map:Q,forEach:function(C,Z,pt){Q(C,function(){Z.apply(this,arguments)},pt)},count:function(C){var Z=0;return Q(C,function(){Z++}),Z},toArray:function(C){return Q(C,function(Z){return Z})||[]},only:function(C){if(!ot(C))throw Error("React.Children.only expected to receive a single React element child.");return C}};return ne.Activity=m,ne.Children=ye,ne.Component=O,ne.Fragment=a,ne.Profiler=u,ne.PureComponent=w,ne.StrictMode=s,ne.Suspense=g,ne.ViewTransition=x,ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,ne.__COMPILER_RUNTIME={__proto__:null,c:function(C){return B.H.useMemoCache(C)}},ne.addTransitionType=te,ne.cache=function(C){return function(){return C.apply(null,arguments)}},ne.cacheSignal=function(){return null},ne.cloneElement=function(C,Z,pt){if(C==null)throw Error("The argument must be a React element, but you passed "+C+".");var ut=y({},C.props),bt=C.key;if(Z!=null)for(Ut in Z.key!==void 0&&(bt=""+Z.key),Z)!U.call(Z,Ut)||Ut==="key"||Ut==="__self"||Ut==="__source"||Ut==="ref"&&Z.ref===void 0||(ut[Ut]=Z[Ut]);var Ut=arguments.length-2;if(Ut===1)ut.children=pt;else if(1<Ut){for(var Bt=Array(Ut),Et=0;Et<Ut;Et++)Bt[Et]=arguments[Et+2];ut.children=Bt}return A(C.type,bt,ut)},ne.createContext=function(C){return C={$$typeof:h,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null},C.Provider=C,C.Consumer={$$typeof:f,_context:C},C},ne.createElement=function(C,Z,pt){var ut,bt={},Ut=null;if(Z!=null)for(ut in Z.key!==void 0&&(Ut=""+Z.key),Z)U.call(Z,ut)&&ut!=="key"&&ut!=="__self"&&ut!=="__source"&&(bt[ut]=Z[ut]);var Bt=arguments.length-2;if(Bt===1)bt.children=pt;else if(1<Bt){for(var Et=Array(Bt),Rt=0;Rt<Bt;Rt++)Et[Rt]=arguments[Rt+2];bt.children=Et}if(C&&C.defaultProps)for(ut in Bt=C.defaultProps,Bt)bt[ut]===void 0&&(bt[ut]=Bt[ut]);return A(C,Ut,bt)},ne.createRef=function(){return{current:null}},ne.forwardRef=function(C){return{$$typeof:d,render:C}},ne.isValidElement=ot,ne.lazy=function(C){return{$$typeof:v,_payload:{_status:-1,_result:C},_init:St}},ne.memo=function(C,Z){return{$$typeof:_,type:C,compare:Z===void 0?null:Z}},ne.startTransition=Gt,ne.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},ne.use=function(C){return B.H.use(C)},ne.useActionState=function(C,Z,pt){return B.H.useActionState(C,Z,pt)},ne.useCallback=function(C,Z){return B.H.useCallback(C,Z)},ne.useContext=function(C){return B.H.useContext(C)},ne.useDebugValue=function(){},ne.useDeferredValue=function(C,Z){return B.H.useDeferredValue(C,Z)},ne.useEffect=function(C,Z){return B.H.useEffect(C,Z)},ne.useEffectEvent=function(C){return B.H.useEffectEvent(C)},ne.useId=function(){return B.H.useId()},ne.useImperativeHandle=function(C,Z,pt){return B.H.useImperativeHandle(C,Z,pt)},ne.useInsertionEffect=function(C,Z){return B.H.useInsertionEffect(C,Z)},ne.useLayoutEffect=function(C,Z){return B.H.useLayoutEffect(C,Z)},ne.useMemo=function(C,Z){return B.H.useMemo(C,Z)},ne.useOptimistic=function(C,Z){return B.H.useOptimistic(C,Z)},ne.useReducer=function(C,Z,pt){return B.H.useReducer(C,Z,pt)},ne.useRef=function(C){return B.H.useRef(C)},ne.useState=function(C){return B.H.useState(C)},ne.useSyncExternalStore=function(C,Z,pt){return B.H.useSyncExternalStore(C,Z,pt)},ne.useTransition=function(){return B.H.useTransition()},ne.version="19.3.1",ne}var Ov;function dp(){return Ov||(Ov=1,qh.exports=eM()),qh.exports}var Gi=dp();const nM=Jy(Gi);var Yh={exports:{}},$o={},kh={exports:{}},Wh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zv;function iM(){return zv||(zv=1,(function(o){function n(W,at){var Q=W.length;W.push(at);t:for(;0<Q;){var St=Q-1>>>1,xt=W[St];if(0<u(xt,at))W[St]=at,W[Q]=xt,Q=St;else break t}}function a(W){return W.length===0?null:W[0]}function s(W){if(W.length===0)return null;var at=W[0],Q=W.pop();if(Q!==at){W[0]=Q;t:for(var St=0,xt=W.length,Gt=xt>>>1;St<Gt;){var te=2*(St+1)-1,ye=W[te],C=te+1,Z=W[C];if(0>u(ye,Q))C<xt&&0>u(Z,ye)?(W[St]=Z,W[C]=Q,St=C):(W[St]=ye,W[te]=Q,St=te);else if(C<xt&&0>u(Z,Q))W[St]=Z,W[C]=Q,St=C;else break t}}return at}function u(W,at){var Q=W.sortIndex-at.sortIndex;return Q!==0?Q:W.id-at.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var g=[],_=[],v=1,m=null,x=3,M=!1,R=!1,D=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function w(W){for(var at=a(_);at!==null;){if(at.callback===null)s(_);else if(at.startTime<=W)s(_),at.sortIndex=at.expirationTime,n(g,at);else break;at=a(_)}}function q(W){if(D=!1,w(W),!R)if(a(g)!==null)R=!0,I||(I=!0,ot());else{var at=a(_);at!==null&&ht(q,at.startTime-W)}}var I=!1,P=-1,B=5,U=-1;function A(){return y?!0:!(o.unstable_now()-U<B)}function H(){if(y=!1,I){var W=o.unstable_now();U=W;var at=!0;try{t:{R=!1,D&&(D=!1,O(P),P=-1),M=!0;var Q=x;try{e:{for(w(W),m=a(g);m!==null&&!(m.expirationTime>W&&A());){var St=m.callback;if(typeof St=="function"){m.callback=null,x=m.priorityLevel;var xt=St(m.expirationTime<=W);if(W=o.unstable_now(),typeof xt=="function"){m.callback=xt,w(W),at=!0;break e}m===a(g)&&s(g),w(W)}else s(g);m=a(g)}if(m!==null)at=!0;else{var Gt=a(_);Gt!==null&&ht(q,Gt.startTime-W),at=!1}}break t}finally{m=null,x=Q,M=!1}at=void 0}}finally{at?ot():I=!1}}}var ot;if(typeof L=="function")ot=function(){L(H)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,gt=st.port2;st.port1.onmessage=H,ot=function(){gt.postMessage(null)}}else ot=function(){S(H,0)};function ht(W,at){P=S(function(){W(o.unstable_now())},at)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(W){W.callback=null},o.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<W?Math.floor(1e3/W):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(W){switch(x){case 1:case 2:case 3:var at=3;break;default:at=x}var Q=x;x=at;try{return W()}finally{x=Q}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(W,at){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var Q=x;x=W;try{return at()}finally{x=Q}},o.unstable_scheduleCallback=function(W,at,Q){var St=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?St+Q:St):Q=St,W){case 1:var xt=-1;break;case 2:xt=250;break;case 5:xt=1073741823;break;case 4:xt=1e4;break;default:xt=5e3}return xt=Q+xt,W={id:v++,callback:at,priorityLevel:W,startTime:Q,expirationTime:xt,sortIndex:-1},Q>St?(W.sortIndex=Q,n(_,W),a(g)===null&&W===a(_)&&(D?(O(P),P=-1):D=!0,ht(q,Q-St))):(W.sortIndex=xt,n(g,W),R||M||(R=!0,I||(I=!0,ot()))),W},o.unstable_shouldYield=A,o.unstable_wrapCallback=function(W){var at=x;return function(){var Q=x;x=at;try{return W.apply(this,arguments)}finally{x=Q}}}})(Wh)),Wh}var Pv;function aM(){return Pv||(Pv=1,kh.exports=iM()),kh.exports}var jh={exports:{}},wn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iv;function rM(){if(Iv)return wn;Iv=1;var o=dp();function n(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)m+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:x}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,wn.browser=function(v){return{$$typeof:f,_reason:v}},wn.createPortal=function(v,m){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(n(299));return d(v,m,null,x)},wn.flushSync=function(v){var m=g.T,x=s.p;try{if(g.T=null,s.p=2,v)return v()}finally{g.T=m,s.p=x,s.d.f()}},wn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},wn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},wn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var x=m.as,M=_(x,m.crossOrigin),R=typeof m.integrity=="string"?m.integrity:void 0,D=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;x==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:R,fetchPriority:D}):x==="script"&&s.d.X(v,{crossOrigin:M,integrity:R,fetchPriority:D,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},wn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var x=_(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},wn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var x=m.as,M=_(x,m.crossOrigin);s.d.L(v,x,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},wn.preloadModule=function(v,m){if(typeof v=="string")if(m){var x=_(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},wn.requestFormReset=function(v){s.d.r(v)},wn.unstable_batchedUpdates=function(v,m){return v(m)},wn.useFormState=function(v,m,x){return g.H.useFormState(v,m,x)},wn.useFormStatus=function(){return g.H.useHostTransitionStatus()},wn.version="19.3.1",wn}var Bv;function sM(){if(Bv)return jh.exports;Bv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),jh.exports=rM(),jh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fv;function oM(){if(Fv)return $o;Fv=1;var o=aM(),n=dp(),a=sM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function h(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function d(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(s(188))}function _(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return g(l),t;if(c===r)return g(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var p=!1,E=l.child;E;){if(E===i){p=!0,i=l,r=c;break}if(E===r){p=!0,r=l,i=c;break}E=E.sibling}if(!p){for(E=c.child;E;){if(E===i){p=!0,i=c,r=l;break}if(E===r){p=!0,r=c,i=l;break}E=E.sibling}if(!p)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function v(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=v(t),e!==null)return e;t=t.sibling}return null}function m(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&m(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function R(t){var e=[null,null],i=x(t);return i===null||D(e,t,i.child,{foundSelf:!1}),e}function D(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&D(t,e,i.child,r))return!0;i=i.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,O=null;function L(t,e,i){return t===i?!0:t===e?(S=t,!0):!1}function w(t,e,i){return t===i?(O=t,!1):t===e?(O!==null&&(S=t),!0):!1}function q(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function I(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var P=Object.assign,B=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),ot=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),gt=Symbol.for("react.consumer"),ht=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),at=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),St=Symbol.for("react.memo"),xt=Symbol.for("react.lazy"),Gt=Symbol.for("react.activity"),te=Symbol.for("react.legacy_hidden"),ye=Symbol.for("react.memo_cache_sentinel"),C=Symbol.for("react.view_transition"),Z=Symbol.for("react.recoverable"),pt=Symbol.iterator;function ut(t){return t===null||typeof t!="object"?null:(t=pt&&t[pt]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function Ut(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case H:return"Fragment";case st:return"Profiler";case ot:return"StrictMode";case at:return"Suspense";case Q:return"SuspenseList";case Gt:return"Activity";case C:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case ht:return t.displayName||"Context";case gt:return(t._context.displayName||"Context")+".Consumer";case W:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case St:return e=t.displayName||null,e!==null?e:Ut(t.type)||"Memo";case xt:e=t._payload,t=t._init;try{return Ut(t(e))}catch{}}return null}var Bt=Array.isArray,Et=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Rt=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,De={pending:!1,data:null,method:null,action:null},G=[],cn=-1;function ie(t){return{current:t}}function Zt(t){0>cn||(t.current=G[cn],G[cn]=null,cn--)}function Ct(t,e){cn++,G[cn]=t.current,t.current=e}var _e=ie(null),qt=ie(null),N=ie(null),T=ie(null);function tt(t,e){switch(Ct(N,e),Ct(qt,t),Ct(_e,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?H_(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=H_(e),t=G_(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Zt(_e),Ct(_e,t)}function mt(){Zt(_e),Zt(qt),Zt(N)}function vt(t){var e=t.memoizedState;e!==null&&(ws._currentValue=e.memoizedState,Ct(T,t)),e=_e.current;var i=G_(e,t.type);e!==i&&(Ct(qt,t),Ct(_e,i))}function dt(t){qt.current===t&&(Zt(_e),Zt(qt)),T.current===t&&(Zt(T),ws._currentValue=De)}var Yt,Lt;function Pt(t){if(Yt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);Yt=e&&e[1]||"",Lt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Yt+t+Lt}var de=!1;function Mt(t,e){if(!t||de)return"";de=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var ft=function(){throw Error()};if(Object.defineProperty(ft.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ft,[])}catch(wt){var X=wt}Reflect.construct(t,[],ft)}else{try{ft.call()}catch(wt){X=wt}ft=!1;try{var $=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ft=!0,new t}finally{ft&&($!==void 0?Object.defineProperty(t.prototype,"props",$):delete t.prototype.props)}}}else{try{throw Error()}catch(wt){X=wt}(ft=t())&&typeof ft.catch=="function"&&ft.catch(function(){})}}catch(wt){if(wt&&X&&typeof wt.stack=="string")return[wt.stack,X.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),p=c[0],E=c[1];if(p&&E){var z=p.split(`
`),k=E.split(`
`);for(l=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;l<k.length&&!k[l].includes("DetermineComponentFrameRoot");)l++;if(r===z.length||l===k.length)for(r=z.length-1,l=k.length-1;1<=r&&0<=l&&z[r]!==k[l];)l--;for(;1<=r&&0<=l;r--,l--)if(z[r]!==k[l]){if(r!==1||l!==1)do if(r--,l--,0>l||z[r]!==k[l]){var et=`
`+z[r].replace(" at new "," at ");return t.displayName&&et.includes("<anonymous>")&&(et=et.replace("<anonymous>",t.displayName)),et}while(1<=r&&0<=l);break}}}finally{de=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?Pt(i):""}function Vt(t,e){switch(t.tag){case 26:case 27:case 5:return Pt(t.type);case 16:return Pt("Lazy");case 13:return t.child!==e&&e!==null?Pt("Suspense Fallback"):Pt("Suspense");case 19:return Pt("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return Pt("Activity");case 30:return Pt("ViewTransition");default:return""}}function Kt(t){try{var e="",i=null;do e+=Vt(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var $t=Object.prototype.hasOwnProperty,Ht=o.unstable_scheduleCallback,he=o.unstable_cancelCallback,se=o.unstable_shouldYield,Ie=o.unstable_requestPaint,V=o.unstable_now,Ot=o.unstable_getCurrentPriorityLevel,lt=o.unstable_ImmediatePriority,_t=o.unstable_UserBlockingPriority,zt=o.unstable_NormalPriority,It=o.unstable_LowPriority,ae=o.unstable_IdlePriority,je=o.log,mn=o.unstable_setDisableYieldValue,Me=null,ke=null;function gn(t){if(typeof je=="function"&&mn(t),ke&&typeof ke.setStrictMode=="function")try{ke.setStrictMode(Me,t)}catch{}}var Dn=Math.clz32?Math.clz32:so,dl=Math.log,ji=Math.LN2;function so(t){return t>>>=0,t===0?32:31-(dl(t)/ji|0)|0}var ur=256,cr=262144,Zi=4194304;function wi(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ki(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,p=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=wi(r):(p&=E,p!==0?l=wi(p):i||(i=E&~t,i!==0&&(l=wi(i))))):(E=r&~c,E!==0?l=wi(E):p!==0?l=wi(p):i||(i=r&~t,i!==0&&(l=wi(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function Ea(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function oo(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-Dn(i),l=1<<r;e|=t[r],i&=~l}return e}function gc(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pl(){var t=Zi;return Zi<<=1,(Zi&62914560)===0&&(Zi=4194304),t}function lo(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function fr(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function _c(t,e,i,r,l,c){var p=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,z=t.expirationTimes,k=t.hiddenUpdates;for(i=p&~i;0<i;){var et=31-Dn(i),ft=1<<et;E[et]=0,z[et]=-1;var X=k[et];if(X!==null)for(k[et]=null,et=0;et<X.length;et++){var $=X[et];$!==null&&($.lane&=-536870913)}i&=~ft}r!==0&&ml(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(p&~e))}function ml(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-Dn(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function b(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-Dn(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function j(t,e){var i=e&-e;return i=(i&42)!==0?1:nt(i),(i&(t.suspendedLanes|e))!==0?0:i}function nt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function rt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function K(){var t=Rt.p;return t!==0?t:(t=window.event,t===void 0?32:Tv(t.type))}function yt(t,e){var i=Rt.p;try{return Rt.p=t,e()}finally{Rt.p=i}}var At=Math.random().toString(36).slice(2),Tt="__reactFiber$"+At,Dt="__reactProps$"+At,Qt="__reactContainer$"+At,ee="__reactEvents$"+At,jt="__reactListeners$"+At,Ee="__reactHandles$"+At,Ae="__reactResources$"+At,Xe="__reactMarker$"+At,He="__reactLoad$"+At;function pe(t){delete t[Tt],delete t[Dt],delete t[jt],delete t[Ee]}function kt(t){var e;if(e=t[Tt])return e;for(var i=t.parentNode;i;){if(e=i[Qt]||i[Tt]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=av(t);t!==null;){if(i=t[Tt])return i;t=av(t)}return e}t=i,i=t.parentNode}return null}function Ze(t){if(t=t[Tt]||t[Qt]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function ve(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function _n(t){var e=t[Ae];return e||(e=t[Ae]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function We(t){t[Xe]=!0}function Un(t){t[He]=void 0}var Ta=new Set,Ge={};function an(t,e){fn(t,e),fn(t+"Capture",e)}function fn(t,e){for(Ge[t]=e,t=0;t<e.length;t++)Ta.add(e[t])}var Mn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),En={},kr={};function Qi(t){return $t.call(kr,t)?!0:$t.call(En,t)?!1:Mn.test(t)?kr[t]=!0:(En[t]=!0,!1)}var Ce=!1;function Ap(){var t=Ce;return Ce=!1,t}function gl(t,e,i){if(Qi(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function _l(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function Ji(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function Zn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Rp(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function vS(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(p){i=""+p,c.call(this,p)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(p){i=""+p},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function vc(t){if(!t._valueTracker){var e=Rp(t)?"checked":"value";t._valueTracker=vS(t,e,""+t[e])}}function Cp(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Rp(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var SS=/[\n"\\]/g;function ri(t){return t.replace(SS,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Sc(t,e,i,r,l,c,p,E){t.name="",p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?t.type=p:t.removeAttribute("type"),e!=null?p==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Zn(e)):t.value!==""+Zn(e)&&(t.value=""+Zn(e)):p!=="submit"&&p!=="reset"||t.removeAttribute("value"),e!=null?p==="number"&&t.value==e?xc(t,Zn(t.value)):xc(t,Zn(e)):i!=null?xc(t,Zn(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+Zn(E):t.removeAttribute("name")}function wp(t,e,i,r,l,c,p,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){vc(t);return}i=i!=null?""+Zn(i):"",e=e!=null?""+Zn(e):i,E||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"&&(t.name=p),vc(t)}function xc(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Wr(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+Zn(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Dp(t,e,i){if(e!=null&&(e=""+Zn(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+Zn(i):""}function Up(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(Bt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=Zn(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),vc(t)}function jr(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var xS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Np(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||xS.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function Lp(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ce=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Np(t,l,r),Ce=!0)}else for(var c in e)e.hasOwnProperty(c)&&Np(t,c,e[c])}function yc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var yS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),MS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function vl(t){return MS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Di(){}var Mc=null;function Ec(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Zr=null,Kr=null;function Op(t){var e=Ze(t);if(e&&(t=e.stateNode)){var i=t[Dt]||null;t:switch(t=e.stateNode,e.type){case"input":if(Sc(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+ri(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[Dt]||null;if(!l)throw Error(s(90));Sc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&Cp(r)}break t;case"textarea":Dp(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&Wr(t,!!i.multiple,e,!1)}}}var Tc=!1;function zp(t,e,i){if(Tc)return t(e,i);Tc=!0;try{var r=t(e);return r}finally{if(Tc=!1,(Zr!==null||Kr!==null)&&(vu(),Zr&&(e=Zr,t=Kr,Kr=Zr=null,Op(e),t)))for(e=0;e<t.length;e++)Op(t[e])}}function uo(t,e){var i=t.stateNode;if(i===null)return null;var r=i[Dt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var $i=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),bc=!1;if($i)try{var co={};Object.defineProperty(co,"passive",{get:function(){bc=!0}}),window.addEventListener("test",co,co),window.removeEventListener("test",co,co)}catch{bc=!1}var ba=null,Ac=null,Sl=null;function Pp(){if(Sl)return Sl;var t,e=Ac,i=e.length,r,l="value"in ba?ba.value:ba.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var p=i-t;for(r=1;r<=p&&e[i-r]===l[c-r];r++);return Sl=l.slice(t,1<r?1-r:void 0)}function xl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function yl(){return!0}function Ip(){return!1}function Pn(t){function e(i,r,l,c,p){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=p,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?yl:Ip,this.isPropagationStopped=Ip,this}return P(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=yl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=yl)},persist:function(){},isPersistent:yl}),e}var Aa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ml=Pn(Aa),fo=P({},Aa,{view:0,detail:0}),ES=Pn(fo),Rc,Cc,ho,El=P({},fo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Dc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ho&&(ho&&t.type==="mousemove"?(Rc=t.screenX-ho.screenX,Cc=t.screenY-ho.screenY):Cc=Rc=0,ho=t),Rc)},movementY:function(t){return"movementY"in t?t.movementY:Cc}}),Bp=Pn(El),TS=P({},El,{dataTransfer:0}),bS=Pn(TS),AS=P({},fo,{relatedTarget:0}),wc=Pn(AS),RS=P({},Aa,{animationName:0,elapsedTime:0,pseudoElement:0}),CS=Pn(RS),wS=P({},Aa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),DS=Pn(wS),US=P({},Aa,{data:0}),Fp=Pn(US),NS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},LS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},OS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=OS[t])?!!e[t]:!1}function Dc(){return zS}var PS=P({},fo,{key:function(t){if(t.key){var e=NS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=xl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?LS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Dc,charCode:function(t){return t.type==="keypress"?xl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?xl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),IS=Pn(PS),BS=P({},El,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hp=Pn(BS),FS=P({},Aa,{submitter:0}),HS=Pn(FS),GS=P({},fo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Dc}),VS=Pn(GS),XS=P({},Aa,{propertyName:0,elapsedTime:0,pseudoElement:0}),qS=Pn(XS),YS=P({},El,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),kS=Pn(YS),WS=P({},Aa,{newState:0,oldState:0,source:0}),jS=Pn(WS),ZS=[9,13,27,32],Uc=$i&&"CompositionEvent"in window,po=null;$i&&"documentMode"in document&&(po=document.documentMode);var KS=$i&&"TextEvent"in window&&!po,Gp=$i&&(!Uc||po&&8<po&&11>=po),Vp=" ",Xp=!1;function qp(t,e){switch(t){case"keyup":return ZS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Yp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Qr=!1;function QS(t,e){switch(t){case"compositionend":return Yp(e);case"keypress":return e.which!==32?null:(Xp=!0,Vp);case"textInput":return t=e.data,t===Vp&&Xp?null:t;default:return null}}function JS(t,e){if(Qr)return t==="compositionend"||!Uc&&qp(t,e)?(t=Pp(),Sl=Ac=ba=null,Qr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Gp&&e.locale!=="ko"?null:e.data;default:return null}}var $S={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function kp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!$S[t.type]:e==="textarea"}function Wp(t,e,i,r){Zr?Kr?Kr.push(r):Kr=[r]:Zr=r,e=Tu(e,"onChange"),0<e.length&&(i=new Ml("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var mo=null,go=null;function tx(t){O_(t,0)}function Tl(t){var e=ve(t);if(Cp(e))return t}function jp(t,e){if(t==="change")return e}var Zp=!1;if($i){var Nc;if($i){var Lc="oninput"in document;if(!Lc){var Kp=document.createElement("div");Kp.setAttribute("oninput","return;"),Lc=typeof Kp.oninput=="function"}Nc=Lc}else Nc=!1;Zp=Nc&&(!document.documentMode||9<document.documentMode)}function Qp(){mo&&(mo.detachEvent("onpropertychange",Jp),go=mo=null)}function Jp(t){if(t.propertyName==="value"&&Tl(go)){var e=[];Wp(e,go,t,Ec(t)),zp(tx,e)}}function ex(t,e,i){t==="focusin"?(Qp(),mo=e,go=i,mo.attachEvent("onpropertychange",Jp)):t==="focusout"&&Qp()}function nx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Tl(go)}function ix(t,e){if(t==="click")return Tl(e)}function ax(t,e){if(t==="input"||t==="change")return Tl(e)}function rx(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Kn=typeof Object.is=="function"?Object.is:rx;function _o(t,e){if(Kn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!$t.call(e,l)||!Kn(t[l],e[l]))return!1}return!0}function Oc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function $p(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function tm(t,e){var i=$p(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=$p(i)}}function em(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?em(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function nm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Oc(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=Oc(t.document)}return e}function zc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var sx=$i&&"documentMode"in document&&11>=document.documentMode,Jr=null,Pc=null,vo=null,Ic=!1;function im(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Ic||Jr==null||Jr!==Oc(r)||(r=Jr,"selectionStart"in r&&zc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),vo&&_o(vo,r)||(vo=r,r=Tu(Pc,"onSelect"),0<r.length&&(e=new Ml("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=Jr)))}function hr(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var $r={animationend:hr("Animation","AnimationEnd"),animationiteration:hr("Animation","AnimationIteration"),animationstart:hr("Animation","AnimationStart"),transitionrun:hr("Transition","TransitionRun"),transitionstart:hr("Transition","TransitionStart"),transitioncancel:hr("Transition","TransitionCancel"),transitionend:hr("Transition","TransitionEnd")},Bc={},am={};$i&&(am=document.createElement("div").style,"AnimationEvent"in window||(delete $r.animationend.animation,delete $r.animationiteration.animation,delete $r.animationstart.animation),"TransitionEvent"in window||delete $r.transitionend.transition);function dr(t){if(Bc[t])return Bc[t];if(!$r[t])return t;var e=$r[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in am)return Bc[t]=e[i];return t}var rm=dr("animationend"),sm=dr("animationiteration"),om=dr("animationstart"),ox=dr("transitionrun"),lx=dr("transitionstart"),ux=dr("transitioncancel"),lm=dr("transitionend"),um=new Map,Fc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Fc.push("scrollEnd");function _i(t,e){um.set(t,e),an(e,[t])}var cx=0;function ta(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=yi.identifierPrefix;var i=cx++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function cm(t){if(t==null||typeof t=="string")return t;var e=null,i=Ss;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function ea(t,e){return t=cm(t),e=cm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var bl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},si=[],ts=0,Hc=0;function Al(){for(var t=ts,e=Hc=ts=0;e<t;){var i=si[e];si[e++]=null;var r=si[e];si[e++]=null;var l=si[e];si[e++]=null;var c=si[e];if(si[e++]=null,r!==null&&l!==null){var p=r.pending;p===null?l.next=l:(l.next=p.next,p.next=l),r.pending=l}c!==0&&fm(i,l,c)}}function Rl(t,e,i,r){si[ts++]=t,si[ts++]=e,si[ts++]=i,si[ts++]=r,Hc|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Gc(t,e,i,r){return Rl(t,e,i,r),Cl(t)}function pr(t,e){return Rl(t,null,null,e),Cl(t)}function fm(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-Dn(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function Cl(t){if(50<Ho)throw Ho=0,_u=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var es={};function fx(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gn(t,e,i,r){return new fx(t,e,i,r)}function Vc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function na(t,e){var i=t.alternate;return i===null?(i=Gn(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function hm(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function wl(t,e,i,r,l,c){var p=0;if(r=t,typeof r=="function")Vc(r)&&(p=1);else if(typeof r=="string")p=Fy(t,i,_e.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Gt:return t=Gn(31,i,e,l),t.elementType=Gt,t.lanes=c,t;case H:return mr(i.children,l,c,e);case ot:p=8,l|=24;break;case st:return t=Gn(12,i,e,l|2),t.elementType=st,t.lanes=c,t;case at:return t=Gn(13,i,e,l),t.elementType=at,t.lanes=c,t;case Q:return t=Gn(19,i,e,l),t.elementType=Q,t.lanes=c,t;case te:case C:return t=l|32,t=Gn(30,i,e,t),t.elementType=C,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ht:p=10;break t;case gt:p=9;break t;case W:p=11;break t;case St:p=14;break t;case xt:p=16,r=null;break t}p=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=Gn(p,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function mr(t,e,i,r){return t=Gn(7,t,r,e),t.lanes=i,t}function Xc(t,e,i){return t=Gn(6,t,null,e),t.lanes=i,t}function dm(t){var e=Gn(18,null,null,0);return e.stateNode=t,e}function qc(t,e,i){return e=Gn(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var pm=new WeakMap;function oi(t,e){if(typeof t=="object"&&t!==null){var i=pm.get(t);return i!==void 0?i:(e={value:t,source:e,stack:Kt(e)},pm.set(t,e),e)}return{value:t,source:e,stack:Kt(e)}}var ns=[],is=0,Dl=null,So=0,li=[],ui=0,Ra=null,Ui=1,Ni="";function ia(t,e){ns[is++]=So,ns[is++]=Dl,Dl=t,So=e}function mm(t,e,i){li[ui++]=Ui,li[ui++]=Ni,li[ui++]=Ra,Ra=t;var r=Ui;t=Ni;var l=32-Dn(r)-1;r&=~(1<<l),i+=1;var c=32-Dn(e)+l;if(30<c){var p=l-l%5;c=(r&(1<<p)-1).toString(32),r>>=p,l-=p,Ui=1<<32-Dn(e)+l|i<<l|r,Ni=c+t}else Ui=1<<c|i<<l|r,Ni=t}function Ul(t){t.return!==null&&(ia(t,1),mm(t,1,0))}function Yc(t){for(;t===Dl;)Dl=ns[--is],ns[is]=null,So=ns[--is],ns[is]=null;for(;t===Ra;)Ra=li[--ui],li[ui]=null,Ni=li[--ui],li[ui]=null,Ui=li[--ui],li[ui]=null}function gm(t,e){li[ui++]=Ui,li[ui++]=Ni,li[ui++]=Ra,Ui=e.id,Ni=e.overflow,Ra=t}var vn=null,qe=null,fe=!1,Ca=null,ci=!1,kc=Error(s(519));function wa(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw xo(oi(e,t)),kc}function _m(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[Tt]=t,e[Dt]=r,i){case"dialog":ge("cancel",e),ge("close",e);break;case"iframe":case"object":case"embed":ge("load",e);break;case"video":case"audio":for(i=0;i<Vo.length;i++)ge(Vo[i],e);break;case"source":ge("error",e);break;case"img":case"image":case"link":ge("error",e),ge("load",e);break;case"details":ge("toggle",e);break;case"input":ge("invalid",e),wp(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ge("invalid",e);break;case"textarea":ge("invalid",e),Up(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||B_(e.textContent,i)?(r.popover!=null&&(ge("beforetoggle",e),ge("toggle",e)),r.onScroll!=null&&ge("scroll",e),r.onScrollEnd!=null&&ge("scrollend",e),r.onClick!=null&&(e.onclick=Di),e=!0):e=!1,e||wa(t,!0)}function Nl(t){for(vn=t.return;vn;)switch(vn.tag){case 5:case 31:case 13:ci=!1;return;case 27:case 3:ci=!0;return;default:vn=vn.return}}function as(t){if(t!==vn)return!1;if(!fe)return Nl(t),fe=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Eh(t.type,t.memoizedProps)),i=!i),i&&qe&&wa(t),Nl(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));qe=iv(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));qe=iv(t)}else e===27?(e=qe,Ya(t.type)?(t=Nh,Nh=null,qe=t):qe=e):qe=vn?hi(t.stateNode.nextSibling):null;return!0}function gr(){qe=vn=null,fe=!1}function Wc(){var t=Ca;return t!==null&&(qn===null?qn=t:qn.push.apply(qn,t),Ca=null),t}function xo(t){Ca===null?Ca=[t]:Ca.push(t)}var jc=ie(null),_r=null,aa=null;function Da(t,e,i){Ct(jc,e._currentValue),e._currentValue=i}function ra(t){t._currentValue=jc.current,Zt(jc)}function Ll(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function Zc(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var p=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var z=0;z<e.length;z++)if(E.context===e[z]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),Ll(c.return,i,t),r||(p=null);break t}c=E.next}}else if(l.tag===18){if(p=l.return,p===null)throw Error(s(341));p.lanes|=i,c=p.alternate,c!==null&&(c.lanes|=i),Ll(p,i,t),p=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,p=l.alternate,p!==null&&(p.lanes|=i),Ll(l.return,i,t),p=l.child,p=p!==null?p.sibling:null):p=l.child;if(p!==null)p.return=l;else for(p=l;p!==null;){if(p===t){p=null;break}if(l=p.sibling,l!==null){l.return=p.return,p=l;break}p=p.return}l=p}}function vr(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var p=l.alternate;if(p===null)throw Error(s(387));if(p=p.memoizedProps,p!==null){var E=l.type;Kn(l.pendingProps.value,p.value)||(t!==null?t.push(E):t=[E])}}else if(l===T.current){if(p=l.alternate,p===null)throw Error(s(387));p.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(ws):t=[ws])}l=l.return}return t!==null&&Zc(e,t,i,r),e.flags|=262144,t!==null}function Ol(t){for(t=t.firstContext;t!==null;){if(!Kn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Sr(t){_r=t,aa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Tn(t){return vm(_r,t)}function zl(t,e){return _r===null&&Sr(t),vm(t,e)}function vm(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},aa===null){if(t===null)throw Error(s(308));aa=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else aa=aa.next=e;return i}var hx=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},dx=o.unstable_scheduleCallback,px=o.unstable_NormalPriority,rn={$$typeof:ht,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Kc(){return{controller:new hx,data:new Map,refCount:0}}function yo(t){t.refCount--,t.refCount===0&&dx(px,function(){t.controller.abort()})}function Sm(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var Mo=null;function mx(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Eo=null,Qc=0,xr=0,rs=null;function gx(t,e){if(Eo===null){var i=Eo=[];Qc=0,xr=ph(),rs={status:"pending",value:void 0,then:function(r){i.push(r)}}}return Qc++,e.then(xm,xm),e}function xm(){if(--Qc===0&&(Mo=null,Eo!==null)){rs!==null&&(rs.status="fulfilled");var t=Eo;Eo=null,xr=0,rs=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function _x(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var ym=Et.S;Et.S=function(t,e){if(d_=V(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&gx(t,e),Mo!==null)for(var i=Es;i!==null;)Sm(i,Mo),i=i.next;if(i=t.types,i!==null){for(var r=Es;r!==null;)Sm(r,i),r=r.next;if(xr!==0){r=Mo,r===null&&(r=Mo=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}ym!==null&&ym(t,e)};var yr=ie(null);function Jc(){var t=yr.current;return t!==null?t:Ve.pooledCache}function Pl(t,e){e===null?Ct(yr,yr.current):Ct(yr,e.pool)}function Mm(){var t=Jc();return t===null?null:{parent:rn._currentValue,pool:t}}var ss=Error(s(460)),$c=Error(s(474)),Il=Error(s(542)),Bl={then:function(){}};function Em(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Tm(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(Di,Di),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Am(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Di,Di);else{if(t=Ve,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Am(t),t}throw Er=e,ss}}function Mr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Er=i,ss):i}}var Er=null;function bm(){if(Er===null)throw Error(s(459));var t=Er;return Er=null,t}function Am(t){if(t===ss||t===Il)throw Error(s(483))}var os=null,To=0;function Fl(t){var e=To;return To+=1,os===null&&(os=[]),Tm(os,t,e)}function Ua(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Hl(t,e){throw e.$$typeof===B?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Rm(t){function e(Y,F){if(t){var J=Y.deletions;J===null?(Y.deletions=[F],Y.flags|=16):J.push(F)}}function i(Y,F){if(!t)return null;for(;F!==null;)e(Y,F),F=F.sibling;return null}function r(Y){for(var F=new Map;Y!==null;)Y.key===null?F.set(Y.index,Y):F.set(Y.key,Y),Y=Y.sibling;return F}function l(Y,F){return Y=na(Y,F),Y.index=0,Y.sibling=null,Y}function c(Y,F,J){return Y.index=J,t?(J=Y.alternate,J!==null?(J=J.index,J<F?(Y.flags|=2,F):J):(Y.flags|=134217730,F)):(Y.flags|=1048576,F)}function p(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function E(Y,F,J,ct){return F===null||F.tag!==6?(F=Xc(J,Y.mode,ct),F.return=Y,F):(F=l(F,J),F.return=Y,F)}function z(Y,F,J,ct){var Ft=J.type;return Ft===H?(Y=et(Y,F,J.props.children,ct,J.key),Ua(Y,J),Y):F!==null&&(F.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===xt&&Mr(Ft)===F.type)?(F=l(F,J.props),Ua(F,J),F.return=Y,F):(F=wl(J.type,J.key,J.props,null,Y.mode,ct),Ua(F,J),F.return=Y,F)}function k(Y,F,J,ct){return F===null||F.tag!==4||F.stateNode.containerInfo!==J.containerInfo||F.stateNode.implementation!==J.implementation?(F=qc(J,Y.mode,ct),F.return=Y,F):(F=l(F,J.children||[]),F.return=Y,F)}function et(Y,F,J,ct,Ft){return F===null||F.tag!==7?(F=mr(J,Y.mode,ct,Ft),F.return=Y,F):(F=l(F,J),F.return=Y,F)}function ft(Y,F,J){if(typeof F=="string"&&F!==""||typeof F=="number"||typeof F=="bigint")return F=Xc(""+F,Y.mode,J),F.return=Y,F;if(typeof F=="object"&&F!==null){switch(F.$$typeof){case U:return J=wl(F.type,F.key,F.props,null,Y.mode,J),Ua(J,F),J.return=Y,J;case A:return F=qc(F,Y.mode,J),F.return=Y,F;case xt:return F=Mr(F),ft(Y,F,J)}if(Bt(F)||ut(F))return F=mr(F,Y.mode,J,null),F.return=Y,F;if(typeof F.then=="function")return ft(Y,Fl(F),J);if(F.$$typeof===ht)return ft(Y,zl(Y,F),J);Hl(Y,F)}return null}function X(Y,F,J,ct){var Ft=F!==null?F.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Ft!==null?null:E(Y,F,""+J,ct);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case U:return J.key===Ft?z(Y,F,J,ct):null;case A:return J.key===Ft?k(Y,F,J,ct):null;case xt:return J=Mr(J),X(Y,F,J,ct)}if(Bt(J)||ut(J))return Ft!==null?null:et(Y,F,J,ct,null);if(typeof J.then=="function")return X(Y,F,Fl(J),ct);if(J.$$typeof===ht)return X(Y,F,zl(Y,J),ct);Hl(Y,J)}return null}function $(Y,F,J,ct,Ft){if(typeof ct=="string"&&ct!==""||typeof ct=="number"||typeof ct=="bigint")return Y=Y.get(J)||null,E(F,Y,""+ct,Ft);if(typeof ct=="object"&&ct!==null){switch(ct.$$typeof){case U:return Y=Y.get(ct.key===null?J:ct.key)||null,z(F,Y,ct,Ft);case A:return Y=Y.get(ct.key===null?J:ct.key)||null,k(F,Y,ct,Ft);case xt:return ct=Mr(ct),$(Y,F,J,ct,Ft)}if(Bt(ct)||ut(ct))return Y=Y.get(J)||null,et(F,Y,ct,Ft,null);if(typeof ct.then=="function")return $(Y,F,J,Fl(ct),Ft);if(ct.$$typeof===ht)return $(Y,F,J,zl(F,ct),Ft);Hl(F,ct)}return null}function wt(Y,F,J,ct){for(var Ft=null,xe=null,Wt=F,Jt=F=0,ln=null;Wt!==null&&Jt<J.length;Jt++){Wt.index>Jt?(ln=Wt,Wt=null):ln=Wt.sibling;var be=X(Y,Wt,J[Jt],ct);if(be===null){Wt===null&&(Wt=ln);break}t&&Wt&&be.alternate===null&&e(Y,Wt),F=c(be,F,Jt),xe===null?Ft=be:xe.sibling=be,xe=be,Wt=ln}if(Jt===J.length)return i(Y,Wt),fe&&ia(Y,Jt),Ft;if(Wt===null){for(;Jt<J.length;Jt++)Wt=ft(Y,J[Jt],ct),Wt!==null&&(F=c(Wt,F,Jt),xe===null?Ft=Wt:xe.sibling=Wt,xe=Wt);return fe&&ia(Y,Jt),Ft}for(Wt=r(Wt);Jt<J.length;Jt++)ln=$(Wt,Y,Jt,J[Jt],ct),ln!==null&&(t&&(be=ln.alternate,be!==null&&Wt.delete(be.key===null?Jt:be.key)),F=c(ln,F,Jt),xe===null?Ft=ln:xe.sibling=ln,xe=ln);return t&&Wt.forEach(function(Ka){return e(Y,Ka)}),fe&&ia(Y,Jt),Ft}function Xt(Y,F,J,ct){if(J==null)throw Error(s(151));for(var Ft=null,xe=null,Wt=F,Jt=F=0,ln=null,be=J.next();Wt!==null&&!be.done;Jt++,be=J.next()){Wt.index>Jt?(ln=Wt,Wt=null):ln=Wt.sibling;var Ka=X(Y,Wt,be.value,ct);if(Ka===null){Wt===null&&(Wt=ln);break}t&&Wt&&Ka.alternate===null&&e(Y,Wt),F=c(Ka,F,Jt),xe===null?Ft=Ka:xe.sibling=Ka,xe=Ka,Wt=ln}if(be.done)return i(Y,Wt),fe&&ia(Y,Jt),Ft;if(Wt===null){for(;!be.done;Jt++,be=J.next())be=ft(Y,be.value,ct),be!==null&&(F=c(be,F,Jt),xe===null?Ft=be:xe.sibling=be,xe=be);return fe&&ia(Y,Jt),Ft}for(Wt=r(Wt);!be.done;Jt++,be=J.next())be=$(Wt,Y,Jt,be.value,ct),be!==null&&(t&&(ln=be.alternate,ln!==null&&Wt.delete(ln.key===null?Jt:ln.key)),F=c(be,F,Jt),xe===null?Ft=be:xe.sibling=be,xe=be);return t&&Wt.forEach(function(Qy){return e(Y,Qy)}),fe&&ia(Y,Jt),Ft}function le(Y,F,J,ct){if(typeof J=="object"&&J!==null&&J.type===H&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case U:t:{for(var Ft=J.key;F!==null;){if(F.key===Ft){if(Ft=J.type,Ft===H){if(F.tag===7){i(Y,F.sibling),ct=l(F,J.props.children),Ua(ct,J),ct.return=Y,Y=ct;break t}}else if(F.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===xt&&Mr(Ft)===F.type){i(Y,F.sibling),ct=l(F,J.props),Ua(ct,J),ct.return=Y,Y=ct;break t}i(Y,F);break}else e(Y,F);F=F.sibling}J.type===H?(ct=mr(J.props.children,Y.mode,ct,J.key),Ua(ct,J),ct.return=Y,Y=ct):(ct=wl(J.type,J.key,J.props,null,Y.mode,ct),Ua(ct,J),ct.return=Y,Y=ct)}return p(Y);case A:t:{for(Ft=J.key;F!==null;){if(F.key===Ft)if(F.tag===4&&F.stateNode.containerInfo===J.containerInfo&&F.stateNode.implementation===J.implementation){i(Y,F.sibling),ct=l(F,J.children||[]),ct.return=Y,Y=ct;break t}else{i(Y,F);break}else e(Y,F);F=F.sibling}ct=qc(J,Y.mode,ct),ct.return=Y,Y=ct}return p(Y);case xt:return J=Mr(J),le(Y,F,J,ct)}if(Bt(J))return wt(Y,F,J,ct);if(ut(J)){if(Ft=ut(J),typeof Ft!="function")throw Error(s(150));return J=Ft.call(J),Xt(Y,F,J,ct)}if(typeof J.then=="function")return le(Y,F,Fl(J),ct);if(J.$$typeof===ht)return le(Y,F,zl(Y,J),ct);Hl(Y,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,F!==null&&F.tag===6?(i(Y,F.sibling),ct=l(F,J),ct.return=Y,Y=ct):(i(Y,F),ct=Xc(J,Y.mode,ct),ct.return=Y,Y=ct),p(Y)):i(Y,F)}return function(Y,F,J,ct){try{To=0;var Ft=le(Y,F,J,ct);return os=null,Ft}catch(Wt){if(Wt===ss||Wt===Il)throw Wt;var xe=Gn(29,Wt,null,Y.mode);return xe.lanes=ct,xe.return=Y,xe}finally{}}}var Tr=Rm(!0),Cm=Rm(!1),Na=!1;function tf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ef(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function La(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Oa(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ue&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=Cl(t),fm(t,null,i),e}return Rl(t,r,e,i),Cl(t)}function bo(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,b(t,i)}}function nf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var p={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=p:c=c.next=p,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var af=!1;function Ao(){if(af){var t=rs;if(t!==null)throw t}}function Ro(t,e,i,r){af=!1;var l=t.updateQueue;Na=!1;var c=l.firstBaseUpdate,p=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var z=E,k=z.next;z.next=null,p===null?c=k:p.next=k,p=z;var et=t.alternate;et!==null&&(et=et.updateQueue,E=et.lastBaseUpdate,E!==p&&(E===null?et.firstBaseUpdate=k:E.next=k,et.lastBaseUpdate=z))}if(c!==null){var ft=l.baseState;p=0,et=k=z=null,E=c;do{var X=E.lane&-536870913,$=X!==E.lane;if($?(Se&X)===X:(r&X)===X){X!==0&&X===xr&&(af=!0),et!==null&&(et=et.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var wt=t,Xt=E;X=e;var le=i;switch(Xt.tag){case 1:if(wt=Xt.payload,typeof wt=="function"){ft=wt.call(le,ft,X);break t}ft=wt;break t;case 3:wt.flags=wt.flags&-65537|128;case 0:if(wt=Xt.payload,X=typeof wt=="function"?wt.call(le,ft,X):wt,X==null)break t;ft=P({},ft,X);break t;case 2:Na=!0}}X=E.callback,X!==null&&(t.flags|=64,$&&(t.flags|=8192),$=l.callbacks,$===null?l.callbacks=[X]:$.push(X))}else $={lane:X,tag:E.tag,payload:E.payload,callback:E.callback,next:null},et===null?(k=et=$,z=ft):et=et.next=$,p|=X;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;$=E,E=$.next,$.next=null,l.lastBaseUpdate=$,l.shared.pending=null}}while(!0);et===null&&(z=ft),l.baseState=z,l.firstBaseUpdate=k,l.lastBaseUpdate=et,c===null&&(l.shared.lanes=0),Ga|=p,t.lanes=p,t.memoizedState=ft}}function wm(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function Dm(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)wm(i[t],e)}var za=ie(null),Gl=ie(0);function Um(t,e){t=ca,Ct(Gl,t),Ct(za,e),ca=t|e.baseLanes}function rf(){Ct(Gl,ca),Ct(za,za.current)}function sf(){ca=Gl.current,Zt(za),Zt(Gl)}var bn=ie(null),Nn=null;function Pa(t){var e=t.alternate;Ct(An,An.current&1),Ct(bn,t),Nn===null&&(e===null||za.current!==null||e.memoizedState!==null)&&(Nn=t)}function of(t){Ct(An,An.current),Ct(bn,t),Nn===null&&(Nn=t)}function Nm(t){t.tag===22?(Ct(An,An.current),Ct(bn,t),Nn===null&&(Nn=t)):Ia()}function Ia(){Ct(An,An.current),Ct(bn,bn.current)}function Qn(t){Zt(bn),Nn===t&&(Nn=null),Zt(An)}var An=ie(0);function Co(t,e){Ct(bn,bn.current),Ct(An,e)}function lf(t){Zt(An),Zt(bn),Nn===t&&(Nn=null)}function Vl(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Dh(i)||Uh(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var sa=0,oe=null,Be=null,sn=null,Xl=!1,ls=!1,br=!1,ql=0,wo=0,us=null,vx=0;function Je(){throw Error(s(321))}function uf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!Kn(t[i],e[i]))return!1;return!0}function cf(t,e,i,r,l,c){return sa=c,oe=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Et.H=t===null||t.memoizedState===null?mg:gg,br=!1,c=i(r,l),br=!1,ls&&(c=Om(e,i,r,l)),Lm(t),c}function Lm(t){Et.H=Ql;var e=Be!==null&&Be.next!==null;if(sa=0,sn=Be=oe=null,Xl=!1,wo=0,us=null,e)throw Error(s(300));t===null||on||(t=t.dependencies,t!==null&&Ol(t)&&(on=!0))}function Om(t,e,i,r){oe=t;var l=0;do{if(ls&&(us=null),wo=0,ls=!1,25<=l)throw Error(s(301));if(l+=1,sn=Be=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Et.H=Ax,c=e(i,r)}while(ls);return c}function Sx(){var t=Et.H,e=t.useState()[0];return e=typeof e.then=="function"?Do(e):e,t=t.useState()[0],(Be!==null?Be.memoizedState:null)!==t&&(oe.flags|=1024),e}function ff(){var t=ql!==0;return ql=0,t}function hf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function df(t){if(Xl){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Xl=!1}sa=0,sn=Be=oe=null,ls=!1,wo=ql=0,us=null}function In(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?oe.memoizedState=sn=t:sn=sn.next=t,sn}function nn(){if(Be===null){var t=oe.alternate;t=t!==null?t.memoizedState:null}else t=Be.next;var e=sn===null?oe.memoizedState:sn.next;if(e!==null)sn=e,Be=t;else{if(t===null)throw oe.alternate===null?Error(s(467)):Error(s(310));Be=t,t={memoizedState:Be.memoizedState,baseState:Be.baseState,baseQueue:Be.baseQueue,queue:Be.queue,next:null},sn===null?oe.memoizedState=sn=t:sn=sn.next=t}return sn}function Yl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Do(t){var e=wo;return wo+=1,us===null&&(us=[]),t=Tm(us,t,e),e=oe,(sn===null?e.memoizedState:sn.next)===null&&(e=e.alternate,Et.H=e===null||e.memoizedState===null?mg:gg),t}function kl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Do(t);if(t.$$typeof===Z)return;if(t.$$typeof===ht)return Tn(t)}throw Error(s(438,String(t)))}function pf(t){var e=null,i=oe.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=oe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=Yl(),oe.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=ye;return e.index++,i}function oa(t,e){return typeof e=="function"?e(t):e}function Wl(t){var e=nn();return mf(e,Be,t)}function mf(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var p=l.next;l.next=c.next,c.next=p}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var E=p=null,z=null,k=e,et=!1;do{var ft=k.lane&-536870913;if(ft!==k.lane?(Se&ft)===ft:(sa&ft)===ft){var X=k.revertLane;if(X===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null}),ft===xr&&(et=!0);else if((sa&X)===X){k=k.next,X===xr&&(et=!0);continue}else ft={lane:0,revertLane:k.revertLane,gesture:null,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null},z===null?(E=z=ft,p=c):z=z.next=ft,oe.lanes|=X,Ga|=X;ft=k.action,br&&i(c,ft),c=k.hasEagerState?k.eagerState:i(c,ft)}else X={lane:ft,revertLane:k.revertLane,gesture:k.gesture,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null},z===null?(E=z=X,p=c):z=z.next=X,oe.lanes|=ft,Ga|=ft;k=k.next}while(k!==null&&k!==e);if(z===null?p=c:z.next=E,!Kn(c,t.memoizedState)&&(on=!0,et&&(i=rs,i!==null)))throw i;t.memoizedState=c,t.baseState=p,t.baseQueue=z,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function gf(t){var e=nn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var p=l=l.next;do c=t(c,p.action),p=p.next;while(p!==l);Kn(c,e.memoizedState)||(on=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function zm(t,e,i){var r=oe,l=nn(),c=fe;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var p=!Kn((Be||l).memoizedState,i);if(p&&(l.memoizedState=i,on=!0),l=l.queue,Sf(Bm.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||p||sn!==null&&(sn.memoizedState.tag&1)!==0,cs(t?9:8,{destroy:void 0},Im.bind(null,r,l,i,e),null),t){if(r.flags|=2048,Ve===null)throw Error(s(349));c||(sa&127)!==0||Pm(r,e,i)}return i}function Pm(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=oe.updateQueue,e===null?(e=Yl(),oe.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function Im(t,e,i,r){e.value=i,e.getSnapshot=r,Fm(e)&&Hm(t)}function Bm(t,e,i){return i(function(){Fm(e)&&Hm(t)})}function Fm(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!Kn(t,i)}catch{return!0}}function Hm(t){var e=pr(t,2);e!==null&&Yn(e,t,2)}function _f(t){var e=In();if(typeof t=="function"){var i=t;if(t=i(),br){gn(!0);try{i()}finally{gn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:t},e}function Gm(t,e,i,r){return t.baseState=i,mf(t,Be,typeof r=="function"?r:oa)}function xx(t,e,i,r,l){if(Kl(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(p){c.listeners.push(p)}};Et.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,Vm(e,c)):(c.next=i.next,e.pending=i.next=c)}}function Vm(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=Et.T,p={};p.types=c!==null?c.types:null,Et.T=p;try{var E=i(l,r),z=Et.S;z!==null&&z(p,E),Xm(t,e,E)}catch(k){vf(t,e,k)}finally{c!==null&&p.types!==null&&(c.types=p.types),Et.T=c}}else try{c=i(l,r),Xm(t,e,c)}catch(k){vf(t,e,k)}}function Xm(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){qm(t,e,r)},function(r){return vf(t,e,r)}):qm(t,e,i)}function qm(t,e,i){e.status="fulfilled",e.value=i,Ym(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,Vm(t,i)))}function vf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,Ym(e),e=e.next;while(e!==r)}t.action=null}function Ym(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function km(t,e){return e}function Wm(t,e){if(fe){var i=Ve.formState;if(i!==null){t:{var r=oe;if(fe){if(qe){e:{for(var l=qe,c=ci;l.nodeType!==8;){if(!c){l=null;break e}if(l=hi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){qe=hi(l.nextSibling),r=l.data==="F!";break t}}wa(r)}r=!1}r&&(e=i[0])}}return i=In(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:km,lastRenderedState:e},i.queue=r,i=hg.bind(null,oe,r),r.dispatch=i,r=_f(!1),c=Tf.bind(null,oe,!1,r.queue),r=In(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=xx.bind(null,oe,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function jm(t){var e=nn();return Zm(e,Be,t)}function Zm(t,e,i){if(e=mf(t,e,km)[0],t=Wl(oa)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=Do(e)}catch(p){throw p===ss?Il:p}else r=e;e=nn();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(oe.flags|=2048,cs(9,{destroy:void 0},yx.bind(null,l,i),null)),[r,c,t]}function yx(t,e){t.action=e}function Km(t){var e=nn(),i=Be;if(i!==null)return Zm(e,i,t);nn(),e=e.memoizedState,i=nn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function cs(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=oe.updateQueue,e===null&&(e=Yl(),oe.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function Qm(){return nn().memoizedState}function jl(t,e,i,r){var l=In();oe.flags|=t,l.memoizedState=cs(1|e,{destroy:void 0},i,r===void 0?null:r)}function Zl(t,e,i,r){var l=nn();r=r===void 0?null:r;var c=l.memoizedState.inst;Be!==null&&r!==null&&uf(r,Be.memoizedState.deps)?l.memoizedState=cs(e,c,i,r):(oe.flags|=t,l.memoizedState=cs(1|e,c,i,r))}function Jm(t,e){jl(8390656,8,t,e)}function Sf(t,e){Zl(2048,8,t,e)}function Mx(t){oe.flags|=4;var e=oe.updateQueue;if(e===null)e=Yl(),oe.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function $m(t){var e=nn().memoizedState;return Mx({ref:e,nextImpl:t}),function(){if((Ue&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function tg(t,e){return Zl(4,2,t,e)}function eg(t,e){return Zl(4,4,t,e)}function ng(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function ig(t,e,i){i=i!=null?i.concat([t]):null,Zl(4,4,ng.bind(null,e,t),i)}function xf(){}function ag(t,e){var i=nn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&uf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function rg(t,e){var i=nn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&uf(e,r[1]))return r[0];if(r=t(),br){gn(!0);try{t()}finally{gn(!1)}}return i.memoizedState=[r,e],r}function yf(t,e,i){return i===void 0||(sa&1073741824)!==0&&(Se&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=m_(),oe.lanes|=t,Ga|=t,i)}function sg(t,e,i,r){return Kn(i,e)?i:za.current!==null?(t=yf(t,i,r),Kn(t,e)||(on=!0),t):(sa&106)===0||(sa&1073741824)!==0&&(Se&261930)===0?(on=!0,t.memoizedState=i):(t=m_(),oe.lanes|=t,Ga|=t,e)}function og(t,e,i,r,l){var c=Rt.p;Rt.p=c!==0&&8>c?c:8;var p=Et.T,E={};E.types=p!==null?p.types:null,Et.T=E,Tf(t,!1,e,i);try{var z=l(),k=Et.S;if(k!==null&&k(E,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var et=_x(z,r);Uo(t,e,et,ei(t))}else Uo(t,e,r,ei(t))}catch(ft){Uo(t,e,{then:function(){},status:"rejected",reason:ft},ei())}finally{Rt.p=c,p!==null&&E.types!==null&&(p.types=E.types),Et.T=p}}function Ex(){}function Mf(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=lg(t).queue;og(t,l,e,De,i===null?Ex:function(){return ug(t),i(r)})}function lg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:De,baseState:De,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:De},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function ug(t){var e=lg(t);e.next===null&&(e=t.alternate.memoizedState),Uo(t,e.next.queue,{},ei())}function Ef(){return Tn(ws)}function cg(){return nn().memoizedState}function fg(){return nn().memoizedState}function Tx(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=ei();t=La(i);var r=Oa(e,t,i);r!==null&&(Yn(r,e,i),bo(r,e,i)),e={cache:Kc()},t.payload=e;return}e=e.return}}function bx(t,e,i){var r=ei();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Kl(t)?dg(e,i):(i=Gc(t,e,i,r),i!==null&&(Yn(i,t,r),pg(i,e,r)))}function hg(t,e,i){var r=ei();Uo(t,e,i,r)}function Uo(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(Kl(t))dg(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var p=e.lastRenderedState,E=c(p,i);if(l.hasEagerState=!0,l.eagerState=E,Kn(E,p))return Rl(t,e,l,0),Ve===null&&Al(),!1}catch{}finally{}if(i=Gc(t,e,l,r),i!==null)return Yn(i,t,r),pg(i,e,r),!0}return!1}function Tf(t,e,i,r){if(r={lane:2,revertLane:ph(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Kl(t)){if(e)throw Error(s(479))}else e=Gc(t,i,r,2),e!==null&&Yn(e,t,2)}function Kl(t){var e=t.alternate;return t===oe||e!==null&&e===oe}function dg(t,e){ls=Xl=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function pg(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,b(t,i)}}var Ql={readContext:Tn,use:kl,useCallback:Je,useContext:Je,useEffect:Je,useImperativeHandle:Je,useLayoutEffect:Je,useInsertionEffect:Je,useMemo:Je,useReducer:Je,useRef:Je,useState:Je,useDebugValue:Je,useDeferredValue:Je,useTransition:Je,useSyncExternalStore:Je,useId:Je,useHostTransitionStatus:Je,useFormState:Je,useActionState:Je,useOptimistic:Je,useMemoCache:Je,useCacheRefresh:Je,useEffectEvent:Je},mg={readContext:Tn,use:kl,useCallback:function(t,e){return In().memoizedState=[t,e===void 0?null:e],t},useContext:Tn,useEffect:Jm,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,jl(4194308,4,ng.bind(null,e,t),i)},useLayoutEffect:function(t,e){return jl(4194308,4,t,e)},useInsertionEffect:function(t,e){jl(4,2,t,e)},useMemo:function(t,e){var i=In();e=e===void 0?null:e;var r=t();if(br){gn(!0);try{t()}finally{gn(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=In();if(i!==void 0){var l=i(e);if(br){gn(!0);try{i(e)}finally{gn(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=bx.bind(null,oe,t),[r.memoizedState,t]},useRef:function(t){var e=In();return t={current:t},e.memoizedState=t},useState:function(t){t=_f(t);var e=t.queue,i=hg.bind(null,oe,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:xf,useDeferredValue:function(t,e){var i=In();return yf(i,t,e)},useTransition:function(){var t=_f(!1);return t=og.bind(null,oe,t.queue,!0,!1),In().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=oe,l=In();if(fe){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),Ve===null)throw Error(s(349));(Se&127)!==0||Pm(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,Jm(Bm.bind(null,r,c,t),[t]),r.flags|=2048,cs(9,{destroy:void 0},Im.bind(null,r,c,i,e),null),i},useId:function(){var t=In(),e=Ve.identifierPrefix;if(fe){var i=Ni,r=Ui;i=(r&~(1<<32-Dn(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=ql++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=vx++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Ef,useFormState:Wm,useActionState:Wm,useOptimistic:function(t){var e=In();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=Tf.bind(null,oe,!0,i),i.dispatch=e,[t,e]},useMemoCache:pf,useCacheRefresh:function(){return In().memoizedState=Tx.bind(null,oe)},useEffectEvent:function(t){var e=In(),i={impl:t};return e.memoizedState=i,function(){if((Ue&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},gg={readContext:Tn,use:kl,useCallback:ag,useContext:Tn,useEffect:Sf,useImperativeHandle:ig,useInsertionEffect:tg,useLayoutEffect:eg,useMemo:rg,useReducer:Wl,useRef:Qm,useState:function(){return Wl(oa)},useDebugValue:xf,useDeferredValue:function(t,e){var i=nn();return sg(i,Be.memoizedState,t,e)},useTransition:function(){var t=Wl(oa)[0],e=nn().memoizedState;return[typeof t=="boolean"?t:Do(t),e]},useSyncExternalStore:zm,useId:cg,useHostTransitionStatus:Ef,useFormState:jm,useActionState:jm,useOptimistic:function(t,e){var i=nn();return Gm(i,Be,t,e)},useMemoCache:pf,useCacheRefresh:fg,useEffectEvent:$m},Ax={readContext:Tn,use:kl,useCallback:ag,useContext:Tn,useEffect:Sf,useImperativeHandle:ig,useInsertionEffect:tg,useLayoutEffect:eg,useMemo:rg,useReducer:gf,useRef:Qm,useState:function(){return gf(oa)},useDebugValue:xf,useDeferredValue:function(t,e){var i=nn();return Be===null?yf(i,t,e):sg(i,Be.memoizedState,t,e)},useTransition:function(){var t=gf(oa)[0],e=nn().memoizedState;return[typeof t=="boolean"?t:Do(t),e]},useSyncExternalStore:zm,useId:cg,useHostTransitionStatus:Ef,useFormState:Km,useActionState:Km,useOptimistic:function(t,e){var i=nn();return Be!==null?Gm(i,Be,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:pf,useCacheRefresh:fg,useEffectEvent:$m};function bf(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:P({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Af={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=ei(),l=La(r);l.payload=e,i!=null&&(l.callback=i),e=Oa(t,l,r),e!==null&&(Yn(e,t,r),bo(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=ei(),l=La(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Oa(t,l,r),e!==null&&(Yn(e,t,r),bo(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=ei(),r=La(i);r.tag=2,e!=null&&(r.callback=e),e=Oa(t,r,i),e!==null&&(Yn(e,t,i),bo(e,t,i))}};function _g(t,e,i,r,l,c,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,p):e.prototype&&e.prototype.isPureReactComponent?!_o(i,r)||!_o(l,c):!0}function vg(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Af.enqueueReplaceState(e,e.state,null)}function Ar(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=P({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Sg(t){bl(t)}function xg(t){console.error(t)}function yg(t){bl(t)}function Jl(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Mg(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Rf(t,e,i){return i=La(i),i.tag=3,i.payload={element:null},i.callback=function(){Jl(t,e)},i}function Eg(t){return t=La(t),t.tag=3,t}function Tg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Mg(e,i,r)}}var p=i.stateNode;p!==null&&typeof p.componentDidCatch=="function"&&(t.callback=function(){Mg(e,i,r),typeof l!="function"&&(Va===null?Va=new Set([this]):Va.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function Rx(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&vr(e,i,l,!0),i=bn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Nn===null?Su():i.alternate===null&&$e===0&&($e=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===Bl?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),fh(t,r,l)),!1;case 22:return i.flags|=65536,r===Bl?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),fh(t,r,l)),!1}throw Error(s(435,i.tag))}return fh(t,r,l),Su(),!1}if(fe)return e=bn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==kc&&(t=Error(s(422),{cause:r}),xo(oi(t,i)))):(r!==kc&&(e=Error(s(423),{cause:r}),xo(oi(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=oi(r,i),l=Rf(t.stateNode,r,l),nf(t,l),$e!==4&&($e=2)),!1;var c=Error(s(520),{cause:r});if(c=oi(c,i),Fo===null?Fo=[c]:Fo.push(c),$e!==4&&($e=2),e===null)return!0;r=oi(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Rf(i.stateNode,r,t),nf(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Va===null||!Va.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Eg(l),Tg(l,t,i,r),nf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Cf=Error(s(461)),on=!1;function hn(t,e,i,r){e.child=t===null?Cm(e,null,i,r):Tr(e,t.child,i,r)}function bg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var p={};for(var E in r)E!=="ref"&&(p[E]=r[E])}else p=r;return Sr(e),r=cf(t,e,i,p,c,l),E=ff(),t!==null&&!on?(hf(t,e,l),la(t,e,l)):(fe&&E&&Ul(e),e.flags|=1,hn(t,e,r,l),e.child)}function Ag(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!Vc(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,Rg(t,e,c,r,l)):(t=wl(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!Pf(t,l)){var p=c.memoizedProps;if(i=i.compare,i=i!==null?i:_o,i(p,r)&&t.ref===e.ref)return la(t,e,l)}return e.flags|=1,t=na(c,r),t.ref=e.ref,t.return=e,e.child=t}function Rg(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(_o(c,r)&&t.ref===e.ref)if(on=!1,e.pendingProps=r=c,Pf(t,l))(t.flags&131072)!==0&&(on=!0);else return e.lanes=t.lanes,la(t,e,l)}return wf(t,e,i,r,l)}function Cg(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return wg(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Pl(e,c!==null?c.cachePool:null),c!==null?Um(e,c):rf(),Nm(e);else return r=e.lanes=536870912,wg(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(Pl(e,c.cachePool),Um(e,c),Ia(),e.memoizedState=null):(t!==null&&Pl(e,null),rf(),Ia());return hn(t,e,l,i),e.child}function No(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function wg(t,e,i,r,l){var c=Jc();return c=c===null?null:{parent:rn._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&Pl(e,null),rf(),Nm(e),t!==null&&vr(t,e,r,!0),e.childLanes=l,null}function $l(t,e){return e=tu({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Dg(t,e,i){return Tr(e,t.child,null,i),t=$l(e,e.pendingProps),t.flags|=2,Qn(e),e.memoizedState=null,t}function Cx(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(fe){if(r.mode==="hidden")return t=$l(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},No(null,t);if(of(e),(t=qe)?(t=nv(t,ci),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ra!==null?{id:Ui,overflow:Ni}:null,retryLane:536870912,hydrationErrors:null},i=dm(t),i.return=e,e.child=i,vn=e,qe=null)):t=null,t===null)throw wa(e);return e.lanes=536870912,null}return $l(e,r)}var c=t.memoizedState;if(c!==null){var p=c.dehydrated;if(of(e),l)if(e.flags&256)e.flags&=-257,e=Dg(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(on||vr(t,e,i,!1),l=(i&t.childLanes)!==0,on||l){if(za.current===null){if(r=Ve,r!==null&&(p=j(r,i),p!==0&&p!==c.retryLane))throw c.retryLane=p,pr(t,p),Yn(r,t,p),Cf;Su()}e=Dg(t,e,i)}else t=c.treeContext,qe=hi(p.nextSibling),vn=e,fe=!0,Ca=null,ci=!1,t!==null&&gm(e,t),e=$l(e,r),e.flags|=134221824;return e}return t=na(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function fs(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function wf(t,e,i,r,l){return Sr(e),i=cf(t,e,i,r,void 0,l),r=ff(),t!==null&&!on?(hf(t,e,l),la(t,e,l)):(fe&&r&&Ul(e),e.flags|=1,hn(t,e,i,l),e.child)}function Ug(t,e,i,r,l,c){return Sr(e),e.updateQueue=null,i=Om(e,r,i,l),Lm(t),r=ff(),t!==null&&!on?(hf(t,e,c),la(t,e,c)):(fe&&r&&Ul(e),e.flags|=1,hn(t,e,i,c),e.child)}function Ng(t,e,i,r,l){if(Sr(e),e.stateNode===null){var c=es,p=i.contextType;typeof p=="object"&&p!==null&&(c=Tn(p)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Af,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},tf(e),p=i.contextType,c.context=typeof p=="object"&&p!==null?Tn(p):es,c.state=e.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(bf(e,i,p,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(p=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),p!==c.state&&Af.enqueueReplaceState(c,c.state,null),Ro(e,r,c,l),Ao(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var E=e.memoizedProps,z=Ar(i,E);c.props=z;var k=c.context,et=i.contextType;p=es,typeof et=="object"&&et!==null&&(p=Tn(et));var ft=i.getDerivedStateFromProps;et=typeof ft=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=e.pendingProps!==E,et||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||k!==p)&&vg(e,c,r,p),Na=!1;var X=e.memoizedState;c.state=X,Ro(e,r,c,l),Ao(),k=e.memoizedState,E||X!==k||Na?(typeof ft=="function"&&(bf(e,i,ft,r),k=e.memoizedState),(z=Na||_g(e,i,z,r,X,k,p))?(et||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=k),c.props=r,c.state=k,c.context=p,r=z):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,ef(t,e),p=e.memoizedProps,et=Ar(i,p),c.props=et,ft=e.pendingProps,X=c.context,k=i.contextType,z=es,typeof k=="object"&&k!==null&&(z=Tn(k)),E=i.getDerivedStateFromProps,(k=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==ft||X!==z)&&vg(e,c,r,z),Na=!1,X=e.memoizedState,c.state=X,Ro(e,r,c,l),Ao();var $=e.memoizedState;p!==ft||X!==$||Na||t!==null&&t.dependencies!==null&&Ol(t.dependencies)?(typeof E=="function"&&(bf(e,i,E,r),$=e.memoizedState),(et=Na||_g(e,i,et,r,X,$,z)||t!==null&&t.dependencies!==null&&Ol(t.dependencies))?(k||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,$,z),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,$,z)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=$),c.props=r,c.state=$,c.context=z,r=et):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&X===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,fs(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Tr(e,t.child,null,l),e.child=Tr(e,null,i,l)):hn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=la(t,e,l),t}function Lg(t,e,i,r){return gr(),e.flags|=256,hn(t,e,i,r),e.child}var Df={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Uf(t){return{baseLanes:t,cachePool:Mm()}}function Nf(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=ti),t}function Og(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,p;if((p=c)||(p=t!==null&&t.memoizedState===null?!1:(An.current&2)!==0),p&&(l=!0,e.flags&=-129),p=(e.flags&32)!==0,e.flags&=-33,t===null){if(fe){if(l?Pa(e):Ia(),(t=qe)?(t=nv(t,ci),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Ra!==null?{id:Ui,overflow:Ni}:null,retryLane:536870912,hydrationErrors:null},i=dm(t),i.return=e,e.child=i,vn=e,qe=null)):t=null,t===null)throw wa(e);return Uh(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Ia(),l=e.mode,c=tu({mode:"hidden",children:c},l),r=mr(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=Uf(i),r.childLanes=Nf(t,p,i),e.memoizedState=Df,No(null,r)):(Pa(e),Lf(e,c))}var E=t.memoizedState;if(E!==null){var z=E.dehydrated;if(z!==null)return wx(t,e,c,p,r,z,E,i)}return l?(Ia(),l=r.fallback,c=e.mode,E=t.child,z=E.sibling,r=na(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,z!==null?l=na(z,l):(l=mr(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,No(null,r),r=e.child,l=t.child.memoizedState,l===null?l=Uf(i):(c=l.cachePool,c!==null?(E=rn._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Mm(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=Nf(t,p,i),e.memoizedState=Df,No(t.child,r)):(Pa(e),i=t.child,t=i.sibling,i=na(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(p=e.deletions,p===null?(e.deletions=[t],e.flags|=16):p.push(t)),e.child=i,e.memoizedState=null,i)}function Lf(t,e){return e=tu({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function tu(t,e){return t=Gn(22,t,null,e),t.lanes=0,t}function eu(t,e,i){return Tr(e,t.child,null,i),t=Lf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function wx(t,e,i,r,l,c,p,E){if(i)return e.flags&256?(Pa(e),e.flags&=-257,eu(t,e,E)):e.memoizedState!==null?(Ia(),e.child=t.child,e.flags|=128,null):(Ia(),c=l.fallback,p=e.mode,l=tu({mode:"visible",children:l.children},p),c=mr(c,p,E,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Tr(e,t.child,null,E),l=e.child,l.memoizedState=Uf(E),l.childLanes=Nf(t,r,E),e.memoizedState=Df,No(null,l));if(Pa(e),Uh(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,xo({value:l,source:null,stack:null})),eu(t,e,E)}if(on||vr(t,e,E,!1),r=(E&t.childLanes)!==0,on||r){if(za.current!==null)return eu(t,e,E);if(r=Ve,r!==null&&(l=j(r,E),l!==0&&l!==p.retryLane))throw p.retryLane=l,pr(t,l),Yn(r,t,l),Cf;return Dh(c)||Su(),eu(t,e,E)}return Dh(c)?(e.flags|=192,e.child=t.child,null):(t=p.treeContext,qe=hi(c.nextSibling),vn=e,fe=!0,Ca=null,ci=!1,t!==null&&gm(e,t),e=Lf(e,l.children),e.flags|=134221824,e)}function zg(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Ll(t.return,e,i)}function Pg(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&Vl(i)===null&&(e=t),t=t.sibling}return e}function nu(t,e,i,r,l,c){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(p.isBackwards=e,p.rendering=null,p.renderingStartTime=0,p.last=r,p.tail=i,p.tailMode=l,p.treeForkCount=c)}function Of(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function zf(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var p=An.current;if(e.flags&128)return Co(e,p),null;var E=(p&2)!==0;if(E?(p=p&1|2,e.flags|=128):p&=1,Co(e,p),l==="backwards"&&t!==null?(Of(t),hn(t,e,r,i),Of(t)):hn(t,e,r,i),r=fe?So:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&zg(t,i,e);else if(t.tag===19)zg(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Pg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,Of(e)),nu(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&Vl(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}nu(e,!0,i,null,c,r);break;case"together":nu(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=Pg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),nu(e,!1,l,i,c,r)}return e.child}function Ig(t,e,i){var r=e.pendingProps;return Da(e,e.type,r.value),hn(t,e,r.children,i),e.child}function la(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),Ga|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(vr(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=na(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=na(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function Pf(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Ol(t)))}function Dx(t,e,i){switch(e.tag){case 3:tt(e,e.stateNode.containerInfo),Da(e,rn,t.memoizedState.cache),gr();break;case 27:case 5:vt(e);break;case 4:tt(e,e.stateNode.containerInfo);break;case 10:Da(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,of(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return Pa(e),e.flags|=128,null;r=vr(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?Og(t,e,i):(Pa(e),t=la(t,e,i),t!==null?t.sibling:null)}Pa(e);break;case 19:if(e.flags&128)return zf(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(vr(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return zf(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Co(e,An.current),r)break;return null;case 22:return e.lanes=0,Cg(t,e,i,e.pendingProps);case 24:Da(e,rn,t.memoizedState.cache)}return la(t,e,i)}function Bg(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)on=!0;else{if(!Pf(t,i)&&(e.flags&128)===0)return on=!1,Dx(t,e,i);on=(t.flags&131072)!==0}else on=!1,fe&&(e.flags&1048576)!==0&&mm(e,So,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=Mr(e.elementType),e.type=t,typeof t=="function")Vc(t)?(r=Ar(t,r),e.tag=1,e=Ng(null,e,t,r,i)):(e.tag=0,e=wf(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===W){e.tag=11,e=bg(null,e,t,r,i);break t}else if(l===St){e.tag=14,e=Ag(null,e,t,r,i);break t}else if(l===ht){e.tag=10,e.type=t,e=Ig(null,e,i);break t}}throw e=Ut(t)||t,Error(s(306,e,""))}}return e;case 0:return wf(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=Ar(r,e.pendingProps),Ng(t,e,r,l,i);case 3:t:{if(tt(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,ef(t,e),Ro(e,r,null,i);var p=e.memoizedState;if(r=p.cache,Da(e,rn,r),r!==c.cache&&Zc(e,[rn],i,!0),Ao(),r=p.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:p.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=Lg(t,e,r,i);break t}else if(r!==l){l=oi(Error(s(424)),e),xo(l),e=Lg(t,e,r,i);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(qe=hi(t.firstChild),vn=e,fe=!0,Ca=null,ci=!0,i=Cm(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(gr(),r===l){e=la(t,e,i);break t}hn(t,e,r,i)}e=e.child}return e;case 26:return fs(t,e),t===null?(i=uv(e.type,null,e.pendingProps,null))?e.memoizedState=i:fe||(e.stateNode=V_(e.type,e.pendingProps,N.current,e)):e.memoizedState=uv(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return vt(e),t===null&&fe&&(r=e.stateNode=rv(e.type,e.pendingProps,N.current),vn=e,ci=!0,l=qe,Ya(e.type)?(Nh=l,qe=hi(r.firstChild)):qe=l),hn(t,e,e.pendingProps.children,i),fs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&fe&&((l=r=qe)&&(r=Ty(r,e.type,e.pendingProps,ci),r!==null?(e.stateNode=r,vn=e,qe=hi(r.firstChild),ci=!1,l=!0):l=!1),l||wa(e)),vt(e),l=e.type,c=e.pendingProps,p=t!==null?t.memoizedProps:null,r=c.children,Eh(l,c)?r=null:p!==null&&Eh(l,p)&&(e.flags|=32),e.memoizedState!==null&&(l=cf(t,e,Sx,null,null,i),ws._currentValue=l),fs(t,e),hn(t,e,r,i),e.child;case 6:return t===null&&fe&&((t=i=qe)&&(i=by(i,e.pendingProps,ci),i!==null?(e.stateNode=i,vn=e,qe=null,t=!0):t=!1),t||wa(e)),null;case 13:return Og(t,e,i);case 4:return tt(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Tr(e,null,r,i):hn(t,e,r,i),e.child;case 11:return bg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,fs(t,e),hn(t,e,r,i),e.child;case 8:return hn(t,e,e.pendingProps.children,i),e.child;case 12:return hn(t,e,e.pendingProps.children,i),e.child;case 10:return Ig(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,Sr(e),l=Tn(l),r=r(l),e.flags|=1,hn(t,e,r,i),e.child;case 14:return Ag(t,e,e.type,e.pendingProps,i);case 15:return Rg(t,e,e.type,e.pendingProps,i);case 19:return zf(t,e,i);case 31:return Cx(t,e,i);case 22:return Cg(t,e,i,e.pendingProps);case 24:return Sr(e),r=Tn(rn),t===null?(l=Jc(),l===null&&(l=Ve,c=Kc(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},tf(e),Da(e,rn,l)):((t.lanes&i)!==0&&(ef(t,e),Ro(e,null,null,i),Ao()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Da(e,rn,r)):(r=c.cache,Da(e,rn,r),r!==l.cache&&Zc(e,[rn],i,!0))),hn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:fe&&Ul(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:fs(t,e),hn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function ua(t){t.flags|=4}function If(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?dv(e,r):dv(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(S_())t.flags|=8192;else throw Er=Bl,$c}else t.flags&=-16777217}function Fg(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!pv(e))if(S_())t.flags|=8192;else throw Er=Bl,$c}function iu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?pl():536870912,t.lanes|=e,gs|=e)}function Lo(t,e){if(!fe)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function Ye(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function Ux(t,e,i){var r=e.pendingProps;switch(Yc(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ye(e),null;case 1:return Ye(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),ra(rn),mt(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(as(e)?ua(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Wc())),Ye(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(ua(e),c!==null?(Ye(e),Fg(e,c)):(Ye(e),If(e,l,null,r,i))):c?c!==t.memoizedState?(ua(e),Ye(e),Fg(e,c)):(Ye(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&ua(e),Ye(e),If(e,l,t,r,i)),null;case 27:if(dt(e),i=N.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ua(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Ye(e),e.subtreeFlags&=-33554433,null}t=_e.current,as(e)?_m(e):(t=rv(l,r,i),e.stateNode=t,ua(e))}return Ye(e),e.subtreeFlags&=-33554433,null;case 5:if(dt(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&ua(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Ye(e),e.subtreeFlags&=-33554433,null}if(c=_e.current,as(e))_m(e);else{var p=qo(N.current);switch(c){case 1:c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=p.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?p.createElement("select",{is:r.is}):p.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?p.createElement(l,{is:r.is}):p.createElement(l)}}c[Tt]=e,c[Dt]=r;t:for(p=e.child;p!==null;){if(p.tag===5||p.tag===6)c.appendChild(p.stateNode);else if(p.tag!==4&&p.tag!==27&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break t;for(;p.sibling===null;){if(p.return===null||p.return===e)break t;p=p.return}p.sibling.return=p.return,p=p.sibling}e.stateNode=c;t:switch(Cn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ua(e)}}return Ye(e),e.subtreeFlags&=-33554433,If(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&ua(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=N.current,as(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=vn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Tt]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||B_(t.nodeValue,i)),t||wa(e,!0)}else t=qo(t).createTextNode(r),t[Tt]=e,e.stateNode=t}return Ye(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=as(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Tt]=e}else gr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ye(e),t=!1}else i=Wc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(Qn(e),e):(Qn(e),null);if((e.flags&128)!==0)throw Error(s(558))}return Ye(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=as(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Tt]=e}else gr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ye(e),l=!1}else l=Wc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(Qn(e),e):(Qn(e),null)}return Qn(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),iu(e,e.updateQueue),Ye(e),null);case 4:return mt(),t===null&&vh(e.stateNode.containerInfo),e.flags|=67108864,Ye(e),null;case 10:return ra(e.type),Ye(e),null;case 19:if(lf(e),r=e.memoizedState,r===null)return Ye(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)Lo(r,!1);else{if($e!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=Vl(t),c!==null){for(e.flags|=128,Lo(r,!1),t=c.updateQueue,e.updateQueue=t,iu(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)hm(i,t),i=i.sibling;return Co(e,An.current&1|2),fe&&ia(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&V()>mu&&(e.flags|=128,l=!0,Lo(r,!1),e.lanes=4194304)}else{if(!l)if(t=Vl(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,iu(e,t),Lo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!fe)return Ye(e),null}else 2*V()-r.renderingStartTime>mu&&i!==536870912&&(e.flags|=128,l=!0,Lo(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=V(),t.sibling=null,c=An.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||fe?Co(e,c):(i=c,Ct(bn,e),Ct(An,i),Nn===null&&(Nn=e)),fe&&ia(e,r.treeForkCount),t}return Ye(e),null;case 22:case 23:return Qn(e),sf(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(Ye(e),e.subtreeFlags&6&&(e.flags|=8192)):Ye(e),i=e.updateQueue,i!==null&&iu(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&Zt(yr),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),ra(rn),Ye(e),null;case 25:return null;case 30:return e.flags|=33554432,Ye(e),null}throw Error(s(156,e.tag))}function Nx(t,e){switch(Yc(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ra(rn),mt(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return dt(e),null;case 31:if(e.memoizedState!==null){if(Qn(e),e.alternate===null)throw Error(s(340));gr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Qn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));gr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return lf(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return mt(),null;case 10:return ra(e.type),null;case 22:case 23:return Qn(e),sf(),t!==null&&Zt(yr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return ra(rn),null;case 25:return null;default:return null}}function Hg(t,e){switch(Yc(e),e.tag){case 3:ra(rn),mt();break;case 26:case 27:case 5:dt(e);break;case 4:mt();break;case 31:e.memoizedState!==null&&Qn(e);break;case 13:Qn(e);break;case 19:lf(e);break;case 10:ra(e.type);break;case 22:case 23:Qn(e),sf(),t!==null&&Zt(yr);break;case 24:ra(rn)}}function Oo(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,p=i.inst;r=c(),p.destroy=r}i=i.next}while(i!==l)}}catch(E){ze(e,e.return,E)}}function Ba(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var p=r.inst,E=p.destroy;if(E!==void 0){p.destroy=void 0,l=e;var z=i,k=E;try{k()}catch(et){ze(l,z,et)}}}r=r.next}while(r!==c)}}catch(et){ze(e,e.return,et)}}function Gg(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{Dm(e,i)}catch(r){ze(t,t.return,r)}}}function Vg(t,e,i){i.props=Ar(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){ze(t,e,r)}}function Li(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=ta(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=Z_(c)),r=l.ref;break;case 7:if(t.stateNode===null){var p=new ni(t);m(t.child,!1,My,p,void 0,void 0),t.stateNode=p}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(E){ze(t,e,E)}}function Rn(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){ze(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){ze(t,e,l)}else i.current=null}function au(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)ev(t.stateNode,e[i])}function Xg(t){for(var e=t.return;e!==null&&(Ff(e)&&ev(t.stateNode,e.stateNode),!Bf(e));)e=e.return}function zo(t){for(var e=t.return;e!==null&&(Ff(e)&&Ey(t.stateNode,e.stateNode),!Bf(e));)e=e.return}function Bf(t){return t.tag===5||t.tag===3||t.tag===27}function Ff(t){return t&&t.tag===7&&t.stateNode!==null}function Hf(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){ze(t,t.return,l)}}function Gf(t,e,i){try{var r=t.stateNode;ay(r,t.type,i,e),r[Dt]=e}catch(l){ze(t,t.return,l)}}function qg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ya(t.type)||t.tag===4}function Vf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||qg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ya(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Xf(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=Di)),au(t,r),Ce=!0;else if(l!==4&&(l===27&&(au(t,r),r=null,Ya(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(Xf(t,e,i,r),t=t.sibling;t!==null;)Xf(t,e,i,r),t=t.sibling}function ru(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),au(t,r),Ce=!0;else if(l!==4&&(l===27&&(au(t,r),r=null,Ya(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(ru(t,e,i,r),t=t.sibling;t!==null;)ru(t,e,i,r),t=t.sibling}function Yg(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Cn(e,r,i),e[Tt]=t,e[Dt]=i}catch(c){ze(t,t.return,c)}}var su=!1,Jn=null;function kg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(su=!0)}var Oi=null;function Wg(){var t=Oi;return Oi=null,t}var Vn=0;function hs(t,e,i,r,l){return Vn=0,jg(t.child,e,i,r,l)}function jg(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var p=t.stateNode;if(r!==null){var E=Ah(p);r.push(E),E.view&&(c=!0)}else c||Ah(p).view&&(c=!0);su=!0,W_(p,Vn===0?e:e+"_"+Vn,i),Vn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||jg(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function zi(t,e){for(;t!==null;)t.tag===5?j_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||zi(t.child,e)),t=t.sibling}function ou(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(ou(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=ea(e.default,e.share),e!=="none"&&(hs(t,i,e,null,!1)||zi(t.child,!1))}t=t.sibling}}function qf(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=ta(r,i),c=ea(r.default,i.paired?r.share:r.enter);c!=="none"?hs(t,l,c,null,!1)?(ou(t),i.paired||e||xs(t,r.onEnter)):zi(t.child,!1):ou(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)qf(t,e),t=t.sibling;else ou(t)}function Yf(t){if(Jn!==null&&Jn.size!==0){var e=Jn;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=ea(i.default,i.share);if(c!=="none"&&(hs(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,xs(t,i.onShare)):zi(t.child,!1)),e.delete(r),e.size===0)break}}}Yf(t)}t=t.sibling}}}function kf(t){if(t.tag===30){var e=t.memoizedProps,i=ta(e,t.stateNode),r=Jn!==null?Jn.get(i):void 0,l=ea(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(hs(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,Jn.delete(i),xs(t,e.onShare)):xs(t,e.onExit):zi(t.child,!1)),Jn!==null&&Yf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)kf(t),t=t.sibling;else Jn!==null&&Yf(t)}function Zg(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=ta(e,t.stateNode);e=ea(e.default,e.update),t.flags&=-5,e!=="none"&&hs(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Zg(t);t=t.sibling}}function Wf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,zi(t.child,!1))}Wf(t)}t=t.sibling}}function lu(t){if(t.tag===30)t.stateNode.paired=null,zi(t.child,!1),Wf(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)lu(t),t=t.sibling;else Wf(t)}function Kg(t){for(t=t.child;t!==null;)t.tag===30?zi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Kg(t),t=t.sibling}function jf(t,e,i,r,l,c,p){for(var E=!1;e!==null;){if(e.tag===5){var z=e.stateNode;if(c!==null&&Vn<c.length){var k=c[Vn],et=Ah(z);(k.view||et.view)&&(E=!0);var ft;if(ft=(t.flags&4)===0)if(et.clip)ft=!0;else{ft=k.rect;var X=et.rect;ft=ft.y!==X.y||ft.x!==X.x||ft.height!==X.height||ft.width!==X.width}ft&&(t.flags|=4),et.abs?et=!k.abs:(k=k.rect,et=et.rect,et=k.height!==et.height||k.width!==et.width),et&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&W_(z,Vn===0?i:i+"_"+Vn,l),E&&(t.flags&4)!==0||(Oi===null&&(Oi=[]),Oi.push(z,Vn===0?r:r+"_"+Vn,e.memoizedProps)),Vn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&p?t.flags|=e.flags&32:jf(t,e.child,i,r,l,c,p)&&(E=!0));e=e.sibling}return E}function Qg(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=ta(i,r),c=ea(i.default,i.update),p;p=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;Vn=0,l=jf(r,E,l,l,c,p,!1),(t.flags&4)!==0&&l&&xs(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Qg(t);t=t.sibling}}var Sn=!1,Le=!1,Pi=!1,Zf=!1,Jg=typeof WeakSet=="function"?WeakSet:Set,xn=null,Ii=!1,Po=!1,uu=!1,Kf=!1;function Lx(t,e,i){if(t=t.containerInfo,yh=Ds,t=nm(t),zc(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,p=l.focusNode;l=l.focusOffset;try{r.nodeType,p.nodeType}catch{r=null;break t}var E=0,z=-1,k=-1,et=0,ft=0,X=t,$=null;e:for(;;){for(var wt;X!==r||c!==0&&X.nodeType!==3||(z=E+c),X!==p||l!==0&&X.nodeType!==3||(k=E+l),X.nodeType===3&&(E+=X.nodeValue.length),(wt=X.firstChild)!==null;)$=X,X=wt;for(;;){if(X===t)break e;if($===r&&++et===c&&(z=E),$===p&&++ft===l&&(k=E),(wt=X.nextSibling)!==null)break;X=$,$=X.parentNode}X=wt}r=z===-1||k===-1?null:{start:z,end:k}}else r=null}r=r||{start:0,end:0}}else r=null;for(Mh={focusedElem:t,selectionRange:r},Ds=!1,i=(i&335544064)===i,xn=e,e=i?9270:1024;xn!==null;){if(t=xn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&kf(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&kg(t),cu(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&kf(r),cu(i);continue}else if(r!==null&&r.memoizedState!==null){i&&kg(t),cu(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,xn=r):(i&&Zg(t),cu(i))}}Jn=null}function cu(t){for(;xn!==null;){var e=xn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var p=Ar(e.type,l);i=c.getSnapshotBeforeUpdate(p,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){ze(e,e.return,E)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)wh(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":wh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=ta(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=ea(l.default,l.update),l!=="none"&&hs(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,xn=r;break}xn=e.return}}function $g(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:Bi(t,i),r&4&&Oo(5,i);break;case 1:if(Bi(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(p){ze(i,i.return,p)}else{var l=Ar(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(p){ze(i,i.return,p)}}r&64&&Gg(i),r&512&&Li(i,i.return);break;case 3:if(Bi(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{Dm(t,e)}catch(p){ze(i,i.return,p)}}break;case 27:e===null&&r&4&&Yg(i);case 26:case 5:Bi(t,i),e===null&&r&4&&Hf(i),r&512&&Li(i,i.return);break;case 12:Bi(t,i);break;case 31:Bi(t,i),r&4&&i_(t,i);break;case 13:Bi(t,i),r&4&&a_(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=Yx.bind(null,i),Ay(t,i))));break;case 22:if(r=i.memoizedState!==null||Sn,!r){var c=e!==null&&e.memoizedState!==null||Le;e=Sn,l=Le,Sn=r,(Le=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),xi(t,i,r)):Bi(t,i),Sn=e,Le=l}break;case 30:Bi(t,i),r&512&&Li(i,i.return);break;case 7:r&512&&Li(i,i.return);default:Bi(t,i)}}function Qf(t,e){for(t=t.child;t!==null;)t_(t,e),t=t.sibling}function t_(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,p=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(z){ze(t,t.return,z)}Jf(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Ce=!0}catch(z){ze(t,t.return,z)}break;case 18:try{var E=t.stateNode;e?k_(E,!0):k_(t.stateNode,!1)}catch(z){ze(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&Qf(t,e);break;default:Qf(t,e)}}function Jf(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:t_(i,r);break t;case 22:i.memoizedState===null&&Jf(i,r);break t;default:Jf(i,r)}}t=t.sibling}}function e_(t){var e=t.alternate;e!==null&&(t.alternate=null,e_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&pe(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ke=null,Xn=!1;function vi(t,e,i){for(i=i.child;i!==null;)n_(t,e,i),i=i.sibling}function n_(t,e,i){if(ke&&typeof ke.onCommitFiberUnmount=="function")try{ke.onCommitFiberUnmount(Me,i)}catch{}switch(i.tag){case 26:Le||Rn(i,e),vi(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Le&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Le||Rn(i,e),zo(i);var r=Ke,l=Xn;Ya(i.type)&&(Ke=i.stateNode,Xn=!1),vi(t,e,i),sv(i.stateNode,i.type,i.memoizedProps),Ke=r,Xn=l;break;case 5:Le||Rn(i,e),zo(i);case 6:if(i.tag===6&&zo(i),r=Ke,l=Xn,Ke=null,vi(t,e,i),Ke=r,Xn=l,Ke!==null)if(Xn)try{(Ke.nodeType===9?Ke.body:Ke.nodeName==="HTML"?Ke.ownerDocument.body:Ke).removeChild(i.stateNode),Ce=!0}catch(c){ze(i,e,c)}else try{Ke.removeChild(i.stateNode),Ce=!0}catch(c){ze(i,e,c)}break;case 18:Ke!==null&&(Xn?(t=Ke,Y_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Us(t)):Y_(Ke,i.stateNode));break;case 4:r=Ke,l=Xn,Ke=i.stateNode.containerInfo,Xn=!0,vi(t,e,i),Ke=r,Xn=l;break;case 0:case 11:case 14:case 15:Ba(2,i,e),Le||Ba(4,i,e),vi(t,e,i);break;case 1:Le||(Rn(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&Vg(i,e,r)),vi(t,e,i);break;case 21:vi(t,e,i);break;case 22:Le=(r=Le)||i.memoizedState!==null,vi(t,e,i),Le=r;break;case 30:Rn(i,e),vi(t,e,i);break;case 7:Le||Rn(i,e),vi(t,e,i);break;default:vi(t,e,i)}}function i_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Us(t)}catch(i){ze(e,e.return,i)}}}function a_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Us(t)}catch(i){ze(e,e.return,i)}}function Ox(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Jg),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Jg),e;default:throw Error(s(435,t.tag))}}function fu(t,e){var i=Ox(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=kx.bind(null,t,r);r.then(l,l)}})}function Bn(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],p=t,E=e,z=E;t:for(;z!==null;){switch(z.tag){case 27:if(Ya(z.type)){Ke=z.stateNode,Xn=!1;break t}break;case 5:Ke=z.stateNode,Xn=!1;break t;case 3:case 4:Ke=z.stateNode.containerInfo,Xn=!0;break t}z=z.return}if(Ke===null)throw Error(s(160));n_(p,E,c),Ke=null,Xn=!1,p=c.alternate,p!==null&&(p.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)r_(e,t,i),e=e.sibling}var Si=null;function r_(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var p=r[c];p.ref.impl=p.nextImpl}Bn(e,t,i),Fn(t),l&4&&(Ba(3,t,t.return),Oo(3,t),Ba(5,t,t.return));break;case 1:Bn(e,t,i),Fn(t),l&512&&(Le||r===null||Rn(r,r.return)),l&64&&Sn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=Si,Bn(e,t,i),Fn(t),l&512&&(Le||r===null||Rn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Sn)t.stateNode=V_(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Xe]||r[Tt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),Cn(r,e,i),r[Tt]=t,We(r),e=r;break t;case"link":if(c=hv("link","href",l).get(e+(i.href||""))){for(p=0;p<c.length;p++)if(r=c[p],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(p,1);break e}}r=l.createElement(e),Cn(r,e,i),l.head.appendChild(r);break;case"meta":if(c=hv("meta","content",l).get(e+(i.content||""))){for(p=0;p<c.length;p++)if(r=c[p],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(p,1);break e}}r=l.createElement(e),Cn(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[Tt]=t,We(r),e=r}t.stateNode=e}else Sn||Ph(c,t.type,t.stateNode);else t.stateNode=fv(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||Le||e.parentNode.removeChild(e)):l.count--,i===null?Sn||Ph(c,t.type,t.stateNode):fv(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Gf(t,t.memoizedProps,r.memoizedProps);break;case 27:Bn(e,t,i),Fn(t),l&512&&(Le||r===null||Rn(r,r.return)),r!==null&&l&4&&Gf(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Pi,Pi=!1,Bn(e,t,i),Pi=c,Fn(t),l&512&&(Le||r===null||Rn(r,r.return)),t.flags&32){e=t.stateNode;try{jr(e,""),Ce=!0}catch(et){ze(t,t.return,et)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,Gf(t,e,r!==null?r.memoizedProps:e)),l&1024&&(Zf=!0);break;case 6:if(Bn(e,t,i),Fn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,Ce=!0}catch(et){ze(t,t.return,et)}}break;case 3:if(Ce=!1,Au=null,c=Si,Si=Yo(e.containerInfo),Bn(e,t,i),Si=c,Fn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Us(e.containerInfo)}catch(et){ze(t,t.return,et)}Zf&&(Zf=!1,s_(t)),Ce=!1;break;case 4:l=Pi,Pi=Sn,r=Ap(),c=Si,Si=Yo(t.stateNode.containerInfo),Bn(e,t,i),Fn(t),Si=c,Ce&&Po&&(uu=!0),Ce=r,Pi=l;break;case 12:Bn(e,t,i),Fn(t);break;case 31:Bn(e,t,i),Fn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,fu(t,e)));break;case 13:Bn(e,t,i),Fn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(pu=V()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,fu(t,e)));break;case 22:c=t.memoizedState!==null,p=r!==null&&r.memoizedState!==null;var E=Sn,z=Le,k=Pi;Sn=E||c,Pi=k||c,Le=z||p,Bn(e,t,i),Le=z,Pi=k,Sn=E,Fn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||p||Sn||Le||(e=p||Le,i=Sn,r=Le,Sn=c||Sn,Le=e,Fa(t,2),Sn=i,Le=r),!c&&Pi||Qf(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,fu(t,i))));break;case 19:Bn(e,t,i),Fn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,fu(t,e)));break;case 30:l&512&&(Le||r===null||Rn(r,r.return)),l=Ap(),c=Po,p=(i&335544064)===i,E=t.memoizedProps,Po=p&&ea(E.default,E.update)!=="none",Bn(e,t,i),Fn(t),p&&r!==null&&Ce&&(t.flags|=4),Po=c,Ce=l;break;case 21:break;case 7:l&512&&(Le||r===null||Rn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Bn(e,t,i),Fn(t)}}function Fn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(qg(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Ff(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(Bf(l))break;l=l.return}var p=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var E=i.stateNode,z=Vf(t);ru(t,z,E,p);break;case 5:var k=i.stateNode;i.flags&32&&(jr(k,""),i.flags&=-33);var et=Vf(t);ru(t,et,k,p);break;case 3:case 4:var ft=i.stateNode.containerInfo,X=Vf(t);Xf(t,X,ft,p);break;default:throw Error(s(161))}}catch($){ze(t,t.return,$)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function s_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;s_(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Ds=!0,e.reset(),Ds=!1),t=t.sibling}}function ds(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)o_(e,t),e=e.sibling;else Qg(e)}function o_(t,e){var i=t.alternate;if(i===null)qf(t,!1);else switch(t.tag){case 3:if(Kf=Ii=!1,Wg(),ds(e,t),!Ii&&!uu){if(t=Oi,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];j_(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Kf=!0}Oi=null;break;case 5:ds(e,t);break;case 4:r=Ii,Ii=!1,ds(e,t),Ii&&(uu=!0),Ii=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?qf(t,!1):ds(e,t));break;case 30:r=Ii,l=Wg(),Ii=!1,ds(e,t),Ii&&(t.flags|=4);var c=t.memoizedProps,p=t.stateNode;e=ta(c,p),p=ta(i.memoizedProps,p);var E=ea(c.default,c.update);E==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,Vn=0,e=jf(t,i,e,p,E,c,!0),Vn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(xs(t,t.memoizedProps.onUpdate),Oi=l):l!==null&&(l.push.apply(l,Oi),Oi=l),Ii=(t.flags&32)!==0?!0:r;break;default:ds(e,t)}}function Bi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)$g(t,e.alternate,e),e=e.sibling}function Fa(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:Ba(4,i,i.return),Fa(i,r);break;case 1:Rn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&Vg(i,i.return,l),Fa(i,r);break;case 27:(r&2)!==0&&sv(i.stateNode,i.type,i.memoizedProps);case 5:Rn(i,i.return),i.tag!==5&&i.tag!==27||zo(i),Fa(i,r);break;case 6:zo(i);break;case 26:Rn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Le||l.parentNode.removeChild(l),Fa(i,r);break;case 22:i.memoizedState===null&&Fa(i,r);break;case 30:Rn(i,i.return),Fa(i,r);break;case 7:Rn(i,i.return);default:Fa(i,r)}t=t.sibling}}function xi(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,p=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:xi(l,c,i),Oo(4,c);break;case 1:if(xi(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(et){ze(r,r.return,et)}if(r=c,l=r.updateQueue,l!==null){var z=r.stateNode;try{var k=l.shared.hiddenCallbacks;if(k!==null)for(l.shared.hiddenCallbacks=null,l=0;l<k.length;l++)wm(k[l],z)}catch(et){ze(r,r.return,et)}}E&&p&64&&Gg(c),Li(c,c.return);break;case 27:(i&2)!==0&&Yg(c);case 5:c.tag!==5&&c.tag!==27||Xg(c),xi(l,c,i),E&&r===null&&p&4&&Hf(c),Li(c,c.return);break;case 6:Xg(c);break;case 26:z=c.stateNode,c.memoizedState!==null||z===null||Sn||Ph(Yo(z.ownerDocument),c.type,z),xi(l,c,i),E&&r===null&&p&4&&Hf(c),Li(c,c.return);break;case 12:xi(l,c,i);break;case 31:xi(l,c,i),E&&p&4&&i_(l,c);break;case 13:xi(l,c,i),E&&p&4&&a_(l,c);break;case 22:c.memoizedState===null&&xi(l,c,i),Li(c,c.return);break;case 30:xi(l,c,i),Li(c,c.return);break;case 7:Li(c,c.return);default:xi(l,c,i)}e=e.sibling}}function $f(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&yo(i))}function th(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&yo(t))}function fi(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)l_(t,e,i,r),e=e.sibling;else l&&Kg(e)}function l_(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&lu(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:fi(t,e,i,r),c&2048&&Oo(9,e);break;case 1:fi(t,e,i,r);break;case 3:fi(t,e,i,r),l&&Kf&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&yo(c)));break;case 12:if(c&2048){fi(t,e,i,r),c=e.stateNode;try{var p=e.memoizedProps,E=p.id,z=p.onPostCommit;typeof z=="function"&&z(E,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(k){ze(e,e.return,k)}}else fi(t,e,i,r);break;case 31:fi(t,e,i,r);break;case 13:fi(t,e,i,r);break;case 23:break;case 22:p=e.stateNode,E=e.alternate,e.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&lu(E),p._visibility&2?fi(t,e,i,r):Io(t,e)):(l&&E!==null&&E.memoizedState!==null&&lu(e),p._visibility&2?fi(t,e,i,r):(p._visibility|=2,ps(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&$f(E,e);break;case 24:fi(t,e,i,r),c&2048&&th(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(zi(c.child,!0),zi(e.child,!0))),fi(t,e,i,r);break;default:fi(t,e,i,r)}}function ps(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,p=e,E=i,z=r,k=p.flags;switch(p.tag){case 0:case 11:case 15:ps(c,p,E,z,l),Oo(8,p);break;case 23:break;case 22:var et=p.stateNode;p.memoizedState!==null?et._visibility&2?ps(c,p,E,z,l):Io(c,p):(et._visibility|=2,ps(c,p,E,z,l)),l&&k&2048&&$f(p.alternate,p);break;case 24:ps(c,p,E,z,l),l&&k&2048&&th(p.alternate,p);break;default:ps(c,p,E,z,l)}e=e.sibling}}function Io(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:Io(i,r),l&2048&&$f(r.alternate,r);break;case 24:Io(i,r),l&2048&&th(r.alternate,r);break;default:Io(i,r)}e=e.sibling}}var Rr=8192;function Cr(t,e,i){if(t.subtreeFlags&Rr)for(t=t.child;t!==null;)u_(t,e,i),t=t.sibling}function u_(t,e,i){switch(t.tag){case 26:Cr(t,e,i),t.flags&Rr&&(t.memoizedState!==null?Hy(i,Si,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&gv(i,t)));break;case 5:Cr(t,e,i),t.flags&Rr&&(t=t.stateNode,(e&335544128)===e&&gv(i,t));break;case 3:case 4:var r=Si;Si=Yo(t.stateNode.containerInfo),Cr(t,e,i),Si=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Rr,Rr=16777216,Cr(t,e,i),Rr=r):Cr(t,e,i));break;case 30:if((t.flags&Rr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,Jn===null&&(Jn=new Map),Jn.set(r,l)}Cr(t,e,i);break;default:Cr(t,e,i)}}function c_(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Bo(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];xn=r,h_(r,t)}c_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)f_(t),t=t.sibling}function f_(t){switch(t.tag){case 0:case 11:case 15:Bo(t),t.flags&2048&&Ba(9,t,t.return);break;case 3:Bo(t);break;case 12:Bo(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,hu(t)):Bo(t);break;default:Bo(t)}}function hu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];xn=r,h_(r,t)}c_(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Ba(8,e,e.return),hu(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,hu(e));break;default:hu(e)}t=t.sibling}}function h_(t,e){for(;xn!==null;){var i=xn;switch(i.tag){case 0:case 11:case 15:Ba(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:yo(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,xn=r;else t:for(i=t;xn!==null;){r=xn;var l=r.sibling,c=r.return;if(e_(r),r===i){xn=null;break t}if(l!==null){l.return=c,xn=l;break t}xn=c}}}var zx={getCacheForType:function(t){var e=Tn(rn),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return Tn(rn).controller.signal}},Px=typeof WeakMap=="function"?WeakMap:Map,Ue=0,Ve=null,me=null,Se=0,Oe=0,$n=null,Ha=!1,ms=!1,eh=!1,ca=0,$e=0,Ga=0,wr=0,du=0,ti=0,gs=0,Fo=null,qn=null,nh=!1,pu=0,d_=0,mu=1/0,gu=null,Va=null,Qe=0,yi=null,Dr=null,Fi=0,ih=0,ah=null,p_=null,_s=null,vs=null,Ss=null,Ho=0,_u=null;function ei(){return(Ue&2)!==0&&Se!==0?Se&-Se:Et.T!==null?ph():K()}function m_(){if(ti===0)if((Se&536870912)===0||fe){var t=cr;cr<<=1,(cr&3932160)===0&&(cr=262144),ti=t}else ti=536870912;return t=bn.current,t!==null&&(t.flags|=32),ti}function xs(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=Z_(ta(t.memoizedProps,i))),vs===null&&(vs=[]),vs.push(e.bind(null,r))}}function Yn(t,e,i){(t===Ve&&(Oe===2||Oe===9)||t.cancelPendingCommit!==null)&&(ys(t,0),Xa(t,Se,ti,!1)),fr(t,i),((Ue&2)===0||t!==Ve)&&(t===Ve&&((Ue&2)===0&&(wr|=i),$e===4&&Xa(t,Se,ti,!1)),Hi(t))}function g_(t,e,i){if((Ue&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||Ea(t,e),l=r?Fx(t,e):sh(t,e,!0),c=r;do{if(l===0){ms&&!r&&Xa(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!Ix(i)){l=sh(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var p=0;else p=t.pendingLanes&-536870913,p=p!==0?p:p&536870912?536870912:0;if(p!==0){e=p;t:{var E=t;l=Fo;var z=E.current.memoizedState.isDehydrated;if(z&&(ys(E,p).flags|=256),p=sh(E,p,!1),p!==2&&p!==6){if(eh&&!z){E.errorRecoveryDisabledLanes|=c,wr|=c,l=4;break t}c=qn,qn=l,c!==null&&(qn===null?qn=c:qn.push.apply(qn,c))}l=p}if(c=!1,l!==2)continue}}if(l===1){ys(t,0),Xa(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Xa(r,e,ti,!Ha);break t;case 2:qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=pu+300-V(),10<l)){if(Xa(r,e,ti,!Ha),Ki(r,0,!0)!==0)break t;Fi=e,r.timeoutHandle=bh(__.bind(null,r,i,qn,gu,nh,e,ti,wr,gs,Ha,c,"Throttled",-0,0),l);break t}__(r,i,qn,gu,nh,e,ti,wr,gs,Ha,c,null,-0,0)}}break}while(!0);Hi(t)}function __(t,e,i,r,l,c,p,E,z,k,et,ft,X,$){t.timeoutHandle=-1;var wt=e.subtreeFlags,Xt=(c&335544064)===c;if(ft=null,(Xt||wt&8192||(wt&16785408)===16785408)&&(ft={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Di},Jn=null,u_(e,c,ft),Xt&&(wt=ft,Xt=t.containerInfo,Xt=(Xt.nodeType===9?Xt:Xt.ownerDocument).__reactViewTransition,Xt!=null&&(wt.count++,wt.waitingForViewTransition=!0,wt=jo.bind(wt),Xt.finished.then(wt,wt))),wt=(c&62914560)===c?pu-V():(c&4194048)===c?d_-V():0,wt=Gy(ft,wt),wt!==null)){Fi=c,t.cancelPendingCommit=wt(b_.bind(null,t,e,c,i,r,l,p,E,z,k,et,ft,null,X,$)),Xa(t,c,p,!k);return}b_(t,e,c,i,r,l,p,E,z,k,et,ft)}function Ix(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!Kn(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Xa(t,e,i,r){e=oo(t,e),e&=~du,e&=~wr,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-Dn(l),p=1<<c;r[c]=-1,l&=~p}i!==0&&ml(t,i,e)}function vu(){return(Ue&6)===0?(Go(0),!1):!0}function rh(){if(me!==null){if(Oe===0)var t=me.return;else t=me,aa=_r=null,df(t),os=null,To=0,t=me;for(;t!==null;)Hg(t.alternate,t),t=t.return;me=null}}function ys(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,oy(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),Fi=0,rh(),Ve=t,me=i=na(t.current,null),Se=e,Oe=0,$n=null,Ha=!1,ms=Ea(t,e),eh=!1,gs=ti=du=wr=Ga=$e=0,qn=Fo=null,nh=!1,ca=oo(t,e),Al(),i}function v_(t,e){oe=null,Et.H=Ql,e===ss||e===Il?(e=bm(),Oe=3):e===$c?(e=bm(),Oe=4):Oe=e===Cf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,$n=e,me===null&&($e=1,Jl(t,oi(e,t.current)))}function S_(){var t=bn.current;return t===null?!0:(Se&4194048)===Se?Nn===null:(Se&62914560)===Se||(Se&536870912)!==0?t===Nn:!1}function x_(){var t=Et.H;return Et.H=Ql,t===null?Ql:t}function y_(){var t=Et.A;return Et.A=zx,t}function Su(){$e=4,Ha||(Se&4194048)!==Se&&bn.current!==null||(ms=!0),(Ga&134217727)===0&&(wr&134217727)===0||Ve===null||Xa(Ve,Se,ti,!1)}function sh(t,e,i){var r=Ue;Ue|=2;var l=x_(),c=y_();(Ve!==t||Se!==e)&&(gu=null,ys(t,e)),e=!1;var p=$e;t:do try{if(Oe!==0&&me!==null){var E=me,z=$n;switch(Oe){case 8:rh(),p=6;break t;case 3:case 2:case 9:case 6:bn.current===null&&(e=!0);var k=Oe;if(Oe=0,$n=null,Ms(t,E,z,k),i&&ms){p=0;break t}break;default:k=Oe,Oe=0,$n=null,Ms(t,E,z,k)}}Bx(),p=$e;break}catch(et){v_(t,et)}while(!0);return e&&t.shellSuspendCounter++,aa=_r=null,Ue=r,Et.H=l,Et.A=c,me===null&&(Ve=null,Se=0,Al()),p}function Bx(){for(;me!==null;)M_(me)}function Fx(t,e){var i=Ue;Ue|=2;var r=x_(),l=y_();Ve!==t||Se!==e?(gu=null,mu=V()+500,ys(t,e)):ms=Ea(t,e);t:do try{if(Oe!==0&&me!==null){e=me;var c=$n;e:switch(Oe){case 1:Oe=0,$n=null,Ms(t,e,c,1);break;case 2:case 9:if(Em(c)){Oe=0,$n=null,E_(e);break}e=function(){Oe!==2&&Oe!==9||Ve!==t||(Oe=7),Hi(t)},c.then(e,e);break t;case 3:Oe=7;break t;case 4:Oe=5;break t;case 7:Em(c)?(Oe=0,$n=null,E_(e)):(Oe=0,$n=null,Ms(t,e,c,7));break;case 5:var p=null;switch(me.tag){case 26:p=me.memoizedState;case 5:case 27:var E=me;if(p?pv(p):E.stateNode.complete){Oe=0,$n=null;var z=E.sibling;if(z!==null)me=z;else{var k=E.return;k!==null?(me=k,xu(k)):me=null}break e}}Oe=0,$n=null,Ms(t,e,c,5);break;case 6:Oe=0,$n=null,Ms(t,e,c,6);break;case 8:rh(),$e=6;break t;default:throw Error(s(462))}}Hx();break}catch(et){v_(t,et)}while(!0);return aa=_r=null,Et.H=r,Et.A=l,Ue=i,me!==null?0:(Ve=null,Se=0,Al(),$e)}function Hx(){for(;me!==null&&!se();)M_(me)}function M_(t){var e=Bg(t.alternate,t,ca);t.memoizedProps=t.pendingProps,e===null?xu(t):me=e}function E_(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=Ug(i,e,e.pendingProps,e.type,void 0,Se);break;case 11:e=Ug(i,e,e.pendingProps,e.type.render,e.ref,Se);break;case 5:df(e);var r=e;r===vn&&(fe?(Nl(r),r.tag===5&&r.stateNode!=null&&(qe=r.stateNode)):(Nl(r),fe=!0));default:Hg(i,e),e=me=hm(e,ca),e=Bg(i,e,ca)}t.memoizedProps=t.pendingProps,e===null?xu(t):me=e}function Ms(t,e,i,r){aa=_r=null,df(e),os=null,To=0;var l=e.return;try{if(Rx(t,l,e,i,Se)){$e=1,Jl(t,oi(i,t.current)),me=null;return}}catch(c){if(l!==null)throw me=l,c;$e=1,Jl(t,oi(i,t.current)),me=null;return}e.flags&32768?(fe||r===1?t=!0:ms||(Se&536870912)!==0?t=!1:(Ha=t=!0,(r===2||r===9||r===3||r===6)&&(r=bn.current,r!==null&&r.tag===13&&(r.flags|=16384))),T_(e,t)):xu(e)}function xu(t){var e=t;do{if((e.flags&32768)!==0){T_(e,Ha);return}t=e.return;var i=Ux(e.alternate,e,ca);if(i!==null){me=i;return}if(e=e.sibling,e!==null){me=e;return}me=e=t}while(e!==null);$e===0&&($e=5)}function T_(t,e){do{var i=Nx(t.alternate,t);if(i!==null){i.flags&=32767,me=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){me=t;return}me=t=i}while(t!==null);$e=6,me=null}function b_(t,e,i,r,l,c,p,E,z,k,et,ft){t.cancelPendingCommit=null;do yu();while(Qe!==0);if((Ue&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===Ve&&(me=Ve=null,Se=0),Dr=e,yi=t,Fi=i,ah=l,p_=r,Gx(t,e,i,p,E,z,ft)}}function Gx(t,e,i,r,l,c,p){var E=e.lanes|e.childLanes;if(ih=E,E|=Hc,_c(t,i,E,r,l,c),vs=null,(i&335544064)===i?(Ss=mx(t),r=10262):(Ss=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,Wx(zt,function(){return ch(),null})):(t.callbackNode=null,t.callbackPriority=0),su=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null,l=Rt.p,Rt.p=2,c=Ue,Ue|=4;try{Lx(t,e,i)}finally{Ue=c,Rt.p=l,Et.T=r}}Qe=1,su?_s=dy(p,t.containerInfo,Ss,oh,lh,Xx,uh,ch,Vx):(oh(),lh(),uh())}function Vx(t){if(Qe!==0){var e=yi.onRecoverableError;e(t,{componentStack:null})}}function Xx(){Qe===3&&(Qe=0,o_(Dr,yi),Qe=4)}function oh(){if(Qe===1){Qe=0;var t=yi,e=Dr,i=Fi,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=Et.T,Et.T=null;var l=Rt.p;Rt.p=2;var c=Ue;Ue|=4;try{Po=uu=!1,r_(e,t,i),i=Mh;var p=nm(t.containerInfo),E=i.focusedElem,z=i.selectionRange;if(p!==E&&E&&E.ownerDocument&&em(E.ownerDocument.documentElement,E)){if(z!==null&&zc(E)){var k=z.start,et=z.end;if(et===void 0&&(et=k),"selectionStart"in E)E.selectionStart=k,E.selectionEnd=Math.min(et,E.value.length);else{var ft=E.ownerDocument||document,X=ft&&ft.defaultView||window;if(X.getSelection){var $=X.getSelection(),wt=E.textContent.length,Xt=Math.min(z.start,wt),le=z.end===void 0?Xt:Math.min(z.end,wt);!$.extend&&Xt>le&&(p=le,le=Xt,Xt=p);var Y=tm(E,Xt),F=tm(E,le);if(Y&&F&&($.rangeCount!==1||$.anchorNode!==Y.node||$.anchorOffset!==Y.offset||$.focusNode!==F.node||$.focusOffset!==F.offset)){var J=ft.createRange();J.setStart(Y.node,Y.offset),$.removeAllRanges(),Xt>le?($.addRange(J),$.extend(F.node,F.offset)):(J.setEnd(F.node,F.offset),$.addRange(J))}}}}for(ft=[],$=E;$=$.parentNode;)$.nodeType===1&&ft.push({element:$,left:$.scrollLeft,top:$.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<ft.length;E++){var ct=ft[E];ct.element.scrollLeft=ct.left,ct.element.scrollTop=ct.top}}Ds=!!yh,Mh=yh=null}finally{Ue=c,Rt.p=l,Et.T=r}}t.current=e,Qe=2}}function lh(){if(Qe===2){Qe=0;var t=yi,e=Dr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=Et.T,Et.T=null;var r=Rt.p;Rt.p=2;var l=Ue;Ue|=4;try{$g(t,e.alternate,e)}finally{Ue=l,Rt.p=r,Et.T=i}}Qe=3}}function uh(){if(Qe===4||Qe===3){Qe=0;var t=_s;_s=null,Ie();var e=yi,i=Dr,r=Fi,l=p_,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?Qe=5:(Qe=0,Dr=yi=null,A_(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(Va=null),rt(r),i=i.stateNode,ke&&typeof ke.onCommitFiberRoot=="function")try{ke.onCommitFiberRoot(Me,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Et.T,c=Rt.p,Rt.p=2,Et.T=null;try{for(var p=e.onRecoverableError,E=0;E<l.length;E++){var z=l[E];p(z.value,{componentStack:z.stack})}}finally{Et.T=i,Rt.p=c}}if(l=vs,p=Ss,Ss=null,l!==null&&(vs=null,p===null&&(p=[]),t!==null))for(z=0;z<l.length;z++)i=(0,l[z])(p),i!==void 0&&t.finished.finally(i);(Fi&3)!==0&&yu(),Hi(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===_u?Ho++:(Ho=0,_u=e):(Ho=0,_u=null),Go(0)}}function A_(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,yo(e)))}function yu(){return _s!==null&&(_s.skipTransition(),_s=null),oh(),lh(),uh(),ch()}function ch(){if(Qe!==5)return!1;var t=yi,e=ih;ih=0;var i=rt(Fi),r=Et.T,l=Rt.p;try{Rt.p=32>i?32:i,Et.T=null,i=ah,ah=null;var c=yi,p=Fi;if(Qe=0,Dr=yi=null,Fi=0,(Ue&6)!==0)throw Error(s(331));var E=Ue;if(Ue|=4,f_(c.current),l_(c,c.current,p,i),Ue=E,Go(0,!1),ke&&typeof ke.onPostCommitFiberRoot=="function")try{ke.onPostCommitFiberRoot(Me,c)}catch{}return!0}finally{Rt.p=l,Et.T=r,A_(t,e)}}function R_(t,e,i){e=oi(i,e),e=Rf(t.stateNode,e,2),t=Oa(t,e,2),t!==null&&(fr(t,2),Hi(t))}function ze(t,e,i){if(t.tag===3)R_(t,t,i);else for(;e!==null;){if(e.tag===3){R_(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Va===null||!Va.has(r))){t=oi(i,t),i=Eg(2),r=Oa(e,i,2),r!==null&&(Tg(i,r,e,t),fr(r,2),Hi(r));break}}e=e.return}}function fh(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new Px;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(eh=!0,l.add(i),t=qx.bind(null,t,e,i),e.then(t,t))}function qx(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,Ve===t&&(Se&i)===i&&(($e===4||$e===3&&(Se&62914560)===Se&&300>V()-pu)&&(Ue&2)===0?ys(t,0):du|=i,gs===Se&&(gs=0)),Hi(t)}function C_(t,e){e===0&&(e=pl()),t=pr(t,e),t!==null&&(fr(t,e),Hi(t))}function Yx(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),C_(t,i)}function kx(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),C_(t,i)}function Wx(t,e){return Ht(t,e)}var Es=null,Ts=null,hh=!1,Mu=!1,dh=!1,qa=0;function Hi(t){t!==Ts&&t.next===null&&(Ts===null?Es=Ts=t:Ts=Ts.next=t),Mu=!0,hh||(hh=!0,Zx())}function Go(t,e){if(!dh&&Mu){dh=!0;do for(var i=!1,r=Es;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var p=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-Dn(42|t)+1)-1,c&=l&~(p&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,N_(r,c))}else c=Se,c=Ki(r,r===Ve?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Ea(r,c)||(i=!0,N_(r,c));r=r.next}while(i);dh=!1}}function jx(){w_()}function w_(){Mu=hh=!1;var t=0;qa!==0&&sy()&&(t=qa);for(var e=V(),i=null,r=Es;r!==null;){var l=r.next,c=D_(r,e);c===0?(r.next=null,i===null?Es=l:i.next=l,l===null&&(Ts=i)):(i=r,(t!==0||(c&3)!==0)&&(Mu=!0)),r=l}Qe!==0&&Qe!==5||Go(t),qa!==0&&(qa=0)}function D_(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var p=31-Dn(c),E=1<<p,z=l[p];z===-1?((E&i)===0||(E&r)!==0)&&(l[p]=gc(E,e)):z<=e&&(t.expiredLanes|=E),c&=~E}if(e=Ve,i=Se,i=Ki(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(Oe===2||Oe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&he(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||Ea(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&he(r),rt(i)){case 2:case 8:i=_t;break;case 32:i=zt;break;case 268435456:i=ae;break;default:i=zt}return r=U_.bind(null,t),i=Ht(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&he(r),t.callbackPriority=2,t.callbackNode=null,2}function U_(t,e){if(Qe!==0&&Qe!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(yu()&&t.callbackNode!==i)return null;var r=Se;return r=Ki(t,t===Ve?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(g_(t,r,e),D_(t,V()),t.callbackNode!=null&&t.callbackNode===i?U_.bind(null,t):null)}function N_(t,e){if(yu())return null;g_(t,e,!0)}function Zx(){ly(function(){(Ue&6)!==0?Ht(lt,jx):w_()})}function ph(){if(qa===0){var t=xr;t===0&&(t=ur,ur<<=1,(ur&261888)===0&&(ur=256)),qa=t}return qa}function L_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:vl(t)}function Kx(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=L_((l[Dt]||null).action),p=r.submitter;p&&(e=(e=p[Dt]||null)?L_(e.formAction):p.getAttribute("formAction"),e!==null&&(c=e,p=null));var E=new Ml("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(qa!==0){var z=new FormData(l,p);Mf(i,{pending:!0,data:z,method:l.method,action:c},null,z)}}else typeof c=="function"&&(E.preventDefault(),z=new FormData(l,p),Mf(i,{pending:!0,data:z,method:l.method,action:c},c,z))},currentTarget:l}]})}}for(var mh=0;mh<Fc.length;mh++){var gh=Fc[mh],Qx=gh.toLowerCase(),Jx=gh[0].toUpperCase()+gh.slice(1);_i(Qx,"on"+Jx)}_i(rm,"onAnimationEnd"),_i(sm,"onAnimationIteration"),_i(om,"onAnimationStart"),_i("dblclick","onDoubleClick"),_i("focusin","onFocus"),_i("focusout","onBlur"),_i(ox,"onTransitionRun"),_i(lx,"onTransitionStart"),_i(ux,"onTransitionCancel"),_i(lm,"onTransitionEnd"),fn("onMouseEnter",["mouseout","mouseover"]),fn("onMouseLeave",["mouseout","mouseover"]),fn("onPointerEnter",["pointerout","pointerover"]),fn("onPointerLeave",["pointerout","pointerover"]),an("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),an("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),an("onBeforeInput",["compositionend","keypress","textInput","paste"]),an("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),an("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),an("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Vo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),$x=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Vo));function O_(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var p=r.length-1;0<=p;p--){var E=r[p],z=E.instance,k=E.currentTarget;if(E=E.listener,z!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=k;try{c(l)}catch(et){bl(et)}l.currentTarget=null,c=z}else for(p=0;p<r.length;p++){if(E=r[p],z=E.instance,k=E.currentTarget,E=E.listener,z!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=k;try{c(l)}catch(et){bl(et)}l.currentTarget=null,c=z}}}}function ge(t,e){var i=e[ee];i===void 0&&(i=e[ee]=new Set);var r=t+"__bubble";i.has(r)||(z_(e,t,2,!1),i.add(r))}function _h(t,e,i){var r=0;e&&(r|=4),z_(i,t,r,e)}var Eu="_reactListening"+Math.random().toString(36).slice(2);function vh(t){if(!t[Eu]){t[Eu]=!0,Ta.forEach(function(i){i!=="selectionchange"&&($x.has(i)||_h(i,!1,t),_h(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Eu]||(e[Eu]=!0,_h("selectionchange",!1,e))}}function z_(t,e,i,r){switch(Tv(e)){case 2:var l=Yy;break;case 8:l=ky;break;default:l=Bh}i=l.bind(null,e,i,t),l=void 0,!bc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function Sh(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var p=r.tag;if(p===3||p===4){var E=r.stateNode.containerInfo;if(E===l)break;if(p===4)for(p=r.return;p!==null;){var z=p.tag;if((z===3||z===4)&&p.stateNode.containerInfo===l)return;p=p.return}for(;E!==null;){if(p=kt(E),p===null)return;if(z=p.tag,z===5||z===6||z===26||z===27){r=c=p;continue t}E=E.parentNode}}r=r.return}zp(function(){var k=c,et=Ec(i),ft=[];t:{var X=um.get(t);if(X!==void 0){var $=Ml,wt=t;switch(t){case"keypress":if(xl(i)===0)break t;case"keydown":case"keyup":$=IS;break;case"focusin":wt="focus",$=wc;break;case"focusout":wt="blur",$=wc;break;case"beforeblur":case"afterblur":$=wc;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$=Bp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$=bS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$=VS;break;case rm:case sm:case om:$=CS;break;case lm:$=qS;break;case"scroll":case"scrollend":$=ES;break;case"wheel":$=kS;break;case"copy":case"cut":case"paste":$=DS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$=Hp;break;case"submit":$=HS;break;case"toggle":case"beforetoggle":$=jS}var Xt=(e&4)!==0,le=!Xt&&(t==="scroll"||t==="scrollend"),Y=Xt?X!==null?X+"Capture":null:X;Xt=[];for(var F=k,J;F!==null;){var ct=F;if(J=ct.stateNode,ct=ct.tag,ct!==5&&ct!==26&&ct!==27||J===null||Y===null||(ct=uo(F,Y),ct!=null&&Xt.push(Xo(F,ct,J))),le)break;F=F.return}0<Xt.length&&(X=new $(X,wt,null,i,et),ft.push({event:X,listeners:Xt}))}}if((e&7)===0){t:{if($=t==="mouseover"||t==="pointerover",X=t==="mouseout"||t==="pointerout",$&&i!==Mc&&(wt=i.relatedTarget||i.fromElement)&&(kt(wt)||wt[Qt]))break t;(X||$)&&(wt=et.window===et?et:($=et.ownerDocument)?$.defaultView||$.parentWindow:window,X?($=i.relatedTarget||i.toElement,X=k,$=$?kt($):null,$!==null&&(le=f($),Xt=$.tag,$!==le||Xt!==5&&Xt!==27&&Xt!==6)&&($=null)):(X=null,$=k),X!==$&&(Xt=Bp,ct="onMouseLeave",Y="onMouseEnter",F="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=Hp,ct="onPointerLeave",Y="onPointerEnter",F="pointer"),le=X==null?wt:ve(X),J=$==null?wt:ve($),wt=new Xt(ct,F+"leave",X,i,et),wt.target=le,wt.relatedTarget=J,ct=null,kt(et)===k&&(Xt=new Xt(Y,F+"enter",$,i,et),Xt.target=J,Xt.relatedTarget=le,ct=Xt),le=ct,Xt=X&&$?I(X,$,ty):null,X!==null&&P_(ft,wt,X,Xt,!1),$!==null&&le!==null&&P_(ft,le,$,Xt,!0)))}t:{if(X=k?ve(k):window,$=X.nodeName&&X.nodeName.toLowerCase(),$==="select"||$==="input"&&X.type==="file")var Ft=jp;else if(kp(X))if(Zp)Ft=ax;else{Ft=nx;var xe=ex}else $=X.nodeName,!$||$.toLowerCase()!=="input"||X.type!=="checkbox"&&X.type!=="radio"?k&&yc(k.elementType)&&(Ft=jp):Ft=ix;if(Ft&&(Ft=Ft(t,k))){Wp(ft,Ft,i,et);break t}xe&&xe(t,X,k)}switch(xe=k?ve(k):window,t){case"focusin":(kp(xe)||xe.contentEditable==="true")&&(Jr=xe,Pc=k,vo=null);break;case"focusout":vo=Pc=Jr=null;break;case"mousedown":Ic=!0;break;case"contextmenu":case"mouseup":case"dragend":Ic=!1,im(ft,i,et);break;case"selectionchange":if(sx)break;case"keydown":case"keyup":im(ft,i,et)}var Wt;if(Uc)t:{switch(t){case"compositionstart":var Jt="onCompositionStart";break t;case"compositionend":Jt="onCompositionEnd";break t;case"compositionupdate":Jt="onCompositionUpdate";break t}Jt=void 0}else Qr?qp(t,i)&&(Jt="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(Jt="onCompositionStart");Jt&&(Gp&&i.locale!=="ko"&&(Qr||Jt!=="onCompositionStart"?Jt==="onCompositionEnd"&&Qr&&(Wt=Pp()):(ba=et,Ac="value"in ba?ba.value:ba.textContent,Qr=!0)),xe=Tu(k,Jt),0<xe.length&&(Jt=new Fp(Jt,t,null,i,et),ft.push({event:Jt,listeners:xe}),Wt?Jt.data=Wt:(Wt=Yp(i),Wt!==null&&(Jt.data=Wt)))),(Wt=KS?QS(t,i):JS(t,i))&&(Jt=Tu(k,"onBeforeInput"),0<Jt.length&&(xe=new Fp("onBeforeInput","beforeinput",null,i,et),ft.push({event:xe,listeners:Jt}),xe.data=Wt)),Kx(ft,t,k,i,et)}O_(ft,e)})}function Xo(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Tu(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=uo(t,i),l!=null&&r.unshift(Xo(t,l,c)),l=uo(t,e),l!=null&&r.push(Xo(t,l,c))),t.tag===3)return r;t=t.return}return[]}function ty(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function P_(t,e,i,r,l){for(var c=e._reactName,p=[];i!==null&&i!==r;){var E=i,z=E.alternate,k=E.stateNode;if(E=E.tag,z!==null&&z===r)break;E!==5&&E!==26&&E!==27||k===null||(z=k,l?(k=uo(i,c),k!=null&&p.unshift(Xo(i,k,z))):l||(k=uo(i,c),k!=null&&p.push(Xo(i,k,z)))),i=i.return}p.length!==0&&t.push({event:e,listeners:p})}var ey=/\r\n?/g,ny=/\u0000|\uFFFD/g;function I_(t){return(typeof t=="string"?t:""+t).replace(ey,`
`).replace(ny,"")}function B_(t,e){return e=I_(e),I_(t)===e}function Pe(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||jr(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&jr(t,""+r);else return;break;case"className":_l(t,"class",r);break;case"tabIndex":_l(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":_l(t,i,r);break;case"style":Lp(t,r,c);return;case"data":if(e!=="object"){_l(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=vl(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Pe(t,e,"name",l.name,l,null),Pe(t,e,"formEncType",l.formEncType,l,null),Pe(t,e,"formMethod",l.formMethod,l,null),Pe(t,e,"formTarget",l.formTarget,l,null)):(Pe(t,e,"encType",l.encType,l,null),Pe(t,e,"method",l.method,l,null),Pe(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=vl(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Di);return;case"onScroll":r!=null&&ge("scroll",t);return;case"onScrollEnd":r!=null&&ge("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=vl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":ge("beforetoggle",t),ge("toggle",t),gl(t,"popover",r);break;case"xlinkActuate":Ji(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Ji(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Ji(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Ji(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Ji(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Ji(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Ji(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Ji(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Ji(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":gl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=yS.get(i)||i,gl(t,i,r);else return}Ce=!0}function xh(t,e,i,r,l,c){switch(i){case"style":Lp(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")jr(t,r);else if(typeof r=="number"||typeof r=="bigint")jr(t,""+r);else return;break;case"onScroll":r!=null&&ge("scroll",t);return;case"onScrollEnd":r!=null&&ge("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Di);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ge.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[Dt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}Ce=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):gl(t,i,r)}return}Ce=!0}function Cn(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ge("error",t),ge("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var p=i[c];if(p!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Pe(t,e,c,p,i,null)}}l&&Pe(t,e,"srcSet",i.srcSet,i,null),r&&Pe(t,e,"src",i.src,i,null);return;case"input":ge("invalid",t);var E=c=p=l=null,z=null,k=null;for(r in i)if(i.hasOwnProperty(r)){var et=i[r];if(et!=null)switch(r){case"name":l=et;break;case"type":p=et;break;case"checked":z=et;break;case"defaultChecked":k=et;break;case"value":c=et;break;case"defaultValue":E=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,e));break;default:Pe(t,e,r,et,i,null)}}wp(t,c,E,z,k,p,l,!1);return;case"select":ge("invalid",t),r=p=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":p=E;break;case"multiple":r=E;default:Pe(t,e,l,E,i,null)}e=c,i=p,t.multiple=!!r,e!=null?Wr(t,!!r,e,!1):i!=null&&Wr(t,!!r,i,!0);return;case"textarea":ge("invalid",t),c=l=r=null;for(p in i)if(i.hasOwnProperty(p)&&(E=i[p],E!=null))switch(p){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Pe(t,e,p,E,i,null)}Up(t,r,l,c);return;case"option":for(z in i)if(i.hasOwnProperty(z)&&(r=i[z],r!=null))switch(z){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Pe(t,e,z,r,i,null)}return;case"dialog":ge("beforetoggle",t),ge("toggle",t),ge("cancel",t),ge("close",t);break;case"iframe":case"object":ge("load",t);break;case"video":case"audio":for(r=0;r<Vo.length;r++)ge(Vo[r],t);break;case"image":ge("error",t),ge("load",t);break;case"details":ge("toggle",t);break;case"embed":case"source":case"link":ge("error",t),ge("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(k in i)if(i.hasOwnProperty(k)&&(r=i[k],r!=null))switch(k){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Pe(t,e,k,r,i,null)}return;default:if(yc(e)){for(et in i)i.hasOwnProperty(et)&&(r=i[et],r!==void 0&&xh(t,e,et,r,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(r=i[E],r!=null&&Pe(t,e,E,r,i,null))}var iy={};function ay(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,p=null,E=null,z=null,k=null,et=null;for($ in i){var ft=i[$];if(i.hasOwnProperty($)&&ft!=null)switch($){case"checked":break;case"value":break;case"defaultValue":z=ft;default:r.hasOwnProperty($)||Pe(t,e,$,null,r,ft)}}for(var X in r){var $=r[X];if(ft=i[X],r.hasOwnProperty(X)&&($!=null||ft!=null))switch(X){case"type":$!==ft&&(Ce=!0),c=$;break;case"name":$!==ft&&(Ce=!0),l=$;break;case"checked":$!==ft&&(Ce=!0),k=$;break;case"defaultChecked":$!==ft&&(Ce=!0),et=$;break;case"value":$!==ft&&(Ce=!0),p=$;break;case"defaultValue":$!==ft&&(Ce=!0),E=$;break;case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(s(137,e));break;default:$!==ft&&Pe(t,e,X,$,r,ft)}}Sc(t,p,E,z,k,et,c,l);return;case"select":$=p=E=X=null;for(c in i)if(z=i[c],i.hasOwnProperty(c)&&z!=null)switch(c){case"value":break;case"multiple":$=z;default:r.hasOwnProperty(c)||Pe(t,e,c,null,r,z)}for(l in r)if(c=r[l],z=i[l],r.hasOwnProperty(l)&&(c!=null||z!=null))switch(l){case"value":c!==z&&(Ce=!0),X=c;break;case"defaultValue":c!==z&&(Ce=!0),E=c;break;case"multiple":c!==z&&(Ce=!0),p=c;default:c!==z&&Pe(t,e,l,c,r,z)}e=E,i=p,r=$,X!=null?Wr(t,!!i,X,!1):!!r!=!!i&&(e!=null?Wr(t,!!i,e,!0):Wr(t,!!i,i?[]:"",!1));return;case"textarea":$=X=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Pe(t,e,E,null,r,l)}for(p in r)if(l=r[p],c=i[p],r.hasOwnProperty(p)&&(l!=null||c!=null))switch(p){case"value":l!==c&&(Ce=!0),X=l;break;case"defaultValue":l!==c&&(Ce=!0),$=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Pe(t,e,p,l,r,c)}Dp(t,X,$);return;case"option":for(var wt in i)if(X=i[wt],i.hasOwnProperty(wt)&&X!=null&&!r.hasOwnProperty(wt))switch(wt){case"selected":t.selected=!1;break;default:Pe(t,e,wt,null,r,X)}for(z in r)if(X=r[z],$=i[z],r.hasOwnProperty(z)&&X!==$&&(X!=null||$!=null))switch(z){case"selected":X!==$&&(Ce=!0),t.selected=X&&typeof X!="function"&&typeof X!="symbol";break;default:Pe(t,e,z,X,r,$)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in i)X=i[Xt],i.hasOwnProperty(Xt)&&X!=null&&!r.hasOwnProperty(Xt)&&Pe(t,e,Xt,null,r,X);for(k in r)if(X=r[k],$=i[k],r.hasOwnProperty(k)&&X!==$&&(X!=null||$!=null))switch(k){case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(s(137,e));break;default:Pe(t,e,k,X,r,$)}return;default:if(yc(e)){for(var le in i)X=i[le],i.hasOwnProperty(le)&&X!==void 0&&!r.hasOwnProperty(le)&&xh(t,e,le,void 0,r,X);for(et in r)X=r[et],$=i[et],!r.hasOwnProperty(et)||X===$||X===void 0&&$===void 0||xh(t,e,et,X,r,$);return}}for(var Y in i)X=i[Y],i.hasOwnProperty(Y)&&X!=null&&!r.hasOwnProperty(Y)&&Pe(t,e,Y,null,r,X);for(ft in r)X=r[ft],$=i[ft],!r.hasOwnProperty(ft)||X===$||X==null&&$==null||Pe(t,e,ft,X,r,$)}function F_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ry(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,p=l.initiatorType,E=l.duration;if(c&&E&&F_(p)){for(p=0,E=l.responseEnd,r+=1;r<i.length;r++){var z=i[r],k=z.startTime;if(k>E)break;var et=z.transferSize,ft=z.initiatorType;et&&F_(ft)&&(z=z.responseEnd,p+=et*(z<E?1:(E-k)/(z-k)))}if(--r,e+=8*(c+p)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var yh=null,Mh=null;function qo(t){return t.nodeType===9?t:t.ownerDocument}function H_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function G_(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function V_(t,e,i,r){return i=qo(i).createElement(t),i[Tt]=r,i[Dt]=e,Cn(i,t,e),We(i),i}function Eh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Th=null;function sy(){var t=window.event;return t&&t.type==="popstate"?t===Th?!1:(Th=t,!0):(Th=null,!1)}var bh=typeof setTimeout=="function"?setTimeout:void 0,oy=typeof clearTimeout=="function"?clearTimeout:void 0,X_=typeof Promise=="function"?Promise:void 0,q_=typeof requestAnimationFrame=="function"?requestAnimationFrame:bh,ly=typeof queueMicrotask=="function"?queueMicrotask:typeof X_<"u"?function(t){return X_.resolve(null).then(t).catch(uy)}:bh;function uy(t){setTimeout(function(){throw t})}function Ya(t){return t==="head"}function Y_(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Us(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Lh(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Lh(i);for(var c=i.firstChild;c;){var p=c.nextSibling,E=c.nodeName;c[Xe]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=p}}else i==="body"&&Lh(t.ownerDocument.body);i=l}while(i);Us(e)}function k_(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function W_(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function j_(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function cy(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Ah(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return cy(e,i,t)}function fy(t){return t.documentElement.clientHeight}function hy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function dy(t,e,i,r,l,c,p,E,z){var k=e.nodeType===9?e:e.ownerDocument;try{var et=k.startViewTransition({update:function(){var X=k.defaultView,$=X.navigation&&X.navigation.transition,wt=k.fonts.status;r();var Xt=[];if(wt==="loaded"&&(fy(k),k.fonts.status==="loading"&&Xt.push(k.fonts.ready)),wt=Xt.length,t!==null)for(var le=t.suspenseyImages,Y=0,F=0;F<le.length;F++){var J=le[F];if(!J.complete){var ct=J.getBoundingClientRect();if(0<ct.bottom&&0<ct.right&&ct.top<X.innerHeight&&ct.left<X.innerWidth){if(Y+=mv(J),Y>Ru){Xt.length=wt;break}J=new Promise(hy.bind(J)),Xt.push(J)}}}if(0<Xt.length)return X=Promise.race([Promise.all(Xt),new Promise(function(Ft){return setTimeout(Ft,500)})]).then(l,l),($?Promise.allSettled([$.finished,X]):X).then(c,c);if(l(),$)return $.finished.then(c,c);c()},types:i});k.__reactViewTransition=et;var ft=[];return et.ready.then(function(){for(var X=k.documentElement.getAnimations({subtree:!0}),$=0;$<X.length;$++){var wt=X[$],Xt=wt.effect,le=Xt.pseudoElement;if(le!=null&&le.startsWith("::view-transition")){ft.push(wt),wt=Xt.getKeyframes();for(var Y=le=void 0,F=!0,J=0;J<wt.length;J++){var ct=wt[J],Ft=ct.width;if(le===void 0)le=Ft;else if(le!==Ft){F=!1;break}if(Ft=ct.height,Y===void 0)Y=Ft;else if(Y!==Ft){F=!1;break}delete ct.width,delete ct.height,ct.transform==="none"&&delete ct.transform}F&&le!==void 0&&Y!==void 0&&(Xt.setKeyframes(wt),F=getComputedStyle(Xt.target,Xt.pseudoElement),F.width!==le||F.height!==Y)&&(F=wt[0],F.width=le,F.height=Y,F=wt[wt.length-1],F.width=le,F.height=Y,Xt.setKeyframes(wt))}}p()},function(X){k.__reactViewTransition===et&&(k.__reactViewTransition=null);try{if(typeof X=="object"&&X!==null)switch(X.name){case"InvalidStateError":(X.message==="View transition was skipped because document visibility state is hidden."||X.message==="Skipping view transition because document visibility state has become hidden."||X.message==="Skipping view transition because viewport size changed."||X.message==="Transition was aborted because of invalid state")&&(X=null)}X!==null&&z(X)}finally{r(),l(),p()}}),et.finished.finally(function(){for(var X=0;X<ft.length;X++)ft[X].cancel();k.__reactViewTransition===et&&(k.__reactViewTransition=null),E()}),et}catch{return r(),l(),p(),null}}function Ur(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Ur.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:P({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Ur.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},Ur.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Z_(t){return{name:t,group:new Ur("group",t),imagePair:new Ur("image-pair",t),old:new Ur("old",t),new:new Ur("new",t)}}function ni(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ni.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(Q_(c,t,e,i)===-1){var p=this,E=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(z){p.removeEventListener(t,e,i),typeof e=="function"?e.call(this,z):e.handleEvent(z)}),r!==null&&(l=p.removeEventListener.bind(p,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=bs(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),m(this._fragmentFiber.child,!1,py,t,E,r)}this._eventListeners=c}};function py(t,e,i,r){return y(t).addEventListener(e,i,r),!1}ni.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=Q_(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=bs(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,my,t,i,l),r.splice(e,1),c!==null&&c()}};function my(t,e,i,r){return y(t).removeEventListener(e,i,r),!1}function bs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function K_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Q_(t,e,i,r){if(t.length===0)return-1;r=K_(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&K_(c.optionsOrUseCapture)===r)return l}return-1}ni.prototype.dispatchEvent=function(t){var e=x(this._fragmentFiber);if(e===null)return!0;e=y(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,bs(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,bs(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},ni.prototype.focus=function(t){m(this._fragmentFiber.child,!0,J_,t,void 0,void 0)};function J_(t,e){return t.tag===6?!1:(t=y(t),Ry(t,e))}ni.prototype.focusLast=function(t){var e=[];m(this._fragmentFiber.child,!0,Rh,e,void 0,void 0);for(var i=e.length-1;0<=i&&!J_(e[i],t);i--);};function Rh(t,e){return e.push(t),!1}ni.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=y(t),t=qo(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,gy,t,void 0,void 0))};function gy(t,e){return t.tag===6?!1:(t=y(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ni.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,_y,t,void 0,void 0)};function _y(t,e){return t.tag===6||(t=y(t),e.observe(t)),!1}ni.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),m(this._fragmentFiber.child,!1,vy,t,void 0,void 0);for(var i=e=0;i<Mi.length;i++){var r=Mi[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Mi[e++]=r}Mi.length=e}};function vy(t,e){return t.tag===6||(t=y(t),e.unobserve(t)),!1}var Mi=[],Ch=!1;function Sy(t,e,i){Mi.push({fragmentInstance:t,observer:e,instance:i}),Ch||(Ch=!0,Cy(function(){Ch=!1;var r=Mi;Mi=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ni.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,xy,t,void 0,void 0),t};function xy(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=y(t),e.push.apply(e,t.getClientRects());return!1}ni.prototype.getRootNode=function(t){var e=x(this._fragmentFiber);return e===null?this:y(e).getRootNode(t)},ni.prototype.compareDocumentPosition=function(t){var e=x(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];m(this._fragmentFiber.child,!1,Rh,i,void 0,void 0);var r=y(e);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=R(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=y(i[0]),l=y(i[i.length-1]);var c=M(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var p=e.compareDocumentPosition(t),E=l.compareDocumentPosition(t),z=p&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&p&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||z||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:p,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||yy(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function yy(t,e,i,r,l){var c=kt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=x(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=I(i,c,q),e===null?e=!1:(m(e,!0,L,c,i),c=S,S=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=I(r,c,q),e===null?e=!1:(m(e,!0,w,c,r),c=S,O=S=null,e=c!==null)),e):!1}function $_(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ni.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];m(this._fragmentFiber.child,!1,Rh,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=R(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),$_(t,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=y(l),$_(l,i)):y(l).scrollIntoView(t),r+=i?-1:1}};function My(t,e){return t=y(t),tv(t,e),!1}function tv(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function ev(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,bs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var p=0,E=0;E<Mi.length;E++){var z=Mi[E];(z.fragmentInstance!==e||z.observer!==c||z.instance!==t)&&(Mi[p++]=z)}Mi.length=p,c.observe(t)}),tv(t,e))}function Ey(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,bs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?Sy(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function wh(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":wh(i),pe(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function Ty(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Xe])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=hi(t.nextSibling),t===null)break}return null}function by(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=hi(t.nextSibling),t===null))return null;return t}function nv(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=hi(t.nextSibling),t===null))return null;return t}function Dh(t){return t.data==="$?"||t.data==="$~"}function Uh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Ay(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function hi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Nh=null;function iv(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return hi(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function av(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function Ry(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function Cy(t){q_(function(){q_(function(e){return t(e)})})}function rv(t,e,i){switch(e=qo(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function sv(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Pe(t,e,r,null,iy,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Di&&(t.onclick=null),pe(t)}function Lh(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);pe(t)}var di=new Map,ov=new Set;function Yo(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var fa=Rt.d;Rt.d={f:wy,r:Dy,D:Uy,C:Ny,L:Ly,m:Oy,X:Py,S:zy,M:Iy};function wy(){var t=fa.f(),e=vu();return t||e}function Dy(t){var e=Ze(t);e!==null&&e.tag===5&&e.type==="form"?ug(e):fa.r(t)}var As=typeof document>"u"?null:document;function lv(t,e,i){var r=As;if(r&&typeof e=="string"&&e){var l=ri(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),ov.has(l)||(ov.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),Cn(e,"link",t),We(e),r.head.appendChild(e)))}}function Uy(t){fa.D(t),lv("dns-prefetch",t,null)}function Ny(t,e){fa.C(t,e),lv("preconnect",t,e)}function Ly(t,e,i){fa.L(t,e,i);var r=As;if(r&&t&&e){var l='link[rel="preload"][as="'+ri(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+ri(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+ri(i.imageSizes)+'"]')):l+='[href="'+ri(t)+'"]';var c=l;switch(e){case"style":c=Rs(t);break;case"script":c=Cs(t)}if(!(di.has(c)||(t=P({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),di.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(ko(c))||e==="script"&&r.querySelector(Wo(c))))){var p=r.createElement("link");Cn(p,"link",t),e==="style"&&(p[He]=!0,p.onload=p.onerror=function(){Un(p)}),We(p),r.head.appendChild(p)}}}function Oy(t,e){fa.m(t,e);var i=As;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+ri(r)+'"][href="'+ri(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Cs(t)}if(!di.has(c)&&(t=P({rel:"modulepreload",href:t},e),di.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Wo(c)))return}r=i.createElement("link"),Cn(r,"link",t),We(r),i.head.appendChild(r)}}}function zy(t,e,i){fa.S(t,e,i);var r=As;if(r&&t){var l=_n(r).hoistableStyles,c=Rs(t);e=e||"default";var p=l.get(c);if(!p){var E={loading:0,preload:null};if(p=r.querySelector(ko(c)))E.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":e},i),(i=di.get(c))&&Oh(t,i);var z=p=r.createElement("link");We(z),Cn(z,"link",t),z._p=new Promise(function(k,et){z.onload=k,z.onerror=et}),z.addEventListener("load",function(){E.loading|=1}),z.addEventListener("error",function(){E.loading|=2}),E.loading|=4,bu(p,e,r)}p={type:"stylesheet",instance:p,count:1,state:E},l.set(c,p)}}}function Py(t,e){fa.X(t,e);var i=As;if(i&&t){var r=_n(i).hoistableScripts,l=Cs(t),c=r.get(l);c||(c=i.querySelector(Wo(l)),c||(t=P({src:t,async:!0},e),(e=di.get(l))&&zh(t,e),c=i.createElement("script"),We(c),Cn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Iy(t,e){fa.M(t,e);var i=As;if(i&&t){var r=_n(i).hoistableScripts,l=Cs(t),c=r.get(l);c||(c=i.querySelector(Wo(l)),c||(t=P({src:t,async:!0,type:"module"},e),(e=di.get(l))&&zh(t,e),c=i.createElement("script"),We(c),Cn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function uv(t,e,i,r){var l=(l=N.current)?Yo(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Rs(i.href),e=_n(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Rs(i.href);var c=_n(l).hoistableStyles,p=c.get(t);if(p||(l=l.ownerDocument||l,p={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,p),(c=l.querySelector(ko(t)))?c._p||(p.instance=c,p.state.loading=5):(c=di.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},di.set(t,c)),By(l,t,c,p.state))),e&&r===null)throw Error(s(528,""));return p}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=Cs(i),e=_n(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Rs(t){return'href="'+ri(t)+'"'}function ko(t){return'link[rel="stylesheet"]['+t+"]"}function cv(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function By(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[He]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[He]=!0,e.onload=e.onerror=Un.bind(null,e),Cn(e,"link",i),We(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function Cs(t){return'[src="'+ri(t)+'"]'}function Wo(t){return"script[async]"+t}function fv(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+ri(i.href)+'"]');if(r)return e.instance=r,We(r),r;var l=P({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),We(r),Cn(r,"style",l),bu(r,i.precedence,t),e.instance=r;case"stylesheet":l=Rs(i.href);var c=t.querySelector(ko(l));if(c)return e.state.loading|=4,e.instance=c,We(c),c;r=cv(i),(l=di.get(l))&&Oh(r,l),c=(t.ownerDocument||t).createElement("link"),We(c);var p=c;return p._p=new Promise(function(E,z){p.onload=E,p.onerror=z}),Cn(c,"link",r),e.state.loading|=4,bu(c,i.precedence,t),e.instance=c;case"script":return c=Cs(i.src),(l=t.querySelector(Wo(c)))?(e.instance=l,We(l),l):(r=i,(l=di.get(c))&&(r=P({},i),zh(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),We(l),Cn(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,bu(r,i.precedence,t));return e.instance}function bu(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,p=0;p<r.length;p++){var E=r[p];if(E.dataset.precedence===e)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function Oh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function zh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Au=null;function hv(t,e,i){if(Au===null){var r=new Map,l=Au=new Map;l.set(i,r)}else l=Au,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[Xe]||c[Tt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var p=c.getAttribute(e)||"";p=t+p;var E=r.get(p);E?E.push(c):r.set(p,[c])}}return r}function Ph(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function Fy(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function dv(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function pv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function mv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function gv(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=mv(e),t.suspenseyImages.push(e)),t=Vy.bind(t),e.decode().then(t,t))}function Hy(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Rs(r.href),c=e.querySelector(ko(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=jo.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,We(c);return}c=e.ownerDocument||e,r=cv(r),(l=di.get(l))&&Oh(r,l),c=c.createElement("link"),We(c);var p=c;p._p=new Promise(function(E,z){p.onload=E,p.onerror=z}),Cn(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=jo.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var Ru=0;function Gy(t,e){return t.stylesheets&&t.count===0&&wu(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&wu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&Ru===0&&(Ru=62500*ry());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&wu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Ru?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function _v(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)wu(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function jo(){this.count--,_v(this)}function Vy(){this.imgCount--,_v(this)}var Cu=null;function wu(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Cu=new Map,e.forEach(Xy,t),Cu=null,jo.call(t))}function Xy(t,e){if(!(e.state.loading&4)){var i=Cu.get(t);if(i)var r=i.get(null);else{i=new Map,Cu.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var p=l[c];(p.nodeName==="LINK"||p.getAttribute("media")!=="not all")&&(i.set(p.dataset.precedence,p),r=p)}r&&i.set(null,r)}l=e.instance,p=l.getAttribute("data-precedence"),c=i.get(p)||r,c===r&&i.set(null,l),i.set(p,l),this.count++,r=jo.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var ws={$$typeof:ht,Provider:null,Consumer:null,_currentValue:De,_currentValue2:De,_threadCount:0};function qy(t,e,i,r,l,c,p,E,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=lo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lo(0),this.hiddenUpdates=lo(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=p,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function vv(t,e,i,r,l,c,p,E,z,k,et,ft){return t=new qy(t,e,i,p,z,k,et,ft,E),e=1,c===!0&&(e|=24),c=Gn(3,null,null,e),t.current=c,c.stateNode=t,e=Kc(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},tf(c),t}function Sv(t){return t?(t=es,t):es}function xv(t,e,i,r,l,c){l=Sv(l),r.context===null?r.context=l:r.pendingContext=l,r=La(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Oa(t,r,e),i!==null&&(Yn(i,t,e),bo(i,t,e))}function yv(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function Ih(t,e){yv(t,e),(t=t.alternate)&&yv(t,e)}function Mv(t){if(t.tag===13||t.tag===31){var e=pr(t,67108864);e!==null&&Yn(e,t,67108864),Ih(t,67108864)}}function Ev(t){if(t.tag===13||t.tag===31){var e=ei();e=nt(e);var i=pr(t,e);i!==null&&Yn(i,t,e),Ih(t,e)}}var Ds=!0;function Yy(t,e,i,r){var l=Et.T;Et.T=null;var c=Rt.p;try{Rt.p=2,Bh(t,e,i,r)}finally{Rt.p=c,Et.T=l}}function ky(t,e,i,r){var l=Et.T;Et.T=null;var c=Rt.p;try{Rt.p=8,Bh(t,e,i,r)}finally{Rt.p=c,Et.T=l}}function Bh(t,e,i,r){if(Ds){var l=Fh(r);if(l===null)Sh(t,e,r,Du,i),bv(t,r);else if(jy(l,t,e,i,r))r.stopPropagation();else if(bv(t,r),e&4&&-1<Wy.indexOf(t)){for(;l!==null;){var c=Ze(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var p=wi(c.pendingLanes);if(p!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;p;){var z=1<<31-Dn(p);E.entanglements[1]|=z,p&=~z}Hi(c),(Ue&6)===0&&(mu=V()+500,Go(0))}}break;case 31:case 13:E=pr(c,2),E!==null&&Yn(E,c,2),vu(),Ih(c,2)}if(c=Fh(r),c===null&&Sh(t,e,r,Du,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else Sh(t,e,r,null,i)}}function Fh(t){return t=Ec(t),Hh(t)}var Du=null;function Hh(t){if(Du=null,t=kt(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=h(e),t!==null)return t;t=null}else if(i===31){if(t=d(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Du=t,null}function Tv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ot()){case lt:return 2;case _t:return 8;case zt:case It:return 32;case ae:return 268435456;default:return 32}default:return 32}}var Gh=!1,ka=null,Wa=null,ja=null,Zo=new Map,Ko=new Map,Za=[],Wy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function bv(t,e){switch(t){case"focusin":case"focusout":ka=null;break;case"dragenter":case"dragleave":Wa=null;break;case"mouseover":case"mouseout":ja=null;break;case"pointerover":case"pointerout":Zo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ko.delete(e.pointerId)}}function Qo(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=Ze(e),e!==null&&Mv(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function jy(t,e,i,r,l){switch(e){case"focusin":return ka=Qo(ka,t,e,i,r,l),!0;case"dragenter":return Wa=Qo(Wa,t,e,i,r,l),!0;case"mouseover":return ja=Qo(ja,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return Zo.set(c,Qo(Zo.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,Ko.set(c,Qo(Ko.get(c)||null,t,e,i,r,l)),!0}return!1}function Av(t){var e=kt(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=h(i),e!==null){t.blockedOn=e,yt(t.priority,function(){Ev(i)});return}}else if(e===31){if(e=d(i),e!==null){t.blockedOn=e,yt(t.priority,function(){Ev(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Uu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=Fh(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Mc=r,i.target.dispatchEvent(r),Mc=null}else return e=Ze(i),e!==null&&Mv(e),t.blockedOn=i,!1;e.shift()}return!0}function Rv(t,e,i){Uu(t)&&i.delete(e)}function Zy(){Gh=!1,ka!==null&&Uu(ka)&&(ka=null),Wa!==null&&Uu(Wa)&&(Wa=null),ja!==null&&Uu(ja)&&(ja=null),Zo.forEach(Rv),Ko.forEach(Rv)}function Nu(t,e){t.blockedOn===e&&(t.blockedOn=null,Gh||(Gh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Zy)))}var Lu=null;function Cv(t){Lu!==t&&(Lu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Lu===t&&(Lu=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if(Hh(r||i)===null)continue;break}var c=Ze(i);c!==null&&(t.splice(e,3),e-=3,Mf(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Us(t){function e(z){return Nu(z,t)}ka!==null&&Nu(ka,t),Wa!==null&&Nu(Wa,t),ja!==null&&Nu(ja,t),Zo.forEach(e),Ko.forEach(e);for(var i=0;i<Za.length;i++){var r=Za[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Za.length&&(i=Za[0],i.blockedOn===null);)Av(i),i.blockedOn===null&&Za.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],p=l[Dt]||null;if(typeof c=="function")p||Cv(i);else if(p){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,p=c[Dt]||null)E=p.formAction;else if(Hh(l)!==null)continue}else E=p.action;typeof E=="function"?i[r+1]=E:(i.splice(r,3),r-=3),Cv(i)}}}function wv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(p){return l=p})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function Vh(t){this._internalRoot=t}Ou.prototype.render=Vh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=ei();xv(i,r,t,e,null,null)},Ou.prototype.unmount=Vh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;xv(t.current,2,null,t,null,null),vu(),e[Qt]=null}};function Ou(t){this._internalRoot=t}Ou.prototype.unstable_scheduleHydration=function(t){if(t){var e=K();t={blockedOn:null,target:t,priority:e};for(var i=0;i<Za.length&&e!==0&&e<Za[i].priority;i++);Za.splice(i,0,t),i===0&&Av(t)}};var Dv=n.version;if(Dv!=="19.3.1")throw Error(s(527,Dv,"19.3.1"));Rt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=_(e),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var Ky={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Et,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var zu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zu.isDisabled&&zu.supportsFiber)try{Me=zu.inject(Ky),ke=zu}catch{}}return $o.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=Sg,c=xg,p=yg;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(p=e.onRecoverableError)),e=vv(t,1,!1,null,null,i,r,null,l,c,p,wv),t[Qt]=e.current,vh(t),new Vh(e)},$o.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=Sg,p=xg,E=yg,z=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(p=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(z=i.formState)),e=vv(t,1,!0,e,i??null,r,l,z,c,p,E,wv),e.context=Sv(null),i=e.current,r=ei(),r=nt(r),l=La(r),l.callback=null,Oa(i,l,r),i=r,e.current.lanes=i,fr(e,i),Hi(e),t[Qt]=e.current,vh(t),new Ou(e)},$o.version="19.3.1",$o}var Hv;function lM(){if(Hv)return Yh.exports;Hv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),Yh.exports=oM(),Yh.exports}var uM=lM();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pp="172",cM=0,Gv=1,fM=2,B0=1,hM=2,_a=3,sr=0,Wn=1,va=2,ar=0,js=1,Vv=2,Xv=3,qv=4,dM=5,Hr=100,pM=101,mM=102,gM=103,_M=104,vM=200,SM=201,xM=202,yM=203,Ad=204,Rd=205,MM=206,EM=207,TM=208,bM=209,AM=210,RM=211,CM=212,wM=213,DM=214,Cd=0,wd=1,Dd=2,Qs=3,Ud=4,Nd=5,Ld=6,Od=7,F0=0,UM=1,NM=2,rr=0,LM=1,OM=2,zM=3,PM=4,IM=5,BM=6,FM=7,H0=300,Js=301,$s=302,zd=303,Pd=304,dc=306,Id=1e3,Vr=1001,Bd=1002,Ci=1003,HM=1004,Pu=1005,Xi=1006,Zh=1007,Xr=1008,Ma=1009,G0=1010,V0=1011,sl=1012,mp=1013,qr=1014,Sa=1015,ol=1016,gp=1017,_p=1018,to=1020,X0=35902,q0=1021,Y0=1022,Ri=1023,k0=1024,W0=1025,Zs=1026,eo=1027,j0=1028,vp=1029,Z0=1030,Sp=1031,xp=1033,ac=33776,rc=33777,sc=33778,oc=33779,Fd=35840,Hd=35841,Gd=35842,Vd=35843,Xd=36196,qd=37492,Yd=37496,kd=37808,Wd=37809,jd=37810,Zd=37811,Kd=37812,Qd=37813,Jd=37814,$d=37815,tp=37816,ep=37817,np=37818,ip=37819,ap=37820,rp=37821,lc=36492,sp=36494,op=36495,K0=36283,lp=36284,up=36285,cp=36286,GM=3200,VM=3201,Q0=0,XM=1,ir="",mi="srgb",no="srgb-linear",cc="linear",Fe="srgb",Ns=7680,Yv=519,qM=512,YM=513,kM=514,J0=515,WM=516,jM=517,ZM=518,KM=519,kv=35044,Wv="300 es",xa=2e3,fc=2001;class ao{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){if(this._listeners===void 0)return!1;const s=this._listeners;return s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){if(this._listeners===void 0)return;const u=this._listeners[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){if(this._listeners===void 0)return;const s=this._listeners[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,n);n.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kh=Math.PI/180,fp=180/Math.PI;function ll(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]+"-"+Ln[n&255]+Ln[n>>8&255]+"-"+Ln[n>>16&15|64]+Ln[n>>24&255]+"-"+Ln[a&63|128]+Ln[a>>8&255]+"-"+Ln[a>>16&255]+Ln[a>>24&255]+Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]).toLowerCase()}function Te(o,n,a){return Math.max(n,Math.min(a,o))}function QM(o,n){return(o%n+n)%n}function Qh(o,n,a){return(1-a)*o+a*n}function tl(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function kn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Re{constructor(n=0,a=0){Re.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=Te(this.x,n.x,a.x),this.y=Te(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=Te(this.x,n,a),this.y=Te(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Te(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,h=this.y-n.y;return this.x=f*s-h*u+n.x,this.y=f*u+h*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ue{constructor(n,a,s,u,f,h,d,g,_){ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,g,_)}set(n,a,s,u,f,h,d,g,_){const v=this.elements;return v[0]=n,v[1]=u,v[2]=d,v[3]=a,v[4]=f,v[5]=g,v[6]=s,v[7]=h,v[8]=_,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[3],g=s[6],_=s[1],v=s[4],m=s[7],x=s[2],M=s[5],R=s[8],D=u[0],y=u[3],S=u[6],O=u[1],L=u[4],w=u[7],q=u[2],I=u[5],P=u[8];return f[0]=h*D+d*O+g*q,f[3]=h*y+d*L+g*I,f[6]=h*S+d*w+g*P,f[1]=_*D+v*O+m*q,f[4]=_*y+v*L+m*I,f[7]=_*S+v*w+m*P,f[2]=x*D+M*O+R*q,f[5]=x*y+M*L+R*I,f[8]=x*S+M*w+R*P,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],g=n[6],_=n[7],v=n[8];return a*h*v-a*d*_-s*f*v+s*d*g+u*f*_-u*h*g}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],g=n[6],_=n[7],v=n[8],m=v*h-d*_,x=d*g-v*f,M=_*f-h*g,R=a*m+s*x+u*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0);const D=1/R;return n[0]=m*D,n[1]=(u*_-v*s)*D,n[2]=(d*s-u*h)*D,n[3]=x*D,n[4]=(v*a-u*g)*D,n[5]=(u*f-d*a)*D,n[6]=M*D,n[7]=(s*g-_*a)*D,n[8]=(h*a-s*f)*D,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,h,d){const g=Math.cos(f),_=Math.sin(f);return this.set(s*g,s*_,-s*(g*h+_*d)+h+n,-u*_,u*g,-u*(-_*h+g*d)+d+a,0,0,1),this}scale(n,a){return this.premultiply(Jh.makeScale(n,a)),this}rotate(n){return this.premultiply(Jh.makeRotation(-n)),this}translate(n,a){return this.premultiply(Jh.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const Jh=new ue;function $0(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function hc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function JM(){const o=hc("canvas");return o.style.display="block",o}const jv={};function ks(o){o in jv||(jv[o]=!0,console.warn(o))}function $M(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}function tE(o){const n=o.elements;n[2]=.5*n[2]+.5*n[3],n[6]=.5*n[6]+.5*n[7],n[10]=.5*n[10]+.5*n[11],n[14]=.5*n[14]+.5*n[15]}function eE(o){const n=o.elements;n[11]===-1?(n[10]=-n[10]-1,n[14]=-n[14]):(n[10]=-n[10],n[14]=-n[14]+1)}const Zv=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kv=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nE(){const o={enabled:!0,workingColorSpace:no,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Fe&&(u.r=ya(u.r),u.g=ya(u.g),u.b=ya(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Fe&&(u.r=Ks(u.r),u.g=Ks(u.g),u.b=Ks(u.b))),u},fromWorkingColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},toWorkingColorSpace:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===ir?cc:this.spaces[u].transfer},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[no]:{primaries:n,whitePoint:s,transfer:cc,toXYZ:Zv,fromXYZ:Kv,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:mi},outputColorSpaceConfig:{drawingBufferColorSpace:mi}},[mi]:{primaries:n,whitePoint:s,transfer:Fe,toXYZ:Zv,fromXYZ:Kv,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:mi}}}),o}const we=nE();function ya(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Ks(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ls;class iE{static getDataURL(n){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let a;if(n instanceof HTMLCanvasElement)a=n;else{Ls===void 0&&(Ls=hc("canvas")),Ls.width=n.width,Ls.height=n.height;const s=Ls.getContext("2d");n instanceof ImageData?s.putImageData(n,0,0):s.drawImage(n,0,0,n.width,n.height),a=Ls}return a.width>2048||a.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",n),a.toDataURL("image/jpeg",.6)):a.toDataURL("image/png")}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=hc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=ya(f[h]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(ya(a[s]/255)*255):a[s]=ya(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let aE=0;class tS{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:aE++}),this.uuid=ll(),this.data=n,this.dataReady=!0,this.version=0}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push($h(u[h].image)):f.push($h(u[h]))}else f=$h(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function $h(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?iE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rE=0;class jn extends ao{constructor(n=jn.DEFAULT_IMAGE,a=jn.DEFAULT_MAPPING,s=Vr,u=Vr,f=Xi,h=Xr,d=Ri,g=Ma,_=jn.DEFAULT_ANISOTROPY,v=ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rE++}),this.uuid=ll(),this.name="",this.source=new tS(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=_,this.format=d,this.internalFormat=null,this.type=g,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==H0)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case Id:n.x=n.x-Math.floor(n.x);break;case Vr:n.x=n.x<0?0:1;break;case Bd:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case Id:n.y=n.y-Math.floor(n.y);break;case Vr:n.y=n.y<0?0:1;break;case Bd:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=H0;jn.DEFAULT_ANISOTROPY=1;class tn{constructor(n=0,a=0,s=0,u=1){tn.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,h=n.elements;return this.x=h[0]*a+h[4]*s+h[8]*u+h[12]*f,this.y=h[1]*a+h[5]*s+h[9]*u+h[13]*f,this.z=h[2]*a+h[6]*s+h[10]*u+h[14]*f,this.w=h[3]*a+h[7]*s+h[11]*u+h[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const g=n.elements,_=g[0],v=g[4],m=g[8],x=g[1],M=g[5],R=g[9],D=g[2],y=g[6],S=g[10];if(Math.abs(v-x)<.01&&Math.abs(m-D)<.01&&Math.abs(R-y)<.01){if(Math.abs(v+x)<.1&&Math.abs(m+D)<.1&&Math.abs(R+y)<.1&&Math.abs(_+M+S-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const L=(_+1)/2,w=(M+1)/2,q=(S+1)/2,I=(v+x)/4,P=(m+D)/4,B=(R+y)/4;return L>w&&L>q?L<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(L),u=I/s,f=P/s):w>q?w<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(w),s=I/u,f=B/u):q<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(q),s=P/f,u=B/f),this.set(s,u,f,a),this}let O=Math.sqrt((y-R)*(y-R)+(m-D)*(m-D)+(x-v)*(x-v));return Math.abs(O)<.001&&(O=1),this.x=(y-R)/O,this.y=(m-D)/O,this.z=(x-v)/O,this.w=Math.acos((_+M+S-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=Te(this.x,n.x,a.x),this.y=Te(this.y,n.y,a.y),this.z=Te(this.z,n.z,a.z),this.w=Te(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=Te(this.x,n,a),this.y=Te(this.y,n,a),this.z=Te(this.z,n,a),this.w=Te(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sE extends ao{constructor(n=1,a=1,s={}){super(),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=1,this.scissor=new tn(0,0,n,a),this.scissorTest=!1,this.viewport=new tn(0,0,n,a);const u={width:n,height:a,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new jn(u,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let s=0,u=n.textures.length;s<u;s++)this.textures[s]=n.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const a=Object.assign({},n.texture.image);return this.texture.source=new tS(a),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yr extends sE{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class eS extends jn{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class oE extends jn{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ul{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,h,d){let g=s[u+0],_=s[u+1],v=s[u+2],m=s[u+3];const x=f[h+0],M=f[h+1],R=f[h+2],D=f[h+3];if(d===0){n[a+0]=g,n[a+1]=_,n[a+2]=v,n[a+3]=m;return}if(d===1){n[a+0]=x,n[a+1]=M,n[a+2]=R,n[a+3]=D;return}if(m!==D||g!==x||_!==M||v!==R){let y=1-d;const S=g*x+_*M+v*R+m*D,O=S>=0?1:-1,L=1-S*S;if(L>Number.EPSILON){const q=Math.sqrt(L),I=Math.atan2(q,S*O);y=Math.sin(y*I)/q,d=Math.sin(d*I)/q}const w=d*O;if(g=g*y+x*w,_=_*y+M*w,v=v*y+R*w,m=m*y+D*w,y===1-d){const q=1/Math.sqrt(g*g+_*_+v*v+m*m);g*=q,_*=q,v*=q,m*=q}}n[a]=g,n[a+1]=_,n[a+2]=v,n[a+3]=m}static multiplyQuaternionsFlat(n,a,s,u,f,h){const d=s[u],g=s[u+1],_=s[u+2],v=s[u+3],m=f[h],x=f[h+1],M=f[h+2],R=f[h+3];return n[a]=d*R+v*m+g*M-_*x,n[a+1]=g*R+v*x+_*m-d*M,n[a+2]=_*R+v*M+d*x-g*m,n[a+3]=v*R-d*m-g*x-_*M,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,h=n._order,d=Math.cos,g=Math.sin,_=d(s/2),v=d(u/2),m=d(f/2),x=g(s/2),M=g(u/2),R=g(f/2);switch(h){case"XYZ":this._x=x*v*m+_*M*R,this._y=_*M*m-x*v*R,this._z=_*v*R+x*M*m,this._w=_*v*m-x*M*R;break;case"YXZ":this._x=x*v*m+_*M*R,this._y=_*M*m-x*v*R,this._z=_*v*R-x*M*m,this._w=_*v*m+x*M*R;break;case"ZXY":this._x=x*v*m-_*M*R,this._y=_*M*m+x*v*R,this._z=_*v*R+x*M*m,this._w=_*v*m-x*M*R;break;case"ZYX":this._x=x*v*m-_*M*R,this._y=_*M*m+x*v*R,this._z=_*v*R-x*M*m,this._w=_*v*m+x*M*R;break;case"YZX":this._x=x*v*m+_*M*R,this._y=_*M*m+x*v*R,this._z=_*v*R-x*M*m,this._w=_*v*m-x*M*R;break;case"XZY":this._x=x*v*m-_*M*R,this._y=_*M*m-x*v*R,this._z=_*v*R+x*M*m,this._w=_*v*m+x*M*R;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],h=a[1],d=a[5],g=a[9],_=a[2],v=a[6],m=a[10],x=s+d+m;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-g)*M,this._y=(f-_)*M,this._z=(h-u)*M}else if(s>d&&s>m){const M=2*Math.sqrt(1+s-d-m);this._w=(v-g)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+_)/M}else if(d>m){const M=2*Math.sqrt(1+d-s-m);this._w=(f-_)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(g+v)/M}else{const M=2*Math.sqrt(1+m-s-d);this._w=(h-u)/M,this._x=(f+_)/M,this._y=(g+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<Number.EPSILON?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(Te(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,h=n._w,d=a._x,g=a._y,_=a._z,v=a._w;return this._x=s*v+h*d+u*_-f*g,this._y=u*v+h*g+f*d-s*_,this._z=f*v+h*_+s*g-u*d,this._w=h*v-s*d-u*g-f*_,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,h=this._w;let d=h*n._w+s*n._x+u*n._y+f*n._z;if(d<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,d=-d):this.copy(n),d>=1)return this._w=h,this._x=s,this._y=u,this._z=f,this;const g=1-d*d;if(g<=Number.EPSILON){const M=1-a;return this._w=M*h+a*this._w,this._x=M*s+a*this._x,this._y=M*u+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const _=Math.sqrt(g),v=Math.atan2(_,d),m=Math.sin((1-a)*v)/_,x=Math.sin(a*v)/_;return this._w=h*m+this._w*x,this._x=s*m+this._x*x,this._y=u*m+this._y*x,this._z=f*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class it{constructor(n=0,a=0,s=0){it.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(Qv.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(Qv.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,h=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*h,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*h,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*h,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,h=n.y,d=n.z,g=n.w,_=2*(h*u-d*s),v=2*(d*a-f*u),m=2*(f*s-h*a);return this.x=a+g*_+h*m-d*v,this.y=s+g*v+d*_-f*m,this.z=u+g*m+f*v-h*_,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=Te(this.x,n.x,a.x),this.y=Te(this.y,n.y,a.y),this.z=Te(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=Te(this.x,n,a),this.y=Te(this.y,n,a),this.z=Te(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,h=a.x,d=a.y,g=a.z;return this.x=u*g-f*d,this.y=f*h-s*g,this.z=s*d-u*h,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return td.copy(this).projectOnVector(n),this.sub(td)}reflect(n){return this.sub(td.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Te(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const td=new it,Qv=new ul;class cl{constructor(n=new it(1/0,1/0,1/0),a=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Ei.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Ei.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Ei.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)n.isMesh===!0?n.getVertexPosition(h,Ei):Ei.fromBufferAttribute(f,h),Ei.applyMatrix4(n.matrixWorld),this.expandByPoint(Ei);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),Iu.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Iu.copy(s.boundingBox)),Iu.applyMatrix4(n.matrixWorld),this.union(Iu)}const u=n.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Ei),Ei.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(el),Bu.subVectors(this.max,el),Os.subVectors(n.a,el),zs.subVectors(n.b,el),Ps.subVectors(n.c,el),Qa.subVectors(zs,Os),Ja.subVectors(Ps,zs),Nr.subVectors(Os,Ps);let a=[0,-Qa.z,Qa.y,0,-Ja.z,Ja.y,0,-Nr.z,Nr.y,Qa.z,0,-Qa.x,Ja.z,0,-Ja.x,Nr.z,0,-Nr.x,-Qa.y,Qa.x,0,-Ja.y,Ja.x,0,-Nr.y,Nr.x,0];return!ed(a,Os,zs,Ps,Bu)||(a=[1,0,0,0,1,0,0,0,1],!ed(a,Os,zs,Ps,Bu))?!1:(Fu.crossVectors(Qa,Ja),a=[Fu.x,Fu.y,Fu.z],ed(a,Os,zs,Ps,Bu))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Ei).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Ei).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(ha[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),ha[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),ha[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),ha[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),ha[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),ha[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),ha[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),ha[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(ha),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}}const ha=[new it,new it,new it,new it,new it,new it,new it,new it],Ei=new it,Iu=new cl,Os=new it,zs=new it,Ps=new it,Qa=new it,Ja=new it,Nr=new it,el=new it,Bu=new it,Fu=new it,Lr=new it;function ed(o,n,a,s,u){for(let f=0,h=o.length-3;f<=h;f+=3){Lr.fromArray(o,f);const d=u.x*Math.abs(Lr.x)+u.y*Math.abs(Lr.y)+u.z*Math.abs(Lr.z),g=n.dot(Lr),_=a.dot(Lr),v=s.dot(Lr);if(Math.max(-Math.max(g,_,v),Math.min(g,_,v))>d)return!1}return!0}const lE=new cl,nl=new it,nd=new it;class yp{constructor(n=new it,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):lE.setFromPoints(n).getCenter(s);let u=0;for(let f=0,h=n.length;f<h;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;nl.subVectors(n,this.center);const a=nl.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(nl,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(nd.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(nl.copy(n.center).add(nd)),this.expandByPoint(nl.copy(n.center).sub(nd))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}}const da=new it,id=new it,Hu=new it,$a=new it,ad=new it,Gu=new it,rd=new it;class uE{constructor(n=new it,a=new it(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,da)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=da.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(da.copy(this.origin).addScaledVector(this.direction,a),da.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){id.copy(n).add(a).multiplyScalar(.5),Hu.copy(a).sub(n).normalize(),$a.copy(this.origin).sub(id);const f=n.distanceTo(a)*.5,h=-this.direction.dot(Hu),d=$a.dot(this.direction),g=-$a.dot(Hu),_=$a.lengthSq(),v=Math.abs(1-h*h);let m,x,M,R;if(v>0)if(m=h*g-d,x=h*d-g,R=f*v,m>=0)if(x>=-R)if(x<=R){const D=1/v;m*=D,x*=D,M=m*(m+h*x+2*d)+x*(h*m+x+2*g)+_}else x=f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*g)+_;else x=-f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*g)+_;else x<=-R?(m=Math.max(0,-(-h*f+d)),x=m>0?-f:Math.min(Math.max(-f,-g),f),M=-m*m+x*(x+2*g)+_):x<=R?(m=0,x=Math.min(Math.max(-f,-g),f),M=x*(x+2*g)+_):(m=Math.max(0,-(h*f+d)),x=m>0?f:Math.min(Math.max(-f,-g),f),M=-m*m+x*(x+2*g)+_);else x=h>0?-f:f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*g)+_;return s&&s.copy(this.origin).addScaledVector(this.direction,m),u&&u.copy(id).addScaledVector(Hu,x),M}intersectSphere(n,a){da.subVectors(n.center,this.origin);const s=da.dot(this.direction),u=da.dot(da)-s*s,f=n.radius*n.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=s-h,g=s+h;return g<0?null:d<0?this.at(g,a):this.at(d,a)}intersectsSphere(n){return this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,h,d,g;const _=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,x=this.origin;return _>=0?(s=(n.min.x-x.x)*_,u=(n.max.x-x.x)*_):(s=(n.max.x-x.x)*_,u=(n.min.x-x.x)*_),v>=0?(f=(n.min.y-x.y)*v,h=(n.max.y-x.y)*v):(f=(n.max.y-x.y)*v,h=(n.min.y-x.y)*v),s>h||f>u||((f>s||isNaN(s))&&(s=f),(h<u||isNaN(u))&&(u=h),m>=0?(d=(n.min.z-x.z)*m,g=(n.max.z-x.z)*m):(d=(n.max.z-x.z)*m,g=(n.min.z-x.z)*m),s>g||d>u)||((d>s||s!==s)&&(s=d),(g<u||u!==u)&&(u=g),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,da)!==null}intersectTriangle(n,a,s,u,f){ad.subVectors(a,n),Gu.subVectors(s,n),rd.crossVectors(ad,Gu);let h=this.direction.dot(rd),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;$a.subVectors(this.origin,n);const g=d*this.direction.dot(Gu.crossVectors($a,Gu));if(g<0)return null;const _=d*this.direction.dot(ad.cross($a));if(_<0||g+_>h)return null;const v=-d*$a.dot(rd);return v<0?null:this.at(v/h,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en{constructor(n,a,s,u,f,h,d,g,_,v,m,x,M,R,D,y){en.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,h,d,g,_,v,m,x,M,R,D,y)}set(n,a,s,u,f,h,d,g,_,v,m,x,M,R,D,y){const S=this.elements;return S[0]=n,S[4]=a,S[8]=s,S[12]=u,S[1]=f,S[5]=h,S[9]=d,S[13]=g,S[2]=_,S[6]=v,S[10]=m,S[14]=x,S[3]=M,S[7]=R,S[11]=D,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/Is.setFromMatrixColumn(n,0).length(),f=1/Is.setFromMatrixColumn(n,1).length(),h=1/Is.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*h,a[9]=s[9]*h,a[10]=s[10]*h,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,h=Math.cos(s),d=Math.sin(s),g=Math.cos(u),_=Math.sin(u),v=Math.cos(f),m=Math.sin(f);if(n.order==="XYZ"){const x=h*v,M=h*m,R=d*v,D=d*m;a[0]=g*v,a[4]=-g*m,a[8]=_,a[1]=M+R*_,a[5]=x-D*_,a[9]=-d*g,a[2]=D-x*_,a[6]=R+M*_,a[10]=h*g}else if(n.order==="YXZ"){const x=g*v,M=g*m,R=_*v,D=_*m;a[0]=x+D*d,a[4]=R*d-M,a[8]=h*_,a[1]=h*m,a[5]=h*v,a[9]=-d,a[2]=M*d-R,a[6]=D+x*d,a[10]=h*g}else if(n.order==="ZXY"){const x=g*v,M=g*m,R=_*v,D=_*m;a[0]=x-D*d,a[4]=-h*m,a[8]=R+M*d,a[1]=M+R*d,a[5]=h*v,a[9]=D-x*d,a[2]=-h*_,a[6]=d,a[10]=h*g}else if(n.order==="ZYX"){const x=h*v,M=h*m,R=d*v,D=d*m;a[0]=g*v,a[4]=R*_-M,a[8]=x*_+D,a[1]=g*m,a[5]=D*_+x,a[9]=M*_-R,a[2]=-_,a[6]=d*g,a[10]=h*g}else if(n.order==="YZX"){const x=h*g,M=h*_,R=d*g,D=d*_;a[0]=g*v,a[4]=D-x*m,a[8]=R*m+M,a[1]=m,a[5]=h*v,a[9]=-d*v,a[2]=-_*v,a[6]=M*m+R,a[10]=x-D*m}else if(n.order==="XZY"){const x=h*g,M=h*_,R=d*g,D=d*_;a[0]=g*v,a[4]=-m,a[8]=_*v,a[1]=x*m+D,a[5]=h*v,a[9]=M*m-R,a[2]=R*m-M,a[6]=d*v,a[10]=D*m+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(cE,n,fE)}lookAt(n,a,s){const u=this.elements;return ii.subVectors(n,a),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),tr.crossVectors(s,ii),tr.lengthSq()===0&&(Math.abs(s.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),tr.crossVectors(s,ii)),tr.normalize(),Vu.crossVectors(ii,tr),u[0]=tr.x,u[4]=Vu.x,u[8]=ii.x,u[1]=tr.y,u[5]=Vu.y,u[9]=ii.y,u[2]=tr.z,u[6]=Vu.z,u[10]=ii.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,h=s[0],d=s[4],g=s[8],_=s[12],v=s[1],m=s[5],x=s[9],M=s[13],R=s[2],D=s[6],y=s[10],S=s[14],O=s[3],L=s[7],w=s[11],q=s[15],I=u[0],P=u[4],B=u[8],U=u[12],A=u[1],H=u[5],ot=u[9],st=u[13],gt=u[2],ht=u[6],W=u[10],at=u[14],Q=u[3],St=u[7],xt=u[11],Gt=u[15];return f[0]=h*I+d*A+g*gt+_*Q,f[4]=h*P+d*H+g*ht+_*St,f[8]=h*B+d*ot+g*W+_*xt,f[12]=h*U+d*st+g*at+_*Gt,f[1]=v*I+m*A+x*gt+M*Q,f[5]=v*P+m*H+x*ht+M*St,f[9]=v*B+m*ot+x*W+M*xt,f[13]=v*U+m*st+x*at+M*Gt,f[2]=R*I+D*A+y*gt+S*Q,f[6]=R*P+D*H+y*ht+S*St,f[10]=R*B+D*ot+y*W+S*xt,f[14]=R*U+D*st+y*at+S*Gt,f[3]=O*I+L*A+w*gt+q*Q,f[7]=O*P+L*H+w*ht+q*St,f[11]=O*B+L*ot+w*W+q*xt,f[15]=O*U+L*st+w*at+q*Gt,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],h=n[1],d=n[5],g=n[9],_=n[13],v=n[2],m=n[6],x=n[10],M=n[14],R=n[3],D=n[7],y=n[11],S=n[15];return R*(+f*g*m-u*_*m-f*d*x+s*_*x+u*d*M-s*g*M)+D*(+a*g*M-a*_*x+f*h*x-u*h*M+u*_*v-f*g*v)+y*(+a*_*m-a*d*M-f*h*m+s*h*M+f*d*v-s*_*v)+S*(-u*d*v-a*g*m+a*d*x+u*h*m-s*h*x+s*g*v)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],h=n[4],d=n[5],g=n[6],_=n[7],v=n[8],m=n[9],x=n[10],M=n[11],R=n[12],D=n[13],y=n[14],S=n[15],O=m*y*_-D*x*_+D*g*M-d*y*M-m*g*S+d*x*S,L=R*x*_-v*y*_-R*g*M+h*y*M+v*g*S-h*x*S,w=v*D*_-R*m*_+R*d*M-h*D*M-v*d*S+h*m*S,q=R*m*g-v*D*g-R*d*x+h*D*x+v*d*y-h*m*y,I=a*O+s*L+u*w+f*q;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/I;return n[0]=O*P,n[1]=(D*x*f-m*y*f-D*u*M+s*y*M+m*u*S-s*x*S)*P,n[2]=(d*y*f-D*g*f+D*u*_-s*y*_-d*u*S+s*g*S)*P,n[3]=(m*g*f-d*x*f-m*u*_+s*x*_+d*u*M-s*g*M)*P,n[4]=L*P,n[5]=(v*y*f-R*x*f+R*u*M-a*y*M-v*u*S+a*x*S)*P,n[6]=(R*g*f-h*y*f-R*u*_+a*y*_+h*u*S-a*g*S)*P,n[7]=(h*x*f-v*g*f+v*u*_-a*x*_-h*u*M+a*g*M)*P,n[8]=w*P,n[9]=(R*m*f-v*D*f-R*s*M+a*D*M+v*s*S-a*m*S)*P,n[10]=(h*D*f-R*d*f+R*s*_-a*D*_-h*s*S+a*d*S)*P,n[11]=(v*d*f-h*m*f-v*s*_+a*m*_+h*s*M-a*d*M)*P,n[12]=q*P,n[13]=(v*D*u-R*m*u+R*s*x-a*D*x-v*s*y+a*m*y)*P,n[14]=(R*d*u-h*D*u-R*s*g+a*D*g+h*s*y-a*d*y)*P,n[15]=(h*m*u-v*d*u+v*s*g-a*m*g-h*s*x+a*d*x)*P,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,h=n.x,d=n.y,g=n.z,_=f*h,v=f*d;return this.set(_*h+s,_*d-u*g,_*g+u*d,0,_*d+u*g,v*d+s,v*g-u*h,0,_*g-u*d,v*g+u*h,f*g*g+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,h){return this.set(1,s,f,0,n,1,h,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,h=a._y,d=a._z,g=a._w,_=f+f,v=h+h,m=d+d,x=f*_,M=f*v,R=f*m,D=h*v,y=h*m,S=d*m,O=g*_,L=g*v,w=g*m,q=s.x,I=s.y,P=s.z;return u[0]=(1-(D+S))*q,u[1]=(M+w)*q,u[2]=(R-L)*q,u[3]=0,u[4]=(M-w)*I,u[5]=(1-(x+S))*I,u[6]=(y+O)*I,u[7]=0,u[8]=(R+L)*P,u[9]=(y-O)*P,u[10]=(1-(x+D))*P,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=Is.set(u[0],u[1],u[2]).length();const h=Is.set(u[4],u[5],u[6]).length(),d=Is.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],Ti.copy(this);const _=1/f,v=1/h,m=1/d;return Ti.elements[0]*=_,Ti.elements[1]*=_,Ti.elements[2]*=_,Ti.elements[4]*=v,Ti.elements[5]*=v,Ti.elements[6]*=v,Ti.elements[8]*=m,Ti.elements[9]*=m,Ti.elements[10]*=m,a.setFromRotationMatrix(Ti),s.x=f,s.y=h,s.z=d,this}makePerspective(n,a,s,u,f,h,d=xa){const g=this.elements,_=2*f/(a-n),v=2*f/(s-u),m=(a+n)/(a-n),x=(s+u)/(s-u);let M,R;if(d===xa)M=-(h+f)/(h-f),R=-2*h*f/(h-f);else if(d===fc)M=-h/(h-f),R=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return g[0]=_,g[4]=0,g[8]=m,g[12]=0,g[1]=0,g[5]=v,g[9]=x,g[13]=0,g[2]=0,g[6]=0,g[10]=M,g[14]=R,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(n,a,s,u,f,h,d=xa){const g=this.elements,_=1/(a-n),v=1/(s-u),m=1/(h-f),x=(a+n)*_,M=(s+u)*v;let R,D;if(d===xa)R=(h+f)*m,D=-2*m;else if(d===fc)R=f*m,D=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return g[0]=2*_,g[4]=0,g[8]=0,g[12]=-x,g[1]=0,g[5]=2*v,g[9]=0,g[13]=-M,g[2]=0,g[6]=0,g[10]=D,g[14]=-R,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const Is=new it,Ti=new en,cE=new it(0,0,0),fE=new it(1,1,1),tr=new it,Vu=new it,ii=new it,Jv=new en,$v=new ul;class Wi{constructor(n=0,a=0,s=0,u=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],h=u[4],d=u[8],g=u[1],_=u[5],v=u[9],m=u[2],x=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,_),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(g,_)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Te(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,_)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-Te(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-h,_));break;case"YZX":this._z=Math.asin(Te(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-v,_),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,_),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return Jv.makeRotationFromQuaternion(n),this.setFromRotationMatrix(Jv,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return $v.setFromEuler(this),this.setFromQuaternion($v,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class nS{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let hE=0;const t0=new it,Bs=new ul,pa=new en,Xu=new it,il=new it,dE=new it,pE=new ul,e0=new it(1,0,0),n0=new it(0,1,0),i0=new it(0,0,1),a0={type:"added"},mE={type:"removed"},Fs={type:"childadded",child:null},sd={type:"childremoved",child:null};class zn extends ao{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hE++}),this.uuid=ll(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zn.DEFAULT_UP.clone();const n=new it,a=new Wi,s=new ul,u=new it(1,1,1);function f(){s.setFromEuler(a,!1)}function h(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new en},normalMatrix:{value:new ue}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Bs.setFromAxisAngle(n,a),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(n,a){return Bs.setFromAxisAngle(n,a),this.quaternion.premultiply(Bs),this}rotateX(n){return this.rotateOnAxis(e0,n)}rotateY(n){return this.rotateOnAxis(n0,n)}rotateZ(n){return this.rotateOnAxis(i0,n)}translateOnAxis(n,a){return t0.copy(n).applyQuaternion(this.quaternion),this.position.add(t0.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(e0,n)}translateY(n){return this.translateOnAxis(n0,n)}translateZ(n){return this.translateOnAxis(i0,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(pa.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?Xu.copy(n):Xu.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),il.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pa.lookAt(il,Xu,this.up):pa.lookAt(Xu,il,this.up),this.quaternion.setFromRotationMatrix(pa),u&&(pa.extractRotation(u.matrixWorld),Bs.setFromRotationMatrix(pa),this.quaternion.premultiply(Bs.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(a0),Fs.child=n,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(mE),sd.child=n,this.dispatchEvent(sd),sd.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),pa.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),pa.multiply(n.parent.matrixWorld)),n.applyMatrix4(pa),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(a0),Fs.child=n,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const h=this.children[s].getObjectByProperty(n,a);if(h!==void 0)return h}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,n,dE),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,pE,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.visibility=this._visibility,u.active=this._active,u.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.geometryCount=this._geometryCount,u.matricesTexture=this._matricesTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere={center:u.boundingSphere.center.toArray(),radius:u.boundingSphere.radius}),this.boundingBox!==null&&(u.boundingBox={min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()}));function f(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(n)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let _=0,v=g.length;_<v;_++){const m=g[_];f(n.shapes,m)}else f(n.shapes,g)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,_=this.material.length;g<_;g++)d.push(f(n.materials,this.material[g]));u.material=d}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];u.animations.push(f(n.animations,g))}}if(a){const d=h(n.geometries),g=h(n.materials),_=h(n.textures),v=h(n.images),m=h(n.shapes),x=h(n.skeletons),M=h(n.animations),R=h(n.nodes);d.length>0&&(s.geometries=d),g.length>0&&(s.materials=g),_.length>0&&(s.textures=_),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),R.length>0&&(s.nodes=R)}return s.object=u,s;function h(d){const g=[];for(const _ in d){const v=d[_];delete v.metadata,g.push(v)}return g}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}zn.DEFAULT_UP=new it(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bi=new it,ma=new it,od=new it,ga=new it,Hs=new it,Gs=new it,r0=new it,ld=new it,ud=new it,cd=new it,fd=new tn,hd=new tn,dd=new tn;class Ai{constructor(n=new it,a=new it,s=new it){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),bi.subVectors(n,a),u.cross(bi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){bi.subVectors(u,a),ma.subVectors(s,a),od.subVectors(n,a);const h=bi.dot(bi),d=bi.dot(ma),g=bi.dot(od),_=ma.dot(ma),v=ma.dot(od),m=h*_-d*d;if(m===0)return f.set(0,0,0),null;const x=1/m,M=(_*g-d*v)*x,R=(h*v-d*g)*x;return f.set(1-M-R,R,M)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,ga)===null?!1:ga.x>=0&&ga.y>=0&&ga.x+ga.y<=1}static getInterpolation(n,a,s,u,f,h,d,g){return this.getBarycoord(n,a,s,u,ga)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,ga.x),g.addScaledVector(h,ga.y),g.addScaledVector(d,ga.z),g)}static getInterpolatedAttribute(n,a,s,u,f,h){return fd.setScalar(0),hd.setScalar(0),dd.setScalar(0),fd.fromBufferAttribute(n,a),hd.fromBufferAttribute(n,s),dd.fromBufferAttribute(n,u),h.setScalar(0),h.addScaledVector(fd,f.x),h.addScaledVector(hd,f.y),h.addScaledVector(dd,f.z),h}static isFrontFacing(n,a,s,u){return bi.subVectors(s,a),ma.subVectors(n,a),bi.cross(ma).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return bi.subVectors(this.c,this.b),ma.subVectors(this.a,this.b),bi.cross(ma).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Ai.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Ai.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return Ai.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return Ai.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Ai.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let h,d;Hs.subVectors(u,s),Gs.subVectors(f,s),ld.subVectors(n,s);const g=Hs.dot(ld),_=Gs.dot(ld);if(g<=0&&_<=0)return a.copy(s);ud.subVectors(n,u);const v=Hs.dot(ud),m=Gs.dot(ud);if(v>=0&&m<=v)return a.copy(u);const x=g*m-v*_;if(x<=0&&g>=0&&v<=0)return h=g/(g-v),a.copy(s).addScaledVector(Hs,h);cd.subVectors(n,f);const M=Hs.dot(cd),R=Gs.dot(cd);if(R>=0&&M<=R)return a.copy(f);const D=M*_-g*R;if(D<=0&&_>=0&&R<=0)return d=_/(_-R),a.copy(s).addScaledVector(Gs,d);const y=v*R-M*m;if(y<=0&&m-v>=0&&M-R>=0)return r0.subVectors(f,u),d=(m-v)/(m-v+(M-R)),a.copy(u).addScaledVector(r0,d);const S=1/(y+D+x);return h=D*S,d=x*S,a.copy(s).addScaledVector(Hs,h).addScaledVector(Gs,d)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const iS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},qu={h:0,s:0,l:0};function pd(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class Ne{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=mi){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,we.toWorkingColorSpace(this,a),this}setRGB(n,a,s,u=we.workingColorSpace){return this.r=n,this.g=a,this.b=s,we.toWorkingColorSpace(this,u),this}setHSL(n,a,s,u=we.workingColorSpace){if(n=QM(n,1),a=Te(a,0,1),s=Te(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,h=2*s-f;this.r=pd(h,f,n+1/3),this.g=pd(h,f,n),this.b=pd(h,f,n-1/3)}return we.toWorkingColorSpace(this,u),this}setStyle(n,a=mi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(h===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=mi){const s=iS[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=ya(n.r),this.g=ya(n.g),this.b=ya(n.b),this}copyLinearToSRGB(n){return this.r=Ks(n.r),this.g=Ks(n.g),this.b=Ks(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=mi){return we.fromWorkingColorSpace(On.copy(this),n),Math.round(Te(On.r*255,0,255))*65536+Math.round(Te(On.g*255,0,255))*256+Math.round(Te(On.b*255,0,255))}getHexString(n=mi){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=we.workingColorSpace){we.fromWorkingColorSpace(On.copy(this),a);const s=On.r,u=On.g,f=On.b,h=Math.max(s,u,f),d=Math.min(s,u,f);let g,_;const v=(d+h)/2;if(d===h)g=0,_=0;else{const m=h-d;switch(_=v<=.5?m/(h+d):m/(2-h-d),h){case s:g=(u-f)/m+(u<f?6:0);break;case u:g=(f-s)/m+2;break;case f:g=(s-u)/m+4;break}g/=6}return n.h=g,n.s=_,n.l=v,n}getRGB(n,a=we.workingColorSpace){return we.fromWorkingColorSpace(On.copy(this),a),n.r=On.r,n.g=On.g,n.b=On.b,n}getStyle(n=mi){we.fromWorkingColorSpace(On.copy(this),n);const a=On.r,s=On.g,u=On.b;return n!==mi?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(er),this.setHSL(er.h+n,er.s+a,er.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(er),n.getHSL(qu);const s=Qh(er.h,qu.h,a),u=Qh(er.s,qu.s,a),f=Qh(er.l,qu.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Ne;Ne.NAMES=iS;let gE=0;class fl extends ao{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gE++}),this.uuid=ll(),this.name="",this.type="Material",this.blending=js,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ad,this.blendDst=Rd,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(s.blending=this.blending),this.side!==sr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Ad&&(s.blendSrc=this.blendSrc),this.blendDst!==Rd&&(s.blendDst=this.blendDst),this.blendEquation!==Hr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const h=[];for(const d in f){const g=f[d];delete g.metadata,h.push(g)}return h}if(a){const f=u(n.textures),h=u(n.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class aS extends fl{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=F0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const un=new it,Yu=new Re;class Yi{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=kv,this.updateRanges=[],this.gpuType=Sa,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)Yu.fromBufferAttribute(this,a),Yu.applyMatrix3(n),this.setXY(a,Yu.x,Yu.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)un.fromBufferAttribute(this,a),un.applyMatrix3(n),this.setXYZ(a,un.x,un.y,un.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)un.fromBufferAttribute(this,a),un.applyMatrix4(n),this.setXYZ(a,un.x,un.y,un.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)un.fromBufferAttribute(this,a),un.applyNormalMatrix(n),this.setXYZ(a,un.x,un.y,un.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)un.fromBufferAttribute(this,a),un.transformDirection(n),this.setXYZ(a,un.x,un.y,un.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=tl(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=kn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=tl(a,this.array)),a}setX(n,a){return this.normalized&&(a=kn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=tl(a,this.array)),a}setY(n,a){return this.normalized&&(a=kn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=tl(a,this.array)),a}setZ(n,a){return this.normalized&&(a=kn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=tl(a,this.array)),a}setW(n,a){return this.normalized&&(a=kn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=kn(a,this.array),s=kn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=kn(a,this.array),s=kn(s,this.array),u=kn(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=kn(a,this.array),s=kn(s,this.array),u=kn(u,this.array),f=kn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==kv&&(n.usage=this.usage),n}}class rS extends Yi{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class sS extends Yi{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class ki extends Yi{constructor(n,a,s){super(new Float32Array(n),a,s)}}let _E=0;const pi=new en,md=new zn,Vs=new it,ai=new cl,al=new cl,yn=new it;class lr extends ao{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_E++}),this.uuid=ll(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new($0(n)?sS:rS)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ue().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return pi.makeRotationFromQuaternion(n),this.applyMatrix4(pi),this}rotateX(n){return pi.makeRotationX(n),this.applyMatrix4(pi),this}rotateY(n){return pi.makeRotationY(n),this.applyMatrix4(pi),this}rotateZ(n){return pi.makeRotationZ(n),this.applyMatrix4(pi),this}translate(n,a,s){return pi.makeTranslation(n,a,s),this.applyMatrix4(pi),this}scale(n,a,s){return pi.makeScale(n,a,s),this.applyMatrix4(pi),this}lookAt(n){return md.lookAt(n),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const h=n[u];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new ki(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cl);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];ai.setFromBufferAttribute(f),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yp);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(n){const s=this.boundingSphere.center;if(ai.setFromBufferAttribute(n),a)for(let f=0,h=a.length;f<h;f++){const d=a[f];al.setFromBufferAttribute(d),this.morphTargetsRelative?(yn.addVectors(ai.min,al.min),ai.expandByPoint(yn),yn.addVectors(ai.max,al.max),ai.expandByPoint(yn)):(ai.expandByPoint(al.min),ai.expandByPoint(al.max))}ai.getCenter(s);let u=0;for(let f=0,h=n.count;f<h;f++)yn.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(yn));if(a)for(let f=0,h=a.length;f<h;f++){const d=a[f],g=this.morphTargetsRelative;for(let _=0,v=d.count;_<v;_++)yn.fromBufferAttribute(d,_),g&&(Vs.fromBufferAttribute(n,_),yn.add(Vs)),u=Math.max(u,s.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],g=[];for(let B=0;B<s.count;B++)d[B]=new it,g[B]=new it;const _=new it,v=new it,m=new it,x=new Re,M=new Re,R=new Re,D=new it,y=new it;function S(B,U,A){_.fromBufferAttribute(s,B),v.fromBufferAttribute(s,U),m.fromBufferAttribute(s,A),x.fromBufferAttribute(f,B),M.fromBufferAttribute(f,U),R.fromBufferAttribute(f,A),v.sub(_),m.sub(_),M.sub(x),R.sub(x);const H=1/(M.x*R.y-R.x*M.y);isFinite(H)&&(D.copy(v).multiplyScalar(R.y).addScaledVector(m,-M.y).multiplyScalar(H),y.copy(m).multiplyScalar(M.x).addScaledVector(v,-R.x).multiplyScalar(H),d[B].add(D),d[U].add(D),d[A].add(D),g[B].add(y),g[U].add(y),g[A].add(y))}let O=this.groups;O.length===0&&(O=[{start:0,count:n.count}]);for(let B=0,U=O.length;B<U;++B){const A=O[B],H=A.start,ot=A.count;for(let st=H,gt=H+ot;st<gt;st+=3)S(n.getX(st+0),n.getX(st+1),n.getX(st+2))}const L=new it,w=new it,q=new it,I=new it;function P(B){q.fromBufferAttribute(u,B),I.copy(q);const U=d[B];L.copy(U),L.sub(q.multiplyScalar(q.dot(U))).normalize(),w.crossVectors(I,U);const H=w.dot(g[B])<0?-1:1;h.setXYZW(B,L.x,L.y,L.z,H)}for(let B=0,U=O.length;B<U;++B){const A=O[B],H=A.start,ot=A.count;for(let st=H,gt=H+ot;st<gt;st+=3)P(n.getX(st+0)),P(n.getX(st+1)),P(n.getX(st+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Yi(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const u=new it,f=new it,h=new it,d=new it,g=new it,_=new it,v=new it,m=new it;if(n)for(let x=0,M=n.count;x<M;x+=3){const R=n.getX(x+0),D=n.getX(x+1),y=n.getX(x+2);u.fromBufferAttribute(a,R),f.fromBufferAttribute(a,D),h.fromBufferAttribute(a,y),v.subVectors(h,f),m.subVectors(u,f),v.cross(m),d.fromBufferAttribute(s,R),g.fromBufferAttribute(s,D),_.fromBufferAttribute(s,y),d.add(v),g.add(v),_.add(v),s.setXYZ(R,d.x,d.y,d.z),s.setXYZ(D,g.x,g.y,g.z),s.setXYZ(y,_.x,_.y,_.z)}else for(let x=0,M=a.count;x<M;x+=3)u.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),h.fromBufferAttribute(a,x+2),v.subVectors(h,f),m.subVectors(u,f),v.cross(m),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)yn.fromBufferAttribute(n,a),yn.normalize(),n.setXYZ(a,yn.x,yn.y,yn.z)}toNonIndexed(){function n(d,g){const _=d.array,v=d.itemSize,m=d.normalized,x=new _.constructor(g.length*v);let M=0,R=0;for(let D=0,y=g.length;D<y;D++){d.isInterleavedBufferAttribute?M=g[D]*d.data.stride+d.offset:M=g[D]*v;for(let S=0;S<v;S++)x[R++]=_[M++]}return new Yi(x,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new lr,s=this.index.array,u=this.attributes;for(const d in u){const g=u[d],_=n(g,s);a.setAttribute(d,_)}const f=this.morphAttributes;for(const d in f){const g=[],_=f[d];for(let v=0,m=_.length;v<m;v++){const x=_[v],M=n(x,s);g.push(M)}a.morphAttributes[d]=g}a.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,g=h.length;d<g;d++){const _=h[d];a.addGroup(_.start,_.count,_.materialIndex)}return a}toJSON(){const n={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const _ in g)g[_]!==void 0&&(n[_]=g[_]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const g in s){const _=s[g];n.data.attributes[g]=_.toJSON(n.data)}const u={};let f=!1;for(const g in this.morphAttributes){const _=this.morphAttributes[g],v=[];for(let m=0,x=_.length;m<x;m++){const M=_[m];v.push(M.toJSON(n.data))}v.length>0&&(u[g]=v,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(n.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(n.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone(a));const u=n.attributes;for(const _ in u){const v=u[_];this.setAttribute(_,v.clone(a))}const f=n.morphAttributes;for(const _ in f){const v=[],m=f[_];for(let x=0,M=m.length;x<M;x++)v.push(m[x].clone(a));this.morphAttributes[_]=v}this.morphTargetsRelative=n.morphTargetsRelative;const h=n.groups;for(let _=0,v=h.length;_<v;_++){const m=h[_];this.addGroup(m.start,m.count,m.materialIndex)}const d=n.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=n.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const s0=new en,Or=new uE,ku=new yp,o0=new it,Wu=new it,ju=new it,Zu=new it,gd=new it,Ku=new it,l0=new it,Qu=new it;class qi extends zn{constructor(n=new lr,a=new aS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const d=this.morphTargetInfluences;if(f&&d){Ku.set(0,0,0);for(let g=0,_=f.length;g<_;g++){const v=d[g],m=f[g];v!==0&&(gd.fromBufferAttribute(m,n),h?Ku.addScaledVector(gd,v):Ku.addScaledVector(gd.sub(a),v))}a.add(Ku)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),ku.copy(s.boundingSphere),ku.applyMatrix4(f),Or.copy(n.ray).recast(n.near),!(ku.containsPoint(Or.origin)===!1&&(Or.intersectSphere(ku,o0)===null||Or.origin.distanceToSquared(o0)>(n.far-n.near)**2))&&(s0.copy(f).invert(),Or.copy(n.ray).applyMatrix4(s0),!(s.boundingBox!==null&&Or.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Or)))}_computeIntersections(n,a,s){let u;const f=this.geometry,h=this.material,d=f.index,g=f.attributes.position,_=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,x=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let R=0,D=x.length;R<D;R++){const y=x[R],S=h[y.materialIndex],O=Math.max(y.start,M.start),L=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let w=O,q=L;w<q;w+=3){const I=d.getX(w),P=d.getX(w+1),B=d.getX(w+2);u=Ju(this,S,n,s,_,v,m,I,P,B),u&&(u.faceIndex=Math.floor(w/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const R=Math.max(0,M.start),D=Math.min(d.count,M.start+M.count);for(let y=R,S=D;y<S;y+=3){const O=d.getX(y),L=d.getX(y+1),w=d.getX(y+2);u=Ju(this,h,n,s,_,v,m,O,L,w),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}else if(g!==void 0)if(Array.isArray(h))for(let R=0,D=x.length;R<D;R++){const y=x[R],S=h[y.materialIndex],O=Math.max(y.start,M.start),L=Math.min(g.count,Math.min(y.start+y.count,M.start+M.count));for(let w=O,q=L;w<q;w+=3){const I=w,P=w+1,B=w+2;u=Ju(this,S,n,s,_,v,m,I,P,B),u&&(u.faceIndex=Math.floor(w/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const R=Math.max(0,M.start),D=Math.min(g.count,M.start+M.count);for(let y=R,S=D;y<S;y+=3){const O=y,L=y+1,w=y+2;u=Ju(this,h,n,s,_,v,m,O,L,w),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}}}function vE(o,n,a,s,u,f,h,d){let g;if(n.side===Wn?g=s.intersectTriangle(h,f,u,!0,d):g=s.intersectTriangle(u,f,h,n.side===sr,d),g===null)return null;Qu.copy(d),Qu.applyMatrix4(o.matrixWorld);const _=a.ray.origin.distanceTo(Qu);return _<a.near||_>a.far?null:{distance:_,point:Qu.clone(),object:o}}function Ju(o,n,a,s,u,f,h,d,g,_){o.getVertexPosition(d,Wu),o.getVertexPosition(g,ju),o.getVertexPosition(_,Zu);const v=vE(o,n,a,s,Wu,ju,Zu,l0);if(v){const m=new it;Ai.getBarycoord(l0,Wu,ju,Zu,m),u&&(v.uv=Ai.getInterpolatedAttribute(u,d,g,_,m,new Re)),f&&(v.uv1=Ai.getInterpolatedAttribute(f,d,g,_,m,new Re)),h&&(v.normal=Ai.getInterpolatedAttribute(h,d,g,_,m,new it),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:g,c:_,normal:new it,materialIndex:0};Ai.getNormal(Wu,ju,Zu,x.normal),v.face=x,v.barycoord=m}return v}class hl extends lr{constructor(n=1,a=1,s=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const g=[],_=[],v=[],m=[];let x=0,M=0;R("z","y","x",-1,-1,s,a,n,h,f,0),R("z","y","x",1,-1,s,a,-n,h,f,1),R("x","z","y",1,1,n,s,a,u,h,2),R("x","z","y",1,-1,n,s,-a,u,h,3),R("x","y","z",1,-1,n,a,s,u,f,4),R("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(g),this.setAttribute("position",new ki(_,3)),this.setAttribute("normal",new ki(v,3)),this.setAttribute("uv",new ki(m,2));function R(D,y,S,O,L,w,q,I,P,B,U){const A=w/P,H=q/B,ot=w/2,st=q/2,gt=I/2,ht=P+1,W=B+1;let at=0,Q=0;const St=new it;for(let xt=0;xt<W;xt++){const Gt=xt*H-st;for(let te=0;te<ht;te++){const ye=te*A-ot;St[D]=ye*O,St[y]=Gt*L,St[S]=gt,_.push(St.x,St.y,St.z),St[D]=0,St[y]=0,St[S]=I>0?1:-1,v.push(St.x,St.y,St.z),m.push(te/P),m.push(1-xt/B),at+=1}}for(let xt=0;xt<B;xt++)for(let Gt=0;Gt<P;Gt++){const te=x+Gt+ht*xt,ye=x+Gt+ht*(xt+1),C=x+(Gt+1)+ht*(xt+1),Z=x+(Gt+1)+ht*xt;g.push(te,ye,Z),g.push(ye,C,Z),Q+=6}d.addGroup(M,Q,U),M+=Q,x+=at}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new hl(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function io(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function Hn(o){const n={};for(let a=0;a<o.length;a++){const s=io(o[a]);for(const u in s)n[u]=s[u]}return n}function SE(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function oS(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:we.workingColorSpace}const xE={clone:io,merge:Hn};var yE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ME=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class or extends fl{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yE,this.fragmentShader=ME,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=io(n.uniforms),this.uniformsGroups=SE(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?a.uniforms[u]={type:"t",value:h.toJSON(n).uuid}:h&&h.isColor?a.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?a.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?a.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?a.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?a.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?a.uniforms[u]={type:"m4",value:h.toArray()}:a.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class lS extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=xa}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const nr=new it,u0=new Re,c0=new Re;class gi extends lS{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=fp*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(Kh*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return fp*2*Math.atan(Math.tan(Kh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(nr.x,nr.y).multiplyScalar(-n/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(nr.x,nr.y).multiplyScalar(-n/nr.z)}getViewSize(n,a){return this.getViewBounds(n,u0,c0),a.subVectors(c0,u0)}setViewOffset(n,a,s,u,f,h){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(Kh*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const g=h.fullWidth,_=h.fullHeight;f+=h.offsetX*u/g,a-=h.offsetY*s/_,u*=h.width/g,s*=h.height/_}const d=this.filmOffset;d!==0&&(f+=n*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const Xs=-90,qs=1;class EE extends zn{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new gi(Xs,qs,n,a);u.layers=this.layers,this.add(u);const f=new gi(Xs,qs,n,a);f.layers=this.layers,this.add(f);const h=new gi(Xs,qs,n,a);h.layers=this.layers,this.add(h);const d=new gi(Xs,qs,n,a);d.layers=this.layers,this.add(d);const g=new gi(Xs,qs,n,a);g.layers=this.layers,this.add(g);const _=new gi(Xs,qs,n,a);_.layers=this.layers,this.add(_)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,h,d,g]=a;for(const _ of a)this.remove(_);if(n===xa)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(n===fc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const _ of a)this.add(_),_.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,g,_,v]=this.children,m=n.getRenderTarget(),x=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),R=n.xr.enabled;n.xr.enabled=!1;const D=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,h),n.setRenderTarget(s,2,u),n.render(a,d),n.setRenderTarget(s,3,u),n.render(a,g),n.setRenderTarget(s,4,u),n.render(a,_),s.texture.generateMipmaps=D,n.setRenderTarget(s,5,u),n.render(a,v),n.setRenderTarget(m,x,M),n.xr.enabled=R,s.texture.needsPMREMUpdate=!0}}class uS extends jn{constructor(n,a,s,u,f,h,d,g,_,v){n=n!==void 0?n:[],a=a!==void 0?a:Js,super(n,a,s,u,f,h,d,g,_,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class TE extends Yr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new uS(u,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=a.generateMipmaps!==void 0?a.generateMipmaps:!1,this.texture.minFilter=a.minFilter!==void 0?a.minFilter:Xi}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new hl(5,5,5),f=new or({name:"CubemapFromEquirect",uniforms:io(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Wn,blending:ar});f.uniforms.tEquirect.value=a;const h=new qi(u,f),d=a.minFilter;return a.minFilter===Xr&&(a.minFilter=Xi),new EE(1,10,this).update(n,h),a.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(n,a,s,u){const f=n.getRenderTarget();for(let h=0;h<6;h++)n.setRenderTarget(this,h),n.clear(a,s,u);n.setRenderTarget(f)}}class bE extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}const _d=new it,AE=new it,RE=new ue;class Br{constructor(n=new it(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=_d.subVectors(s,a).cross(AE.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(_d),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||RE.getNormalMatrix(n),u=this.coplanarPoint(_d).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zr=new yp,$u=new it;class Mp{constructor(n=new Br,a=new Br,s=new Br,u=new Br,f=new Br,h=new Br){this.planes=[n,a,s,u,f,h]}set(n,a,s,u,f,h){const d=this.planes;return d[0].copy(n),d[1].copy(a),d[2].copy(s),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=xa){const s=this.planes,u=n.elements,f=u[0],h=u[1],d=u[2],g=u[3],_=u[4],v=u[5],m=u[6],x=u[7],M=u[8],R=u[9],D=u[10],y=u[11],S=u[12],O=u[13],L=u[14],w=u[15];if(s[0].setComponents(g-f,x-_,y-M,w-S).normalize(),s[1].setComponents(g+f,x+_,y+M,w+S).normalize(),s[2].setComponents(g+h,x+v,y+R,w+O).normalize(),s[3].setComponents(g-h,x-v,y-R,w-O).normalize(),s[4].setComponents(g-d,x-m,y-D,w-L).normalize(),a===xa)s[5].setComponents(g+d,x+m,y+D,w+L).normalize();else if(a===fc)s[5].setComponents(d,m,D,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),zr.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(n){return zr.center.set(0,0,0),zr.radius=.7071067811865476,zr.applyMatrix4(n.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if($u.x=u.normal.x>0?n.max.x:n.min.x,$u.y=u.normal.y>0?n.max.y:n.min.y,$u.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint($u)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class tc extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class cS extends jn{constructor(n,a,s,u,f,h,d,g,_,v=Zs){if(v!==Zs&&v!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===Zs&&(s=qr),s===void 0&&v===eo&&(s=to),super(null,u,f,h,d,g,v,s,_),this.isDepthTexture=!0,this.image={width:n,height:a},this.magFilter=d!==void 0?d:Ci,this.minFilter=g!==void 0?g:Ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class Ep extends lr{constructor(n=[],a=[],s=1,u=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:n,indices:a,radius:s,detail:u};const f=[],h=[];d(u),_(s),v(),this.setAttribute("position",new ki(f,3)),this.setAttribute("normal",new ki(f.slice(),3)),this.setAttribute("uv",new ki(h,2)),u===0?this.computeVertexNormals():this.normalizeNormals();function d(O){const L=new it,w=new it,q=new it;for(let I=0;I<a.length;I+=3)M(a[I+0],L),M(a[I+1],w),M(a[I+2],q),g(L,w,q,O)}function g(O,L,w,q){const I=q+1,P=[];for(let B=0;B<=I;B++){P[B]=[];const U=O.clone().lerp(w,B/I),A=L.clone().lerp(w,B/I),H=I-B;for(let ot=0;ot<=H;ot++)ot===0&&B===I?P[B][ot]=U:P[B][ot]=U.clone().lerp(A,ot/H)}for(let B=0;B<I;B++)for(let U=0;U<2*(I-B)-1;U++){const A=Math.floor(U/2);U%2===0?(x(P[B][A+1]),x(P[B+1][A]),x(P[B][A])):(x(P[B][A+1]),x(P[B+1][A+1]),x(P[B+1][A]))}}function _(O){const L=new it;for(let w=0;w<f.length;w+=3)L.x=f[w+0],L.y=f[w+1],L.z=f[w+2],L.normalize().multiplyScalar(O),f[w+0]=L.x,f[w+1]=L.y,f[w+2]=L.z}function v(){const O=new it;for(let L=0;L<f.length;L+=3){O.x=f[L+0],O.y=f[L+1],O.z=f[L+2];const w=y(O)/2/Math.PI+.5,q=S(O)/Math.PI+.5;h.push(w,1-q)}R(),m()}function m(){for(let O=0;O<h.length;O+=6){const L=h[O+0],w=h[O+2],q=h[O+4],I=Math.max(L,w,q),P=Math.min(L,w,q);I>.9&&P<.1&&(L<.2&&(h[O+0]+=1),w<.2&&(h[O+2]+=1),q<.2&&(h[O+4]+=1))}}function x(O){f.push(O.x,O.y,O.z)}function M(O,L){const w=O*3;L.x=n[w+0],L.y=n[w+1],L.z=n[w+2]}function R(){const O=new it,L=new it,w=new it,q=new it,I=new Re,P=new Re,B=new Re;for(let U=0,A=0;U<f.length;U+=9,A+=6){O.set(f[U+0],f[U+1],f[U+2]),L.set(f[U+3],f[U+4],f[U+5]),w.set(f[U+6],f[U+7],f[U+8]),I.set(h[A+0],h[A+1]),P.set(h[A+2],h[A+3]),B.set(h[A+4],h[A+5]),q.copy(O).add(L).add(w).divideScalar(3);const H=y(q);D(I,A+0,O,H),D(P,A+2,L,H),D(B,A+4,w,H)}}function D(O,L,w,q){q<0&&O.x===1&&(h[L]=O.x-1),w.x===0&&w.z===0&&(h[L]=q/2/Math.PI+.5)}function y(O){return Math.atan2(O.z,-O.x)}function S(O){return Math.atan2(-O.y,Math.sqrt(O.x*O.x+O.z*O.z))}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Ep(n.vertices,n.indices,n.radius,n.details)}}class Tp extends Ep{constructor(n=1,a=0){const s=(1+Math.sqrt(5))/2,u=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],f=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(u,f,n,a),this.type="IcosahedronGeometry",this.parameters={radius:n,detail:a}}static fromJSON(n){return new Tp(n.radius,n.detail)}}class pc extends lr{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,h=a/2,d=Math.floor(s),g=Math.floor(u),_=d+1,v=g+1,m=n/d,x=a/g,M=[],R=[],D=[],y=[];for(let S=0;S<v;S++){const O=S*x-h;for(let L=0;L<_;L++){const w=L*m-f;R.push(w,-O,0),D.push(0,0,1),y.push(L/d),y.push(1-S/g)}}for(let S=0;S<g;S++)for(let O=0;O<d;O++){const L=O+_*S,w=O+_*(S+1),q=O+1+_*(S+1),I=O+1+_*S;M.push(L,w,I),M.push(w,q,I)}this.setIndex(M),this.setAttribute("position",new ki(R,3)),this.setAttribute("normal",new ki(D,3)),this.setAttribute("uv",new ki(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new pc(n.width,n.height,n.widthSegments,n.heightSegments)}}class CE extends fl{constructor(n){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Q0,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.defines={STANDARD:""},this.color.copy(n.color),this.roughness=n.roughness,this.metalness=n.metalness,this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.emissive.copy(n.emissive),this.emissiveMap=n.emissiveMap,this.emissiveIntensity=n.emissiveIntensity,this.bumpMap=n.bumpMap,this.bumpScale=n.bumpScale,this.normalMap=n.normalMap,this.normalMapType=n.normalMapType,this.normalScale.copy(n.normalScale),this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.roughnessMap=n.roughnessMap,this.metalnessMap=n.metalnessMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.envMapIntensity=n.envMapIntensity,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.flatShading=n.flatShading,this.fog=n.fog,this}}class wE extends fl{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=GM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class DE extends fl{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class fS extends zn{constructor(n,a=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(n),this.intensity=a}dispose(){}copy(n,a){return super.copy(n,a),this.color.copy(n.color),this.intensity=n.intensity,this}toJSON(n){const a=super.toJSON(n);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}}const vd=new en,f0=new it,h0=new it;class UE{constructor(n){this.camera=n,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mp,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(n){const a=this.camera,s=this.matrix;f0.setFromMatrixPosition(n.matrixWorld),a.position.copy(f0),h0.setFromMatrixPosition(n.target.matrixWorld),a.lookAt(h0),a.updateMatrixWorld(),vd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(vd)}getViewport(n){return this._viewports[n]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(n){return this.camera=n.camera.clone(),this.intensity=n.intensity,this.bias=n.bias,this.radius=n.radius,this.mapSize.copy(n.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const n={};return this.intensity!==1&&(n.intensity=this.intensity),this.bias!==0&&(n.bias=this.bias),this.normalBias!==0&&(n.normalBias=this.normalBias),this.radius!==1&&(n.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(n.mapSize=this.mapSize.toArray()),n.camera=this.camera.toJSON(!1).object,delete n.camera.matrix,n}}class hS extends lS{constructor(n=-1,a=1,s=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,h=s+n,d=u+a,g=u-a;if(this.view!==null&&this.view.enabled){const _=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=_*this.view.offsetX,h=f+_*this.view.width,d-=v*this.view.offsetY,g=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,g,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class NE extends UE{constructor(){super(new hS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class LE extends fS{constructor(n,a){super(n,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new NE}dispose(){this.shadow.dispose()}copy(n){return super.copy(n),this.target=n.target.clone(),this.shadow=n.shadow.clone(),this}}class OE extends fS{constructor(n,a){super(n,a),this.isAmbientLight=!0,this.type="AmbientLight"}}class zE extends gi{constructor(n=[]){super(),this.isArrayCamera=!0,this.cameras=n}}function d0(o,n,a,s){const u=PE(s);switch(a){case q0:return o*n;case k0:return o*n;case W0:return o*n*2;case j0:return o*n/u.components*u.byteLength;case vp:return o*n/u.components*u.byteLength;case Z0:return o*n*2/u.components*u.byteLength;case Sp:return o*n*2/u.components*u.byteLength;case Y0:return o*n*3/u.components*u.byteLength;case Ri:return o*n*4/u.components*u.byteLength;case xp:return o*n*4/u.components*u.byteLength;case ac:case rc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case sc:case oc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Hd:case Vd:return Math.max(o,16)*Math.max(n,8)/4;case Fd:case Gd:return Math.max(o,8)*Math.max(n,8)/2;case Xd:case qd:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case Yd:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case kd:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case Wd:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case jd:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case Zd:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case Kd:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case Qd:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case Jd:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case $d:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case tp:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case ep:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case np:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case ip:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case ap:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case rp:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case lc:case sp:case op:return Math.ceil(o/4)*Math.ceil(n/4)*16;case K0:case lp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case up:case cp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function PE(o){switch(o){case Ma:case G0:return{byteLength:1,components:1};case sl:case V0:case ol:return{byteLength:2,components:1};case gp:case _p:return{byteLength:2,components:4};case qr:case mp:case Sa:return{byteLength:4,components:1};case X0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pp);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dS(){let o=null,n=!1,a=null,s=null;function u(f,h){a(f,h),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function IE(o){const n=new WeakMap;function a(d,g){const _=d.array,v=d.usage,m=_.byteLength,x=o.createBuffer();o.bindBuffer(g,x),o.bufferData(g,_,v),d.onUploadCallback();let M;if(_ instanceof Float32Array)M=o.FLOAT;else if(_ instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=o.SHORT;else if(_ instanceof Uint32Array)M=o.UNSIGNED_INT;else if(_ instanceof Int32Array)M=o.INT;else if(_ instanceof Int8Array)M=o.BYTE;else if(_ instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:x,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,g,_){const v=g.array,m=g.updateRanges;if(o.bindBuffer(_,d),m.length===0)o.bufferSubData(_,0,v);else{m.sort((M,R)=>M.start-R.start);let x=0;for(let M=1;M<m.length;M++){const R=m[x],D=m[M];D.start<=R.start+R.count+1?R.count=Math.max(R.count,D.start+D.count-R.start):(++x,m[x]=D)}m.length=x+1;for(let M=0,R=m.length;M<R;M++){const D=m[M];o.bufferSubData(_,D.start*v.BYTES_PER_ELEMENT,v,D.start,D.count)}g.clearUpdateRanges()}g.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=n.get(d);g&&(o.deleteBuffer(g.buffer),n.delete(d))}function h(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=n.get(d);(!v||v.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const _=n.get(d);if(_===void 0)n.set(d,a(d,g));else if(_.version<d.version){if(_.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(_.buffer,d,g),_.version=d.version}}return{get:u,remove:f,update:h}}var BE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,FE=`#ifdef USE_ALPHAHASH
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
#endif`,HE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,GE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,VE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,XE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qE=`#ifdef USE_AOMAP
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
#endif`,YE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kE=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,WE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,KE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,QE=`#ifdef USE_IRIDESCENCE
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
#endif`,JE=`#ifdef USE_BUMPMAP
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
#endif`,$E=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,aT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sT=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,oT=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,lT=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,uT=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,cT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pT="gl_FragColor = linearToOutputTexel( gl_FragColor );",mT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_T=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vT=`#ifdef USE_ENVMAP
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
#endif`,ST=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,MT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ET=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,TT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bT=`#ifdef USE_GRADIENTMAP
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
}`,AT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,RT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,CT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wT=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,DT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,UT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,NT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,LT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,OT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,PT=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,IT=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,BT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,FT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,HT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,GT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,YT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,WT=`#if defined( USE_POINTS_UV )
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
#endif`,jT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ZT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,KT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,QT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,JT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$T=`#ifdef USE_MORPHTARGETS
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
#endif`,tb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ib=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sb=`#ifdef USE_NORMALMAP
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
#endif`,ob=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ub=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,db=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_b=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,xb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,yb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Mb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Eb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tb=`#ifdef USE_SKINNING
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
#endif`,bb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ab=`#ifdef USE_SKINNING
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
#endif`,Rb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Db=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ub=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Nb=`#ifdef USE_TRANSMISSION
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
#endif`,Lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ib=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bb=`uniform sampler2D t2D;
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
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xb=`#include <common>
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
}`,qb=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yb=`#define DISTANCE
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
}`,kb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zb=`uniform float scale;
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
}`,Kb=`uniform vec3 diffuse;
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
}`,Qb=`#include <common>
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
}`,Jb=`uniform vec3 diffuse;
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
}`,$b=`#define LAMBERT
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
}`,tA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,eA=`#define MATCAP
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
}`,nA=`#define MATCAP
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
}`,iA=`#define NORMAL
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
}`,aA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rA=`#define PHONG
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
}`,sA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,oA=`#define STANDARD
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
}`,lA=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,uA=`#define TOON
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
}`,cA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,fA=`uniform float size;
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
}`,hA=`uniform vec3 diffuse;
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
}`,dA=`#include <common>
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
}`,pA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,mA=`uniform float rotation;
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
}`,gA=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:BE,alphahash_pars_fragment:FE,alphamap_fragment:HE,alphamap_pars_fragment:GE,alphatest_fragment:VE,alphatest_pars_fragment:XE,aomap_fragment:qE,aomap_pars_fragment:YE,batching_pars_vertex:kE,batching_vertex:WE,begin_vertex:jE,beginnormal_vertex:ZE,bsdfs:KE,iridescence_fragment:QE,bumpmap_pars_fragment:JE,clipping_planes_fragment:$E,clipping_planes_pars_fragment:tT,clipping_planes_pars_vertex:eT,clipping_planes_vertex:nT,color_fragment:iT,color_pars_fragment:aT,color_pars_vertex:rT,color_vertex:sT,common:oT,cube_uv_reflection_fragment:lT,defaultnormal_vertex:uT,displacementmap_pars_vertex:cT,displacementmap_vertex:fT,emissivemap_fragment:hT,emissivemap_pars_fragment:dT,colorspace_fragment:pT,colorspace_pars_fragment:mT,envmap_fragment:gT,envmap_common_pars_fragment:_T,envmap_pars_fragment:vT,envmap_pars_vertex:ST,envmap_physical_pars_fragment:DT,envmap_vertex:xT,fog_vertex:yT,fog_pars_vertex:MT,fog_fragment:ET,fog_pars_fragment:TT,gradientmap_pars_fragment:bT,lightmap_pars_fragment:AT,lights_lambert_fragment:RT,lights_lambert_pars_fragment:CT,lights_pars_begin:wT,lights_toon_fragment:UT,lights_toon_pars_fragment:NT,lights_phong_fragment:LT,lights_phong_pars_fragment:OT,lights_physical_fragment:zT,lights_physical_pars_fragment:PT,lights_fragment_begin:IT,lights_fragment_maps:BT,lights_fragment_end:FT,logdepthbuf_fragment:HT,logdepthbuf_pars_fragment:GT,logdepthbuf_pars_vertex:VT,logdepthbuf_vertex:XT,map_fragment:qT,map_pars_fragment:YT,map_particle_fragment:kT,map_particle_pars_fragment:WT,metalnessmap_fragment:jT,metalnessmap_pars_fragment:ZT,morphinstance_vertex:KT,morphcolor_vertex:QT,morphnormal_vertex:JT,morphtarget_pars_vertex:$T,morphtarget_vertex:tb,normal_fragment_begin:eb,normal_fragment_maps:nb,normal_pars_fragment:ib,normal_pars_vertex:ab,normal_vertex:rb,normalmap_pars_fragment:sb,clearcoat_normal_fragment_begin:ob,clearcoat_normal_fragment_maps:lb,clearcoat_pars_fragment:ub,iridescence_pars_fragment:cb,opaque_fragment:fb,packing:hb,premultiplied_alpha_fragment:db,project_vertex:pb,dithering_fragment:mb,dithering_pars_fragment:gb,roughnessmap_fragment:_b,roughnessmap_pars_fragment:vb,shadowmap_pars_fragment:Sb,shadowmap_pars_vertex:xb,shadowmap_vertex:yb,shadowmask_pars_fragment:Mb,skinbase_vertex:Eb,skinning_pars_vertex:Tb,skinning_vertex:bb,skinnormal_vertex:Ab,specularmap_fragment:Rb,specularmap_pars_fragment:Cb,tonemapping_fragment:wb,tonemapping_pars_fragment:Db,transmission_fragment:Ub,transmission_pars_fragment:Nb,uv_pars_fragment:Lb,uv_pars_vertex:Ob,uv_vertex:zb,worldpos_vertex:Pb,background_vert:Ib,background_frag:Bb,backgroundCube_vert:Fb,backgroundCube_frag:Hb,cube_vert:Gb,cube_frag:Vb,depth_vert:Xb,depth_frag:qb,distanceRGBA_vert:Yb,distanceRGBA_frag:kb,equirect_vert:Wb,equirect_frag:jb,linedashed_vert:Zb,linedashed_frag:Kb,meshbasic_vert:Qb,meshbasic_frag:Jb,meshlambert_vert:$b,meshlambert_frag:tA,meshmatcap_vert:eA,meshmatcap_frag:nA,meshnormal_vert:iA,meshnormal_frag:aA,meshphong_vert:rA,meshphong_frag:sA,meshphysical_vert:oA,meshphysical_frag:lA,meshtoon_vert:uA,meshtoon_frag:cA,points_vert:fA,points_frag:hA,shadow_vert:dA,shadow_frag:pA,sprite_vert:mA,sprite_frag:gA},Nt={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Vi={basic:{uniforms:Hn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Hn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Hn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Hn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Hn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Hn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Hn([Nt.points,Nt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Hn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Hn([Nt.common,Nt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Hn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Hn([Nt.sprite,Nt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:Hn([Nt.common,Nt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:Hn([Nt.lights,Nt.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Vi.physical={uniforms:Hn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const ec={r:0,b:0,g:0},Pr=new Wi,_A=new en;function vA(o,n,a,s,u,f,h){const d=new Ne(0);let g=f===!0?0:1,_,v,m=null,x=0,M=null;function R(L){let w=L.isScene===!0?L.background:null;return w&&w.isTexture&&(w=(L.backgroundBlurriness>0?a:n).get(w)),w}function D(L){let w=!1;const q=R(L);q===null?S(d,g):q&&q.isColor&&(S(q,1),w=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?s.buffers.color.setClear(0,0,0,1,h):I==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||w)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(L,w){const q=R(w);q&&(q.isCubeTexture||q.mapping===dc)?(v===void 0&&(v=new qi(new hl(1,1,1),new or({name:"BackgroundCubeMaterial",uniforms:io(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(I,P,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(v)),Pr.copy(w.backgroundRotation),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,q.isCubeTexture&&q.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),v.material.uniforms.envMap.value=q,v.material.uniforms.flipEnvMap.value=q.isCubeTexture&&q.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(_A.makeRotationFromEuler(Pr)),v.material.toneMapped=we.getTransfer(q.colorSpace)!==Fe,(m!==q||x!==q.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=q,x=q.version,M=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):q&&q.isTexture&&(_===void 0&&(_=new qi(new pc(2,2),new or({name:"BackgroundMaterial",uniforms:io(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(_)),_.material.uniforms.t2D.value=q,_.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,_.material.toneMapped=we.getTransfer(q.colorSpace)!==Fe,q.matrixAutoUpdate===!0&&q.updateMatrix(),_.material.uniforms.uvTransform.value.copy(q.matrix),(m!==q||x!==q.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,m=q,x=q.version,M=o.toneMapping),_.layers.enableAll(),L.unshift(_,_.geometry,_.material,0,0,null))}function S(L,w){L.getRGB(ec,oS(o)),s.buffers.color.setClear(ec.r,ec.g,ec.b,w,h)}function O(){v!==void 0&&(v.geometry.dispose(),v.material.dispose()),_!==void 0&&(_.geometry.dispose(),_.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(L,w=1){d.set(L),g=w,S(d,g)},getClearAlpha:function(){return g},setClearAlpha:function(L){g=L,S(d,g)},render:D,addToRenderList:y,dispose:O}}function SA(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=x(null);let f=u,h=!1;function d(A,H,ot,st,gt){let ht=!1;const W=m(st,ot,H);f!==W&&(f=W,_(f.object)),ht=M(A,st,ot,gt),ht&&R(A,st,ot,gt),gt!==null&&n.update(gt,o.ELEMENT_ARRAY_BUFFER),(ht||h)&&(h=!1,w(A,H,ot,st),gt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(gt).buffer))}function g(){return o.createVertexArray()}function _(A){return o.bindVertexArray(A)}function v(A){return o.deleteVertexArray(A)}function m(A,H,ot){const st=ot.wireframe===!0;let gt=s[A.id];gt===void 0&&(gt={},s[A.id]=gt);let ht=gt[H.id];ht===void 0&&(ht={},gt[H.id]=ht);let W=ht[st];return W===void 0&&(W=x(g()),ht[st]=W),W}function x(A){const H=[],ot=[],st=[];for(let gt=0;gt<a;gt++)H[gt]=0,ot[gt]=0,st[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:ot,attributeDivisors:st,object:A,attributes:{},index:null}}function M(A,H,ot,st){const gt=f.attributes,ht=H.attributes;let W=0;const at=ot.getAttributes();for(const Q in at)if(at[Q].location>=0){const xt=gt[Q];let Gt=ht[Q];if(Gt===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(Gt=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(Gt=A.instanceColor)),xt===void 0||xt.attribute!==Gt||Gt&&xt.data!==Gt.data)return!0;W++}return f.attributesNum!==W||f.index!==st}function R(A,H,ot,st){const gt={},ht=H.attributes;let W=0;const at=ot.getAttributes();for(const Q in at)if(at[Q].location>=0){let xt=ht[Q];xt===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(xt=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(xt=A.instanceColor));const Gt={};Gt.attribute=xt,xt&&xt.data&&(Gt.data=xt.data),gt[Q]=Gt,W++}f.attributes=gt,f.attributesNum=W,f.index=st}function D(){const A=f.newAttributes;for(let H=0,ot=A.length;H<ot;H++)A[H]=0}function y(A){S(A,0)}function S(A,H){const ot=f.newAttributes,st=f.enabledAttributes,gt=f.attributeDivisors;ot[A]=1,st[A]===0&&(o.enableVertexAttribArray(A),st[A]=1),gt[A]!==H&&(o.vertexAttribDivisor(A,H),gt[A]=H)}function O(){const A=f.newAttributes,H=f.enabledAttributes;for(let ot=0,st=H.length;ot<st;ot++)H[ot]!==A[ot]&&(o.disableVertexAttribArray(ot),H[ot]=0)}function L(A,H,ot,st,gt,ht,W){W===!0?o.vertexAttribIPointer(A,H,ot,gt,ht):o.vertexAttribPointer(A,H,ot,st,gt,ht)}function w(A,H,ot,st){D();const gt=st.attributes,ht=ot.getAttributes(),W=H.defaultAttributeValues;for(const at in ht){const Q=ht[at];if(Q.location>=0){let St=gt[at];if(St===void 0&&(at==="instanceMatrix"&&A.instanceMatrix&&(St=A.instanceMatrix),at==="instanceColor"&&A.instanceColor&&(St=A.instanceColor)),St!==void 0){const xt=St.normalized,Gt=St.itemSize,te=n.get(St);if(te===void 0)continue;const ye=te.buffer,C=te.type,Z=te.bytesPerElement,pt=C===o.INT||C===o.UNSIGNED_INT||St.gpuType===mp;if(St.isInterleavedBufferAttribute){const ut=St.data,bt=ut.stride,Ut=St.offset;if(ut.isInstancedInterleavedBuffer){for(let Bt=0;Bt<Q.locationSize;Bt++)S(Q.location+Bt,ut.meshPerAttribute);A.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Bt=0;Bt<Q.locationSize;Bt++)y(Q.location+Bt);o.bindBuffer(o.ARRAY_BUFFER,ye);for(let Bt=0;Bt<Q.locationSize;Bt++)L(Q.location+Bt,Gt/Q.locationSize,C,xt,bt*Z,(Ut+Gt/Q.locationSize*Bt)*Z,pt)}else{if(St.isInstancedBufferAttribute){for(let ut=0;ut<Q.locationSize;ut++)S(Q.location+ut,St.meshPerAttribute);A.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let ut=0;ut<Q.locationSize;ut++)y(Q.location+ut);o.bindBuffer(o.ARRAY_BUFFER,ye);for(let ut=0;ut<Q.locationSize;ut++)L(Q.location+ut,Gt/Q.locationSize,C,xt,Gt*Z,Gt/Q.locationSize*ut*Z,pt)}}else if(W!==void 0){const xt=W[at];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(Q.location,xt);break;case 3:o.vertexAttrib3fv(Q.location,xt);break;case 4:o.vertexAttrib4fv(Q.location,xt);break;default:o.vertexAttrib1fv(Q.location,xt)}}}}O()}function q(){B();for(const A in s){const H=s[A];for(const ot in H){const st=H[ot];for(const gt in st)v(st[gt].object),delete st[gt];delete H[ot]}delete s[A]}}function I(A){if(s[A.id]===void 0)return;const H=s[A.id];for(const ot in H){const st=H[ot];for(const gt in st)v(st[gt].object),delete st[gt];delete H[ot]}delete s[A.id]}function P(A){for(const H in s){const ot=s[H];if(ot[A.id]===void 0)continue;const st=ot[A.id];for(const gt in st)v(st[gt].object),delete st[gt];delete ot[A.id]}}function B(){U(),h=!0,f!==u&&(f=u,_(f.object))}function U(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:B,resetDefaultState:U,dispose:q,releaseStatesOfGeometry:I,releaseStatesOfProgram:P,initAttributes:D,enableAttribute:y,disableUnusedAttributes:O}}function xA(o,n,a){let s;function u(_){s=_}function f(_,v){o.drawArrays(s,_,v),a.update(v,s,1)}function h(_,v,m){m!==0&&(o.drawArraysInstanced(s,_,v,m),a.update(v,s,m))}function d(_,v,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,_,0,v,0,m);let M=0;for(let R=0;R<m;R++)M+=v[R];a.update(M,s,1)}function g(_,v,m,x){if(m===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let R=0;R<_.length;R++)h(_[R],v[R],x[R]);else{M.multiDrawArraysInstancedWEBGL(s,_,0,v,0,x,0,m);let R=0;for(let D=0;D<m;D++)R+=v[D]*x[D];a.update(R,s,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=g}function yA(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const P=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(P){return!(P!==Ri&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const B=P===ol&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(P!==Ma&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Sa&&!B)}function g(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=a.precision!==void 0?a.precision:"highp";const v=g(_);v!==_&&(console.warn("THREE.WebGLRenderer:",_,"not supported, using",v,"instead."),_=v);const m=a.logarithmicDepthBuffer===!0,x=a.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),q=R>0,I=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:h,textureTypeReadable:d,precision:_,logarithmicDepthBuffer:m,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:R,maxTextureSize:D,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:O,maxVaryings:L,maxFragmentUniforms:w,vertexTextures:q,maxSamples:I}}function MA(o){const n=this;let a=null,s=0,u=!1,f=!1;const h=new Br,d=new ue,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const M=m.length!==0||x||s!==0||u;return u=x,s=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,x){a=v(m,x,0)},this.setState=function(m,x,M){const R=m.clippingPlanes,D=m.clipIntersection,y=m.clipShadows,S=o.get(m);if(!u||R===null||R.length===0||f&&!y)f?v(null):_();else{const O=f?0:s,L=O*4;let w=S.clippingState||null;g.value=w,w=v(R,x,L,M);for(let q=0;q!==L;++q)w[q]=a[q];S.clippingState=w,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=O}};function _(){g.value!==a&&(g.value=a,g.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function v(m,x,M,R){const D=m!==null?m.length:0;let y=null;if(D!==0){if(y=g.value,R!==!0||y===null){const S=M+D*4,O=x.matrixWorldInverse;d.getNormalMatrix(O),(y===null||y.length<S)&&(y=new Float32Array(S));for(let L=0,w=M;L!==D;++L,w+=4)h.copy(m[L]).applyMatrix4(O,d),h.normal.toArray(y,w),y[w+3]=h.constant}g.value=y,g.needsUpdate=!0}return n.numPlanes=D,n.numIntersection=0,y}}function EA(o){let n=new WeakMap;function a(h,d){return d===zd?h.mapping=Js:d===Pd&&(h.mapping=$s),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===zd||d===Pd)if(n.has(h)){const g=n.get(h).texture;return a(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const _=new TE(g.height);return _.fromEquirectangularTexture(o,h),n.set(h,_),h.addEventListener("dispose",u),a(_.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const g=n.get(d);g!==void 0&&(n.delete(d),g.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const Ws=4,p0=[.125,.215,.35,.446,.526,.582],Gr=20,Sd=new hS,m0=new Ne;let xd=null,yd=0,Md=0,Ed=!1;const Fr=(1+Math.sqrt(5))/2,Ys=1/Fr,g0=[new it(-Fr,Ys,0),new it(Fr,Ys,0),new it(-Ys,0,Fr),new it(Ys,0,Fr),new it(0,Fr,-Ys),new it(0,Fr,Ys),new it(-1,1,-1),new it(1,1,-1),new it(-1,1,1),new it(1,1,1)];class _0{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100){xd=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(n,s,u,f),a>0&&this._blur(f,0,0,a),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=x0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(xd,yd,Md),this._renderer.xr.enabled=Ed,n.scissorTest=!1,nc(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===Js||n.mapping===$s?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),xd=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),Ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:Xi,minFilter:Xi,generateMipmaps:!1,type:ol,format:Ri,colorSpace:no,depthBuffer:!1},u=v0(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=v0(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=TA(f)),this._blurMaterial=bA(f,n,a)}return u}_compileMaterial(n){const a=new qi(this._lodPlanes[0],n);this._renderer.compile(a,Sd)}_sceneToCubeUV(n,a,s,u){const d=new gi(90,1,a,s),g=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],v=this._renderer,m=v.autoClear,x=v.toneMapping;v.getClearColor(m0),v.toneMapping=rr,v.autoClear=!1;const M=new aS({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),R=new qi(new hl,M);let D=!1;const y=n.background;y?y.isColor&&(M.color.copy(y),n.background=null,D=!0):(M.color.copy(m0),D=!0);for(let S=0;S<6;S++){const O=S%3;O===0?(d.up.set(0,g[S],0),d.lookAt(_[S],0,0)):O===1?(d.up.set(0,0,g[S]),d.lookAt(0,_[S],0)):(d.up.set(0,g[S],0),d.lookAt(0,0,_[S]));const L=this._cubeSize;nc(u,O*L,S>2?L:0,L,L),v.setRenderTarget(u),D&&v.render(R,d),v.render(n,d)}R.geometry.dispose(),R.material.dispose(),v.toneMapping=x,v.autoClear=m,n.background=y}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===Js||n.mapping===$s;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=x0()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=S0());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new qi(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=n;const g=this._cubeSize;nc(a,0,0,3*g,2*g),s.setRenderTarget(a),s.render(h,Sd)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=g0[(u-f-1)%g0.length];this._blur(n,f-1,f,h,d)}a.autoClear=s}_blur(n,a,s,u,f){const h=this._pingPongRenderTarget;this._halfBlur(n,h,a,s,u,"latitudinal",f),this._halfBlur(h,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,h,d){const g=this._renderer,_=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new qi(this._lodPlanes[u],_),x=_.uniforms,M=this._sizeLods[s]-1,R=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Gr-1),D=f/R,y=isFinite(f)?1+Math.floor(v*D):Gr;y>Gr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Gr}`);const S=[];let O=0;for(let P=0;P<Gr;++P){const B=P/D,U=Math.exp(-B*B/2);S.push(U),P===0?O+=U:P<y&&(O+=2*U)}for(let P=0;P<S.length;P++)S[P]=S[P]/O;x.envMap.value=n.texture,x.samples.value=y,x.weights.value=S,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:L}=this;x.dTheta.value=R,x.mipInt.value=L-s;const w=this._sizeLods[u],q=3*w*(u>L-Ws?u-L+Ws:0),I=4*(this._cubeSize-w);nc(a,q,I,3*w,2*w),g.setRenderTarget(a),g.render(m,Sd)}}function TA(o){const n=[],a=[],s=[];let u=o;const f=o-Ws+1+p0.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);a.push(d);let g=1/d;h>o-Ws?g=p0[h-o+Ws-1]:h===0&&(g=0),s.push(g);const _=1/(d-2),v=-_,m=1+_,x=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,R=6,D=3,y=2,S=1,O=new Float32Array(D*R*M),L=new Float32Array(y*R*M),w=new Float32Array(S*R*M);for(let I=0;I<M;I++){const P=I%3*2/3-1,B=I>2?0:-1,U=[P,B,0,P+2/3,B,0,P+2/3,B+1,0,P,B,0,P+2/3,B+1,0,P,B+1,0];O.set(U,D*R*I),L.set(x,y*R*I);const A=[I,I,I,I,I,I];w.set(A,S*R*I)}const q=new lr;q.setAttribute("position",new Yi(O,D)),q.setAttribute("uv",new Yi(L,y)),q.setAttribute("faceIndex",new Yi(w,S)),n.push(q),u>Ws&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function v0(o,n,a){const s=new Yr(o,n,a);return s.texture.mapping=dc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function nc(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function bA(o,n,a){const s=new Float32Array(Gr),u=new it(0,1,0);return new or({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:bp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function S0(){return new or({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function x0(){return new or({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function bp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function AA(o){let n=new WeakMap,a=null;function s(d){if(d&&d.isTexture){const g=d.mapping,_=g===zd||g===Pd,v=g===Js||g===$s;if(_||v){let m=n.get(d);const x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return a===null&&(a=new _0(o)),m=_?a.fromEquirectangular(d,m):a.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return _&&M&&M.height>0||v&&M&&u(M)?(a===null&&(a=new _0(o)),m=_?a.fromEquirectangular(d):a.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function u(d){let g=0;const _=6;for(let v=0;v<_;v++)d[v]!==void 0&&g++;return g===_}function f(d){const g=d.target;g.removeEventListener("dispose",f);const _=n.get(g);_!==void 0&&(n.delete(g),_.dispose())}function h(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:h}}function RA(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&ks("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function CA(o,n,a,s){const u={},f=new WeakMap;function h(m){const x=m.target;x.index!==null&&n.remove(x.index);for(const R in x.attributes)n.remove(x.attributes[R]);x.removeEventListener("dispose",h),delete u[x.id];const M=f.get(x);M&&(n.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function d(m,x){return u[x.id]===!0||(x.addEventListener("dispose",h),u[x.id]=!0,a.memory.geometries++),x}function g(m){const x=m.attributes;for(const M in x)n.update(x[M],o.ARRAY_BUFFER)}function _(m){const x=[],M=m.index,R=m.attributes.position;let D=0;if(M!==null){const O=M.array;D=M.version;for(let L=0,w=O.length;L<w;L+=3){const q=O[L+0],I=O[L+1],P=O[L+2];x.push(q,I,I,P,P,q)}}else if(R!==void 0){const O=R.array;D=R.version;for(let L=0,w=O.length/3-1;L<w;L+=3){const q=L+0,I=L+1,P=L+2;x.push(q,I,I,P,P,q)}}else return;const y=new($0(x)?sS:rS)(x,1);y.version=D;const S=f.get(m);S&&n.remove(S),f.set(m,y)}function v(m){const x=f.get(m);if(x){const M=m.index;M!==null&&x.version<M.version&&_(m)}else _(m);return f.get(m)}return{get:d,update:g,getWireframeAttribute:v}}function wA(o,n,a){let s;function u(x){s=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function g(x,M){o.drawElements(s,M,f,x*h),a.update(M,s,1)}function _(x,M,R){R!==0&&(o.drawElementsInstanced(s,M,f,x*h,R),a.update(M,s,R))}function v(x,M,R){if(R===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,R);let y=0;for(let S=0;S<R;S++)y+=M[S];a.update(y,s,1)}function m(x,M,R,D){if(R===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<x.length;S++)_(x[S]/h,M[S],D[S]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,D,0,R);let S=0;for(let O=0;O<R;O++)S+=M[O]*D[O];a.update(S,s,1)}}this.setMode=u,this.setIndex=d,this.render=g,this.renderInstances=_,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function DA(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(a.calls++,h){case o.TRIANGLES:a.triangles+=d*(f/3);break;case o.LINES:a.lines+=d*(f/2);break;case o.LINE_STRIP:a.lines+=d*(f-1);break;case o.LINE_LOOP:a.lines+=d*f;break;case o.POINTS:a.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function UA(o,n,a){const s=new WeakMap,u=new tn;function f(h,d,g){const _=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let x=s.get(d);if(x===void 0||x.count!==m){let A=function(){B.dispose(),s.delete(d),d.removeEventListener("dispose",A)};var M=A;x!==void 0&&x.texture.dispose();const R=d.morphAttributes.position!==void 0,D=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],O=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let w=0;R===!0&&(w=1),D===!0&&(w=2),y===!0&&(w=3);let q=d.attributes.position.count*w,I=1;q>n.maxTextureSize&&(I=Math.ceil(q/n.maxTextureSize),q=n.maxTextureSize);const P=new Float32Array(q*I*4*m),B=new eS(P,q,I,m);B.type=Sa,B.needsUpdate=!0;const U=w*4;for(let H=0;H<m;H++){const ot=S[H],st=O[H],gt=L[H],ht=q*I*4*H;for(let W=0;W<ot.count;W++){const at=W*U;R===!0&&(u.fromBufferAttribute(ot,W),P[ht+at+0]=u.x,P[ht+at+1]=u.y,P[ht+at+2]=u.z,P[ht+at+3]=0),D===!0&&(u.fromBufferAttribute(st,W),P[ht+at+4]=u.x,P[ht+at+5]=u.y,P[ht+at+6]=u.z,P[ht+at+7]=0),y===!0&&(u.fromBufferAttribute(gt,W),P[ht+at+8]=u.x,P[ht+at+9]=u.y,P[ht+at+10]=u.z,P[ht+at+11]=gt.itemSize===4?u.w:1)}}x={count:m,texture:B,size:new Re(q,I)},s.set(d,x),d.addEventListener("dispose",A)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",h.morphTexture,a);else{let R=0;for(let y=0;y<_.length;y++)R+=_[y];const D=d.morphTargetsRelative?1:1-R;g.getUniforms().setValue(o,"morphTargetBaseInfluence",D),g.getUniforms().setValue(o,"morphTargetInfluences",_)}g.getUniforms().setValue(o,"morphTargetsTexture",x.texture,a),g.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function NA(o,n,a,s){let u=new WeakMap;function f(g){const _=s.render.frame,v=g.geometry,m=n.get(g,v);if(u.get(m)!==_&&(n.update(m),u.set(m,_)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),u.get(g)!==_&&(a.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&a.update(g.instanceColor,o.ARRAY_BUFFER),u.set(g,_))),g.isSkinnedMesh){const x=g.skeleton;u.get(x)!==_&&(x.update(),u.set(x,_))}return m}function h(){u=new WeakMap}function d(g){const _=g.target;_.removeEventListener("dispose",d),a.remove(_.instanceMatrix),_.instanceColor!==null&&a.remove(_.instanceColor)}return{update:f,dispose:h}}const pS=new jn,y0=new cS(1,1),mS=new eS,gS=new oE,_S=new uS,M0=[],E0=[],T0=new Float32Array(16),b0=new Float32Array(9),A0=new Float32Array(4);function ro(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=M0[u];if(f===void 0&&(f=new Float32Array(u),M0[u]=f),n!==0){s.toArray(f,0);for(let h=1,d=0;h!==n;++h)d+=a,o[h].toArray(f,d)}return f}function dn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function pn(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function mc(o,n){let a=E0[n];a===void 0&&(a=new Int32Array(n),E0[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function LA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function OA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(dn(a,n))return;o.uniform2fv(this.addr,n),pn(a,n)}}function zA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(dn(a,n))return;o.uniform3fv(this.addr,n),pn(a,n)}}function PA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(dn(a,n))return;o.uniform4fv(this.addr,n),pn(a,n)}}function IA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(dn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),pn(a,n)}else{if(dn(a,s))return;A0.set(s),o.uniformMatrix2fv(this.addr,!1,A0),pn(a,s)}}function BA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(dn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),pn(a,n)}else{if(dn(a,s))return;b0.set(s),o.uniformMatrix3fv(this.addr,!1,b0),pn(a,s)}}function FA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(dn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),pn(a,n)}else{if(dn(a,s))return;T0.set(s),o.uniformMatrix4fv(this.addr,!1,T0),pn(a,s)}}function HA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function GA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(dn(a,n))return;o.uniform2iv(this.addr,n),pn(a,n)}}function VA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(dn(a,n))return;o.uniform3iv(this.addr,n),pn(a,n)}}function XA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(dn(a,n))return;o.uniform4iv(this.addr,n),pn(a,n)}}function qA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function YA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(dn(a,n))return;o.uniform2uiv(this.addr,n),pn(a,n)}}function kA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(dn(a,n))return;o.uniform3uiv(this.addr,n),pn(a,n)}}function WA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(dn(a,n))return;o.uniform4uiv(this.addr,n),pn(a,n)}}function jA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(y0.compareFunction=J0,f=y0):f=pS,a.setTexture2D(n||f,u)}function ZA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||gS,u)}function KA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||_S,u)}function QA(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||mS,u)}function JA(o){switch(o){case 5126:return LA;case 35664:return OA;case 35665:return zA;case 35666:return PA;case 35674:return IA;case 35675:return BA;case 35676:return FA;case 5124:case 35670:return HA;case 35667:case 35671:return GA;case 35668:case 35672:return VA;case 35669:case 35673:return XA;case 5125:return qA;case 36294:return YA;case 36295:return kA;case 36296:return WA;case 35678:case 36198:case 36298:case 36306:case 35682:return jA;case 35679:case 36299:case 36307:return ZA;case 35680:case 36300:case 36308:case 36293:return KA;case 36289:case 36303:case 36311:case 36292:return QA}}function $A(o,n){o.uniform1fv(this.addr,n)}function t1(o,n){const a=ro(n,this.size,2);o.uniform2fv(this.addr,a)}function e1(o,n){const a=ro(n,this.size,3);o.uniform3fv(this.addr,a)}function n1(o,n){const a=ro(n,this.size,4);o.uniform4fv(this.addr,a)}function i1(o,n){const a=ro(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function a1(o,n){const a=ro(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function r1(o,n){const a=ro(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function s1(o,n){o.uniform1iv(this.addr,n)}function o1(o,n){o.uniform2iv(this.addr,n)}function l1(o,n){o.uniform3iv(this.addr,n)}function u1(o,n){o.uniform4iv(this.addr,n)}function c1(o,n){o.uniform1uiv(this.addr,n)}function f1(o,n){o.uniform2uiv(this.addr,n)}function h1(o,n){o.uniform3uiv(this.addr,n)}function d1(o,n){o.uniform4uiv(this.addr,n)}function p1(o,n,a){const s=this.cache,u=n.length,f=mc(a,u);dn(s,f)||(o.uniform1iv(this.addr,f),pn(s,f));for(let h=0;h!==u;++h)a.setTexture2D(n[h]||pS,f[h])}function m1(o,n,a){const s=this.cache,u=n.length,f=mc(a,u);dn(s,f)||(o.uniform1iv(this.addr,f),pn(s,f));for(let h=0;h!==u;++h)a.setTexture3D(n[h]||gS,f[h])}function g1(o,n,a){const s=this.cache,u=n.length,f=mc(a,u);dn(s,f)||(o.uniform1iv(this.addr,f),pn(s,f));for(let h=0;h!==u;++h)a.setTextureCube(n[h]||_S,f[h])}function _1(o,n,a){const s=this.cache,u=n.length,f=mc(a,u);dn(s,f)||(o.uniform1iv(this.addr,f),pn(s,f));for(let h=0;h!==u;++h)a.setTexture2DArray(n[h]||mS,f[h])}function v1(o){switch(o){case 5126:return $A;case 35664:return t1;case 35665:return e1;case 35666:return n1;case 35674:return i1;case 35675:return a1;case 35676:return r1;case 5124:case 35670:return s1;case 35667:case 35671:return o1;case 35668:case 35672:return l1;case 35669:case 35673:return u1;case 5125:return c1;case 36294:return f1;case 36295:return h1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return _1}}class S1{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=JA(a.type)}}class x1{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=v1(a.type)}}class y1{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(n,a[d.id],s)}}}const Td=/(\w+)(\])?(\[|\.)?/g;function R0(o,n){o.seq.push(n),o.map[n.id]=n}function M1(o,n,a){const s=o.name,u=s.length;for(Td.lastIndex=0;;){const f=Td.exec(s),h=Td.lastIndex;let d=f[1];const g=f[2]==="]",_=f[3];if(g&&(d=d|0),_===void 0||_==="["&&h+2===u){R0(a,_===void 0?new S1(d,o,n):new x1(d,o,n));break}else{let m=a.map[d];m===void 0&&(m=new y1(d),R0(a,m)),a=m}}}class uc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),h=n.getUniformLocation(a,f.name);M1(f,h,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,h=a.length;f!==h;++f){const d=a[f],g=s[d.id];g.needsUpdate!==!1&&d.setValue(n,g.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const h=n[u];h.id in a&&s.push(h)}return s}}function C0(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const E1=37297;let T1=0;function b1(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let h=u;h<f;h++){const d=h+1;s.push(`${d===n?">":" "} ${d}: ${a[h]}`)}return s.join(`
`)}const w0=new ue;function A1(o){we._getMatrix(w0,we.workingColorSpace,o);const n=`mat3( ${w0.elements.map(a=>a.toFixed(4))} )`;switch(we.getTransfer(o)){case cc:return[n,"LinearTransferOETF"];case Fe:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function D0(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),u=o.getShaderInfoLog(n).trim();if(s&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const h=parseInt(f[1]);return a.toUpperCase()+`

`+u+`

`+b1(o.getShaderSource(n),h)}else return u}function R1(o,n){const a=A1(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function C1(o,n){let a;switch(n){case LM:a="Linear";break;case OM:a="Reinhard";break;case zM:a="Cineon";break;case PM:a="ACESFilmic";break;case BM:a="AgX";break;case FM:a="Neutral";break;case IM:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const ic=new it;function w1(){we.getLuminanceCoefficients(ic);const o=ic.x.toFixed(4),n=ic.y.toFixed(4),a=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D1(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rl).join(`
`)}function U1(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function N1(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),a[h]={type:f.type,location:o.getAttribLocation(n,h),locationSize:d}}return a}function rl(o){return o!==""}function U0(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function N0(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const L1=/^[ \t]*#include +<([\w\d./]+)>/gm;function hp(o){return o.replace(L1,z1)}const O1=new Map;function z1(o,n){let a=ce[n];if(a===void 0){const s=O1.get(n);if(s!==void 0)a=ce[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return hp(a)}const P1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L0(o){return o.replace(P1,I1)}function I1(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function O0(o){let n=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?n+=`
#define HIGH_PRECISION`:o.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function B1(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===B0?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===hM?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===_a&&(n="SHADOWMAP_TYPE_VSM"),n}function F1(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Js:case $s:n="ENVMAP_TYPE_CUBE";break;case dc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function H1(o){let n="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case $s:n="ENVMAP_MODE_REFRACTION";break}return n}function G1(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case F0:n="ENVMAP_BLENDING_MULTIPLY";break;case UM:n="ENVMAP_BLENDING_MIX";break;case NM:n="ENVMAP_BLENDING_ADD";break}return n}function V1(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function X1(o,n,a,s){const u=o.getContext(),f=a.defines;let h=a.vertexShader,d=a.fragmentShader;const g=B1(a),_=F1(a),v=H1(a),m=G1(a),x=V1(a),M=D1(a),R=U1(f),D=u.createProgram();let y,S,O=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,R].filter(rl).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,R].filter(rl).join(`
`),S.length>0&&(S+=`
`)):(y=[O0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,R,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+g:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rl).join(`
`),S=[O0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,R,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+_:"",a.envMap?"#define "+v:"",a.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+g:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==rr?"#define TONE_MAPPING":"",a.toneMapping!==rr?ce.tonemapping_pars_fragment:"",a.toneMapping!==rr?C1("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,R1("linearToOutputTexel",a.outputColorSpace),w1(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(rl).join(`
`)),h=hp(h),h=U0(h,a),h=N0(h,a),d=hp(d),d=U0(d,a),d=N0(d,a),h=L0(h),d=L0(d),a.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",a.glslVersion===Wv?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===Wv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const L=O+y+h,w=O+S+d,q=C0(u,u.VERTEX_SHADER,L),I=C0(u,u.FRAGMENT_SHADER,w);u.attachShader(D,q),u.attachShader(D,I),a.index0AttributeName!==void 0?u.bindAttribLocation(D,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(D,0,"position"),u.linkProgram(D);function P(H){if(o.debug.checkShaderErrors){const ot=u.getProgramInfoLog(D).trim(),st=u.getShaderInfoLog(q).trim(),gt=u.getShaderInfoLog(I).trim();let ht=!0,W=!0;if(u.getProgramParameter(D,u.LINK_STATUS)===!1)if(ht=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,D,q,I);else{const at=D0(u,q,"vertex"),Q=D0(u,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(D,u.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+ot+`
`+at+`
`+Q)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(st===""||gt==="")&&(W=!1);W&&(H.diagnostics={runnable:ht,programLog:ot,vertexShader:{log:st,prefix:y},fragmentShader:{log:gt,prefix:S}})}u.deleteShader(q),u.deleteShader(I),B=new uc(u,D),U=N1(u,D)}let B;this.getUniforms=function(){return B===void 0&&P(this),B};let U;this.getAttributes=function(){return U===void 0&&P(this),U};let A=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=u.getProgramParameter(D,E1)),A},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(D),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=T1++,this.cacheKey=n,this.usedTimes=1,this.program=D,this.vertexShader=q,this.fragmentShader=I,this}let q1=0;class Y1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(n);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new k1(n),a.set(n,s)),s}}class k1{constructor(n){this.id=q1++,this.code=n,this.usedTimes=0}}function W1(o,n,a,s,u,f,h){const d=new nS,g=new Y1,_=new Set,v=[],m=u.logarithmicDepthBuffer,x=u.vertexTextures;let M=u.precision;const R={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function D(U){return _.add(U),U===0?"uv":`uv${U}`}function y(U,A,H,ot,st){const gt=ot.fog,ht=st.geometry,W=U.isMeshStandardMaterial?ot.environment:null,at=(U.isMeshStandardMaterial?a:n).get(U.envMap||W),Q=at&&at.mapping===dc?at.image.height:null,St=R[U.type];U.precision!==null&&(M=u.getMaxPrecision(U.precision),M!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",M,"instead."));const xt=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Gt=xt!==void 0?xt.length:0;let te=0;ht.morphAttributes.position!==void 0&&(te=1),ht.morphAttributes.normal!==void 0&&(te=2),ht.morphAttributes.color!==void 0&&(te=3);let ye,C,Z,pt;if(St){const Me=Vi[St];ye=Me.vertexShader,C=Me.fragmentShader}else ye=U.vertexShader,C=U.fragmentShader,g.update(U),Z=g.getVertexShaderID(U),pt=g.getFragmentShaderID(U);const ut=o.getRenderTarget(),bt=o.state.buffers.depth.getReversed(),Ut=st.isInstancedMesh===!0,Bt=st.isBatchedMesh===!0,Et=!!U.map,Rt=!!U.matcap,De=!!at,G=!!U.aoMap,cn=!!U.lightMap,ie=!!U.bumpMap,Zt=!!U.normalMap,Ct=!!U.displacementMap,_e=!!U.emissiveMap,qt=!!U.metalnessMap,N=!!U.roughnessMap,T=U.anisotropy>0,tt=U.clearcoat>0,mt=U.dispersion>0,vt=U.iridescence>0,dt=U.sheen>0,Yt=U.transmission>0,Lt=T&&!!U.anisotropyMap,Pt=tt&&!!U.clearcoatMap,de=tt&&!!U.clearcoatNormalMap,Mt=tt&&!!U.clearcoatRoughnessMap,Vt=vt&&!!U.iridescenceMap,Kt=vt&&!!U.iridescenceThicknessMap,$t=dt&&!!U.sheenColorMap,Ht=dt&&!!U.sheenRoughnessMap,he=!!U.specularMap,se=!!U.specularColorMap,Ie=!!U.specularIntensityMap,V=Yt&&!!U.transmissionMap,Ot=Yt&&!!U.thicknessMap,lt=!!U.gradientMap,_t=!!U.alphaMap,zt=U.alphaTest>0,It=!!U.alphaHash,ae=!!U.extensions;let je=rr;U.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(je=o.toneMapping);const mn={shaderID:St,shaderType:U.type,shaderName:U.name,vertexShader:ye,fragmentShader:C,defines:U.defines,customVertexShaderID:Z,customFragmentShaderID:pt,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:M,batching:Bt,batchingColor:Bt&&st._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&st.instanceColor!==null,instancingMorph:Ut&&st.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ut===null?o.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:no,alphaToCoverage:!!U.alphaToCoverage,map:Et,matcap:Rt,envMap:De,envMapMode:De&&at.mapping,envMapCubeUVHeight:Q,aoMap:G,lightMap:cn,bumpMap:ie,normalMap:Zt,displacementMap:x&&Ct,emissiveMap:_e,normalMapObjectSpace:Zt&&U.normalMapType===XM,normalMapTangentSpace:Zt&&U.normalMapType===Q0,metalnessMap:qt,roughnessMap:N,anisotropy:T,anisotropyMap:Lt,clearcoat:tt,clearcoatMap:Pt,clearcoatNormalMap:de,clearcoatRoughnessMap:Mt,dispersion:mt,iridescence:vt,iridescenceMap:Vt,iridescenceThicknessMap:Kt,sheen:dt,sheenColorMap:$t,sheenRoughnessMap:Ht,specularMap:he,specularColorMap:se,specularIntensityMap:Ie,transmission:Yt,transmissionMap:V,thicknessMap:Ot,gradientMap:lt,opaque:U.transparent===!1&&U.blending===js&&U.alphaToCoverage===!1,alphaMap:_t,alphaTest:zt,alphaHash:It,combine:U.combine,mapUv:Et&&D(U.map.channel),aoMapUv:G&&D(U.aoMap.channel),lightMapUv:cn&&D(U.lightMap.channel),bumpMapUv:ie&&D(U.bumpMap.channel),normalMapUv:Zt&&D(U.normalMap.channel),displacementMapUv:Ct&&D(U.displacementMap.channel),emissiveMapUv:_e&&D(U.emissiveMap.channel),metalnessMapUv:qt&&D(U.metalnessMap.channel),roughnessMapUv:N&&D(U.roughnessMap.channel),anisotropyMapUv:Lt&&D(U.anisotropyMap.channel),clearcoatMapUv:Pt&&D(U.clearcoatMap.channel),clearcoatNormalMapUv:de&&D(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&D(U.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&D(U.iridescenceMap.channel),iridescenceThicknessMapUv:Kt&&D(U.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&D(U.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&D(U.sheenRoughnessMap.channel),specularMapUv:he&&D(U.specularMap.channel),specularColorMapUv:se&&D(U.specularColorMap.channel),specularIntensityMapUv:Ie&&D(U.specularIntensityMap.channel),transmissionMapUv:V&&D(U.transmissionMap.channel),thicknessMapUv:Ot&&D(U.thicknessMap.channel),alphaMapUv:_t&&D(U.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(Zt||T),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!ht.attributes.uv&&(Et||_t),fog:!!gt,useFog:U.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:bt,skinning:st.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:Gt,morphTextureStride:te,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:je,decodeVideoTexture:Et&&U.map.isVideoTexture===!0&&we.getTransfer(U.map.colorSpace)===Fe,decodeVideoTextureEmissive:_e&&U.emissiveMap.isVideoTexture===!0&&we.getTransfer(U.emissiveMap.colorSpace)===Fe,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===va,flipSided:U.side===Wn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:ae&&U.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&U.extensions.multiDraw===!0||Bt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return mn.vertexUv1s=_.has(1),mn.vertexUv2s=_.has(2),mn.vertexUv3s=_.has(3),_.clear(),mn}function S(U){const A=[];if(U.shaderID?A.push(U.shaderID):(A.push(U.customVertexShaderID),A.push(U.customFragmentShaderID)),U.defines!==void 0)for(const H in U.defines)A.push(H),A.push(U.defines[H]);return U.isRawShaderMaterial===!1&&(O(A,U),L(A,U),A.push(o.outputColorSpace)),A.push(U.customProgramCacheKey),A.join()}function O(U,A){U.push(A.precision),U.push(A.outputColorSpace),U.push(A.envMapMode),U.push(A.envMapCubeUVHeight),U.push(A.mapUv),U.push(A.alphaMapUv),U.push(A.lightMapUv),U.push(A.aoMapUv),U.push(A.bumpMapUv),U.push(A.normalMapUv),U.push(A.displacementMapUv),U.push(A.emissiveMapUv),U.push(A.metalnessMapUv),U.push(A.roughnessMapUv),U.push(A.anisotropyMapUv),U.push(A.clearcoatMapUv),U.push(A.clearcoatNormalMapUv),U.push(A.clearcoatRoughnessMapUv),U.push(A.iridescenceMapUv),U.push(A.iridescenceThicknessMapUv),U.push(A.sheenColorMapUv),U.push(A.sheenRoughnessMapUv),U.push(A.specularMapUv),U.push(A.specularColorMapUv),U.push(A.specularIntensityMapUv),U.push(A.transmissionMapUv),U.push(A.thicknessMapUv),U.push(A.combine),U.push(A.fogExp2),U.push(A.sizeAttenuation),U.push(A.morphTargetsCount),U.push(A.morphAttributeCount),U.push(A.numDirLights),U.push(A.numPointLights),U.push(A.numSpotLights),U.push(A.numSpotLightMaps),U.push(A.numHemiLights),U.push(A.numRectAreaLights),U.push(A.numDirLightShadows),U.push(A.numPointLightShadows),U.push(A.numSpotLightShadows),U.push(A.numSpotLightShadowsWithMaps),U.push(A.numLightProbes),U.push(A.shadowMapType),U.push(A.toneMapping),U.push(A.numClippingPlanes),U.push(A.numClipIntersection),U.push(A.depthPacking)}function L(U,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),U.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reverseDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),U.push(d.mask)}function w(U){const A=R[U.type];let H;if(A){const ot=Vi[A];H=xE.clone(ot.uniforms)}else H=U.uniforms;return H}function q(U,A){let H;for(let ot=0,st=v.length;ot<st;ot++){const gt=v[ot];if(gt.cacheKey===A){H=gt,++H.usedTimes;break}}return H===void 0&&(H=new X1(o,A,U,f),v.push(H)),H}function I(U){if(--U.usedTimes===0){const A=v.indexOf(U);v[A]=v[v.length-1],v.pop(),U.destroy()}}function P(U){g.remove(U)}function B(){g.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:w,acquireProgram:q,releaseProgram:I,releaseShaderCache:P,programs:v,dispose:B}}function j1(){let o=new WeakMap;function n(h){return o.has(h)}function a(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function u(h,d,g){o.get(h)[d]=g}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function Z1(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function z0(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function P0(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function h(m,x,M,R,D,y){let S=o[n];return S===void 0?(S={id:m.id,object:m,geometry:x,material:M,groupOrder:R,renderOrder:m.renderOrder,z:D,group:y},o[n]=S):(S.id=m.id,S.object=m,S.geometry=x,S.material=M,S.groupOrder=R,S.renderOrder=m.renderOrder,S.z=D,S.group=y),n++,S}function d(m,x,M,R,D,y){const S=h(m,x,M,R,D,y);M.transmission>0?s.push(S):M.transparent===!0?u.push(S):a.push(S)}function g(m,x,M,R,D,y){const S=h(m,x,M,R,D,y);M.transmission>0?s.unshift(S):M.transparent===!0?u.unshift(S):a.unshift(S)}function _(m,x){a.length>1&&a.sort(m||Z1),s.length>1&&s.sort(x||z0),u.length>1&&u.sort(x||z0)}function v(){for(let m=n,x=o.length;m<x;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:d,unshift:g,finish:v,sort:_}}function K1(){let o=new WeakMap;function n(s,u){const f=o.get(s);let h;return f===void 0?(h=new P0,o.set(s,[h])):u>=f.length?(h=new P0,f.push(h)):h=f[u],h}function a(){o=new WeakMap}return{get:n,dispose:a}}function Q1(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new it,color:new Ne};break;case"SpotLight":a={position:new it,direction:new it,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new it,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":a={direction:new it,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":a={color:new Ne,position:new it,halfWidth:new it,halfHeight:new it};break}return o[n.id]=a,a}}}function J1(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let $1=0;function tR(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function eR(o){const n=new Q1,a=J1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)s.probe.push(new it);const u=new it,f=new en,h=new en;function d(_){let v=0,m=0,x=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let M=0,R=0,D=0,y=0,S=0,O=0,L=0,w=0,q=0,I=0,P=0;_.sort(tR);for(let U=0,A=_.length;U<A;U++){const H=_[U],ot=H.color,st=H.intensity,gt=H.distance,ht=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)v+=ot.r*st,m+=ot.g*st,x+=ot.b*st;else if(H.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(H.sh.coefficients[W],st);P++}else if(H.isDirectionalLight){const W=n.get(H);if(W.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const at=H.shadow,Q=a.get(H);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,s.directionalShadow[M]=Q,s.directionalShadowMap[M]=ht,s.directionalShadowMatrix[M]=H.shadow.matrix,O++}s.directional[M]=W,M++}else if(H.isSpotLight){const W=n.get(H);W.position.setFromMatrixPosition(H.matrixWorld),W.color.copy(ot).multiplyScalar(st),W.distance=gt,W.coneCos=Math.cos(H.angle),W.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),W.decay=H.decay,s.spot[D]=W;const at=H.shadow;if(H.map&&(s.spotLightMap[q]=H.map,q++,at.updateMatrices(H),H.castShadow&&I++),s.spotLightMatrix[D]=at.matrix,H.castShadow){const Q=a.get(H);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,s.spotShadow[D]=Q,s.spotShadowMap[D]=ht,w++}D++}else if(H.isRectAreaLight){const W=n.get(H);W.color.copy(ot).multiplyScalar(st),W.halfWidth.set(H.width*.5,0,0),W.halfHeight.set(0,H.height*.5,0),s.rectArea[y]=W,y++}else if(H.isPointLight){const W=n.get(H);if(W.color.copy(H.color).multiplyScalar(H.intensity),W.distance=H.distance,W.decay=H.decay,H.castShadow){const at=H.shadow,Q=a.get(H);Q.shadowIntensity=at.intensity,Q.shadowBias=at.bias,Q.shadowNormalBias=at.normalBias,Q.shadowRadius=at.radius,Q.shadowMapSize=at.mapSize,Q.shadowCameraNear=at.camera.near,Q.shadowCameraFar=at.camera.far,s.pointShadow[R]=Q,s.pointShadowMap[R]=ht,s.pointShadowMatrix[R]=H.shadow.matrix,L++}s.point[R]=W,R++}else if(H.isHemisphereLight){const W=n.get(H);W.skyColor.copy(H.color).multiplyScalar(st),W.groundColor.copy(H.groundColor).multiplyScalar(st),s.hemi[S]=W,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Nt.LTC_FLOAT_1,s.rectAreaLTC2=Nt.LTC_FLOAT_2):(s.rectAreaLTC1=Nt.LTC_HALF_1,s.rectAreaLTC2=Nt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=x;const B=s.hash;(B.directionalLength!==M||B.pointLength!==R||B.spotLength!==D||B.rectAreaLength!==y||B.hemiLength!==S||B.numDirectionalShadows!==O||B.numPointShadows!==L||B.numSpotShadows!==w||B.numSpotMaps!==q||B.numLightProbes!==P)&&(s.directional.length=M,s.spot.length=D,s.rectArea.length=y,s.point.length=R,s.hemi.length=S,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=O,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=w+q-I,s.spotLightMap.length=q,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=P,B.directionalLength=M,B.pointLength=R,B.spotLength=D,B.rectAreaLength=y,B.hemiLength=S,B.numDirectionalShadows=O,B.numPointShadows=L,B.numSpotShadows=w,B.numSpotMaps=q,B.numLightProbes=P,s.version=$1++)}function g(_,v){let m=0,x=0,M=0,R=0,D=0;const y=v.matrixWorldInverse;for(let S=0,O=_.length;S<O;S++){const L=_[S];if(L.isDirectionalLight){const w=s.directional[m];w.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(u),w.direction.transformDirection(y),m++}else if(L.isSpotLight){const w=s.spot[M];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(y),w.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(u),w.direction.transformDirection(y),M++}else if(L.isRectAreaLight){const w=s.rectArea[R];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(y),h.identity(),f.copy(L.matrixWorld),f.premultiply(y),h.extractRotation(f),w.halfWidth.set(L.width*.5,0,0),w.halfHeight.set(0,L.height*.5,0),w.halfWidth.applyMatrix4(h),w.halfHeight.applyMatrix4(h),R++}else if(L.isPointLight){const w=s.point[x];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(y),x++}else if(L.isHemisphereLight){const w=s.hemi[D];w.direction.setFromMatrixPosition(L.matrixWorld),w.direction.transformDirection(y),D++}}}return{setup:d,setupView:g,state:s}}function I0(o){const n=new eR(o),a=[],s=[];function u(v){_.camera=v,a.length=0,s.length=0}function f(v){a.push(v)}function h(v){s.push(v)}function d(){n.setup(a)}function g(v){n.setupView(a,v)}const _={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:_,setupLights:d,setupLightsView:g,pushLight:f,pushShadow:h}}function nR(o){let n=new WeakMap;function a(u,f=0){const h=n.get(u);let d;return h===void 0?(d=new I0(o),n.set(u,[d])):f>=h.length?(d=new I0(o),h.push(d)):d=h[f],d}function s(){n=new WeakMap}return{get:a,dispose:s}}const iR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function rR(o,n,a){let s=new Mp;const u=new Re,f=new Re,h=new tn,d=new wE({depthPacking:VM}),g=new DE,_={},v=a.maxTextureSize,m={[sr]:Wn,[Wn]:sr,[va]:va},x=new or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:iR,fragmentShader:aR}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const R=new lr;R.setAttribute("position",new Yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new qi(R,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=B0;let S=this.type;this.render=function(I,P,B){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||I.length===0)return;const U=o.getRenderTarget(),A=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),ot=o.state;ot.setBlending(ar),ot.buffers.color.setClear(1,1,1,1),ot.buffers.depth.setTest(!0),ot.setScissorTest(!1);const st=S!==_a&&this.type===_a,gt=S===_a&&this.type!==_a;for(let ht=0,W=I.length;ht<W;ht++){const at=I[ht],Q=at.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;u.copy(Q.mapSize);const St=Q.getFrameExtents();if(u.multiply(St),f.copy(Q.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/St.x),u.x=f.x*St.x,Q.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/St.y),u.y=f.y*St.y,Q.mapSize.y=f.y)),Q.map===null||st===!0||gt===!0){const Gt=this.type!==_a?{minFilter:Ci,magFilter:Ci}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Yr(u.x,u.y,Gt),Q.map.texture.name=at.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const xt=Q.getViewportCount();for(let Gt=0;Gt<xt;Gt++){const te=Q.getViewport(Gt);h.set(f.x*te.x,f.y*te.y,f.x*te.z,f.y*te.w),ot.viewport(h),Q.updateMatrices(at,Gt),s=Q.getFrustum(),w(P,B,Q.camera,at,this.type)}Q.isPointLightShadow!==!0&&this.type===_a&&O(Q,B),Q.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(U,A,H)};function O(I,P){const B=n.update(D);x.defines.VSM_SAMPLES!==I.blurSamples&&(x.defines.VSM_SAMPLES=I.blurSamples,M.defines.VSM_SAMPLES=I.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Yr(u.x,u.y)),x.uniforms.shadow_pass.value=I.map.texture,x.uniforms.resolution.value=I.mapSize,x.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(P,null,B,x,D,null),M.uniforms.shadow_pass.value=I.mapPass.texture,M.uniforms.resolution.value=I.mapSize,M.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(P,null,B,M,D,null)}function L(I,P,B,U){let A=null;const H=B.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(H!==void 0)A=H;else if(A=B.isPointLight===!0?g:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const ot=A.uuid,st=P.uuid;let gt=_[ot];gt===void 0&&(gt={},_[ot]=gt);let ht=gt[st];ht===void 0&&(ht=A.clone(),gt[st]=ht,P.addEventListener("dispose",q)),A=ht}if(A.visible=P.visible,A.wireframe=P.wireframe,U===_a?A.side=P.shadowSide!==null?P.shadowSide:P.side:A.side=P.shadowSide!==null?P.shadowSide:m[P.side],A.alphaMap=P.alphaMap,A.alphaTest=P.alphaTest,A.map=P.map,A.clipShadows=P.clipShadows,A.clippingPlanes=P.clippingPlanes,A.clipIntersection=P.clipIntersection,A.displacementMap=P.displacementMap,A.displacementScale=P.displacementScale,A.displacementBias=P.displacementBias,A.wireframeLinewidth=P.wireframeLinewidth,A.linewidth=P.linewidth,B.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const ot=o.properties.get(A);ot.light=B}return A}function w(I,P,B,U,A){if(I.visible===!1)return;if(I.layers.test(P.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&A===_a)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,I.matrixWorld);const st=n.update(I),gt=I.material;if(Array.isArray(gt)){const ht=st.groups;for(let W=0,at=ht.length;W<at;W++){const Q=ht[W],St=gt[Q.materialIndex];if(St&&St.visible){const xt=L(I,St,U,A);I.onBeforeShadow(o,I,P,B,st,xt,Q),o.renderBufferDirect(B,null,st,xt,I,Q),I.onAfterShadow(o,I,P,B,st,xt,Q)}}}else if(gt.visible){const ht=L(I,gt,U,A);I.onBeforeShadow(o,I,P,B,st,ht,null),o.renderBufferDirect(B,null,st,ht,I,null),I.onAfterShadow(o,I,P,B,st,ht,null)}}const ot=I.children;for(let st=0,gt=ot.length;st<gt;st++)w(ot[st],P,B,U,A)}function q(I){I.target.removeEventListener("dispose",q);for(const B in _){const U=_[B],A=I.target.uuid;A in U&&(U[A].dispose(),delete U[A])}}}const sR={[Cd]:wd,[Dd]:Ld,[Ud]:Od,[Qs]:Nd,[wd]:Cd,[Ld]:Dd,[Od]:Ud,[Nd]:Qs};function oR(o,n){function a(){let V=!1;const Ot=new tn;let lt=null;const _t=new tn(0,0,0,0);return{setMask:function(zt){lt!==zt&&!V&&(o.colorMask(zt,zt,zt,zt),lt=zt)},setLocked:function(zt){V=zt},setClear:function(zt,It,ae,je,mn){mn===!0&&(zt*=je,It*=je,ae*=je),Ot.set(zt,It,ae,je),_t.equals(Ot)===!1&&(o.clearColor(zt,It,ae,je),_t.copy(Ot))},reset:function(){V=!1,lt=null,_t.set(-1,0,0,0)}}}function s(){let V=!1,Ot=!1,lt=null,_t=null,zt=null;return{setReversed:function(It){if(Ot!==It){const ae=n.get("EXT_clip_control");Ot?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT);const je=zt;zt=null,this.setClear(je)}Ot=It},getReversed:function(){return Ot},setTest:function(It){It?ut(o.DEPTH_TEST):bt(o.DEPTH_TEST)},setMask:function(It){lt!==It&&!V&&(o.depthMask(It),lt=It)},setFunc:function(It){if(Ot&&(It=sR[It]),_t!==It){switch(It){case Cd:o.depthFunc(o.NEVER);break;case wd:o.depthFunc(o.ALWAYS);break;case Dd:o.depthFunc(o.LESS);break;case Qs:o.depthFunc(o.LEQUAL);break;case Ud:o.depthFunc(o.EQUAL);break;case Nd:o.depthFunc(o.GEQUAL);break;case Ld:o.depthFunc(o.GREATER);break;case Od:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}_t=It}},setLocked:function(It){V=It},setClear:function(It){zt!==It&&(Ot&&(It=1-It),o.clearDepth(It),zt=It)},reset:function(){V=!1,lt=null,_t=null,zt=null,Ot=!1}}}function u(){let V=!1,Ot=null,lt=null,_t=null,zt=null,It=null,ae=null,je=null,mn=null;return{setTest:function(Me){V||(Me?ut(o.STENCIL_TEST):bt(o.STENCIL_TEST))},setMask:function(Me){Ot!==Me&&!V&&(o.stencilMask(Me),Ot=Me)},setFunc:function(Me,ke,gn){(lt!==Me||_t!==ke||zt!==gn)&&(o.stencilFunc(Me,ke,gn),lt=Me,_t=ke,zt=gn)},setOp:function(Me,ke,gn){(It!==Me||ae!==ke||je!==gn)&&(o.stencilOp(Me,ke,gn),It=Me,ae=ke,je=gn)},setLocked:function(Me){V=Me},setClear:function(Me){mn!==Me&&(o.clearStencil(Me),mn=Me)},reset:function(){V=!1,Ot=null,lt=null,_t=null,zt=null,It=null,ae=null,je=null,mn=null}}}const f=new a,h=new s,d=new u,g=new WeakMap,_=new WeakMap;let v={},m={},x=new WeakMap,M=[],R=null,D=!1,y=null,S=null,O=null,L=null,w=null,q=null,I=null,P=new Ne(0,0,0),B=0,U=!1,A=null,H=null,ot=null,st=null,gt=null;const ht=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,at=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Q)[1]),W=at>=1):Q.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),W=at>=2);let St=null,xt={};const Gt=o.getParameter(o.SCISSOR_BOX),te=o.getParameter(o.VIEWPORT),ye=new tn().fromArray(Gt),C=new tn().fromArray(te);function Z(V,Ot,lt,_t){const zt=new Uint8Array(4),It=o.createTexture();o.bindTexture(V,It),o.texParameteri(V,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(V,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ae=0;ae<lt;ae++)V===o.TEXTURE_3D||V===o.TEXTURE_2D_ARRAY?o.texImage3D(Ot,0,o.RGBA,1,1,_t,0,o.RGBA,o.UNSIGNED_BYTE,zt):o.texImage2D(Ot+ae,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,zt);return It}const pt={};pt[o.TEXTURE_2D]=Z(o.TEXTURE_2D,o.TEXTURE_2D,1),pt[o.TEXTURE_CUBE_MAP]=Z(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[o.TEXTURE_2D_ARRAY]=Z(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),pt[o.TEXTURE_3D]=Z(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ut(o.DEPTH_TEST),h.setFunc(Qs),ie(!1),Zt(Gv),ut(o.CULL_FACE),G(ar);function ut(V){v[V]!==!0&&(o.enable(V),v[V]=!0)}function bt(V){v[V]!==!1&&(o.disable(V),v[V]=!1)}function Ut(V,Ot){return m[V]!==Ot?(o.bindFramebuffer(V,Ot),m[V]=Ot,V===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Ot),V===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Ot),!0):!1}function Bt(V,Ot){let lt=M,_t=!1;if(V){lt=x.get(Ot),lt===void 0&&(lt=[],x.set(Ot,lt));const zt=V.textures;if(lt.length!==zt.length||lt[0]!==o.COLOR_ATTACHMENT0){for(let It=0,ae=zt.length;It<ae;It++)lt[It]=o.COLOR_ATTACHMENT0+It;lt.length=zt.length,_t=!0}}else lt[0]!==o.BACK&&(lt[0]=o.BACK,_t=!0);_t&&o.drawBuffers(lt)}function Et(V){return R!==V?(o.useProgram(V),R=V,!0):!1}const Rt={[Hr]:o.FUNC_ADD,[pM]:o.FUNC_SUBTRACT,[mM]:o.FUNC_REVERSE_SUBTRACT};Rt[gM]=o.MIN,Rt[_M]=o.MAX;const De={[vM]:o.ZERO,[SM]:o.ONE,[xM]:o.SRC_COLOR,[Ad]:o.SRC_ALPHA,[AM]:o.SRC_ALPHA_SATURATE,[TM]:o.DST_COLOR,[MM]:o.DST_ALPHA,[yM]:o.ONE_MINUS_SRC_COLOR,[Rd]:o.ONE_MINUS_SRC_ALPHA,[bM]:o.ONE_MINUS_DST_COLOR,[EM]:o.ONE_MINUS_DST_ALPHA,[RM]:o.CONSTANT_COLOR,[CM]:o.ONE_MINUS_CONSTANT_COLOR,[wM]:o.CONSTANT_ALPHA,[DM]:o.ONE_MINUS_CONSTANT_ALPHA};function G(V,Ot,lt,_t,zt,It,ae,je,mn,Me){if(V===ar){D===!0&&(bt(o.BLEND),D=!1);return}if(D===!1&&(ut(o.BLEND),D=!0),V!==dM){if(V!==y||Me!==U){if((S!==Hr||w!==Hr)&&(o.blendEquation(o.FUNC_ADD),S=Hr,w=Hr),Me)switch(V){case js:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Vv:o.blendFunc(o.ONE,o.ONE);break;case Xv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case qv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case js:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Vv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Xv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case qv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}O=null,L=null,q=null,I=null,P.set(0,0,0),B=0,y=V,U=Me}return}zt=zt||Ot,It=It||lt,ae=ae||_t,(Ot!==S||zt!==w)&&(o.blendEquationSeparate(Rt[Ot],Rt[zt]),S=Ot,w=zt),(lt!==O||_t!==L||It!==q||ae!==I)&&(o.blendFuncSeparate(De[lt],De[_t],De[It],De[ae]),O=lt,L=_t,q=It,I=ae),(je.equals(P)===!1||mn!==B)&&(o.blendColor(je.r,je.g,je.b,mn),P.copy(je),B=mn),y=V,U=!1}function cn(V,Ot){V.side===va?bt(o.CULL_FACE):ut(o.CULL_FACE);let lt=V.side===Wn;Ot&&(lt=!lt),ie(lt),V.blending===js&&V.transparent===!1?G(ar):G(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),h.setFunc(V.depthFunc),h.setTest(V.depthTest),h.setMask(V.depthWrite),f.setMask(V.colorWrite);const _t=V.stencilWrite;d.setTest(_t),_t&&(d.setMask(V.stencilWriteMask),d.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),d.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),_e(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ut(o.SAMPLE_ALPHA_TO_COVERAGE):bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ie(V){A!==V&&(V?o.frontFace(o.CW):o.frontFace(o.CCW),A=V)}function Zt(V){V!==cM?(ut(o.CULL_FACE),V!==H&&(V===Gv?o.cullFace(o.BACK):V===fM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):bt(o.CULL_FACE),H=V}function Ct(V){V!==ot&&(W&&o.lineWidth(V),ot=V)}function _e(V,Ot,lt){V?(ut(o.POLYGON_OFFSET_FILL),(st!==Ot||gt!==lt)&&(o.polygonOffset(Ot,lt),st=Ot,gt=lt)):bt(o.POLYGON_OFFSET_FILL)}function qt(V){V?ut(o.SCISSOR_TEST):bt(o.SCISSOR_TEST)}function N(V){V===void 0&&(V=o.TEXTURE0+ht-1),St!==V&&(o.activeTexture(V),St=V)}function T(V,Ot,lt){lt===void 0&&(St===null?lt=o.TEXTURE0+ht-1:lt=St);let _t=xt[lt];_t===void 0&&(_t={type:void 0,texture:void 0},xt[lt]=_t),(_t.type!==V||_t.texture!==Ot)&&(St!==lt&&(o.activeTexture(lt),St=lt),o.bindTexture(V,Ot||pt[V]),_t.type=V,_t.texture=Ot)}function tt(){const V=xt[St];V!==void 0&&V.type!==void 0&&(o.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function mt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function vt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{o.texSubImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Yt(){try{o.texSubImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Lt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function de(){try{o.texStorage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{o.texStorage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Vt(){try{o.texImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Kt(){try{o.texImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $t(V){ye.equals(V)===!1&&(o.scissor(V.x,V.y,V.z,V.w),ye.copy(V))}function Ht(V){C.equals(V)===!1&&(o.viewport(V.x,V.y,V.z,V.w),C.copy(V))}function he(V,Ot){let lt=_.get(Ot);lt===void 0&&(lt=new WeakMap,_.set(Ot,lt));let _t=lt.get(V);_t===void 0&&(_t=o.getUniformBlockIndex(Ot,V.name),lt.set(V,_t))}function se(V,Ot){const _t=_.get(Ot).get(V);g.get(Ot)!==_t&&(o.uniformBlockBinding(Ot,_t,V.__bindingPointIndex),g.set(Ot,_t))}function Ie(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},St=null,xt={},m={},x=new WeakMap,M=[],R=null,D=!1,y=null,S=null,O=null,L=null,w=null,q=null,I=null,P=new Ne(0,0,0),B=0,U=!1,A=null,H=null,ot=null,st=null,gt=null,ye.set(0,0,o.canvas.width,o.canvas.height),C.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ut,disable:bt,bindFramebuffer:Ut,drawBuffers:Bt,useProgram:Et,setBlending:G,setMaterial:cn,setFlipSided:ie,setCullFace:Zt,setLineWidth:Ct,setPolygonOffset:_e,setScissorTest:qt,activeTexture:N,bindTexture:T,unbindTexture:tt,compressedTexImage2D:mt,compressedTexImage3D:vt,texImage2D:Vt,texImage3D:Kt,updateUBOMapping:he,uniformBlockBinding:se,texStorage2D:de,texStorage3D:Mt,texSubImage2D:dt,texSubImage3D:Yt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Pt,scissor:$t,viewport:Ht,reset:Ie}}function lR(o,n,a,s,u,f,h){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new Re,v=new WeakMap;let m;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function R(N,T){return M?new OffscreenCanvas(N,T):hc("canvas")}function D(N,T,tt){let mt=1;const vt=qt(N);if((vt.width>tt||vt.height>tt)&&(mt=tt/Math.max(vt.width,vt.height)),mt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const dt=Math.floor(mt*vt.width),Yt=Math.floor(mt*vt.height);m===void 0&&(m=R(dt,Yt));const Lt=T?R(dt,Yt):m;return Lt.width=dt,Lt.height=Yt,Lt.getContext("2d").drawImage(N,0,0,dt,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+dt+"x"+Yt+")."),Lt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),N;return N}function y(N){return N.generateMipmaps}function S(N){o.generateMipmap(N)}function O(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(N,T,tt,mt,vt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let dt=T;if(T===o.RED&&(tt===o.FLOAT&&(dt=o.R32F),tt===o.HALF_FLOAT&&(dt=o.R16F),tt===o.UNSIGNED_BYTE&&(dt=o.R8)),T===o.RED_INTEGER&&(tt===o.UNSIGNED_BYTE&&(dt=o.R8UI),tt===o.UNSIGNED_SHORT&&(dt=o.R16UI),tt===o.UNSIGNED_INT&&(dt=o.R32UI),tt===o.BYTE&&(dt=o.R8I),tt===o.SHORT&&(dt=o.R16I),tt===o.INT&&(dt=o.R32I)),T===o.RG&&(tt===o.FLOAT&&(dt=o.RG32F),tt===o.HALF_FLOAT&&(dt=o.RG16F),tt===o.UNSIGNED_BYTE&&(dt=o.RG8)),T===o.RG_INTEGER&&(tt===o.UNSIGNED_BYTE&&(dt=o.RG8UI),tt===o.UNSIGNED_SHORT&&(dt=o.RG16UI),tt===o.UNSIGNED_INT&&(dt=o.RG32UI),tt===o.BYTE&&(dt=o.RG8I),tt===o.SHORT&&(dt=o.RG16I),tt===o.INT&&(dt=o.RG32I)),T===o.RGB_INTEGER&&(tt===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),tt===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),tt===o.UNSIGNED_INT&&(dt=o.RGB32UI),tt===o.BYTE&&(dt=o.RGB8I),tt===o.SHORT&&(dt=o.RGB16I),tt===o.INT&&(dt=o.RGB32I)),T===o.RGBA_INTEGER&&(tt===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),tt===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),tt===o.UNSIGNED_INT&&(dt=o.RGBA32UI),tt===o.BYTE&&(dt=o.RGBA8I),tt===o.SHORT&&(dt=o.RGBA16I),tt===o.INT&&(dt=o.RGBA32I)),T===o.RGB&&tt===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),T===o.RGBA){const Yt=vt?cc:we.getTransfer(mt);tt===o.FLOAT&&(dt=o.RGBA32F),tt===o.HALF_FLOAT&&(dt=o.RGBA16F),tt===o.UNSIGNED_BYTE&&(dt=Yt===Fe?o.SRGB8_ALPHA8:o.RGBA8),tt===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),tt===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&n.get("EXT_color_buffer_float"),dt}function w(N,T){let tt;return N?T===null||T===qr||T===to?tt=o.DEPTH24_STENCIL8:T===Sa?tt=o.DEPTH32F_STENCIL8:T===sl&&(tt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qr||T===to?tt=o.DEPTH_COMPONENT24:T===Sa?tt=o.DEPTH_COMPONENT32F:T===sl&&(tt=o.DEPTH_COMPONENT16),tt}function q(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ci&&N.minFilter!==Xi?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function I(N){const T=N.target;T.removeEventListener("dispose",I),B(T),T.isVideoTexture&&v.delete(T)}function P(N){const T=N.target;T.removeEventListener("dispose",P),A(T)}function B(N){const T=s.get(N);if(T.__webglInit===void 0)return;const tt=N.source,mt=x.get(tt);if(mt){const vt=mt[T.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&U(N),Object.keys(mt).length===0&&x.delete(tt)}s.remove(N)}function U(N){const T=s.get(N);o.deleteTexture(T.__webglTexture);const tt=N.source,mt=x.get(tt);delete mt[T.__cacheKey],h.memory.textures--}function A(N){const T=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(T.__webglFramebuffer[mt]))for(let vt=0;vt<T.__webglFramebuffer[mt].length;vt++)o.deleteFramebuffer(T.__webglFramebuffer[mt][vt]);else o.deleteFramebuffer(T.__webglFramebuffer[mt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[mt])}else{if(Array.isArray(T.__webglFramebuffer))for(let mt=0;mt<T.__webglFramebuffer.length;mt++)o.deleteFramebuffer(T.__webglFramebuffer[mt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let mt=0;mt<T.__webglColorRenderbuffer.length;mt++)T.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[mt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const tt=N.textures;for(let mt=0,vt=tt.length;mt<vt;mt++){const dt=s.get(tt[mt]);dt.__webglTexture&&(o.deleteTexture(dt.__webglTexture),h.memory.textures--),s.remove(tt[mt])}s.remove(N)}let H=0;function ot(){H=0}function st(){const N=H;return N>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+u.maxTextures),H+=1,N}function gt(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function ht(N,T){const tt=s.get(N);if(N.isVideoTexture&&Ct(N),N.isRenderTargetTexture===!1&&N.version>0&&tt.__version!==N.version){const mt=N.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{C(tt,N,T);return}}a.bindTexture(o.TEXTURE_2D,tt.__webglTexture,o.TEXTURE0+T)}function W(N,T){const tt=s.get(N);if(N.version>0&&tt.__version!==N.version){C(tt,N,T);return}a.bindTexture(o.TEXTURE_2D_ARRAY,tt.__webglTexture,o.TEXTURE0+T)}function at(N,T){const tt=s.get(N);if(N.version>0&&tt.__version!==N.version){C(tt,N,T);return}a.bindTexture(o.TEXTURE_3D,tt.__webglTexture,o.TEXTURE0+T)}function Q(N,T){const tt=s.get(N);if(N.version>0&&tt.__version!==N.version){Z(tt,N,T);return}a.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture,o.TEXTURE0+T)}const St={[Id]:o.REPEAT,[Vr]:o.CLAMP_TO_EDGE,[Bd]:o.MIRRORED_REPEAT},xt={[Ci]:o.NEAREST,[HM]:o.NEAREST_MIPMAP_NEAREST,[Pu]:o.NEAREST_MIPMAP_LINEAR,[Xi]:o.LINEAR,[Zh]:o.LINEAR_MIPMAP_NEAREST,[Xr]:o.LINEAR_MIPMAP_LINEAR},Gt={[qM]:o.NEVER,[KM]:o.ALWAYS,[YM]:o.LESS,[J0]:o.LEQUAL,[kM]:o.EQUAL,[ZM]:o.GEQUAL,[WM]:o.GREATER,[jM]:o.NOTEQUAL};function te(N,T){if(T.type===Sa&&n.has("OES_texture_float_linear")===!1&&(T.magFilter===Xi||T.magFilter===Zh||T.magFilter===Pu||T.magFilter===Xr||T.minFilter===Xi||T.minFilter===Zh||T.minFilter===Pu||T.minFilter===Xr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,St[T.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,St[T.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,St[T.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,xt[T.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,xt[T.minFilter]),T.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,Gt[T.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ci||T.minFilter!==Pu&&T.minFilter!==Xr||T.type===Sa&&n.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const tt=n.get("EXT_texture_filter_anisotropic");o.texParameterf(N,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function ye(N,T){let tt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",I));const mt=T.source;let vt=x.get(mt);vt===void 0&&(vt={},x.set(mt,vt));const dt=gt(T);if(dt!==N.__cacheKey){vt[dt]===void 0&&(vt[dt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,tt=!0),vt[dt].usedTimes++;const Yt=vt[N.__cacheKey];Yt!==void 0&&(vt[N.__cacheKey].usedTimes--,Yt.usedTimes===0&&U(T)),N.__cacheKey=dt,N.__webglTexture=vt[dt].texture}return tt}function C(N,T,tt){let mt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=o.TEXTURE_3D);const vt=ye(N,T),dt=T.source;a.bindTexture(mt,N.__webglTexture,o.TEXTURE0+tt);const Yt=s.get(dt);if(dt.version!==Yt.__version||vt===!0){a.activeTexture(o.TEXTURE0+tt);const Lt=we.getPrimaries(we.workingColorSpace),Pt=T.colorSpace===ir?null:we.getPrimaries(T.colorSpace),de=T.colorSpace===ir||Lt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Mt=D(T.image,!1,u.maxTextureSize);Mt=_e(T,Mt);const Vt=f.convert(T.format,T.colorSpace),Kt=f.convert(T.type);let $t=L(T.internalFormat,Vt,Kt,T.colorSpace,T.isVideoTexture);te(mt,T);let Ht;const he=T.mipmaps,se=T.isVideoTexture!==!0,Ie=Yt.__version===void 0||vt===!0,V=dt.dataReady,Ot=q(T,Mt);if(T.isDepthTexture)$t=w(T.format===eo,T.type),Ie&&(se?a.texStorage2D(o.TEXTURE_2D,1,$t,Mt.width,Mt.height):a.texImage2D(o.TEXTURE_2D,0,$t,Mt.width,Mt.height,0,Vt,Kt,null));else if(T.isDataTexture)if(he.length>0){se&&Ie&&a.texStorage2D(o.TEXTURE_2D,Ot,$t,he[0].width,he[0].height);for(let lt=0,_t=he.length;lt<_t;lt++)Ht=he[lt],se?V&&a.texSubImage2D(o.TEXTURE_2D,lt,0,0,Ht.width,Ht.height,Vt,Kt,Ht.data):a.texImage2D(o.TEXTURE_2D,lt,$t,Ht.width,Ht.height,0,Vt,Kt,Ht.data);T.generateMipmaps=!1}else se?(Ie&&a.texStorage2D(o.TEXTURE_2D,Ot,$t,Mt.width,Mt.height),V&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Vt,Kt,Mt.data)):a.texImage2D(o.TEXTURE_2D,0,$t,Mt.width,Mt.height,0,Vt,Kt,Mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){se&&Ie&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Ot,$t,he[0].width,he[0].height,Mt.depth);for(let lt=0,_t=he.length;lt<_t;lt++)if(Ht=he[lt],T.format!==Ri)if(Vt!==null)if(se){if(V)if(T.layerUpdates.size>0){const zt=d0(Ht.width,Ht.height,T.format,T.type);for(const It of T.layerUpdates){const ae=Ht.data.subarray(It*zt/Ht.data.BYTES_PER_ELEMENT,(It+1)*zt/Ht.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,It,Ht.width,Ht.height,1,Vt,ae)}T.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,0,Ht.width,Ht.height,Mt.depth,Vt,Ht.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,lt,$t,Ht.width,Ht.height,Mt.depth,0,Ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?V&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,lt,0,0,0,Ht.width,Ht.height,Mt.depth,Vt,Kt,Ht.data):a.texImage3D(o.TEXTURE_2D_ARRAY,lt,$t,Ht.width,Ht.height,Mt.depth,0,Vt,Kt,Ht.data)}else{se&&Ie&&a.texStorage2D(o.TEXTURE_2D,Ot,$t,he[0].width,he[0].height);for(let lt=0,_t=he.length;lt<_t;lt++)Ht=he[lt],T.format!==Ri?Vt!==null?se?V&&a.compressedTexSubImage2D(o.TEXTURE_2D,lt,0,0,Ht.width,Ht.height,Vt,Ht.data):a.compressedTexImage2D(o.TEXTURE_2D,lt,$t,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?V&&a.texSubImage2D(o.TEXTURE_2D,lt,0,0,Ht.width,Ht.height,Vt,Kt,Ht.data):a.texImage2D(o.TEXTURE_2D,lt,$t,Ht.width,Ht.height,0,Vt,Kt,Ht.data)}else if(T.isDataArrayTexture)if(se){if(Ie&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Ot,$t,Mt.width,Mt.height,Mt.depth),V)if(T.layerUpdates.size>0){const lt=d0(Mt.width,Mt.height,T.format,T.type);for(const _t of T.layerUpdates){const zt=Mt.data.subarray(_t*lt/Mt.data.BYTES_PER_ELEMENT,(_t+1)*lt/Mt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,Mt.width,Mt.height,1,Vt,Kt,zt)}T.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Vt,Kt,Mt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,$t,Mt.width,Mt.height,Mt.depth,0,Vt,Kt,Mt.data);else if(T.isData3DTexture)se?(Ie&&a.texStorage3D(o.TEXTURE_3D,Ot,$t,Mt.width,Mt.height,Mt.depth),V&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Vt,Kt,Mt.data)):a.texImage3D(o.TEXTURE_3D,0,$t,Mt.width,Mt.height,Mt.depth,0,Vt,Kt,Mt.data);else if(T.isFramebufferTexture){if(Ie)if(se)a.texStorage2D(o.TEXTURE_2D,Ot,$t,Mt.width,Mt.height);else{let lt=Mt.width,_t=Mt.height;for(let zt=0;zt<Ot;zt++)a.texImage2D(o.TEXTURE_2D,zt,$t,lt,_t,0,Vt,Kt,null),lt>>=1,_t>>=1}}else if(he.length>0){if(se&&Ie){const lt=qt(he[0]);a.texStorage2D(o.TEXTURE_2D,Ot,$t,lt.width,lt.height)}for(let lt=0,_t=he.length;lt<_t;lt++)Ht=he[lt],se?V&&a.texSubImage2D(o.TEXTURE_2D,lt,0,0,Vt,Kt,Ht):a.texImage2D(o.TEXTURE_2D,lt,$t,Vt,Kt,Ht);T.generateMipmaps=!1}else if(se){if(Ie){const lt=qt(Mt);a.texStorage2D(o.TEXTURE_2D,Ot,$t,lt.width,lt.height)}V&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Vt,Kt,Mt)}else a.texImage2D(o.TEXTURE_2D,0,$t,Vt,Kt,Mt);y(T)&&S(mt),Yt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Z(N,T,tt){if(T.image.length!==6)return;const mt=ye(N,T),vt=T.source;a.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+tt);const dt=s.get(vt);if(vt.version!==dt.__version||mt===!0){a.activeTexture(o.TEXTURE0+tt);const Yt=we.getPrimaries(we.workingColorSpace),Lt=T.colorSpace===ir?null:we.getPrimaries(T.colorSpace),Pt=T.colorSpace===ir||Yt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const de=T.isCompressedTexture||T.image[0].isCompressedTexture,Mt=T.image[0]&&T.image[0].isDataTexture,Vt=[];for(let _t=0;_t<6;_t++)!de&&!Mt?Vt[_t]=D(T.image[_t],!0,u.maxCubemapSize):Vt[_t]=Mt?T.image[_t].image:T.image[_t],Vt[_t]=_e(T,Vt[_t]);const Kt=Vt[0],$t=f.convert(T.format,T.colorSpace),Ht=f.convert(T.type),he=L(T.internalFormat,$t,Ht,T.colorSpace),se=T.isVideoTexture!==!0,Ie=dt.__version===void 0||mt===!0,V=vt.dataReady;let Ot=q(T,Kt);te(o.TEXTURE_CUBE_MAP,T);let lt;if(de){se&&Ie&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Ot,he,Kt.width,Kt.height);for(let _t=0;_t<6;_t++){lt=Vt[_t].mipmaps;for(let zt=0;zt<lt.length;zt++){const It=lt[zt];T.format!==Ri?$t!==null?se?V&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,It.width,It.height,$t,It.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,he,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?V&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,It.width,It.height,$t,Ht,It.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,he,It.width,It.height,0,$t,Ht,It.data)}}}else{if(lt=T.mipmaps,se&&Ie){lt.length>0&&Ot++;const _t=qt(Vt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Ot,he,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Mt){se?V&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Vt[_t].width,Vt[_t].height,$t,Ht,Vt[_t].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,he,Vt[_t].width,Vt[_t].height,0,$t,Ht,Vt[_t].data);for(let zt=0;zt<lt.length;zt++){const ae=lt[zt].image[_t].image;se?V&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,ae.width,ae.height,$t,Ht,ae.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,he,ae.width,ae.height,0,$t,Ht,ae.data)}}else{se?V&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,$t,Ht,Vt[_t]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,he,$t,Ht,Vt[_t]);for(let zt=0;zt<lt.length;zt++){const It=lt[zt];se?V&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,$t,Ht,It.image[_t]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,he,$t,Ht,It.image[_t])}}}y(T)&&S(o.TEXTURE_CUBE_MAP),dt.__version=vt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function pt(N,T,tt,mt,vt,dt){const Yt=f.convert(tt.format,tt.colorSpace),Lt=f.convert(tt.type),Pt=L(tt.internalFormat,Yt,Lt,tt.colorSpace),de=s.get(T),Mt=s.get(tt);if(Mt.__renderTarget=T,!de.__hasExternalTextures){const Vt=Math.max(1,T.width>>dt),Kt=Math.max(1,T.height>>dt);vt===o.TEXTURE_3D||vt===o.TEXTURE_2D_ARRAY?a.texImage3D(vt,dt,Pt,Vt,Kt,T.depth,0,Yt,Lt,null):a.texImage2D(vt,dt,Pt,Vt,Kt,0,Yt,Lt,null)}a.bindFramebuffer(o.FRAMEBUFFER,N),Zt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,vt,Mt.__webglTexture,0,ie(T)):(vt===o.TEXTURE_2D||vt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,vt,Mt.__webglTexture,dt),a.bindFramebuffer(o.FRAMEBUFFER,null)}function ut(N,T,tt){if(o.bindRenderbuffer(o.RENDERBUFFER,N),T.depthBuffer){const mt=T.depthTexture,vt=mt&&mt.isDepthTexture?mt.type:null,dt=w(T.stencilBuffer,vt),Yt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=ie(T);Zt(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,dt,T.width,T.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,dt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,dt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Yt,o.RENDERBUFFER,N)}else{const mt=T.textures;for(let vt=0;vt<mt.length;vt++){const dt=mt[vt],Yt=f.convert(dt.format,dt.colorSpace),Lt=f.convert(dt.type),Pt=L(dt.internalFormat,Yt,Lt,dt.colorSpace),de=ie(T);tt&&Zt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,de,Pt,T.width,T.height):Zt(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,de,Pt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function bt(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(T.depthTexture);mt.__renderTarget=T,(!mt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ht(T.depthTexture,0);const vt=mt.__webglTexture,dt=ie(T);if(T.depthTexture.format===Zs)Zt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0);else if(T.depthTexture.format===eo)Zt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Ut(N){const T=s.get(N),tt=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const mt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){const vt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",vt)};mt.addEventListener("dispose",vt),T.__depthDisposeCallback=vt}T.__boundDepthTexture=mt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");bt(T.__webglFramebuffer,N)}else if(tt){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=o.createRenderbuffer(),ut(T.__webglDepthbuffer[mt],N,!1);else{const vt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,dt)}}else if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),ut(T.__webglDepthbuffer,N,!1);else{const mt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,vt),o.framebufferRenderbuffer(o.FRAMEBUFFER,mt,o.RENDERBUFFER,vt)}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Bt(N,T,tt){const mt=s.get(N);T!==void 0&&pt(mt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),tt!==void 0&&Ut(N)}function Et(N){const T=N.texture,tt=s.get(N),mt=s.get(T);N.addEventListener("dispose",P);const vt=N.textures,dt=N.isWebGLCubeRenderTarget===!0,Yt=vt.length>1;if(Yt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=T.version,h.memory.textures++),dt){tt.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer[Lt]=[];for(let Pt=0;Pt<T.mipmaps.length;Pt++)tt.__webglFramebuffer[Lt][Pt]=o.createFramebuffer()}else tt.__webglFramebuffer[Lt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Lt=0;Lt<T.mipmaps.length;Lt++)tt.__webglFramebuffer[Lt]=o.createFramebuffer()}else tt.__webglFramebuffer=o.createFramebuffer();if(Yt)for(let Lt=0,Pt=vt.length;Lt<Pt;Lt++){const de=s.get(vt[Lt]);de.__webglTexture===void 0&&(de.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&Zt(N)===!1){tt.__webglMultisampledFramebuffer=o.createFramebuffer(),tt.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Lt=0;Lt<vt.length;Lt++){const Pt=vt[Lt];tt.__webglColorRenderbuffer[Lt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,tt.__webglColorRenderbuffer[Lt]);const de=f.convert(Pt.format,Pt.colorSpace),Mt=f.convert(Pt.type),Vt=L(Pt.internalFormat,de,Mt,Pt.colorSpace,N.isXRRenderTarget===!0),Kt=ie(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,Kt,Vt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,tt.__webglColorRenderbuffer[Lt])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(tt.__webglDepthRenderbuffer=o.createRenderbuffer(),ut(tt.__webglDepthRenderbuffer,N,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(dt){a.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),te(o.TEXTURE_CUBE_MAP,T);for(let Lt=0;Lt<6;Lt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Pt=0;Pt<T.mipmaps.length;Pt++)pt(tt.__webglFramebuffer[Lt][Pt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Pt);else pt(tt.__webglFramebuffer[Lt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);y(T)&&S(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Yt){for(let Lt=0,Pt=vt.length;Lt<Pt;Lt++){const de=vt[Lt],Mt=s.get(de);a.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),te(o.TEXTURE_2D,de),pt(tt.__webglFramebuffer,N,de,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,0),y(de)&&S(o.TEXTURE_2D)}a.unbindTexture()}else{let Lt=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Lt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Lt,mt.__webglTexture),te(Lt,T),T.mipmaps&&T.mipmaps.length>0)for(let Pt=0;Pt<T.mipmaps.length;Pt++)pt(tt.__webglFramebuffer[Pt],N,T,o.COLOR_ATTACHMENT0,Lt,Pt);else pt(tt.__webglFramebuffer,N,T,o.COLOR_ATTACHMENT0,Lt,0);y(T)&&S(Lt),a.unbindTexture()}N.depthBuffer&&Ut(N)}function Rt(N){const T=N.textures;for(let tt=0,mt=T.length;tt<mt;tt++){const vt=T[tt];if(y(vt)){const dt=O(N),Yt=s.get(vt).__webglTexture;a.bindTexture(dt,Yt),S(dt),a.unbindTexture()}}}const De=[],G=[];function cn(N){if(N.samples>0){if(Zt(N)===!1){const T=N.textures,tt=N.width,mt=N.height;let vt=o.COLOR_BUFFER_BIT;const dt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Yt=s.get(N),Lt=T.length>1;if(Lt)for(let Pt=0;Pt<T.length;Pt++)a.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Pt=0;Pt<T.length;Pt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(vt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(vt|=o.STENCIL_BUFFER_BIT)),Lt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[Pt]);const de=s.get(T[Pt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,de,0)}o.blitFramebuffer(0,0,tt,mt,0,0,tt,mt,vt,o.NEAREST),g===!0&&(De.length=0,G.length=0,De.push(o.COLOR_ATTACHMENT0+Pt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(De.push(dt),G.push(dt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,G)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,De))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Lt)for(let Pt=0;Pt<T.length;Pt++){a.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[Pt]);const de=s.get(T[Pt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,de,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&g){const T=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function ie(N){return Math.min(u.maxSamples,N.samples)}function Zt(N){const T=s.get(N);return N.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ct(N){const T=h.render.frame;v.get(N)!==T&&(v.set(N,T),N.update())}function _e(N,T){const tt=N.colorSpace,mt=N.format,vt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||tt!==no&&tt!==ir&&(we.getTransfer(tt)===Fe?(mt!==Ri||vt!==Ma)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),T}function qt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(_.width=N.naturalWidth||N.width,_.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(_.width=N.displayWidth,_.height=N.displayHeight):(_.width=N.width,_.height=N.height),_}this.allocateTextureUnit=st,this.resetTextureUnits=ot,this.setTexture2D=ht,this.setTexture2DArray=W,this.setTexture3D=at,this.setTextureCube=Q,this.rebindTextures=Bt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=cn,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Zt}function uR(o,n){function a(s,u=ir){let f;const h=we.getTransfer(u);if(s===Ma)return o.UNSIGNED_BYTE;if(s===gp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===_p)return o.UNSIGNED_SHORT_5_5_5_1;if(s===X0)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===G0)return o.BYTE;if(s===V0)return o.SHORT;if(s===sl)return o.UNSIGNED_SHORT;if(s===mp)return o.INT;if(s===qr)return o.UNSIGNED_INT;if(s===Sa)return o.FLOAT;if(s===ol)return o.HALF_FLOAT;if(s===q0)return o.ALPHA;if(s===Y0)return o.RGB;if(s===Ri)return o.RGBA;if(s===k0)return o.LUMINANCE;if(s===W0)return o.LUMINANCE_ALPHA;if(s===Zs)return o.DEPTH_COMPONENT;if(s===eo)return o.DEPTH_STENCIL;if(s===j0)return o.RED;if(s===vp)return o.RED_INTEGER;if(s===Z0)return o.RG;if(s===Sp)return o.RG_INTEGER;if(s===xp)return o.RGBA_INTEGER;if(s===ac||s===rc||s===sc||s===oc)if(h===Fe)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===ac)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===rc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===sc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===oc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===ac)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===rc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===sc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===oc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Fd||s===Hd||s===Gd||s===Vd)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Fd)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Hd)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Gd)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Vd)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Xd||s===qd||s===Yd)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Xd||s===qd)return h===Fe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Yd)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===kd||s===Wd||s===jd||s===Zd||s===Kd||s===Qd||s===Jd||s===$d||s===tp||s===ep||s===np||s===ip||s===ap||s===rp)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===kd)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Wd)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===jd)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Zd)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Kd)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Qd)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Jd)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===$d)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===tp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ep)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===np)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ip)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===ap)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===rp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===lc||s===sp||s===op)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===lc)return h===Fe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===sp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===op)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===K0||s===lp||s===up||s===cp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===lc)return f.COMPRESSED_RED_RGTC1_EXT;if(s===lp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===up)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===cp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===to?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const cR={type:"move"};class bd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,h=null;const d=this._targetRay,g=this._grip,_=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(_&&n.hand){h=!0;for(const D of n.hand.values()){const y=a.getJointPose(D,s),S=this._getHandJoint(_,D);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const v=_.joints["index-finger-tip"],m=_.joints["thumb-tip"],x=v.position.distanceTo(m.position),M=.02,R=.005;_.inputState.pinching&&x>M+R?(_.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!_.inputState.pinching&&x<=M-R&&(_.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else g!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1));d!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(cR)))}return d!==null&&(d.visible=u!==null),g!==null&&(g.visible=f!==null),_!==null&&(_.visible=h!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new tc;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}const fR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hR=`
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

}`;class dR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a,s){if(this.texture===null){const u=new jn,f=n.properties.get(u);f.__webglTexture=a.texture,(a.depthNear!==s.depthNear||a.depthFar!==s.depthFar)&&(this.depthNear=a.depthNear,this.depthFar=a.depthFar),this.texture=u}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new or({vertexShader:fR,fragmentShader:hR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new qi(new pc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pR extends ao{constructor(n,a){super();const s=this;let u=null,f=1,h=null,d="local-floor",g=1,_=null,v=null,m=null,x=null,M=null,R=null;const D=new dR,y=a.getContextAttributes();let S=null,O=null;const L=[],w=[],q=new Re;let I=null;const P=new gi;P.viewport=new tn;const B=new gi;B.viewport=new tn;const U=[P,B],A=new zE;let H=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let Z=L[C];return Z===void 0&&(Z=new bd,L[C]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(C){let Z=L[C];return Z===void 0&&(Z=new bd,L[C]=Z),Z.getGripSpace()},this.getHand=function(C){let Z=L[C];return Z===void 0&&(Z=new bd,L[C]=Z),Z.getHandSpace()};function st(C){const Z=w.indexOf(C.inputSource);if(Z===-1)return;const pt=L[Z];pt!==void 0&&(pt.update(C.inputSource,C.frame,_||h),pt.dispatchEvent({type:C.type,data:C.inputSource}))}function gt(){u.removeEventListener("select",st),u.removeEventListener("selectstart",st),u.removeEventListener("selectend",st),u.removeEventListener("squeeze",st),u.removeEventListener("squeezestart",st),u.removeEventListener("squeezeend",st),u.removeEventListener("end",gt),u.removeEventListener("inputsourceschange",ht);for(let C=0;C<L.length;C++){const Z=w[C];Z!==null&&(w[C]=null,L[C].disconnect(Z))}H=null,ot=null,D.reset(),n.setRenderTarget(S),M=null,x=null,m=null,u=null,O=null,ye.stop(),s.isPresenting=!1,n.setPixelRatio(I),n.setSize(q.width,q.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){f=C,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){d=C,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||h},this.setReferenceSpace=function(C){_=C},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return m},this.getFrame=function(){return R},this.getSession=function(){return u},this.setSession=async function(C){if(u=C,u!==null){if(S=n.getRenderTarget(),u.addEventListener("select",st),u.addEventListener("selectstart",st),u.addEventListener("selectend",st),u.addEventListener("squeeze",st),u.addEventListener("squeezestart",st),u.addEventListener("squeezeend",st),u.addEventListener("end",gt),u.addEventListener("inputsourceschange",ht),y.xrCompatible!==!0&&await a.makeXRCompatible(),I=n.getPixelRatio(),n.getSize(q),u.enabledFeatures!==void 0&&u.enabledFeatures.includes("layers")){let pt=null,ut=null,bt=null;y.depth&&(bt=y.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,pt=y.stencil?eo:Zs,ut=y.stencil?to:qr);const Ut={colorFormat:a.RGBA8,depthFormat:bt,scaleFactor:f};m=new XRWebGLBinding(u,a),x=m.createProjectionLayer(Ut),u.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),O=new Yr(x.textureWidth,x.textureHeight,{format:Ri,type:Ma,depthTexture:new cS(x.textureWidth,x.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:y.stencil,colorSpace:n.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}else{const pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,pt),u.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),O=new Yr(M.framebufferWidth,M.framebufferHeight,{format:Ri,type:Ma,colorSpace:n.outputColorSpace,stencilBuffer:y.stencil})}O.isXRRenderTarget=!0,this.setFoveation(g),_=null,h=await u.requestReferenceSpace(d),ye.setContext(u),ye.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return D.getDepthTexture()};function ht(C){for(let Z=0;Z<C.removed.length;Z++){const pt=C.removed[Z],ut=w.indexOf(pt);ut>=0&&(w[ut]=null,L[ut].disconnect(pt))}for(let Z=0;Z<C.added.length;Z++){const pt=C.added[Z];let ut=w.indexOf(pt);if(ut===-1){for(let Ut=0;Ut<L.length;Ut++)if(Ut>=w.length){w.push(pt),ut=Ut;break}else if(w[Ut]===null){w[Ut]=pt,ut=Ut;break}if(ut===-1)break}const bt=L[ut];bt&&bt.connect(pt)}}const W=new it,at=new it;function Q(C,Z,pt){W.setFromMatrixPosition(Z.matrixWorld),at.setFromMatrixPosition(pt.matrixWorld);const ut=W.distanceTo(at),bt=Z.projectionMatrix.elements,Ut=pt.projectionMatrix.elements,Bt=bt[14]/(bt[10]-1),Et=bt[14]/(bt[10]+1),Rt=(bt[9]+1)/bt[5],De=(bt[9]-1)/bt[5],G=(bt[8]-1)/bt[0],cn=(Ut[8]+1)/Ut[0],ie=Bt*G,Zt=Bt*cn,Ct=ut/(-G+cn),_e=Ct*-G;if(Z.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(_e),C.translateZ(Ct),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),bt[10]===-1)C.projectionMatrix.copy(Z.projectionMatrix),C.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const qt=Bt+Ct,N=Et+Ct,T=ie-_e,tt=Zt+(ut-_e),mt=Rt*Et/N*qt,vt=De*Et/N*qt;C.projectionMatrix.makePerspective(T,tt,mt,vt,qt,N),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function St(C,Z){Z===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(Z.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(u===null)return;let Z=C.near,pt=C.far;D.texture!==null&&(D.depthNear>0&&(Z=D.depthNear),D.depthFar>0&&(pt=D.depthFar)),A.near=B.near=P.near=Z,A.far=B.far=P.far=pt,(H!==A.near||ot!==A.far)&&(u.updateRenderState({depthNear:A.near,depthFar:A.far}),H=A.near,ot=A.far),P.layers.mask=C.layers.mask|2,B.layers.mask=C.layers.mask|4,A.layers.mask=P.layers.mask|B.layers.mask;const ut=C.parent,bt=A.cameras;St(A,ut);for(let Ut=0;Ut<bt.length;Ut++)St(bt[Ut],ut);bt.length===2?Q(A,P,B):A.projectionMatrix.copy(P.projectionMatrix),xt(C,A,ut)};function xt(C,Z,pt){pt===null?C.matrix.copy(Z.matrixWorld):(C.matrix.copy(pt.matrixWorld),C.matrix.invert(),C.matrix.multiply(Z.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(Z.projectionMatrix),C.projectionMatrixInverse.copy(Z.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=fp*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(x===null&&M===null))return g},this.setFoveation=function(C){g=C,x!==null&&(x.fixedFoveation=C),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=C)},this.hasDepthSensing=function(){return D.texture!==null},this.getDepthSensingMesh=function(){return D.getMesh(A)};let Gt=null;function te(C,Z){if(v=Z.getViewerPose(_||h),R=Z,v!==null){const pt=v.views;M!==null&&(n.setRenderTargetFramebuffer(O,M.framebuffer),n.setRenderTarget(O));let ut=!1;pt.length!==A.cameras.length&&(A.cameras.length=0,ut=!0);for(let Ut=0;Ut<pt.length;Ut++){const Bt=pt[Ut];let Et=null;if(M!==null)Et=M.getViewport(Bt);else{const De=m.getViewSubImage(x,Bt);Et=De.viewport,Ut===0&&(n.setRenderTargetTextures(O,De.colorTexture,x.ignoreDepthValues?void 0:De.depthStencilTexture),n.setRenderTarget(O))}let Rt=U[Ut];Rt===void 0&&(Rt=new gi,Rt.layers.enable(Ut),Rt.viewport=new tn,U[Ut]=Rt),Rt.matrix.fromArray(Bt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Bt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Et.x,Et.y,Et.width,Et.height),Ut===0&&(A.matrix.copy(Rt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ut===!0&&A.cameras.push(Rt)}const bt=u.enabledFeatures;if(bt&&bt.includes("depth-sensing")){const Ut=m.getDepthInformation(pt[0]);Ut&&Ut.isValid&&Ut.texture&&D.init(n,Ut,u.renderState)}}for(let pt=0;pt<L.length;pt++){const ut=w[pt],bt=L[pt];ut!==null&&bt!==void 0&&bt.update(ut,Z,_||h)}Gt&&Gt(C,Z),Z.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Z}),R=null}const ye=new dS;ye.setAnimationLoop(te),this.setAnimationLoop=function(C){Gt=C},this.dispose=function(){}}}const Ir=new Wi,mR=new en;function gR(o,n){function a(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,oS(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function u(y,S,O,L,w){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),m(y,S)):S.isMeshPhongMaterial?(f(y,S),v(y,S)):S.isMeshStandardMaterial?(f(y,S),x(y,S),S.isMeshPhysicalMaterial&&M(y,S,w)):S.isMeshMatcapMaterial?(f(y,S),R(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),D(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(h(y,S),S.isLineDashedMaterial&&d(y,S)):S.isPointsMaterial?g(y,S,O,L):S.isSpriteMaterial?_(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,a(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===Wn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,a(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===Wn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,a(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,a(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const O=n.get(S),L=O.envMap,w=O.envMapRotation;L&&(y.envMap.value=L,Ir.copy(w),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),y.envMapRotation.value.setFromMatrix4(mR.makeRotationFromEuler(Ir)),y.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,a(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,y.aoMapTransform))}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform))}function d(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function g(y,S,O,L){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*O,y.scale.value=L*.5,S.map&&(y.map.value=S.map,a(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function _(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function m(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function x(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,O){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Wn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=O.texture,y.transmissionSamplerSize.value.set(O.width,O.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,y.specularIntensityMapTransform))}function R(y,S){S.matcap&&(y.matcap.value=S.matcap)}function D(y,S){const O=n.get(S).light;y.referencePosition.value.setFromMatrixPosition(O.matrixWorld),y.nearDistance.value=O.shadow.camera.near,y.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function _R(o,n,a,s){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(O,L){const w=L.program;s.uniformBlockBinding(O,w)}function _(O,L){let w=u[O.id];w===void 0&&(R(O),w=v(O),u[O.id]=w,O.addEventListener("dispose",y));const q=L.program;s.updateUBOMapping(O,q);const I=n.render.frame;f[O.id]!==I&&(x(O),f[O.id]=I)}function v(O){const L=m();O.__bindingPointIndex=L;const w=o.createBuffer(),q=O.__size,I=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,q,I),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,w),w}function m(){for(let O=0;O<d;O++)if(h.indexOf(O)===-1)return h.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(O){const L=u[O.id],w=O.uniforms,q=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let I=0,P=w.length;I<P;I++){const B=Array.isArray(w[I])?w[I]:[w[I]];for(let U=0,A=B.length;U<A;U++){const H=B[U];if(M(H,I,U,q)===!0){const ot=H.__offset,st=Array.isArray(H.value)?H.value:[H.value];let gt=0;for(let ht=0;ht<st.length;ht++){const W=st[ht],at=D(W);typeof W=="number"||typeof W=="boolean"?(H.__data[0]=W,o.bufferSubData(o.UNIFORM_BUFFER,ot+gt,H.__data)):W.isMatrix3?(H.__data[0]=W.elements[0],H.__data[1]=W.elements[1],H.__data[2]=W.elements[2],H.__data[3]=0,H.__data[4]=W.elements[3],H.__data[5]=W.elements[4],H.__data[6]=W.elements[5],H.__data[7]=0,H.__data[8]=W.elements[6],H.__data[9]=W.elements[7],H.__data[10]=W.elements[8],H.__data[11]=0):(W.toArray(H.__data,gt),gt+=at.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ot,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(O,L,w,q){const I=O.value,P=L+"_"+w;if(q[P]===void 0)return typeof I=="number"||typeof I=="boolean"?q[P]=I:q[P]=I.clone(),!0;{const B=q[P];if(typeof I=="number"||typeof I=="boolean"){if(B!==I)return q[P]=I,!0}else if(B.equals(I)===!1)return B.copy(I),!0}return!1}function R(O){const L=O.uniforms;let w=0;const q=16;for(let P=0,B=L.length;P<B;P++){const U=Array.isArray(L[P])?L[P]:[L[P]];for(let A=0,H=U.length;A<H;A++){const ot=U[A],st=Array.isArray(ot.value)?ot.value:[ot.value];for(let gt=0,ht=st.length;gt<ht;gt++){const W=st[gt],at=D(W),Q=w%q,St=Q%at.boundary,xt=Q+St;w+=St,xt!==0&&q-xt<at.storage&&(w+=q-xt),ot.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),ot.__offset=w,w+=at.storage}}}const I=w%q;return I>0&&(w+=q-I),O.__size=w,O.__cache={},this}function D(O){const L={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(L.boundary=4,L.storage=4):O.isVector2?(L.boundary=8,L.storage=8):O.isVector3||O.isColor?(L.boundary=16,L.storage=12):O.isVector4?(L.boundary=16,L.storage=16):O.isMatrix3?(L.boundary=48,L.storage=48):O.isMatrix4?(L.boundary=64,L.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),L}function y(O){const L=O.target;L.removeEventListener("dispose",y);const w=h.indexOf(L.__bindingPointIndex);h.splice(w,1),o.deleteBuffer(u[L.id]),delete u[L.id],delete f[L.id]}function S(){for(const O in u)o.deleteBuffer(u[O]);h=[],u={},f={}}return{bind:g,update:_,dispose:S}}class vR{constructor(n={}){const{canvas:a=JM(),context:s=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:_=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:x=!1}=n;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const R=new Uint32Array(4),D=new Int32Array(4);let y=null,S=null;const O=[],L=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mi,this.toneMapping=rr,this.toneMappingExposure=1;const w=this;let q=!1,I=0,P=0,B=null,U=-1,A=null;const H=new tn,ot=new tn;let st=null;const gt=new Ne(0);let ht=0,W=a.width,at=a.height,Q=1,St=null,xt=null;const Gt=new tn(0,0,W,at),te=new tn(0,0,W,at);let ye=!1;const C=new Mp;let Z=!1,pt=!1;this.transmissionResolutionScale=1;const ut=new en,bt=new en,Ut=new it,Bt=new tn,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rt=!1;function De(){return B===null?Q:1}let G=s;function cn(b,j){return a.getContext(b,j)}try{const b={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:_,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${pp}`),a.addEventListener("webglcontextlost",_t,!1),a.addEventListener("webglcontextrestored",zt,!1),a.addEventListener("webglcontextcreationerror",It,!1),G===null){const j="webgl2";if(G=cn(j,b),G===null)throw cn(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ie,Zt,Ct,_e,qt,N,T,tt,mt,vt,dt,Yt,Lt,Pt,de,Mt,Vt,Kt,$t,Ht,he,se,Ie,V;function Ot(){ie=new RA(G),ie.init(),se=new uR(G,ie),Zt=new yA(G,ie,n,se),Ct=new oR(G,ie),Zt.reverseDepthBuffer&&x&&Ct.buffers.depth.setReversed(!0),_e=new DA(G),qt=new j1,N=new lR(G,ie,Ct,qt,Zt,se,_e),T=new EA(w),tt=new AA(w),mt=new IE(G),Ie=new SA(G,mt),vt=new CA(G,mt,_e,Ie),dt=new NA(G,vt,mt,_e),$t=new UA(G,Zt,N),Mt=new MA(qt),Yt=new W1(w,T,tt,ie,Zt,Ie,Mt),Lt=new gR(w,qt),Pt=new K1,de=new nR(ie),Kt=new vA(w,T,tt,Ct,dt,M,g),Vt=new rR(w,dt,Zt),V=new _R(G,_e,Zt,Ct),Ht=new xA(G,ie,_e),he=new wA(G,ie,_e),_e.programs=Yt.programs,w.capabilities=Zt,w.extensions=ie,w.properties=qt,w.renderLists=Pt,w.shadowMap=Vt,w.state=Ct,w.info=_e}Ot();const lt=new pR(w,G);this.xr=lt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const b=ie.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ie.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(b){b!==void 0&&(Q=b,this.setSize(W,at,!1))},this.getSize=function(b){return b.set(W,at)},this.setSize=function(b,j,nt=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,at=j,a.width=Math.floor(b*Q),a.height=Math.floor(j*Q),nt===!0&&(a.style.width=b+"px",a.style.height=j+"px"),this.setViewport(0,0,b,j)},this.getDrawingBufferSize=function(b){return b.set(W*Q,at*Q).floor()},this.setDrawingBufferSize=function(b,j,nt){W=b,at=j,Q=nt,a.width=Math.floor(b*nt),a.height=Math.floor(j*nt),this.setViewport(0,0,b,j)},this.getCurrentViewport=function(b){return b.copy(H)},this.getViewport=function(b){return b.copy(Gt)},this.setViewport=function(b,j,nt,rt){b.isVector4?Gt.set(b.x,b.y,b.z,b.w):Gt.set(b,j,nt,rt),Ct.viewport(H.copy(Gt).multiplyScalar(Q).round())},this.getScissor=function(b){return b.copy(te)},this.setScissor=function(b,j,nt,rt){b.isVector4?te.set(b.x,b.y,b.z,b.w):te.set(b,j,nt,rt),Ct.scissor(ot.copy(te).multiplyScalar(Q).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(b){Ct.setScissorTest(ye=b)},this.setOpaqueSort=function(b){St=b},this.setTransparentSort=function(b){xt=b},this.getClearColor=function(b){return b.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor.apply(Kt,arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha.apply(Kt,arguments)},this.clear=function(b=!0,j=!0,nt=!0){let rt=0;if(b){let K=!1;if(B!==null){const yt=B.texture.format;K=yt===xp||yt===Sp||yt===vp}if(K){const yt=B.texture.type,At=yt===Ma||yt===qr||yt===sl||yt===to||yt===gp||yt===_p,Tt=Kt.getClearColor(),Dt=Kt.getClearAlpha(),Qt=Tt.r,ee=Tt.g,jt=Tt.b;At?(R[0]=Qt,R[1]=ee,R[2]=jt,R[3]=Dt,G.clearBufferuiv(G.COLOR,0,R)):(D[0]=Qt,D[1]=ee,D[2]=jt,D[3]=Dt,G.clearBufferiv(G.COLOR,0,D))}else rt|=G.COLOR_BUFFER_BIT}j&&(rt|=G.DEPTH_BUFFER_BIT),nt&&(rt|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",_t,!1),a.removeEventListener("webglcontextrestored",zt,!1),a.removeEventListener("webglcontextcreationerror",It,!1),Kt.dispose(),Pt.dispose(),de.dispose(),qt.dispose(),T.dispose(),tt.dispose(),dt.dispose(),Ie.dispose(),V.dispose(),Yt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Dn),lt.removeEventListener("sessionend",dl),ji.stop()};function _t(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),q=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),q=!1;const b=_e.autoReset,j=Vt.enabled,nt=Vt.autoUpdate,rt=Vt.needsUpdate,K=Vt.type;Ot(),_e.autoReset=b,Vt.enabled=j,Vt.autoUpdate=nt,Vt.needsUpdate=rt,Vt.type=K}function It(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ae(b){const j=b.target;j.removeEventListener("dispose",ae),je(j)}function je(b){mn(b),qt.remove(b)}function mn(b){const j=qt.get(b).programs;j!==void 0&&(j.forEach(function(nt){Yt.releaseProgram(nt)}),b.isShaderMaterial&&Yt.releaseShaderCache(b))}this.renderBufferDirect=function(b,j,nt,rt,K,yt){j===null&&(j=Et);const At=K.isMesh&&K.matrixWorld.determinant()<0,Tt=gc(b,j,nt,rt,K);Ct.setMaterial(rt,At);let Dt=nt.index,Qt=1;if(rt.wireframe===!0){if(Dt=vt.getWireframeAttribute(nt),Dt===void 0)return;Qt=2}const ee=nt.drawRange,jt=nt.attributes.position;let Ee=ee.start*Qt,Ae=(ee.start+ee.count)*Qt;yt!==null&&(Ee=Math.max(Ee,yt.start*Qt),Ae=Math.min(Ae,(yt.start+yt.count)*Qt)),Dt!==null?(Ee=Math.max(Ee,0),Ae=Math.min(Ae,Dt.count)):jt!=null&&(Ee=Math.max(Ee,0),Ae=Math.min(Ae,jt.count));const Xe=Ae-Ee;if(Xe<0||Xe===1/0)return;Ie.setup(K,rt,Tt,nt,Dt);let He,pe=Ht;if(Dt!==null&&(He=mt.get(Dt),pe=he,pe.setIndex(He)),K.isMesh)rt.wireframe===!0?(Ct.setLineWidth(rt.wireframeLinewidth*De()),pe.setMode(G.LINES)):pe.setMode(G.TRIANGLES);else if(K.isLine){let kt=rt.linewidth;kt===void 0&&(kt=1),Ct.setLineWidth(kt*De()),K.isLineSegments?pe.setMode(G.LINES):K.isLineLoop?pe.setMode(G.LINE_LOOP):pe.setMode(G.LINE_STRIP)}else K.isPoints?pe.setMode(G.POINTS):K.isSprite&&pe.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)pe.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))pe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const kt=K._multiDrawStarts,Ze=K._multiDrawCounts,ve=K._multiDrawCount,_n=Dt?mt.get(Dt).bytesPerElement:1,We=qt.get(rt).currentProgram.getUniforms();for(let Un=0;Un<ve;Un++)We.setValue(G,"_gl_DrawID",Un),pe.render(kt[Un]/_n,Ze[Un])}else if(K.isInstancedMesh)pe.renderInstances(Ee,Xe,K.count);else if(nt.isInstancedBufferGeometry){const kt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Ze=Math.min(nt.instanceCount,kt);pe.renderInstances(Ee,Xe,Ze)}else pe.render(Ee,Xe)};function Me(b,j,nt){b.transparent===!0&&b.side===va&&b.forceSinglePass===!1?(b.side=Wn,b.needsUpdate=!0,Ki(b,j,nt),b.side=sr,b.needsUpdate=!0,Ki(b,j,nt),b.side=va):Ki(b,j,nt)}this.compile=function(b,j,nt=null){nt===null&&(nt=b),S=de.get(nt),S.init(j),L.push(S),nt.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),b!==nt&&b.traverseVisible(function(K){K.isLight&&K.layers.test(j.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights();const rt=new Set;return b.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const yt=K.material;if(yt)if(Array.isArray(yt))for(let At=0;At<yt.length;At++){const Tt=yt[At];Me(Tt,nt,K),rt.add(Tt)}else Me(yt,nt,K),rt.add(yt)}),L.pop(),S=null,rt},this.compileAsync=function(b,j,nt=null){const rt=this.compile(b,j,nt);return new Promise(K=>{function yt(){if(rt.forEach(function(At){qt.get(At).currentProgram.isReady()&&rt.delete(At)}),rt.size===0){K(b);return}setTimeout(yt,10)}ie.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let ke=null;function gn(b){ke&&ke(b)}function Dn(){ji.stop()}function dl(){ji.start()}const ji=new dS;ji.setAnimationLoop(gn),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(b){ke=b,lt.setAnimationLoop(b),b===null?ji.stop():ji.start()},lt.addEventListener("sessionstart",Dn),lt.addEventListener("sessionend",dl),this.render=function(b,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(j),j=lt.getCamera()),b.isScene===!0&&b.onBeforeRender(w,b,j,B),S=de.get(b,L.length),S.init(j),L.push(S),bt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),C.setFromProjectionMatrix(bt),pt=this.localClippingEnabled,Z=Mt.init(this.clippingPlanes,pt),y=Pt.get(b,O.length),y.init(),O.push(y),lt.enabled===!0&&lt.isPresenting===!0){const yt=w.xr.getDepthSensingMesh();yt!==null&&so(yt,j,-1/0,w.sortObjects)}so(b,j,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort(St,xt),Rt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Rt&&Kt.addToRenderList(y,b),this.info.render.frame++,Z===!0&&Mt.beginShadows();const nt=S.state.shadowsArray;Vt.render(nt,b,j),Z===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=y.opaque,K=y.transmissive;if(S.setupLights(),j.isArrayCamera){const yt=j.cameras;if(K.length>0)for(let At=0,Tt=yt.length;At<Tt;At++){const Dt=yt[At];cr(rt,K,b,Dt)}Rt&&Kt.render(b);for(let At=0,Tt=yt.length;At<Tt;At++){const Dt=yt[At];ur(y,b,Dt,Dt.viewport)}}else K.length>0&&cr(rt,K,b,j),Rt&&Kt.render(b),ur(y,b,j);B!==null&&P===0&&(N.updateMultisampleRenderTarget(B),N.updateRenderTargetMipmap(B)),b.isScene===!0&&b.onAfterRender(w,b,j),Ie.resetDefaultState(),U=-1,A=null,L.pop(),L.length>0?(S=L[L.length-1],Z===!0&&Mt.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,O.pop(),O.length>0?y=O[O.length-1]:y=null};function so(b,j,nt,rt){if(b.visible===!1)return;if(b.layers.test(j.layers)){if(b.isGroup)nt=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(j);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||C.intersectsSprite(b)){rt&&Bt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(bt);const At=dt.update(b),Tt=b.material;Tt.visible&&y.push(b,At,Tt,nt,Bt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||C.intersectsObject(b))){const At=dt.update(b),Tt=b.material;if(rt&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Bt.copy(b.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Bt.copy(At.boundingSphere.center)),Bt.applyMatrix4(b.matrixWorld).applyMatrix4(bt)),Array.isArray(Tt)){const Dt=At.groups;for(let Qt=0,ee=Dt.length;Qt<ee;Qt++){const jt=Dt[Qt],Ee=Tt[jt.materialIndex];Ee&&Ee.visible&&y.push(b,At,Ee,nt,Bt.z,jt)}}else Tt.visible&&y.push(b,At,Tt,nt,Bt.z,null)}}const yt=b.children;for(let At=0,Tt=yt.length;At<Tt;At++)so(yt[At],j,nt,rt)}function ur(b,j,nt,rt){const K=b.opaque,yt=b.transmissive,At=b.transparent;S.setupLightsView(nt),Z===!0&&Mt.setGlobalState(w.clippingPlanes,nt),rt&&Ct.viewport(H.copy(rt)),K.length>0&&Zi(K,j,nt),yt.length>0&&Zi(yt,j,nt),At.length>0&&Zi(At,j,nt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function cr(b,j,nt,rt){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[rt.id]===void 0&&(S.state.transmissionRenderTarget[rt.id]=new Yr(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?ol:Ma,minFilter:Xr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const yt=S.state.transmissionRenderTarget[rt.id],At=rt.viewport||H;yt.setSize(At.z*w.transmissionResolutionScale,At.w*w.transmissionResolutionScale);const Tt=w.getRenderTarget();w.setRenderTarget(yt),w.getClearColor(gt),ht=w.getClearAlpha(),ht<1&&w.setClearColor(16777215,.5),w.clear(),Rt&&Kt.render(nt);const Dt=w.toneMapping;w.toneMapping=rr;const Qt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),S.setupLightsView(rt),Z===!0&&Mt.setGlobalState(w.clippingPlanes,rt),Zi(b,nt,rt),N.updateMultisampleRenderTarget(yt),N.updateRenderTargetMipmap(yt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let jt=0,Ee=j.length;jt<Ee;jt++){const Ae=j[jt],Xe=Ae.object,He=Ae.geometry,pe=Ae.material,kt=Ae.group;if(pe.side===va&&Xe.layers.test(rt.layers)){const Ze=pe.side;pe.side=Wn,pe.needsUpdate=!0,wi(Xe,nt,rt,He,pe,kt),pe.side=Ze,pe.needsUpdate=!0,ee=!0}}ee===!0&&(N.updateMultisampleRenderTarget(yt),N.updateRenderTargetMipmap(yt))}w.setRenderTarget(Tt),w.setClearColor(gt,ht),Qt!==void 0&&(rt.viewport=Qt),w.toneMapping=Dt}function Zi(b,j,nt){const rt=j.isScene===!0?j.overrideMaterial:null;for(let K=0,yt=b.length;K<yt;K++){const At=b[K],Tt=At.object,Dt=At.geometry,Qt=rt===null?At.material:rt,ee=At.group;Tt.layers.test(nt.layers)&&wi(Tt,j,nt,Dt,Qt,ee)}}function wi(b,j,nt,rt,K,yt){b.onBeforeRender(w,j,nt,rt,K,yt),b.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),K.onBeforeRender(w,j,nt,rt,b,yt),K.transparent===!0&&K.side===va&&K.forceSinglePass===!1?(K.side=Wn,K.needsUpdate=!0,w.renderBufferDirect(nt,j,rt,K,b,yt),K.side=sr,K.needsUpdate=!0,w.renderBufferDirect(nt,j,rt,K,b,yt),K.side=va):w.renderBufferDirect(nt,j,rt,K,b,yt),b.onAfterRender(w,j,nt,rt,K,yt)}function Ki(b,j,nt){j.isScene!==!0&&(j=Et);const rt=qt.get(b),K=S.state.lights,yt=S.state.shadowsArray,At=K.state.version,Tt=Yt.getParameters(b,K.state,yt,j,nt),Dt=Yt.getProgramCacheKey(Tt);let Qt=rt.programs;rt.environment=b.isMeshStandardMaterial?j.environment:null,rt.fog=j.fog,rt.envMap=(b.isMeshStandardMaterial?tt:T).get(b.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&b.envMap===null?j.environmentRotation:b.envMapRotation,Qt===void 0&&(b.addEventListener("dispose",ae),Qt=new Map,rt.programs=Qt);let ee=Qt.get(Dt);if(ee!==void 0){if(rt.currentProgram===ee&&rt.lightsStateVersion===At)return oo(b,Tt),ee}else Tt.uniforms=Yt.getUniforms(b),b.onBeforeCompile(Tt,w),ee=Yt.acquireProgram(Tt,Dt),Qt.set(Dt,ee),rt.uniforms=Tt.uniforms;const jt=rt.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(jt.clippingPlanes=Mt.uniform),oo(b,Tt),rt.needsLights=lo(b),rt.lightsStateVersion=At,rt.needsLights&&(jt.ambientLightColor.value=K.state.ambient,jt.lightProbe.value=K.state.probe,jt.directionalLights.value=K.state.directional,jt.directionalLightShadows.value=K.state.directionalShadow,jt.spotLights.value=K.state.spot,jt.spotLightShadows.value=K.state.spotShadow,jt.rectAreaLights.value=K.state.rectArea,jt.ltc_1.value=K.state.rectAreaLTC1,jt.ltc_2.value=K.state.rectAreaLTC2,jt.pointLights.value=K.state.point,jt.pointLightShadows.value=K.state.pointShadow,jt.hemisphereLights.value=K.state.hemi,jt.directionalShadowMap.value=K.state.directionalShadowMap,jt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,jt.spotShadowMap.value=K.state.spotShadowMap,jt.spotLightMatrix.value=K.state.spotLightMatrix,jt.spotLightMap.value=K.state.spotLightMap,jt.pointShadowMap.value=K.state.pointShadowMap,jt.pointShadowMatrix.value=K.state.pointShadowMatrix),rt.currentProgram=ee,rt.uniformsList=null,ee}function Ea(b){if(b.uniformsList===null){const j=b.currentProgram.getUniforms();b.uniformsList=uc.seqWithValue(j.seq,b.uniforms)}return b.uniformsList}function oo(b,j){const nt=qt.get(b);nt.outputColorSpace=j.outputColorSpace,nt.batching=j.batching,nt.batchingColor=j.batchingColor,nt.instancing=j.instancing,nt.instancingColor=j.instancingColor,nt.instancingMorph=j.instancingMorph,nt.skinning=j.skinning,nt.morphTargets=j.morphTargets,nt.morphNormals=j.morphNormals,nt.morphColors=j.morphColors,nt.morphTargetsCount=j.morphTargetsCount,nt.numClippingPlanes=j.numClippingPlanes,nt.numIntersection=j.numClipIntersection,nt.vertexAlphas=j.vertexAlphas,nt.vertexTangents=j.vertexTangents,nt.toneMapping=j.toneMapping}function gc(b,j,nt,rt,K){j.isScene!==!0&&(j=Et),N.resetTextureUnits();const yt=j.fog,At=rt.isMeshStandardMaterial?j.environment:null,Tt=B===null?w.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:no,Dt=(rt.isMeshStandardMaterial?tt:T).get(rt.envMap||At),Qt=rt.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ee=!!nt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),jt=!!nt.morphAttributes.position,Ee=!!nt.morphAttributes.normal,Ae=!!nt.morphAttributes.color;let Xe=rr;rt.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Xe=w.toneMapping);const He=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,pe=He!==void 0?He.length:0,kt=qt.get(rt),Ze=S.state.lights;if(Z===!0&&(pt===!0||b!==A)){const Mn=b===A&&rt.id===U;Mt.setState(rt,b,Mn)}let ve=!1;rt.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ze.state.version||kt.outputColorSpace!==Tt||K.isBatchedMesh&&kt.batching===!1||!K.isBatchedMesh&&kt.batching===!0||K.isBatchedMesh&&kt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&kt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&kt.instancing===!1||!K.isInstancedMesh&&kt.instancing===!0||K.isSkinnedMesh&&kt.skinning===!1||!K.isSkinnedMesh&&kt.skinning===!0||K.isInstancedMesh&&kt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&kt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&kt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&kt.instancingMorph===!1&&K.morphTexture!==null||kt.envMap!==Dt||rt.fog===!0&&kt.fog!==yt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==Mt.numPlanes||kt.numIntersection!==Mt.numIntersection)||kt.vertexAlphas!==Qt||kt.vertexTangents!==ee||kt.morphTargets!==jt||kt.morphNormals!==Ee||kt.morphColors!==Ae||kt.toneMapping!==Xe||kt.morphTargetsCount!==pe)&&(ve=!0):(ve=!0,kt.__version=rt.version);let _n=kt.currentProgram;ve===!0&&(_n=Ki(rt,j,K));let We=!1,Un=!1,Ta=!1;const Ge=_n.getUniforms(),an=kt.uniforms;if(Ct.useProgram(_n.program)&&(We=!0,Un=!0,Ta=!0),rt.id!==U&&(U=rt.id,Un=!0),We||A!==b){Ct.buffers.depth.getReversed()?(ut.copy(b.projectionMatrix),tE(ut),eE(ut),Ge.setValue(G,"projectionMatrix",ut)):Ge.setValue(G,"projectionMatrix",b.projectionMatrix),Ge.setValue(G,"viewMatrix",b.matrixWorldInverse);const En=Ge.map.cameraPosition;En!==void 0&&En.setValue(G,Ut.setFromMatrixPosition(b.matrixWorld)),Zt.logarithmicDepthBuffer&&Ge.setValue(G,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Ge.setValue(G,"isOrthographic",b.isOrthographicCamera===!0),A!==b&&(A=b,Un=!0,Ta=!0)}if(K.isSkinnedMesh){Ge.setOptional(G,K,"bindMatrix"),Ge.setOptional(G,K,"bindMatrixInverse");const Mn=K.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ge.setValue(G,"boneTexture",Mn.boneTexture,N))}K.isBatchedMesh&&(Ge.setOptional(G,K,"batchingTexture"),Ge.setValue(G,"batchingTexture",K._matricesTexture,N),Ge.setOptional(G,K,"batchingIdTexture"),Ge.setValue(G,"batchingIdTexture",K._indirectTexture,N),Ge.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&Ge.setValue(G,"batchingColorTexture",K._colorsTexture,N));const fn=nt.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&$t.update(K,nt,_n),(Un||kt.receiveShadow!==K.receiveShadow)&&(kt.receiveShadow=K.receiveShadow,Ge.setValue(G,"receiveShadow",K.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(an.envMap.value=Dt,an.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&j.environment!==null&&(an.envMapIntensity.value=j.environmentIntensity),Un&&(Ge.setValue(G,"toneMappingExposure",w.toneMappingExposure),kt.needsLights&&pl(an,Ta),yt&&rt.fog===!0&&Lt.refreshFogUniforms(an,yt),Lt.refreshMaterialUniforms(an,rt,Q,at,S.state.transmissionRenderTarget[b.id]),uc.upload(G,Ea(kt),an,N)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(uc.upload(G,Ea(kt),an,N),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Ge.setValue(G,"center",K.center),Ge.setValue(G,"modelViewMatrix",K.modelViewMatrix),Ge.setValue(G,"normalMatrix",K.normalMatrix),Ge.setValue(G,"modelMatrix",K.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const Mn=rt.uniformsGroups;for(let En=0,kr=Mn.length;En<kr;En++){const Qi=Mn[En];V.update(Qi,_n),V.bind(Qi,_n)}}return _n}function pl(b,j){b.ambientLightColor.needsUpdate=j,b.lightProbe.needsUpdate=j,b.directionalLights.needsUpdate=j,b.directionalLightShadows.needsUpdate=j,b.pointLights.needsUpdate=j,b.pointLightShadows.needsUpdate=j,b.spotLights.needsUpdate=j,b.spotLightShadows.needsUpdate=j,b.rectAreaLights.needsUpdate=j,b.hemisphereLights.needsUpdate=j}function lo(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(b,j,nt){qt.get(b.texture).__webglTexture=j,qt.get(b.depthTexture).__webglTexture=nt;const rt=qt.get(b);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=nt===void 0,rt.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,j){const nt=qt.get(b);nt.__webglFramebuffer=j,nt.__useDefaultFramebuffer=j===void 0};const fr=G.createFramebuffer();this.setRenderTarget=function(b,j=0,nt=0){B=b,I=j,P=nt;let rt=!0,K=null,yt=!1,At=!1;if(b){const Dt=qt.get(b);if(Dt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(G.FRAMEBUFFER,null),rt=!1;else if(Dt.__webglFramebuffer===void 0)N.setupRenderTarget(b);else if(Dt.__hasExternalTextures)N.rebindTextures(b,qt.get(b.texture).__webglTexture,qt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const jt=b.depthTexture;if(Dt.__boundDepthTexture!==jt){if(jt!==null&&qt.has(jt)&&(b.width!==jt.image.width||b.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(b)}}const Qt=b.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(At=!0);const ee=qt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ee[j])?K=ee[j][nt]:K=ee[j],yt=!0):b.samples>0&&N.useMultisampledRTT(b)===!1?K=qt.get(b).__webglMultisampledFramebuffer:Array.isArray(ee)?K=ee[nt]:K=ee,H.copy(b.viewport),ot.copy(b.scissor),st=b.scissorTest}else H.copy(Gt).multiplyScalar(Q).floor(),ot.copy(te).multiplyScalar(Q).floor(),st=ye;if(nt!==0&&(K=fr),Ct.bindFramebuffer(G.FRAMEBUFFER,K)&&rt&&Ct.drawBuffers(b,K),Ct.viewport(H),Ct.scissor(ot),Ct.setScissorTest(st),yt){const Dt=qt.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+j,Dt.__webglTexture,nt)}else if(At){const Dt=qt.get(b.texture),Qt=j;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.__webglTexture,nt,Qt)}else if(b!==null&&nt!==0){const Dt=qt.get(b.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Dt.__webglTexture,nt)}U=-1},this.readRenderTargetPixels=function(b,j,nt,rt,K,yt,At){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=qt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(Tt=Tt[At]),Tt){Ct.bindFramebuffer(G.FRAMEBUFFER,Tt);try{const Dt=b.texture,Qt=Dt.format,ee=Dt.type;if(!Zt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=b.width-rt&&nt>=0&&nt<=b.height-K&&G.readPixels(j,nt,rt,K,se.convert(Qt),se.convert(ee),yt)}finally{const Dt=B!==null?qt.get(B).__webglFramebuffer:null;Ct.bindFramebuffer(G.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(b,j,nt,rt,K,yt,At){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=qt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(Tt=Tt[At]),Tt){const Dt=b.texture,Qt=Dt.format,ee=Dt.type;if(!Zt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=b.width-rt&&nt>=0&&nt<=b.height-K){Ct.bindFramebuffer(G.FRAMEBUFFER,Tt);const jt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,jt),G.bufferData(G.PIXEL_PACK_BUFFER,yt.byteLength,G.STREAM_READ),G.readPixels(j,nt,rt,K,se.convert(Qt),se.convert(ee),0);const Ee=B!==null?qt.get(B).__webglFramebuffer:null;Ct.bindFramebuffer(G.FRAMEBUFFER,Ee);const Ae=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await $M(G,Ae,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,jt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,yt),G.deleteBuffer(jt),G.deleteSync(Ae),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,j=null,nt=0){b.isTexture!==!0&&(ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,b=arguments[1]);const rt=Math.pow(2,-nt),K=Math.floor(b.image.width*rt),yt=Math.floor(b.image.height*rt),At=j!==null?j.x:0,Tt=j!==null?j.y:0;N.setTexture2D(b,0),G.copyTexSubImage2D(G.TEXTURE_2D,nt,0,0,At,Tt,K,yt),Ct.unbindTexture()};const _c=G.createFramebuffer(),ml=G.createFramebuffer();this.copyTextureToTexture=function(b,j,nt=null,rt=null,K=0,yt=null){b.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,b=arguments[1],j=arguments[2],yt=arguments[3]||0,nt=null),yt===null&&(K!==0?(ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=K,K=0):yt=0);let At,Tt,Dt,Qt,ee,jt,Ee,Ae,Xe;const He=b.isCompressedTexture?b.mipmaps[yt]:b.image;if(nt!==null)At=nt.max.x-nt.min.x,Tt=nt.max.y-nt.min.y,Dt=nt.isBox3?nt.max.z-nt.min.z:1,Qt=nt.min.x,ee=nt.min.y,jt=nt.isBox3?nt.min.z:0;else{const fn=Math.pow(2,-K);At=Math.floor(He.width*fn),Tt=Math.floor(He.height*fn),b.isDataArrayTexture?Dt=He.depth:b.isData3DTexture?Dt=Math.floor(He.depth*fn):Dt=1,Qt=0,ee=0,jt=0}rt!==null?(Ee=rt.x,Ae=rt.y,Xe=rt.z):(Ee=0,Ae=0,Xe=0);const pe=se.convert(j.format),kt=se.convert(j.type);let Ze;j.isData3DTexture?(N.setTexture3D(j,0),Ze=G.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(N.setTexture2DArray(j,0),Ze=G.TEXTURE_2D_ARRAY):(N.setTexture2D(j,0),Ze=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,j.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,j.unpackAlignment);const ve=G.getParameter(G.UNPACK_ROW_LENGTH),_n=G.getParameter(G.UNPACK_IMAGE_HEIGHT),We=G.getParameter(G.UNPACK_SKIP_PIXELS),Un=G.getParameter(G.UNPACK_SKIP_ROWS),Ta=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,He.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,He.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Qt),G.pixelStorei(G.UNPACK_SKIP_ROWS,ee),G.pixelStorei(G.UNPACK_SKIP_IMAGES,jt);const Ge=b.isDataArrayTexture||b.isData3DTexture,an=j.isDataArrayTexture||j.isData3DTexture;if(b.isDepthTexture){const fn=qt.get(b),Mn=qt.get(j),En=qt.get(fn.__renderTarget),kr=qt.get(Mn.__renderTarget);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,En.__webglFramebuffer),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,kr.__webglFramebuffer);for(let Qi=0;Qi<Dt;Qi++)Ge&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qt.get(b).__webglTexture,K,jt+Qi),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qt.get(j).__webglTexture,yt,Xe+Qi)),G.blitFramebuffer(Qt,ee,At,Tt,Ee,Ae,At,Tt,G.DEPTH_BUFFER_BIT,G.NEAREST);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||b.isRenderTargetTexture||qt.has(b)){const fn=qt.get(b),Mn=qt.get(j);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,_c),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,ml);for(let En=0;En<Dt;En++)Ge?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,fn.__webglTexture,K,jt+En):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,fn.__webglTexture,K),an?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Mn.__webglTexture,yt,Xe+En):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Mn.__webglTexture,yt),K!==0?G.blitFramebuffer(Qt,ee,At,Tt,Ee,Ae,At,Tt,G.COLOR_BUFFER_BIT,G.NEAREST):an?G.copyTexSubImage3D(Ze,yt,Ee,Ae,Xe+En,Qt,ee,At,Tt):G.copyTexSubImage2D(Ze,yt,Ee,Ae,Qt,ee,At,Tt);Ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else an?b.isDataTexture||b.isData3DTexture?G.texSubImage3D(Ze,yt,Ee,Ae,Xe,At,Tt,Dt,pe,kt,He.data):j.isCompressedArrayTexture?G.compressedTexSubImage3D(Ze,yt,Ee,Ae,Xe,At,Tt,Dt,pe,He.data):G.texSubImage3D(Ze,yt,Ee,Ae,Xe,At,Tt,Dt,pe,kt,He):b.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,yt,Ee,Ae,At,Tt,pe,kt,He.data):b.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,yt,Ee,Ae,He.width,He.height,pe,He.data):G.texSubImage2D(G.TEXTURE_2D,yt,Ee,Ae,At,Tt,pe,kt,He);G.pixelStorei(G.UNPACK_ROW_LENGTH,ve),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_n),G.pixelStorei(G.UNPACK_SKIP_PIXELS,We),G.pixelStorei(G.UNPACK_SKIP_ROWS,Un),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ta),yt===0&&j.generateMipmaps&&G.generateMipmap(Ze),Ct.unbindTexture()},this.copyTextureToTexture3D=function(b,j,nt=null,rt=null,K=0){return b.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,rt=arguments[1]||null,b=arguments[2],j=arguments[3],K=arguments[4]||0),ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,j,nt,rt,K)},this.initRenderTarget=function(b){qt.get(b).__webglFramebuffer===void 0&&N.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?N.setTextureCube(b,0):b.isData3DTexture?N.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?N.setTexture2DArray(b,0):N.setTexture2D(b,0),Ct.unbindTexture()},this.resetState=function(){I=0,P=0,B=null,Ct.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorspace=we._getDrawingBufferColorSpace(n),a.unpackColorSpace=we._getUnpackColorSpace()}}function SR(){const[o,n]=Gi.useState("dark"),[a,s]=Gi.useState(!1),[u,f]=Gi.useState(!1),[h,d]=Gi.useState("studio"),[g,_]=Gi.useState("Ready to execute idempotent /v1/evaluate request."),v=Gi.useRef(null),m=Gi.useRef(null);Gi.useEffect(()=>{document.documentElement.setAttribute("data-theme",o)},[o]),Gi.useEffect(()=>{const M=v.current;if(!M)return;const R=new bE,D=M.clientWidth||720,y=new gi(45,D/320,.1,100);y.position.set(0,1.4,4.2);const S=new vR({antialias:!0,alpha:!0});S.setSize(D,320),M.innerHTML="",M.appendChild(S.domElement);const O=new LE(16777215,2.3);O.position.set(4,6,5),R.add(O,new OE(8952234,.9));const L=new CE({color:"#7c5cff",roughness:.24,metalness:.45}),w=new qi(new Tp(1.15,2),L);R.add(w);let q=0;const I=()=>{a||(w.rotation.y+=.008,w.rotation.x+=.003),S.render(R,y),q=requestAnimationFrame(I)};return I(),()=>{cancelAnimationFrame(q),S.dispose()}},[a]);const x=async()=>{try{const M=await fetch("/v1/evaluate",{method:"POST",headers:{"Content-Type":"application/json","Idempotency-Key":`ui-${Date.now()}`},body:JSON.stringify({})});_(JSON.stringify(await M.json(),null,2))}catch{_(JSON.stringify({engine:"graphforge_kg",status:"offline_preview_ready"},null,2))}};return re.jsxs("div",{className:u?"shell collapsed":"shell",children:[re.jsxs("aside",{className:"sidebar","aria-label":"Primary Workspace Navigation",children:[re.jsxs("div",{children:[re.jsx("button",{"aria-label":"Toggle Sidebar",onClick:()=>f(!u),style:{width:"100%",marginBottom:"1rem"},children:u?">>":"<< Collapse"}),re.jsxs("nav",{style:{display:"flex",flexDirection:"column",gap:"0.5rem"},children:[re.jsx("button",{className:h==="studio"?"primary":"",onClick:()=>d("studio"),children:u?"3D":"3D Studio"}),re.jsx("button",{className:h==="evaluate"?"primary":"",onClick:()=>{d("evaluate"),x()},children:u?"API":"Live Engine"}),re.jsx("button",{className:h==="governance"?"primary":"",onClick:()=>m.current?.showModal(),children:u?"GOV":"Provenance & Pricing"})]})]}),re.jsx("div",{style:{fontSize:"0.8rem",color:"var(--muted)"},children:!u&&re.jsx("div",{children:"Built by PyCentric"})})]}),re.jsxs("main",{style:{padding:"1.5rem",maxWidth:1180,width:"100%",margin:"0 auto"},children:[re.jsxs("header",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"1rem",flexWrap:"wrap"},children:[re.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1rem"},children:[re.jsx("img",{src:"/assets/graphforge_architect.png",alt:"Naledi Mokoena, Principal Systems Architect",width:72,height:72,style:{borderRadius:"50%",objectFit:"cover",border:"2px solid var(--accent)"}}),re.jsxs("div",{children:[re.jsx("h1",{style:{margin:0},children:"GraphForge KG"}),re.jsx("p",{style:{margin:0,color:"var(--muted)"},children:"Sovereign Codebase, SQL & PDF Knowledge-Graph Explorer"}),re.jsx("span",{className:"kpi",children:"R5,490.00 / mo (549,000 ZAR cents)"})]})]}),re.jsxs("div",{style:{display:"flex",gap:"0.5rem",flexWrap:"wrap"},children:[re.jsxs("button",{onClick:()=>n(o==="dark"?"light":o==="light"?"high-contrast":"dark"),children:["Theme: ",o]}),re.jsxs("button",{onClick:()=>s(!a),children:["Calm: ",a?"ON":"OFF"]}),re.jsx("button",{className:"primary",onClick:x,children:"Run Evaluation"})]})]}),re.jsxs("section",{style:{marginTop:"1.25rem",border:"1px solid var(--border)",borderRadius:16,padding:"1rem",background:"var(--surface)"},children:[re.jsx("h2",{style:{marginTop:0},children:"Interactive 3D Model Stage (graph)"}),re.jsx("div",{ref:v,style:{width:"100%",height:320}})]}),re.jsxs("section",{style:{marginTop:"1rem",border:"1px solid var(--border)",borderRadius:16,padding:"1rem",background:"var(--surface)"},children:[re.jsx("h2",{style:{marginTop:0},children:"Live Sovereign Engine Output (Idempotency-Key Enforced)"}),re.jsx("pre",{style:{overflowX:"auto",margin:0},children:g})]}),re.jsxs("footer",{className:"pycentric-footer",children:[re.jsx("span",{children:"Developed by PyCentric | MIT Open-Core | POPIA Sovereign"}),re.jsx("span",{children:"GL-01..GL-10 Pre-Cutover GA"})]}),re.jsxs("dialog",{ref:m,children:[re.jsx("h3",{children:"GraphForge KG - Commercial & Governance Provenance"}),re.jsxs("p",{children:[re.jsx("strong",{children:"Presenter:"})," Naledi Mokoena, Principal Systems Architect"]}),re.jsxs("p",{children:[re.jsx("strong",{children:"Consolidated Sources:"})," Graphify-Labs/graphify (Apache-2.0), langchain-ai/openwiki (MIT), refactoringhq/tolaria (CR-GHA-06 Clean-Room), obsidianmd/obsidian-skills (MIT)"]}),re.jsxs("p",{children:[re.jsx("strong",{children:"Standard Price:"})," ",re.jsx("span",{className:"kpi",children:"R5,490.00"})," (549,000 ZAR cents / $299 USD)"]}),re.jsx("button",{className:"primary",onClick:()=>m.current?.close(),children:"Close"})]})]})]})}uM.createRoot(document.getElementById("root")).render(re.jsx(nM.StrictMode,{children:re.jsx(SR,{})}));
