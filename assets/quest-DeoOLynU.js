const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/hrl-screen-CABXQCfg.js","assets/three.core-CQy3YQN7.js","assets/scene-tsl-CGc1yyKd.js","assets/port-sails-DvdiTWMz.js","assets/island-veloci-CGKFBOq_.js","assets/preload-helper-CUvUBS2P.js","assets/island-trains-BlvXB26S.js","assets/island-trolley-DlLxJhO6.js","assets/island-coasters-yfOM-qaj.js","assets/island-flyers-J-N8vmhX.js","assets/studio-trains-5QRaUgUs.js","assets/express-Dpjv6DBc.js","assets/water-rides-DCzKE8Rx.js","assets/midway-jN__elDn.js","assets/expedition-D6c-NxTW.js","assets/guests-DDlIptHv.js","assets/guests-body-CNVEtneG.js","assets/gunzip-C-r3wVZs.js","assets/guests-cast-CSspF6dL.js","assets/grab-BOuQWlEk.js","assets/grab-night-B_eo-Zu4.js","assets/asset-route-BvRvbV4r.js","assets/blood-CLMJ7hez.js","assets/mode-CUTBc2Xu.js","assets/slide-DclYWrvS.js","assets/files-B70Rrf5U.js","assets/trex-D9G99__A.js"])))=>i.map(i=>d[i]);
import{$t as e,An as t,Ar as n,At as r,B as i,Bn as a,Bt as o,C as s,Cn as c,Cr as l,Ct as u,D as d,Dn as f,Dr as p,Dt as m,E as h,En as g,Er as _,Et as v,F as y,Fr as b,Ft as x,G as S,Gn as C,Gt as w,H as T,Hn as E,Ht as D,In as O,Ir as k,It as A,Jn as ee,Jt as j,K as te,Kn as ne,Kt as re,Ln as ie,Lr as M,Lt as N,M as P,Mn as ae,Mr as oe,Mt as F,N as I,Nn as se,Nr as ce,Nt as le,O as ue,On as de,Or as fe,Ot as L,P as pe,Pn as me,Pr as he,Pt as ge,Q as _e,Qt as ve,R as ye,Rn as be,Rr as xe,Rt as Se,S as Ce,Sr as R,St as we,T as Te,Tr as Ee,Tt as z,U as De,Un as Oe,Ut as ke,V as B,Vn as Ae,Vt as je,Wn as Me,Wt as V,Xt as Ne,Y as H,Yn as U,Yt as Pe,Z as Fe,Zt as Ie,_ as Le,_n as Re,_r as ze,_t as Be,ar as Ve,at as He,b as Ue,bn as We,br as Ge,c as Ke,ct as qe,d as Je,dr as Ye,dt as Xe,en as Ze,er as Qe,et as $e,fr as et,ft as tt,g as nt,gr as rt,gt as it,hr as at,ht as ot,i as st,ir as ct,it as lt,j as ut,jn as dt,jr as ft,jt as pt,k as mt,kr as ht,kt as gt,l as _t,ln as vt,lt as yt,m as bt,mr as xt,mt as St,n as Ct,nn as wt,nr as Tt,nt as Et,or as Dt,ot as Ot,p as kt,pn as At,pr as W,pt as jt,q as Mt,qn as Nt,qt as Pt,rr as Ft,rt as It,s as Lt,tn as Rt,tr as zt,u as Bt,ur as Vt,ut as Ht,v as G,vn as Ut,vr as Wt,vt as Gt,w as Kt,wn as qt,wr as Jt,wt as Yt,x as Xt,xn as Zt,xr as Qt,xt as $t,y as en,yn as tn,yr as nn,yt as rn,z as an,zn as on}from"./three.core-CQy3YQN7.js";import{t as sn}from"./asset-route-BvRvbV4r.js";import{t as cn}from"./preload-helper-CUvUBS2P.js";import{t as ln}from"./gunzip-C-r3wVZs.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function un(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function dn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,lights_fragment_begin:`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},q={common:{diffuse:{value:new G(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new u},alphaMap:{value:null},alphaMapTransform:{value:new u},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new u}},envmap:{envMap:{value:null},envMapRotation:{value:new u},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new u}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new u}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new u},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new u},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new u},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new u}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new u}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new u}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new R},probesMax:{value:new R},probesResolution:{value:new R}},points:{diffuse:{value:new G(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new u},alphaTest:{value:0},uvTransform:{value:new u}},sprite:{diffuse:{value:new G(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new u},alphaMap:{value:null},alphaMapTransform:{value:new u},alphaTest:{value:0}}},fn={basic:{uniforms:b([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:b([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:b([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:b([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:b([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:b([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:b([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:b([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:b([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:b([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:b([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new u},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new u}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:b([q.common,q.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:b([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};fn.physical={uniforms:b([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new u},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new u},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new u},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new u},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new u},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new u},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new u},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new u},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new u},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new u},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new u},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new u}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var pn={r:0,b:0,g:0},mn=new Yt,hn=new u;hn.set(-1,0,0,0,1,0,0,0,1);function gn(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new z(new _t(1,1,1),new U({name:`BackgroundCubeMaterial`,uniforms:fe(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hn),l.material.toneMapped=en.getTransfer(i.colorSpace)!==Nt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new z(new D(2,2),new U({name:`BackgroundMaterial`,uniforms:fe(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=en.getTransfer(i.colorSpace)!==Nt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(pn,ce(e)),n.buffers.color.setClear(pn.r,pn.g,pn.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function _n(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function vn(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function yn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(M(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&M(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function bn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new je,s=new u,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=d(e,t,0)},this.setState=function(t,o,s){let u=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||u===null||u.length===0||a&&!p)a?d(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=d(u,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function d(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var xn=4,Sn=6,Cn=20,wn=256,Tn=new Se,En=new G,Dn=null,On=0,kn=0,An=!1,jn=new R,Mn=new R,Nn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=jn}=i;Dn=this._renderer.getRenderTarget(),On=this._renderer.getActiveCubeFace(),kn=this._renderer.getActiveMipmapLevel(),An=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Dn,On,kn),this._renderer.xr.enabled=An,e.scissorTest=!1,In(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dn=this._renderer.getRenderTarget(),On=this._renderer.getActiveCubeFace(),kn=this._renderer.getActiveMipmapLevel(),An=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:te,format:Rt,colorSpace:it,depthBuffer:!1},r=Fn(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fn(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Pn(r)),this._blurMaterial=Rn(r,e,t),this._ggxMaterial=Ln(r,e,t)}return r}_compileMaterial(e){let t=new z(new Je,e);this._renderer.compile(t,Tn)}_sceneToCubeUV(e,t,n,r,i){let a=new o(90,1,t,n),s=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,d=l.toneMapping;l.getClearColor(En),l.toneMapping=0,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new z(new _t,new v({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let f=this._backgroundBox,p=f.material,m=!1,h=e.background;h?h.isColor&&(p.color.copy(h),e.background=null,m=!0):(p.color.copy(En),m=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,s[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+c[t],i.y,i.z)):n===1?(a.up.set(0,0,s[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+c[t],i.z)):(a.up.set(0,s[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+c[t]));let o=this._cubeSize;In(r,n*o,t>2?o:0,o,o),l.setRenderTarget(r),m&&l.render(f,a),l.render(e,a)}l.toneMapping=d,l.autoClear=u,e.background=h}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bn()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zn());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;In(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Tn)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-xn?n-d+xn:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,In(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Tn),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,In(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Tn)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];In(t,3*l*(r>this._lodMax-xn?r-this._lodMax+xn:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,Tn)}};function Pn(e){let t=[],n=[],r=e,i=e-xn+1+Sn;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?Mn.set(1,r,n):e===1?Mn.set(-n,1,-r):e===2?Mn.set(-n,r,1):e===3?Mn.set(-1,r,-n):e===4?Mn.set(-n,-1,r):Mn.set(n,r,-1),Mn.toArray(l,(e*6+t)*3)}}let u=new Je;u.setAttribute(`position`,new Bt(c,3)),u.setAttribute(`outputDirection`,new Bt(l,3)),n.push(new z(u,null)),r>xn&&r--}return{lodMeshes:n,sizeLods:t}}function Fn(e,t,n){let r=new _(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function In(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Ln(e,t,n){return new U({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:wn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Vn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Rn(e,t,n){return new U({name:`SphericalGaussianBlur`,defines:{SAMPLES:Cn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Vn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function zn(){return new U({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Vn(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Bn(){return new U({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Vn(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Hn=class extends _{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Te(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _t(5,5,5),i=new U({name:`CubemapFromEquirect`,uniforms:fe(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new z(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=jt),new s(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Un(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Hn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Nn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Nn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Wn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&xe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Gn(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?Ye:Vt)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Kn(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function qn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ft(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Jn(e,t,n){let r=new WeakMap,i=new l;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ue(h,p,m,u);g.type=T,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Qt(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Yn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Xn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Zn(e,t,n,r,i,a){let o=new _(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new Je;l.setAttribute(`position`,new B([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new B([0,2,0,0,2,0],2));let u=new me({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new z(l,u),f=new Se(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new _(t,n,{type:te,depthBuffer:!1,stencilBuffer:!1}),c=new _(t,n,{type:te,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<y.length;e++){let r=y[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},en.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=Xn[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(d,f),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var Qn=new Ve,$n=new pe(1,1),er=new ue,tr=new d,nr=new Te,rr=[],ir=[],ar=new Float32Array(16),or=new Float32Array(9),sr=new Float32Array(4);function cr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=rr[i];if(a===void 0&&(a=new Float32Array(i),rr[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function lr(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ur(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function dr(e,t){let n=ir[t];n===void 0&&(n=new Int32Array(t),ir[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function fr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function pr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lr(n,t))return;e.uniform2fv(this.addr,t),ur(n,t)}}function mr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(lr(n,t))return;e.uniform3fv(this.addr,t),ur(n,t)}}function hr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lr(n,t))return;e.uniform4fv(this.addr,t),ur(n,t)}}function gr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lr(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ur(n,t)}else{if(lr(n,r))return;sr.set(r),e.uniformMatrix2fv(this.addr,!1,sr),ur(n,r)}}function _r(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lr(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ur(n,t)}else{if(lr(n,r))return;or.set(r),e.uniformMatrix3fv(this.addr,!1,or),ur(n,r)}}function vr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lr(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ur(n,t)}else{if(lr(n,r))return;ar.set(r),e.uniformMatrix4fv(this.addr,!1,ar),ur(n,r)}}function yr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function br(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lr(n,t))return;e.uniform2iv(this.addr,t),ur(n,t)}}function xr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lr(n,t))return;e.uniform3iv(this.addr,t),ur(n,t)}}function Sr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lr(n,t))return;e.uniform4iv(this.addr,t),ur(n,t)}}function Cr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function wr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lr(n,t))return;e.uniform2uiv(this.addr,t),ur(n,t)}}function Tr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lr(n,t))return;e.uniform3uiv(this.addr,t),ur(n,t)}}function Er(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lr(n,t))return;e.uniform4uiv(this.addr,t),ur(n,t)}}function Dr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?($n.compareFunction=n.isReversedDepthBuffer()?518:515,a=$n):a=Qn,n.setTexture2D(t||a,i)}function Or(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||tr,i)}function kr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||nr,i)}function Ar(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||er,i)}function jr(e){switch(e){case 5126:return fr;case 35664:return pr;case 35665:return mr;case 35666:return hr;case 35674:return gr;case 35675:return _r;case 35676:return vr;case 5124:case 35670:return yr;case 35667:case 35671:return br;case 35668:case 35672:return xr;case 35669:case 35673:return Sr;case 5125:return Cr;case 36294:return wr;case 36295:return Tr;case 36296:return Er;case 35678:case 36198:case 36298:case 36306:case 35682:return Dr;case 35679:case 36299:case 36307:return Or;case 35680:case 36300:case 36308:case 36293:return kr;case 36289:case 36303:case 36311:case 36292:return Ar}}function Mr(e,t){e.uniform1fv(this.addr,t)}function Nr(e,t){let n=cr(t,this.size,2);e.uniform2fv(this.addr,n)}function Pr(e,t){let n=cr(t,this.size,3);e.uniform3fv(this.addr,n)}function Fr(e,t){let n=cr(t,this.size,4);e.uniform4fv(this.addr,n)}function Ir(e,t){let n=cr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Lr(e,t){let n=cr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Rr(e,t){let n=cr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function zr(e,t){e.uniform1iv(this.addr,t)}function Br(e,t){e.uniform2iv(this.addr,t)}function Vr(e,t){e.uniform3iv(this.addr,t)}function Hr(e,t){e.uniform4iv(this.addr,t)}function Ur(e,t){e.uniform1uiv(this.addr,t)}function Wr(e,t){e.uniform2uiv(this.addr,t)}function Gr(e,t){e.uniform3uiv(this.addr,t)}function Kr(e,t){e.uniform4uiv(this.addr,t)}function qr(e,t,n){let r=this.cache,i=t.length,a=dr(n,i);lr(r,a)||(e.uniform1iv(this.addr,a),ur(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?$n:Qn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Jr(e,t,n){let r=this.cache,i=t.length,a=dr(n,i);lr(r,a)||(e.uniform1iv(this.addr,a),ur(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||tr,a[e])}function Yr(e,t,n){let r=this.cache,i=t.length,a=dr(n,i);lr(r,a)||(e.uniform1iv(this.addr,a),ur(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||nr,a[e])}function Xr(e,t,n){let r=this.cache,i=t.length,a=dr(n,i);lr(r,a)||(e.uniform1iv(this.addr,a),ur(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||er,a[e])}function Zr(e){switch(e){case 5126:return Mr;case 35664:return Nr;case 35665:return Pr;case 35666:return Fr;case 35674:return Ir;case 35675:return Lr;case 35676:return Rr;case 5124:case 35670:return zr;case 35667:case 35671:return Br;case 35668:case 35672:return Vr;case 35669:case 35673:return Hr;case 5125:return Ur;case 36294:return Wr;case 36295:return Gr;case 36296:return Kr;case 35678:case 36198:case 36298:case 36306:case 35682:return qr;case 35679:case 36299:case 36307:return Jr;case 35680:case 36300:case 36308:case 36293:return Yr;case 36289:case 36303:case 36311:case 36292:return Xr}}var Qr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jr(t.type)}},$r=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zr(t.type)}},ei=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ti=/(\w+)(\])?(\[|\.)?/g;function ni(e,t){e.seq.push(t),e.map[t.id]=t}function ri(e,t,n){let r=e.name,i=r.length;for(ti.lastIndex=0;;){let a=ti.exec(r),o=ti.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ni(n,l===void 0?new Qr(s,e,t):new $r(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ei(s),ni(n,e)),n=e}}}var ii=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ri(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ai(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var oi=37297,si=0;function ci(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var li=new u;function ui(e){en._getMatrix(li,en.workingColorSpace,e);let t=`mat3( ${li.elements.map(e=>e.toFixed(4))} )`;switch(en.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Nt:return[t,`sRGBTransferOETF`];default:return M(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function di(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ci(e.getShaderSource(t),r)}return i}function fi(e,t){let n=ui(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var pi={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function mi(e,t){let n=pi[t];return n===void 0?(M(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var hi=new R;function gi(){return en.getLuminanceCoefficients(hi),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${hi.x.toFixed(4)}, ${hi.y.toFixed(4)}, ${hi.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function _i(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(bi).join(`
`)}function vi(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function yi(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function bi(e){return e!==``}function xi(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Si(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ci=/^[ \t]*#include +<([\w\d./]+)>/gm;function wi(e){return e.replace(Ci,Ei)}var Ti=new Map;function Ei(e,t){let n=K[t];if(n===void 0){let e=Ti.get(t);if(e!==void 0)n=K[e],M(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return wi(n)}var Di=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oi(e){return e.replace(Di,ki)}function ki(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ai(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ji={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Mi(e){return ji[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ni={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Pi(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Ni[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var Fi={302:`ENVMAP_MODE_REFRACTION`};function Ii(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Fi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Li={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ri(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Li[e.combine]||`ENVMAP_BLENDING_NONE`}function zi(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Bi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Mi(n),l=Pi(n),u=Ii(n),d=Ri(n),f=zi(n),p=_i(n),m=vi(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(bi).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(bi).join(`
`),_.length>0&&(_+=`
`)):(g=[Ai(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(bi).join(`
`),_=[Ai(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:mi(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,fi(`linearToOutputTexel`,n.outputColorSpace),gi(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(bi).join(`
`)),o=wi(o),o=xi(o,n),o=Si(o,n),s=wi(s),s=xi(s,n),s=Si(s,n),o=Oi(o),s=Oi(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=ai(i,i.VERTEX_SHADER,y),S=ai(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=di(i,x,`vertex`),n=di(i,S,`fragment`);ft(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):M(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new ii(i,h),T=yi(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,oi)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=si++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Vi=0,Hi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ui(e),t.set(e,n)),n}},Ui=class{constructor(e){this.id=Vi++,this.code=e,this.usedTimes=0}};function Wi(e){return e===1030||e===37490||e===36285}function Gi(e,t,n,r,i,a){let o=new qe,s=new Hi,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&M(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=fn[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=h.isInstancedMesh===!0,ne=h.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,N=!!x,P=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,I=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.dispersion>0,L=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ue&&!!i.anisotropyMap,_e=de&&!!i.clearcoatMap,ve=de&&!!i.clearcoatNormalMap,ye=de&&!!i.clearcoatRoughnessMap,be=pe&&!!i.iridescenceMap,xe=pe&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,Ce=me&&!!i.sheenRoughnessMap,R=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=he&&!!i.transmissionMap,z=he&&!!i.thicknessMap,De=!!i.gradientMap,Oe=!!i.alphaMap,ke=i.alphaTest>0,B=!!i.alphaHash,Ae=!!i.extensions,je=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(je=e.toneMapping);let Me={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ne,batchingColor:ne&&h._colorsTexture!==null,instancing:te,instancingColor:te&&h.instanceColor!==null,instancingMorph:te&&h.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:en.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:N,envMapMode:N&&x.mapping,envMapCubeUVHeight:S,aoMap:P,lightMap:ae,bumpMap:oe,normalMap:F,displacementMap:I,emissiveMap:se,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&Wi(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ge,clearcoat:de,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,dispersion:fe,retroreflection:L,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:R,specularColorMap:we,specularIntensityMap:Te,transmission:he,transmissionMap:Ee,thicknessMap:z,gradientMap:De,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ke,alphaHash:B,combine:i.combine,mapUv:re&&m(i.map.channel),aoMapUv:P&&m(i.aoMap.channel),lightMapUv:ae&&m(i.lightMap.channel),bumpMapUv:oe&&m(i.bumpMap.channel),normalMapUv:F&&m(i.normalMap.channel),displacementMapUv:I&&m(i.displacementMap.channel),emissiveMapUv:se&&m(i.emissiveMap.channel),metalnessMapUv:ce&&m(i.metalnessMap.channel),roughnessMapUv:le&&m(i.roughnessMap.channel),anisotropyMapUv:ge&&m(i.anisotropyMap.channel),clearcoatMapUv:_e&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&m(i.sheenRoughnessMap.channel),specularMapUv:R&&m(i.specularMap.channel),specularColorMapUv:we&&m(i.specularColorMap.channel),specularIntensityMapUv:Te&&m(i.specularIntensityMap.channel),transmissionMapUv:Ee&&m(i.transmissionMap.channel),thicknessMapUv:z&&m(i.thicknessMap.channel),alphaMapUv:Oe&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(re||Oe),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&en.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&en.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ae&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=fn[t];n=et.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Bi(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Ki(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function qi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ji(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Yi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||qi),r.length>1&&r.sort(t||Ji),i.length>1&&i.sort(t||Ji)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Xi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Yi,e.set(t,[i])):n>=r.length?(i=new Yi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Zi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new G};break;case`SpotLight`:n={position:new R,direction:new R,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}function Qi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var $i=0;function ea(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ta(e){let t=new Zi,n=Qi(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new R);let i=new R,a=new Yt,o=new Yt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ea);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=$i++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function na(e){let t=new ta(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function ra(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new na(e),t.set(n,[a])):r>=i.length?(a=new na(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ia=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aa=`uniform sampler2D shadow_pass;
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
}`,oa=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],sa=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],ca=new Yt,la=new R,ua=new R;function da(e,t,n){let r=new De,i=new Qt,a=new Qt,o=new l,s=new m,c=new L,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new U({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:ia,fragmentShader:aa}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute(`position`,new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new z(g,p),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,s){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(M(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=b!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0){M(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;i.copy(u.mapSize);let m=u.getFrameExtents();i.multiply(m),a.copy(u.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/m.x),i.x=a.x*m.x,u.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/m.y),i.y=a.y*m.y,u.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=h,u.map===null||p===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){M(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new _(i.x,i.y,{format:ae,type:te,minFilter:jt,magFilter:jt,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new pe(i.x,i.y,T),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=P,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=le,u.map.depthTexture.magFilter=le}else l.isPointLight?(u.map=new Hn(i.x),u.map.depthTexture=new Kt(i.x,ze)):(u.map=new _(i.x,i.y),u.map.depthTexture=new pe(i.x,i.y,ze)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=P,this.type===1?(u.map.depthTexture.compareFunction=h?518:515,u.map.depthTexture.minFilter=jt,u.map.depthTexture.magFilter=jt):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=le,u.map.depthTexture.magFilter=le);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==i.x||u.map.height!==i.y)&&u.map.setSize(i.x,i.y);let g=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,s);for(let t=0;t<g;t++){let i=u.getCamera(t);if(l.isPointLight){let e=u.camera,n=u.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),la.setFromMatrixPosition(l.matrixWorld),e.position.copy(la),ua.copy(e.position),ua.add(oa[t]),e.up.copy(sa[t]),e.lookAt(ua),e.updateMatrixWorld(),n.makeTranslation(-la.x,-la.y,-la.z),ca.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(ca,e.coordinateSystem,e.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=u.getFrustum(t),C(n,s,i,l,this.type)}u.isPointLightShadow!==!0&&this.type===3&&x(u,s),u.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(c,l,u)};function x(n,r){let a=t.update(v);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new _(i.x,i.y,{format:ae,type:te}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,v,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,v,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function C(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=S(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=S(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)C(c[e],i,a,o,s)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function fa(e,t){function n(){let t=!1,n=new l,r=null,i=new l(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,o=null,s=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=s;s=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=a[t]),o!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}o=t}},setLocked:function(e){n=e},setClear:function(t){s!==t&&(s=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,o=null,s=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let o=new n,s=new r,c=new i,u=new WeakMap,d=new WeakMap,f={},p={},m={},h=new WeakMap,g=[],_=null,v=!1,y=null,b=null,x=null,S=null,C=null,w=null,T=null,E=new G(0,0,0),D=0,O=!1,k=null,A=null,ee=null,j=null,te=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,ie=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),re=ie>=2):(ie=parseFloat(/^WebGL (\d)/.exec(M)[1]),re=ie>=1);let N=null,P={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),F=new l().fromArray(ae),I=new l().fromArray(oe);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),c.setClear(0),le(e.DEPTH_TEST),s.setFunc(3),_e(!1),ve(1),le(e.CULL_FACE),he(0);function le(t){f[t]!==!0&&(e.enable(t),f[t]=!0)}function ue(t){f[t]!==!1&&(e.disable(t),f[t]=!1)}function de(t,n){return m[t]!==n&&(e.bindFramebuffer(t,n),m[t]=n,t===e.DRAW_FRAMEBUFFER&&(m[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(m[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=g,i=!1;if(t){r=h.get(n),r===void 0&&(r=[],h.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function L(t){return _!==t&&(e.useProgram(t),_=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)v===!0&&(ue(e.BLEND),v=!1);else if(v===!1&&(le(e.BLEND),v=!0),t!==5){if(t!==y||u!==O){if((b!==100||C!==100)&&(e.blendEquation(e.FUNC_ADD),b=100,C=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ft(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ft(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ft(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ft(`WebGLState: Invalid blending: `,t)}x=null,S=null,w=null,T=null,E.set(0,0,0),D=0,y=t,O=u}}else a||=n,o||=r,s||=i,(n!==b||a!==C)&&(e.blendEquationSeparate(pe[n],pe[a]),b=n,C=a),(r!==x||i!==S||o!==w||s!==T)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),x=r,S=i,w=o,T=s),(c.equals(E)===!1||l!==D)&&(e.blendColor(c.r,c.g,c.b,l),E.copy(c),D=l),y=t,O=!1}function ge(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),s.setFunc(t.depthFunc),s.setTest(t.depthTest),s.setMask(t.depthWrite),o.setMask(t.colorWrite);let i=t.stencilWrite;c.setTest(i),i&&(c.setMask(t.stencilWriteMask),c.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),c.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){k!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),k=t)}function ve(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==A&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),A=t}function ye(t){t!==ee&&(re&&e.lineWidth(t),ee=t)}function be(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(j!==n||te!==r)&&(j=n,te=r,s.getReversed()&&(n=-n),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function xe(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+ne-1),N!==t&&(e.activeTexture(t),N=t)}function Ce(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+ne-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function R(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){ft(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){ft(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){ft(`WebGLState:`,e)}}function z(){try{e.texSubImage3D(...arguments)}catch(e){ft(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ft(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ft(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){ft(`WebGLState:`,e)}}function B(){try{e.texStorage3D(...arguments)}catch(e){ft(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){ft(`WebGLState:`,e)}}function je(){try{e.texImage3D(...arguments)}catch(e){ft(`WebGLState:`,e)}}function Me(t){return p[t]===void 0?e.getParameter(t):p[t]}function V(t,n){p[t]!==n&&(e.pixelStorei(t,n),p[t]=n)}function Ne(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))}function H(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))}function U(t,n){let r=d.get(n);r===void 0&&(r=new WeakMap,d.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Pe(t,n){let r=d.get(n).get(t);u.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),u.set(n,r))}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},p={},N=null,P={},m={},h=new WeakMap,g=[],_=null,v=!1,y=null,b=null,x=null,S=null,C=null,w=null,T=null,E=new G(0,0,0),D=0,O=!1,k=null,A=null,ee=null,j=null,te=null,F.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),c.reset()}return{buffers:{color:o,depth:s,stencil:c},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:L,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:R,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:Ae,texImage3D:je,pixelStorei:V,getParameter:Me,updateUBOMapping:U,uniformBlockBinding:Pe,texStorage2D:ke,texStorage3D:B,texSubImage2D:Ee,texSubImage3D:z,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Ne,viewport:H,reset:Fe}}function pa(e,t,r,i,a,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Qt,d=new WeakMap,f=new Set,p,m=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function g(e,t){return h?new OffscreenCanvas(e,t):n(`canvas`)}function _(e,t,n){let r=1,i=ke(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=g(n,a));let o=t?g(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),M(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&M(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function v(e){return e.generateMipmaps}function y(t){e.generateMipmap(t)}function b(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];M(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||M(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Be:en.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,M(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return v(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=e.target;t.removeEventListener(`dispose`,T),D(t),t.isVideoTexture&&d.delete(t),t.isHTMLTexture&&f.delete(t)}function E(e){let t=e.target;t.removeEventListener(`dispose`,E),k(t)}function D(e){let t=i.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=m.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&O(e),Object.keys(r).length===0&&m.delete(n)}i.remove(e)}function O(t){let n=i.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,a=m.get(r);delete a[n.__cacheKey],s.memory.textures--}function k(t){let n=i.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),i.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=i.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),i.remove(r[t])}i.remove(t)}let A=0;function ee(){A=0}function j(){return A}function te(e){A=e}function ne(){let e=A;return e>=a.maxTextures&&M(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),A+=1,e}function re(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ie(t,n){let a=i.get(t);if(t.isVideoTexture&&De(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)M(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)M(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,n);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+n)}function N(t,n){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,n):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),r.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+n))}function P(t,n){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,n):r.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+n)}function ae(t,n){let a=i.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?he(a,t,n):r.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+n)}let se={[on]:e.REPEAT,[Le]:e.CLAMP_TO_EDGE,[F]:e.MIRRORED_REPEAT},ce={[le]:e.NEAREST,[x]:e.NEAREST_MIPMAP_NEAREST,[ge]:e.NEAREST_MIPMAP_LINEAR,[jt]:e.LINEAR,[ot]:e.LINEAR_MIPMAP_NEAREST,[St]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&M(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,se[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,a.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,T));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let o=re(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&O(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function L(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,n,i,a){let o=t.updateRanges;if(o.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,i,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=L(r.start,n.width,4),c=L(t.start,n.width,4);r.start<=i+1&&a===c&&L(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=r.getParameter(e.UNPACK_ROW_LENGTH),l=r.getParameter(e.UNPACK_SKIP_PIXELS),u=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;r.pixelStorei(e.UNPACK_SKIP_PIXELS,u),r.pixelStorei(e.UNPACK_SKIP_ROWS,d),r.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,n.data)}t.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,c),r.pixelStorei(e.UNPACK_SKIP_PIXELS,l),r.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function me(t,n,s){let c=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,n),u=n.source;r.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=i.get(u);if(u.version!==d.__version||l===!0){if(r.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=en.getPrimaries(en.workingColorSpace),i=n.colorSpace===``?null:en.getPrimaries(n.colorSpace),a=n.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=_(n.image,!1,a.maxTextureSize);t=Oe(n,t);let i=o.convert(n.format,n.colorSpace),p=o.convert(n.type),m=S(n.internalFormat,i,p,n.normalized,n.colorSpace,n.isVideoTexture);de(c,n);let h,g=n.mipmaps,b=n.isVideoTexture!==!0,x=d.__version===void 0||l===!0,T=u.dataReady,E=w(n,t);if(n.isDepthTexture)m=C(n.format===I,n.type),x&&(b?r.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):r.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,i,p,null));else if(n.isDataTexture){if(g.length>0){b&&x&&r.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],b?T&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,i,p,h.data):r.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,i,p,h.data);n.generateMipmaps=!1}else b?(x&&r.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&pe(n,t,i,p)):r.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,i,p,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){b&&x&&r.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let a=0,o=g.length;a<o;a++)if(h=g[a],n.format!==1023){if(i!==null){if(b){if(T){if(n.layerUpdates.size>0){let t=oe(h.width,h.height,n.format,n.type);for(let o of n.layerUpdates){let n=h.data.subarray(o*t/h.data.BYTES_PER_ELEMENT,(o+1)*t/h.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,h.width,h.height,1,i,n)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,h.width,h.height,t.depth,i,h.data)}}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,m,h.width,h.height,t.depth,0,h.data,0,0)}else M(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else b?T&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,h.width,h.height,t.depth,i,p,h.data):r.texImage3D(e.TEXTURE_2D_ARRAY,a,m,h.width,h.height,t.depth,0,i,p,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{b&&x&&r.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,a=g.length;t<a;t++)h=g[t],n.format===1023?b?T&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,i,p,h.data):r.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,i,p,h.data):i===null?M(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):b?T&&r.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,i,h.data):r.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(b){if(x&&r.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(n.layerUpdates.size>0){let a=oe(t.width,t.height,n.format,n.type);for(let o of n.layerUpdates){let n=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,i,p,n)}n.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,i,p,t.data)}}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,i,p,t.data)}else if(n.isData3DTexture)b?(x&&r.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,i,p,t.data)):r.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,i,p,t.data);else if(n.isFramebufferTexture){if(x){if(b)r.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let n=t.width,a=t.height;for(let t=0;t<E;t++)r.texImage2D(e.TEXTURE_2D,t,m,n,a,0,i,p,null),n>>=1,a>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),f.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(b&&x){let t=ke(g[0]);r.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],b?T&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,i,p,h):r.texImage2D(e.TEXTURE_2D,t,m,i,p,h);n.generateMipmaps=!1}else if(b){if(x){let n=ke(t);r.texStorage2D(e.TEXTURE_2D,E,m,n.width,n.height)}T&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,i,p,t)}else r.texImage2D(e.TEXTURE_2D,0,m,i,p,t);v(n)&&y(c),d.__version=u.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function he(t,n,s){if(n.image.length!==6)return;let c=fe(t,n),l=n.source;r.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=i.get(l);if(l.version!==u.__version||c===!0){r.activeTexture(e.TEXTURE0+s);let t=en.getPrimaries(en.workingColorSpace),i=n.colorSpace===``?null:en.getPrimaries(n.colorSpace),d=n.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=n.isCompressedTexture||n.image[0].isCompressedTexture,p=n.image[0]&&n.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=_(n.image[e],!0,a.maxCubemapSize):m[e]=p?n.image[e].image:n.image[e],m[e]=Oe(n,m[e]);let h=m[0],g=o.convert(n.format,n.colorSpace),b=o.convert(n.type),x=S(n.internalFormat,g,b,n.normalized,n.colorSpace),C=n.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=w(n,h);de(e.TEXTURE_CUBE_MAP,n);let O;if(f){C&&T&&r.texStorage2D(e.TEXTURE_CUBE_MAP,D,x,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let i=0;i<O.length;i++){let a=O[i];n.format===1023?C?E&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,b,a.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,x,a.width,a.height,0,g,b,a.data):g===null?M(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):C?E&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,x,a.width,a.height,0,a.data)}}}else{if(O=n.mipmaps,C&&T){O.length>0&&D++;let t=ke(m[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,D,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){C?E&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,b,m[t].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,b,m[t].data);for(let n=0;n<O.length;n++){let i=O[n].image[t].image;C?E&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,i.width,i.height,g,b,i.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,x,i.width,i.height,0,g,b,i.data)}}else{C?E&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,b,m[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,b,m[t]);for(let n=0;n<O.length;n++){let i=O[n];C?E&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,b,i.image[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,x,g,b,i.image[t])}}}v(n)&&y(e.TEXTURE_CUBE_MAP),u.__version=l.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function _e(t,n,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=S(a.internalFormat,d,f,a.normalized,a.colorSpace),m=i.get(n),h=i.get(a);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>u),i=Math.max(1,n.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?r.texImage3D(l,u,p,t,i,n.depth,0,d,f,null):r.texImage2D(l,u,p,t,i,0,d,f,null)}r.bindFramebuffer(e.FRAMEBUFFER,t),z(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,Ee(n)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),r.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;z(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=S(a.internalFormat,s,l,a.normalized,a.colorSpace);z(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,n,a){let s=n.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=i.get(n.depthTexture);if(l.__renderTarget=n,(!l.__webglTexture||n.depthTexture.image.width!==n.width||n.depthTexture.image.height!==n.height)&&(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),s){if(l.__webglInit===void 0&&(l.__webglInit=!0,n.depthTexture.addEventListener(`dispose`,T)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),r.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),de(e.TEXTURE_CUBE_MAP,n.depthTexture);let t=o.convert(n.depthTexture.format),i=o.convert(n.depthTexture.type),a;n.depthTexture.format===1026?a=e.DEPTH_COMPONENT24:n.depthTexture.format===1027&&(a=e.DEPTH24_STENCIL8);for(let r=0;r<6;r++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0,a,n.width,n.height,0,t,i,null)}}else ie(n.depthTexture,0);let u=l.__webglTexture,d=Ee(n),f=s?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)z(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(n.depthTexture.format===1027)z(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let n=i.get(t),a=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(n.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?ye(n.__webglFramebuffer[0],t,0):ye(n.__webglFramebuffer,t,0)}}else if(a){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]===void 0)n.__webglDepthbuffer[i]=e.createRenderbuffer(),ve(n.__webglDepthbuffer[i],t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,a)}}else{let i=t.texture.mipmaps;if(i&&i.length>0?r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ve(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}r.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){let a=i.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&be(t)}function Se(t){let n=t.texture,a=i.get(t),c=i.get(n);t.addEventListener(`dispose`,E);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=n.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let r=0;r<n.mipmaps.length;r++)a.__webglFramebuffer[t][r]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=i.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&z(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=S(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(a.__webglDepthRenderbuffer,t,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){r.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,n);for(let r=0;r<6;r++)if(n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)_e(a.__webglFramebuffer[r][i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else _e(a.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);v(n)&&y(e.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(d){for(let n=0,o=l.length;n<o;n++){let o=l[n],s=i.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(c,s.__webglTexture),de(c,o),_e(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+n,c,0),v(o)&&y(c)}r.unbindTexture()}else{let i=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(i=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(i,c.__webglTexture),de(i,n),n.mipmaps&&n.mipmaps.length>0)for(let r=0;r<n.mipmaps.length;r++)_e(a.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,i,r);else _e(a.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,i,0);v(n)&&y(i),r.unbindTexture()}t.depthBuffer&&be(t)}function Ce(e){let t=e.textures;for(let n=0,a=t.length;n<a;n++){let a=t[n];if(v(a)){let t=b(e),n=i.get(a).__webglTexture;r.bindTexture(t,n),y(t),r.unbindTexture()}}}let R=[],we=[];function Te(t){if(t.samples>0){if(z(t)===!1){let n=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=i.get(t),d=n.length>1;if(d)for(let t=0;t<n.length;t++)r.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let r=0;r<n.length;r++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[r]);let t=i.get(n[r]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(R.length=0,we.length=0,R.push(e.COLOR_ATTACHMENT0+r),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(R.push(c),we.push(c),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,we)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,R))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<n.length;t++){r.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=i.get(n[t]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Ee(e){return Math.min(a.maxSamples,e.samples)}function z(e){let n=i.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function De(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function Oe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(en.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&M(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ft(`WebGLTextures: Unsupported texture color space:`,n)),t}function ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=ne,this.resetTextureUnits=ee,this.getTextureUnits=j,this.setTextureUnits=te,this.setTexture2D=ie,this.setTexture2DArray=N,this.setTexture3D=P,this.setTextureCube=ae,this.rebindTextures=xe,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=z,this.isReversedDepthBuffer=function(){return r.buffers.depth.getReversed()}}function ma(e,t){function n(n,r=``){let i,a=en.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ha=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ga=`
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

}`,_a=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new an(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new U({vertexShader:ha,fragmentShader:ga,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new z(new D(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},va=class extends ye{constructor(e,t){super();let n=this,r=null,i=1,a=null,s=`local-floor`,c=1,u=null,d=null,f=null,m=null,h=null,g=null,v=typeof XRWebGLBinding<`u`,y=new _a,b={},x=t.getContextAttributes(),S=null,C=null,w=[],T=[],E=new Qt,D=null,O=null,k=new o;k.viewport=new l;let A=new o;A.viewport=new l;let ee=[k,A],j=new st,te=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new p,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new p,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new p,w[e]=t),t.getHandSpace()};function re(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}te=null,ne=null,y.reset();for(let e in b)delete b[e];if(e.setRenderTarget(S),h=null,m=null,f=null,r=null,C=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&M(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&M(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return m===null?h:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(o){if(r=o,r!==null){if(S=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,N),x.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),v&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;x.depth&&(o=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=x.stencil?I:P,a=x.stencil?at:ze);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};f=this.getBinding(),m=f.createProjectionLayer(s),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),C=new _(m.textureWidth,m.textureHeight,{format:Rt,type:W,depthTexture:new pe(m.textureWidth,m.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let n={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:i};h=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),C=new _(h.framebufferWidth,h.framebufferHeight,{format:Rt,type:W,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(s),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}let ae=new R,oe=new R;function F(e,t,n){ae.setFromMatrixPosition(t.matrixWorld),oe.setFromMatrixPosition(n.matrixWorld);let r=ae.distanceTo(oe),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;y.texture!==null&&(y.depthNear>0&&(t=y.depthNear),y.depthFar>0&&(n=y.depthFar)),j.near=A.near=k.near=t,j.far=A.far=k.far=n,(te!==j.near||ne!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),te=j.near,ne=j.far),j.layers.mask=e.layers.mask|6,k.layers.mask=j.layers.mask&-5,A.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);a.length===2?F(j,k,A):j.projectionMatrix.copy(k.projectionMatrix),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ne*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(m!==null||h!==null)return c},this.setFoveation=function(e){c=e,m!==null&&(m.fixedFoveation=e),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=e)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(j)},this.getCameraTexture=function(e){return b[e]};let le=null;function ue(t,i){if(d=i.getViewerPose(u||a),g=i,d!==null){let t=d.views;h!==null&&(e.setRenderTargetFramebuffer(C,h.framebuffer),e.setRenderTarget(C));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(h!==null)a=h.getViewport(r);else{let t=f.getViewSubImage(m,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(C,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(C))}let s=ee[n];s===void 0&&(s=new o,s.layers.enable(n),s.viewport=new l,ee[n]=s),s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.projectionMatrix.fromArray(r.projectionMatrix),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(s.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(s)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&v){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&y.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&v){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=b[n];e||(e=new an,b[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=T[e],n=w[e];t!==null&&n!==void 0&&n.update(t,i,u||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),g=null}let de=new un;de.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},ya=new Yt,ba=new u;ba.set(-1,0,0,0,1,0,0,0,1);function xa(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ce(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ya.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ba),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Sa(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return ft(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?M(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):M(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var Ca=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wa=null;function Ta(){return wa===null&&(wa=new mt(Ca,16,16,ae,te),wa.name=`DFG_LUT`,wa.minFilter=jt,wa.magFilter=jt,wa.wrapS=Le,wa.wrapT=Le,wa.generateMipmaps=!1,wa.needsUpdate=!0),wa}var Ea=class{constructor(e={}){let{canvas:t=ht(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=W}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=p,g=new Set([wt,se,be]),v=new Set([W,ze,Ge,at,Wt,nn]),y=new Uint32Array(4),b=new Int32Array(4),x=new R,S=null,C=null,w=[],T=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,O=!1,A=null,ee=null,j=null,re=null;this._outputColorSpace=ne;let ie=0,N=0,P=null,ae=-1,oe=null,F=new l,I=new l,ce=null,le=new G(0),ue=0,de=t.width,fe=t.height,L=1,pe=null,me=null,ge=new l(0,0,de,fe),_e=new l(0,0,de,fe),ve=!1,ye=new De,xe=!1,Se=!1,Ce=new Yt,we=new R,Te=new l,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function ke(){return P===null?L:1}let B=n;function Ae(e,n){return t.getContext(e,n)}let je,Me,V,Ne,H,U,Pe,Fe,Ie,Le,Re,Be,Ve,He,Ue,We,Ke,qe,Je,Ye,Xe,Ze,Qe;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,tt,!1),t.addEventListener(`webglcontextrestored`,nt,!1),t.addEventListener(`webglcontextcreationerror`,rt,!1),B===null){let t=`webgl2`;if(B=Ae(t,e),B===null)throw Ae(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}$e()}catch(e){throw t.removeEventListener(`webglcontextlost`,tt,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),ft(`WebGLRenderer: `+e.message),e}function $e(){je=new Wn(B),je.init(),Xe=new ma(B,je),Me=new yn(B,je,e,Xe),V=new fa(B,je),Me.reversedDepthBuffer&&f&&V.buffers.depth.setReversed(!0),ee=B.createFramebuffer(),j=B.createFramebuffer(),re=B.createFramebuffer(),Ne=new qn(B),H=new Ki,U=new pa(B,je,V,H,Me,Xe,Ne),Pe=new Un(D),Fe=new dn(B),Ze=new _n(B,Fe),Ie=new Gn(B,Fe,Ne,Ze),Le=new Yn(B,Ie,Fe,Ze,Ne),qe=new Jn(B,Me,U),Ue=new bn(H),Re=new Gi(D,Pe,je,Me,Ze,Ue),Be=new xa(D,H),Ve=new Xi,He=new ra(je),Ke=new gn(D,Pe,V,Le,m,s),We=new da(D,Le,Me),Qe=new Sa(B,Ne,Me,V),Je=new vn(B,je,Ne),Ye=new Kn(B,je,Ne),Ne.programs=Re.programs,D.capabilities=Me,D.extensions=je,D.properties=H,D.renderLists=Ve,D.shadowMap=We,D.state=V,D.info=Ne}h!==1009&&(E=new Zn(h,t.width,t.height,o,r,i));let et=new va(D,B);this.xr=et,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=je.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=je.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&(L=e,this.setSize(de,fe,!1))},this.getSize=function(e){return e.set(de,fe)},this.setSize=function(e,n,r=!0){et.isPresenting?M(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,fe=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(de*L,fe*L).floor()},this.setDrawingBufferSize=function(e,n,r){de=e,fe=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(h===1009)ft(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){M(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}E.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),V.viewport(F.copy(ge).multiplyScalar(L).round())},this.getScissor=function(e){return e.copy(_e)},this.setScissor=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),V.scissor(I.copy(_e).multiplyScalar(L).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){V.setScissorTest(ve=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=g.has(t)}if(e){let e=P.texture.type,t=v.has(e),n=Ke.getClearColor(),r=Ke.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,B.clearBufferuiv(B.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,B.clearBufferiv(B.COLOR,0,b))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),A=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tt,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),Ke.dispose(),Ve.dispose(),He.dispose(),H.dispose(),Pe.dispose(),Le.dispose(),Ze.dispose(),Qe.dispose(),Re.dispose(),et.dispose(),et.removeEventListener(`sessionstart`,dt),et.removeEventListener(`sessionend`,pt),mt.stop()};function tt(e){e.preventDefault(),he(`WebGLRenderer: Context Lost.`),O=!0}function nt(){he(`WebGLRenderer: Context Restored.`),O=!1;let e=Ne.autoReset,t=We.enabled,n=We.autoUpdate,r=We.needsUpdate,i=We.type;$e(),Ne.autoReset=e,We.enabled=t,We.autoUpdate=n,We.needsUpdate=r,We.type=i}function rt(e){ft(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function it(e){let t=e.target;t.removeEventListener(`dispose`,it),ot(t)}function ot(e){st(e),H.remove(e)}function st(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){Re.releaseProgram(e)}),e.isShaderMaterial&&Re.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=z);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ie.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ze.setup(i,r,s,n,c);let h,g=Je;if(c!==null&&(h=Fe.get(c),g=Ye,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ke()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ke()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(je.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Fe.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ct(e,t,n,r){A!==null&&e.isNodeMaterial&&A.setObject(r,e),xe===!0&&Ue.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xt(e,t,r),e.side=0,e.needsUpdate=!0,xt(e,t,r),e.side=2):xt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),A!==null&&A.renderStart(e,t,n),C=He.get(n),C.init(t),T.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights(),A!==null&&A.updateLights(C.state.lightsArray),Se=this.localClippingEnabled,xe=Ue.init(this.clippingPlanes,Se),xe===!0&&Ue.setGlobalState(this.clippingPlanes,t),A!==null&&We.render(C.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ct(o,n,t,e),r.add(o)}else ct(i,n,t,e),r.add(i)}}),C=T.pop(),A!==null&&A.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}je.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let lt=null;function ut(e){lt&&lt(e)}function dt(){mt.stop()}function pt(){mt.start()}let mt=new un;mt.setAnimationLoop(ut),typeof self<`u`&&mt.setContext(self),this.setAnimationLoop=function(e){lt=e,et.setAnimationLoop(e),e===null?mt.stop():mt.start()},et.addEventListener(`sessionstart`,dt),et.addEventListener(`sessionend`,pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ft(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(O===!0)return;A!==null&&A.renderStart(e,t);let n=et.enabled===!0&&et.isPresenting===!0,r=E!==null&&(P===null||n)&&E.begin(D,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(t),t=et.getCamera()),e.isScene===!0&&e.onBeforeRender(D,e,t,P),C=He.get(e,T.length),C.init(t),C.state.textureUnits=U.getTextureUnits(),T.push(C),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ye.setFromProjectionMatrix(Ce,Ee,t.reversedDepth),Se=this.localClippingEnabled,xe=Ue.init(this.clippingPlanes,Se),S=Ve.get(e,w.length),S.init(),w.push(S),et.enabled===!0&&et.isPresenting===!0){let e=D.xr.getDepthSensingMesh();e!==null&&gt(e,t,-1/0,D.sortObjects)}gt(e,t,0,D.sortObjects),S.finish(),A!==null&&A.updateLights(C.state.lightsArray),D.sortObjects===!0&&S.sort(pe,me),Oe=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Oe&&Ke.addToRenderList(S,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),xe===!0&&Ue.beginShadows();let i=C.state.shadowsArray;if(We.render(i,e,t),xe===!0&&Ue.endShadows(),(r&&E.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(C.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];vt(n,r,e,a)}Oe&&Ke.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_t(S,e,n,n.viewport)}}else r.length>0&&vt(n,r,e,t),Oe&&Ke.render(e),_t(S,e,t)}P!==null&&N===0&&(U.updateMultisampleRenderTarget(P),U.updateRenderTargetMipmap(P)),r&&E.end(D),e.isScene===!0&&e.onAfterRender(D,e,t),Ze.resetDefaultState(),ae=-1,oe=null,T.pop(),T.length>0?(C=T[T.length-1],U.setTextureUnits(C.state.textureUnits),xe===!0&&Ue.setGlobalState(D.clippingPlanes,C.state.camera)):C=null,w.pop(),S=w.length>0?w[w.length-1]:null,A!==null&&A.renderEnd()};function gt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)C.pushLightProbeGrid(e);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(ye)){r&&Te.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=Le.update(e),a=e.material;a.visible&&S.push(e,i,a,n,Te.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(ye))){let i=Le.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Te.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Te.copy(e.boundingSphere.center)),Te.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,Te.z,s,t)}}else a.visible&&S.push(e,i,a,n,Te.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gt(i[e],t,n,r)}function _t(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),xe===!0&&Ue.setGlobalState(D.clippingPlanes,n),r&&V.viewport(F.copy(r)),i.length>0&&yt(i,t,n),a.length>0&&yt(a,t,n),o.length>0&&yt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function vt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[r.id]===void 0){let e=je.has(`EXT_color_buffer_half_float`)||je.has(`EXT_color_buffer_float`);C.state.transmissionRenderTarget[r.id]=new _(1,1,{generateMipmaps:!0,type:e?te:W,minFilter:St,samples:Math.max(4,Me.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:en.workingColorSpace})}let a=C.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*D.transmissionResolutionScale,o.w*D.transmissionResolutionScale);let s=D.getRenderTarget(),c=D.getActiveCubeFace(),l=D.getActiveMipmapLevel();D.setRenderTarget(a),D.getClearColor(le),ue=D.getClearAlpha(),ue<1&&D.setClearColor(16777215,.5),D.clear(),Oe&&Ke.render(n);let u=D.toneMapping;D.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),C.setupLightsView(r),xe===!0&&Ue.setGlobalState(D.clippingPlanes,r),yt(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),je.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}D.setRenderTarget(s,c,l),D.setClearColor(le,ue),d!==void 0&&(r.viewport=d),D.toneMapping=u}function yt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bt(o,t,n,s,l,c)}}function bt(e,t,n,r,i,a){A!==null&&i.isNodeMaterial&&A.setObject(e,i),e.onBeforeRender(D,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(D,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=2):D.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(D,t,n,r,i,a)}function xt(e,t,n){t.isScene!==!0&&(t=z);let r=H.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=Re.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=Re.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Pe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,it),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=Re.getUniforms(e),A!==null&&e.isNodeMaterial&&A.build(e,n,s),e.onBeforeCompile(s,D),d=Re.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ue.uniform),Tt(e,s),r.needsLights=kt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=C.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ii.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];x.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(x))return n}return null}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=z),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?D.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:en.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Pe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=D.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),y=C.state.lights;if(xe===!0&&(Se===!0||e!==oe)){let t=e===oe&&r.id===ae;Ue.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ue.numPlanes||v.numIntersection!==Ue.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=C.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=xt(r,t,i),A&&r.isNodeMaterial&&A.onUpdateProgram(r,x,v));let S=!1,w=!1,T=!1,E=x.getUniforms(),O=v.uniforms;if(V.useProgram(x.program)&&(S=!0,w=!0,T=!0),r.id!==ae&&(ae=r.id,w=!0),v.needsLights){let e=Et(C.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,w=!0)}if(S||oe!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(B,`projectionMatrix`,e.projectionMatrix),E.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(B,we.setFromMatrixPosition(e.matrixWorld)),Me.logarithmicDepthBuffer&&E.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(B,`sunShadowMap`,y.state.sunShadowMap,U),y.state.directionalShadowMap.length>0&&E.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,U),y.state.spotShadowMap.length>0&&E.setValue(B,`spotShadowMap`,y.state.spotShadowMap,U),y.state.pointShadowMap.length>0&&E.setValue(B,`pointShadowMap`,y.state.pointShadowMap,U)),i.isSkinnedMesh){E.setOptional(B,i,`bindMatrix`),E.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(B,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(E.setOptional(B,i,`batchingTexture`),E.setValue(B,`batchingTexture`,i._matricesTexture,U),E.setOptional(B,i,`batchingIdTexture`),E.setValue(B,`batchingIdTexture`,i._indirectTexture,U),E.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(B,`batchingColorTexture`,i._colorsTexture,U));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&qe.update(i,n,x),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Ta()),w){if(E.setValue(B,`toneMappingExposure`,D.toneMappingExposure),v.needsLights&&Ot(O,T),a&&r.fog===!0&&Be.refreshFogUniforms(O,a),Be.refreshMaterialUniforms(O,r,L,fe,C.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;O.probesSH.value=e.texture,O.probesMin.value.copy(e.boundingBox.min),O.probesMax.value.copy(e.boundingBox.max),O.probesResolution.value.copy(e.resolution)}ii.upload(B,Ct(v),O,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ii.upload(B,Ct(v),O,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(B,`center`,i.center),E.setValue(B,`modelViewMatrix`,i.modelViewMatrix),E.setValue(B,`normalMatrix`,i.normalMatrix),E.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Qe.update(n,x),Qe.bind(n,x)}}return x}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function kt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ie=t,N=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),I.copy(e.scissor),ce=e.scissorTest,V.viewport(F),V.scissor(I),V.setScissorTest(ce),ae=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),I.copy(e.scissor),ce=e.scissorTest}else F.copy(ge).multiplyScalar(L).floor(),I.copy(_e).multiplyScalar(L).floor(),ce=ve;if(n!==0&&(r=ee),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(F),V.scissor(I),V.setScissorTest(ce),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ae=-1};function At(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Me.textureFormatReadable(e.format),t.__typeReadable=Me.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ft(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=At(o);if(u.__formatReadable===!1){ft(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ft(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,Xe.convert(c),Xe.convert(l),a)}finally{let e=P===null?null:H.get(P).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=At(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,Xe.convert(l),Xe.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=P===null?null:H.get(P).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await k(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Xe.convert(t.format),_=Xe.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,o,s,f,p,o,s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,j),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,o,s,f,p,o,s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){ie=0,N=0,P=null,V.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ee}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=en._getDrawingBufferColorSpace(e),t.unpackColorSpace=en._getUnpackColorSpace()}};function Da(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Je,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Oa(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Oa(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Oa(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Bt(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function ka(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c={},l={},u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=[`setX`,`setY`,`setZ`,`setW`];for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.attributes[n];c[n]=new r.constructor(new r.array.constructor(r.count*r.itemSize),r.itemSize,r.normalized);let i=e.morphAttributes[n];i&&(l[n]||(l[n]=[]),i.forEach((e,t)=>{let r=new e.array.constructor(e.count*e.itemSize);l[n][t]=new e.constructor(r,e.itemSize,e.normalized)}))}let p=t*.5,m=10**Math.log10(1/t),h=p*m;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*m+h)},`}if(a in n)u.push(n[a]);else{for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),a=e.morphAttributes[n],u=r.itemSize,p=c[n],m=l[n];for(let e=0;e<u;e++){let t=d[e],n=f[e];if(p[n](o,r[t](i)),a)for(let e=0,r=a.length;e<r;e++)m[e][n](o,a[e][t](i))}}n[a]=o,u.push(o),o++}}let g=e.clone();for(let t in e.attributes){let e=c[t];if(g.setAttribute(t,new e.constructor(e.array.slice(0,o*e.itemSize),e.itemSize,e.normalized)),t in l)for(let e=0;e<l[t].length;e++){let n=l[t][e];g.morphAttributes[t][e]=new n.constructor(n.array.slice(0,o*n.itemSize),n.itemSize,n.normalized)}}return g.setIndex(u),g}function Aa(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function ja(e){let t=new Map,n=new Map,r=e.clone();return Ma(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Ma(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Ma(e.children[r],t.children[r],n)}var Na=class extends Gt{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new za(e)}),this.register(function(e){return new Ba(e)}),this.register(function(e){return new Ya(e)}),this.register(function(e){return new Xa(e)}),this.register(function(e){return new Za(e)}),this.register(function(e){return new Ha(e)}),this.register(function(e){return new Ua(e)}),this.register(function(e){return new Wa(e)}),this.register(function(e){return new Ga(e)}),this.register(function(e){return new Ra(e)}),this.register(function(e){return new Ka(e)}),this.register(function(e){return new Va(e)}),this.register(function(e){return new Ja(e)}),this.register(function(e){return new qa(e)}),this.register(function(e){return new Ia(e)}),this.register(function(e){return new Qa(e,J.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Qa(e,J.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new $a(e)})}load(e,t,n,r){let a=this,o;if(this.resourcePath!==``)o=this.resourcePath;else if(this.path!==``){let t=rn.extractUrlBase(e);o=rn.resolveURL(t,this.path)}else o=rn.extractUrlBase(e);this.manager.itemStart(e);let s=function(t){r?r(t):console.error(t),a.manager.itemError(e),a.manager.itemEnd(e)},c=new i(this.manager);c.setPath(this.path),c.setResponseType(`arraybuffer`),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(n){try{a.parse(n,o,function(n){t(n),a.manager.itemEnd(e)},s)}catch(e){s(e)}},n,s)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===eo){try{a[J.KHR_BINARY_GLTF]=new ro(e)}catch(e){r&&r(e);return}i=JSON.parse(a[J.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Ao(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case J.KHR_MATERIALS_UNLIT:a[t]=new La;break;case J.KHR_DRACO_MESH_COMPRESSION:a[t]=new io(i,this.dracoLoader);break;case J.KHR_TEXTURE_TRANSFORM:a[t]=new ao;break;case J.KHR_MESH_QUANTIZATION:a[t]=new oo;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Pa(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Fa(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var J={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Ia=class{constructor(e){this.parser=e,this.name=J.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new G(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],it);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new y(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new ke(s),o.distance=c;break;case`spot`:o=new ct(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),So(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},La=class{constructor(){this.name=J.KHR_MATERIALS_UNLIT}getMaterialType(){return v}extendParams(e,t,n){let r=[];e.color=new G(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],it),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ne))}return Promise.all(r)}},Ra=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Fa(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},za=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Fa(this.parser,e,this.name)===null?null:r}extendMaterialParams(e,t){let n=Fa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Qt(e,e)}return Promise.all(r)}},Ba=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Fa(this.parser,e,this.name)===null?null:r}extendMaterialParams(e,t){let n=Fa(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Va=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Fa(this.parser,e,this.name)===null?null:r}extendMaterialParams(e,t){let n=Fa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Ha=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_SHEEN}getMaterialType(e){return Fa(this.parser,e,this.name)===null?null:r}extendMaterialParams(e,t){let n=Fa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new G(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],it)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ne)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Ua=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Fa(this.parser,e,this.name)===null?null:r}extendMaterialParams(e,t){let n=Fa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Wa=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_VOLUME}getMaterialType(e){return Fa(this.parser,e,this.name)===null?null:r}extendMaterialParams(e,t){let n=Fa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new G().setRGB(i[0],i[1],i[2],it),Promise.all(r)}},Ga=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_IOR}getMaterialType(e){return Fa(this.parser,e,this.name)===null?null:r}extendMaterialParams(e,t){let n=Fa(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ka=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Fa(this.parser,e,this.name)===null?null:r}extendMaterialParams(e,t){let n=Fa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new G().setRGB(i[0],i[1],i[2],it),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ne)),Promise.all(r)}},qa=class{constructor(e){this.parser=e,this.name=J.EXT_MATERIALS_BUMP}getMaterialType(e){return Fa(this.parser,e,this.name)===null?null:r}extendMaterialParams(e,t){let n=Fa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Ja=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Fa(this.parser,e,this.name)===null?null:r}extendMaterialParams(e,t){let n=Fa(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Ya=class{constructor(e){this.parser=e,this.name=J.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Xa=class{constructor(e){this.parser=e,this.name=J.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Za=class{constructor(e){this.parser=e,this.name=J.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Qa=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},$a=class{constructor(e){this.name=J.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==uo.TRIANGLES&&e.mode!==uo.TRIANGLE_STRIP&&e.mode!==uo.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new Yt,n=new R,a=new Pt,s=new R(1,1,1),c=new $e(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Fe(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Je,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Fe(t.array,t.itemSize,t.normalized))}N.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},eo=`glTF`,to=12,no={JSON:1313821514,BIN:5130562},ro=class{constructor(e){this.name=J.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,to),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==eo)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-to,i=new DataView(e,to),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===no.JSON){let r=new Uint8Array(e,to+a,t);this.content=n.decode(r)}else if(r===no.BIN){let n=to+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},io=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=J.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=go[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=go[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=fo[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,it,n)})})}},ao=class{constructor(){this.name=J.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},oo=class{constructor(){this.name=J.KHR_MESH_QUANTIZATION}},so=class extends lt{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},co=new Pt,lo=class extends so{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return co.fromArray(i).normalize().toArray(i),i}},uo={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},po={9728:le,9729:jt,9984:x,9985:ot,9986:ge,9987:St},mo={33071:Le,33648:F,10497:on},ho={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},go={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},_o={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},vo={CUBICSPLINE:void 0,LINEAR:Ot,STEP:He},yo={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function bo(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function xo(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function So(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Co(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function wo(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function To(e){let t,n=e.extensions&&e.extensions[J.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Eo(n.attributes):e.indices+`:`+Eo(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Eo(e.targets[n]);return t}function Eo(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Do(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Oo(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var ko=new Yt,Ao=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Pa,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,a=!1,o=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,a=e.indexOf(`Firefox`)>-1,o=a?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||a&&o<98?new Dt(this.options.manager):new H(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new i(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return xo(i,a,r),So(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[J.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(rn.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=ho[r.type],t=fo[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Bt(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=ho[r.type],o=fo[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Et(f,u/s),t.cache.add(n,c)),p=new It(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Bt(f,a,d);if(r.sparse!==void 0){let t=ho.SCALAR,n=fo[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Bt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=po[n.magFilter]||1006,t.minFilter=po[n.minFilter]||1008,t.wrapS=mo[n.wrapS]||1e3,t.wrapT=mo[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Ve(e);t.needsUpdate=!0,n(t)}),t.load(rn.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),So(e,a),e.userData.mimeType=a.mimeType||Oo(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[J.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[J.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[J.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new w,$t.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Ht,$t.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return pt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[J.KHR_MATERIALS_UNLIT]){let e=r[J.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new G(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],it),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ne)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||yo.OPAQUE;if(l===yo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===yo.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==v&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new Qt(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==v&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==v){let e=i.emissiveFactor;o.emissive=new G().setRGB(e[0],e[1],e[2],it)}return i.emissiveTexture!==void 0&&a!==v&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ne)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),So(n,i),t.associations.set(n,{materials:e}),i.extensions&&xo(r,n,i),n})}createUniqueName(e){let t=re.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[J.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Mo(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=To(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[J.KHR_DRACO_MESH_COMPRESSION]?i(o):Mo(new Je,o,t),o.mode===uo.TRIANGLE_STRIP?e=e.then(e=>Aa(e,1)):o.mode===uo.TRIANGLE_FAN&&(e=e.then(e=>Aa(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?bo(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===uo.TRIANGLES||u.mode===uo.TRIANGLE_STRIP||u.mode===uo.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new zt(l,f):new z(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===uo.LINES)d=new tt(l,f);else if(u.mode===uo.LINE_STRIP)d=new yt(l,f);else if(u.mode===uo.LINE_LOOP)d=new Xe(l,f);else if(u.mode===uo.POINTS)d=new V(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&wo(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),So(d,i),u.extensions&&xo(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&xo(r,c[0],i),c[0];let l=new S;i.extensions&&xo(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new o(we.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Se(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),So(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new Yt;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Qe(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Ct(i,void 0,l);return So(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,ko)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new R().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Lt:t.length>1?new S:t.length===1?t[0]:new N,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),So(o,i),i.extensions&&xo(n,o,i),i.matrix!==void 0){let e=new Yt;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new S;n.name&&(i.name=r.createUniqueName(n.name)),So(i,n),n.extensions&&xo(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(ja(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof $t||e instanceof Ve)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}_o[i.path]===_o.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(_o[i.path]){case _o.weights:l=A;break;case _o.rotation:l=j;break;case _o.translation:case _o.scale:l=Jt;break;default:switch(n.itemSize){case 1:l=A;break;default:l=Jt}}let u=r.interpolation===void 0?Ot:vo[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+_o[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Do(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof j?lo:so)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function jo(e,t,n){let r=t.attributes,i=new Ke;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new R(t[0],t[1],t[2]),new R(a[0],a[1],a[2])),e.normalized){let t=Do(fo[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new R,t=new R;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Do(fo[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Tt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Mo(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=go[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return en.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${en.workingColorSpace}" not supported.`),So(e,t),jo(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Co(e,t.targets,n)})}var No=class{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){let t=this.workerCreator();t.addEventListener(`message`,this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){let n=this.workersResolve[e];if(n&&n(t),this.queue.length){let{resolve:t,msg:n,transfer:r}=this.queue.shift();this.workersResolve[e]=t,this.workers[e].postMessage(n,r)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{let r=this._getIdleWorker();r===-1?this.queue.push({resolve:n,msg:e,transfer:t}):(this._initWorker(r),this.workerStatus|=1<<r,this.workersResolve[r]=n,this.workers[r].postMessage(e,t))})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}},Po=1000054e3,Fo=1000054001,Io=1000054004,Lo=1000054005,Ro=1000066e3,zo=1000066004,Bo=class{constructor(e,t,n,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=r,this._offset=0}_nextUint8(){let e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){let e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){let e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){let e=this._dataView.getUint32(this._offset,this._littleEndian)+2**32*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){let e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){let t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){let n=this._offset,r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,r)}};new Uint8Array([0]);var Vo=[171,75,84,88,32,50,48,187,13,10,26,10];function Ho(e){return new TextDecoder().decode(e)}function Uo(e){let t=new Uint8Array(e.buffer,e.byteOffset,Vo.length);if(t[0]!==Vo[0]||t[1]!==Vo[1]||t[2]!==Vo[2]||t[3]!==Vo[3]||t[4]!==Vo[4]||t[5]!==Vo[5]||t[6]!==Vo[6]||t[7]!==Vo[7]||t[8]!==Vo[8]||t[9]!==Vo[9]||t[10]!==Vo[10]||t[11]!==Vo[11])throw Error(`Missing KTX 2.0 identifier.`);let n={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},r=17*Uint32Array.BYTES_PER_ELEMENT,i=new Bo(e,Vo.length,r,!0);n.vkFormat=i._nextUint32(),n.typeSize=i._nextUint32(),n.pixelWidth=i._nextUint32(),n.pixelHeight=i._nextUint32(),n.pixelDepth=i._nextUint32(),n.layerCount=i._nextUint32(),n.faceCount=i._nextUint32(),n.levelCount=i._nextUint32(),n.supercompressionScheme=i._nextUint32();let a=i._nextUint32(),o=i._nextUint32(),s=i._nextUint32(),c=i._nextUint32(),l=i._nextUint64(),u=i._nextUint64(),d=3*Math.max(n.levelCount,1)*8,f=new Bo(e,Vo.length+r,d,!0);for(let t=0,r=Math.max(n.levelCount,1);t<r;t++)n.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});let p=new Bo(e,a,o,!0);p._skip(4);let m=p._nextUint16(),h=p._nextUint16(),g=p._nextUint16(),_=p._nextUint16(),v={vendorId:m,descriptorType:h,versionNumber:g,colorModel:p._nextUint8(),colorPrimaries:p._nextUint8(),transferFunction:p._nextUint8(),flags:p._nextUint8(),texelBlockDimension:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],bytesPlane:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],samples:[]},y=(_/4-6)/4;for(let e=0;e<y;e++){let t={bitOffset:p._nextUint16(),bitLength:p._nextUint8(),channelType:p._nextUint8(),samplePosition:[p._nextUint8(),p._nextUint8(),p._nextUint8(),p._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&t.channelType?(t.sampleLower=p._nextInt32(),t.sampleUpper=p._nextInt32()):(t.sampleLower=p._nextUint32(),t.sampleUpper=p._nextUint32()),v.samples[e]=t}n.dataFormatDescriptor.length=0,n.dataFormatDescriptor.push(v);let b=new Bo(e,s,c,!0);for(;b._offset<c;){let e=b._nextUint32(),t=b._scan(e),r=Ho(t);if(n.keyValue[r]=b._nextUint8Array(e-t.byteLength-1),r.match(/^ktx/i)){let e=Ho(n.keyValue[r]);n.keyValue[r]=e.substring(0,e.lastIndexOf(`\0`))}b._skip(e%4?4-e%4:0)}if(u<=0)return n;let x=new Bo(e,l,u,!0),S=x._nextUint16(),C=x._nextUint16(),w=x._nextUint32(),T=x._nextUint32(),E=x._nextUint32(),D=x._nextUint32(),O=[];for(let e=0,t=Math.max(n.levelCount,1);e<t;e++)O.push({imageFlags:x._nextUint32(),rgbSliceByteOffset:x._nextUint32(),rgbSliceByteLength:x._nextUint32(),alphaSliceByteOffset:x._nextUint32(),alphaSliceByteLength:x._nextUint32()});let k=l+x._offset,A=k+w,ee=A+T,j=ee+E;return n.globalData={endpointCount:S,selectorCount:C,imageDescs:O,endpointsData:new Uint8Array(e.buffer,e.byteOffset+k,w),selectorsData:new Uint8Array(e.buffer,e.byteOffset+A,T),tablesData:new Uint8Array(e.buffer,e.byteOffset+ee,E),extendedData:new Uint8Array(e.buffer,e.byteOffset+j,D)},n}var Wo,Go,Ko,qo={env:{emscripten_notify_memory_growth:function(e){Ko=new Uint8Array(Go.exports.memory.buffer)}}},Jo=class{init(){return Wo||(Wo=typeof fetch<`u`?fetch(`data:application/wasm;base64,`+Yo).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,qo)).then(this._init):WebAssembly.instantiate(Buffer.from(Yo,`base64`),qo).then(this._init),Wo)}_init(e){Go=e.instance,qo.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!Go)throw Error(`ZSTDDecoder: Await .init() before decoding.`);let n=e.byteLength,r=Go.exports.malloc(n);Ko.set(e,r),t||=Number(Go.exports.ZSTD_findDecompressedSize(r,n));let i=Go.exports.malloc(t),a=Go.exports.ZSTD_decompress(i,t,r,n),o=Ko.slice(i,i+a);return Go.exports.free(r),Go.exports.free(i),o}},Yo=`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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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`,Xo=`display-p3`,Zo=`display-p3-linear`;({...en.spaces[ne]});var Qo=new URL(`/universal-orlando/assets/basis_transcoder-VXdx5NbI.wasm`,``+import.meta.url).toString(),$o=new URL(`/universal-orlando/assets/basis_transcoder-o4Hde_L7.js`,``+import.meta.url).toString(),es=new WeakMap,ts=0,ns,rs=class e extends Gt{constructor(e){super(e),this.transcoderPath=``,this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new No,this.workerSourceURL=``,this.workerConfig=null,typeof MSC_TRANSCODER<`u`&&console.warn(`THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.`)}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return console.warn(`KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.`),await e.init(),this.detectSupport(e)}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature(`texture-compression-astc`),astcHDRSupported:!1,etc1Supported:e.hasFeature(`texture-compression-etc1`),etc2Supported:e.hasFeature(`texture-compression-etc2`),dxtSupported:e.hasFeature(`texture-compression-s3tc`),bptcSupported:e.hasFeature(`texture-compression-bc`),pvrtcSupported:e.hasFeature(`texture-compression-pvrtc`)}:(this.workerConfig={astcSupported:e.extensions.has(`WEBGL_compressed_texture_astc`),astcHDRSupported:e.extensions.has(`WEBGL_compressed_texture_astc`)&&e.extensions.get(`WEBGL_compressed_texture_astc`).getSupportedProfiles().includes(`hdr`),etc1Supported:e.extensions.has(`WEBGL_compressed_texture_etc1`),etc2Supported:e.extensions.has(`WEBGL_compressed_texture_etc`),dxtSupported:e.extensions.has(`WEBGL_compressed_texture_s3tc`),bptcSupported:e.extensions.has(`EXT_texture_compression_bptc`),pvrtcSupported:e.extensions.has(`WEBGL_compressed_texture_pvrtc`)||e.extensions.has(`WEBKIT_WEBGL_compressed_texture_pvrtc`)},typeof navigator<`u`&&navigator.platform!==void 0&&navigator.userAgent!==void 0&&navigator.platform.indexOf(`Linux`)>=0&&navigator.userAgent.indexOf(`Android`)<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new i(this.manager);t.setWithCredentials(this.withCredentials);let n=new i(this.manager);n.setWithCredentials(this.withCredentials),n.setResponseType(`arraybuffer`);let r,a;this.transcoderPath===``?(r=t.loadAsync($o),a=n.loadAsync(Qo)):(t.setPath(this.transcoderPath),r=t.loadAsync(`basis_transcoder.js`),n.setPath(this.transcoderPath),a=n.loadAsync(`basis_transcoder.wasm`)),this.transcoderPending=Promise.all([r,a]).then(([t,n])=>{let r=e.BasisWorker.toString(),i=[`/* constants */`,`let _EngineFormat = `+JSON.stringify(e.EngineFormat),`let _EngineType = `+JSON.stringify(e.EngineType),`let _TranscoderFormat = `+JSON.stringify(e.TranscoderFormat),`let _BasisFormat = `+JSON.stringify(e.BasisFormat),`/* basis_transcoder.js */`,t,`/* worker */`,r.substring(r.indexOf(`{`)+1,r.lastIndexOf(`}`))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([i])),this.transcoderBinary=n,this.workerPool.setWorkerCreator(()=>{let e=new Worker(this.workerSourceURL),t=this.transcoderBinary.slice(0);return e.postMessage({type:`init`,config:this.workerConfig,transcoderBinary:t},[t]),e})}),ts>0&&console.warn(`THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances.`),ts++}return this.transcoderPending}load(e,t,n,r){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let a=new i(this.manager);a.setPath(this.path),a.setCrossOrigin(this.crossOrigin),a.setWithCredentials(this.withCredentials),a.setRequestHeader(this.requestHeader),a.setResponseType(`arraybuffer`),a.load(e,e=>{this.parse(e,t,r)},n,r)}parse(e,t,n){if(this.workerConfig===null)throw Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(es.has(e))return es.get(e).promise.then(t).catch(n);this._createTexture(e).then(e=>t?t(e):null).catch(n)}_createTextureFrom(e,t){let{type:n,error:r,data:{faces:i,width:a,height:o,format:s,type:c,dfdFlags:l}}=e;if(n===`error`)return Promise.reject(r);let u;if(t.faceCount===6)u=new Xt(i,s,c);else{let e=i[0].mipmaps;u=t.layerCount>1?new Ue(e,a,o,t.layerCount,s,c):new Ce(e,a,o,s,c)}return u.minFilter=i[0].mipmaps.length===1?jt:St,u.magFilter=jt,u.generateMipmaps=!1,u.needsUpdate=!0,u.colorSpace=ls(t),u.premultiplyAlpha=!!(l&1),u}async _createTexture(e,t={}){let n=Uo(new Uint8Array(e)),r=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||r&&!this.workerConfig.astcHDRSupported))return cs(n);let i=t,a=this.init().then(()=>this.workerPool.postMessage({type:`transcode`,buffer:e,taskConfig:i},[e])).then(e=>this._createTextureFrom(e.data,n));return es.set(e,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),ts--}};rs.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2},rs.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25},rs.EngineFormat={RGBAFormat:Rt,RGBA_ASTC_4x4_Format:vt,RGB_BPTC_UNSIGNED_Format:g,RGBA_BPTC_Format:Re,RGBA_ETC2_EAC_Format:Ut,RGBA_PVRTC_4BPPV1_Format:We,RGBA_S3TC_DXT5_Format:c,RGB_ETC1_Format:f,RGB_ETC2_Format:de,RGB_PVRTC_4BPPV1_Format:t,RGBA_S3TC_DXT1_Format:Zt},rs.EngineType={UnsignedByteType:W,HalfFloatType:te,FloatType:T},rs.BasisWorker=function(){let e,t,n,r=_EngineFormat,i=_EngineType,a=_TranscoderFormat,o=_BasisFormat;self.addEventListener(`message`,function(n){let r=n.data;switch(r.type){case`init`:e=r.config,s(r.transcoderBinary);break;case`transcode`:t.then(()=>{try{let{faces:e,buffers:t,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}=c(r.buffer);self.postMessage({type:`transcode`,id:r.id,data:{faces:e,width:n,height:i,hasAlpha:a,format:o,type:s,dfdFlags:l}},t)}catch(e){console.error(e),self.postMessage({type:`error`,id:r.id,error:e.message})}})}});function s(e){t=new Promise(t=>{n={wasmBinary:e,onRuntimeInitialized:t},BASIS(n)}).then(()=>{n.initializeBasis(),n.KTX2File===void 0&&console.warn(`THREE.KTX2Loader: Please update Basis Universal transcoder.`)})}function c(e){let t=new n.KTX2File(new Uint8Array(e));function r(){t.close(),t.delete()}if(!t.isValid())throw r(),Error(`THREE.KTX2Loader:	Invalid or unsupported .ktx2 file`);let a;if(t.isUASTC())a=o.UASTC;else if(t.isETC1S())a=o.ETC1S;else if(t.isHDR())a=o.UASTC_HDR;else throw Error(`THREE.KTX2Loader: Unknown Basis encoding`);let s=t.getWidth(),c=t.getHeight(),l=t.getLayers()||1,u=t.getLevels(),f=t.getFaces(),m=t.getHasAlpha(),h=t.getDFDFlags(),{transcoderFormat:g,engineFormat:_,engineType:v}=d(a,s,c,m);if(!s||!c||!u)throw r(),Error(`THREE.KTX2Loader:	Invalid texture`);if(!t.startTranscoding())throw r(),Error(`THREE.KTX2Loader: .startTranscoding failed`);let y=[],b=[];for(let e=0;e<f;e++){let n=[];for(let a=0;a<u;a++){let o=[],s,c;for(let n=0;n<l;n++){let l=t.getImageLevelInfo(a,n,e);e===0&&a===0&&n===0&&(l.origWidth%4!=0||l.origHeight%4!=0)&&console.warn(`THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions.`),u>1?(s=l.origWidth,c=l.origHeight):(s=l.width,c=l.height);let d=new Uint8Array(t.getImageTranscodedSizeInBytes(a,n,0,g)),f=t.transcodeImage(d,a,n,e,g,0,-1,-1);if(v===i.HalfFloatType&&(d=new Uint16Array(d.buffer,d.byteOffset,d.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!f)throw r(),Error(`THREE.KTX2Loader: .transcodeImage failed.`);o.push(d)}let d=p(o);n.push({data:d,width:s,height:c}),b.push(d.buffer)}y.push({mipmaps:n,width:s,height:c,format:_,type:v})}return r(),{faces:y,buffers:b,width:s,height:c,hasAlpha:m,dfdFlags:h,format:_,type:v}}let l=[{if:`astcSupported`,basisFormat:[o.UASTC],transcoderFormat:[a.ASTC_4x4,a.ASTC_4x4],engineFormat:[r.RGBA_ASTC_4x4_Format,r.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:`bptcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC7_M5,a.BC7_M5],engineFormat:[r.RGBA_BPTC_Format,r.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:`dxtSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.BC1,a.BC3],engineFormat:[r.RGBA_S3TC_DXT1_Format,r.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:`etc2Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1,a.ETC2],engineFormat:[r.RGB_ETC2_Format,r.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:`etc1Supported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.ETC1],engineFormat:[r.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:`pvrtcSupported`,basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.PVRTC1_4_RGB,a.PVRTC1_4_RGBA],engineFormat:[r.RGB_PVRTC_4BPPV1_Format,r.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:`bptcSupported`,basisFormat:[o.UASTC_HDR],transcoderFormat:[a.BC6H],engineFormat:[r.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[a.RGBA32,a.RGBA32],engineFormat:[r.RGBAFormat,r.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[a.RGBA_HALF],engineFormat:[r.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],u={[o.ETC1S]:l.filter(e=>e.basisFormat.includes(o.ETC1S)).sort((e,t)=>e.priorityETC1S-t.priorityETC1S),[o.UASTC]:l.filter(e=>e.basisFormat.includes(o.UASTC)).sort((e,t)=>e.priorityUASTC-t.priorityUASTC),[o.UASTC_HDR]:l.filter(e=>e.basisFormat.includes(o.UASTC_HDR)).sort((e,t)=>e.priorityHDR-t.priorityHDR)};function d(t,n,r,i){let a=u[t];for(let o=0;o<a.length;o++){let s=a[o];if((!s.if||e[s.if])&&s.basisFormat.includes(t)&&!(i&&s.transcoderFormat.length<2)&&(!s.needsPowerOfTwo||f(n)&&f(r)))return{transcoderFormat:s.transcoderFormat[+!!i],engineFormat:s.engineFormat[+!!i],engineType:s.engineType[0]}}throw Error(`THREE.KTX2Loader: Failed to identify transcoding target.`)}function f(e){return e<=2||!(e&e-1)&&e!==0}function p(e){if(e.length===1)return e[0];let t=0;for(let n=0;n<e.length;n++){let r=e[n];t+=r.byteLength}let n=new Uint8Array(t),r=0;for(let t=0;t<e.length;t++){let i=e[t];n.set(i,r),r+=i.byteLength}return n}};var is=new Set([Rt,qt,ae,ie]),as=new Set([91]),os={109:Rt,103:ae,100:ie,97:Rt,83:ae,76:ie,91:Rt,43:Rt,37:Rt,22:ae,16:ae,15:ie,9:ie,123:qt,122:qt,152:Ut,148:de,153:Pe,154:E,155:e,156:C,[Ro]:vt,158:vt,157:vt,[zo]:At,166:At,165:At,134:Zt,133:Zt,132:dt,131:dt,138:c,137:c,140:Me,139:ve,142:Oe,141:Ie,146:Re,145:Re,[Lo]:We,[Fo]:We,[Io]:tn,[Po]:tn},ss={109:T,103:T,100:T,97:te,83:te,76:te,91:Ge,43:W,37:W,22:W,16:W,15:W,9:W,123:rt,122:xt,152:W,148:W,153:W,154:W,155:W,156:W,[Ro]:te,158:W,157:W,[zo]:te,166:W,165:W,134:W,133:W,132:W,131:W,138:W,137:W,140:W,139:W,142:W,141:W,146:W,145:W,[Lo]:W,[Fo]:W,[Io]:W,[Po]:W};async function cs(e){let{vkFormat:t}=e;if(os[t]===void 0)throw Error(`THREE.KTX2Loader: Unsupported vkFormat: `+t);ss[t]===void 0&&console.warn(`THREE.KTX2Loader: Missing ".type" for vkFormat: `+t);let n;e.supercompressionScheme===2&&(ns||=new Promise(async e=>{let t=new Jo;await t.init(),e(t)}),n=await ns);let r=[];for(let i=0;i<e.levels.length;i++){let a=Math.max(1,e.pixelWidth>>i),o=Math.max(1,e.pixelHeight>>i),s=e.pixelDepth?Math.max(1,e.pixelDepth>>i):0,c=e.levels[i],l;if(e.supercompressionScheme===0)l=c.levelData;else if(e.supercompressionScheme===2)l=n.decode(c.levelData,c.uncompressedByteLength);else throw Error(`THREE.KTX2Loader: Unsupported supercompressionScheme.`);let u;u=ss[t]===1015?new Float32Array(l.buffer,l.byteOffset,l.byteLength/Float32Array.BYTES_PER_ELEMENT):ss[t]===1016||ss[t]===1012?new Uint16Array(l.buffer,l.byteOffset,l.byteLength/Uint16Array.BYTES_PER_ELEMENT):ss[t]===35902||ss[t]===35899?new Uint32Array(l.buffer,l.byteOffset,l.byteLength/Uint32Array.BYTES_PER_ELEMENT):l,r.push({data:u,width:a,height:o,depth:s})}let i=e.levelCount===0||r.length>1,a;if(is.has(os[t]))a=e.pixelDepth===0?new mt(r[0].data,e.pixelWidth,e.pixelHeight):new d(r[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth),a.minFilter=i?x:le,a.magFilter=le,a.generateMipmaps=e.levelCount===0,a.normalized=as.has(t);else{if(e.pixelDepth>0)throw Error(`THREE.KTX2Loader: Unsupported pixelDepth.`);a=new Ce(r,e.pixelWidth,e.pixelHeight),a.minFilter=i?St:jt,a.magFilter=jt}return a.mipmaps=r,a.type=ss[t],a.format=os[t],a.colorSpace=ls(e),a.needsUpdate=!0,Promise.resolve(a)}function ls(e){let t=e.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?ne:it:t.colorPrimaries===10?t.transferFunction===2?Xo:Zo:(t.colorPrimaries===0||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),``)}var us=(function(){var e=`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`,t=`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`,n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),r=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var i=WebAssembly.validate(n)?s(t):s(e),a,o=WebAssembly.instantiate(i,{}).then(function(e){a=e.instance,a.exports.__wasm_call_ctors()});function s(e){for(var t=new Uint8Array(e.length),n=0;n<e.length;++n){var i=e.charCodeAt(n);t[n]=i>96?i-97:i>64?i-39:i+4}for(var a=0,n=0;n<e.length;++n)t[a++]=t[n]<60?r[t[n]]:(t[n]-60)*64+t[++n];return t.buffer.slice(0,a)}function c(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var l={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},u={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},d=[],f=0;function p(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function m(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(i)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+g.name+`;`+c.toString()+g.toString(),n=new Blob([t],{type:`text/javascript`}),r=URL.createObjectURL(n),a=d.length;a<e;++a)d[a]=p(r);for(var a=e;a<d.length;++a)d[a].object.postMessage({});d.length=e,URL.revokeObjectURL(r)}function h(e,t,n,r,i){for(var a=d[0],o=1;o<d.length;++o)d[o].pending<a.pending&&(a=d[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++f;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function g(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);c(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:o,supported:!0,useWorkers:function(e){m(e)},decodeVertexBuffer:function(e,t,n,r,i){c(a,a.exports.meshopt_decodeVertexBuffer,e,t,n,r,a.exports[l[i]])},decodeIndexBuffer:function(e,t,n,r){c(a,a.exports.meshopt_decodeIndexBuffer,e,t,n,r)},decodeIndexSequence:function(e,t,n,r){c(a,a.exports.meshopt_decodeIndexSequence,e,t,n,r)},decodeGltfBuffer:function(e,t,n,r,i,o){c(a,a.exports[u[i]],e,t,n,r,a.exports[l[o]])},decodeGltfBufferAsync:function(e,t,n,r,i){return d.length>0?h(e,t,n,u[r],l[i]):o.then(function(){var o=new Uint8Array(e*t);return c(a,a.exports[u[r]],o,e,t,n,a.exports[l[i]]),o})}}})(),ds=JSON.parse(`[{"id":"entrance","rank":1,"edge":[212,282,236,250,300,238,348,278,348,472,196,472,204,352,212,300],"lead":[],"anchor":["covers/cover-bttf-main-theme"],"pool":["covers/cover-jp-main-theme","covers/cover-jp-journey-to-the-island","covers/cover-jw-as-the-jurassic-world-turns","covers/cover-casper-one-last-wish","covers/cover-bttf2-the-west","covers/cover-bttf3-doubleback"],"every":[2,3],"any":true,"top":false},{"id":"production-central","rank":1,"edge":[212,300,212,280,206,226,120,214,96,258,98,344,162,348,206,322],"lead":["covers/cover-dm3-score-suite"],"anchor":["covers/cover-dm3-score-suite"],"pool":["music/park-score/park-score-against-the-north-wind-ii","music/park-score/park-score-against-the-north-wind","music/park-score/park-score-stormrunner-ii","music/park-score/park-score-stormrunner","music/park-score/park-score-the-leap","music/park-score/park-score-windward-ii","music/park-score/park-score-windward"],"every":[3,3],"any":false,"top":false},{"id":"diagon-alley","rank":1,"edge":[-90,-252,-6,-252,-4,-228,-20,-214,-22,-178,-88,-178],"lead":[],"anchor":[],"pool":["covers/cover-hp-harrys-wondrous-world","covers/cover-hp-harry-in-winter","covers/cover-hp-buckbeaks-flight"],"every":[],"any":false,"top":false},{"id":"dreamworks-et","rank":1,"edge":[234,-29,22],"lead":["covers/cover-et-end-credits"],"anchor":["covers/cover-et-end-credits"],"pool":["covers/cover-shrek2-prince-charming","covers/cover-httyd-this-is-berk","covers/cover-kfp-hero","covers/cover-shrek2-dragon"],"every":[3,3],"any":false,"top":false},{"id":"hollywood-bourne","rank":1,"edge":[208,207,24],"lead":["covers/cover-bourne-hotel-regina"],"anchor":["covers/cover-bourne-hotel-regina","covers/cover-bourne-gathering-data"],"pool":["music/hollywood/hollywood-in-your-arms","music/hollywood/hollywood-hep-cats","music/hollywood/hollywood-malt-shop-bop","music/park-score/park-score-homefire-on-the-headland-ii","music/park-score/park-score-homefire-on-the-headland","music/park-score/park-score-the-sky-chorus","music/park-score/park-score-where-the-cliffs-break-open-ii","music/park-score/park-score-where-the-cliffs-break-open"],"every":[2,2],"any":false,"top":false},{"id":"hollywood","rank":0,"edge":[105.5,184,146.5,200,145.5,202.5,154,205.5,132.5,260.5,139,263,124,301.5,121.5,300,117,312,106,308,102.5,316.5,129.5,326.5,132,318.5,156.5,327,164.5,307,175,311,167,332,164,331,158.5,345,195.5,359,202,347,209,349.5,216,332.5,207.5,327,207.5,321.5,202,315.5,204.5,309,202.5,308.5,213.5,286.5,211.5,286,215,276.5,217,277.5,221.5,273,226.5,275,232,272,235,273,238,266,236.5,262,249.5,256.5,247,251,249,249,273,238.5,270,231.5,257.5,237,260.5,234.5,259,231,263,229,261,224.5,251.5,228.5,253.5,233,243,237.5,244.5,240.5,235.5,244.5,212,235,219,217,222,218,223.5,214,240,217.5,265.5,150.5,262.5,147,264.5,145.5,250,131,236.5,139,240,146,218,149,212.5,138,217.5,136,212,124.5,219,121,210.5,103.5,205,104.5,223.5,96,220,88.5,199.5,98,197,92.5,206,88.5,190.5,54,197.5,51,193.5,42.5,187,45.5,185.5,42.5,187.5,42,181.1,30,124.8,30,137,63,122,71.5,125.5,76.5,124.5,96,108.5,91,100,93,92,101,89,112.5,86,113.5,123,128,95,198.5,99,200],"lead":[],"anchor":[],"pool":["music/hollywood/hollywood-in-your-arms","music/hollywood/hollywood-hep-cats","music/hollywood/hollywood-malt-shop-bop","music/park-score/park-score-homefire-on-the-headland-ii","music/park-score/park-score-homefire-on-the-headland","music/park-score/park-score-the-sky-chorus","music/park-score/park-score-where-the-cliffs-break-open-ii","music/park-score/park-score-where-the-cliffs-break-open"],"every":[],"any":false,"top":false},{"id":"new-york","rank":0,"edge":[95,294,84,290.5,82.5,286.5,71.5,282.5,66,286.5,62,284.5,80.5,240.5,16.5,215.5,16,205,27,178,50.5,186.5,52.5,180.5,61.5,183.5,61,186,95,198.5,123,128,79,111,80,108,58,102.5,51.5,87,59.5,80.5,53.5,68,44,71,35,50,44,46,41,39.5,44.5,38,46.5,42,53.5,39,50,31.5,39.5,36,35.5,26.5,30,29,28,24.5,24.5,26,11,-3.5,6,3,-12,12.5,-45,0.5,-49,10,-19.5,24,-26,40,-46,32,-55,57,-93.5,42.5,-128,133.5,-92.5,147,-106,182,-86,189,-89,197.5,-93.5,195.5,-94.5,199,-90.5,200.5,-96,216,-100.5,214.5,-102,222.5,-97,223.5,-94,220,-84,223,-85.5,227.5,-76.5,231,-74.5,225.5,-74.5,229.5,-49.5,239.5,-52,246.5,-13,261,-11,255.5,10,265.5,7.5,272.5,16.5,276.5,14,282.5,35,291,36.5,286,52,291,49.5,298,61,302.5,55.5,317,107.5,336,113.5,320.5,102.5,316.5,106,307.5,104.5,305,93,301],"lead":[],"anchor":[],"pool":["covers/cover-mummy-sand-volcano","covers/cover-kong-central-park","covers/cover-kong-beautiful"],"every":[],"any":false,"top":false},{"id":"san-francisco","rank":0,"edge":[-34,-133,-33.5,-129.5,-40.5,-130,-47,-126,-63,-126,-63,-124.5,-117.5,-124.5,-118,-11.5,-60.5,-11.5,-60.5,-32,-42,-32,-50,-13,-45.5,-11.5,-47,-8,-42.5,-6.5,-45,0.5,-12,12.5,6,3,11,-3.5,8,-22.5,37,-22.5,36.5,-70.5,28.5,-70.5,28.5,-76.5,19.5,-76.5,17,-78.5,11,-76,-1.5,-76,-2,-78.5,0.5,-78.5,-4,-104.5,9,-106.5,10.5,-99.5,20.5,-101,22,-93,49,-97.5,48.5,-100.5,51,-101,44.5,-140,33,-138,31.5,-145,8.5,-142,3.5,-137.5,-34,-135],"lead":["covers/cover-jaws-promenade"],"anchor":["covers/cover-jaws-promenade"],"pool":["music/san-francisco/san-francisco-tin-root-blues","music/san-francisco/san-francisco-da-da-strain","music/san-francisco/san-francisco-tiger-rag","music/san-francisco/san-francisco-copenhagen","music/san-francisco/san-francisco-a-kiss-in-the-dark"],"every":[3,3],"any":false,"top":false},{"id":"london","rank":0,"edge":[-143,-281,-148,-279,-134.5,-245.5,-131,-247,-120,-219.5,-102.5,-226.5,-92.5,-216.5,-93.5,-213.5,-98,-215,-102,-205.5,-109.5,-208.5,-112.5,-200.5,-108,-198.5,-111.5,-190,-109.5,-189,-131,-139,-117.5,-133,-115,-138,-108,-135,-106,-139,-98.5,-135.5,-93,-148,-80.5,-142.5,-58.5,-142,-58.5,-138.5,-34.5,-137.5,-34,-135,-5.5,-138,-5,-147,16,-160.5,30,-179.5,36,-197.5,37.5,-215.5,32,-227,18,-230,15,-228,17,-225.5,4.5,-216.5,3,-218.5,-1.5,-215,-4,-219,0,-232,3.5,-231,5,-236,1,-237,4,-246,-12.5,-250.5,-13.5,-247,-21,-249,-19.5,-255.5,-29,-255,-19,-260,-46.5,-328,-147,-290.5],"lead":[],"anchor":[],"pool":["covers/cover-hp-harrys-wondrous-world","covers/cover-hp-harry-in-winter","covers/cover-hp-buckbeaks-flight"],"every":[],"any":false,"top":false},{"id":"world-expo","rank":0,"edge":[197.5,-205.5,195.5,-202,204.5,-197.5,209.5,-211.5,181,-226.5,183,-233,181,-245,190.5,-270,190,-272,178.5,-274,171,-261,171,-268,177,-275,175,-275.5,178.5,-283.5,175,-285,178,-291.5,170,-295.5,170,-301,205,-304,205,-306,200.5,-306,202,-392,145.5,-393,146,-395,138,-395.5,138,-393,121.5,-393,121.5,-377.5,118,-378,117.5,-368.5,121,-368.5,119.5,-312,117,-313,117.5,-353.5,108,-353.5,90.5,-358,75.5,-352.5,82,-326.5,79.5,-314,73.5,-301,76.5,-290.5,71,-288,66.5,-299,68.5,-306,52,-347.5,67,-352.5,60.5,-369.5,43.5,-363.5,49.5,-346.5,9.5,-330.5,-2,-336.5,-8.5,-324.5,1,-320.5,15.5,-285,13,-278,20.5,-271,15,-265,3.5,-274,-1,-268.5,0,-264.5,15,-252,11,-235,12.5,-228.5,18,-230,32,-227,37.5,-215.5,45,-216,49.5,-211.5,58,-212,73.5,-216.5,86.5,-215.5,105,-218,111,-216,114,-218.5,114,-221.5,128,-229,140,-231,139,-223.5,147,-221,153.5,-215,160,-218.5,167,-217,169,-220.5],"lead":["covers/cover-mib-main-theme"],"anchor":["covers/cover-mib-main-theme"],"pool":["music/world-expo/world-expo-lobby-time","music/world-expo/world-expo-bossa-antigua","music/world-expo/world-expo-vivacity","music/world-expo/world-expo-bossabossa"],"every":[3,3],"any":false,"top":false},{"id":"springfield","rank":0,"edge":[106.5,-68.5,109.5,-69.5,112,-74,126.5,-78,139,-71.5,154,-100,158.5,-98,160.5,-101.5,152.5,-105.5,166,-132.5,160.5,-135,159,-132,146.5,-138.5,155.5,-156,166.5,-150.5,168,-153.5,174,-150,200,-199.5,195.5,-202,197.5,-205.5,169,-220.5,167,-217,160,-218.5,153.5,-215,147,-221,139,-223.5,140,-231,122,-226,127,-219,120,-213,117,-206.5,116.5,-200,119.5,-191,111,-174.5,104.5,-167.5,104,-160,100.5,-156,103,-151,97.5,-142.5,91,-125.5,90.5,-113,95,-96,92.5,-90.5,95,-80,105,-69],"lead":[],"anchor":[],"pool":["music/springfield/springfield-sneaky-snitch","music/springfield/springfield-gaslamp-funworks","music/springfield/springfield-march-of-the-spoons","music/springfield/springfield-monkeys-spinning-monkeys","music/springfield/springfield-winner-winner"],"every":[],"any":false,"top":false},{"id":"dreamworks","rank":0,"edge":[148,30,181.1,30,181.4,27.4,186.5,25,185.1,18,192,16.5,219,1.5,217.2,-7,235.3,-13,236.7,-9.5,225,-4,227.9,4.7,215.5,10.5,224.5,30,315.5,30,321,27.5,299.6,-18.7,306.5,-23.5,311.5,-34,314,-47.5,310.6,-55.9,312.4,-62.5,319.3,-67.4,324.5,-67.5,335.8,-92.2,349,-85,356.4,-101.4,367.5,-102,383,-142.5,268.9,-141,262,-145,251.7,-144.1,220,-158.5,217,-157,205.5,-134.5,215.8,-128.4,208,-111.7,182.5,-123.5,180.3,-120.4,177,-121.5,168.1,-104.3,162.5,-105.5,158.7,-98.9,154,-100,148,-88.6],"lead":[],"anchor":[],"pool":["covers/cover-shrek2-dragon","covers/cover-shrek2-prince-charming","covers/cover-httyd-this-is-berk","covers/cover-kfp-hero"],"every":[],"any":false,"top":false},{"id":"citywalk","rank":0,"edge":[150,440,470,440,470,640,150,640],"lead":[],"anchor":[],"pool":["music/citywalk/citywalk-funky-boxstep","music/citywalk/citywalk-aurea-carmina","music/citywalk/citywalk-loopster"],"every":[],"any":false,"top":false},{"id":"ioa-poe","rank":0,"edge":[-102,568,150,568,150,640,188,658,188,702,-102,702],"lead":[],"anchor":[],"pool":["music/park-score/park-score-banners-over-the-causeway-ii","music/park-score/park-score-banners-over-the-causeway","music/park-score/park-score-first-light-on-the-spires-ii","music/park-score/park-score-first-light-on-the-spires","music/park-score/park-score-the-hour-the-gates-unlock-ii","music/park-score/park-score-the-hour-the-gates-unlock"],"every":[],"any":true,"top":false},{"id":"ioa-marvel","rank":0,"edge":[-137,690,72,690,72,882,-137,882],"lead":[],"anchor":[],"pool":["music/park-score/park-score-against-the-north-wind-ii","music/park-score/park-score-against-the-north-wind","music/park-score/park-score-stormrunner-ii","music/park-score/park-score-stormrunner","music/park-score/park-score-the-leap","music/park-score/park-score-windward-ii","music/park-score/park-score-windward"],"every":[],"any":true,"top":false},{"id":"ioa-toon","rank":0,"edge":[-333,710,-137,710,-137,948,-333,948],"lead":[],"anchor":[],"pool":["music/world-expo/world-expo-lobby-time","music/world-expo/world-expo-bossa-antigua","music/world-expo/world-expo-vivacity","music/world-expo/world-expo-bossabossa"],"every":[],"any":true,"top":false},{"id":"ioa-skull","rank":0,"edge":[-446,856,-333,856,-333,941,-446,941],"lead":[],"anchor":[],"pool":["music/park-score/park-score-last-light-over-the-water-ii","music/park-score/park-score-last-light-over-the-water","music/park-score/park-score-sails-on-the-black-tide-ii","music/park-score/park-score-sails-on-the-black-tide","music/park-score/park-score-the-grey-sea-below-ii","music/park-score/park-score-the-grey-sea-below","music/park-score/park-score-the-long-glide-ii","music/park-score/park-score-the-long-glide"],"every":[],"any":true,"top":false},{"id":"ioa-jurassic","rank":0,"edge":[-468,607,-299,607,-299,856,-468,856],"lead":[],"anchor":[],"pool":["music/park-score/park-score-homefire-on-the-headland-ii","music/park-score/park-score-homefire-on-the-headland","music/park-score/park-score-the-sky-chorus","music/park-score/park-score-where-the-cliffs-break-open-ii","music/park-score/park-score-where-the-cliffs-break-open"],"every":[],"any":true,"top":false},{"id":"ioa-hogsmeade","rank":0,"edge":[-478,480,-299,480,-299,607,-478,607],"lead":[],"anchor":[],"pool":["music/wizarding/wizarding-industrious-ferret","music/wizarding/wizarding-mischief-maker","music/wizarding/wizarding-thatched-villagers","music/wizarding/wizarding-master-of-the-feast"],"every":[],"any":true,"top":false},{"id":"ioa-lost-continent","rank":0,"edge":[-299,490,-145,490,-145,635,-299,635],"lead":[],"anchor":[],"pool":["music/park-score/park-score-last-light-over-the-water-ii","music/park-score/park-score-last-light-over-the-water","music/park-score/park-score-sails-on-the-black-tide-ii","music/park-score/park-score-sails-on-the-black-tide","music/park-score/park-score-the-grey-sea-below-ii","music/park-score/park-score-the-grey-sea-below","music/park-score/park-score-the-long-glide-ii","music/park-score/park-score-the-long-glide"],"every":[],"any":true,"top":false},{"id":"ioa-seuss","rank":0,"edge":[-145,470,50,470,50,640,-145,640],"lead":[],"anchor":[],"pool":["music/dreamworks/dreamworks-carefree","music/dreamworks/dreamworks-life-of-riley","music/dreamworks/dreamworks-glitter-blast","music/dreamworks/dreamworks-teddy-bear-waltz"],"every":[],"any":true,"top":false},{"id":"lagoon","rank":-1,"edge":[-49.9,-149.5,-51.9,-104.1,-45.8,-68.3,-32,-43,-37,-24.1,-32.6,7.5,23.8,131.7,42.6,144.8,87.7,158.5,107.4,153.6,123.8,141,152,131.7,168.2,106.8,169.3,66.3,142,18.6,124,4,120.7,-20.7,141.4,-52.2,143,-65.5,136.1,-115.7,148.4,-152.6,161.6,-175.1,171.3,-210.9,170.8,-246.2,159.9,-277.8,146.5,-289.2,98.8,-310.5,57.7,-306.2,38.3,-297.5,19.6,-274.1,13.6,-253.6,-2,-237.1,-10.8,-199.4,-35,-180.6,-45.5,-166.5],"lead":[],"anchor":[],"pool":["music/park-score/park-score-last-light-over-the-water-ii","music/park-score/park-score-last-light-over-the-water","music/park-score/park-score-sails-on-the-black-tide-ii","music/park-score/park-score-sails-on-the-black-tide","music/park-score/park-score-the-grey-sea-below-ii","music/park-score/park-score-the-grey-sea-below","music/park-score/park-score-the-long-glide-ii","music/park-score/park-score-the-long-glide"],"every":[],"any":false,"top":false}]`);function fs(e,t,n,r=Math.random){if(!(e>0))return 0;if(t&&n?.first===`any`)return r()*Math.max(0,e-20);if(t&&n?.top)return 0;let[i,a]=t?[.04,.35]:[.08,.7];return(i+r()*(a-i))*e}var ps=ds.map(e=>{let t=e.edge;if(t.length===3)return{z:e,x0:t[0]-t[2],x1:t[0]+t[2],z0:t[1]-t[2],z1:t[1]+t[2]};let n=t.filter((e,t)=>!(t&1)),r=t.filter((e,t)=>t&1);return{z:e,x0:Math.min(...n),x1:Math.max(...n),z0:Math.min(...r),z1:Math.max(...r)}});function ms(e,t,n){if(e.length===3)return e[2]-Math.hypot(t-e[0],n-e[1]);let r=!1,i=1/0;for(let a=0,o=e.length-2;a<e.length;o=a,a+=2){let s=e[o],c=e[o+1],l=e[a]-s,u=e[a+1]-c;c>n!=e[a+1]>n&&t<s+(n-c)*l/u&&(r=!r);let d=Math.max(0,Math.min(1,((t-s)*l+(n-c)*u)/(l*l+u*u||1)));i=Math.min(i,(t-s-d*l)**2+(n-c-d*u)**2)}return(r?1:-1)*Math.sqrt(i)}function hs(e,t,n){let r=-1/0,i;for(let{z:a,x0:o,x1:s,z0:c,z1:l}of ps){if(e<o-18||e>s+18||t<c-18||t>l+18)continue;let u=ms(a.edge,e,t)+(a===n?2:0);if(u<-18)continue;let d=u<0?u:(a.rank+1)*1e3+u;d>r&&(r=d,i=a)}return i}var gs=class{deck=new Audio;history=new Map;current;target;candidate;active=!1;scan=0;gain=0;retry=0;failures=0;constructor(){let e=this.deck;e.volume=0,e.preload=`none`,e.onended=()=>{this.active&&this.current&&e.ended&&this.start(this.current)},e.onerror=()=>{this.active&&e.error&&++this.failures<3&&(this.retry=2)},e.onplaying=()=>{this.failures=this.retry=0}}start(e){let t=this.current!==e,n=this.history.get(e)??{since:0,anchor:0,gap:2,bag:[]},r=()=>{n.bag=[...e.pool];for(let e=n.bag.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n.bag[e],n.bag[t]]=[n.bag[t],n.bag[e]]}},i;if(t&&e.any){let t=e.anchor.concat(e.pool).filter(e=>!this.deck.src.endsWith(`/`+e+`.m4a`));i=t[Math.floor(Math.random()*t.length)],n.bag.length||r(),n.bag=n.bag.filter(e=>e!==i)}else t&&e.lead.length?i=e.lead[Math.floor(Math.random()*e.lead.length)]:e.anchor.length&&n.since>=n.gap-1?i=e.anchor[n.anchor++%e.anchor.length]:(n.bag.length||r(),n.bag.length>1&&this.deck.src.endsWith(`/`+n.bag[0]+`.m4a`)&&n.bag.push(n.bag.shift()),i=n.bag.shift());if(i){if(t||e.anchor.includes(i)){let[t=3,r=t]=e.every;n.since=0,n.gap=t+Math.floor(Math.random()*(r-t+1))}e.anchor.includes(i)||n.since++,this.history.set(e,n),this.current=e,this.deck.volume=this.gain=this.retry=0,this.deck.src=sn(`/audio/`+i+`.m4a`),this.deck.onloadedmetadata=()=>{let n=this.deck;t&&Number.isFinite(n.duration)&&(n.currentTime=fs(n.duration,!0,e.any?{first:`any`}:{top:e.top}))},this.deck.play().catch(()=>{})}}pause(){this.active&&(this.active=!1,this.deck.pause(),this.deck.volume=this.gain=this.retry=0)}resume(e,t){this.active||(this.active=!0,this.target=this.candidate=hs(e,t),this.failures=this.scan=0,this.target&&(this.current!==this.target||this.deck.error||this.deck.ended?this.start(this.target):this.deck.play().catch(()=>{})))}tick(e,t,n,r){if(this.active||this.resume(t,n),(this.scan-=e)<=0){this.scan=.25;let e=hs(t,n,this.current);e===this.candidate&&(this.target=e),this.candidate=e}let i=this.current!==this.target,a=i||!this.current||this.deck.readyState<2?0:r?.16:.3;if(this.gain!==a){let t=(i?.42:.25)*e;this.gain=this.gain>a?Math.max(a,this.gain-t):Math.min(a,this.gain+t),this.deck.volume=this.gain}i&&!this.gain?(this.failures=this.retry=0,this.target?this.start(this.target):(this.current=void 0,this.deck.pause())):this.retry>0&&(this.retry-=e)<=0&&this.current&&this.start(this.current)}},_s=2147483648;function vs(e,t,n,r,i,a,o,s,c,l=!1){let u=e.hits;if(!u)return;let{heads:d,links:f,points:p,cols:m,rows:h}=u,g=t+s*i-e.x0,_=r+s*o-e.z0,v=Math.floor(g),y=Math.floor(_),b=Math.sign(i),x=Math.sign(o),S=i?Math.abs(1/i):1/0,C=o?Math.abs(1/o):1/0,w=i?s+((i>0?v+1:v)-g)/i:1/0,T=o?s+((o>0?y+1:y)-_)/o:1/0;for(let e=s;e<c.d;){let u=v<0||y<0||v>=m||y>=h?-1:y*m+v;if(l?e=1/0:w<T?(e=w,w+=S,v+=b):(e=T,T+=C,y+=x),!(u<0))for(let e=d[u];e;e=f[e]){let u=f[e+1];if(u>=_s!==l)continue;let d=u&2147483647,m=p[d+3],h=p[d+4],g=p[d+5],_=p[d+6],v=p[d+7],y=p[d+8],b=a*y-o*v,x=o*_-i*y,S=i*v-a*_,C=m*b+h*x+g*S;if(Math.abs(C)<1e-9)continue;let w=t-p[d],T=n-p[d+1],E=r-p[d+2],D=(w*b+T*x+E*S)/C;if(D<0||D>1)continue;let O=T*g-E*h,k=E*m-w*g,A=w*h-T*m,ee=(i*O+a*k+o*A)/C;if(ee<0||D+ee>1)continue;let j=(_*O+v*k+y*A)/C;if(!(j<s||j>=c.d)&&(c.d=j,!l)){let e=h*y-g*v,t=m*v-h*_,n=(e*i+t*o>0?-1:1)/(Math.hypot(e,t)||1);c.x=e*n,c.z=t*n}}}}var ys={walk:{src:`polyhaven/concrete_pavement`,tint:`#a29b8f`},asphalt:{src:`polyhaven/asphalt_02`,tint:`#56575a`},concrete:{src:`polyhaven/concrete_floor_worn_001`,tint:`#a8a49c`},"brick-red":{src:`polyhaven/red_brick_03`},"brick-light":{src:`polyhaven/brick_wall_02`},"brick-pavers":{src:`polyhaven/stenciled_brick_floor`,tint:`#a5675b`},stucco:{src:`polyhaven/beige_wall_001`,tint:`#d6cbb8`},"stucco-smooth":{src:`polyhaven/white_plaster_02`,tint:`#dcd6cb`,contrast:.35},limestone:{src:`polyhaven/sandstone_blocks_08`,tint:`#cfc6b4`},"roof-membrane":{src:`polyhaven/bitumen`,tint:`#8c8a86`,paint:!0,contrast:.5},"paint-metal":{src:`polyhaven/green_metal_rust`,tint:`#2c3a2f`,paint:!0,contrast:.3},"metal-siding":{src:`polyhaven/box_profile_metal_sheet`,tint:`#c9c2b2`,paint:!0},turf:{src:`ambientcg/Grass001`},"wood-planks":{src:`polyhaven/weathered_brown_planks`,tint:`#7a6550`},"roof-clay":{src:`polyhaven/clay_roof_tiles_02`,tint:`#a65a3a`},"walk-stamped":{src:`polyhaven/stone_tiles_02`,tint:`#a39c90`,contrast:.5}},bs={"brick-taupe":`brick-light`,"brick-brown":`brick-red`,brownstone:`limestone`,"stucco-sand":`stucco`,"roof-shingle":`roof-membrane`,"wood-siding":`wood-planks`,sidewalk:`walk`,"plaza-checker":`walk`,"bigfire-rock":`limestone`,"plaster-aged":`stucco`},xs={"brick-taupe":`#ada291`,brownstone:`#6e5446`,"stucco-sand":`#d4cab8`,"roof-shingle":`#5f5d59`,"wood-siding":`#e4dfd2`,sidewalk:`#9e9b93`,"plaza-checker":`#9a6e60`,"bigfire-rock":`#d8d4c8`},Ss=Object.keys(ys),Cs=512;async function ws(e,t,n){let r=await fetch(sn(e),{headers:{Range:`bytes=${t}-${n}`}});if(!r.ok)throw Error(`${e}: ${r.status}`);let i=new Uint8Array(await r.arrayBuffer());return r.status===206?i:i.subarray(t,n+1)}async function Ts(e,t){let n=e.split(`/`).pop();for(let r of[`lo`,`mid`]){let i=`/assets/${e}/${n}-${r}.glb`,a=await ws(i,0,8191),o=new DataView(a.buffer,a.byteOffset).getUint32(12,!0),s=JSON.parse(new TextDecoder().decode(o+20<=a.length?a.subarray(20,20+o):await ws(i,20,19+o))),c=s.materials[0],l=s.textures[c.pbrMetallicRoughness.baseColorTexture.index],u=s.bufferViews[s.images[l.extensions?.KHR_texture_basisu?.source??l.source].bufferView],d=28+o+(u.byteOffset??0);if(new DataView((await ws(i,d,d+31)).slice().buffer).getUint32(20,!0)<Cs)continue;let f=(await ws(i,d,d+u.byteLength-1)).slice().buffer;return{map:await new Promise((e,n)=>t.parse(f,e,n)),tile:c.extras.tileSizeM,mean:c.extras.meanColor}}throw Error(`${e}: no ${Cs} px copy`)}var Es=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],Ds=class e{array;uniforms;finishes=new Map;constructor(e,t){this.array=e,this.uniforms={uPhotos:{value:e},uRatio:{value:t}}}static async load(t,n){let r=await Promise.all(Ss.map(e=>Ts(ys[e].src,t).then(e=>(n(),e)))),i=r[0].map,a=[],o=r.map(({map:e})=>e.mipmaps.findIndex(e=>e.width<=Cs)),s=Math.min(...r.map(({map:e},t)=>e.mipmaps.length-o[t]));for(let e=0;e<s;e++){let t=r.map(({map:t},n)=>t.mipmaps[o[n]+e]),n=t[0].data.byteLength,s=new Uint8Array(n*t.length);t.forEach((e,t)=>{if(e.data.byteLength!==n||r[t].map.format!==i.format)throw Error(`${Ss[t]}: its photo does not fit the array`);s.set(e.data,t*n)}),a.push({data:s,width:t[0].width,height:t[0].height})}let c=new Ue(a,Cs,Cs,Ss.length,i.format,i.type);c.colorSpace=ne,c.wrapS=c.wrapT=on,c.magFilter=jt,c.minFilter=St,c.anisotropy=4,c.needsUpdate=!0;let u=r.map(({mean:e},t)=>{let n=ys[Ss[t]],r=n.contrast??1;return n.paint?new l(1/Es(e),0,0,-r):new l(1/e[0],1/e[1],1/e[2],r)}),d=new e(c,u);Ss.forEach((e,t)=>d.finishes.set(e,{layer:t,tile:r[t].tile,tint:ys[e].tint??null,mean:r[t].mean}));for(let e of r)e.map.dispose();return d}finish(e){let t=this.finishes.get(e);if(t)return t;let n=this.finishes.get(bs[e]??``);return n?{...n,tint:xs[e]??n.tint}:null}material(e){let t=new gt({vertexColors:!0});return t.name=`quest-surface`,t.onBeforeCompile=t=>{Object.assign(t.uniforms,this.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 uvl;
varying vec2 vPlace;
flat varying float vLayer;
varying vec3 vAt;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vPlace = uvl.xy; vLayer = uvl.z; vAt = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\nuniform mediump sampler2DArray uPhotos;\nuniform vec4 uRatio[${Ss.length}];\nvarying vec2 vPlace;\nflat varying float vLayer;\nvarying vec3 vAt;\n${Os}`).replace(`#include <color_fragment>`,`
          float gloss = vColor.a;
          vec3 photo = texture(uPhotos, vec3(vPlace, max(vLayer, 0.0))).rgb;
          vec4 ratio = uRatio[int(max(vLayer, 0.0) + 0.5)];
          vec3 vary = ratio.w < 0.0 ? vec3(dot(photo, vec3(0.2126, 0.7152, 0.0722)) * ratio.x) : photo * ratio.rgb;
          diffuseColor.rgb = vColor.rgb * (vLayer < -0.5 ? vec3(1.0) : mix(vec3(1.0), vary, abs(ratio.w)));
          if (vLayer < -4.5) {
            // A painted night sky above the covered alley. The same grain
            // also breaks up the pools of light on the paving below.
            float cloud = smoothstep(0.5, 1.5, vary.r);
            diffuseColor.rgb = mix(vec3(.003,.006,.018), vec3(.014,.044,.12), cloud);
          } else if (vLayer < -3.5) {
            gloss = 0.0;
            vec2 local = vec2(dot(vAt.xz, vec2(.94,.342)), dot(vAt.xz, vec2(-.342,.94)));
            vec2 footprint = fwidth(local);
            if (vColor.a < .35 || (vAt.x > -44.0 && vAt.z < -193.2 + .36*(vAt.x+36.5))) {
              // The outer stone flags reach up to the straight arch sill.
              vec2 p = local * vec2(1.31,1.91);
              vec2 px = max(footprint * vec2(1.31,1.91), vec2(.009));
              p.x += .4 * mod(floor(p.y), 2.0);
              vec2 edge = min(fract(p), 1.0-fract(p));
              vec2 slab = smoothstep(-px*.6, vec2(.012)+px*.6, edge);
              float grain = fract(52.982 * fract(dot(floor(p), vec2(.06711,.005837))));
              diffuseColor.rgb = vec3(.056,.059,.069) * mix(vec3(1.0),vary,.66) * (.885+.26*grain) * (.4+.6*slab.x*slab.y);
            } else {
            // Wet setts, staggered joints with the height of a pixel as the
            // lower limit on edge softness. No second texture or render pass.
            vec2 p = local * vec2(4.1,7.7);
            vec2 px = max(footprint * vec2(4.1,7.7), vec2(.012));
            p.x += .5 * mod(floor(p.y), 2.0);
            vec2 edge = min(fract(p), 1.0-fract(p));
            vec2 cobble = smoothstep(.015-px*.55, .045+px*.55, edge);
            float broken = fract(52.982 * fract(dot(floor(p), vec2(.06711,.005837))));
            float wet = smoothstep(.71, 1.5, vary.g + .45*broken);
            float joint = .15 + .85*cobble.x*cobble.y;
            diffuseColor.rgb *= joint * (.28 + .26*broken + wet*wet*wet*1.50);
            // A thin highlight along the upper wet stone edges.
            diffuseColor.rgb += vec3(.095,.090,.088)*wet*broken*cobble.x*cobble.y*(1.0-smoothstep(.03,.15,edge.y));
            }
          } else if (vLayer < -2.5) {
            // The globe's terrace (globe-fountain.ts terracePaving): sand wedges, maroon spokes and the cuts between the pours.
            vec2 rel = vAt.xz - vec2(272.92523, 358.4944); float r = length(rel), an = atan(rel.y, rel.x);
            vec3 sand = mix(vec3(0.38, 0.309, 0.24), vec3(0.52, 0.455, 0.37), 1.0 - smoothstep(0.063, 0.068, abs(sin(an + 1.29154))));
            float cut = abs(sin(an * 12.0)) * r / 12.0, w = max(fwidth(cut), 0.004);
            diffuseColor.rgb = mix(sand, vec3(0.315, 0.115, 0.09), 1.0 - smoothstep(0.057, 0.061, abs(sin(an - 1.13446)))) * mix(vec3(1.0), vary, 0.35) * (1.0 - 0.5 * (1.0 - smoothstep(0.0, w, cut)) * min(1.0, 0.012 / w));
          }`).replace(`#include <opaque_fragment>`,`
          if (vLayer < -3.5) outgoingLight += diffuseColor.rgb * 0.62;
          if (vLayer < -1.5 && vLayer > -2.5) outgoingLight += vColor.rgb * 1.2;
          #if NUM_DIR_LIGHTS > 0
          if (gloss > 0.01) {
            // A cheap mirror: the sky's own colors by the way the ray leaves, and the sun's glint.
            vec3 eye = normalize(vAt - cameraPosition), nw = inverseTransformDirection(normal, viewMatrix), back = reflect(eye, nw);
            float edge = pow(1.0 - clamp(dot(-eye, nw), 0.0, 1.0), 5.0), much = gloss * mix(0.08 + 0.55 * gloss * gloss, 1.0, edge);
            vec3 seen = mix(vec3(0.16, 0.16, 0.15), mix(uHazeSun * 1.7, vec3(0.28, 0.42, 0.75), smoothstep(0.0, 0.6, back.y)), smoothstep(-0.06, 0.06, back.y)) * (gloss > 0.8 ? 0.5 : gloss > 0.72 ? 0.9 : 0.35);
            outgoingLight = mix(outgoingLight, seen, much) + pow(clamp(dot(back, uSun), 0.0, 1.0), mix(18.0, 300.0, gloss * gloss)) * gloss * 3.0;
          }
          #endif
          outgoingLight = haze(outgoingLight, vAt);
          #include <opaque_fragment>`)},t.customProgramCacheKey=()=>`quest-surface`,t}},Os=`
uniform vec3 uHaze; uniform vec3 uHazeSun; uniform vec3 uSun; uniform float uHazeM;
vec3 haze(vec3 c, vec3 at) {
  vec3 d = at - cameraPosition; float far = length(d);
  return mix(c, mix(uHaze, uHazeSun, pow(max(dot(d / max(far, 0.001), uSun), 0.0), 2.0)), 1.0 - exp(-far / uHazeM));
}
`;function ks(e,t){Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;`).replace(`#include <project_vertex>`,`#include <project_vertex>
      #ifdef USE_INSTANCING
      vAt = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
      #else
      vAt = (modelMatrix * vec4(transformed, 1.0)).xyz;
      #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vAt;\n${Os}`).replace(`#include <opaque_fragment>`,`outgoingLight = haze(outgoingLight, vAt);
#include <opaque_fragment>`)}var As=1056,js=1320,Ms=-536,Ns=-320,Ps=class{field=new Uint8Array(As*js);add(e,t,n,r,i){let a=e-Ms,o=t-Ns;a<0||o<0||a>=As||o>=js||(this.paint(a,o,2.2,.58),this.paint(a+r,o+i,n*1.24,.52))}paint(e,t,n,r){for(let i=Math.max(0,Math.ceil(t-n));i<=Math.min(1319,t+n);i++)for(let a=Math.max(0,Math.ceil(e-n));a<=Math.min(1055,e+n);a++){let o=Math.min(1,((e-a)**2+(t-i)**2)/(n*n)),s=i*As+a,c=(1-o)*(1-o)*(1+2*o)*r;this.field[s]=Math.max(this.field[s],Math.round(255*c))}}};function Fs(e,t,n){let r=t-Ms,i=n-Ns,a=Math.floor(r),o=Math.floor(i);if(a<0||o<0||a>=1055||o>=1319)return 1;let s=a+o*As,c=r-a,l=i-o;return 1-((e[s]*(1-c)+e[s+1]*c)*(1-l)+(e[s+As]*(1-c)+e[s+As+1]*c)*l)/255}var Is={nyc:[[-9,188,-1.5,189],[-9,189,-6,190.5],[-4.5,189,0,190.5],[-8,191,-1,192],[1,191,5.5,192],[-5,192,6,194],[10.5,191,19,192.5],[7.5,192.5,19,194],[1,194,19,198],[16,188,20,191]],lagoon:[[99,-50,104,-47],[99,-47,100,-45.5],[101.5,-47,104,-45.5],[99,-45.5,104,-44],[109,-45,116,-43],[117,-43,126,-41.5],[117.5,-41.5,126,-39],[117,-39,123,-38],[113.5,54,119,58],[114,58,119,58.5],[115,58.5,119,59],[116,59,119,59.5]]},Ls={item:`3.10a-f-a`,record:`l-29_-202`,reference:`docs/references/diagon-3.10a-f.json`,openingNorthEdge:[[-34.28,-202.33],[-31.74,-201.3]],soffitAglM:4.5,posts:[[-35.7,-193.4],[-29.3,-190.7]],postWidthM:.4,route:[[-6,-178],[-13.28,-178.47],[-16.26,-180.13],[-14.21,-183.8],[-16.92,-185.3],[-20,-186],[-24,-189],[-28,-193],[-33,-196],[-39,-198],[-47,-201],[-55,-205],[-62,-207],[-66,-208]],northPassage:{item:`3.10a-f-f-b`,reference:`docs/references/diagon-3.10a-f-f-b.json`,posts:[[-24.92,-204.05],[-23.57,-209.07]],deckEdge:[[-28.3,-200.5],[-24.6,-214.5]],glazedRoof:{item:`3.10a-f-f-c`,deckSideWorldY:10.4,plazaSideWorldY:12,note:`East of deckEdge the 2018-19 lidar sees ground returns through a permeable roof rising 10.4 -> 12.0 m world to the plaza edge (the market glass, Graen ya240): no opaque mass there, an open green iron roof frame. deckEdge is the boundary between the opaque deck returns and the mixed ones (estimate, +-0.5 m).`},note:`The rest of the record north of the crossing is open at ground level under the same soffit: the covered passage from Carkitt Market to the main street (Graen 2018 ya240; lidar shows no ground returns under the deck band). Two 0.4 m posts on the plaza edge are estimates.`},stackPassage:{item:`3.10a-f-f-f`,reference:`docs/references/diagon-3.10a-f-f-f.json`,record:`w475731322`,soffitWorldY:5.95,deckEdge:[[-24.54,-214.73],[-23.036,-218.038]],glazedRoof:{deckSideWorldY:10.4,plazaSideWorldY:12},note:`The kept L0 box w475731322 is the deck band between the l-29 north passage and the Carkitt bridge, not a building: 2018-19 lidar has no ground returns under its west 4-5 m (deck at world Y 9.8-10.3) and mixed ground + 10-12 m returns east of it (permeable glazed roof, as both neighbours), and Graen 2018 ya240 shows the passage running on under it. Open at ground level under the north passage soffit (world 5.95); the deck mass stays west of deckEdge (joins the l-29 deckEdge at the record north edge and the bridge east edge at its south edge); east of it the glazed iron roof frame 10.4 -> 12.0 m. Estimates.`},note:`Only the southern main-street crossing below the occupied bridge is open. Original complete roof/top and northern solid envelope retained. Opening edge follows mapped south face of w475731317. Soffit and support dimensions are estimates from dated viewing evidence; northern Carkitt roofs remain unresolved.`},Rs={about:`Studios restricted ground in project metres [x,z]. Rings are closed implicitly. Screens and backs are inclusive vertex spans for visible runs and existing walls respectively. Walk and tourist exclusions use the whole ring.`,areas:[{id:`drift`,ring:[[243.56,379.75],[232.4,380.35],[222.3,374.95],[207.45,374.85],[196,356.95],[194,357.4],[160.3,344.65],[148.2,334],[134.7,318],[135.7,316.1],[132.4,312.2],[130.55,302.6],[121.4,300.2],[118.9,299.5],[114,297.7],[107.5,294.6],[107.5,293.95],[71.64,282.02],[68,284.7],[67.3,286],[66,286.3],[61.9,284.6],[45.15,287.75],[44.6,288],[40,278],[18.9,270.9],[10.9,267],[-12.7,259],[-13.2,260.3],[-51,243],[-76,233],[-81,227.7],[-102,222],[-118,217.8],[-132,218],[-149,231.4],[-161.5,259],[-135,269],[-114.7,271],[-109.1,272.9],[-103,254.8],[-71.65,267.5],[-60,272.1],[11,300.8],[14.3,306.5],[48,319.45],[51.55,315.6],[92,329.2],[96,357.8],[103.8,378.7],[129,400],[142,408.5],[155,414.3],[164,417.8],[170.8,418.5],[175,420.4],[180,423.6],[184,428.6],[186.1,432.5],[189,432.5],[192.3,434.8],[193.66,438.14],[223.53,429.17],[229.07,424.51],[230.26,421.05],[232.29,417.4],[236.13,414.87],[239.55,413.86],[241.07,412.22],[243.87,408.62],[249,399.77],[250.57,398.82],[250.95,397.7],[250.29,396.1],[249.18,395.51]],screens:[[0,5],[6,8],[9,10],[11,13],[13,16],[17,23],[26,27],[29,35],[38,39],[41,42],[45,46],[48,61]]},{id:`expo`,ring:[[173.1,-271.8],[173.1,-262.4],[170,-257.3],[165.7,-253.3],[164,-249.2],[162.8,-241],[162.8,-235.2],[162.8,-227.6],[169.5,-221.7],[169.5,-218.4],[178,-193],[156.1,-156.8],[146.25,-137.8],[160,-130],[166,-116],[176,-114],[190,-125],[226,-165],[241,-175],[258,-214],[253,-286],[183,-309],[169,-300],[170,-282]],screens:[[0,9]],backs:[[11,12]]}]},Y=.2,zs={x0:354,z0:434,w:350,h:500};function Bs(e,t){let{x0:n,z0:r,w:i,h:a}=zs;return e>=n&&e<n+i*.2&&t>=r&&t<r+a*.2}var Vs=.4,Hs=1.85;function Us(e,t,n,r,i=!1,a=!1){let o=r.id===`citywalk-deck`,s=!!r.id?.startsWith(`ioa-`)&&r.id!==`ioa-poe`,c=o?12:i?4.2:3.2,l=r.id===`citywalk`,u=l||o||s?12:8,{x0:d,z0:f,w:p,h:m}=r,h=d+p*Y,g=f+m*Y;for(let i=0;i+2<t.length;i+=3){let o=t[i]*3,_=t[i+1]*3,v=t[i+2]*3,y=e[o],b=e[o+1],x=e[o+2],S=e[_]-y,C=e[_+1]-b,w=e[_+2]-x,T=e[v]-y,E=e[v+1]-b,D=e[v+2]-x;if(Math.max(y,y+S,y+T)<d||Math.min(y,y+S,y+T)>h||Math.max(x,x+w,x+D)<f||Math.min(x,x+w,x+D)>g||Math.min(b,b+C,b+E)>u)continue;if(n){let e=w*T-S*D;if(Math.abs(e)<.6*Math.hypot(C*D-w*E,e,S*E-C*T))continue}let O=Math.max(1,Math.min(400,Math.ceil(Math.max(Math.hypot(S,C,w),Math.hypot(T,E,D),Math.hypot(S-T,C-E,w-D))/.13)));for(let e=0;e<=O;e++)for(let t=0;t<=O-e;t++){let i=e/O,o=t/O,u=Math.floor((y+S*i+T*o-d)/Y),h=Math.floor((x+w*i+D*o-f)/Y);if(u<0||h<0||u>=p||h>=m)continue;let g=h*p+u,_=b+C*i+E*o;if(n){if(!s&&_<=r.land[g]-.6)continue;if(!s&&_>=r.land[g]+c){let e=d+(u+.5)*Y,t=f+(h+.5)*Y,n=t>=339&&t<385&&Math.abs(e-291.7-(t-336.5)*.474)<3&&_>2.65&&_<2.95,r=l&&e>=179&&e<229&&Math.abs(t-608.4+(e-182.78)*.407)<8.6&&_>2.35&&_<3.65;if(!n&&!r&&!(l&&e>=353&&e<=359&&t>=560&&t<=566&&_>=5.2&&_<=7.9))continue}(!r.paved[g]||_>r.y[g])&&(r.y[g]=_),r.paved[g]=1}else{let e=_-r.y[g];if(e>(a?-.25:Vs)&&e<Hs){r.shut[g]=1;let t=Math.round(e*100);t>r.high[g]&&(r.high[g]=t)}}}}}function Ws(e,t,n){let r=e.slice();for(let i=1;i<n-1;i++)for(let n=1;n<t-1;n++){let a=i*t+n;e[a]&&(r[a-1]=r[a+1]=r[a-t]=r[a+t]=1)}return r}var Gs=128,Ks=class e{x;z;width;districts;ids;constructor(e,t,n,r,i){this.x=e,this.z=t,this.width=n,this.districts=r,this.ids=i}static async load(){let t=await fetch(sn(`/assets/crowd/grid.uocgz`));if(!t.ok)throw Error(`Quest street map `+t.status);let n=await ln(t),r=new DataView(n).getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,r)));if(i.res!==.5||i.version!==1)throw Error(`Unexpected crowd map`);let a=i.width*i.height,o=new Uint8Array(n,8+r,a),s=new Uint8Array(n,8+r+a,a),c=1320,l=2124,u=new Uint8Array(c*l);for(let e=0;e<l;e++)for(let t=0;t<c;t++){let n=((-360-i.z0)*2+e)*i.width+(-160-i.x0)*2+t;n>=0&&o[n]&&(u[e*c+t]=s[n])}for(let e=0;e<2;e++){let e=u.slice();for(let t=c;t<e.length-c;t++)e[t]||(u[t]=e[t-1]||e[t+1]||e[t-c]||e[t+c]||0)}let d=i.zones.indexOf(`diagon`)+1,f=[Ls.route.slice(0,6),[[-68,-181],[-70.1,-180.4],[-72.5,-181.6],[-74,-182.4],[-76.4,-184]],[[-8.5,-217],[-7.2,-214.2],[-6.4,-211.6],[-5.97,-209.98],[-3.39,-207.4],[.17,-205.45],[1.5,-206.66],[2.82,-205.95],[3.69,-203.56],[6.34,-202.14]],[[-3.61,-184.62],[-5.82,-185.8],[-8.72,-185.47],[-11.63,-187.03],[-10.31,-189.9],[-12.08,-190.85],[-13.58,-191.65],[-17,-188.4]]];function p(e,t,n){for(let r=1;r<e.length;r++){let[i,a]=e[r-1],[o,s]=e[r],l=Math.ceil(Math.hypot(o-i,s-a)*4);for(let e=0;e<=l;e++){let r=Math.floor((160+i+(o-i)*e/l)*2),d=Math.floor((360+a+(s-a)*e/l)*2);for(let e=-n;e<=n;e++)for(let i=-n;i<=n;i++)i*i+e*e<=n*n+1&&(u[(d+e)*c+r+i]||=t)}}}for(let e of f)p(e,d,2);p([[322,-80],[320,-76],[321,-72]],i.zones.indexOf(`dreamworks`)+1,1);let m=i.zones.indexOf(`citywalk`)+1,h=i.zones.indexOf(`front-lot`)+1;for(let e=1470;e<1516;e++)for(let t=948;t<980;t++)u[e*c+t]===h&&(u[e*c+t]=m|Gs);for(let e of[[[315,386],[318,393],[320,399]],[[252,396],[252,401],[243,414]],[[352.7,542.8],[352.7,549],[357.7,548.2],[369,555.1],[376,565.8]],[[352.7,549],[349.7,559.6],[358.6,565],[368.2,557]],[[376,565.8],[390,540.8],[395,530.2]],[[305,594],[317,583.5],[335,604]],[[374,567],[389,581],[391.5,586]],[[394,526],[395,530],[397,537]]])p(e,m|Gs,4);for(let e=1872;e<1964;e++)for(let t=628;t<690;t++)u[e*c+t]=m|Gs;for(let e=1884;e<1960;e++)for(let t=686;t<772;t++){let n=t/2-160,r=e/2-360,i=(n-182.78)*.926-(r-608.4)*.377;i>=1&&i<46&&Math.abs((r-608.4)*.926+(n-182.78)*.377)<7.4&&(u[e*c+t]=m|Gs)}let g=i.zones.indexOf(`lagoon`)+1,_=[[-43,99,113],[-37,91,128],[-24,85,132],[-13,81,133],[0,84,131],[14,90,132],[29,100,134],[45,110,137],[56,118,139],[64,124,137]];for(let e=1;e<_.length;e++){let[t,n,r]=_[e-1],[i,a,o]=_[e];for(let e=t;e<i;e+=.5){let s=(e+.25-t)/(i-t),l=(e+360)*2*c+320;for(let e=Math.ceil(2*(n+s*(a-n)));e<2*(r+s*(o-r));e++)u[l+e]||=g}}let v=i.zones.indexOf(`hollywood`)+1,y=i.zones.indexOf(`production`)+1;for(let e=908;e<1122;e++)for(let t=e*c+504;t<e*c+520;t++)u[t]===v&&(u[t]=y);for(let e=0;e<4;e++){let e=u.slice();for(let t=c;t<e.length-c;t++)if(!e[t]){let n=e[t-1]||e[t+1]||e[t-c]||e[t+c];n&&(u[t]=n|Gs)}}for(let[e,t,n,r]of[[382,538,401,561],[401,542,419,555],[393,572,402.5,584],[392,578,398,586.5],[384,589,395.5,600],[390,588,395,589],[373,574,378.5,580.5]])for(let i=(360+t)*2;i<(360+r)*2;i++)for(let t=i*c+(160+e)*2;t<i*c+(160+n)*2;t++)u[t]||=m|Gs;let b=i.zones.indexOf(`ioa-poe`)+1;for(let e=1856;e<2124;e++)for(let t=116;t<696;t++){let n=e*c+t;((u[n]??0)&-129)!==m&&(u[n]=b|Gs)}for(let[e,t]of Object.entries(Is)){let n=i.zones.indexOf(e)+1;for(let[e,r,i,a]of t)for(let t=(360+r)*2;t<(360+a)*2;t++)for(let r=t*c+(160+e)*2;r<t*c+(160+i)*2;r++)(!u[r]||u[r]===(n|Gs))&&(u[r]=n)}for(let e of Rs.areas){let t=e.ring;for(let e=0;e<l;e++)for(let n=0;n<3;n++){let r=-360+e/2+n/4,i=[];for(let e=0;e<t.length;e++){let[n,a]=t[e],[o,s]=t[(e+1)%t.length];r>=a!=r>=s&&i.push(n+(o-n)*(r-a)/(s-a))}i.sort((e,t)=>e-t);for(let t=0;t+1<i.length;t+=2){let n=Math.floor((i[t]+160)*2),r=Math.ceil((i[t+1]+160)*2);u.fill(0,e*c+Math.max(0,n),e*c+Math.min(c,r))}}}return new e(-160,-360,c,u,i.zones)}at(e,t,n=!1){let r=Math.floor((e-this.x)*2),i=Math.floor((t-this.z)*2);if(r<0||r>=this.width||i<0)return 0;let a=this.districts[i*this.width+r]??0;return n?a&-129:a&Gs?0:a}},qs=class{r;zone;floor=null;reached=null;constructor(e,t){this.r=e,this.zone=t}cell(e,t){let{x0:n,z0:r,w:i,h:a}=this.r,o=Math.floor(e*5)-Math.round(n*5),s=Math.floor(t*5)-Math.round(r*5);return o<0||s<0||o>=i||s>=a?-1:s*i+o}};function Js(e,t,n,r,i,a,o,s){let c=o[s],l=(e-n)/Y-.5,u=(t-r)/Y-.5,d=Math.max(0,Math.min(i-2,Math.floor(l))),f=Math.max(0,Math.min(a-2,Math.floor(u))),p=Math.min(1,Math.max(0,l-d)),m=Math.min(1,Math.max(0,u-f)),h=f*i+d,g=.32,_=o[h],v=o[h+1],y=o[h+i],b=o[h+i+1];return Math.abs(_-c)>g&&(_=c),Math.abs(v-c)>g&&(v=c),Math.abs(y-c)>g&&(y=c),Math.abs(b-c)>g&&(b=c),(_*(1-p)+v*p)*(1-m)+(y*(1-p)+b*p)*m}var Ys=[-180,-420,520,724];function Xs(e){return{from:Math.max(0,Math.floor(Ys[1]-e.z0)),to:Math.min(e.height-1,Math.ceil(Ys[3]-e.z0))}}function Zs(e){let t=1048576;if(e.length!==4*t)throw Error(`Unexpected sky size`);let n=new Uint32Array(t),r=0;for(let i=0;i<t;i++)r^=e[i]|e[t+i]<<8|e[2*t+i]<<16|e[3*t+i]<<24,n[i]=r;return n}function Qs(e,t){if(e.length!==2*t)throw Error(`Unexpected elevation count`);let n=new Uint16Array(t),r=0;for(let i=0;i<t;i++)r=r+(e[i]|e[t+i]<<8)&65535,n[i]=r;return n}var $s={sky:`/assets/quest/sky-b4e8b06c8f89ea05.bin`,ground:`/assets/quest/heights-c58dccaa19ff76e9.bin`};async function ec(e){let t=await fetch(sn(e));if(!t.ok)throw Error(`Quest startup: ${e} (${t.status})`);return new Uint8Array(await ln(t))}var X=[100,40,314,402],Z=Math.round((X[2]-X[0])/Y),tc=Math.round((X[3]-X[1])/Y),nc=130,rc=14,ic=.32,ac=class e{streets;meta;rows;z0;y=new Float32Array(Z*tc);paved=new Uint8Array(Z*tc);shut=new Uint8Array(Z*tc);high=new Uint8Array(Z*tc);beyond=new Uint8Array(Z*tc);reach=new Uint8Array(Z*tc);closed=new Map;missing=new Map;walls=[];tiles=[];posts=[];constructor(e,t,n,r){this.streets=e,this.meta=t,this.rows=n,this.z0=r;for(let e=0;e<tc;e++)for(let t=0;t<Z;t++)this.y[e*Z+t]=this.land(X[0]+(t+.5)*Y,X[1]+(e+.5)*Y)}static async load(t){let n=await fetch(sn(`/assets/terrain/terrain.json`));if(!n.ok)throw Error(`terrain: ${n.status}`);let r=await n.json(),i=r.fine,{from:a,to:o}=Xs(i),s=$s?Qs(await ec($s.ground),(o-a+1)*i.width):new Uint16Array((await ws(`/assets/terrain/${i.file}`,a*i.width*2,(o+1)*i.width*2-1)).slice().buffer);return t(),new e(await Ks.load(),r,s,i.z0+a)}districtAt(e,t){if(e<120&&t>=480){let n=this.tile(e,t)?.r.id;if(n?.startsWith(`ioa-`))return n}return this.streets.ids[this.streets.at(e,t,!0)-1]??``}land(e,t){let n=this.meta.fine,r=this.rows.length/n.width,i=Math.min(n.width-1.001,Math.max(0,e-n.x0)),a=Math.min(r-1.001,Math.max(0,t-this.z0)),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=(e,t)=>this.rows[t*n.width+e];return this.meta.heights.yOffset+this.meta.heights.yScale*((u(o,s)*(1-c)+u(o+1,s)*c)*(1-l)+(u(o,s+1)*(1-c)+u(o+1,s+1)*c)*l)}solid=(e,t,n,r=!1)=>{if(r&&e.length){let n=1/0,r=1/0,i=-1/0,a=-1/0;for(let t=0;t<e.length;t+=3)n=Math.min(n,e[t]),i=Math.max(i,e[t]),r=Math.min(r,e[t+2]),a=Math.max(a,e[t+2]);if((i<X[0]||n>X[2]||a<X[1]||r>X[3])&&i-n<10&&a-r<10){n=Math.floor(n/Y)*Y,r=Math.floor(r/Y)*Y;let o=Math.ceil((i-n)/Y)+1,s=Math.ceil((a-r)/Y)+1,c=o*s,l=new Float32Array(c).fill(this.land((i+n)/2,(a+r)/2)),u=new Uint8Array(c);Us(e,t,!1,{x0:n,z0:r,w:o,h:s,y:l,paved:u,land:l,shut:u,high:new Uint8Array(c)});for(let e=0;e<c;e++)u[e]&&this.posts.push(n+(e%o+.5)*Y,r+(Math.floor(e/o)+.5)*Y,0);return}}this.walls.push({p:e,index:t,floor:n})};canopy=new Ps;post(e,t,n,r=0,i=0,a=0){r>0&&this.canopy.add(e,t,r,i,a),this.posts.push(e,t,n);let o=Math.floor((e-n-X[0])/Y),s=Math.floor((e+n-X[0])/Y),c=Math.floor((t-n-X[1])/Y),l=Math.floor((t+n-X[1])/Y);for(let e=Math.max(0,c);e<=Math.min(tc-1,l);e++)for(let t=Math.max(0,o);t<=Math.min(Z-1,s);t++)this.shut[e*Z+t]=1,this.high[e*Z+t]=255}async settle(e){let t=performance.now(),n=()=>new Promise(e=>setTimeout(e)),r={x0:X[0],z0:X[1],w:Z,h:tc,y:this.y,paved:this.paved,shut:this.shut,land:this.y.slice(),high:this.high};for(let e of this.walls)e.floor&&Us(e.p,e.index,!0,r);await n();let i=0;for(let e of this.walls)Us(e.p,e.index,!1,r),++i%24==0&&await n();let a=await this.cut(`hollywood-north`,`hollywood`,[120,-68,214,40],async()=>{});for(let e of this.walls)e.floor&&Us(e.p,e.index,!0,a);for(let e of this.walls)Us(e.p,e.index,!1,a);a.shut=Ws(a.shut,a.w,a.h),a.land=new Float32Array,this.tiles.push(new qs(a,a.zone)),this.walls=[],this.shut.set(Ws(this.shut,Z,tc));let o=this.streets.ids.indexOf(`hollywood`)+1;for(let e=0;e<(100-X[1])/Y;e++)for(let t=0;t<Z;t++)this.streets.at(X[0]+(t+.5)*.2,X[1]+(e+.5)*.2)!==o&&(this.shut[e*Z+t]=1);this.start=e;let s=await this.flood(async()=>{});return await this.connect(async()=>{}),{open:s*Y*Y,ms:performance.now()-t}}start=[0,0];async flood(e){let t=new Uint8Array(Z*tc),n=new Int32Array(Z*tc),r=Math.max(...this.carved().map(e=>e[4]),-99),{y:i,shut:a}=this,o=new Uint8Array(Z*tc);for(let e of this.closed.values())for(let[t,n,r,i]of e)for(let e=Math.max(0,Math.floor((n-X[1])/Y));e<Math.min(tc,(i-X[1])/Y);e++)o.fill(1,e*Z+Math.max(0,Math.floor((t-X[0])/Y)),e*Z+Math.min(Z,Math.max(0,Math.floor((r-X[0])/Y))));let s=0,c=0,l=this.cell(this.start[0],this.start[1]);l>=0&&(n[c++]=l,t[l]=1);let u=(e,s)=>{t[s]||a[s]||o[s]||Math.abs(i[s]-i[e])>ic||i[s]<r+.15||(t[s]=1,n[c++]=s)};for(;s<c;){let t=n[s++],r=t%Z;r>0&&u(t,t-1),r<Z-1&&u(t,t+1),t>=Z&&u(t,t-Z),t<Z*(tc-1)&&u(t,t+Z),s%8192==0&&await e()}let d=new Uint8Array(Z*tc),f=this.high,p=c,m=(e,a,s)=>{t[a]||d[a]||o[a]||i[a]<r+.15||f[a]>nc||f[a]===0&&Math.abs(i[a]-i[e])>3||(d[a]=s,n[c++]=a)};for(let t=0;t<p;t++){let r=n[t],i=r%Z;i>0&&m(r,r-1,rc),i<Z-1&&m(r,r+1,rc),r>=Z&&m(r,r-Z,rc),r<Z*(tc-1)&&m(r,r+Z,rc),t%16384==0&&await e()}for(let t=p;t<c;t++){let r=n[t],i=r%Z,a=d[r]-1;a<1||(i>0&&m(r,r-1,a),i<Z-1&&m(r,r+1,a),r>=Z&&m(r,r-Z,a),r<Z*(tc-1)&&m(r,r+Z,a),t%16384==0&&await e())}return this.beyond=d,this.reach=t,this.kept=null,p}close(e,t,n){this.missing.set(e,n),this.closed.set(e,t);let r=this.tiles.findIndex(t=>t.r.id===e);r>=0&&(this.tiles.splice(r,1),this.spaces=new Float32Array)}async cut(e,t,[n,r,i,a],o){let s=Math.round((i-n)/Y),c=Math.round((a-r)/Y),l={id:e,zone:this.streets.ids.indexOf(t)+1,x0:n,z0:r,w:s,h:c,y:new Float32Array(s*c),paved:new Uint8Array(s*c),shut:new Uint8Array(s*c),land:new Float32Array(s*c),high:new Uint8Array(s*c)};for(let e=0;e<c;e++){e%6==0&&await o();let t=r+(e+.5)*Y;for(let r=0;r<s;r++){let i=n+(r+.5)*Y,a=e*s+r,o=this.cell(i,t);l.land[a]=this.land(i,t),l.y[a]=o>=0?this.y[o]:l.land[a],o>=0&&(l.paved[a]=this.paved[o])}}for(let e=0;e<this.posts.length;e+=3){e%1536==0&&await o();let t=this.posts[e]-n,i=this.posts[e+1]-r,a=this.posts[e+2];for(let e=Math.max(0,Math.floor((i-a)/Y));e<=Math.min(c-1,Math.floor((i+a)/Y));e++)for(let n=Math.max(0,Math.floor((t-a)/Y));n<=Math.min(s-1,Math.floor((t+a)/Y));n++)l.shut[e*s+n]=1,l.high[e*s+n]=255}return l}async open(e,t,n){let r=Math.round((t.x0-X[0])/Y),i=Math.round((t.z0-X[1])/Y),a=this.closed.get(e),o=a?.length;if(o)for(let e=Math.max(0,-i);e<Math.min(t.h,tc-i);e++){e%32==0&&await n();for(let n=Math.max(0,-r);n<Math.min(t.w,Z-r);n++){let a=(i+e)*Z+r+n,o=e*t.w+n;t.paved[o]&&(this.y[a]=t.y[o],this.paved[a]=1),t.shut[o]&&(this.shut[a]=1),this.high[a]=Math.max(this.high[a],t.high[o])}}t.land=new Float32Array,this.tiles.push(new qs(t,t.zone));let s=this.missing.get(e);this.closed.delete(e),this.missing.delete(e);try{o&&await this.flood(n),await this.connect(n)}catch(t){throw this.close(e,a??[],s),o&&await this.flood(n),t}}tile(e,t){for(let n of this.tiles){let r=n.cell(e,t);if(r>=0&&n.floor&&n.floor[r]>1)return n}}spaces=new Float32Array;over;hunting;async prepareHunt(e,t){this.over=e,await this.connect(t)}head=[0,0];foothold=[0,0];follow(e,t){let n=Math.floor(e*5),r=Math.floor(t*5);(n!==this.head[0]||r!==this.head[1])&&(this.head[0]=n,this.head[1]=r,this.walkable(e,t)&&(this.foothold[0]=n,this.foothold[1]=r))}floodOrigin(){let[e,t]=this.head,[n,r]=this.foothold;if(this.walkable((e+.5)/5,(t+.5)/5))return this.head;let i=12.5;if((n-e)**2+(r-t)**2<i**2&&this.walkable((n+.5)/5,(r+.5)/5))return this.foothold;let a=i**2,o=[e,t];for(let n=-12;n<=12;n++)for(let r=-12;r<=12;r++){let i=r*r+n*n;i<a&&this.walkable((e+r+.5)/5,(t+n+.5)/5)&&(a=i,o[0]=e+r,o[1]=t+n)}return o}matchPaving(e,t,n,r,i,a){let o=this.tiles.find(e=>e.r.id===t);if(!o)return;let s=e.r;for(let t=r*5;t<a*5;t++)for(let r=n*5;r<i*5;r++){let n=(r+.5)/5,i=(t+.5)/5,a=e.cell(n,i),c=o.cell(n,i);if(a<0||c<0||s.shut[a]||s.paved[a]||!o.r.paved[c]||o.r.shut[c]||this.streets.at(n,i)!==e.zone)continue;let l=o.r.y[c];s.paved[a]=1,s.y[a]=l,e.floor[a]=Math.round(l*100)+1e3}}async connect(e){let t=[],n=this.head[1]>=2350&&this.tiles.some(e=>e.r.id?.startsWith(`ioa-`))&&this.tiles.every(e=>e.r.id===`hollywood-north`||e.r.id?.startsWith(`ioa-`)),r=n?this.tiles.filter(e=>e.r.id!==`hollywood-north`):this.tiles;for(let n of r){let{x0:r,z0:i,w:a,h:o,y:s,shut:c}=n.r;if(!n.floor){n.floor=new Uint16Array(a*o);let t=n.r.id===`ioa-poe`,l=!t&&n.r.id?.startsWith(`ioa-`),u=this.streets.ids.indexOf(`citywalk`)+1;for(let d=0;d<o;d++){d%12==0&&await e();for(let e=0;e<a;e++){let o=d*a+e;n.r.id===`citywalk`&&r+(e+.5)*.2<X[2]&&i+(d+.5)*.2<X[3]||(t&&r+(e+.5)*.2>=120&&this.streets.at(r+(e+.5)*.2,i+(d+.5)*.2,!0)===u?c[o]=0:(n.r.id===`citywalk`||t||l)&&!n.r.paved[o]?(l||t&&r+e*.2<80)&&(c[o]=0):c[o]?n.floor[o]=1:s[o]>-1.35&&(l||this.streets.at(r+(e+.5)*.2,i+(d+.5)*.2,!!n.r.paved[o])===n.zone)&&(n.floor[o]=Math.round(s[o]*100)+1e3))}}}n.r.id===`springfield`&&this.matchPaving(n,`expo`,121,-231,129,-226),n.r.id===`central-park`&&this.matchPaving(n,`hollywood-north`,122,0,128,8);let l=new Uint16Array(a*o);for(let t=0;t<l.length;t+=65536)l.set(n.floor.subarray(t,t+65536),t),await e();let u=n.r.hits?.roof;t.push({...u?{roof:u}:{},x:Math.round(r/Y),z:Math.round(i/Y),w:a,h:o,floor:l}),await e()}let i=n?t[0].x:X[0]/Y,a=n?t[0].z:X[1]/Y,o=n?0:Math.min(Z,Math.max(0,...t.map(e=>e.x+e.w-i+1))),s=n?0:Math.min(tc,Math.max(0,...t.map(e=>e.z+e.h-a+1))),c={x:i,z:a,w:o,h:s,floor:new Uint16Array(o*s)};for(let t=0;t<s;t++){t%32==0&&await e();for(let e=0;e<o;e++)this.reach[t*Z+e]&&(c.floor[t*o+e]=Math.round(this.y[t*Z+e]*100)+1e3)}let l=this.over?{x:i,z:a,w:n?0:Z,h:n?0:tc,feet:new Uint8Array(n?0:Z*tc)}:void 0;if(l&&this.over&&!n)for(let t=0;t<this.reach.length;t++)t&32767||await e(),this.reach[t]&&(l.feet[t]=this.over[t]?2:1);let u=[...this.missing].filter(([e])=>!e.startsWith(`ioa-`)).map(([,e])=>e);this.missing.has(`citywalk`)&&this.tiles.some(e=>e.r.id===`ioa-poe`)&&u.push({x:515,z:2870,w:425,h:575});let d=new Worker(new URL(`/universal-orlando/assets/districts.worker-BBnlVS6V.js`,``+import.meta.url),{type:`module`});try{let e=await new Promise((e,n)=>{d.onmessage=t=>e(t.data),d.onerror=e=>n(Error(e.message)),d.postMessage({...l?{hunting:l}:{},entry:c,layers:t,head:this.floodOrigin(),missing:u},[c.floor.buffer,...t.map(e=>e.floor.buffer),...l?[l.feet.buffer]:[]])});r.forEach((t,n)=>t.reached=e.maps[n]),this.spaces=e.spaces,e.hunting&&(this.hunting=e.hunting)}finally{d.terminate()}}outside(e,t,n=!1){let r=n;for(let n of this.tiles){let i=n.cell(e,t);if(!(i<0)){if(n.r.shut[i])return!1;n.reached?.[i]&&n.floor&&n.floor[i]>1&&(r=!0)}}return r}async reflood(e,t){t&&await this.flood(e),await this.connect(e)}map(){return this.kept?{width:Z,height:tc,cells:this.kept}:{width:Z,height:tc,cells:this.reach.map((e,t)=>e?3:this.shut[t]?0:this.paved[t]?2:1)}}kept=null;async chart(e){let t=new Uint8Array(Z*tc),{reach:n,shut:r,paved:i}=this;for(let a=0;a<t.length;a++)t[a]=n[a]?3:r[a]?0:i[a]?2:1,a&16383||await e();this.kept=t}cell(e,t){let n=Math.floor(e*5)-X[0]*5,r=Math.floor(t*5)-X[1]*5;return n<0||r<0||n>=Z||r>=tc?-1:r*Z+n}walkable=(e,t)=>{let n=this.cell(e,t);return n<0||t<100?this.outside(e,t,n>=0&&this.reach[n]===1):this.reach[n]===1};clear=(e,t)=>{let n=this.cell(e,t);return n<0||t<100?this.outside(e,t,n>=0&&this.reach[n]===1):this.reach[n]===1||this.beyond[n]>0&&this.high[n]===0};nowhere=(e,t)=>{let n=this.cell(e,t);return n<0||t<100?!this.outside(e,t,n>=0&&this.reach[n]===1):!this.reach[n]&&!this.beyond[n]&&!this.high[n]};top=(e,t)=>{let n=this.cell(e,t);return n<0||!this.beyond[n]||!this.high[n]?1/0:this.y[n]+this.high[n]/100};impact={x:0,z:0,d:0};hit(e,t,n,r,i,a,o,s,c=!1){let l=this.impact;l.d=Math.min(s,250)+1e-6;let u=l.d;for(let s of this.tiles){let d=s.r;!d.hits||Math.max(e,e+r*u)<d.x0||Math.min(e,e+r*u)>d.x0+d.w*.2||Math.max(n,n+a*u)<d.z0||Math.min(n,n+a*u)>d.z0+d.h*.2||vs(d,e,t,n,r,i,a,o,l,c)}return l.d<u?l.d:-1}isPost(e,t){for(let n of this.tiles){let r=n.cell(e,t);if(r>=0&&n.r.high[r]===255)return!0}return!1}terrace=(e,t)=>{if(!Bs(e,t))return NaN;for(let n of this.tiles){let r=n.r.terrace;if(!r||!n.reached)continue;let i=Math.floor(e*5)-r.x0*5+(Math.floor(t*5)-r.z0*5)*r.w;if(r.open[i])return Js(e,t,r.x0,r.z0,r.w,r.h,r.y,i)}return NaN};level=(e,t,n,r=.32)=>{let i=this.walkable(e,t)?this.height(e,t):NaN;if(!Bs(e,t))return i;let a=this.terrace(e,t),o=!Number.isFinite(i)||Math.abs(a-n)<Math.abs(i-n)?a:i;return Math.abs(o-n)<=r?o:NaN};height=(e,t)=>{let n=this.cell(e,t);if(n>=0&&(t>=100||this.reach[n]))return Js(e,t,X[0],X[1],Z,tc,this.y,n);let r=this.tile(e,t);if(!r)return this.land(e,t);let{x0:i,z0:a,w:o,h:s,y:c}=r.r;return Js(e,t,i,a,o,s,c,r.cell(e,t))};async land3d(e,t){let n=await this.colors(),r=e.finish(`turf`),i=e.finish(`concrete`),a=[],o=(e,o,s,c,l,u,d)=>{let f=Math.round((s-e)/l),p=Math.round((c-o)/l),m=new Int32Array((f+1)*(p+1)).fill(-1),h=[],g=[],_=[],v=[],y=[],b=new G,x=(t,a)=>{let s=a*(f+1)+t;if(m[s]>=0)return m[s];let c=e+t*l,d=o+a*l,p=l,y=c>=20&&c<=38&&d>=-80&&d<=-68,x=c>=-8&&c<=24&&d>=Math.min(-153-.5*c,-152-.7*c)&&d<=Math.max(-140,-134-.45*Math.max(0,c-2)),S=this.land(c,d)-u;h.push(c,y||x?Math.min(-2.2,S):S,d);let C=this.land(c-p,d)-this.land(c+p,d),w=this.land(c,d-p)-this.land(c,d+p),T=Math.hypot(C,2*p,w);g.push(C/T,2*p/T,w/T);let E=n(c,d,b)?r:i;return(d<40||c<100||d>415)&&b.multiplyScalar(Fs(this.canopy.field,c,d)),_.push(b.r,b.g,b.b,0),v.push(c/E.tile[0],d/E.tile[1],E.layer),m[s]=h.length/3-1};for(let t=0;t<p;t++)for(let n=0;n<f;n++){if(d(e+(n+.5)*l,o+(t+.5)*l))continue;let r=x(n,t),i=x(n+1,t),a=x(n,t+1),s=x(n+1,t+1);y.push(r,a,i,i,a,s)}if(!y.length)return;let S=new Je;S.setAttribute(`position`,new Bt(new Float32Array(h),3)),S.setAttribute(`normal`,new Bt(new Float32Array(g),3)),S.setAttribute(`color`,new Bt(new Float32Array(_),4)),S.setAttribute(`uvl`,new Bt(new Float32Array(v),3)),S.setIndex(y),S.computeBoundingSphere();let C=new z(S,t);C.name=`land`,C.receiveShadow=!0,a.push(C)},s=(e,t)=>{for(let n=-.7;n<=.71;n+=.35)for(let r=-.7;r<=.71;r+=.35){let i=this.cell(e+r,t+n);if(i<0||!this.paved[i])return!1}return!0},[c,l,u,d]=X,f=Math.round((c+u)/2),p=Math.round((d-l)/3);for(let e=0;e<3;e++)for(let[t,n]of[[c,f],[f,u]])o(t,l+e*p,n,e===2?d:l+(e+1)*p,1,.02,s);let m=[Ys[0],-60,20,c,u,420,Ys[2]],h=[Ys[1],-320,-220,-120,-40,l,160,280,d,540,Ys[3]];for(let e=1;e<h.length;e++)for(let t=1;t<m.length;t++){let n=m[t-1],r=h[e-1],i=m[t],a=h[e];n>=c&&i<=u&&r>=l&&a<=d||o(n,r,i,a,2,.07,()=>!1)}return a}lakes(){return[...this.carved(),[-36.25,576.75,-14.75,603.25,.7]]}carved(){return this.meta.lakes.flatMap(e=>{if(!e.carved||!e.bounds||e.levelY===void 0)return[];let{min:t,max:n}=e.bounds,r=e.osm?.some(e=>e.startsWith(`r17303147 `)),i=r?t[0]:Math.max(Ys[0]-60,t[0]),a=Math.max(Ys[1]-60,t[1]),o=Math.min(Ys[2]+60,n[0]),s=r?n[1]:Math.min(Ys[3]+60,n[1]);return o>i&&s>a?[[i,a,o,s,e.levelY]]:[]})}async colors(){let{file:e,edges:[t,n,r]}=this.meta.farColor,i=await fetch(sn(`/assets/terrain/${e}`));if(!i.ok)throw Error(`${e}: ${i.status}`);let a=await createImageBitmap(await i.blob()),o=a.width/(r-t),s=Math.floor((Ys[0]-60-t)*o),c=Math.floor((Ys[1]-60-n)*o),l=Math.ceil((Ys[2]-Ys[0]+120)*o),u=Math.ceil((Ys[3]-Ys[1]+120)*o),d=new OffscreenCanvas(l,u).getContext(`2d`);d.drawImage(a,-s,-c),a.close();let f=d.getImageData(0,0,l,u).data,p=new G(`#56703a`);return(e,r,i)=>{let a=Math.min(l-2,Math.max(1,Math.floor((e-t)*o)-s)),d=Math.min(u-2,Math.max(1,Math.floor((r-n)*o)-c));if(e>=-80&&e<=-36&&r>=-196&&r<=-166)return i.setRGB(.007,.005,.004),!1;let m=e>90&&e<138&&r>-147&&r<-80||e<-42&&e>=-76&&r>=-148&&r<=-116||e>158&&e<194&&r>288&&r<313||e>212&&e<237&&r>312&&r<353,h=(d*l+a)*4,g=-1e9;if(!m)for(let e=-1;e<2;e++)for(let t=-1;t<2;t++){let n=((d+e)*l+a+t)*4,r=(2*f[n+1]-f[n]-f[n+2])/(f[n]+f[n+1]+f[n+2]+1);r>g&&(g=r,h=n)}i.setRGB(f[h]/255,f[h+1]/255,f[h+2]/255,`srgb`);let _=i.r+i.g+i.b,v=(2*i.g-i.r-i.b)/Math.max(.001,_)>.07&&!m;if(v)i.lerp(p,.6);else{let e=.2126*i.r+.7152*i.g+.0722*i.b,t=Math.min(.3,Math.max(.14,e));i.setRGB(t*1.02,t,t*.95)}return v}}},oc=class{mesh=new z(new D(2,2),new U({name:`quest-fade`,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uDark:{value:0}},vertexShader:`void main() { gl_Position = vec4( position.xy, -1.0, 1.0 ); }`,fragmentShader:`uniform float uDark; void main() { gl_FragColor = vec4( 0.0, 0.0, 0.0, uDark ); }`}));t=-1;waits=0;act=null;constructor(){this.mesh.name=`quest-fade`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=1002,this.mesh.visible=!1}get busy(){return this.t>=0}begin(e){this.busy||(this.act=e,this.t=0,this.waits=0)}finish(){let e=this.act;this.act=null,this.t=-1,this.mesh.visible=!1,e?.()}update(e){if(this.t<0)return;if(!(this.t>=.4))this.t=Math.min(.4,this.t+e);else if(this.act){if(++this.waits>1){let e=this.act;this.act=null,this.waits=0,e()}}else++this.waits>4&&(this.t+=Math.min(e,.03));let t=this.t<=.4?this.t/.4:1-(this.t-.4)/.5;this.mesh.visible=t>0,this.mesh.material.uniforms.uDark.value=Math.min(1,Math.max(0,t*1.05)),t<=0&&(this.t=-1,this.mesh.visible=!1)}},sc=class{scene=new ee;board=new S;bar;at=new R;way=new R;want=new R;placed=!1;constructor(){let e=document.createElement(`canvas`),t=e.getContext(`2d`);e.width=1024,e.height=192,t.textAlign=`center`,t.fillStyle=`#ffffff`,t.font=`bold 60px sans-serif`,t.fillText(`Halloween is on its way`,512,72),t.fillStyle=`#c9d6ea`,t.font=`38px sans-serif`,t.fillText(`Right trigger shoots, right grip grabs`,512,146);let n=new bt(e);n.colorSpace=ne;let r=e=>new v({color:e,toneMapped:!1}),i=new z(new D(1.2,.225),new v({map:n,toneMapped:!1,transparent:!0})),a=new z(new D(1,.03),r(2504271));this.bar=new z(new D(1,.03),r(16747050)),i.position.y=.12,a.position.y=this.bar.position.y=-.05,this.bar.position.z=.002,this.board.add(i,a,this.bar),this.scene.add(this.board),this.scene.background=new G(0),this.scene.traverse(e=>{e.frustumCulled=!1})}begin(){this.placed=!1}draw(e,t,n,r){let i=t.matrixWorld.elements;this.at.set(i[12],i[13],i[14]),this.way.set(-i[8],0,-i[10]),this.way.lengthSq()>.02&&(this.way.normalize(),this.want.copy(this.at).addScaledVector(this.way,2),this.want.y-=.05,this.placed?this.board.position.lerp(this.want,1-Math.exp(-r*5)):this.board.position.copy(this.want),this.placed=!0),this.board.rotation.y=Math.atan2(this.at.x-this.board.position.x,this.at.z-this.board.position.z);let a=Math.max(.01,Math.min(1,n));this.bar.scale.x=a,this.bar.position.x=(a-1)/2,e.render(this.scene,t)}},cc=0,lc=1,uc=2,dc=3,fc=4,pc=5,mc=6,hc=16316407,gc=6447203,_c=2697002,vc=1512729;function yc(){let e=[],t=[],n=[],r=[];function i(r,i,a,o,s,c){e.push(r*.001,i*.001,a*.001),t.push((o>>16)*c/255,(o>>8&255)*c/255,(o&255)*c/255),n.push(s)}function a(e,t,a,o=cc,s=1){let c=n.length;for(let[l,u,d,f,p=0,m=1]of a){let a=n.length,h=e=>s===1?e:Math.sign(e)*Math.abs(e)**+s,g=.33-.25*Math.max(0,Math.min(1,(l-32)/22)),_=2.5-.14*Math.max(0,l-15);for(let n=0;n<e;n++){let s=n/e*Math.PI*2,v=Math.cos(s),y=Math.sin(s),b=t===hc?Math.max(0,y)*Math.max(0,Math.min(1,(l-5)/11)):0;if(i(p+u*h(v)*(1-b*g)+b*_,-l,(d+f)/2+(f-d)*.5*h(y),t,o,m),a===c)continue;let x=a+n,S=a+(n+1)%e;r.push(x-e,S-e,x,x,S-e,S)}}let l=n.length-e;for(let t=1;t<e-1;t++)r.push(c,c+t+1,c+t,l,l+t,l+t+1)}a(16,hc,[[2.7,33,-33.1,33,0,.72],[4.1,33.15,-33.15,33.1,0,.98],[7,31.3,-32.1,38,.5],[11,27.6,-29,43.4,2],[16,21.9,-22.4,50,4.6],[21,18.8,-15.5,57.1,6.4],[27,17.6,-7.4,64.2,7.4],[32,16.5,1.5,70.1,7.7],[34,16.1,6.1,72.4,7.8],[35,16,9.8,73.4,7.9],[38,15.8,14.25,76,8],[43,15.5,18.6,80,7.2],[50,15.1,26.4,82.4,6.6],[56,14.5,34.4,82.1,6.1],[61,13.4,41.5,80.8,5.2],[65,11.2,48.2,78.2,4.2],[68,8.1,54.9,74.7,3.6],[69.1,5.7,58.9,71.3,3.3],[69.55,2,62.2,67.9,3.3]]),a(32,gc,[[0,25,-25,25],[.1,28.5,-28.5,28.5],[.56,31.2,-31.2,31.2],[1.5,32.98,-32.98,32.98],[2.5,33.5,-33.5,33.5],[3.26,33.4,-33.4,33.4,0,.55]]),a(12,hc,[[24,13,-11,23,2,.95],[31,12,-8.2,19,2],[34,11.5,-7.6,7,2],[37.6,8,-6.4,-3.2,2,.82]],cc,.75),a(12,14737114,[[10,8,-28.3,-17,1,.6],[13,9.5,-28.2,-13,1,.8],[19,10,-24.3,-11.6,1],[27,9.7,-21.5,-8,1],[35.5,8.7,-21,-8,1],[38,7.5,-20.5,-14,1],[38.5,5,-19,-16,1]],fc,.7),a(12,15065823,[[20,3,23,29,-12,.76],[23,4.7,24,35,-10.7],[28,5.6,26,38,-9.45],[35,6.3,27,39,-7.9],[39,5.6,28,39.5,-7.9],[40.3,3.5,30,38,-7]],pc,.78);let o=(e,t,n,r,i,o)=>a(i,t,o.map(([e,t,i=1])=>[-e,t,r-t,r+t,n,i]),e);o(cc,vc,14,-7.35,18,[[1.1,5.8],[.6,6.9],[0,7.55]]),o(lc,2499625,14,-7.35,12,[[7.1,3.9],[3.3,3.7],[1.8,4.4],[.8,6.4,.66]]),o(lc,_c,14,-7.35,20,[[8.35,2.9],[8.72,5.2],[9.28,5.9],[9.32,6.54],[8.8,7.1],[7.45,7.24],[6.46,6.56],[6.1,4.8,.68]]);for(let[e,t,n]of[[uc,.1,7],[dc,-8.3,-6.7],[mc,15.85,11.1]]){let r=e===mc,i=r?4.44:5.02,a=r?.5:1.95;o(cc,vc,t,n,18,[[.23,i],[-.13,i+.58]]),o(e,r?5328466:4999244,t,n,16,[[a,i-.68],[a-.14,i-.25],[a-.38,i],[.08,i,.74]])}let s=new Je;return s.setAttribute(`position`,new B(e,3)),s.setAttribute(`color`,new B(t,3)),s.setAttribute(`piece`,new B(n,1)),s.setIndex(r),s.computeVertexNormals(),s}function bc(){let e=document.createElement(`canvas`);e.width=192,e.height=128;let t=e.getContext(`2d`);t.strokeStyle=`#fff`,t.lineWidth=3.5,t.lineJoin=`round`,t.lineCap=`round`;for(let e=0;e<6;e++){t.save(),t.translate(32+e%3*64,e<3?32:96);let n=[`M-14 16 L0 -16 L14 16 M-9 6 H9`,`M-10 16 V-16 H2 C16 -16 16 -1 2 -1 H-10 H3 C18 -1 18 16 3 16 Z`,`M0 0 C-9 -17 -16 -14 -18 4 C-18 15 -9 15 0 0 C9 -17 16 -14 18 4 C18 15 9 15 0 0 Z`,`M-12 -16 L12 16 M-12 16 L12 -16`,`M-13 -16 L0 1 L13 -16 M0 1 V16`,`M-15 -8 H15 M-15 0 H15 M-15 8 H15`][e];t.stroke(new Path2D(n)),t.restore()}let n=new bt(e);return n.flipY=!1,n}var xc=`
  attribute vec3 color;
  attribute float piece;
  uniform float side;
  uniform vec4 press;
  uniform vec3 stick;
  varying vec3 lamp, tint, local;
  varying float part;
  void main(){
    local = position * 1000.;
    vec3 p = local;
    vec3 n = normal;
    part = piece;
    tint = color;
    if (piece == 1.) {
      // Tilt the stick around the cup, including the normal of the dimpled cap.
      vec2 dir = stick.xy * vec2(side, 1.) * .33;
      vec3 relative = local - vec3(14., 1., -7.35);
      p.xz += dir * relative.y;
      p.y -= dot(relative.xz, dir) + stick.z * .72;
      n.xz += dir * normal.y;
      n.y -= dot(dir, normal.xz);
    } else if (piece == 2.) p.y -= press.z * 1.1;
    else if (piece == 3.) p.y -= press.w * 1.1;
    else if (piece == 4.) p.z += press.x * (-p.y-10.) * .145;
    else if (piece == 5.) p.x += press.y * 2.7;
    lamp = normalize(normalMatrix*n);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p*.001,1.);
  }
`,Sc=`
  uniform sampler2D printMap;
  uniform float side;
  varying vec3 lamp, tint, local;
  varying float part;
  float groove(float d) {
    float width = max(.12, fwidth(d));
    return .38 * min(1.,.44/width) * (1. - smoothstep(.02, .14 + width*.58, abs(d)));
  }
  void main() {
    vec3 n = normalize(lamp);
    float key = dot(n, vec3(-.53,.51,.64));
    float soft = max(0.,dot(n,vec3(-.28,.29,.915)));
    vec3 col = tint * (.852 + .19*key) + .052*pow(soft,10.);
    vec2 s = local.xz-vec2(14.,-7.35);
    if (part < .5 && local.y < -3.26) {
      // The battery door seam bends from the centre of the palm around the
      // outside face to the lip. Filter against the current stereo footprint.
      float edge = local.x - (9.55-5.65*smoothstep(56.,83.,local.z));
      float back = local.z + 1.36*local.y + 10.6;
      col *= 1. - groove(min(edge,back));
      col *= .91+.09*smoothstep(3.2,7.5,-local.y);
      // Recess of the squeeze key on the inner face.
      float seat = length((local.yz - vec2(-31.,32.)) * vec2(.68,1.));
      col *= 1. - .27*(1.-smoothstep(5.,8.8,seat))*(1.-smoothstep(-9.,-4.,local.x));
    } else if (part < .5 && tint.r > .26) {
      // Soft contact falloff, attached to the deck and its little wells.
      float d = min(length(local.xz-vec2(.1,7.)), length(local.xz-vec2(-8.3,-6.7)));
      col += .074*max(0.,n.z) - .148*smoothstep(23.,34.,length(local.xz));
      col += .065*pow(soft,26.);
      col *= .69+.31*smoothstep(5.,6.65,d);
      col *= .48+.52*smoothstep(6.,11.,length(s-vec2(.9,2.5)));
    } else if (part > .5 && part < 1.5) {
      // Fine crossed knurl dissolves before it shimmers.
      float r = length(s);
      col += .08 * (1.-smoothstep(3.,5.1,r)) - .037*smoothstep(4.4,5.7,r);
      vec2 uv = vec2(atan(s.y,s.x+.00001)*7.64, (r-local.y)*.89);
      float fade = 1.-smoothstep(.24,.7,max(fwidth(uv.x),fwidth(uv.y)));
      col += smoothstep(4.8,6.,r) * fade * .046 * cos(uv.x*6.28) * cos(uv.y*6.28);
    } else if ((part > 1.5 && part < 3.5) || part > 5.5) {
      vec2 point = part > 5.5 ? vec2(15.85,11.1) : part < 2.5 ? vec2(.1,7.) : vec2(-8.3,-6.7);
      vec2 rel = (local.xz-point)*vec2(side,1.);
      vec2 origin = vec2(part>5.5 ? 2. : part < 2.5 ? 0. : 1.,side<0. ? 1. : 0.);
      vec2 uv = (origin + .5 + rel * .09)/vec2(3.,2.);
      float ink = texture2D(printMap,uv).a;
      float gloss = dot(n,vec3(-.8,-.2,.0)) - rel.x*.30 + rel.y*.15;
      col += .261*smoothstep(-.13,.13,gloss)*max(0., n.z) + .064*pow(soft,64.);
      col = mix(col,vec3(1.084),ink);
    }
    // Roll off the whites without losing the ridge between the paddles.
    col -= max(col - .85,vec3(0.))*.39;
    gl_FragColor = vec4(col,1.);
  }
`;function Cc(e,t){let n=new l(0,0,0,0),r=new R,i={value:1},a=new z(e,new U({uniforms:{press:{value:n},stick:{value:r},side:i,printMap:{value:t}},vertexShader:xc,fragmentShader:Sc}));return a.name=`Touch Plus`,a.rotation.x=-Math.PI/4,{mesh:a,fit(e){i.value=a.scale.x=e===`left`?-1:1,a.position.set(-.007*i.value,.03086,-.03737).applyQuaternion(a.quaternion),n.set(0,0,0,0),r.set(0,0,0)},update(e,t,i){let a=e.buttons;n.set(a[0]?.value??0,a[1]?.value??0,a[4]?.value??0,a[5]?.value??0),r.set(t,i,a[3]?.value??0)}}}var wc=16,Tc=e=>(Math.floor(1/Y*e)+.5)*Y,Ec=class{path=new Float64Array(48);count=0;oldest=0;wait=0;clear(){this.count=this.oldest=this.wait=0}remember(e,t,n,r){if((this.wait-=e)>0||!Number.isFinite(n))return;this.wait=.33;let i=this.path;if(this.count>this.oldest){let e=(this.count-1)%wc*3;if((t-i[e])**2+(r-i[e+2])**2<1.5**2)return}let a=this.count++%wc*3;this.oldest=Math.max(this.oldest,this.count-wc),i[a]=t,i[a+1]=n,i[a+2]=r}landing(e,t,n,r){t=Tc(t),r=Tc(r);let i=(t,n,r)=>e.level?e.level(t,n,r):e.walkable(t,n)?e.height(t,n):NaN,a=i(t,r,n);if(!Number.isFinite(a)||Math.abs(a-n)>.32)return null;for(let e=-2;e<=2;e++)for(let n=-2;n<=2;n++){let o=i(t+n*Y,r+e*Y,a);if(!Number.isFinite(o)||Math.abs(o-a)>.32)return null}for(let e=0;e<4;e++){let n=e===0?Y:e===1?-Y:0,o=e===2?Y:e===3?-Y:0,s=a;for(let e=3;e<=7;e++){let c=i(t+e*n,r+e*o,s);if(!Number.isFinite(c)||Math.abs(c-s)>.32)break;if(e===7)return{x:t,y:a,z:r};s=c}}return null}find(e,t,n,r,i){for(;this.count>this.oldest;){let i=--this.count%wc*3,a=this.path[i],o=this.path[i+2],s=(a-t)**2+(o-r)**2;if(s<2.4**2||s>1600||Math.abs(this.path[i+1]-n)>1.15)continue;let c=this.landing(e,a,this.path[i+1],o);if(c)return c}this.clear();for(let i=1.6;i<=14;i+=.8)for(let a=0;a<24;a++){let o=a*Math.PI/12,s=this.landing(e,t+i*Math.cos(o),n,r+i*Math.sin(o));if(s)return s}return this.landing(e,i.x,e.height(i.x,i.z),i.z)}},Dc=2,Oc=4.5,kc=.3,Ac=.1,jc=Math.PI/6,Mc=.18,Nc=7.6,Pc=9.8,Fc=24,Ic=1.65,Lc=class{camera;floor;panel;rig=new S;head=new R;feet=new R;vignetteOn=!0;alwaysRun=!1;pace=Dc;moved=0;jumps=0;fire=null;aimed=null;armed=!1;bare(e){this.armed=e;for(let t of this.hands)t.model.mesh.visible=!(e&&t.side===`right`)}hands=[];hand={on:!1,x:0,y:0,z:0,q:new Float64Array([0,0,0,1]),grip:!1,snaps:0,buzz:(e,t)=>this.buzz(e,t)};busy=!1;using=!1;vignette;dots;mark;pointer;raycaster=new O;aim={on:!1,good:!1,x:0,y:0,z:0,byStick:!1};turnReady=!0;shade=0;get narrowed(){return this.shade}fresh=!0;seated=!1;lift=0;wantLift=0;changed=0;floorY=0;supportY=0;trail=new Ec;resetPause=0;passable=(e,t)=>{if(this.floor.level&&Bs(e,t))return Number.isFinite(this.floor.level(e,t,this.supportY));if(!this.floor.walkable(e,t))return!1;let n=this.head.x,r=this.head.z;if(e===n&&t===r||!this.floor.walkable(n,r))return!0;let i=Bs(n,r)?this.supportY:this.floor.height(n,r);return Math.abs(this.floor.height(e,t)-i)<=.321};repeating=!1;start={x:0,z:0,yaw:0};v=new R;d=new R;q=new Pt;m=new Yt;constructor(e,t,n,r,i){this.camera=t,this.floor=r,this.panel=i,this.rig.name=`guest`,this.rig.add(t),n.add(this.rig);let a=yc(),o=bc();for(let t=0;t<2;t++){let n=e.xr.getController(t),r=e.xr.getControllerGrip(t),s={side:`none`,ray:n,source:null,trigger:!1,alt:!1,cycle:!1,grip:r,model:Cc(a,o)};this.hands.push(s),this.rig.add(n,r),r.add(s.model.mesh),n.addEventListener(`connected`,e=>{s.source=e.data,s.side=e.data.handedness,s.model.fit(s.side),s.model.mesh.visible=!(this.armed&&s.side===`right`),s.cycle=!!e.data.gamepad?.buttons[5]?.pressed,s.side===`left`&&r.add(i.object),s.side===`right`&&(this.aimed=n)}),n.addEventListener(`disconnected`,()=>{s.source=null,s.side=`none`})}this.vignette=new z(new Ae(.52,6,40,3),new U({transparent:!0,depthTest:!1,depthWrite:!1,side:2,uniforms:{uShade:{value:0}},vertexShader:`varying float vR; void main() { vR = length(position.xy); gl_Position = projectionMatrix * vec4(position.xy, -1.0, 1.0); }`,fragmentShader:`uniform float uShade; varying float vR; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(0.52, 1.05, vR) * uShade); }`})),this.vignette.frustumCulled=!1,this.vignette.renderOrder=1e3,this.vignette.visible=!1;let s=new v({color:`#59b7ff`}),c=new v({color:`#59b7ff`,transparent:!0,opacity:.85,side:2,depthWrite:!1});this.dots=new $e(new Ft(.018,8,6),s,Fc),this.dots.frustumCulled=!1,this.dots.visible=!1,this.mark=new z(new Ae(.26,.36,32).rotateX(-Math.PI/2),c),this.mark.visible=!1;let l=new Je;l.copy(new h(.0015,.0015,1,6).rotateX(Math.PI/2).translate(0,0,-.5)),this.pointer=new z(l,new v({color:`#ffd34d`})),this.pointer.visible=!1,this.pointer.frustumCulled=!1,n.add(this.vignette,this.dots,this.mark),this.rig.add(this.pointer,i.object)}begin(e,t,n){this.trail.clear(),this.resetPause=0,Object.assign(this.start,{x:e,z:t,yaw:n}),this.fresh=!0,this.camera.position.set(0,0,0),this.rig.position.set(e,this.floor.height(e,t),t),this.rig.rotation.y=n}recover(){let e=this.trail.find(this.floor,this.head.x,this.supportY,this.head.z,this.start);return e?(this.aim.on=this.repeating=!1,this.supportY=this.floorY=e.y,this.rig.position.y=e.y+this.lift,this.stand(e.x,e.z),this.feet.set(e.x,e.y,e.z),this.resetPause=.6,!0):!1}sit(e){this.seated=e,this.measure()}measure(){this.wantLift=this.seated?Math.min(.9,Math.max(0,Ic-this.camera.position.y)):0}stand(e,t){this.hand.snaps++,this.rig.updateMatrixWorld(),this.readHead(),this.rig.position.x+=e-this.head.x,this.rig.position.z+=t-this.head.z,this.rig.updateMatrixWorld(),this.readHead()}readHead(){this.head.copy(this.camera.position).applyMatrix4(this.rig.matrixWorld)}turn(e){this.readHead();let t=this.head.x,n=this.head.z;this.rig.rotation.y+=e,this.stand(t,n)}update(e){let t=this.camera;if(this.fresh){if(t.position.lengthSq()===0)return;this.fresh=!1,this.d.set(0,0,-1).applyQuaternion(t.quaternion),this.rig.rotation.y=this.start.yaw-Math.atan2(-this.d.x,-this.d.z),this.stand(this.start.x,this.start.z),this.supportY=this.floorY=this.floor.height(this.head.x,this.head.z),this.measure(),this.lift=this.wantLift,this.rig.position.y=this.floorY+this.lift}this.readHead(),this.resetPause>0&&(this.resetPause-=e);let n=!1,r=!1,i=!1;for(let a of this.hands){let o=a.source?.gamepad;if(!o){a.side===`right`&&(this.repeating=!1),a.trigger=!1;continue}let s=o.axes[2]??o.axes[0]??0,c=o.axes[3]??o.axes[1]??0,l=!!o.buttons[0]?.pressed,u=!!o.buttons[4]?.pressed;if(a.model.mesh.visible&&a.grip.visible&&a.model.update(o,s,c),u&&!a.alt&&(this.panel.object.visible=!this.panel.object.visible),a.alt=u,a.side===`left`){let r=Math.hypot(s,c),i=!!o.buttons[3]?.pressed||!!o.buttons[1]?.pressed,a=r>Mc&&i!==this.alwaysRun?Oc:Dc,l=2.5/kc*e;if(this.pace+=Math.max(-l,Math.min(l,a-this.pace)),r>Mc&&this.resetPause<=0){this.d.set(0,0,-1).applyQuaternion(t.getWorldQuaternion(this.q)),Math.hypot(this.d.x,this.d.z)<.2&&this.d.set(0,this.d.y>0?-1:1,0).applyQuaternion(this.q);let i=Math.hypot(this.d.x,this.d.z)||1,a=this.d.x/i,o=this.d.z/i,l=Math.min(1,(r-Mc)/.8200000000000001)/r*this.pace*e;n=this.go((a*-c-o*s)*l,(o*-c+a*s)*l)}}else if(a.side===`right`){let e=!!o.buttons[5]?.pressed;e&&!a.cycle&&this.fire&&!this.busy&&this.panel.nextWeapon(),a.cycle=e,Math.abs(s)<.4?this.turnReady=!0:this.turnReady&&Math.abs(s)>.65&&Math.abs(s)>Math.abs(c)&&(this.turnReady=!1,this.turn(-Math.sign(s)*jc)),a.ray.updateMatrixWorld(),this.raycaster.ray.origin.setFromMatrixPosition(a.ray.matrixWorld),this.raycaster.ray.direction.set(0,0,-1).transformDirection(a.ray.matrixWorld);let{row:t,distance:n}=this.panel.aim(this.raycaster),u=c<-.6&&Math.abs(c)>Math.abs(s);if(t>-2&&!this.aim.on){i=!0,this.pointer.parent!==a.ray&&a.ray.add(this.pointer);let e=this.v.subVectors(a.grip.position,a.ray.position).dot(this.d.set(0,0,1).applyQuaternion(a.ray.quaternion));this.pointer.position.z=this.armed||!a.grip.visible?0:Math.max(0,Math.min(.044,e)),this.pointer.scale.z=n+this.pointer.position.z,l&&!a.trigger&&this.panel.press(t)}else this.busy?this.aim.on=!1:u||!this.fire&&l&&(this.aim.on||!a.trigger)?(r=!0,this.aim.on=!0,this.throwArc()):this.aim.on&&(this.aim.good&&(this.stand(this.aim.x,this.aim.z),this.supportY=this.floorY=this.aim.y,this.jumps++),this.aim.on=!1);!l||!this.fire||this.busy||t>=-1||r||e?this.repeating=!1:(a.trigger||(this.repeating=!0),this.repeating&&this.fire(this.raycaster.ray.origin,this.raycaster.ray.direction,a.trigger)),a.trigger=l}}this.pointer.visible=i,this.using=i||r,this.dots.visible=r,this.mark.visible=r&&this.aim.good,this.readHead();let a=this.floor.level&&Bs(this.head.x,this.head.z)?this.floor.level(this.head.x,this.head.z,this.supportY):this.floor.walkable(this.head.x,this.head.z)?this.floor.height(this.head.x,this.head.z):NaN;Number.isFinite(a)&&(this.supportY=a,this.trail.remember(e,this.head.x,a,this.head.z)),this.floorY+=(this.supportY-this.floorY)*(1-Math.exp(-e*11));let o=t.position.y,s=this.seated&&(o+this.wantLift>1.95||this.wantLift<.15&&o<1.32);this.changed=s?this.changed+e:0,this.changed>1.5&&(this.changed=0,this.measure()),this.lift+=(this.wantLift-this.lift)*(1-Math.exp(-e*6)),this.rig.position.y=this.floorY+this.lift,this.feet.set(this.head.x,this.floorY,this.head.z);let c=n&&this.vignetteOn?.96+.5*(this.pace-Dc)/2.5:0;this.shade+=(c-this.shade)*(1-Math.exp(-e*(c?9:5))),this.shade<.01&&(this.shade=0),this.vignette.visible=this.shade>0,this.vignette.material.uniforms.uShade.value=this.shade}readHand(){let e=this.hand;e.on=e.grip=!1;for(let t of this.hands){if(t.side!==`right`)continue;let n=t.source?.gamepad;n&&t.grip.visible&&(t.grip.updateWorldMatrix(!0,!1),this.v.setFromMatrixPosition(t.grip.matrixWorld),this.q.setFromRotationMatrix(t.grip.matrixWorld),e.on=!0,e.grip=!!n.buttons[1]?.pressed,e.x=this.v.x,e.y=this.v.y,e.z=this.v.z,e.q[0]=this.q.x,e.q[1]=this.q.y,e.q[2]=this.q.z,e.q[3]=this.q.w)}}buzz(e,t){for(let n of this.hands)if(n.side===`right`){let r=n.source?.gamepad;try{r?.hapticActuators?.[0]?.pulse?.(e,t)?.catch(()=>{})}catch{}}}go(e,t){let n=Math.ceil(Math.hypot(e,t)/Ac),r=!1;for(let i=0;i<n&&this.stride(e/n,t/n);i++)r=!0,this.head.x=this.at.x,this.head.z=this.at.z;return r&&!Bs(this.head.x,this.head.z)&&this.floor.walkable(this.head.x,this.head.z)&&(this.supportY=this.floor.height(this.head.x,this.head.z)),r}at={x:0,z:0};stride(e,t){let{x:n,z:r}=this.head,i=this.passable;if(this.floor.level&&!Bs(n,r)&&Bs(n+e,r+t)&&this.floor.walkable(n,r)&&(this.supportY=this.floor.height(n,r)),!i(n,r)){let a=0,o=0,s=1e9;for(let e=.2;e<2.5&&s===1e9;e+=.2)for(let t=0;t<16;t++){let c=Math.cos(t*.3927)*e,l=Math.sin(t*.3927)*e;if(i(n+c,r+l)){a=c,o=l,s=e;break}}if(s===1e9||e*a+t*o<=0)return!1}else if(!i(n+e,r+t)){if(e&&i(n+e,r))t=0;else if(t&&i(n,r+t))e=0;else return!1}if(this.floor.level&&Bs(n+e,r+t)){let i=this.floor.level(n+e,r+t,this.supportY);Number.isFinite(i)&&(this.supportY=i)}return this.rig.position.x+=e,this.rig.position.z+=t,this.at.x=n+e,this.at.z=r+t,this.moved+=Math.hypot(e,t),!0}throwArc(){let e=this.v.copy(this.raycaster.ray.origin),t=this.raycaster.ray.direction,n=.055,r=this.floor.level&&Bs(this.head.x,this.head.z),i=t.y*Nc,a=0;this.aim.good=!1;for(let o=0;o<48;o++){e.x+=t.x*Nc*n,e.z+=t.z*Nc*n,e.y+=i*n,i-=Pc*n;let s=this.floor.level&&Bs(e.x,e.z),c=s&&i<0?this.floor.level(e.x,e.z,this.supportY,1.15):NaN,l=Number.isFinite(c)?c:this.floor.height(e.x,e.z);if(o%2==0&&a<Fc&&this.dots.setMatrixAt(a++,this.m.makeTranslation(e.x,Math.max(e.y,l+.02),e.z)),e.y<=l){this.aim.good=(!r||Math.abs(l-this.supportY)<=1.15)&&(s?Number.isFinite(c):this.floor.walkable(e.x,e.z)),this.aim.x=e.x,this.aim.y=l,this.aim.z=e.z,this.mark.position.set(e.x,l+.03,e.z);break}}this.dots.count=a,this.dots.instanceMatrix.needsUpdate=!0,this.dots.material.color.set(this.aim.good?5879807:14703178)}},Rc=class{presenting;hurry=!1;dark=!1;entering=!1;asked=()=>!1;needDark=()=>{};long=[];started=performance.now();waiting=[];constructor(e){this.presenting=e}get worn(){return this.entering||this.presenting()}get open(){return this.dark||!this.worn}get due(){return performance.now()-this.started>(this.dark?22:this.worn?3:this.hurry?12:8)}tick(){if(this.waiting.length&&(this.open||this.asked())){if(this.started=performance.now(),this.dark)for(let e of this.waiting.splice(0))e();else this.waiting.shift()()}}one(){return new Promise(e=>{let t=!1,n=()=>{if(t)return;t=!0;let r=this.waiting.indexOf(n);r>=0&&this.waiting.splice(r,1),this.started=performance.now(),e()};this.presenting()&&this.waiting.push(n),setTimeout(n,this.presenting()?500:this.hurry?0:8)})}picture=async()=>{do await this.one();while(!this.open&&!this.asked())};rest=async()=>{(this.due||!this.open&&!this.asked())&&await this.picture()};free=async()=>{for(this.due&&await this.picture();!this.open;)this.needDark(),await this.picture()};async alone(e,t){await this.free();let n=performance.now(),r=t();return this.note(e,n),r}note(e,t){let n=performance.now()-t;n<3||(this.long.push({what:e,ms:+n.toFixed(1),at:performance.now()}),this.long.sort((e,t)=>t.ms-e.ms),this.long.length=Math.min(this.long.length,40))}},zc=5,Bc=class{renderer;scene;camera;eye=new o(70,1,.08,1e3);to=new _(256,256,{samples:4,colorSpace:ne});constructor(e,t,n,r){this.renderer=e,this.scene=t,this.camera=n,this.to.isXRRenderTarget=!0,this.eye.layers.set(zc);for(let e of r)e.layers.enable(zc)}look(e,t,n){this.eye.position.set(e,t,n),this.eye.updateMatrixWorld()}compile(e,t){let n=e.material;t&&(e.material=t);try{return this.renderer.compileAsync(e,this.camera,this.scene)}finally{e.material=n}}draw(e,t){let n=[];for(let r of e)if(r.layers.mask&1){let e=r.material,i=r.frustumCulled,a=r.layers.mask;t&&(r.material=t),r.frustumCulled=!1,r.layers.enable(zc),n.push(()=>{r.material=e,r.frustumCulled=i,r.layers.mask=a});for(let e=r;e;e=e.parent)if(!e.visible){let t=e;t.visible=!0,n.push(()=>{t.visible=!1})}r.updateWorldMatrix(!0,!1)}this.render();for(let e=n.length-1;e>=0;e--)n[e]()}render(){let{renderer:e,scene:t,eye:n,to:r}=this,i=e.xr.enabled,a=e.getRenderTarget(),o=t.matrixWorldAutoUpdate;e.xr.enabled=!1,t.matrixWorldAutoUpdate=!1,e.setRenderTarget(r);try{e.render(t,n)}finally{e.setRenderTarget(a),e.xr.enabled=i,t.matrixWorldAutoUpdate=o}}shadows(e,t){let{renderer:n}=this,r=n.shadowMap,i=r.render,a=n.clear,o=new ee,s=[];o.matrixWorldAutoUpdate=!1;for(let t of e){let e=t.geometry.userData.levels?.[1],{start:n,count:r}=t.geometry.drawRange,i=t.layers.mask;t.layers.enable(zc),e&&t.geometry.setDrawRange(e.start,e.count),o.children.push(t),s.push(()=>{t.layers.mask=i,t.geometry.setDrawRange(n,r)})}let c=e.map(e=>e.visible);for(let t of e)t.visible=!1;let l=r.needsUpdate;r.render=(s,c,l)=>{r.render=i,t||(n.clear=()=>{});for(let t of e)t.visible=!0;try{i.call(r,s,o,l)}finally{n.clear=a;for(let t of e)t.visible=!1}},r.needsUpdate=!0;try{this.render()}finally{r.render=i,r.needsUpdate=l,e.forEach((e,t)=>{e.visible=c[t]});for(let e of s)e()}}dispose(){this.to.dispose()}},Vc=768,Hc=883;function Uc(e,t,n){let r=[0,0,0],i=[.5,.5],a=[];for(let o=0;o<24;o++){let s=Math.floor(o/6)*Math.PI/2+o%6*Math.PI/10,c=(o<6||o>=18?1:-1)*(e/2-n)+n*Math.cos(s),l=(o<12?1:-1)*(t/2-n)+n*Math.sin(s);r.push(c,l,0),i.push(c/e+.5,l/t+.5),a.push(0,o+1,(o+1)%24+1)}let o=new Je;return o.setIndex(a),o.setAttribute(`position`,new B(r,3)),o.setAttribute(`uv`,new B(i,2)),o.computeVertexNormals(),o}var Wc=`#76f0df`,Gc=`#ffbc78`,Kc=`#09172c`,qc=`#b7cce5`;function Jc(e,t,n,r,i,a,o){e.beginPath(),e.roundRect(t,n,r,i,a),e.fillStyle=o,e.fill()}function Yc(e,t,n,r,i,a,o=600,s=`left`,c){e.textAlign=s,e.font=`${o} ${i}px system-ui, sans-serif`,e.fillStyle=a,e.fillText(t,n,r,c)}var Xc={Guests:`M3 20v-2q0-5 6-5t6 5v2M5 7a4 4 0 1 0 8 0 4 4 0 0 0-8 0M16 4q6 3 0 7m1 3q5 1 5 6`,Trees:`M12 2 4 13h4l-5 6h18l-5-6h4L12 2v0m0 17v3`,Hollywood:`m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z`,"Frames a second":`M2 13h5l3-9 4 16 3-10 2 3h3`,Sharpness:`M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0`,Music:`M9 17V6l11-3v12M9 10l11-3M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0m11-2a3 3 0 1 1-6 0 3 3 0 1 1 6 0`,"Reset location":`M12 22C9 19 4 13 4 9a8 8 0 1 1 16 0c0 4-5 10-8 13ZM9 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0`,"Dark edges":`M2 12Q12-3 22 12 12 27 2 12ZM8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0`,Seated:`M4 3l2 12h12M8 15l-2 6m10-6 2 6M9 3v7h10v3`,"Always run":`M1 10h5m-4 5h3m3-6 4-3 4 4h5m-8-3-3 7 6 2 2 5m-8-7-3 6H3M14 3a2 2 0 1 0 4 0 2 2 0 1 0-4 0`,Halloween:`M4 21V10a8 8 0 1 1 16 0v11l-4-3-4 3-4-3Zm5-12v3m6-3v3`,Monsters:`M3 4q9 4 18 0v8q0 6-9 10-9-4-9-10ZM7 10l3 2m7-2-3 2m-5 4h6`,"Monsters leave me alone":`M12 2 3 6v6q0 6 9 10 9-4 9-10V6ZM8 12l3 3 6-7`,"Time of day":`M20 15A9 9 0 0 1 9 3a9.5 9.5 0 1 0 11 12ZM18 3v6m-3-3h6`,Encounter:`M4 18v-5a8 8 0 1 1 16 0v5l-4-2-4 3-4-3ZM9 10v2m6-2v2`,Summon:`M12 3v18M3 12h18M5 5l14 14M19 5 5 19`,"Auto encounters":`M20 11a8 8 0 1 0-2 6m2-13v7h-6`,"T. rex":`M4 21v-9L7 5 16 3l5 4v5H10l1 3h7l-4 3h-4v3M11 8h1m3 4v2`,Sound:`M3 9h4l6-5v16l-6-5H3ZM16 8q4 4 0 8m3-11q6 7 0 14`,Sight:`M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0M12 2v6m0 8v6M2 12h6m8 0h6`,Weapon:`M13 2 4 14h7l-1 8 10-13h-8Z`},Zc=new Map;function Qc(e,t,n,r,i){Zc.has(t)||Zc.set(t,new Path2D(Xc[t]??`M3 12h18`)),e.save(),e.translate(n-15,r-15),e.scale(1.25,1.25),e.lineCap=`round`,e.lineJoin=`round`,e.lineWidth=2,e.strokeStyle=i,e.stroke(Zc.get(t)),e.restore()}var $c=class{switches;object=new S;canvas=document.createElement(`canvas`);g;texture;plane;hover=-1;stats={fps:0,low:0,target:72,load:0,draws:0,triangles:0};notice=``;constructor(e){this.switches=e,this.canvas.width=Vc,this.canvas.height=Hc,this.g=this.canvas.getContext(`2d`),this.texture=new bt(this.canvas),this.texture.colorSpace=ne,this.texture.generateMipmaps=!1,this.texture.minFilter=1006,this.plane=new z(Uc(.24,.24*Hc/Vc,.012),new v({map:this.texture,toneMapped:!1,depthTest:!1})),this.plane.renderOrder=990,this.object.add(this.plane),this.object.name=`wrist panel`,this.object.position.set(.02,.116,-.036),this.object.rotation.set(-.85,.12,0),this.draw()}show(e){this.switches=e,this.hover=-1,this.draw()}get row(){return Math.floor((Hc-this.top-52)/this.switches.length)}top=198;middle(e){return[.04,(.5-(this.top+(e+.5)*this.row)/Hc)*(.24*Hc)/Vc]}numbers(e,t,n,r,i,a){let o=this.stats;(e!==o.fps||t!==o.low||n!==o.target||r!==o.load||i!==o.draws||Math.round(a/1e4)!==Math.round(o.triangles/1e4))&&(Object.assign(o,{fps:e,low:t,target:n,load:r,draws:i,triangles:a}),this.draw())}aim(e){let t=this.object.visible?e.intersectObject(this.plane,!1)[0]:void 0,n=t?Math.floor(((1-t.uv.y)*Hc-this.top)/this.row):-2,r=t?n>=0&&n<this.switches.length?n:-1:-2;return r!==this.hover&&(this.hover=r,this.draw()),{row:r,distance:t?.distance??0}}nextWeapon(){this.press(this.switches.findIndex(e=>e.label===`Weapon`))}press(e){let t=this.switches[e];t&&(t.at=(t.at+1)%t.options.length,t.change(t.at),this.draw())}draw(){let e=this.g,t=this.switches.some(e=>e.label===`Monsters`),n=t?Gc:Wc;e.textBaseline=`middle`,e.fillStyle=`#59708a`,e.fillRect(0,0,Vc,Hc),Jc(e,3,3,762,877,35,Kc);let r=e.createLinearGradient(0,0,Vc,150);r.addColorStop(0,t?`#642a35`:`#164460`),r.addColorStop(1,Kc),Jc(e,4,4,760,146,33,r),Yc(e,t?`Halloween`:`Park controls`,31,51,43,`#fff`,730),Yc(e,`X / A   Hide menu`,736,52,28,qc,600,`right`);let{fps:i,low:a,target:o,load:s,draws:c,triangles:l}=this.stats;[[i||`–`,`FPS`],[a||`–`,`LOW`],[o,`GOAL`],[s+`s`,`LOAD`]].forEach(([t,r],i)=>{let a=34+i*183;i&&Jc(e,a-16,100,2,34,0,`#58718a`);let o=String(t);Yc(e,o,a,116,35,i?`#fff`:n,700),Yc(e,String(r),a+e.measureText(o).width+10,118,23,qc,650)}),Yc(e,`${c} draws   ·   ${(l/1e6).toFixed(2)}M triangles   ·   both eyes`,33,171,26,qc,500),this.switches.forEach((t,r)=>{let i=this.top+r*this.row,a=i+this.row/2,o=r===this.hover,s=o?Kc:`#fff`,c=t.says??t.options[t.at],l=!t.says&&t.options.length===2&&t.options[0]===`off`&&t.options[1]===`on`,u=o?Kc:n;Jc(e,16,i+2,736,this.row-4,13,o?n:`#142a43`),Qc(e,t.label,50,a,o?Kc:n),Yc(e,t.label,82,a,31,s,600);let d=82+e.measureText(t.label).width+22,f=728;if(l)Jc(e,f-63,a-15,63,30,15,o?Kc:t.at?n:`#516783`),Jc(e,f-(t.at?26:59),a-11,22,22,11,o?`#fff`:t.at?Kc:`#fff`),Yc(e,t.at?`On`:`Off`,f-80,a,28,o?Kc:t.at?n:qc,650,`right`),f-=138;else{let t=c.charAt(0).toUpperCase()+c.slice(1);f-=29,Yc(e,t,f,a,31,u,720,`right`,f-d),f-=e.measureText(t).width+16,e.strokeStyle=u,e.lineWidth=3.2,e.beginPath(),e.moveTo(716,a-8),e.lineTo(724,a),e.lineTo(716,a+8),e.stroke()}t.note&&f-d>88&&Yc(e,t.note,d,a+1,22,o?Kc:qc,500,`left`,f-d),t.part!==void 0&&Jc(e,20,i+this.row-8,728*t.part,5,2,o?Kc:n)}),Yc(e,this.notice||`Point and press the right trigger`,Vc/2,856,25,this.notice?Gc:qc,600,`center`,710),this.texture.needsUpdate=!0}};function el(e=`Welcome`,t=[[`Left stick`,`Walk`],[`Hold left grip`,`Run`],[`Right stick sideways`,`Turn`],[`Right trigger`,`Aim, release to jump`],[`Right grip`,`Grab, release to throw`],[`X or A`,`Show or hide wrist menu`],[`Point and pull trigger`,`Select a setting`]]){let n=document.createElement(`canvas`),r=n.getContext(`2d`);n.width=1024,n.height=640;let i=e===`Halloween`,a=i?Gc:Wc;r.fillStyle=`#64819a`,r.fillRect(0,0,1024,640);let o=r.createLinearGradient(0,0,650,430);o.addColorStop(0,i?`#602737`:`#123b59`),o.addColorStop(1,Kc),Jc(r,4,4,1016,632,34,o),r.textBaseline=`middle`,Yc(r,e,47,66,58,`#fff`,730),Yc(r,`QUICK GUIDE`,975,67,29,a,750,`right`),Jc(r,48,121,928,3,1,a);let s=488/t.length;t.forEach(([e,t],n)=>{let i=130+(n+.5)*s;n&&Jc(r,48,i-s/2,928,2,0,`#2d4663`),Yc(r,e,47,i,38,a,630,`left`,438),Yc(r,t.charAt(0).toUpperCase()+t.slice(1),510,i,38,`#fff`,550,`left`,468)});let c=new bt(n);c.colorSpace=ne,c.anisotropy=4;let l=new z(Uc(1.28,.8,.048),new v({map:c,toneMapped:!1}));return l.name=`board`,l}function tl(){let e=1.25,t=[],n=(e,n,r)=>{e.translate(261.19,n,287.52),e.setAttribute(`kind`,new Bt(new Float32Array(e.getAttribute(`position`).count).fill(r),1)),t.push(e)};for(let[t,r]of[[e,1.9],[2.33,1],[3.15,.55]])n(new nt(r,40).rotateX(-Math.PI/2),t+.012,0);for(let[t,r,i,a]of[[1.2,1.3,e,2.35],[.72,.78,2.33,3.15]])n(new h(t,r,a-i,40,1,!0),(i+a)/2,1);n(new h(.0125,.05,.75,10,1,!0),3.585,2);let r=new U({uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`attribute float kind; varying vec3 vUv3; void main() { vUv3 = vec3(uv, kind); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uTime; varying vec3 vUv3;
      float waves(vec2 p) { return 0.5 + 0.17 * (sin(p.x * 3.1 + sin(p.y * 1.7) * 1.3) + sin(p.x * 7.3 + p.y * 2.3 + 1.0) + sin(p.y * 4.1 + sin(p.x * 5.0) * 1.1)); }
      void main() {
        vec2 u = vUv3.xy; vec3 c; float a;
        if (vUv3.z < 0.5) { float r = length(u - 0.5) * 2.0; c = vec3(0.55, 0.66, 0.72);
          float ring = sin(r * 34.0 - uTime * 2.6) * 0.3 + sin(r * 19.0 - uTime * 1.7 + 1.3) * 0.2 + 0.5; a = smoothstep(0.55, 1.0, ring) * smoothstep(1.0, 0.7, r) * smoothstep(0.1, 0.3, r) * 0.22;
        } else { c = mix(vec3(0.62, 0.78, 0.88), vec3(0.95, 0.98, 1.0), u.y);
          if (vUv3.z < 1.5) a = smoothstep(0.18, 0.75, waves(vec2(u.x * 100.0, u.y * 3.2 + uTime * 2.4)) * 0.6 + 0.4 * waves(vec2(u.x * 44.0 + 2.0, u.y * 2.1 + uTime * 1.7))) * smoothstep(0.0, 0.15, u.y) * 0.38;
          else a = smoothstep(0.2, 0.8, waves(vec2(u.x * 9.0, u.y * 6.0 - uTime * 3.4))) * pow(1.0 - u.y, 0.6) * 0.65; }
        gl_FragColor = vec4(c, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),i=new z(Da(t),r);return i.name=`falls`,i.renderOrder=2,i.onBeforeRender=()=>{r.uniforms.uTime.value=performance.now()/1e3%600},i}var nl=new R(179.197,6.593,475.369),rl=new R(.9997,0,.0263).normalize();function il(){let e=new D(1,1),t=new _e;t.setIndex(e.index),t.setAttribute(`position`,e.getAttribute(`position`));let n=new Float32Array(320);for(let e=0;e<80;e++){let[t,r,i]=e<40?[149.2,33.846,526.7]:[151.1,32.546,524.1];n.set([t-150,r-34,i-526,e%40*.22],e*4)}t.setAttribute(`mouth`,new Fe(n,4)),t.instanceCount=80,t.boundingSphere=new Tt(new R(2,4,1),10);let r={value:0},i={value:0},a=new z(t,new U({transparent:!0,depthWrite:!1,uniforms:{clock:r,fade:i},vertexShader:`
      uniform float clock,fade;
      attribute vec4 mouth;
      varying vec2 p;
      varying float density,seed;
      void main(){
        // Hash the same birth slot throughout the puff's life. Subtracting a
        // changing floating-point age from the clock makes the seed flicker.
        float born=8.8*floor((clock-mouth.w)/8.8)+mouth.w;
        float age=max(0.,clock-born);
        seed=fract(sin((born*8.63636+step(0.,mouth.x)*47.)*127.1+311.7)*43758.5453);
        float swell=sin(born*.7+step(0.,mouth.x)*2.);
        density=fade*min(1.,age/.35)*pow(max(0.,1.-age/8.8),1.65)*.43*(.7+.3*swell*swell);
        vec3 drift=vec3(age*(.48+.10*sin(age*.8+seed*6.)),.18+age*1.08,age*(.17+(seed-.5)*.28));
        vec4 v=modelViewMatrix*vec4(mouth.xyz+drift,1.);
        float roll=seed*6.28+age*.09,c=cos(roll),s=sin(roll);
        p=position.xy*2.;
        v.xy+=mat2(c,s,-s,c)*position.xy*(1.25+age*.58)*(.85+seed*.3);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      varying vec2 p;
      varying float density,seed;
      void main(){
        float billow=sin(p.x*7.+seed*31.)*sin(p.y*8.+seed*27.);
        float edge=1.-length(p)+.13*billow+.057*sin(dot(p,vec2(15.,9.))+seed*39.);
        vec3 mist=mix(vec3(.81,.83,.84),vec3(.99,.99,.98),smoothstep(-1.,1.,p.y+billow*.2));
        gl_FragColor=vec4(mist,density*smoothstep(.05,.65,edge));
      }`}));return a.position.set(150,34,526),a.name=`Toothsome chimney steam`,a.renderOrder=2,{mesh:a,clock:r,fade:i}}var al=class{stacks=il();film;map;sign;eye=new kt;seconds=12;loading=!1;show;drawn=-1;constructor(e){let t=document.createElement(`canvas`);t.width=512,t.height=138;let n=this.film=t.getContext(`2d`,{willReadFrequently:!0});n.fillStyle=`#220b39`,n.fillRect(0,0,512,138),n.textAlign=`center`,n.font=`italic 900 52px sans-serif`,n.fillStyle=`#ff3d9a`,n.fillText(`ALMOST NOBODY`,256,65,480),n.fillStyle=`#2ad4f0`,n.font=`bold 33px sans-serif`,n.fillText(`LIVE TONIGHT`,256,112),this.map=new bt(t),this.map.colorSpace=ne,this.map.generateMipmaps=!1,this.map.minFilter=jt,this.sign=new z(new D(4.4,1214.4/1024),new v({map:this.map,toneMapped:!1})),this.sign.name=`Hard Rock Live marquee`,this.sign.position.copy(nl).addScaledVector(rl,.016),this.sign.lookAt(this.sign.position.clone().add(rl)),this.sign.visible=this.stacks.mesh.visible=!1,e.add(this.sign,this.stacks.mesh)}async load(){this.loading=!0;try{let{HrlScreen:e}=await cn(async()=>{let{HrlScreen:e}=await import(`./hrl-screen-CABXQCfg.js`);return{HrlScreen:e}},__vite__mapDeps([0,1,2]));this.show=await e.load(new S,{params:new URLSearchParams})}catch{}}tick(e,t,n,r){let{mesh:i,clock:a,fade:o}=this.stacks;if(!n){i.visible=this.sign.visible=!1;return}this.seconds+=e;let s=t.distanceToSquared(i.position);i.visible=s<18496,i.visible&&(a.value=this.seconds,o.value=Math.min(1,(18496-s)/8092));let c=t.x-nl.x,l=t.z-nl.z;if(this.sign.visible=c*c+l*l<8100&&c*rl.x+l*rl.z>0,!this.sign.visible)return;this.loading||this.load();let u=this.show;if(!u)return;this.eye.position.copy(t),this.eye.projectionMatrix.copy(r.projectionMatrix),this.eye.matrixWorldInverse.copy(r.matrixWorldInverse),u.update(this.seconds*1e3,this.eye);let d=u.tex;d.version!==this.drawn&&u.stat.draws&&(this.film.drawImage(d.image,0,0,512,138),this.map.needsUpdate=!0,this.drawn=d.version)}};function ol(e){let t=e.clone(),n=Array.from({length:24},()=>new Yt);return t.userData.shared=!0,t.name=`quest-ride`,t.customProgramCacheKey=()=>t.name,t.onBeforeCompile=(t,r)=>{e.onBeforeCompile(t,r),t.uniforms.uRide={value:n},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
uniform mat4 uRide[24];`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        mat4 frame = uRide[int(uvl.x + 0.5)];
        objectNormal = mat3(frame) * objectNormal;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        transformed = (frame * vec4(transformed, 1.)).xyz;`)},{material:t,joints:n}}function sl(e,t){let n=new Je;for(let e of[`position`,`normal`,`color`,`uvl`]){let t=e===`color`?4:3;n.setAttribute(e,new Bt(new Float32Array(3*t),t))}let r=new z(n,t);r.name=`ride-program`,r.visible=!1,r.receiveShadow=!0,e.add(r)}var cl=(e,t,n)=>n.split(` `).map(n=>`places/ioa-`+e+`/`+t+`-`+n+`/place`),ll=e=>e.split(` `).map(e=>`landmarks/`+e),ul=(e,t)=>t.split(` `).map(t=>`patches/ioa-`+e+`/`+t);function dl(e,t,n,r,i=47){let a=`ioa-${e}`;return{id:a,far:a,way:[],ground:t,files:n,block:e===`jurassic`||e===`skull`?26:34,island:{dress:r},see:[-570,360,154,1010],near:i,leave:i+39}}var fl=[dl(`marvel`,[-146,660,72,882],[...cl(`marvel`,`marvel`,`street spidey cafe4 diner signs figures storm paving`),...ll(`hulk-track hulk-station hulk-train doom-fearfall`)],`marvel-dress`),dl(`toon`,[-332,710,-66,948],[...cl(`toon`,`toon`,`north south faces figures paving loop barges rides meship station sweethaven wossamotta`),`landmarks/ripsaw-falls`],`toon-dress`),dl(`skull`,[-446,844,-308,941],[...cl(`skull`,`skull`,`ground court rock signs trucks`),`landmarks/skull-temple`,`landmarks/quest-expedition`],`skull-dress`),dl(`jurassic`,[-468,570,-257,888],[...cl(`jurassic`,`jp`,`ground gate shops-s terrace north-shops photo-ops raptor ra-front ra-water ra-show ra-boats discovery camp flyers vc-track vc-station vc-trains backstage`)],`jp-dress`,64),dl(`hogsmeade`,[-478,480,-286,630],[...ul(`hogsmeade`,`entry west east`),`places/ioa-jurassic/hogwarts/place`,...ll(`hogwarts-rear hogsmeade-station hagrid-entry hippogriff-entrance`)],void 0,57),dl(`lost-continent`,[-326,490,-130,635],ll(`guest-link islands-bridge ioa-construction`)),dl(`seuss`,[-152,470,50,616],[...ul(`seuss`,`west east gardens midway trolley signs`),...ll(`seuss-trolley-track seuss-trolley-car`)])],pl=(function(){var e=`b9H79Tebbbe:6eO9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9Gluuuub9GiuuueuiLQdilvorlwDiqkxmPszbHHbelve9Weiiviebeoweuecj:Gdkr:Bdxo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbxQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bmX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbPa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbs59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9Wbzl79IV9RbHDwebcekdCXq;y;WeQdbk;r:herYue99iuY99Xue9:D998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkdnamcdGTmbalcrfci4cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd1:H:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:tjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd:m:H:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbhLasc:Cefasyd;8egecdtfaLBdbasaLBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd1:H:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd1:H:cjbHjjjjbbhOasc:Cefasyd;8egHcdtfaOBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhQasc:Cefasyd;8egHcdtfaQBdbasaHcefBd;8eaOaQaialavazasc:Cefz:djjjbalcbyd1:H:cjbHjjjjbbhYasc:Cefasyd;8egHcdtfaYBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8ea3cbyd1:H:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaHcFeaez:tjjjbh5aAcFeaez:tjjjbh8EdnalTmbindnaLa8AgAcefg8AcdtfydbgCaLaAcdtgefydbgHSmbaCaH9Rh8FaEaHcitfhaa8Eaefhha5aefhKcbhCindndnaaaCcitfydbgXaA9hmbaKaABdbahaABdbxekdnaLaXcdtggfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheinaeydbaASmdaecwfheaHcufgHmbkka8EagfgeaAaXaeydbcuSEBdbaKaXaAaKydbcuSEBdbkaCcefgCa8F9hmbkka8Aal9hmbkaOhHaQhAa5hXa8EhCcbheindndnaeaHydbgK9hmbdnaeaAydbgK9hmbaXydbhKdnaCydbg8Fcu9hmbaKcu9hmbaYaefcb86bbxikdna8FcuSmbaKcuSmbaea8FSmbaOa8FcdtfydbaOaKcdtfydb9hmbaYaefcd86bbxikaYaefhadnaea8FSmbaeaKSmbaace86bbxikaacl86bbxdkdnaeaQaKcdtg8Ffydb9hmbdnaCydbgacuSmbaeaaSmbaXydbggcuSmbaeagSmba8Ea8FfydbghcuSmbahaKSmba5a8Ffydbg8FcuSmba8FaKSmbdnaOaacdtfydbgKaOa8Fcdtfydb9hmbaKaOagcdtfydbg8FSmba8FaOahcdtfydb9hmbaYaefcd86bbxlkaYaefcl86bbxikaYaefcl86bbxdkaYaefcl86bbxekaYaefaYaKfRbb86bbkaHclfhHaAclfhAaXclfhXaCclfhCalaecefge9hmbkdnamcaGTmbcbh8JindndnaYa8Jfg8KRbbg8Lc9:fPibebekdndndnaOa8Jcdtfydbgea8J9hmbdnaqmbcbh8FxdkdnazTmbcbh8Fa8JheinaqazaecdtgefydbfRbbce4a8FVceGh8FaQaefydbgea8J9hmbxikkcbh8Fa8JheinaqaefRbbce4a8FVceGh8FaQaecdtfydbgea8J9hmbxdkkaYaefRbbhexeka8JheindnaLaecdtg8AfgeclfydbgHaeydbgeSmbaHae9RhgaEaecitfhhaOa8AfhacbhKinahaKcitfydbgXhednindnaLaecdtgCfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheaaydbhAdninaOaeydbcdtfydbaASmeaecwfheaHcufgHTmdxbkkcbhexdkaQaCfydbgeaX9hmbkceheka8FaeVh8FaKcefgKag9hmbkkaQa8Afydbgea8J9hmbka8Lcia8FceGEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaOhHalhAindnaqaeydbfRbbceGTmbaYaHydbfcl86bbkaeclfheaHclfhHaAcufgAmbxdkkaqheaOhHalhAindnaeRbbceGTmbaYaHydbfcl86bbkaecefheaHclfhHaAcufgAmbkkaOhealhAaYhHindnaYaeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaAcufgAmbkkamceGTmbaYhealhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcbh8Mcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh8Nasc:Cefasyd;8egecdtfa8NBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Naialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhCxekcbhCawhecbhHindnaeIdbJbbbb9ETmbasaCcdtfaHBdbaCcefhCkaeclfheaDaHcefgH9hmbkcuaCal2gecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaCmbcbhCxekarcd4hgdnazTmbaCcdthhcbh8Fa8Phainaoaza8Fcdtfydbag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbxdkkaCcdthhcbh8Fa8Phainaoa8Fag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbkkcualc8S2gHalc;D;O;f8U0EgXcbyd1:H:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaHz:tjjjbhIcbh8RcbhgdnaCTmbcbh8MaXcbyd1:H:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaHz:tjjjb8AcuaCal2gecltgHaecFFFFb0Ecbyd1:H:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaHz:tjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd1:H:cjbHjjjjbbh8Masc:Cefasyd;8egHcdtfa8MBdbasaHcefBd;8ea8Mcbaez:tjjjb8AkdnadTmbcbhKabhHina8NaHclfydbg8Fcx2fgeIdba8NaHydbgacx2fgAIdbg8S:tgRa8NaHcwfydbghcx2fgXIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaXIdba8S:tg8XN:tg8Ya8YNa8WaXIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaOaacdtfydbgXc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaOa8Fcdtfydbg8Fc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaOahcdtfydbgac8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8MTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8MaXcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8Ma8Fcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8Maacltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaHcxfhHaKcifgKad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhHaOhXazhKaIhea8NhAindnaHaXydb9hmbaHh8FdnazTmbaKydbh8Fka80hRdnaqTmbJbbjZa80aqa8FfRbbclGEhRkaecxfg8Fa8FIdbJbbbbMUdbaeczfg8Fa8FIdbJbbbbMUdbaecCfg8Fa8FIdbJbbbbMUdbaeaRaecyfg8FIdbg8YNgRaeIdbMUdbaeclfgaaRaaIdbMUdbaecwfgaaRaaIdbMUdbaecKfgaaaIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgaaaIdbaRaAclfIdbg8XN:tUdbaecafgaaaIdbaRa8VN:tUdbaec8KfgaIdbh81a8Fa8YaRMUdbaaa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaXclfhXaKclfhKaec8SfheaAcxfhAalaHcefgH9hmbkkdnadTmbcbh8Aabhainaba8Acdtfh8FcbhHinaYa8FaHc:G:G:cjbfydbcdtfydbgAfRbbhedndnaYaaaHfydbgXfRbbgKc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaKcufcFeGce0mba5aXcdtfydbaA9hmekdnaecufcFeGce0mba8EaAcdtfydbaX9hmekJbbacJbbacJbbbZaecFeGceSEaKcFeGceSEhUdna8Na8FaHc:K:G:cjbfydbcdtfydbcx2fgeIdwa8NaXcx2fgKIdwg86:tg8Sa8NaAcx2fghIdwa86:tg8Xa8XNahIdbaKIdbg8U:tg80a80NahIdlaKIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaeIdba8U:tg83a80Na8VaeIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaOaXcdtfydbc8S2fgeaeIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaea8Wa8XaRa8XNg8SNMg83aeIdlMUdlaea8Ya81aRa81Ng8WNMg8YaeIdwMUdwaeaca8Va8SNMg8SaeIdxMUdxaeaZa8Wa8VNMgUaeIdzMUdzaea8:a8Xa8WNMg8WaeIdCMUdCaea87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaeIdKMUdKaea89a8XaRNMg8XaeId3MUd3aea85a81aRNMg81aeIdaMUdaaea88a86aRN:tgRaeId8KMUd8KaeaBaeIdyMUdyaIaOaAcdtfydbc8S2fgea80aeIdbMUdbaea83aeIdlMUdlaea8YaeIdwMUdwaea8SaeIdxMUdxaeaUaeIdzMUdzaea8WaeIdCMUdCaea8VaeIdKMUdKaea8XaeId3MUd3aea81aeIdaMUdaaeaRaeId8KMUd8KaeaBaeIdyMUdykaHclfgHcx9hmbkaacxfhaa8Acifg8Aad6mbkaCTmbcbhainJbbbbh80a8Nabaacdtfgeclfydbg8Fcx2fgHIdwa8Naeydbghcx2fgAIdwg8Z:tg8Va8VNaHIdbaAIdbg83:tg8Wa8WNaHIdlaAIdlg85:tg8Xa8XNMMg8Sa8Naecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8PahaC2g8JcdtfhHa8Pa8AaC2gDcdtfhAa8Pa8FaC2g8KcdtfhXa8Z:mh9ca85:mhJa83:mh9eascjdfheaChKJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aXIdbaHIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRa9ca8VNaJa8WNa8Ya9ea8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aHclfhHaXclfhXaAclfhAaeczfheaKcufgKmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Fc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8Jcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8Ra8Kcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8RaDcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbkaacifgaad6mbkkcbhAdndnamcwGgTmbJbbbbh8ScbhScbh9hcbh9ixekcbhSa3cbyd1:H:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ecua9ialabadaOz:fjjjbgXcltaXcjjjjiGEcbyd1:H:cjbHjjjjbbh9hasc:Cefasyd;8egecdtfa9hBdbasaecefBd;8ea9haXa9ia8Nalz:gjjjbJFFuuh8SaXTmba9hheaXhHinaeIdbgRa8Sa8SaR9EEh8SaeclfheaHcufgHmbkaXhSkdnalTmbaLclfheaLydbhXaYhHalhKcbhAincbaeydbg8FaX9RaHRbbcpeGEaAfhAaHcefhHaeclfhea8FhXaKcufgKmbkaAce4hAkcuadaA9Rcifg6cx2a6c;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh9kasc:Cefasyd;8egecdtfa9kBdbasaecefBd;8ecua6cdta6cFFFFi0Ecbyd1:H:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ea3cbyd1:H:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ealcbyd1:H:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8eaxaxNayJbbjZamclGEgZaZN:vh87JbbbbhUdnadak9nmbdna6ci6mbaCclth9oa9kcwfh9pJbbbbh85JbbbbhUinascNefabadalaOz:cjjjbabh8Acbh9qcbh9rinaba9rcdtfhDcbheindnaOa8AaefydbgAcdtghfydbgXaOaDaec:W:G:cjbfydbcdtfydbgHcdtg8JfydbgKSmbaYaHfRbbgacv2aYaAfRbbg8FfRb;a:G:cjbg8La8Fcv2aafg8KRb;a:G:cjbg3VcFeGTmbdnaKaX9nmba8KRb;G:G:cjbcFeGmekdna8FcufcFeGce0mbaaTmba5ahfydbaH9hmekdna8FTmbaacufcFeGce0mba8Ea8JfydbaA9hmeka9ka9qcx2fgXaHaAa3cFeGgKEBdlaXaAaHaKEBdbaXaKa8LGcb9hBdwa9qcefh9qkaeclfgecx9hmbkdna9rcifg9rad9pmba8Acxfh8Aa9qcifa69nmekka9qTmdcbh8KinaIaOa9ka8Kcx2fghydbgKcdtgXfydbg8Ac8S2fgeIdwa8Nahydlg8Fcx2fgHIdwg8WNaeIdzaHIdbg8XNaeIdaMgRaRMMa8WNaeIdlaHIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8VdndnahydwgDmbJFFuuh86xekJbbbbJbbjZaIaOa8Fcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8NaKcx2fgHIdwg81NaeIdzaHIdbg80NaeIdaMgBaBMMa81NaeIdlaHIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNh86ka8VaRNhBdnaCTmbagaKc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8FaC2gacdtfhHa8RaKaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8Vxekaga8Fc8S2fgAIdwa8NaKcx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8RaacltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86dndndnaYaKfRbbc9:fPddbekaQaXfydbgXaKSmbaOa8Fcdtfydbh8Jindndna5aXcdtgafydbgecuSmbaOaecdtfydba8JSmekdna8EaafydbgecuSmbaOaecdtfydba8JSmeka8FhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkaBaR:lMhBaQaafydbgXaK9hmbkkaYa8FfRbbci9hmeaDTmeaQa8FcdtfydbgXa8FSmeindndna5aXcdtgafydbgecuSmbaOaecdtfydba8ASmekdna8EaafydbgecuSmbaOaecdtfydba8ASmekaKhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbka86aR:lMh86aQaafydbgXa8F9hmbxdkkdna8Ea5a5aXfydba8FSEaQaXfydbgacdtfydbgXcu9hmbaQa8FcdtfydbhXkagaac8S2fgAIdwa8NaXcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaXaC2g8AcdtfhHa8RaaaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8VxekagaXc8S2fgAIdwa8Naacx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8Ra8AcltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86kaha86aBa86aB9DgeEUdwahaKa8FaeaDcb9hGgeEBdlaha8FaKaeEBdba8Kcefg8Ka9q9hmbkascjdfcbcj;qbz:tjjjb8Aa9phea9qhHinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaHcufgHmbkcbhecbhHinascjdfaefgAydbhXaAaHBdbaXaHfhHaeclfgecj;qb9hmbkcbhea9phHinascjdfaHydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba0aAcdtfaeBdbaHcxfhHa9qaecefge9hmbkadak9RgAci9Uh9sdnalTmbcbhea9mhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh9ta9ncbalz:tjjjbh3aAcO9Uh9ua9sce4h9rcbh8Lcbh8Kdnina9ka0a8Kcdtfydbcx2fg8JIdwgRa879Emea8La9s9pmeJFFuuh8Vdna9ra9q9pmba9ka0a9rcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9u0mdkdna3aOa8JydlgDcdtg9vfg8AydbgAfg9wRbba3aOa8Jydbghcdtg9xfydbgefg9yRbbVmbaYahfRbbh9zdndnaLaecdtfgHclfydbgXaHydbgHSmbaXaH9RhXa8NaAcx2fh8Fa8Naecx2fhaaEaHcitfheindna9maeydbcdtfydbgHaASmba9maeclfydbcdtfydbgKaASmbaHaKSmba8NaKcx2fgKIdba8NaHcx2fgHIdbg8W:tgRaaIdlaHIdlg8X:tg80NaKIdla8X:tg8VaaIdba8W:tgBN:tg8YaRa8FIdla8X:tg86Na8Va8FIdba8W:tg8UN:tg8XNa8VaaIdwaHIdwg81:tg8ZNaKIdwa81:tg8Wa80N:tg80a8Va8FIdwa81:tg83Na8Wa86N:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaXcufgXmbkkdndndndna9zc9:fPdebdkahheina8AydbhAdndna5aecdtgHfydbgecuSmbaOaecdtfydbaASmekdna8EaHfydbgecuSmbaOaecdtfydbaASmekaDheka9maHfaeBdbaQaHfydbgeah9hmbxikkdna8Ea5a5a9xfydbaDSEaQa9xfydbghcdtfydbgecu9hmbaQa9vfydbheka9ma9xfaDBdbaehDka9mahcdtfaDBdbka9yce86bba9wce86bba8JIdwgRaUaUaR9DEhUa9tcefh9tcecda9zceSEa8Lfh8Lxeka9rcefh9rka8Kcefg8Ka9q9hmbkka9tTmddnalTmbcbh8Fcbhhindna9mahcdtgefydbgAahSmbaOaAcdtfydbh8AdnahaOaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya8MTmba8Ma8Acltfgea8MahcltfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxkaCTmbagaAc8S2fgeagahc8S2gDfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9oaA2haa8RhHaChXinaHaafgeaHa8FfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8JmbJbbbbJbbjZaIaDfgeIdygR:vaRJbbbb9BEaeIdwa8Na8Acx2fgHIdwgRNaeIdzaHIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaHIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85ka8Fa9ofh8Fahcefghal9hmbkcbhHa5heindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa5aXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkcbhHa8EheindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa8EaXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkka85aUaCEh85cbhHabhecbhAindnaOa9maeydbcdtfydbg8FcdtfydbgXaOa9maeclfydbcdtfydbgacdtfydbgKSmbaXaOa9maecwfydbcdtfydbg8AcdtfydbghSmbaKahSmbabaHcdtfgXa8FBdbaXcwfa8ABdbaXclfaaBdbaHcifhHkaecxfheaAcifgAad6mbkdndnaTmbaHhdxekdnaHak0mbaHhdxekdna8Sa859FmbaHhdxekJFFuuh8ScbhdabhecbhAindna9ha9iaeydbgXcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9AabadcdtfgKaXBdbaKclfa9A83dbaRa8Sa8SaR9EEh8SadcifhdkaecxfheaAcifgAaH6mbkkadak0mbxdkkascNefabadalaOz:cjjjbkdndnadak0mbadhaxekdnaTmbadhaxekdna8Sa879FmbadhaxekcehKina8SJbb;aZNgRa87aRa879DEh8WJbbbbhRdnaSTmba9hheaShHinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaHcufgHmbkkJFFuuh8ScbhaabhecbhHindna9ha9iaeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9AabaacdtfgXaABdbaXclfa9A83dba8Va8Sa8Sa8V9EEh8SaacifhakaecxfheaHcifgHad6mbkdnaKaaad9hVceGmbadhaxdkaRaUaUaR9DEhUaaak9nmecbhKaahda8Sa879FmbkkdnamcjjjjdGTmba9ncbalz:tjjjbh8AdnaaTmbabheaahHina8AaeydbgAfce86bba8AaOaAcdtfydbfce86bbaeclfheaHcufgHmbkkascNefabaaalaOz:cjjjbdndnalTmbcbhXindna8AaXfRbbTmbdnaYaXfRbbgecl0mbceaetcQGmekdnaOaXcdtg8FfydbgeaXSmba8NaXcx2fgHa8Naecx2fgeydwBdwaHae8Pdb83dbxekaIaXc8S2fgKIdygcacJL:3;rUNgRMh87aKIdwg9BaRMh8SaKIdlg9CaRMh8UaKIdbg9DaRMh81aKIdag9EaRa8NaXcx2fg8JIdwg88N:th8ZaKId3g9FaRa8JIdlg89N:th83aKIdKg9Ga8JIdbg8:aRN:th80JbbbbhnaKIdCg9HJbbbbMh85aKIdzg9IJbbbbMhBaKIdxg9JJbbbbMh86dndnaCTmbaXhAinJbbbba87agaAc8S2fgHIdygR:vaRJbbbb9BEhRa8RaAaC2cltfheaHIdaa87Na8ZMh8ZaHId3a87Na83Mh83aHIdKa87Na80Mh80aHIdCa87Na85Mh85aHIdza87NaBMhBaHIdxa87Na86Mh86aHIdwa87Na8SMh8SaHIdla87Na8UMh8UaHIdba87Na81Mh81aChHina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaHcufgHmbkaQaAcdtfydbgAaX9hmbka8MTmba8MaXcltfgeIdxhxaeIdwh9caeIdlhJaeIdbhRxekJbbbbhxJbbbbh9cJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83a9caRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vg9c:mhJdnJbbbbaRaRa81:vg9eN:ta86a9cN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80Nax:tMMa86:vhnka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:manNa8W:ma8ZanNa83aB:vMgBNa8V:maJanNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aLa8FfgeclfydbgHaeydbge9RhhaEaecitfh8FJbbbbhRdnaHaeSgDmbJbbbbhRa8FheahhAina8Naeclfydbcx2fgHIdwa88:tg8Va8VNaHIdba8::tg8Va8VNaHIdla89:tg8Va8VNMMg8Va8Naeydbcx2fgHIdwa88:tg8Wa8WNaHIdba8::tg8Wa8WNaHIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaKId8KhndnaDmbina8Na8Fclfydbcx2fgeIdba8Na8Fydbcx2fgHIdbg8W:tgRa89aHIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aHIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9Fmda8Fcwfh8FahcufghmbkkJbbbbJbbjZac:vacJbbbb9BEgRa9BaBNa9Ia87Na9EMg8Va8VMMaBNa9Ca85Na9HaBNa9FMg8Va8VMMa85Na9Da87Na9Ja85Na9GMg8Va8VMMa87NanMMM:lNaRa9Ba88Na9Ia8:Na9EMg8Va8VMMa88Na9Ca89Na9Ha88Na9FMg8Va8VMMa89Na9Da8:Na9Ja89Na9GMg8Va8VMMa8:NanMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaXcefgXal9hmbkdnaCmbcbhCxdkcbhXindna8AaXfRbbTmbaOaXcdtgefydbaX9hmbaYaXfhhaQaefh8Ja8NaXcx2fhAa8PaXaC2cdtfhDcbhEincuhLdnahRbbci9hmbaXhLa8JydbgeaXSmba8PaEcdtgHfhKaDaHfIdbhRaXhLinaLhHcuhLdnaKaeaC2cdtfIdbaR9CmbaHcuSmbaHhLagaec8S2fIdyagaHc8S2fIdy9ETmbaehLkaQaecdtfydbgeaX9hmbkka8PaEcdtfhKa8RaEcltfh8FaXheinaKaeaC2cdtfJbbbbJbbjZagaeaLaLcuSEgHc8S2fIdygR:vaRJbbbb9BEa8FaHaC2cltfgHIdwaAIdwNaHIdbaAIdbNaHIdlaAIdlNMMaHIdxMNUdbaQaecdtfydbgeaX9hmbkaEcefgEaC9hmbkkaXcefgXal9hmbxdkkaCmbcbhCkaiavaoarawaCala8Na8Pazasayasc1efaYa8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaaTmbabhecbhLinaYaeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna5aAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8EaOcdtfydbaASEhCkaeaQaCVaAVBdbaYaOfRbbc3th8Fcjjjj94hCcjjjj94hQdna5aOcdtfydbaHSmbcjjjj94cba8EaHcdtfydbaOSEhQkaKa8FaQVaOVBdbaYaHfRbbc3thOdna5aHcdtfydbaASmbcjjjj94cba8EaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaa6mbkkdnazTmbaaTmbaaheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPaZaU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd:m:H:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8Kjjjjbaak;Yieouabydlhvabydbclfcbaicdtz:tjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd1:H:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:tjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd:m:H:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:tjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbclSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbclSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbclSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbclSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:g8Koque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:tjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd1:H:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkcbhOaqcuavcdtgYavcFFFFi0Ecbyd1:H:cjbHjjjjbbgKBdCaqciBd2aqamcbyd1:H:cjbHjjjjbbgzBdKaqclBd2dndndndnalTmbaPcuf:YhwaoTmecbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxikkaKcFeaYz:tjjjb8AcbhPcbhvxdkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaKcFeaYz:tjjjbhravcufhocbhPcbhYindndndnaraiaYcdtgKfydbgAcm4aA7c:v;t;h;Ev2gvcs4av7aoGgHcdtfgXydbgOcuSmbcehvinaiaOcdtgOfydbaASmdaHavfhOavcefhvaraOaoGgHcdtfgXydbgOcu9hmbkkaXaYBdbaPhvaPcefhPxekazaOfydbhvkazaKfavBdbaYcefgYal9hmbkcuaPc8S2gOaPc;D;O;f8U0EhvkcbhXaqavcbyd1:H:cjbHjjjjbbgvBd3aqcvBd2avcbaOz:tjjjbhOdnadTmbaehiinaxaiclfydbgrcx2fgvIdbaxaiydbgocx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaocdtfydbgvazarcdtfydbgASavazaYcdtfydbgrSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOarc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiaXcifgXad6mbkkcbhAaqcuaPcdtgvaPcFFFFi0Egicbyd1:H:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd1:H:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:tjjjbhYdnalTmbazhHinJbbbbJbbjZaOaHydbgXc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaYaXcdtgvfgXydbcuSmbaiavfIdbaw9ETmekaXaABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaPmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaPcufgPmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd1:H:cjbHjjjjbbgHBdyaHcFeaiz:tjjjbhXdnadTmbavcufhrcbhPcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaYavcdtfydbhAdndnaYaOcdtfydbgvaYaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabaPcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavaPBdbaPcefhPkaxcifgxad6mbkaPci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd:m:H:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkarcualcdtalcFFFFi0EgDcbyd1:H:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd1:H:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd1:H:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd:m:H:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk:WCoDud99vue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:tjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd1:H:cjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd1:H:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhCcbhXadhQcbhLinaeaCcufgiaeai9iEaPcefaeaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMgK:lJbbb9p9DTmbaK:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbh3cbh5indnaEaxa5cdtfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbaeaYSmbcehiinaEamaifaAGgmcdtfg8AydbgecuSmeaicefhiaeaY9hmbkka8AaYBdba3aecuSfh3a5cefg5ad9hmbxdkkazcFeasz:tjjjb8Acbh3kdnaQ:ZgKaH:taD:YgOaC:Y:tg8ENaX:Zg8Fa3:Zga:tNa8FaH:taOaP:Y:tghNaaaK:tNMggJbbbb9BmbaKa8F:taha8EaaaH:tNNNag:vaOMhOkaPaDa3ar0giEhPaXa3aiEhXdna3arSmbaDaCaiEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPaCfcd9Theka3aQaiEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekcbhiawakcbyd1:H:cjbHjjjjbbg5BdKawclBd2aPcuf:YhKdndnadTmbaqhiaxheadhmindndnaiIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbhDcbh3indndndnaEaxa3cdtgCfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbcehiinaxaecdtgefydbaYSmdamaifheaicefhiaEaeaAGgmcdtfg8Aydbgecu9hmbkka8Aa3BdbaDhiaDcefhDxeka5aefydbhika5aCfaiBdba3cefg3ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:tjjjb8AcbhDcbhekawaecbyd1:H:cjbHjjjjbbgeBd3awcvBd2aecbaiz:tjjjbh8Aavcd4hxdnadTmbdnalTmbaxcdthEa5hYaqhealhmadhAina8AaYydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaYclfhYaecxfheamaEfhmaAcufgAmbxdkka5hmaqheadhYina8Aamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaYcufgYmbkkdnaDTmba8AhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhYawcuaDcdtgCaDcFFFFi0Egicbyd1:H:cjbHjjjjbbgeBdaawcoBd2awaicbyd1:H:cjbHjjjjbbgEBd8KaecFeaCz:tjjjbh3dnadTmbaoJbbjZJbbjZaK:vaPceSENgOaONhKaxcdthxalheinaKaec;8:G:cjbalEgmIdwa8Aa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna3aAcdtgifgmydbcuSmbaEaifIdbaO9ETmekamaYBdbaEaifaOUdbka5clfh5aqcxfhqaeaxfheadaYcefgY9hmbkkaba3aCzMjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd:m:H:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:tjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:tjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd1:H:cjbHjjjjbbgvBdxavcFeaoz:tjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd:m:H:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd:q:H:cjbgeabcifc98GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:H:cjbgeabcrfc94GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:q:H:cjbge9Rcifc98GaefgbBd:q:H:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk:Kedbcj:Gdk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbeeeeeebebbeeebeebbbbebebbbbbbbbbbbbbbbbbbc1:Hdkxebbbdbbb:G:qbb`,t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n,r=WebAssembly.instantiate(i(e),{}).then(function(e){n=e.instance,n.exports.__wasm_call_ctors()});function i(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function a(e){if(!e)throw Error(`Assertion failed`)}function o(e){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}function s(e,t,r,i){var a=n.exports.sbrk,s=a(r*4),c=a(r*i*4),l=new Uint8Array(n.exports.memory.buffer);l.set(o(t),c),e(s,c,r,i*4),l=new Uint8Array(n.exports.memory.buffer);var u=new Uint32Array(r);return new Uint8Array(u.buffer).set(l.subarray(s,s+r*4)),a(s-a(0)),u}function c(e,t,r){var i=n.exports.sbrk,a=i(t.length*4),s=i(r*4),c=new Uint8Array(n.exports.memory.buffer),l=o(t);c.set(l,a);var u=e(s,a,t.length,r);c=new Uint8Array(n.exports.memory.buffer);var d=new Uint32Array(r);new Uint8Array(d.buffer).set(c.subarray(s,s+r*4)),i(a-i(0));for(var f=0;f<t.length;++f)t[f]=d[t[f]];return[d,u]}function l(e){for(var t=0,n=0;n<e.length;++n){var r=e[n];t=t<r?r:t}return t}function u(e,t,r,i,a,s,c,l,u){var d=n.exports.sbrk,f=d(4),p=d(r*4),m=d(a*s),h=d(r*4),g=new Uint8Array(n.exports.memory.buffer);g.set(o(i),m),g.set(o(t),h);var _=e(p,h,r,m,a,s,c,l,u,f);g=new Uint8Array(n.exports.memory.buffer);var v=new Uint32Array(_);o(v).set(g.subarray(p,p+_*4));var y=new Float32Array(1);return o(y).set(g.subarray(f,f+4)),d(f-d(0)),[v,y[0]]}function d(e,t,r,i,a,s,c,l,u,d,f,p,m){var h=n.exports.sbrk,g=h(4),_=h(r*4),v=h(a*s),y=h(a*l),b=h(u.length*4),x=h(r*4),S=d?h(a):0,C=new Uint8Array(n.exports.memory.buffer);C.set(o(i),v),C.set(o(c),y),C.set(o(u),b),C.set(o(t),x),d&&C.set(o(d),S);var w=e(_,x,r,v,a,s,y,l,b,u.length,S,f,p,m,g);C=new Uint8Array(n.exports.memory.buffer);var T=new Uint32Array(w);o(T).set(C.subarray(_,_+w*4));var E=new Float32Array(1);return o(E).set(C.subarray(g,g+4)),h(g-h(0)),[T,E[0]]}function f(e,t,r,i,a,s,c,l,u,d,f,p,m){var h=n.exports.sbrk,g=h(4),_=h(a*s),v=h(a*l),y=h(u.length*4),b=h(r*4),x=d?h(a):0,S=new Uint8Array(n.exports.memory.buffer);S.set(o(i),_),S.set(o(c),v),S.set(o(u),y),S.set(o(t),b),d&&S.set(o(d),x);var C=e(b,r,_,a,s,v,l,y,u.length,x,f,p,m,g);S=new Uint8Array(n.exports.memory.buffer),o(t).set(S.subarray(b,b+C*4)),o(i).set(S.subarray(_,_+a*s)),o(c).set(S.subarray(v,v+a*l));var w=new Float32Array(1);return o(w).set(S.subarray(g,g+4)),h(g-h(0)),[C,w[0]]}function p(e,t,r,i){var a=n.exports.sbrk,s=a(r*i);new Uint8Array(n.exports.memory.buffer).set(o(t),s);var c=e(s,r,i);return a(s-a(0)),c}function m(e,t,r,i,a,s,c,l){var u=n.exports.sbrk,d=u(l*4),f=u(r*i),p=a?u(r*s):0,m=new Uint8Array(n.exports.memory.buffer);m.set(o(t),f),a&&m.set(o(a),p);var h=e(d,f,r,i,p,s,c,l);m=new Uint8Array(n.exports.memory.buffer);var g=new Uint32Array(h);return o(g).set(m.subarray(d,d+h*4)),u(d-u(0)),g}function h(e,t,r,i,a,s,c,l,u){var d=n.exports.sbrk,f=d(4),p=d(r*4),m=d(a*s),h=d(r*4),g=c?d(a):0,_=new Uint8Array(n.exports.memory.buffer);_.set(o(i),m),_.set(o(t),h),c&&_.set(o(c),g);var v=e(p,h,r,m,a,s,g,l,u,f);_=new Uint8Array(n.exports.memory.buffer);var y=new Uint32Array(v);o(y).set(_.subarray(p,p+v*4));var b=new Float32Array(1);return o(b).set(_.subarray(f,f+4)),d(f-d(0)),[y,b[0]]}function g(e,t,r,i,a,s,c){var l=n.exports.sbrk,u=l(r*4),d=l(a*s),f=l(r*4),p=new Uint8Array(n.exports.memory.buffer);p.set(o(i),d),p.set(o(t),f);var m=e(u,f,r,d,a,s,c);p=new Uint8Array(n.exports.memory.buffer);var h=new Uint32Array(m);return o(h).set(p.subarray(u,u+m*4)),l(u-l(0)),h}var _={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,_InternalDebug:1<<30};return{ready:r,supported:!0,compactMesh:function(e){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0);var t=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),r=c(n.exports.meshopt_optimizeVertexFetchRemap,t,l(e)+1);if(e!==t)for(var i=0;i<t.length;++i)e[i]=t[i];return r},generatePositionRemap:function(e,t){return a(e instanceof Float32Array),a(e.length%t==0),a(t>=3),s(n.exports.meshopt_generatePositionRemap,e,e.length/t,t)},simplify:function(e,t,r,i,o,s){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0),a(t instanceof Float32Array),a(t.length%r==0),a(r>=3),a(i>=0&&i<=e.length),a(i%3==0),a(o>=0);for(var c=0,l=0;l<(s?s.length:0);++l)a(s[l]in _),c|=_[s[l]];var d=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),f=u(n.exports.meshopt_simplify,d,e.length,t,t.length/r,r*4,i,o,c);return f[0]=e instanceof Uint32Array?f[0]:new e.constructor(f[0]),f},simplifyWithAttributes:function(e,t,r,i,o,s,c,l,u,f){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0),a(t instanceof Float32Array),a(t.length%r==0),a(r>=3),a(i instanceof Float32Array),a(i.length==o*(t.length/r)),a(o>=0),a(c==null||c instanceof Uint8Array),a(c==null||c.length==t.length/r),a(l>=0&&l<=e.length),a(l%3==0),a(u>=0),a(Array.isArray(s)),a(o>=s.length),a(s.length<=32);for(var p=0;p<s.length;++p)a(s[p]>=0);for(var m=0,p=0;p<(f?f.length:0);++p)a(f[p]in _),m|=_[f[p]];var h=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),g=d(n.exports.meshopt_simplifyWithAttributes,h,e.length,t,t.length/r,r*4,i,o*4,new Float32Array(s),c,l,u,m);return g[0]=e instanceof Uint32Array?g[0]:new e.constructor(g[0]),g},simplifyWithUpdate:function(e,t,r,i,o,s,c,l,u,d){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0),a(t instanceof Float32Array),a(t.length%r==0),a(r>=3),a(i instanceof Float32Array),a(i.length==o*(t.length/r)),a(o>=0),a(c==null||c instanceof Uint8Array),a(c==null||c.length==t.length/r),a(l>=0&&l<=e.length),a(l%3==0),a(u>=0),a(Array.isArray(s)),a(o>=s.length),a(s.length<=32);for(var p=0;p<s.length;++p)a(s[p]>=0);for(var m=0,p=0;p<(d?d.length:0);++p)a(d[p]in _),m|=_[d[p]];var h=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),g=f(n.exports.meshopt_simplifyWithUpdate,h,e.length,t,t.length/r,r*4,i,o*4,new Float32Array(s),c,l,u,m);if(e!==h)for(var p=0;p<g[0];++p)e[p]=h[p];return g},getScale:function(e,t){return a(e instanceof Float32Array),a(e.length%t==0),a(t>=3),p(n.exports.meshopt_simplifyScale,e,e.length/t,t*4)},simplifyPoints:function(e,t,r,i,o,s){return a(e instanceof Float32Array),a(e.length%t==0),a(t>=3),a(r>=0&&r<=e.length/t),i?(a(i instanceof Float32Array),a(i.length%o==0),a(o>=3),a(e.length/t==i.length/o),m(n.exports.meshopt_simplifyPoints,e,e.length/t,t*4,i,o*4,s||0,r)):m(n.exports.meshopt_simplifyPoints,e,e.length/t,t*4,void 0,0,0,r)},simplifySloppy:function(e,t,r,i,o,s){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0),a(t instanceof Float32Array),a(t.length%r==0),a(r>=3),a(i==null||i instanceof Uint8Array),a(i==null||i.length==t.length/r),a(o>=0&&o<=e.length),a(o%3==0),a(s>=0);var c=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),l=h(n.exports.meshopt_simplifySloppy,c,e.length,t,t.length/r,r*4,i,o,s);return l[0]=e instanceof Uint32Array?l[0]:new e.constructor(l[0]),l},simplifyPrune:function(e,t,r,i){a(e instanceof Uint32Array||e instanceof Int32Array||e instanceof Uint16Array||e instanceof Int16Array),a(e.length%3==0),a(t instanceof Float32Array),a(t.length%r==0),a(r>=3),a(i>=0);var o=e.BYTES_PER_ELEMENT==4?e:new Uint32Array(e),s=g(n.exports.meshopt_simplifyPrune,o,e.length,t,t.length/r,r*4,i);return s=e instanceof Uint32Array?s:new e.constructor(s),s}}})(),ml=[[0,.005],[22,.022],[60,.07],[120,.15]];async function hl(e,t,n,r=!1,i=!1){await pl.ready;let a=new Uint32Array(n),o=[],s=[],c=0;for(let[l,[,u]]of ml.entries()){let d=i?[.009,.029,.072,.17][l]:u;[a]=pl.simplifyWithAttributes(a,e,3,t,7,[d*6,d*6,d*6,d*10,d*10,d*10,d*10],null,0,d,r&&(l>0||i)?[`ErrorAbsolute`,`Prune`,`Permissive`]:[`ErrorAbsolute`,`Prune`]),l>1&&a.length>6e4&&a.length>n.length*.6&&(a=gl(e,a,d*(l>2?1:.7))),o.push(a),s.push({start:c,count:a.length}),c+=a.length}let l=e.length/3>65535?new Uint32Array(c):new Uint16Array(c);return o.forEach((e,t)=>l.set(e,s[t].start)),{index:l,list:s}}function gl(e,t,n){let r=e.length/3,i=[1e9,1e9,1e9],a=new Map,o=new Uint32Array(r),s=e=>{for(;o[e]!==e;)e=o[e]=o[o[e]];return e};for(let t=0;t<e.length;t++)i[t%3]=Math.min(i[t%3],e[t]);for(let t=0;t<r;t++){let n=Math.round((e[t*3]-i[0])*200)+Math.round((e[t*3+2]-i[2])*200)*65536+Math.round((e[t*3+1]-i[1])*200)*4294967296,r=a.get(n);r===void 0&&a.set(n,t),o[t]=r??t}for(let e=0;e<t.length;e+=3){let n=s(t[e]);o[s(t[e+1])]=n,o[s(t[e+2])]=s(n)}let c=new Map;for(let e=0;e<t.length;e+=3){let n=s(t[e]),r=c.get(n);r||c.set(n,r=[]),r.push(t[e],t[e+1],t[e+2])}let l=[];for(let t of c.values()){let r=0;if(t.length>900)for(let n=0;n<3;n++){let i=1e9,a=-1e9;for(let r of t)i=Math.min(i,e[r*3+n]),a=Math.max(a,e[r*3+n]);r=Math.max(r,a-i)}if(!r||r>1.5){for(let e of t)l.push(e);continue}let i=[...new Set(t)],a=new Map(i.map((e,t)=>[e,t])),o=new Float32Array(i.length*3);i.forEach((t,n)=>{o.set(e.subarray(t*3,t*3+3),n*3)});let[s]=pl.simplifySloppy(new Uint32Array(t.map(e=>a.get(e))),o,3,null,0,n/r);for(let e of s)l.push(i[e])}return new Uint32Array(l)}async function _l(e){let t=e.attributes.position.array,n=e.attributes.normal,r=e.attributes.color,i=t.length/3,a=new Float32Array(i*7);for(let t=0;t<i;t++)a[t*7]=n.getX(t),a[t*7+1]=n.getY(t),a[t*7+2]=n.getZ(t),a[t*7+3]=r.getX(t),a[t*7+4]=r.getY(t),a[t*7+5]=r.getZ(t),a[t*7+6]=e.attributes.uvl?e.attributes.uvl.getZ(t):0;let{index:o,list:s}=await hl(t,a,e.index.array);e.setIndex(new Bt(o,1)),e.userData.levels=s,e.setDrawRange(0,s[0].count)}function vl(e,t){let n=e.geometry,r=n.userData.levels;if(!r)return;n.userData.island&&(t*=2.4);let i=n.userData.level??0,a=r.length-1;for(;a>0&&t<=ml[a][0];)a--;a<i&&t>ml[i][0]*.9&&(a=i),a!==i&&(n.userData.level=a,n.setDrawRange(r[a].start,r[a].count))}var Q=1024,yl=512,bl=new Map;function xl(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Sl(e=yl){let t=typeof OffscreenCanvas<`u`?new OffscreenCanvas(Q,e):Object.assign(document.createElement(`canvas`),{width:Q,height:e}),n=t.getContext(`2d`);return n.clearRect(0,0,Q,e),{c:t,g:n}}function Cl(e){e.save(),e.beginPath(),e.rect(0,16,Q,456),e.clip(),e.strokeStyle=`#c4c9cc`,e.lineWidth=3.2,e.beginPath();for(let t=-512;t<=1536;t+=32)e.moveTo(t,0),e.lineTo(t+yl,yl),e.moveTo(t,yl),e.lineTo(t+yl,0);e.stroke(),e.restore(),e.fillStyle=`#9ca2a6`,e.fillRect(0,0,Q,16),e.fillRect(0,472,Q,9),e.fillStyle=`#848b8f`,e.fillRect(0,0,14,yl),e.fillRect(1010,0,14,yl)}function wl(e){let t=Q/20,n=.4*yl,r=(1-.56)*yl;e.fillStyle=`#ece7da`;for(let i=0;i<Q/t;i++){let a=i*t+21.200000000000003/2;e.beginPath(),e.moveTo(a,yl),e.lineTo(a,r),e.lineTo(a+15,n),e.lineTo(a+30,r),e.lineTo(a+30,yl),e.closePath(),e.fill()}e.fillStyle=`#d8d2c2`,e.fillRect(0,.54*yl,Q,18),e.fillRect(0,.84*yl,Q,18),e.fillStyle=`#ddd7c8`,e.fillRect(0,.36*yl,20,yl),e.fillRect(1004,.36*yl,20,yl)}function Tl(e){e.fillStyle=`#5a6066`,e.fillRect(0,0,Q,30),e.fillRect(0,yl*.5-10,Q,20),e.fillRect(0,yl*.82-10,Q,20),e.fillStyle=`#70767c`;for(let t=41;t<994;t+=Q/25)e.fillRect(t,30,8,482);e.fillStyle=`#4a5056`,e.fillRect(0,0,22,yl),e.fillRect(1002,0,22,yl)}function El(e){e.fillStyle=`#7d7466`,e.fillRect(0,0,Q,34),e.fillStyle=`#6f6759`,e.fillRect(0,yl*.46-14,Q,28),e.fillStyle=`#665e51`,e.fillRect(0,0,34,469),e.fillRect(990,0,34,469),e.fillStyle=`#8b8272`,e.fillRect(0,0,Q,6)}function Dl(e){e.fillStyle=`#26282a`,e.fillRect(0,0,Q,20),e.fillRect(0,yl*.5-9,Q,18),e.fillStyle=`#34373a`,e.fillRect(0,3,Q,4),e.fillStyle=`#1f2123`,e.fillRect(0,0,18,468),e.fillRect(1006,0,18,468),e.fillStyle=`#3a3d40`,e.fillRect(0,460,24,8),e.fillRect(1e3,460,24,8)}function Ol(e){e.strokeStyle=`#8f969a`,e.lineWidth=2.2,e.beginPath();for(let t=8;t<Q;t+=17)e.moveTo(t,14),e.lineTo(t,442);for(let t=58;t<442;t+=44)e.moveTo(0,t),e.lineTo(Q,t);e.stroke(),e.fillStyle=`#a7adb1`,e.fillRect(0,0,Q,16),e.fillStyle=`#c4c9cc`,e.fillRect(0,2,Q,4),e.fillStyle=`#8f969a`,e.fillRect(0,442,Q,10),e.fillRect(Q/2-5,0,10,468)}var kl=640;function Al(e){let t=xl(314),n=[`#2f4a22`,`#3a5a2a`,`#46692f`,`#527a38`,`#2a421e`,`#5d8340`,`#3f6030`];e.fillStyle=`#233819`,e.fillRect(0,92,Q,548);let r=(t,n,r,i,a,o)=>{for(let s of[-1024,0,Q]){let c=t+s;c<-r||c>Q+r||(e.save(),e.translate(c,n),e.rotate(a),e.fillStyle=o,e.beginPath(),e.ellipse(0,0,r,i,0,0,Math.PI*2),e.fill(),e.restore())}};for(let e=0;e<5200;e++){let e=92+t()*548;r(t()*Q,e,9+t()*9,4+t()*4,t()*Math.PI,n[t()*n.length|0]??`#3a5a2a`)}for(let e=0;e<2600;e++){let e=92-t()**1.8*86;r(t()*Q,e,8+t()*8,4+t()*3.5,t()*Math.PI,n[t()*n.length|0]??`#3a5a2a`)}for(let e=0;e<900;e++)r(t()*Q,96+t()*540,6+t()*6,3+t()*3,t()*Math.PI,`#6f9a4a`);for(let e=0;e<500;e++)r(t()*Q,112+t()*508,10+t()*10,6+t()*6,t()*Math.PI,`#1b2d13`)}function jl(e){let t=bl.get(e);if(t)return t;let{c:n,g:r}=Sl(e===`hedge`?kl:yl);e===`hedge`?Al(r):e===`fence-chain`?Cl(r):e===`fence-picket`?wl(r):e===`fence-rail2`?Dl(r):e===`fence-wharf`?El(r):e===`fence-canal`?Ol(r):Tl(r);let i=new bt(n);i.wrapS=on,i.wrapT=Le,i.colorSpace=ne,i.anisotropy=8;let a=new pt({map:i,alphaTest:e===`fence-chain`||e===`fence-canal`?.22:.4,roughness:e===`fence-picket`||e===`fence-wharf`?.8:e===`hedge`?.95:.5,metalness:e===`fence-picket`||e===`hedge`||e===`fence-wharf`?0:.35});return a.name=e,a.userData.shared=!0,bl.set(e,a),a}var Ml={serif:`Georgia, 'Times New Roman', serif`,sans:`'Arial Narrow', 'Helvetica Neue', Arial, sans-serif`,deco:`Bahnschrift, 'Century Gothic', Futura, sans-serif`,slab:`Rockwell, 'Roboto Slab', 'Courier New', serif`,script:`'Brush Script MT', 'Segoe Script', 'Lucida Handwriting', cursive`,gothic:`'Old English Text MT', 'Times New Roman', serif`},Nl=1;function Pl(e){let t;try{t=typeof e==`string`?JSON.parse(e):e}catch{return console.warn(`signs: unreadable signAtlas extras`),null}if(!t?.entries?.length)return null;let n=document.createElement(`canvas`);n.width=Math.round(t.size*Nl),n.height=Math.round((t.height??t.size)*Nl);let r=n.getContext(`2d`);r.fillStyle=`#202020`,r.fillRect(0,0,n.width,n.height),r.scale(n.width/t.size,n.height/(t.height??t.size));for(let e of t.entries)Fl(r,e);let i=new bt(n);i.colorSpace=ne,i.flipY=!1,i.anisotropy=8,i.minFilter=St,i.generateMipmaps=!0;let a=new pt({map:i,roughness:.5,metalness:0});return t.entries.some(e=>e.alpha)&&(a.alphaTest=.5),a.name=`signs`,a}function Fl(e,t){let[n,r,i,a]=t.rect;if(e.save(),e.beginPath(),e.rect(n,r,i,a),e.clip(),t.alpha?e.clearRect(n,r,i,a):(e.fillStyle=t.bg,e.fillRect(n,r,i,a)),t.border){let o=Math.max(2,Math.round(a*.06));e.strokeStyle=t.fg,e.lineWidth=o,e.strokeRect(n+o*1.5,r+o*1.5,i-o*3,a-o*3)}if(t.pen){Il(e,t),e.restore();return}let o=t.text.split(`
`),s=Ml[t.font]??Ml.serif,c=`${t.italic?`italic `:``}${t.weight} `,l=Math.floor(a*(o.length>1?.56:.64)/o.length);e.textAlign=`center`,e.textBaseline=`middle`;let u=t=>(e.font=`${c}${t}px ${s}`,Math.max(...o.map(t=>e.measureText(t).width))/(i*.88));if(l>24){let e=u(l);if(e>1)for(let t=4;;t+=4){let n=l-2*Math.floor((l-l/e)/2)+2*t;if(n>=l)break;if(n>6&&u(n)>1){l=n;break}}}for(;l>6&&(e.font=`${c}${l}px ${s}`,!(Math.max(...o.map(t=>e.measureText(t).width))<=i*.88));l-=2);e.fillStyle=t.fg,e.shadowColor=t.alpha?`rgba(0,0,0,0)`:`rgba(0,0,0,0.35)`,e.shadowOffsetX=e.shadowOffsetY=t.alpha?0:Math.max(1,l*.04);let d=a/o.length;if(t.fit===`panel`&&o.length===1){let o=e.measureText(t.text),s=o.actualBoundingBoxAscent+o.actualBoundingBoxDescent;if(e.translate(n+i/2,r+a/2),e.scale(i*.93/Math.max(1,o.width),a*.84/Math.max(1,s)),t.fg2){let n=e.createLinearGradient(0,-s/2,0,s/2);n.addColorStop(.2,t.fg),n.addColorStop(.75,t.fg2),e.fillStyle=n}Ll(e,t,t.text,0,(o.actualBoundingBoxAscent-o.actualBoundingBoxDescent)/2,l),e.fillText(t.text,0,(o.actualBoundingBoxAscent-o.actualBoundingBoxDescent)/2),e.restore()}else o.forEach((a,o)=>{Ll(e,t,a,n+i/2,r+d*(o+.5)+l*.04,l),e.fillText(a,n+i/2,r+d*(o+.5)+l*.04)}),e.restore()}function Il(e,t){let[n,r,,i]=t.rect,a=i/1e3;e.lineCap=e.lineJoin=`round`;for(let i of t.pen)for(let t of i.lines){e.strokeStyle=e.fillStyle=i.c,e.lineWidth=(i.w??1)*a,e.beginPath(),e.moveTo(n+t[0]*a,r+t[1]*a);for(let o=2;o<t.length;o+=2){if(e.lineTo(n+t[o]*a,r+t[o+1]*a),!i.nib)continue;let s=t[o]-t[o-2],c=t[o+1]-t[o-1];e.lineWidth=(i.w??1)*a*(.6+.75*Math.max(0,c/(Math.hypot(s,c)||1))),e.stroke(),e.beginPath(),e.moveTo(n+t[o]*a,r+t[o+1]*a)}i.fill?e.fill():i.nib||e.stroke()}}function Ll(e,t,n,r,i,a){t.outline&&(e.save(),e.strokeStyle=t.outline,e.lineWidth=Math.max(2,a*.16),e.lineJoin=`round`,e.strokeText(n,r,i),e.restore())}var Rl={front:52,hollywood:48,production:90,citywalk:90,quay:90,port:84,islands:176,nyc:96,sf:96,diagon:96,expo:96,dreamworks:96,springfield:96,lagoon:96,rooftop:96},zl=e=>e<236?`hollywood`:e<420?`front`:`quay`,Bl=[[`zones/front-lot-l1`,`front`],[`zones/hollywood-l1`,`hollywood`],[`zones/production-l1-far`,`production`],[`zones/citywalk-l1-far`,`citywalk`],[`landmarks/rooftop-optimus`,`rooftop`],[`landmarks/mels-rod`,`hollywood`],[`landmarks/mels-pontiac`,`hollywood`],[`landmarks/mels-chevy`,`hollywood`],[`landmarks/derby-wing`,`hollywood`],[`landmarks/hollywood-fillers`,`hollywood`],[`landmarks/drift-hoarding`,`front`],[`landmarks/store-front`,`front`],[`landmarks/gs-tower`,`front`],[`landmarks/exit-gateway`,`front`],[`landmarks/minion-land-sign`,`front`],[`landmarks/sweets-front`,`front`,.165],[`furniture/furniture`,`any`],[`zones/surround-s`,`quay`,0,/^drift-(track|support|footing)/]],Vl=Bl.length,Hl=(e,t,n)=>new G(e,t,n),Ul={"globe-coping":[Hl(.5,.465,.41),0],"globe-basin":[Hl(.08,.04,.02),.5],"globe-grid":[new G(`#15579a`),.35],"globe-filigree":[new G(`#ebeae4`),.15],"globe-letter-face":[Hl(.95,.94,.89),.1],"lib:water-still":[new G(`#1b2c33`),.85],water:[Hl(.03,.06,.08),.85],chrome:[new G(`#b7c3c6`),.75],gilt:[new G(`#f5cf6a`),.6],glass:[Hl(.03,.036,.042),.7],"glass-clear":[Hl(.1,.13,.14),.6],"walk-globe":[Hl(1,1,1),0,-3]},Wl={building:`stucco`,roof:`roof-membrane`,"roof-tile":`roof-clay`,"roof-shingle":`roof-shingle`,walk:`walk-stamped`,"walk-pavers":`walk`,road:`asphalt`,"walk-wood":`wood-planks`,"expo-bridge-wood":`wood-planks`,"walk-deck":`wood-planks`,"walk-turf":`turf`,curb:`concrete`,wall:`concrete`,barrier:`concrete`,fence:`paint-metal`},Gl=new Set([`building`,`roof`,`roof-tile`,`roof-shingle`,`walk`,`walk-pavers`,`shade`]),Kl=new Set([`fence-chain`,`fence-picket`,`fence-rail`,`fence-rail2`,`fence-canal`,`fence-wharf`,`hedge`]),ql=/^(utility-decals|decals|castcover|wornpath|globe-mist|nightwash|foliage|perf:|puddle:|lib:hrc)/,Jl=/^(walk|road|curb|globe-coping|lib:(walk|asphalt|brick-pavers|sidewalk|plaza))/,Yl=class{position=[];normal=[];color=[];uvl=[];index=[];geometry(){let e=new Je,t=this.position.length/3;e.setAttribute(`position`,new Bt(new Float32Array(this.position),3));let n=new Int8Array(t*4),r=new Uint16Array(t*4);for(let e=0;e<t;e++)for(let t=0;t<3;t++)n[e*4+t]=Math.round(this.normal[e*3+t]*127);for(let e=0;e<t*4;e++)r[e]=Math.round(Math.min(1,Math.max(0,this.color[e]))*65535);return e.setAttribute(`normal`,new Bt(n,4,!0)),e.setAttribute(`color`,new Bt(r,4,!0)),e.setAttribute(`uvl`,new Bt(new Float32Array(this.uvl),3)),e.setIndex(new Bt(t>65535?new Uint32Array(this.index):new Uint16Array(this.index),1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function Xl(e){for(let t=e;t;t=t.parent)if(t.userData.buildings)return!0;return!1}async function Zl(e,t,n,r,i,a){let o=await Promise.all(Bl.map(async([t,n,r,i])=>{let o=n===`any`,s=await fetch(sn(`/assets/${t}.${o?`glb`:`glbz`}`));if(!s.ok)throw Error(`${t}: ${s.status}`);let{scene:c}=await e.parseAsync(await(o?s.arrayBuffer():ln(s)),``);if(c.position.y+=r??0,i){let e=[];c.traverse(t=>{t.isMesh&&!i.test(t.material.name)&&e.push(t)});for(let t of e)t.removeFromParent()}return a(),{scene:c,part:n,file:t}})),s=new S,c={};s.matrixAutoUpdate=!1;for(let e of Object.keys(Rl))c[e]=new S,c[e].matrixAutoUpdate=!1,c[e].name=e,s.add(c[e]);let l=new Map,u=new Map,d=e=>{let t=l.get(e);return t||l.set(e,t=new Yl),t},f=(e,t,n)=>d(`${e}|${Math.floor(t/Rl[e])},${Math.floor(n/Rl[e])}`),p=null,m=new R(0,1,0),h=[];for(let{scene:e,part:n,file:s}of o){e.updateMatrixWorld(!0);let o=e.getObjectByName(`globe-rotating-assembly`)??null,l=o?o.matrixWorld.clone().invert():null;o?.userData.spinAxis&&(m=new R().fromArray(o.userData.spinAxis).normalize());let g=[];if(e.traverse(e=>{let r=e;if(!r.isMesh)return;let a=r.material,c=Ql(a.name);if(ql.test(c))return;let p=n===`citywalk`&&!Xl(r),m=p?`quay`:n,_=s===`zones/front-lot-l1`&&/^(walk|wall|citywalk-rail|citywalk-stone)$/.test(c),v=o!==null&&nu(r,o),y=[];if(r.isInstancedMesh)for(let e=0;e<r.count;e++){let t=new Yt;r.getMatrixAt(e,t),y.push(t.premultiply(r.matrixWorld))}else y.push(r.matrixWorld);if(c===`globe-ocean`){g.push({g:r.geometry,m:y[0].clone().premultiply(l)});return}let b=Kl.has(c)&&r.geometry.hasAttribute(`uv`);if(c===`signs`||b||a.map){let e=`${m}|${c===`signs`?`signs:${r.uuid}`:b?`fence:${c}`:`photo:${a.uuid}`}`,t=u.get(e)??[];if(t.push(r),u.set(e,t),b)for(let e of y){let t=au(r.geometry,e),n=iu(r.geometry);i(t,n,!1),p&&h.push({p:t,index:n,floor:!1,cityMaterial:c})}return}let x=ru(c,a,r.geometry,t);for(let e of y){if(v){ou(()=>d(`globe`),r.geometry,e.clone().premultiply(l),x,!1);continue}let t=ou((e,t)=>c!==`drift-track`&&(e<Ys[0]||e>Ys[2]||t<Ys[1]||t>Ys[3])?null:f(m===`any`?zl(t):m,e,t),r.geometry,e,x,!0);(p||_)&&h.push({p:t,index:iu(r.geometry),floor:Jl.test(c),cityMaterial:c.replace(/~t$/,``)}),m!==`production`&&m!==`rooftop`&&i(t,iu(r.geometry),Jl.test(c),m===`any`)}}),o&&g.length){let e=new Yl;for(let{g:t,m:n}of g)ou(()=>e,t,n,{color:Hl(1,1,1),vertex:!1,gloss:0,layer:0,tile:[1,1],world:!1},!1);p=new z(e.geometry(),cu(r)),p.name=`globe-ocean`,p.position.setFromMatrixPosition(o.matrixWorld),p.scale.setFromMatrixScale(o.matrixWorld),p.quaternion.setFromRotationMatrix(new Yt().extractRotation(o.matrixWorld)),p.castShadow=p.receiveShadow=!0,c.front.add(p)}a(),await new Promise(e=>setTimeout(e))}let g=new Set(p?[p]:[]);p&&await _l(p.geometry);for(let[e,t]of l){if(!t.index.length)continue;let r=new z(t.geometry(),n);await _l(r.geometry),g.add(r),a(),await new Promise(e=>setTimeout(e)),r.name=e,r.castShadow=r.receiveShadow=!0,e===`globe`?p.add(r):(r.matrixAutoUpdate=!1,c[e.split(`|`)[0]].add(r))}for(let[e,t]of u){let[n,i]=e.split(`|`),a=t[0],o=a.material,s;if(i.startsWith(`signs:`)){let e=Pl(a.userData.signAtlas);if(!e)continue;s=$l(e.map,r,e.alphaTest>0)}else s=i.startsWith(`fence:`)?tu(Ql(o.name),r):$l(o.map,r,!1,o.color);let l=new z(su(t),s);l.name=e,l.receiveShadow=!0,l.castShadow=i.startsWith(`fence:`),c[n].add(l)}let _=p?p.quaternion.clone():null,v=new R(1e9,0,0),y=new R,b=new Tt,x=[];return s.traverse(e=>{let t=e;t.isMesh&&t!==p&&t.parent!==p&&(t.geometry.computeBoundingBox(),x.push(t))}),{quay:h,root:s,parts:c,globe:p,leveled:g,near:(e,t=!1)=>{if(!(!t&&y.copy(e).sub(v).lengthSq()<1)){v.copy(e);for(let t of x){let n=t.parent===c.quay&&e.x<73&&e.z>545?86:t.parent===c.quay&&(e.z>395||e.x>310)?213:t.castShadow?e.z>130&&e.x>145?108:140:96;t.visible=t.geometry.boundingBox.distanceToPoint(e)<n}for(let t of g)vl(t,t===p||t.parent===p?b.copy(t.geometry.boundingSphere).applyMatrix4(t.matrixWorld).distanceToPoint(e):t.geometry.boundingBox.distanceToPoint(e))}},spin(e){p?.quaternion.setFromAxisAngle(m,-2*Math.PI*(e%114/114)).multiply(_)}}}var Ql=e=>e.replace(/~[ru]$/,``).replace(/~u$/,``);function $l(e,t,n,r){let i=new gt({map:e,color:r??16777215,vertexColors:!0,alphaTest:n?.5:0});return i.name=`quest-photo`,i.onBeforeCompile=e=>ks(e,t),i.customProgramCacheKey=()=>`quest-haze`,i}var eu=new Map;function tu(e,t){let n=eu.get(e);if(n)return n;let r=jl(e);return n=new gt({map:r.map,alphaTest:r.alphaTest,alphaToCoverage:!0,side:2}),n.name=`quest-fence`,n.userData.shared=!0,n.onBeforeCompile=e=>ks(e,t),n.customProgramCacheKey=()=>`quest-haze`,eu.set(e,n),n}var nu=(e,t)=>{for(;e;e=e.parent)if(e===t)return!0;return!1};function ru(e,t,n,r){let i=n.hasAttribute(`color`),a=n.hasAttribute(`uv`),o=(e,t,n=-1,r=!1)=>({color:e,vertex:r,gloss:t,layer:n,tile:[1,1],world:!1});if(e===`rooftop-optimus-eye`||e.endsWith(`-lamp-litface`))return o(t.color.clone(),0,-2,i);if(e===`rooftop-optimus-paint`)return o(t.color.clone().multiplyScalar(1.32),.23,-1,i);if(e===`rooftop-optimus-chrome`)return o(t.color.clone(),.62,-1,i);let s=Ul[e];if(s)return o(s[0],s[1],s[2]);if(e===`glass~t`)return o(Hl(.45,.45,.45),.6,-1,i);if(e===`glow`||e.startsWith(`nglow`)||e.includes(`bulb`))return o(Hl(1,1,1),0,-2,i);if(e===`globe-land`)return o(new G(`#c4b7a4`),.25,-1,i);if(e===`flat`||e===`signpaint`||e===`fabric`||e===`flagcloth`||e===`shade`)return o(Hl(1,1,1),0,-1,i);let c=/^(flat|fabric):(#[0-9a-f]+)/.exec(e);if(c)return o(new G(c[2]),0);let l=Wl[e]??(Kl.has(e)?`paint-metal`:void 0),u=null,d=Gl.has(e)&&i,f=a&&e.startsWith(`roof`);if(e.startsWith(`lib:`)||e.startsWith(`puddle:`)){let[t,n]=e.slice(e.indexOf(`:`)+1).replace(/~t$/,``).replace(`-matte`,``).split(`#`);l=t,f=a,n?u=new G(`#${n}`):d=e.endsWith(`~t`)&&i}let p=l?r.finish(l):null;if(p)return{color:d?Hl(1,1,1):u??(p.tint?new G(p.tint):Hl(...p.mean)),vertex:d,gloss:0,layer:p.layer,tile:p.tile,world:!f};let m=(1-t.roughness)*(.35+.65*t.metalness);return o(t.color.clone(),m>.12?m:0,-1,i)}var iu=e=>e.index?.array??Uint32Array.from({length:e.getAttribute(`position`).count},(e,t)=>t);function au(e,t){let n=e.getAttribute(`position`),r=new Float32Array(n.count*3),i=new R;for(let e=0;e<n.count;e++)i.fromBufferAttribute(n,e).applyMatrix4(t).toArray(r,e*3);return r}function ou(e,t,n,r,i){let a=au(t,n),o=t.getAttribute(`normal`),s=r.vertex?t.getAttribute(`color`):null,c=t.getAttribute(`uv`),l=iu(t),d=new u().getNormalMatrix(n),f=new R,p=new Map,m=a.length/3,h=n.determinant()<0;for(let t=0;t+2<l.length;t+=3){let n=l[t],i=l[t+(h?2:1)],u=l[t+(h?1:2)],g=e((a[n*3]+a[i*3]+a[u*3])/3,(a[n*3+2]+a[i*3+2]+a[u*3+2])/3);if(!g)continue;let _=p.get(g);_||p.set(g,_=new Int32Array(m).fill(-1));for(let e of[n,i,u]){if(_[e]<0){_[e]=g.position.length/3;let t=a[e*3],n=a[e*3+1],i=a[e*3+2];g.position.push(t,n,i),f.fromBufferAttribute(o,e).applyMatrix3(d).normalize(),g.normal.push(f.x,f.y,f.z),g.color.push(r.color.r*(s?s.getX(e):1),r.color.g*(s?s.getY(e):1),r.color.b*(s?s.getZ(e):1),r.gloss);let l=0,u=0;if(r.world){if(Math.abs(f.y)>.6)l=t,u=i;else{let e=Math.hypot(f.x,f.z)||1;l=(t*f.z-i*f.x)/e,u=n}}else c&&(l=c.getX(e),u=c.getY(e));g.uvl.push(l/r.tile[0],u/r.tile[1],r.layer)}g.index.push(_[e])}}return a}function su(e){let t=[],n=[],r=[],i=[],a=[],o=new R,s=new u;for(let c of e){let e=c.geometry,l=t.length/3,u=e.getAttribute(`position`),d=e.getAttribute(`normal`),f=e.getAttribute(`uv`),p=e.getAttribute(`color`);s.getNormalMatrix(c.matrixWorld);for(let e=0;e<u.count;e++)o.fromBufferAttribute(u,e).applyMatrix4(c.matrixWorld),t.push(o.x,o.y,o.z),o.fromBufferAttribute(d,e).applyMatrix3(s).normalize(),n.push(o.x,o.y,o.z),r.push(f.getX(e),f.getY(e)),p?i.push(p.getX(e),p.getY(e),p.getZ(e),1):i.push(1,1,1,1);let m=iu(e);for(let e=0;e<m.length;e++)a.push(l+m[e])}let c=new Je;return c.setAttribute(`position`,new Bt(new Float32Array(t),3)),c.setAttribute(`normal`,new Bt(new Float32Array(n),3)),c.setAttribute(`uv`,new Bt(new Float32Array(r),2)),c.setAttribute(`color`,new Bt(new Float32Array(i),4)),c.setIndex(new Bt(t.length/3>65535?new Uint32Array(a):new Uint16Array(a),1)),c.computeBoundingSphere(),c}function cu(e){let t=new gt({side:2,alphaToCoverage:!0,color:Hl(.005,.094,.345)});return t.name=`quest-globe-ocean`,t.onBeforeCompile=t=>{ks(t,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 uvl;
varying vec2 vHole;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vHole = uvl.xy;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vHole;`).replace(`#include <color_fragment>`,`
        float d = length(fract(vHole) - 0.5), px = max(length(dFdx(vHole)), length(dFdy(vHole)));
        float open = smoothstep(0.31 - px * 0.5, 0.31 + px * 0.5, d), cover = mix(open, 1.0, smoothstep(0.1, 0.3, px));
        diffuseColor.rgb *= gl_FrontFacing ? 1.0 - 0.25 * smoothstep(0.1, 0.3, px) : 0.25;
        diffuseColor.a = cover;
        if (cover < 0.02) discard;`).replace(`#include <opaque_fragment>`,`gl_FragColor = vec4(outgoingLight, diffuseColor.a);`)},t.customProgramCacheKey=()=>`quest-globe-ocean`,t}var lu=[{id:`citywalk`,far:`citywalk`,block:58,near:25,leave:85,files:[`zones/citywalk-l1-overlay`,`landmarks/citywalk-welcome-sign`,`landmarks/citywalk-photo-spots`,`landmarks/cowfish-statue`],see:[95,320,515,684],ground:[120,330,500,666],way:[]},{id:`ioa-poe`,far:`port`,block:32,near:42,leave:85,files:[`landmarks/pharos-detail`,`landmarks/ioa-arch`,`landmarks/ioa-west-arch`,...[`entrance`,`gate`,`exit`,`defotos`,`north`,`south`,`windmill`,`starbucks`,`confisco`,`dock`].map(e=>`places/ioa-poe/poe-`+e+`/place`)],see:[-118,540,192,724],ground:[-102,568,188,702],way:[]},{id:`minion-land`,far:`production`,block:64,near:155,leave:185,files:[`zones/production-l1`,`landmarks/gru-sign`,`landmarks/gru-trio`,`landmarks/avenue-prints`,`landmarks/mayhem-neighborhood`,`landmarks/mayhem-crew`,`landmarks/production-fillers`,`landmarks/silly-sign`],see:[-150,0,250,450],ground:[-14,88,175,308],way:[[90,100,138,410],[138,190,155,250]]},{id:`central-park`,far:`lagoon`,files:[`zones/lagoon-l1`,`landmarks/lagoon-showpieces`,`landmarks/central-park-crepes`],block:80,see:[-50,-300,190,140],ground:[72,-80,150,101],way:[],near:68,leave:108},{id:`new-york`,far:`nyc`,block:72,near:66,leave:108,files:[`zones/nyc-l1`,`landmarks/nyc-fillers`,`landmarks/fallon-sign`,`landmarks/mummy-sign`,`landmarks/nyc-theatres`,`landmarks/nyc-delancey`],see:[-135,-20,122,346],ground:[-104,-12,100,290],way:[]},{id:`san-francisco`,far:`sf`,block:64,near:72,leave:115,files:[`zones/sf-l1`,`landmarks/richter-sign`,`landmarks/jaws-shark`,`landmarks/streetcar-snacks`],see:[-125,-152,62,20],ground:[-52,-148,54,16],way:[]},{id:`diagon-alley`,far:`diagon`,block:40,near:83,leave:122,files:[`zones/diagon-l1`,`landmarks/diagon-fillers`,`landmarks/knight-bus`,`landmarks/phone-box`,`landmarks/eros-fountain`,`landmarks/gringotts-dragon`,`landmarks/gringotts-goblin`,`landmarks/diagon-lanterns`],see:[-154,-336,50,-125],ground:[-118,-246,39,-131],way:[]},{id:`expo`,far:`expo`,block:60,near:62,leave:106,files:[`zones/expo-l1`,`landmarks/expo-detail`,`landmarks/expo-fillers`],see:[-25,-410,218,-193],ground:[10,-316,177,-211],way:[]},{id:`springfield`,far:`springfield`,block:36,near:64,leave:102,files:[`zones/springfield-l1`,`landmarks/twirl-n-hurl`,`landmarks/lard-lad`,`landmarks/krustyland`,`landmarks/cletus-sign`,`landmarks/moes-sign`,`landmarks/android-sign`,`landmarks/krusty-burger-sign`,`landmarks/springfield-sign`,`landmarks/springfield-detail`,`landmarks/springfield-cruiser`],see:[74,-256,223,-56],ground:[87,-236,175,-67],way:[]},{id:`dreamworks`,far:`dreamworks`,block:56,near:64,leave:108,files:[`zones/dreamworks-l1`,`landmarks/dreamworks-sign`,`landmarks/dreamworks-nbc`,`landmarks/dreamworks-play`,`landmarks/dreamworks-detail`,`landmarks/dreamworks-po`],see:[112,-180,396,92],ground:[132,-140,375,44],way:[]}];lu.push({id:`port-skyline`,far:`port`,light:!0,block:72,files:[`landmarks/pharos-detail`,`places/ioa-poe/poe-entrance/place`,`places/ioa-poe/poe-exit/place`,`places/ioa-poe/poe-gate/place`],see:[20,540,168,688],ground:[65,565,158,678],way:[],near:167,leave:206}),lu.push(...fl),lu.push({id:`railway`,far:`ioa-express`,light:!0,files:[],block:80,see:[-390,-235,-70,460],ground:[-375,-216,-90,442],way:[],near:125,leave:160}),lu.push({id:`islands-skyline`,far:`islands`,light:!0,block:176,files:[],see:[-550,360,150,1010],ground:[-480,462,42,943],way:[],near:104,leave:154});for(let[e,t]of Object.entries({nyc:[-112,0,65,254],sf:[-118,-144,49,13],diagon:[-148,-328,37,-133],expo:[-9,-395,205,-213],springfield:[92,-231,200,-71],dreamworks:[138,-159,365,66],lagoon:[-8,-268,137,115]})){let n=e;lu.push({id:e+`-skyline`,far:n,light:!0,files:[`zones/`+e+`-l1-far`],see:[-180,-420,420,540],block:100,ground:t,way:[],near:195,leave:260})}function uu({ground:[e,t,n,r]}){return{x:Math.round(e/Y),z:Math.round(t/Y),w:Math.round((n-e)/Y),h:Math.round((r-t)/Y)}}var du=class{o;all=new Map;from=new R(1e9,0,0);waiting=[];started=0;busy=!1;on=!1;refresh=!1;nextRetry=1/0;pivot=null;clock=0;hinges=[];animations=new Map;finishes=new Map;finish(e){let t=this.finishes.get(e);return t||(t=ol(this.o.surface),this.finishes.set(e,t)),t}rotor;rides;flyers=[];runFlyers;raptors=[];runVc;coaches=[];runTrolley;cars=[];runHulk;lifts=[];lift;carousel;twirl;turn;launches=[];sail;limit(e,t){if(e.name===`river-exterior`)return 125;if(e.name===`troll-rails`)return 100;if(e.name.startsWith(`expresstrack-`))return 110;if(e.name===`expedition-yard`)return 62;if(t.land.far===`islands`){let t=e.userData.bank;return t===`motorbike`||t===`hippogriff`?this.rides?.near(t===`hippogriff`,this.from)?0:94:t&&this.all.get(t)?.detailed?0:t&&(this.from.z>824||this.from.x<-378||this.from.z<557)?178:this.from.x<28?605:this.from.x<52?166:56}if(t.land.island){if(e.name.startsWith(`ride-`)){let t=e.name===`ride-flight`;return this.rides?.near(t,this.from)?t?126:(e.name.endsWith(`-0`)||e.name.startsWith(`ride-switch`)||e.name===`ride-table`)&&this.from.z>490?0:145:0}return e.geometry.userData.levels?this.from.z<834&&this.from.x<-365&&(t.land.id===`ioa-skull`||t.land.id===`ioa-toon`)?86:e.geometry.boundingBox.max.y>26?182:69:e.name===`island-art`?52:62}if(t.land.id===`ioa-poe`){let t=this.from.x>130;return e.geometry.boundingBox.max.x>112&&t?180:e.geometry.userData.levels?t?90:68:61}return t.land.far===`port`?e.geometry.userData.levels?202:90:t.land.id===`citywalk`?this.from.x<120&&this.from.z>540?e.geometry.userData.levels?this.from.x<73?55:123:53:e.geometry.userData.levels?208:115:t.land.id===`springfield`?e.geometry.userData.levels?72:65:t.land.id===`dreamworks`?e.geometry.userData.levels?90:72:t.land.id===`diagon-alley`?this.from.x>42&&this.from.z<-155?e.geometry.userData.levels?152:124:e.geometry.userData.levels?78:68:e.geometry.userData.levels?t.land.light&&this.from.z<-150?t.land.far===`sf`||t.land.far===`nyc`?258:218:t.land.light?160:128:t.land.light?110:95}night=null;skyline=new Map;constructor(e){this.o=e;for(let t of lu){let n=new S;n.matrixAutoUpdate=!1,this.all.set(t.id,{land:t,state:`far`,group:n,meshes:[],far:[],walls:null,lamps:[],gone:!1,ms:0,longest:0,slowest:``,bytes:0}),t.light?this.skyline.set(t.far,this.all.get(t.id)):e.ground.close(t.id,t.way,uu(t))}e.place?.root&&sl(e.place.root,this.finish(`twirl-spinner`).material);for(let t of[!1,!0]){let n=new Ve(new ImageData(1,1));n.colorSpace=ne,n.needsUpdate=!0;let r=new Je;r.setAttribute(`position`,new Bt(new Float32Array(9),3)),r.setAttribute(`normal`,new Bt(new Float32Array(9),3)),r.setAttribute(`uv`,new Bt(new Float32Array(6),2)),r.setAttribute(`color`,new Bt(new Float32Array(12),4));let i=new z(r,$l(n,e.haze,t));i.name=`land-sheet`,i.visible=!1,i.receiveShadow=!0,e.scene.add(i)}}begin(e){this.on=!0,this.tick(e)}get calm(){return this.on&&!this.busy}async lamps(e,t,n){if(!this.night)return;let r=[];for(let e of this.all.values())if(e!==n&&!e.land.light&&(e===t||e.state===`here`))for(let t of e.lamps)r.push(t);await this.night.illuminate(r,this.o.ground.height,e)}async hunting(e,t){for(;this.busy;)await new Promise(e=>setTimeout(e,60));this.busy=!0;try{await this.o.ground.prepareHunt(e,t)}finally{this.busy=!1,this.refresh=!0}}async lighting(e,t){for(;this.busy;)await new Promise(e=>setTimeout(e,60));this.busy=!0;try{this.night=e;for(let t of this.all.values())t.state===`here`&&e.join(t.group);await this.lamps(t)}finally{this.busy=!1,this.refresh=!0}}allHasNear(e){for(let t of this.all.values())if(!t.land.light&&t.land.far===e&&t.state===`here`)return!0;return!1}tick(e,t=0){this.clock=t;for(let n of this.animations.values())n(t,e);if(this.rides?.tick(t,this.from),this.runFlyers?.(this.flyers,t,e),this.raptors.length===6&&this.runVc?.(this.raptors,t,e),this.coaches.length===7&&this.runTrolley?.(this.coaches,t,e),this.cars.length===8&&this.runHulk?.(this.cars,t,e),this.lifts.length===2&&this.lift?.(this.lifts,t),this.carousel?.visible&&this.twirl?.(this.carousel,t),this.rotor?.visible&&this.turn?.(this.rotor,t),this.sail&&this.launches.length)for(let n=0;n<this.launches.length;n++)this.sail(this.launches[n],n,200+t,e);if(this.o.ground.follow(e.x,e.z),this.go(),!this.on||!this.refresh&&this.started<this.nextRetry&&this.from.distanceToSquared(e)<4)return;this.nextRetry=1/0,this.refresh=!1,this.from.copy(e);let n,r,i=1/0,a=-1,o=0,s,c=-1,l,u=1/0;for(let t of this.all.values()){let[d,f,p,m]=t.land.ground,h=Math.max(d-e.x,e.x-p,0),g=Math.max(f-e.z,e.z-m,0),_=t.land.id===`citywalk`?Math.max(95-e.x,Math.min(Math.max(0,402-e.z),Math.hypot(Math.max(0,314-e.x),Math.max(0,338-e.z)))):t.land.id===`ioa-jurassic`?Math.min(Math.hypot(Math.max(h,e.x+370),g),Math.hypot(h,Math.max(g,610-e.z))):Math.hypot(h,g),v=_+(t.land.light?300:0),y=t.land.light&&t.land.far===`nyc`&&e.z<-150?252:t.land.id===`ioa-hogsmeade`&&e.x>p?84:t.land.near;if(t.state===`far`&&t.retryAt&&t.retryAt>this.started){_<y&&(this.nextRetry=Math.min(this.nextRetry,t.retryAt));continue}if(t.state===`far`&&(!t.land.light||!this.allHasNear(t.land.far))&&_<y&&v<i&&(n=t,i=v),t.land.light&&t.state===`far`&&_<y&&_<u&&!this.allHasNear(t.land.far)&&(l=t,u=_),t.state!==`here`||(t.land.light||(o++,_>c&&(c=_,s=t)),_>t.land.leave&&_>a&&(a=_,r=t),!t.group.visible))continue;let b=e.z>130&&e.x>145;for(let n of t.meshes){if(n.userData.launch||n.userData.train)continue;let r=b&&t.land.far!==`production`&&t.land.far!==`port`&&t.land.id!==`citywalk`?75:this.limit(n,t);n.visible=n.geometry.boundingBox.distanceToPoint(e)<r}}if(!this.busy){if(r)this.leave(r.land.id);else{if(n&&!n.land.light&&o>=3){if(s&&c>i+20){this.leave(s.land.id);return}n=l}n&&this.come(n.land.id)}}}go(){this.started=performance.now();let e=this.waiting;this.waiting=[];for(let t of e)t()}picture=()=>new Promise(e=>{let t=!1,n=()=>{if(t)return;t=!0,clearTimeout(i);let r=this.waiting.indexOf(n);r>=0&&this.waiting.splice(r,1),this.started=performance.now(),e()},r=()=>{this.o.renderer.xr.isPresenting?t||(i=setTimeout(r,400)):n()},i=setTimeout(r,400);this.waiting.push(n),this.o.renderer.xr.isPresenting||requestAnimationFrame(()=>{this.o.renderer.xr.isPresenting||n()})});rest=async()=>{performance.now()-this.started>2&&await this.picture()};async come(e){let t=this.all.get(e),{land:n}=t;if(t.state!==`far`||this.busy)return;t.bytes=0,t.longest=0,t.state=`coming`,this.busy=!0;let r=performance.now();try{await this.bring(t),t.state=`here`,t.ms=performance.now()-r,t.retryAt=t.failures=0}catch(e){console.warn(`${n.id} did not come`,e),this.drop(t),t.state=`far`,t.failures=Math.min(6,(t.failures??0)+1),t.retryAt=performance.now()+1e3*2**(t.failures-1)}finally{this.busy=!1,this.refresh=!0}}async bring(e){let{land:t}=e,{renderer:n,place:r,ground:i,scene:a}=this.o,o=(t,n=``)=>{let r=performance.now(),i=t(),a=performance.now()-r;return a>e.longest&&(e.longest=a,e.slowest=n),i},s=await Promise.all(t.files.map(async t=>{let n=await fetch(sn(`/assets/${t}.glbz`),{signal:AbortSignal.timeout(3e4)});if(!n.ok)throw Error(`${t}: ${n.status}`);return e.bytes+=Number(n.headers.get(`content-length`)??0),ln(n)})),c={block:t.block,see:t.see,plain:[],sheets:[],signs:[],ground:null},l=new Map,u=new Set;t.id===`citywalk`&&(this.sail??=(await cn(async()=>{let{sail:e}=await import(`./citywalk-boats-CLXmEUCO.js`);return{sail:e}},[])).sail,c.quay=r.quay);let d=e=>new URL(sn(`/assets/`+e),location.href).href;if(t.id===`railway`&&(c.express=d(`landmarks/quest-express.bin`)),(t.id===`dreamworks`||t.id===`minion-land`)&&(c.studio=d(`landmarks/quest-studio-`+(t.id===`dreamworks`?`troll`:`drift`)+`.bin`)),t.id===`ioa-skull`&&(c.trucks=d(`places/ioa-skull/skull-trucks/place.json`)),t.island){let e=d,n=`patches/`+t.id+`/`,r=t.island.dress;c.island={url:e(n+`patch.json`),sun:this.o.haze.uSun.value.toArray(),dress:r?e(n+r+`.json`):void 0,finishes:Object.fromEntries([`concrete`,`brick-pavers`,`walk`,`walk-stamped`,`stucco`,`wood-planks`,`brownstone`,`turf`].map(e=>[e,this.o.surfaces.finish(e)]))},t.id===`ioa-hogsmeade`&&(c.coasters=e(`landmarks/quest-coasters.bin`)),r&&(c.islandArt=e(`landmarks/quest-art-`+t.id+`.bin`))}t.far===`islands`&&(c.horizon=new URL(sn(`/assets/landmarks/quest-banks.bin`),location.href).href),t.id===`ioa-poe`&&(this.turn??=(await cn(async()=>{let{turn:e}=await import(`./port-sails-DvdiTWMz.js`);return{turn:e}},__vite__mapDeps([3,1]))).turn),t.id===`ioa-poe`&&(c.portArt=new URL(sn(`/assets/landmarks/quest-port.bin`),location.href).href),(t.id===`citywalk`||t.id===`ioa-poe`)&&(c.west={sun:this.o.haze.uSun.value.toArray(),url:new URL(sn(`/assets/patches/ioa-poe/patch.json`),location.href).href,launch:new URL(sn(`/assets/landmarks/citywalk-launch.bin`),location.href).href,market:new URL(sn(`/assets/patches/ioa-poe/poe-dress.json`),location.href).href,dress:new URL(sn(`/assets/patches/ioa-poe/dress.json`),location.href).href,finishes:Object.fromEntries([`brick-pavers`,`walk`,`concrete`,`limestone`,`bark`,`walk-stamped`,`stucco`,`turf`].map(e=>[e,this.o.surfaces.finish(e)]))});for(let[e,n]of s.entries()){await this.picture();let{scene:r}=await this.o.loader.parseAsync(n,``);if(await this.rest(),t.files[e]===`places/ioa-jurassic/jp-vc-trains/place`&&(this.runVc=await(await cn(async()=>{let{veloci:e}=await import(`./island-veloci-CGKFBOq_.js`);return{veloci:e}},__vite__mapDeps([4,5]))).veloci()),t.files[e]===`landmarks/hulk-train`){let e=r.children.find(e=>e.userData.path)?.userData;this.runHulk=(await cn(async()=>{let{hulk:e}=await import(`./island-trains-BlvXB26S.js`);return{hulk:e}},__vite__mapDeps([6,1]))).hulk(e)}if(t.files[e]===`landmarks/seuss-trolley-track`){let e=r.children.find(e=>e.userData.path)?.userData;this.runTrolley=(await cn(async()=>{let{trolley:e}=await import(`./island-trolley-DlLxJhO6.js`);return{trolley:e}},__vite__mapDeps([7,1]))).trolley(e)}t.files[e]===`landmarks/doom-fearfall`&&(this.lift=(await cn(async()=>{let{lift:e}=await import(`./island-motion-BDqBeB0L.js`);return{lift:e}},[])).lift),t.id===`ioa-seuss`&&(this.twirl??=(await cn(async()=>{let{twirl:e}=await import(`./island-motion-BDqBeB0L.js`);return{twirl:e}},[])).twirl),r.updateMatrixWorld(!0);let i=[];r.traverse(e=>{e.isMesh&&i.push(e)});for(let n of i)await this.rest(),(t.far!==`lagoon`||Ql(n.material.name)!==`water`)&&o(()=>this.describe(n,e,c,l,u,t.files[e]),`describe ${n.name}`)}if(c.sheets=[...l.values()].map(e=>e.job),t.light&&t.far===`sf`&&(c.wharf=!0),(t.island||!t.light&&[`citywalk`,`ioa-poe`,`expo`,`springfield`,`dreamworks`,`central-park`,`minion-land`,`new-york`,`san-francisco`].includes(t.id))&&(c.canopy=i.canopy.field),t.light||(c.ground=await i.cut(t.id,t.id===`ioa-poe`?`ioa-poe`:t.far,t.ground,this.rest)),c.ground)for(let e of[c.ground.y,c.ground.paved,c.ground.shut,c.ground.land,c.ground.high])u.add(e.buffer);await this.picture();let f=new Worker(new URL(`/universal-orlando/assets/merge.worker-Duf0YIbb.js`,``+import.meta.url),{type:`module`}),p=[],m=null,h=null;f.onmessage=e=>{p.push(e.data),m?.()},f.onerror=e=>{h=Error(e.message||`the worker stopped`),m?.()};let g,_,v,y,b,x=new Map,S=[];try{f.postMessage(c,[...u]);for(let t=!1;!t;){if(h)throw h;let n=p.shift();if(!n)await new Promise(e=>{m=e}),m=null;else if(await this.picture(),`studio`in n)_=n.studio,e.bytes+=n.bytes;else if(`express`in n)v=n.express,e.bytes+=v.bytes;else if(`trucks`in n)y=n.trucks;else if(`coasters`in n)g=n.coasters,e.bytes+=n.bytes;else if(`beds`in n)b=n.beds;else if(`made`in n)n.made.kind===`block`?await this.stage(e,o(()=>this.mesh(n.made,this.o.surface),`mesh`)):S.push(n.made);else if(`sign`in n){let e=new Ve(n.sign.picture);e.colorSpace=ne,e.flipY=!1,e.anisotropy=4,e.minFilter=St,e.needsUpdate=!0,n.sign.key===`safety-net`&&(e.wrapS=e.wrapT=on),x.set(n.sign.key,{map:e,cut:n.sign.cut})}else`done`in n&&(e.walls=n.ground,e.lamps=n.lamps,t=!0)}let t=(e,t)=>new Promise((n,r)=>{f.onmessage=e=>{`strips`in e.data&&n(e.data.strips)},f.onerror=e=>r(Error(e.message)),f.postMessage({cut:e,rows:t},[e])}),n=new Map;for(let r of S){let i=x.get(r.key),a=n.get(r.key)??(i?$l(i.map,this.o.haze,i.cut):l.get(r.key).make());if(!a)continue;n.set(r.key,a),a.map&&!a.userData.shared&&await this.hang(a.map,t);let o=this.mesh(r,a);o.castShadow=r.key.startsWith(`fence:`),await this.stage(e,o)}}finally{f.terminate()}let C=t.light||t.island||t.id===`ioa-poe`?[]:e.meshes.filter(e=>e.castShadow);for(let e=0;e<C.length;e+=3){this.shadows(C.slice(e,e+3));do await this.picture(),n.shadowMap.needsUpdate&&!n.xr.isPresenting&&this.o.draw();while(n.shadowMap.needsUpdate)}if(e.gone)throw Error(`let go before it was there`);if(e.far=t.light||t.island?[]:[r.parts[t.far],...this.skyline.has(t.far)?[this.skyline.get(t.far).group]:[]],t.light&&(e.group.visible=![...this.all.values()].some(e=>!e.land.light&&e.land.far===t.far&&e.state===`here`)),t.island){e.detailed=!0;let n=this.skyline.get(`islands`);if(n)for(let e of n.meshes)e.userData.bank===t.id&&(e.visible=!1)}if(g){let{coasters:t}=await cn(async()=>{let{coasters:e}=await import(`./island-coasters-yfOM-qaj.js`);return{coasters:e}},__vite__mapDeps([8,1]));this.rides=t(g,e.meshes),this.o.trees.setForest(g.trees);for(let t of[this.rides.flight,this.rides.bikes])for(let n of t.slice(1))n.visible=!1,n.frustumCulled=!0,e.group.add(n);let n=this.skyline.get(`islands`);if(n)for(let e of n.meshes)[`motorbike`,`hippogriff`].includes(e.userData.bank)&&(e.visible=e.geometry.boundingBox.distanceToPoint(this.from)<this.limit(e,n))}if(t.id===`ioa-jurassic`){let{flyers:t}=await cn(async()=>{let{flyers:e}=await import(`./island-flyers-J-N8vmhX.js`);return{flyers:e}},__vite__mapDeps([9,1]));this.runFlyers=t(e.meshes,e.group,this.flyers)}let w=t=>e.meshes.find(e=>e.name===t),{id:T}=t,E;if(_&&(E=(await cn(async()=>{let{studioTrains:e}=await import(`./studio-trains-5QRaUgUs.js`);return{studioTrains:e}},__vite__mapDeps([10,1]))).studioTrains(T,e.meshes,e.group,_)),v){let t=(await cn(async()=>{let{expressTrain:e}=await import(`./express-Dpjv6DBc.js`);return{expressTrain:e}},__vite__mapDeps([11,1]))).expressTrain(e.meshes,e.group,v),n=v.cycle.leg-v.cycle.travel-20;E=(e,r)=>t(e+n,r)}(T===`ioa-toon`||T===`ioa-jurassic`)&&(E=(await cn(async()=>{let{waterRides:e}=await import(`./water-rides-DCzKE8Rx.js`);return{waterRides:e}},__vite__mapDeps([12,1]))).waterRides(T,e.meshes,e.group)),T===`springfield`&&this.pivot&&(E=(await cn(async()=>{let{saucers:e}=await import(`./midway-jN__elDn.js`);return{saucers:e}},__vite__mapDeps([13,1]))).saucers(w(`twirl-spinner`),this.finish(`twirl-spinner`).joints,this.pivot)),T===`ioa-marvel`&&(E=(await cn(async()=>{let{cups:e}=await import(`./midway-jN__elDn.js`);return{cups:e}},__vite__mapDeps([13,1]))).cups(w(`rig-storm`),this.finish(`rig-storm`).joints)),T===`ioa-seuss`&&(E=(await cn(async()=>{let{fish:e}=await import(`./midway-jN__elDn.js`);return{fish:e}},__vite__mapDeps([13,1]))).fish(w(`rig-fish`),this.finish(`rig-fish`).joints)),y&&(E=(await cn(async()=>{let{expedition:e}=await import(`./expedition-D6c-NxTW.js`);return{expedition:e}},__vite__mapDeps([14,1]))).expedition(w(`rig-truck`),this.finish(`rig-truck`).joints,[w(`temple-west`),w(`temple-east`)],this.hinges,y,w(`expedition-yard`))),b&&this.o.trees.setBeds(t.id,b),this.night?.join(e.group);for(let t of e.meshes){t.visible=t.geometry.boundingBox.distanceToPoint(this.from)<this.limit(t,e),t.frustumCulled=!0;let n=t.geometry.userData.levels;n?(t.geometry.setDrawRange(n[0].start,n[0].count),t.geometry.userData.level=0,r.leveled.add(t)):t.geometry.setDrawRange(0,1/0)}E&&(this.animations.set(T,E),E(this.clock,this.from));for(let t of e.far)t.visible=!1;a.add(e.group),r.near(this.from,!0),n.xr.isPresenting||this.o.draw(),e.walls&&(await i.open(t.id,e.walls,this.rest),e.walls=null,await this.lamps(this.rest,e))}describe(e,t,n,r,i,a){if(a.endsWith(`/jp-ra-boats/place`)&&e.name.startsWith(`river-set-`))return;let o=e.material,s=Ql(o.name.replace(/^nyc-(theatres|delancey)-/,``).replace(/~q$/,``)),c=e.geometry;if(ql.test(s)&&!(n.quay&&s===`lib:hrc-sequins`)||s===`central-park-crepes-glass-light`)return;let l=e=>{let t=c.getAttribute(e);if(!t)return null;let n=t.isInterleavedBufferAttribute?t:null,r=n?n.data.array:t.array;i.add(r.buffer);let a=t.normalized?1/({Int8Array:127,Uint8Array:255,Int16Array:32767,Uint16Array:65535}[r.constructor.name]??1):1;return{a:r,size:t.itemSize,stride:n?n.data.stride:t.itemSize,offset:n?n.offset:0,norm:a}},u=[],d=new Yt;if(e.isInstancedMesh)for(let t=0;t<e.count;t++)e.getMatrixAt(t,d),u.push(d.premultiply(e.matrixWorld).toArray());else u.push(e.matrixWorld.toArray());let f={position:l(`position`),normal:l(`normal`),color:l(`color`),uv:l(`uv`),index:c.index?.array??null,matrices:u};if(n.island){if(/^(ioa-hogwarts-(far-mesh|rock-blocks-mid)|ioa-jurassic-vc-lacing-near-)/.test(e.name))return;if(f.portMesh=e.name,f.cityMaterial=s,e.name.startsWith(`ioa-marvel-storm-`)){let t=/--ride-turn-([0-2])$/.exec(e.name);if((t||e.name.endsWith(`--ride-platform`))&&(f.motion=`rig-storm`,f.joint=t?1+Number(t[1]):0),e.name.includes(`-ride-roundels-`))return}if(e.name.startsWith(`ioa-skull-ride-`)){if(/-(nets|flame.*|grass|lashings)$/.test(e.name))return;f.motion=`expedition-yard`}if(e.name.startsWith(`ioa-skull-trucks-`)){if(e.name.endsWith(`lettering`))return;f.motion=`rig-truck`,f.joint=e.name.endsWith(`front`)?0:e.name.endsWith(`rear`)?1:2}if(e.parent?.name.startsWith(`skull-temple-door-`)){let t=e.parent.name.endsWith(`west`);f.motion=t?`temple-west`:`temple-east`,this.hinges[+!t]=new R().setFromMatrixPosition(e.parent.matrixWorld).toArray()}if(e.parent?.name===`CaroMidwayRotor`&&(f.motion=`midway`),e.parent?.name===`gondola`){let[t,r]=e.parent.parent.userData.stations;f.motion=`fearfall-0`;let i=u[0].slice();i[12]=i[12]+r[0]-t[0],i[14]=i[14]+r[2]-t[2],n.plain.push({shape:{...f,matrices:[i],motion:`fearfall-1`},look:{rgb:[1,1,1],vertex:!0,gloss:.22,layer:-1,tile:[1,1],world:!1},floor:!1})}/(?:^|-)collide(?:-|$)|collision|blocker/.test(s)&&(f.collisionOnly=!0)}if(n.west&&(f.cityMaterial=a.endsWith(`/poe-dock/place`)?`poe-dock`:s.replace(/~t$/,``)),n.portArt&&(f.portMesh=e.name,/^ioa-(west-)?arch-collide(_\d+)?$/.test(e.name)&&(f.collisionOnly=!0)),f.index&&i.add(f.index.buffer),s.startsWith(`diagon-lanterns-`)){if(s.endsWith(`-glass`))return;let t=e.parent.name;if(t!==`bracket`&&t!==`street`&&t!==`market`)return;f.fixture=t,f.matrices=[e.matrix.toArray()]}if(s===`gringotts-dragon-membrane`&&(f.back=!0),s===`glass-clear`&&(f.clearPane=!0),e.parent?.name===`twirl-spinner`&&e.parent.userData.spin){f.spinner=!0;let t=l(`_ridearm`);t&&(f.arm=t);let n=e.parent.matrixWorld.elements;this.pivot={x:n[12],y:n[13],z:n[14],spec:e.parent.userData.spin,arms:e.parent.userData.arms}}s===`expo-bridge-wood`&&(f.deck=!0);let p=Kl.has(s)&&!!f.uv,m=s===`signs`;if(m||p||o.map){let i=m?`signs:${e.uuid}`:p?`fence:${s}`:`photo:${t}:${o.uuid}`,a=r.get(i);if(a){a.job.shapes.push(f);return}m&&n.signs.push({key:i,atlas:e.userData.signAtlas}),r.set(i,{job:{key:i,colored:!!o.map&&!!f.color,solid:p,shapes:[f]},make:()=>p?tu(s,this.o.haze):o.map?$l(o.map,this.o.haze,o.alphaTest>0,o.color):null});return}let h=ru(/^android-sign-android(Door)?Glass$/.test(s)?`glass-clear`:s,o,c,this.o.surfaces),g={rgb:[h.color.r,h.color.g,h.color.b],vertex:h.vertex,gloss:h.gloss,layer:h.layer,tile:h.tile,world:h.world};if(n.portArt&&s.startsWith(`ioa-poe-`)&&s.includes(`--paint--`)){let e=this.o.surfaces.finish(`stucco-smooth`);g.layer=e.layer,g.tile=e.tile,g.world=!0}if(n.island&&(/-(lamp|glasslit|glow|lit|bulb|bulbs)$/.test(s)&&(g.layer=-2),/-(glass|pane|window)$/.test(s)&&(g.gloss=.62)),f.fixture&&!s.endsWith(`-metal`)&&(g.layer=-2),f.motion===`rig-truck`&&f.joint===2)for(let e=3;e<10;e++)n.plain.push({shape:{...f,joint:e},look:g,floor:!1});n.plain.push({shape:f,look:g,floor:!n.island&&(Jl.test(s)||!!f.deck)})}mesh(e,t){let n=new Je,r=(t,r,i,a=!1)=>{let o=new Bt(r,i,a);(e.key!==`watercar-drop`||t!==`position`)&&o.onUpload(fu),n.setAttribute(t,o)};r(`position`,e.position,3),r(`normal`,e.normal,4,!0),e.color&&r(`color`,e.color,4,!0),e.uvl&&r(`uvl`,e.uvl,3),e.uv&&r(`uv`,e.uv,2);let i=new Bt(e.index,1);i.onUpload(fu),n.setIndex(i),n.boundingSphere=new Tt(new R(e.ball[0],e.ball[1],e.ball[2]),e.ball[3]),n.boundingBox=new Ke(new R(e.box[0],e.box[1],e.box[2]),new R(e.box[3],e.box[4],e.box[5])),e.levels&&(n.userData.levels=e.levels);let a=e.key===`twirl-spinner`||e.key.startsWith(`rig-`);a&&(t=this.finish(e.key).material);let o=new z(n,t);if(o.name=e.key,o.matrixAutoUpdate=!1,o.receiveShadow=!0,o.castShadow=e.kind===`block`,/^(hulk|trolley|vc)-car-/.test(e.key)){let t=e.key.startsWith(`hulk-`)?this.cars:e.key.startsWith(`vc-`)?this.raptors:this.coaches;t[Number(e.key.slice(-1))]=o,o.userData.train=!0,o.castShadow=!1}return e.key.startsWith(`fearfall-`)&&(this.lifts[Number(e.key.slice(-1))]=o,o.castShadow=!1),e.key===`midway`&&(this.carousel=o,o.castShadow=!1),e.key===`port-sails`&&(o.castShadow=!1,this.rotor=o),e.key.startsWith(`horizon-`)&&(o.castShadow=!1,o.userData.bank=e.key.split(`|`)[1]),e.key.startsWith(`taxi-`)&&(o.userData.launch=!0,o.castShadow=!1,this.launches.push(o)),e.key.startsWith(`ride-`)&&(o.castShadow=!1),(a||e.key.startsWith(`temple-`)||e.key.startsWith(`expresstrack-`)||e.key===`river-exterior`||e.key===`troll-rails`)&&(o.castShadow=!1),/^(studiocar-|watercar-|expresscar-|rig-truck$)/.test(e.key)&&(o.castShadow=!1,o.userData.train=!0),o}async hang(e,t){let n=e.image,{renderer:r}=this.o;if(!(n instanceof ImageBitmap)||n.width*n.height<65536||!e.generateMipmaps||this.hung.has(e))return;this.hung.add(e);let{width:i,height:a}=n,o=Math.max(32,Math.floor(262144/i)),s=new Qt,c=await t(n,o);await this.picture(),e.source.data={width:i,height:a},e.source.dataReady=!1,r.initTexture(e),e.generateMipmaps=!1;for(let[t,n]of c.entries()){let i=new Ve(n);i.colorSpace=e.colorSpace,i.flipY=!1,await this.picture(),t===c.length-1&&(e.generateMipmaps=!0),r.copyTextureToTexture(i,e,null,s.set(0,t*o)),n.close()}e.source.dataReady=!0}hung=new WeakSet;async stage(e,t){let{scene:n,renderer:r}=this.o;e.land.island&&(t.geometry.userData.island=!0),e.group.name=e.land.id,e.meshes.push(t),e.group.add(t),e.group.parent!==n&&n.add(e.group),t.geometry.setDrawRange(0,0),t.frustumCulled=!1,t.visible=!0,r.xr.isPresenting?await this.picture():this.o.draw(),t.visible=!1}shadows(e){let{renderer:t}=this.o,n=t.shadowMap,r=n.render,i=t.clear;for(let t of e){let e=t.geometry.userData.levels?.[1];e?t.geometry.setDrawRange(e.start,e.count):t.geometry.setDrawRange(0,1/0)}let a=new ee;a.matrixWorldAutoUpdate=!1;for(let t of e)t.visible=!1;n.render=(o,s,c)=>{n.render=r,t.clear=()=>{};for(let t of e)t.visible=!0,a.children.push(t);r.call(n,o,a,c),t.clear=i;for(let t of e)t.visible=!1},n.needsUpdate=!0,t.xr.isPresenting||this.o.draw()}async leave(e){let t=this.all.get(e);if(t.state===`coming`)t.gone=!0;else if(!(t.state!==`here`||this.busy)){this.busy=!0;try{t.land.light||(this.o.ground.close(e,t.land.way,uu(t.land)),await this.o.ground.reflood(this.rest,t.land.way.length>0),await this.lamps(this.rest,void 0,t))}catch(e){console.warn(`Could not reconnect the remaining streets`,e)}finally{this.drop(t),t.state=`far`,this.busy=!1,this.refresh=!0}this.o.renderer.xr.isPresenting||this.o.draw()}}drop(e){e.land.id===`ioa-hogsmeade`&&(this.rides=void 0,this.o.trees.setForest()),e.land.id===`ioa-jurassic`&&(this.flyers.length=0,this.runFlyers=void 0,this.raptors.length=0,this.runVc=void 0),e.land.id===`ioa-marvel`&&(this.cars.length=0,this.lifts.length=0,this.runHulk=void 0),e.land.id===`ioa-seuss`&&(this.carousel=void 0,this.coaches.length=0,this.runTrolley=void 0),e.land.id===`ioa-poe`&&(this.rotor=void 0),e.land.id===`citywalk`&&(this.launches.length=0),this.animations.delete(e.land.id),e.land.id===`springfield`&&(this.pivot=null),e.land.island&&this.o.trees.setBeds(e.land.id),this.night?.part(e.group);for(let t of e.far)t.visible=!0;for(let t of e.meshes){this.o.place.leveled.delete(t),t.geometry.dispose();let e=t.material;e!==this.o.surface&&!e.userData.shared&&(e.map?.dispose(),e.dispose())}e.lamps=[],e.group.clear(),e.group.removeFromParent(),e.detailed=!1,e.meshes=[],e.far=[],e.walls=null,e.gone=!1}};function fu(){this.array=null}var pu=[-81.4692191,28.4777797],mu=-.2237,hu=Math.PI/180,gu=180/Math.PI;function _u(e,t=pu[0],n=pu[1]){let r=(e.getTime()/864e5+2440587.5-2451545)/36525,i=bu(280.46646+r*(36000.76983+r*3032e-7),360),a=357.52911+r*(35999.05029-1537e-7*r),o=.016708634-r*(42037e-9+1.267e-7*r),s=Math.sin(a*hu)*(1.914602-r*(.004817+14e-6*r))+Math.sin(2*a*hu)*(.019993-101e-6*r)+Math.sin(3*a*hu)*289e-6,c=125.04-1934.136*r,l=i+s-.00569-.00478*Math.sin(c*hu),u=23+(26+(21.448-r*(46.815+r*(59e-5-r*.001813)))/60)/60+.00256*Math.cos(c*hu),d=Math.asin(Math.sin(u*hu)*Math.sin(l*hu)),f=Math.tan(u/2*hu)**2,p=4*gu*(f*Math.sin(2*i*hu)-2*o*Math.sin(a*hu)+4*o*f*Math.sin(a*hu)*Math.cos(2*i*hu)-.5*f*f*Math.sin(4*i*hu)-1.25*o*o*Math.sin(2*a*hu)),m=(bu(bu(e.getTime()/6e4,1440)+p+4*t,1440)/4-180)*hu,h=n*hu,g=Math.sin(h)*Math.sin(d)+Math.cos(h)*Math.cos(d)*Math.cos(m);return{elevationDeg:90-Math.acos(Math.min(1,Math.max(-1,g)))*gu,azimuthDeg:bu(Math.atan2(Math.sin(m),Math.cos(m)*Math.sin(h)-Math.tan(d)*Math.cos(h))*gu+180,360)}}function vu(e){return bu(e-mu,360)}function yu(e,t){let n=Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate(),17,26),r=n-24e5,i=r;for(let e=r;e<=n+24e5;e+=6e4)_u(new Date(e)).elevationDeg>_u(new Date(i)).elevationDeg&&(i=e);r=i;let a=i+324e5;if(_u(new Date(r)).elevationDeg<t)return null;for(let e=0;e<40;e++){let e=(r+a)/2;_u(new Date(e)).elevationDeg>t?r=e:a=e}return new Date(Math.round(r/1e3)*1e3)}function bu(e,t){return(e%t+t)%t}var xu=`/assets/polyhaven/kloofendal_48d_partly_cloudy_puresky`,Su=1.5,Cu=4;async function wu(e,t){let n=async e=>{let t=await fetch(sn(`${xu}/${e}`));if(!t.ok)throw Error(`${e}: ${t.status}`);return t},r=await(await n(`sun.json`)).json(),i=$s?new mt(Zs(await ec($s.sky)),2048,512,qt,rt):await n(r.skyM.file).then(e=>e.arrayBuffer()).then(t=>new Promise((n,r)=>e.parse(t,n,r)));t(),i.wrapS=on,i.minFilter=i.magFilter=jt,i.generateMipmaps=!1,i.needsUpdate=!0;let[a,o,s]=r.sunTexDir,c=Math.asin(o/Math.hypot(a,o,s)),l=new Date(`2026-03-20T17:00:00Z`),u=vu(_u(yu(l,c*180/Math.PI)??l).azimuthDeg)*Math.PI/180,d=new R(Math.sin(u)*Math.cos(c),Math.sin(c),-Math.cos(u)*Math.cos(c)),f=Math.atan2(s,a)-Math.atan2(d.z,d.x),p=new y(new G(...r.sunColor),r.sunIrradiance*Su),m=new Mt(new G(...r.skyIrradianceRgb),new G(.95,.86,.72),1),h=new G(...r.horizon.base),g=h.clone().add(new G(...r.horizon.lobe)),_={uHaze:{value:h.clone().lerp(g,.45)},uHazeSun:{value:g.clone().multiplyScalar(1.5)},uSun:{value:d},uHazeM:{value:2600}},v=new z(new Ft(900,48,24),new U({side:1,depthWrite:!1,depthTest:!0,uniforms:{uSky:{value:i},uTurn:{value:f}},vertexShader:`varying vec3 vDir; void main() { vDir = position; vec4 p = projectionMatrix * vec4(mat3(modelViewMatrix) * position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`uniform sampler2D uSky; uniform float uTurn; varying vec3 vDir;
      void main() { vec3 d = normalize(vDir); float y = max(d.y, 0.004);
        gl_FragColor = vec4(textureLod(uSky, vec2(fract((atan(d.z, d.x) + uTurn) / 6.2831853 + 0.5), ${$s?`asin(y) / 1.570796325`:`asin(y) / 3.14159265 + 0.5`}), 0.0).rgb, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return v.name=`sky`,v.frustumCulled=!1,v.renderOrder=10,{dome:v,sun:p,sky:m,toSun:d,haze:_,exposure:Cu/(r.sunIrradiance*Su*Math.sin(c)+r.skyIrradiance)}}function Tu(e,t,n,r,i){let{sun:a,toSun:o}=t,s=a.shadow;e.shadowMap.enabled=!0,e.shadowMap.type=1,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0,a.castShadow=!0,a.position.copy(n).addScaledVector(o,260),a.target.position.copy(n),a.updateMatrixWorld(),a.target.updateMatrixWorld(),s.camera.left=s.camera.bottom=-r,s.camera.right=s.camera.top=r,s.camera.near=20,s.camera.far=560,s.mapSize.set(i,i),s.bias=-4e-4,s.normalBias=.06,s.radius=1}function Eu(e,t,n){let r=new U({uniforms:{...t,uWave:n},vertexShader:`varying vec3 vAt; void main() { vAt = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vAt, 1.0); }`,fragmentShader:`uniform vec3 uHaze; uniform vec3 uHazeSun; uniform vec3 uSun; uniform float uWave; varying vec3 vAt;
      void main() { vec3 eye = normalize(vAt - cameraPosition); float near = exp(-length(vAt - cameraPosition) / 40.0);
        // Both eyes see the same world-space ripple. The shorter crosswind
        // offsets each crest so rows of specular highlights do not line up.
        vec2 p = vAt.xz;
        vec2 gust = sin(vec2(dot(p, vec2(9.73, 17.87)), dot(p, vec2(15.6, -10.66))) + uWave * vec2(1.82, -1.47));
        vec2 crest = sin(vec2(dot(p, vec2(4.86, 2.71)), dot(p, vec2(-3.12, 7.27))) + 1.65 * gust.yx + uWave * vec2(0.94, -1.08));
        vec2 w = (crest + 0.57 * gust) * 0.046 * near;
        vec3 n = normalize(vec3(w.x, 1.0, w.y)), r = reflect(eye, n); float f = 0.03 + 0.97 * pow(1.0 - max(dot(-eye, n), 0.0), 5.0);
        vec3 c = mix(vec3(0.03, 0.055, 0.05), mix(uHaze * 1.6, vec3(0.2, 0.33, 0.62), clamp(r.y * 1.6, 0.0, 1.0)), f);
        c *= 1.0 + 0.8 * (w.x - w.y);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});return e.map(([e,t,n,i,a])=>{let o=new D(n-e,i-t).rotateX(-Math.PI/2),s=new z(o,r),c=e<24&&n>24&&t<-75&&i>-75;return s.position.set((e+n)/2,c?-1.932:a,(t+i)/2),s.name=`water`,s})}var Du=class{times=new Float64Array(200);oldest=0;recent=0;previousMs=-1;gapMs=-1;gapX=0;gapZ=0;gapDraws=0;gapTriangles=0;last=0;started=0;segment=0;suspended=!1;counted=!1;frames=0;late=0;longest=0;script=0;worst=1/0;now=0;target=72;begin(e,t=performance.now()){this.previousMs=this.gapMs=-1,this.oldest=this.recent=this.frames=this.late=this.longest=this.script=this.now=0,this.worst=1/0,this.target=e,this.started=this.last=this.segment=t,this.counted=this.suspended=!1}suspend(){this.suspended=!0,this.counted=!1,this.previousMs=-1,this.oldest=this.recent=this.now=0}frame(e,t=!1,n,r){if(this.counted=!1,t){this.suspend();return}let i=e-this.last;if(this.last=e,this.suspended){this.started+=i,this.suspended=!1,this.segment=e;return}if(e-this.started<=2e3)return;this.counted=!0,this.frames++,i>1500/this.target&&this.late++,i>this.longest&&(this.longest=i,this.gapMs=-1,n&&r&&this.previousMs>=0&&(this.gapX=n.x,this.gapZ=n.z,this.gapDraws=r.draws,this.gapTriangles=r.triangles,this.gapMs=this.previousMs)),this.previousMs=-1;let a=this.times.length;for(;this.recent&&(this.recent===a||e-this.times[this.oldest]>=1e3);)this.oldest=(this.oldest+1)%a,this.recent--;this.times[(this.oldest+this.recent)%a]=e,this.now=++this.recent,this.settled&&this.recent<this.worst&&(this.worst=this.recent)}get settled(){return!this.suspended&&this.last-this.started>3100&&this.last-this.segment>=1e3}scriptMs(e){this.counted&&(this.script+=e),this.suspended||(this.previousMs=e)}beforeLongestWait(){return this.gapMs<0?null:{x:this.gapX,z:this.gapZ,draws:this.gapDraws,triangles:this.gapTriangles,scriptMs:this.gapMs}}report(){let e=Math.max(.001,(this.last-this.started-2e3)/1e3);return{seconds:Math.max(0,e),average:this.frames/e,worst:Number.isFinite(this.worst)?this.worst:0,latePct:100*this.late/Math.max(1,this.frames),longestMs:this.longest,scriptMs:this.script/Math.max(1,this.frames),target:this.target}}},Ou={beds:[[172.4,.912,265.01,.47,.74],[172.35,.91,266.13,.39,1],[173.36,.956,262.59,.45,.91],[173.22,.969,263.37,.5,.96],[173.08,.926,265.22,.49,.71],[172.99,.931,265.8,.44,1],[152.95,1.359,256.88,.39,1],[153.56,1.446,257.23,.36,.81],[153.58,1.386,257.84,.4,.89],[155.18,2.092,254.43,.48,.99],[155.32,1.981,255.71,.42,.83],[155.43,1.754,256.72,.35,.87],[156.69,2.095,253.49,.5,.98],[156.58,2.055,254.05,.46,.86],[156.44,1.749,255.95,.38,.85],[156.3,1.674,256.64,.38,.99],[157.31,1.912,253.1,.49,.88],[157.34,1.68,254.54,.43,.83],[157.43,1.575,255.41,.35,.99],[159.2,1.486,252.82,.47,.81],[159.25,1.441,254.66,.41,1],[159.24,1.392,255.46,.36,.72],[159.18,1.236,256.98,.44,.95],[160.02,1.354,253.36,.45,1],[159.9,1.365,254.1,.37,.74],[159.83,1.292,255.98,.39,.94]],boxes:[[279.26,1.072,257.74,.3,.42],[279.15,1.072,257.3,.36,.42],[278.84,1.072,256.93,.3,.42],[235.57,1.116,275.77,.3,.42],[235.32,1.116,276.15,.36,.42],[235.26,1.116,276.63,.3,.42],[268.84,1.04,247.17,.3,.42],[268.4,1.04,247.28,.36,.42],[268.03,1.04,247.58,.3,.42],[227.92,1.124,238.61,.3,.42],[227.53,1.124,238.37,.36,.42],[227.06,1.124,238.32,.3,.42],[250.12,.974,231.82,.3,.42],[249.68,.974,231.92,.36,.42],[249.3,.974,232.23,.3,.42],[252.53,.994,250.27,.3,.42],[252.97,.994,250.17,.36,.42],[253.35,.994,249.86,.3,.42],[232.66,1.257,260.31,.3,.42],[233.1,1.257,260.21,.36,.42],[233.48,1.257,259.91,.3,.42],[160.08,1.316,348.2,.3,.42],[160.47,1.316,348.44,.36,.42],[160.95,1.316,348.48,.3,.42],[184.36,1.315,357.5,.3,.42],[184.75,1.315,357.73,.36,.42],[185.23,1.315,357.78,.3,.42],[163.36,1.437,281.14,.3,.42],[162.97,1.437,280.9,.36,.42],[162.49,1.437,280.86,.3,.42],[187.29,1.563,288.81,.3,.42],[186.9,1.563,288.58,.36,.42],[186.42,1.563,288.53,.3,.42],[165.9,1.645,310.21,.3,.42],[166.3,1.645,310.44,.36,.42],[166.77,1.645,310.49,.3,.42],[135.8,1.381,321.96,.3,.42],[136.19,1.381,322.2,.36,.42],[136.67,1.381,322.24,.3,.42],[231.57,1.105,328.28,.3,.42],[231.81,1.105,327.89,.36,.42],[231.86,1.105,327.41,.3,.42],[216.19,1.069,309.49,.3,.42],[215.95,1.069,309.88,.36,.42],[215.9,1.069,310.36,.3,.42],[229.36,1.215,302.14,.3,.42],[228.97,1.215,301.9,.36,.42],[228.5,1.215,301.85,.3,.42],[219.24,1.314,286.17,.3,.42],[219.49,1.314,285.78,.36,.42],[219.54,1.314,285.3,.3,.42],[201.83,1.341,303.06,.3,.42],[201.58,1.341,303.45,.36,.42],[201.53,1.341,303.92,.3,.42]],rim:[[171.41,.821,266.77],[171.49,.828,267.06],[171.54,.832,267.22],[171.84,.84,267.44],[171.94,.841,267.48],[172.34,.854,267.5],[172.5,.861,267.46],[172.8,.884,267.38],[172.97,.889,267.14],[173.07,.884,266.99],[173.32,.881,266.68],[173.39,.885,266.59],[173.53,.881,266.2],[173.58,.882,266.05],[173.67,.901,265.74],[173.75,.915,265.47],[173.8,.912,265.29],[173.92,.895,264.91],[173.96,.892,264.8],[174.08,.911,264.4],[174.12,.923,264.25],[174.21,.918,263.94],[174.29,.903,263.67],[174.34,.914,263.48],[174.45,.907,263.1],[174.48,.903,262.99],[174.6,.898,262.59],[174.64,.896,262.45],[174.75,.9,262.13],[174.83,.892,261.87],[174.89,.888,261.68],[174.83,.885,261.3],[174.8,.883,261.19],[174.61,.877,260.85],[174.48,.876,260.78],[174.17,.874,260.68],[173.91,.872,260.69],[173.73,.865,260.76],[173.49,.86,261.06],[173.41,.861,261.15],[173.2,.87,261.51],[173.15,.873,261.64],[173.02,.877,261.96],[172.92,.886,262.2],[172.85,.88,262.4],[172.73,.888,262.76],[172.69,.891,262.87],[172.53,.915,263.27],[172.48,.905,263.39],[172.37,.892,263.73],[172.28,.886,263.96],[172.2,.88,264.17],[172.07,.861,264.52],[172.02,.854,264.63],[171.88,.85,265.03],[171.84,.849,265.16],[171.71,.836,265.49],[171.62,.833,265.72],[171.56,.827,265.94],[171.5,.825,266.3],[171.48,.822,266.42],[171.9,.841,266.45],[172.09,.842,266.74],[171.84,.837,267.09],[172.22,.848,267.12],[153.01,.89,260.48],[153.14,.892,260.21],[153.2,.918,260.05],[153.36,.983,259.67],[153.41,.981,259.57],[153.62,1.042,259.21],[153.75,1.071,259.12],[154.01,1.129,258.94],[154.25,1.131,258.76],[154.39,1.146,258.65],[154.71,1.205,258.39],[154.79,1.213,258.32],[155.12,1.32,258.06],[155.27,1.309,258.01],[155.58,1.322,257.97],[155.87,1.328,257.91],[156.05,1.328,257.87],[156.44,1.331,257.8],[156.56,1.34,257.79],[156.97,1.341,257.73],[157.12,1.326,257.7],[157.45,1.275,257.65],[157.73,1.27,257.61],[157.91,1.255,257.62],[158.3,1.17,257.71],[158.41,1.153,257.74],[158.82,1.11,257.86],[158.96,1.087,257.91],[159.27,.989,258.02],[159.51,.963,258.15],[159.66,.925,258.28],[159.96,.9,258.53],[160.05,.88,258.61],[160.21,.867,258.34],[160.25,.883,258.2],[160.35,.927,257.87],[160.42,.943,257.62],[160.48,.958,257.42],[160.61,.991,257.05],[160.64,.999,256.94],[160.77,1.021,256.53],[160.81,1.015,256.4],[160.92,1.011,256.07],[161,1.01,255.82],[161.07,1.013,255.62],[161.18,1.017,255.26],[161.22,1.017,255.14],[161.35,1.007,254.73],[161.39,1.016,254.61],[161.5,.986,254.27],[161.57,.973,254.03],[161.64,.967,253.82],[161.76,.972,253.46],[161.8,.972,253.34],[161.59,.993,253.11],[161.46,1.003,253.07],[161.13,1.087,252.94],[160.9,1.126,252.85],[160.68,1.149,252.78],[160.33,1.212,252.67],[160.21,1.245,252.63],[159.8,1.356,252.5],[159.68,1.379,252.45],[159.34,1.452,252.32],[159.12,1.518,252.24],[158.9,1.579,252.16],[158.55,1.633,252.05],[158.43,1.656,252.02],[158.03,1.753,251.86],[157.91,1.79,251.81],[157.56,1.871,251.7],[157.34,1.898,251.64],[157.11,1.921,251.56],[156.78,1.959,251.42],[156.65,1.947,251.38],[156.24,1.878,251.26],[156.13,1.842,251.22],[155.77,1.669,251.09],[155.56,1.666,251.02],[155.32,1.651,250.94],[154.99,1.453,250.82],[154.86,1.374,250.77],[154.46,1.274,250.62],[154.35,1.271,250.58],[153.98,1.162,250.46],[153.78,1.097,250.4],[153.7,1.089,250.64],[153.59,1.098,250.97],[153.54,1.108,251.11],[153.41,1.122,251.51],[153.37,1.119,251.62],[153.24,1.094,251.99],[153.17,1.095,252.18],[153.09,1.095,252.44],[153.01,1.092,252.76],[152.96,1.1,252.9],[152.8,1.082,253.3],[152.77,1.076,253.4],[152.65,1.08,253.78],[152.59,1.062,253.97],[152.49,1.075,254.23],[152.38,1.074,254.54],[152.34,1.07,254.69],[152.21,1.067,255.09],[152.17,1.068,255.2],[152.04,1.07,255.57],[151.97,1.06,255.75],[151.88,1.06,256.02],[151.8,1.053,256.33],[151.75,1.047,256.48],[151.63,1.039,256.88],[151.59,1.022,256.99],[151.44,1.015,257.36],[151.38,1.004,257.54],[151.29,.992,257.82],[151.19,.976,258.11],[151.14,.966,258.27],[151,.951,258.66],[150.97,.946,258.77],[150.83,.923,259.15],[150.78,.917,259.32],[150.69,.903,259.61],[150.71,.895,259.85],[150.87,.894,259.89],[151.27,.898,260],[151.38,.896,260.03],[151.77,.895,260.15],[151.93,.894,260.2],[152.23,.893,260.28],[152.52,.892,260.35],[152.69,.887,260.4],[154.02,1.19,250.95],[154.41,1.311,250.95],[153.87,1.187,251.29],[154.21,1.298,251.25],[154.68,1.381,251.3],[155.02,1.578,251.32],[153.7,1.192,251.67],[154.12,1.284,251.63],[154.53,1.353,251.59],[154.93,1.562,251.62],[155.33,1.727,251.64],[155.72,1.813,251.64],[156.13,1.902,251.57],[153.83,1.204,252.04],[154.28,1.416,251.94],[154.62,1.428,251.93],[155.07,1.656,251.97],[155.42,1.863,252.03],[155.86,1.9,251.97],[156.24,2.011,251.94],[153.69,1.179,252.39],[154.06,1.335,252.37],[154.46,1.467,252.27],[154.86,1.57,252.3],[155.25,1.821,252.39],[155.66,1.937,252.35],[156.04,2.018,252.32],[153.45,1.161,252.7],[153.9,1.266,252.72],[154.26,1.429,252.7],[154.72,1.576,252.63],[155.06,1.788,252.72],[155.51,1.976,252.71],[153.31,1.188,253.04],[153.68,1.191,253.03],[154.1,1.441,253.02],[154.49,1.611,253.02],[154.88,1.708,253.06],[155.29,2.015,253.06],[153.47,1.208,253.32],[153.83,1.321,253.37],[154.27,1.568,253.37],[154.62,1.689,253.37],[155.07,1.927,253.39],[160.73,1.168,253.37],[161.1,1.05,253.36],[153.24,1.205,253.68],[153.68,1.309,253.74],[154.05,1.499,253.67],[154.46,1.696,253.68],[160.87,1.127,253.72],[161.23,1.004,253.71],[153.02,1.201,254],[153.4,1.263,254.04],[153.84,1.433,254.11],[154.2,1.667,254.04],[152.87,1.133,254.34],[153.31,1.277,254.41],[153.67,1.411,254.47],[154.1,1.647,254.42],[152.7,1.108,254.76],[153.1,1.265,254.73],[153.52,1.369,254.76],[152.92,1.227,255.08],[153.27,1.384,255.14],[152.64,1.154,255.51],[153.04,1.289,255.46],[152.5,1.123,255.79],[152.85,1.233,255.78],[152.27,1.125,256.12],[152.67,1.193,256.16],[152.1,1.113,256.55],[152.44,1.176,256.45],[152.21,1.144,256.87],[152.06,1.106,257.22],[151.91,1.058,257.46],[152.31,1.174,257.55],[151.67,1.021,257.82],[152.12,1.106,257.87],[152.47,1.18,257.89],[151.81,1.018,258.18],[152.22,1.087,258.2],[152.62,1.129,258.25],[151.7,1,258.57],[152.05,1.051,258.61],[152.5,1.087,258.54],[152.83,1.148,258.51],[151.45,.971,258.92],[151.87,1.009,258.91],[152.26,1.04,258.95],[152.67,1.075,258.9],[151.28,.937,259.26],[151.65,.938,259.25],[152.1,.953,259.31],[152.45,.972,259.29],[152.91,.993,259.21],[151.48,.933,259.59],[151.84,.941,259.55],[152.25,.954,259.65],[152.64,.962,259.64],[153.03,.98,259.6],[152.52,.931,260],[152.87,.938,259.96]],mulch:[[174.08,.895,260.94,.04,.05],[174.51,.887,260.94,-.05,.07],[173.44,.869,261.31,.04,.04],[173.87,.891,261.31,.06,.05],[174.3,.914,261.31,.01,.02],[174.73,.894,261.31,-.07,.04],[173.66,.919,261.69,.07,.14],[174.08,.911,261.69,-.04,.03],[174.51,.91,261.69,-.03,-.04],[173.44,.936,262.06,.1,.12],[173.87,.934,262.06,-.06,-.01],[174.3,.908,262.06,-.04,.01],[173.22,.944,262.43,.12,.04],[173.66,.945,262.43,-.07,.03],[174.08,.918,262.43,-.05,-0],[174.51,.901,262.43,-.03,0],[173.01,.91,262.8,.09,.05],[173.44,.946,262.8,.05,-.03],[173.87,.947,262.8,-.09,.07],[174.3,.907,262.8,-.04,-.01],[172.79,.931,263.18,.1,.13],[173.22,.947,263.18,0,.08],[173.66,.961,263.18,.03,.01],[174.08,.945,263.18,-.08,.07],[172.58,.919,263.55,.16,-.02],[173.01,.967,263.55,-0,-.05],[173.44,.956,263.55,.02,-.01],[173.87,.965,263.55,-.06,-.05],[172.79,.931,263.92,.04,-.01],[173.22,.943,263.92,.07,.04],[173.66,.966,263.92,-.03,0],[174.08,.929,263.92,-.09,.02],[172.58,.924,264.29,.11,0],[173.01,.959,264.29,.07,.03],[173.44,.978,264.29,-.04,-.05],[173.87,.941,264.29,-.09,-.08],[172.36,.894,264.67,.12,.01],[172.79,.941,264.67,.07,-.05],[173.22,.951,264.67,-.03,-.04],[173.66,.916,264.67,-.08,-.06],[172.15,.887,265.04,.12,.05],[172.58,.929,265.04,.02,.01],[173.01,.925,265.04,.07,-.05],[173.44,.942,265.04,-.06,.05],[171.94,.862,265.41,.14,-.01],[172.36,.925,265.41,.07,.01],[172.79,.909,265.41,-.03,.04],[173.22,.938,265.41,.07,-.02],[173.66,.926,265.41,-.09,-.04],[171.72,.841,265.78,.09,0],[172.15,.888,265.78,.15,-.02],[172.58,.951,265.78,.04,-.01],[173.01,.931,265.78,-.05,.04],[173.44,.909,265.78,-.05,-.08],[171.94,.857,266.16,.1,-.02],[172.36,.911,266.16,.09,-.04],[172.79,.929,266.16,.01,-.03],[173.22,.908,266.16,-.08,-.02],[171.72,.827,266.53,.03,-.02],[172.15,.863,266.53,.13,-.06],[172.58,.918,266.53,.08,0],[173.01,.907,266.53,-.07,-.06],[171.94,.837,266.9,.03,.02],[172.36,.874,266.9,.15,-.06],[172.79,.919,266.9,-.03,-.04],[171.72,.837,267.27,.02,.01],[172.15,.847,267.27,.03,0],[172.58,.87,267.27,.1,-.06],[154.12,1.217,250.62,.33,.04],[153.91,1.15,250.99,.29,.13],[154.34,1.315,250.99,.23,.08],[154.77,1.369,250.99,.35,.19],[153.69,1.172,251.37,.18,.11],[154.12,1.268,251.37,.27,.07],[154.56,1.361,251.37,.26,-.01],[154.98,1.559,251.37,.6,.11],[155.41,1.746,251.37,.12,.06],[155.84,1.791,251.37,.25,.27],[153.48,1.142,251.74,.2,-.04],[153.91,1.227,251.74,.3,.01],[154.34,1.361,251.74,.17,.24],[154.77,1.478,251.74,.5,.02],[155.2,1.711,251.74,.4,.07],[155.63,1.827,251.74,.2,.22],[156.06,1.913,251.74,.25,.18],[156.49,1.988,251.74,.09,.28],[156.92,1.978,251.74,-.15,.12],[153.69,1.151,252.11,.33,-0],[154.12,1.369,252.11,.43,.05],[154.56,1.457,252.11,.08,.14],[154.98,1.608,252.11,.61,.13],[155.41,1.88,252.11,.39,.16],[155.84,1.921,252.11,.19,.19],[156.28,2.064,252.11,.29,.2],[156.71,2.073,252.11,-.21,.12],[157.13,1.983,252.11,-.16,0],[157.56,1.938,252.11,-.22,.06],[158,1.779,252.11,-.36,.12],[153.48,1.153,252.48,.19,.08],[153.91,1.261,252.48,.35,.02],[154.34,1.428,252.48,.33,.04],[154.77,1.573,252.48,.45,.2],[155.2,1.799,252.48,.46,.15],[155.63,1.952,252.48,.27,.16],[156.06,2.055,252.48,.24,.17],[156.49,2.12,252.48,.02,-.01],[156.92,2.049,252.48,-.33,.02],[157.35,1.931,252.48,-.09,-.07],[157.78,1.921,252.48,-.22,-.04],[158.21,1.757,252.48,-.34,.08],[158.64,1.645,252.48,-.21,.07],[159.07,1.536,252.48,-.31,-.01],[153.26,1.169,252.86,.13,.14],[153.69,1.2,252.86,.27,-.03],[154.12,1.436,252.86,.53,.23],[154.56,1.575,252.86,.21,.27],[154.98,1.746,252.86,.66,.15],[155.41,1.989,252.86,.31,.37],[155.84,2.056,252.86,.17,.19],[156.28,2.11,252.86,.02,.04],[156.71,2.094,252.86,-.18,-.17],[157.13,1.958,252.86,-.3,-.05],[157.56,1.898,252.86,-.17,-.13],[158,1.771,252.86,-.29,-.25],[158.43,1.682,252.86,-.1,-.1],[158.85,1.609,252.86,-.34,.01],[159.28,1.458,252.86,-.26,-.02],[159.72,1.426,252.86,-.08,.22],[160.15,1.28,252.86,-.44,.08],[160.57,1.161,252.86,-.13,.01],[153.05,1.143,253.23,.23,.01],[153.48,1.202,253.23,.07,.07],[153.91,1.335,253.23,.61,.17],[154.34,1.606,253.23,.37,.05],[154.77,1.713,253.23,.42,.34],[155.2,1.982,253.23,.63,.22],[155.63,2.115,253.23,.08,.16],[156.06,2.127,253.23,-.02,.02],[156.49,2.11,253.23,-.12,0],[156.92,2.012,253.23,-.31,-0],[157.35,1.878,253.23,-.21,-.16],[157.78,1.794,253.23,-.28,-.04],[158.21,1.646,253.23,-.18,-.08],[158.64,1.633,253.23,-.13,-.24],[159.07,1.514,253.23,-.29,-.04],[159.5,1.475,253.23,.06,.06],[159.93,1.407,253.23,-.46,-.08],[160.36,1.218,253.23,-.25,.12],[160.79,1.161,253.23,-.21,-.01],[161.22,1.036,253.23,-.21,-.12],[152.84,1.103,253.6,.23,.09],[153.26,1.2,253.6,.2,.09],[153.69,1.32,253.6,.36,.09],[154.12,1.525,253.6,.53,.18],[154.56,1.715,253.6,.47,.19],[154.98,1.943,253.6,.52,.18],[155.41,2.11,253.6,.21,.12],[155.84,2.133,253.6,-.05,-.04],[156.28,2.114,253.6,-.05,-.05],[156.71,2.093,253.6,-.23,-.05],[157.13,1.905,253.6,-.4,-.07],[157.56,1.799,253.6,-.14,-.1],[158,1.713,253.6,-.33,-.11],[158.43,1.594,253.6,-.14,-.08],[158.85,1.544,253.6,-.15,-.06],[159.28,1.488,253.6,-.08,-.04],[159.72,1.412,253.6,-.28,-.11],[160.15,1.308,253.6,-.22,.06],[160.57,1.206,253.6,-.28,.07],[161,1.067,253.6,-.3,.05],[161.44,.991,253.6,-.07,-.05],[153.05,1.204,253.97,.23,.06],[153.48,1.265,253.97,.17,.11],[153.91,1.459,253.97,.68,.16],[154.34,1.735,253.97,.4,.17],[154.77,1.857,253.97,.45,.1],[155.2,2.082,253.97,.46,.09],[155.63,2.14,253.97,-.14,.03],[156.06,2.1,253.97,-.05,-.12],[156.49,2.077,253.97,-.13,-.1],[156.92,1.962,253.97,-.32,-.1],[157.35,1.826,253.97,-.3,-.15],[157.78,1.704,253.97,-.27,-.11],[158.21,1.592,253.97,-.14,-.07],[158.64,1.577,253.97,-.13,-.06],[159.07,1.478,253.97,-.18,-.04],[159.5,1.435,253.97,-.1,-.05],[159.93,1.365,253.97,-.19,-.01],[160.36,1.281,253.97,-.19,.05],[160.79,1.193,253.97,-.29,.14],[161.22,1.042,253.97,-.34,.05],[152.84,1.121,254.35,.22,0],[153.26,1.265,254.35,.28,.05],[153.69,1.392,254.35,.46,.22],[154.12,1.658,254.35,.55,.08],[154.56,1.843,254.35,.4,.14],[154.98,2.013,254.35,.42,.08],[155.41,2.147,254.35,.15,-.1],[155.84,2.126,254.35,-.24,.03],[156.28,2.029,254.35,-.1,-.19],[156.71,2.012,254.35,-.23,-.09],[157.13,1.8,254.35,-.49,-.19],[157.56,1.717,254.35,-.02,-.15],[158,1.64,254.35,-.31,.05],[158.43,1.534,254.35,-.13,-.13],[158.85,1.513,254.35,-.09,-.07],[159.28,1.459,254.35,-.1,.03],[159.72,1.401,254.35,-.23,-.01],[160.15,1.303,254.35,-.11,-.05],[160.57,1.286,254.35,-.16,.02],[161,1.118,254.35,-.46,-.03],[152.62,1.1,254.72,.19,0],[153.05,1.245,254.72,.37,.17],[153.48,1.361,254.72,.27,.13],[153.91,1.56,254.72,.63,.11],[154.34,1.814,254.72,.39,.2],[154.77,1.898,254.72,.29,-.09],[155.2,2.085,254.72,.31,-.09],[155.63,2.151,254.72,-.07,-.18],[156.06,2.025,254.72,-.32,-.15],[156.49,1.951,254.72,-.1,-.24],[156.92,1.865,254.72,-.43,-.31],[157.35,1.679,254.72,-.15,-.01],[157.78,1.657,254.72,-.16,-.24],[158.21,1.541,254.72,-.25,-.22],[158.64,1.492,254.72,-.06,-.06],[159.07,1.446,254.72,-.11,-.13],[159.5,1.417,254.72,-.11,-.17],[159.93,1.319,254.72,-.24,-.06],[160.36,1.269,254.72,-.09,-.1],[160.79,1.199,254.72,-.33,-.13],[161.22,1.021,254.72,-.23,-0],[152.41,1.083,255.09,.12,.05],[152.84,1.193,255.09,.37,-0],[153.26,1.377,255.09,.31,.12],[153.69,1.462,255.09,.44,.23],[154.12,1.756,255.09,.6,.07],[154.56,1.878,255.09,.1,.07],[154.98,1.953,255.09,.33,-.06],[155.41,2.114,255.09,.1,-.11],[155.84,2.039,255.09,-.3,-.15],[156.28,1.9,255.09,-.21,-.2],[156.71,1.805,255.09,-.28,-.12],[157.13,1.675,255.09,-.23,-.16],[157.56,1.623,255.09,-.14,-.18],[158,1.527,255.09,-.22,-.12],[158.43,1.48,255.09,-.06,-.05],[158.85,1.439,255.09,-.12,-.07],[159.28,1.397,255.09,-.1,-.02],[159.72,1.343,255.09,-.15,-.06],[160.15,1.267,255.09,-.17,-.03],[160.57,1.198,255.09,-.18,-.03],[161,1.087,255.09,-.31,-.07],[152.62,1.155,255.46,.13,.03],[153.05,1.296,255.46,.55,.15],[153.48,1.495,255.46,.36,.07],[153.91,1.646,255.46,.43,.04],[154.34,1.846,255.46,.32,-.03],[154.77,1.932,255.46,.16,-.08],[155.2,2.013,255.46,.23,-.17],[155.63,2.061,255.46,-.2,-.15],[156.06,1.885,255.46,-.33,-.08],[156.49,1.819,255.46,-.04,-.19],[156.92,1.714,255.46,-.45,-.12],[157.35,1.571,255.46,-.14,-.13],[157.78,1.541,255.46,-.11,-.13],[158.21,1.484,255.46,-.12,-.11],[158.64,1.438,255.46,-.1,-.05],[159.07,1.399,255.46,-.06,-.11],[159.5,1.366,255.46,-.14,-.02],[159.93,1.292,255.46,-.17,-.03],[160.36,1.225,255.46,-.17,-.09],[160.79,1.122,255.46,-.31,-.13],[152.41,1.119,255.84,.05,.02],[152.84,1.231,255.84,.53,.12],[153.26,1.441,255.84,.23,.04],[153.69,1.496,255.84,.32,-.19],[154.12,1.713,255.84,.58,-.08],[154.56,1.844,255.84,.03,-.11],[154.98,1.888,255.84,.19,-.2],[155.41,1.969,255.84,.09,-.24],[155.84,1.959,255.84,-.18,-.15],[156.28,1.81,255.84,-.35,-.08],[156.71,1.709,255.84,-.19,-.21],[157.13,1.607,255.84,-.23,-.05],[157.56,1.519,255.84,-.17,-.09],[158,1.444,255.84,-.18,-.13],[158.43,1.416,255.84,.03,-.09],[158.85,1.389,255.84,-.19,-.09],[159.28,1.312,255.84,-.03,-.17],[159.72,1.331,255.84,-.11,-.06],[160.15,1.229,255.84,-.24,-.08],[160.57,1.122,255.84,-.26,-.13],[152.19,1.126,256.21,.13,.03],[152.62,1.186,256.21,.28,.2],[153.05,1.374,256.21,.44,-.01],[153.48,1.494,256.21,.14,.11],[153.91,1.59,256.21,.43,.03],[154.34,1.752,256.21,.23,-.22],[154.77,1.804,256.21,.09,-.07],[155.2,1.874,256.21,.13,-.14],[155.63,1.891,256.21,-.07,-.21],[156.06,1.785,256.21,-.33,-.33],[156.49,1.69,256.21,-.11,-.11],[156.92,1.629,256.21,-.24,-.08],[157.35,1.512,256.21,-.2,-.13],[157.78,1.457,256.21,-.15,-.05],[158.21,1.408,256.21,-.02,.05],[158.64,1.397,256.21,-.11,-.09],[159.07,1.316,256.21,-.17,-.02],[159.5,1.272,256.21,-.04,-.08],[159.93,1.24,256.21,-.2,-.14],[160.36,1.137,256.21,-.24,-.11],[151.97,1.09,256.58,.18,.02],[152.41,1.175,256.58,.25,.08],[152.84,1.304,256.58,.33,.08],[153.26,1.452,256.58,.29,.02],[153.69,1.532,256.58,.19,-.09],[154.12,1.649,256.58,.28,-.03],[154.56,1.751,256.58,.16,-.1],[154.98,1.799,256.58,.05,-.18],[155.41,1.796,256.58,-.01,-.28],[155.84,1.77,256.58,-.24,-.19],[156.28,1.676,256.58,-.05,-.03],[156.71,1.645,256.58,-.21,-.19],[157.13,1.509,256.58,-.23,-.18],[157.56,1.462,256.58,-.1,-.04],[158,1.411,256.58,-.08,-.08],[158.43,1.387,256.58,-.11,-.14],[158.85,1.328,256.58,-.12,-.11],[159.28,1.279,256.58,-.12,-.07],[159.72,1.222,256.58,-.14,-.11],[160.15,1.14,256.58,-.23,-.14],[160.57,1.048,256.58,-.18,-.1],[151.76,1.056,256.95,.18,-.04],[152.19,1.143,256.95,.22,.03],[152.62,1.244,256.95,.29,.01],[153.05,1.388,256.95,.28,-.05],[153.48,1.457,256.95,.14,-.1],[153.91,1.562,256.95,.31,-.18],[154.34,1.666,256.95,.1,-.31],[154.77,1.682,256.95,.05,-.39],[155.2,1.689,256.95,-.02,-.3],[155.63,1.683,256.95,-.01,-.33],[156.06,1.644,256.95,-.17,-.36],[156.49,1.613,256.95,-.12,-.32],[156.92,1.492,256.95,-.24,-.19],[157.35,1.444,256.95,-.06,-.26],[157.78,1.396,256.95,-.15,-.22],[158.21,1.342,256.95,-.11,-.21],[158.64,1.292,256.95,-.11,-.21],[159.07,1.253,256.95,-.08,-.24],[159.5,1.215,256.95,-.11,-.2],[159.93,1.136,256.95,-.24,-.16],[160.36,1.043,256.95,-.17,-.13],[151.97,1.079,257.33,.25,-.01],[152.41,1.205,257.33,.24,-0],[152.84,1.296,257.33,.24,-.04],[153.26,1.395,257.33,.18,-.06],[153.69,1.455,257.33,.12,-.09],[154.12,1.518,257.33,.06,-.22],[154.56,1.499,257.33,.05,-.26],[154.98,1.557,257.33,.09,-.26],[155.41,1.558,257.33,-.05,-.35],[155.84,1.503,257.33,-.2,-.36],[156.28,1.423,257.33,-.01,-.34],[156.71,1.488,257.33,-.05,-.26],[157.13,1.352,257.33,-.28,-.14],[157.56,1.299,257.33,-.05,-.2],[158,1.269,257.33,-.07,-.16],[158.43,1.238,257.33,-.11,-.21],[158.85,1.175,257.33,-.14,-.18],[159.28,1.126,257.33,-.1,-.22],[159.72,1.081,257.33,-.11,-.16],[160.15,1.02,257.33,-.16,-.13],[151.76,1.034,257.7,.15,0],[152.19,1.135,257.7,.26,-.06],[152.62,1.23,257.7,.23,-.1],[153.05,1.338,257.7,.25,-.08],[153.48,1.395,257.7,.05,-.09],[153.91,1.439,257.7,.14,-.14],[154.34,1.478,257.7,.03,-.14],[154.77,1.494,257.7,-0,-.15],[155.2,1.43,257.7,-.15,-.38],[155.63,1.416,257.7,-.04,-.35],[156.06,1.375,257.7,-.15,-.26],[156.49,1.36,257.7,.08,-.25],[158.64,1.152,257.7,-.08,-.15],[159.07,1.103,257.7,-.15,-.16],[159.5,1.066,257.7,.06,-.18],[159.93,1.052,257.7,-.22,-.01],[151.54,.993,258.07,.08,-.04],[151.97,1.057,258.07,.18,-.08],[152.41,1.143,258.07,.17,-.15],[152.84,1.205,258.07,.21,-.26],[153.26,1.311,258.07,.16,-.33],[153.69,1.323,258.07,0,-.33],[154.12,1.347,258.07,0,-.54],[154.56,1.33,258.07,0,-.63],[159.72,1.001,258.07,-.04,-.37],[160.15,.938,258.07,-.2,-.24],[151.33,.972,258.44,.05,-0],[151.76,.998,258.44,.12,.03],[152.19,1.074,258.44,.13,-0],[152.62,1.108,258.44,.14,-.11],[153.05,1.2,258.44,.19,0],[153.48,1.243,258.44,-.01,-.13],[153.91,1.204,258.44,-.09,-.17],[154.34,1.18,258.44,-0,-.22],[151.12,.957,258.81,.07,-.05],[151.54,.981,258.81,.09,-.06],[151.97,1.041,258.81,.13,-.08],[152.41,1.068,258.81,.02,-.12],[152.84,1.138,258.81,.31,-.22],[153.26,1.235,258.81,.03,-.28],[153.69,1.2,258.81,-.11,-.25],[151.33,.945,259.19,.03,-.06],[151.76,.947,259.19,.06,-.11],[152.19,.985,259.19,.05,-.17],[152.62,.995,259.19,.01,-.16],[153.05,1.019,259.19,.09,-.33],[153.48,1.051,259.19,.03,-.4],[151.12,.917,259.56,.04,-.05],[151.54,.933,259.56,.03,-.03],[151.97,.946,259.56,.04,-.01],[152.41,.958,259.56,.02,-.03],[152.84,.972,259.56,.04,-.04],[153.26,.983,259.56,-0,-.03],[151.76,.918,259.93,.04,-.1],[152.19,.93,259.93,.02,-.1],[152.62,.937,259.93,.01,-.1],[153.05,.942,259.93,-0,-.16],[152.84,.897,260.3,-.01,-.08]],windows:[[264.01,4.653,274.67,.36,.29,0],[264.24,4.653,274.57,.36,.32,5],[264.47,4.653,274.46,.36,.24,0],[264.7,4.653,274.36,.36,.33,4],[266.75,4.653,273.44,.36,.28,0],[266.98,4.653,273.34,.36,.26,5],[267.21,4.653,273.24,.36,.34,0],[267.44,4.653,273.13,.36,.25,4],[269.48,4.653,272.22,.36,.31,0],[269.72,4.653,272.11,.36,.31,5],[269.95,4.653,272.01,.36,.24,0],[270.18,4.653,271.91,.36,.34,4],[272.22,4.653,270.99,.36,.26,0],[272.45,4.653,270.89,.36,.28,5],[272.69,4.653,270.78,.36,.33,0],[272.92,4.653,270.68,.36,.24,4],[274.96,4.653,269.76,.36,.32,0],[275.19,4.653,269.66,.36,.29,5],[275.42,4.653,269.56,.36,.25,0],[275.65,4.653,269.45,.36,.34,4],[277.7,4.653,268.54,.36,.25,0],[277.93,4.653,268.43,.36,.3,5],[278.16,4.653,268.33,.36,.32,0],[278.39,4.653,268.23,.36,.24,4]]},ku={_note:`2.4d-d: tools/geo/spot_plants.py; [x, y of the foot, z, width m, height m, look]`,stage:[[357.545,5.21,550.993,.495,.287,4],[357.438,5.21,551.344,.419,.346,4],[357.84,5.21,551.333,.505,.375,4],[358.552,6.21,551.885,.495,.287,4],[358.95,6.21,551.856,.436,.344,4],[358.446,6.21,552.235,.419,.346,4],[358.847,6.21,552.224,.505,.375,4],[359.249,6.21,552.187,.415,.284,4],[358.925,6.21,552.583,.45,.284,4],[359.326,6.21,552.559,.484,.354,4],[360.046,7.01,553.089,.495,.287,4],[360.444,7.01,553.06,.436,.344,4],[359.94,7.01,553.439,.419,.346,4],[360.342,7.01,553.428,.505,.375,4],[360.743,7.01,553.39,.415,.284,4],[360.419,7.01,553.787,.45,.284,4],[360.82,7.01,553.763,.484,.354,4],[361.22,7.01,553.719,.425,.369,4],[360.729,7.01,554.129,.488,.368,4],[361.127,7.01,554.095,.445,.282,4],[361.524,7.01,554.049,.46,.361,4],[361.268,7.01,554.465,.506,.363,4],[361.671,7.01,554.424,.417,.361,4],[361.459,7.01,554.798,.492,.283,4],[361.856,7.01,554.753,.419,.369,4],[362.253,7.01,554.715,.505,.354,4],[362.135,7.01,555.128,.455,.352,4],[362.536,7.01,555.083,.45,.284,4],[362.218,7.01,555.457,.422,.377,4],[362.618,7.01,555.416,.488,.344,4],[364.676,8.37,556.268,.919,.695,0],[364.513,8.37,556.887,.811,.524,0],[365.175,8.37,556.812,.98,.65,0],[363.979,8.37,557.541,.881,.523,0],[364.64,8.37,557.502,.946,.653,0],[365.302,8.37,557.43,.832,.682,0],[365.963,8.37,557.361,.984,.521,0],[363.178,8.37,558.068,.987,.523,0],[363.834,8.37,558.113,.825,.656,0],[364.491,8.37,558.105,.955,.679,0],[365.147,8.37,558.049,.871,.521,0],[365.803,8.37,557.973,.9,.666,0],[366.459,8.37,557.917,.928,.669,0],[362.72,8.37,558.526,.929,.522,0],[363.385,8.37,558.6,.846,.659,0],[364.05,8.37,558.666,.974,.676,0],[364.715,8.37,558.691,.813,.521,0],[365.38,8.37,558.661,.99,.669,0],[366.045,8.37,558.592,.816,.666,0],[363.731,8.37,559.204,.92,.521,0],[364.386,8.37,559.257,.909,.672,0],[365.041,8.37,559.259,.862,.663,0],[365.696,8.37,559.21,.962,.521,0],[364.156,8.37,559.734,.811,.675,0],[364.82,8.37,559.805,.98,.66,0],[364.97,8.37,560.399,.983,.687,0]],upper:[[434.709,5.606,488.829,.84,.72,0],[434.759,5.866,488.829,1.1,.86,0],[434.85,5.116,488.925,.36,.2,2],[434.556,5.116,488.903,.36,.2,2],[434.722,5.116,488.66,.36,.2,2],[432.38,5.453,489.984,.84,.72,0],[432.407,5.713,490.026,1.05,.92,0],[432.375,4.963,490.154,.36,.2,2],[432.235,4.963,489.895,.36,.2,2],[432.529,4.963,489.903,.36,.2,2],[430.05,5.297,491.138,.84,.72,0],[430.029,5.557,491.184,1.1,.98,0],[429.904,4.807,491.226,.36,.2,2],[430.047,4.807,490.968,.36,.2,2],[430.199,4.807,491.22,.36,.2,2],[427.72,5.18,492.292,.84,.72,0],[427.671,5.44,492.299,1.05,.86,0],[427.568,4.69,492.217,.36,.2,2],[427.862,4.69,492.198,.36,.2,2],[427.732,4.69,492.462,.36,.2,2],[402.3,8.86,543.56,.66,.5,1],[402.836,8.86,543.602,.702,.54,1],[402.34,8.86,544.094,.662,.547,1],[402.779,8.86,544.049,.619,.459,1],[402.29,8.86,544.504,.656,.469,1],[402.769,8.86,544.522,.7,.486,1],[402.263,8.86,545.079,.666,.472,1],[402.829,8.86,545.1,.622,.55,1],[402.32,8.86,545.558,.652,.548,1],[402.823,8.86,545.512,.697,.482,1],[402.332,8.86,546,.67,.496,1],[402.765,8.86,546.04,.624,.462,1],[402.272,8.86,546.587,.648,.574,2],[402.786,8.86,546.579,.694,.663,2],[404.2,8.37,547.5,1.02,.9,5],[404.286,8.82,547.444,1.08,.95,5],[404.113,9.32,547.402,1.14,.95,5],[404.202,9.84,547.469,1.1,.95,5],[404.285,10.4,547.493,.98,.95,5],[405.184,8.37,547.477,1.02,.9,5],[405.104,8.82,547.405,1.08,.95,5],[405.012,9.32,547.435,1.14,.95,5],[405.185,9.84,547.499,1.1,.95,5],[405.102,10.4,547.453,.98,1.07,5],[404.2,8.37,553.4,1.02,.9,5],[404.286,8.82,553.344,1.08,.95,5],[404.113,9.32,553.302,1.14,.95,5],[404.202,9.84,553.369,1.1,.95,5],[404.285,10.4,553.393,.98,.95,5],[405.184,8.37,553.377,1.02,.9,5],[405.104,8.82,553.305,1.08,.95,5],[405.012,9.32,553.335,1.14,.95,5],[405.185,9.84,553.399,1.1,.95,5],[405.102,10.4,553.353,.98,1.07,5],[408.868,9.68,501.913,.95,1.6,3],[408.525,9.68,501.84,.85,1.35,3],[408.928,9.68,501.914,.5,.3,1],[408.603,9.68,502.01,.5,.34,1],[408.507,9.68,501.684,.5,.3,1],[408.832,9.68,501.588,.5,.34,1],[406.5,9.68,501.411,.95,1.55,3],[406.534,9.68,501.572,.5,.3,1],[406.277,9.68,501.35,.5,.34,1],[406.499,9.68,501.093,.5,.3,1],[406.756,9.68,501.315,.5,.34,1],[425.23,6.304,493.115,.8,.62,0],[425.23,6.564,493.115,1.02,.66,0],[425.339,4.587,493.609,.8,.78,2],[417.254,6.288,493.591,.8,.62,0],[417.254,6.548,493.591,1.02,.66,0],[417.284,4.567,494.09,.8,.78,2]]},Au=21.54*Math.PI/180,ju=[180.53,204.36],Mu=[.978148*Math.cos(Au)+.207912*Math.sin(Au),.207912*Math.cos(Au)-.978148*Math.sin(Au)],Nu=[.207912*Math.cos(Au)-.978148*Math.sin(Au),-.978148*Math.cos(Au)-.207912*Math.sin(Au)],Pu=[[-141,1.23],[-105,1.22],[-60,1.32],[-13,1.27],[13,1.27],[40,1.35],[75,1.41]],Fu=e=>{for(let t=1;t<Pu.length;t++){let n=Pu[t-1],r=Pu[t];if(e<=r[0])return n[1]+(r[1]-n[1])*Math.max(0,e-n[0])/(r[0]-n[0])}return Pu[Pu.length-1][1]},Iu=[159.57,234.43,.914655,-.404235,.404235,.914655],Lu=[172.06,228.91,.931546,.363622,-.363622,.931546],Ru=e=>1.23-.006*e;function zu(){let e=4177,t=()=>(e=e*16807%2147483647)/2147483647,n=[],r=(e,r,i,a,o,s,c=t()*6.283)=>n.push([e,r,i,c,a/1.2,o/.763,s]);for(let[e,n]of[[24,70],[-138,-23]]){let i=Math.round((n-e)/4.4);for(let a=0;a<=i;a++){let o=e+(n-e)*a/i+(t()-.5)*2.4,s=o*Math.PI/180,c=6.5+(t()-.5)*.22,l=Math.min(1,.75+(Math.abs(o)-23)/90);r(ju[0]+c*(Nu[0]*Math.sin(s)+Mu[0]*Math.cos(s)),Fu(o)-.06,ju[1]+c*(Nu[1]*Math.sin(s)+Mu[1]*Math.cos(s)),(.46+.18*t())*l,(.23+.1*t())*l,.06+.16*t())}}let i=(e,t,n)=>[e[0]+e[2]*t+e[4]*n,e[1]+e[3]*t+e[5]*n];for(let[e,n,a,o]of[[Iu,1.5,4.32,0],[Iu,5.82,8.64,0],[Iu,10.1,12.95,0],[Lu,1.2,4.02,13.6]])for(let[s,c]of[[.64,0],[.47,.5],[.3,0]])for(let l=0;l<=12-!!c;l++){let u=n+.2+(a-n-.4)*(l+c)/12,[d,f]=i(e,u,s);r(d,Ru(o||u)-.07,f,.42,.42+.03*t(),.62+.1*t())}for(let[e,t]of[[.86,1],[5.07,0],[9.37,2]]){let[a,o]=i(Iu,e,.5),s=Ru(e)-.05;n.push([a,s+.12,o,.7+2.1*t,1.45,.94,.66,`spiral`,.62,.72,.6]);for(let e of[.4,2.5])r(a,s-.03,o,.56,.36,.67,e)}{let[e,t]=i(Iu,.3,.45);r(e,Ru(.3)-.06,t,.32,.36,.66)}return n}var Bu=e=>()=>(e=e*16807%2147483647)/2147483647,Vu=[null,.62,.3,1.1];function Hu(e,t,n=[],r=2.13){let i=Bu(77),a=Math.cos(t),o=Math.sin(t),s=[],c=.222,l=(t,n,r,c,l,u,...d)=>{s.push([e[0]+t*a+r*o,e[1]+n,e[2]-t*o+r*a,i()*6.283,c,l,u,...d])},u=[[-1.18,.1,.6,.72],[-.6,.6,.48,.52],[-1.62,-.28,.54,.62],[-.86,-.34,.62,.78],[-.28,.84,.4,.42],[-1.3,-.8,.52,.66]];for(let e=-11;e<=11;e++)for(let t=-11;t<=11;t++){let a=(t+(e&1)/2)*c+(i()-.5)*.09,o=e*c*.87+(i()-.5)*.09,s=.88+.36*i(),d=s*(.86+.36*i()),f=i();Math.hypot(a,o)>r-.21||n.some(([e,t,n])=>Math.hypot(a-e,o-t)<n)||u.some(([e,t,n])=>Math.hypot(a-e,o-t)<n*.5)||l(a,-.012,o,s,d,f,`grass`)}for(let e=0;e<62;e++){let t=e/62*6.283+(i()-.5)*.03,n=r-.13+i()*.06,a=.9+.3*i();l(Math.cos(t)*n,-.012,Math.sin(t)*n,a,a*(.86+.3*i()),i(),`grass`)}for(let[e,t,n,r]of u)l(e,-.03,t,n,r,.2+.35*i(),...Vu);return l(.02,-.03,-1.12,.66,.95,.12),l(-.45,-.03,-1.4,.58,.8,.2),l(.5,-.03,-1.45,.55,.72,.16),s}var Uu=[[-1.45,.72,.3],[-.85,1.12,.33],[-.4,.32,.3],[.05,1.38,.28],[.72,.88,.3],[1.42,1.02,.3],[.45,-.35,.32],[1.05,-.35,.3]],Wu=[145.06,1.545,258.78],Gu=Math.atan2(.75,.66),Ku=[[125.24,.86,257.26,.4,1.02,1,.69],[113.19,.83,252.92,2.7,.97,.98,.65],[101.06,.78,248.23,4.6,1,.95,.72]],qu=[[36.04,.59,217.32],[46.29,.6,221.81],[56.45,.53,226.41],[66.68,.5,231.35]],Ju=[82.95,.62,221,1.9,.8,.78,.7],Yu=[[10.15,18.3,-.95,1.4,1,1.4],[22.15,25.55,-.95,1.45,1,1.4],[29.3,31,-.75,1.45,1,1.4],[31,36.9,-.75,.35,1.4,1.4]];function Xu(){let e=Bu(5021),t=[];return Yu.forEach(([n,r,i,a,o],s)=>{let c=s===3,l=c?.42:.56,u=n+(c?.2:.74),d=r-.74,f=i+.72,p=a-.72,m=Math.max(2,Math.round((d-u)/l)+1),h=Math.max(1,Math.round((p-f)/.5)+1);for(let n=0;n<m;n++)for(let r=0;r<h;r++){let i=u+(d-u)*n/(m-1)+(c?0:(e()-.5)*.12),a=h===1?(f+p)/2:f+(p-f)*r/(h-1)+(c?0:(e()-.5)*.1),s=e(),l=(e,n,r,s)=>t.push([87.24+.36764*i-.92997*a,.765+o-.34+e,235.33-.92997*i-.36764*a,n,r,s]);c?(l(0,.4,.42,0),l(.3,.86,.46,0),i>33.7&&l(.52,.86,.58,0)):l(0,.74+.14*e(),.44+.2*e(),s>.86?4:s>.5?5:0)}}),t}var Zu=[.52,.62,.56],Qu=[[161.96,1.8,237.6,.46,1.03],[178.53,1.825,229.37,.46,1.03],[180.36,1.855,224.72,.46,1.03],[106.94,2.385,336.69,.55,1.03],[95.37,2.385,366.84,.55,1.03]],$u=[[147.3,48.395],[148.28,50.515]].flatMap(([e,t])=>[-.76,0,.76].map((n,r)=>[e+.421*n,.29,t+.907*n,.42,.95+.05*r])),ed=(e,t)=>Math.abs(Math.sin(e*12.9898+t*78.233)*43758.5453)%1*6.283,td=[[1.2,.763,.18],[1.2,.763,.3,null,1.15,1.2,4.2],[1.2,.763,.22,null,1.05,.22,.9],[1.62,.86,.4,`fern`,1.9,1.75,.62],[1.2,.763,.34,null,1.15,1.2,1.3],[1.2,.763,.12,null,.95,1.08,.8],[.46,.2,.35,`grass`,1.15,1.2,.8],[.46,.2,.35,`grass`,2.4,.4,.9],[1.4,.8,.79],[1.2,.763,.2,null,1.06,.21,.55],[1.2,.763,.2,null,2.4,.07,6]],nd=([e,t,n,r,i,a])=>{let[o,s,c,...l]=td[a];return[e,t,n,ed(e,n),r/o,i/s,c+.1*(ed(n,e)/6.283),...l]},rd=[.86,.58,.42],id=(e,t)=>[.91679*(e+120.311)+.39936*(t+119.845),-.39936*(e+120.311)+.91679*(t+119.845)],ad=[[5.15,5.6,.52,.62],[5.72,5.78,.4,.5],[4.72,5.92,.34,.44],[8.55,6.12,.52,.6],[7.98,6.32,.4,.5],[9.02,6.42,.34,.42]],od=[[4.3,5.62,.5,.34,1],[4.66,5.44,.46,.3,1],[3.86,5.5,.42,.32,0],[3.84,5.9,.46,.34,0],[4.2,6.02,.36,.26,0],[9.42,6.1,.5,.34,1],[9.1,5.94,.44,.3,1],[9.84,5.98,.42,.32,0],[9.82,6.4,.44,.32,0]];function sd(){let e=[];for(let[t,n,r,i]of ad)for(let a=0;a<5;a++){let o=a*1.2566+t,s=a?.34*r:0,[c,l]=id(t+s*Math.cos(o),n+s*Math.sin(o));e.push([c,.45999999999999996,l,o*1.7,(a?1.45:1.75)*r/.2/1.45,(a?.82:1)*i/.205,.35+.1*a,`grass`,1.25,1.12,.9])}for(let[t,n,r,i,a]of od){let[o,s]=id(t,n);e.push([o,.45999999999999996,s,ed(o,s),r/1.2,i/.763,.3,...a?Vu:[null,1,1.5,.75]])}return e}function cd(){let e=Bu(3911),t=Math.cos(.4),n=Math.sin(.4),r=[],i=(e,i,a,o,s=0)=>r.push([208+e*t+i*n,.53,-24-e*n+i*t,a,o,s]);for(let t=-3;t<=4;t++)for(let n=-9;n<=9;n++){let r=(n+(t&1)/2)*.44+(e()-.5)*.12,a=t*.37+.02+(e()-.5)*.1,o=e(),s=e();if(!((r/3.6)**2+(a/1.46)**2>1||Math.abs(a+.02)<.2)){if(a>0)i(r,a,.62+.1*o,.33+.09*s);else if((n+2*t)%3){let e=Math.min(1,Math.abs(r)/3);i(r,a,.8+.22*o,.62+.55*e*e+.18*s)}}}return r}function ld(){let e=Bu(3912),t=[];for(let n of[-.42,.36])for(let r=0;r<6;r++){let i=(r-2.5)*.56+(e()-.5)*.08;t.push([179.152+.97522*i-.2211*n,.361,-41.306+.2211*i+.97522*n,.76+.12*e(),.52+.14*e(),r%3?0:5])}return t}function ud(){return[...ku.upper.map(([e,t,n,r,i,a])=>a===2&&e>410?i<=.3?[e,t,n,1.45*r,1.6*i,7]:[e,t,n,1.25*r,i,7]:[e,t,n,r,i,a]),...ku.stage.map(([e,t,n,r,i,a],o)=>a===4&&o%2?[e,t+.03,n,r,i,8]:[e,t,n,r,i,a])]}function dd(){let e=Math.cos(.4),t=Math.sin(.4);return[[-1.9,-.8,4.95,.42],[1.52,-1,4.35,.38]].map(([n,r,i,a],o)=>[208+n*e+r*t,.53+i-5.6,-24-n*t+r*e,2.1*o,a,.95,.5,`conep`,...Zu])}function fd(){return[{name:`citywalk-upper-plants`,at:[402,520],reach:260,rows:ud().map(nd)},{name:`front-lot-mulch`,at:[163,258],reach:55,rows:Ou.mulch.map(([e,t,n,r,i])=>[e,t,n,ed(e,n),1,1,.3,`mulch`,...rd,r,i])},{name:`dreamworks-sign-plants`,at:[208,-24],reach:220,rows:[...[...cd(),...ld()].map(nd),...dd()]}]}function pd(){let e=Bu(4129),t=[];for(let[n,r,i,a,o]of Ou.beds)t.push([n,r-.04,i,e()*6.283,a*(1.95+.5*e()),o*(1.05+.3*e()),.08+.3*e()]);for(let[n,r,i,a,o]of Ou.boxes)t.push([n,r-.04,i,e()*6.283,a*(1.55+.35*e()),o*(1.35+.5*e()),.08+.3*e()]);for(let[n,r,i,a,o]of[...Qu,...$u])t.push([n,r-.03,i,e()*6.283,a*1.72,o*1.4,.1+.14*e()]);for(let e of Ou.windows)t.push(nd(e));for(let[n,r,i]of Ou.rim){let a=.72+.34*e();t.push([n,r-.015,i,e()*6.283,a,a*(.8+.4*e()),e(),`grass`])}return t}function md(){let e=[...Hu(Wu,Gu,Uu),...pd(),...sd()];e.push([137.4,.98,257.22,1.194,1,1,.7,`spiralb`]);for(let[t,n,r,i,a,o,s]of[...Ku,Ju])e.push([t,n,r,i,a,o,s,`cone`,...Zu]);for(let t of Xu())e.push(nd(t));return e.push(...zu()),e.push([71.87,.99,230.11,.42,1,1,.68,`spiral`,...Zu],[78.33,.95,227.23,.5,.98,1.02,.64,`spiral`,...Zu]),qu.forEach(([t,n,r],i)=>{e.push([t,n+.155,r,1.3*i,.65+i%2*.02,.65-i%3*.014,.63+.03*i,`conep`,...Zu]);for(let a of[.4,2.5,4.6])e.push([t+Math.cos(a+i)*.16,n+.7,r+Math.sin(a+i)*.16,a,.27,.2,.64])}),e}function hd(e,t,n){let r=n?8:9,i=r*6,a=e.getAttribute(`position`).count,o=new Je;for(let[t,n]of Object.entries(e.attributes)){let e=n.itemSize,r=n.array.constructor,s=new Bt(new r((a+i*6)*e),e,n.normalized);for(let t=0;t<a;t++)for(let r=0;r<e;r++)s.setComponent(t,r,n.getComponent(t,r));o.setAttribute(t,s)}let s=o.getAttribute(`position`),c=o.getAttribute(`normal`),l=o.getAttribute(`color`),u=o.getAttribute(`uv`),d=o.getAttribute(`uv1`),f=Array.from(e.index.array),p=a;for(let e=0;e<r;e++){let i=e*2*Math.PI/r+(n?0:.09*Math.sin(e*11)),a=Math.cos(i),o=Math.sin(i),m=n?.51/Math.max(Math.abs(a),Math.abs(o)):.47+.048*Math.sin(e*7),h=(n?.36:.3)+.067*Math.sin(4*e+1);for(let n=0;n<6;n++){let r=i+n*2.39996+.37*Math.sin(e*4.3),g=Math.cos(r),_=Math.sin(r),v=e%3!=0&&n%2==1,y=.32-.028*n,b=v?.115:.167,x=h*(.66+n*.079),S=x*(.68+.092*n),C=p;for(let r=0;r<3;r++){let i=r*.5,f=r===0?-.023:r===1?x:S,h=r===0?.34:r===1?.72:.96,C=Math.sqrt(1-h*h)*(r===2&&S<x?-1:1);for(let x of[-1,1]){let S=b*x;s.setXYZ(p,m*a+y*g*i-_*S,t+f,m*o+y*_*i+g*S),c.setXYZ(p,-g*C,h,-_*C);let w=(x+1)*.5;u.setXY(p,(v?i:w)/32,(v?w:1-i)/32),d.setXY(p,(v?1:3)/65535,1/65535),l.setXYZ(p,r===0?.2:.84+.15*Math.cos(2*e+n),i*.14,0),p++}}for(let e of[C,C+2])f.push(e,e+1,e+2,e+2,e+1,e+3)}}return o.setIndex(f),o}var gd={broadleaf:[[-52.75,-.45,606.25,.541,1.05,.36,.73],[-35.75,1.63,607.75,3.892,1.45,.9,.93],[-53.75,.49,611.75,1.623,1.1,.67,.49],[-32.25,1.37,613.25,1.134,1.15,1.02,.07],[-51.25,.82,620.75,5.655,1,.42,.84],[-48.25,.91,623.75,1.885,.8,.84,.92],[-56.25,.42,627.25,4.869,.775,.59,.87],[-65.25,.17,636.75,2.827,.875,.44,.71],[-47.75,.96,638.25,.175,1.675,1.01,.28],[-59.75,.47,644.25,1.745,.9,.54,.9],[-39.25,1.69,644.25,.262,1.25,.89,.31],[-65.25,.66,657.25,2.618,1.125,.8,.33],[-55.75,1.15,659.75,2.217,1.175,.57,.16],[-20.25,1.85,659.75,2.583,1.1,.47,.85],[-48.75,1.51,661.25,.175,.575,.61,.84],[-37.75,1.64,661.75,6.266,1.025,.85,.24],[-67.75,.74,666.25,3.944,1.025,1.19,.93],[-49.25,1.47,668.75,2.129,.35,.56,.52],[-23.75,1.72,670.75,3.944,.625,.49,.24],[-57.25,1.36,675.25,6.004,1.1,.89,.29],[-66.75,1.46,678.25,1.763,.35,.66,.97],[-72.75,.15,678.75,4.939,.525,.69,.6],[-14.75,1.78,678.75,4.904,.75,.34,.2],[-40.75,1.45,679.25,3.56,.925,.77,.79],[-61.75,1.01,680.75,5.201,.95,.74,.42],[-19.25,1.77,682.25,3.508,.6,.49,.78],[-59.25,-.18,683.25,1.012,.4,.81,.98],[-6.75,1.65,688.75,5.917,1.525,1.14,.96],[-25.25,1.58,690.75,2.793,1.25,1.21,.6],[131.25,1.81,711.75,5.725,.6,.43,.01],[15.75,1.97,685.25,4.485,.825,.87,.91],[-6.75,1.65,688.75,5.917,1.525,1.14,.96],[-25.25,1.58,690.75,2.793,1.25,1.21,.6],[55.75,2.07,736.75,3.718,1.275,1.17,.11],[-82.67,1.55,742.54,5.934,.925,.56,.75],[-49.75,1.72,743.25,5.114,.35,.43,.59],[-96.25,2.1,747.75,.14,.575,.71,.87],[-86.75,1.9,748.25,5.428,.7,.74,.15],[-101.75,1.82,748.75,3.735,.7,.45,.01],[-82.75,2.06,763.75,5.899,.8,.9,.41],[-49.75,1.61,764.25,5.061,.35,.4,.35],[21.25,1.91,765.25,6.074,.775,.68,0],[48.25,2.12,766.25,2.129,.925,.82,.57],[-96.75,1.67,768.75,6.091,.75,.59,.26],[29.25,1.79,768.75,5.149,.775,1.05,.98],[-70.75,1.6,773.25,2.653,.35,.39,.04],[29.25,1.8,777.25,1.396,.45,.33,.31],[37.75,1.84,777.25,5.986,.725,.57,.7],[48.25,2.13,782.25,.593,.975,1.33,.96],[-94.25,1.65,784.25,5.76,.375,.51,.39],[28.75,1.79,784.75,3.351,.975,.47,.99],[48.75,2.29,790.75,3.386,1.05,1.51,.67],[43.75,2.36,795.25,2.007,1.725,1.56,.15],[-141.25,.84,797.75,3.194,.825,.37,.76],[-143.25,-1.01,801.75,3.299,.35,.39,.36],[-134.25,1.07,812.25,4.992,.7,.46,.01],[-135.75,.83,817.75,5.812,.625,.47,.39],[-127.75,2.02,817.75,3.857,.525,.43,.4],[-115.75,1.92,818.25,4.224,.35,.37,.56],[-109.72,2.1,820.14,1.763,.35,1.06,.21],[-107.57,2.03,821.17,3.229,.6,.34,.07],[-111.75,2,826.25,2.478,.5,.44,.76],[-117.68,2.11,830.06,.384,.35,.37,.55],[-98.75,1.92,838.25,.506,.525,.32,.83],[-186.75,-.84,724.75,.89,.575,.79,.52],[-201.75,-.81,726.75,5.934,.775,1.27,.8],[-184.25,-1.01,729.25,3.578,.575,.59,.64],[-221.75,-.85,733.75,3.473,.65,.65,.68],[-243.75,-.93,735.25,4.59,.975,.93,.56],[-174.75,-.83,747.75,1.641,1.225,1.92,.86],[-240.75,-.89,749.75,4.224,.925,1.62,.79],[-268.75,-.72,752.25,2.391,.8,1.16,.43],[-161.25,-1.01,758.25,5.777,1.25,1.24,.89],[-223.25,-.79,759.25,3.944,1.225,1.76,.55],[-158.25,-.94,763.75,2.758,1,1.69,.65],[-205.25,-.29,765.75,3.054,.975,1.77,.87],[-190.75,0,766.25,4.765,.975,1.64,.91],[-181.75,-.68,766.75,3.491,1.475,1.5,.81],[-226.25,.38,768.75,5.149,.475,.6,.91],[-163.25,-.82,769.75,1.833,.875,1.9,.54],[-185.25,1.55,773.75,3.683,.95,1.3,.1],[-208.75,3.51,775.25,3.979,1.025,1.42,.85],[-192.25,3.15,776.25,.628,.775,.83,.52],[-287.75,2.28,779.75,.262,.85,1.35,.69],[-165.25,-1,785.75,5.498,.85,1.45,.43],[-187.25,3.9,786.75,.175,.9,.96,.16],[-182.75,2.92,787.25,2.758,1,1.18,.68],[-218.25,4.23,787.75,2.548,.95,.91,.14],[-293.75,1.64,789.75,6.266,1.425,1.3,.93],[-278.75,2.23,789.75,1.815,.925,1.31,.2],[-163.75,-.55,795.25,2.845,.75,.38,.16],[-273.75,2.44,795.75,.017,.85,1.47,.61],[-287.25,2.41,796.75,5.585,.9,1.59,.74],[-273.25,2.57,805.25,3.107,1.525,1.45,.59],[-292.75,3,815.75,1.955,1.475,1.38,.82],[-209.25,1.18,819.75,4.346,1.375,1.86,.68],[-263.25,4.71,821.25,.698,.85,1.87,.5],[-284.75,2.63,823.25,2.234,1.225,1.18,.89],[-147.25,-1.29,824.25,1.518,.35,.38,.53],[-268.75,1.83,826.25,5.498,1.35,1.57,.74],[-250.25,4.58,828.25,3.526,1.15,1.47,.19],[-160.25,2.7,830.25,2.548,1.425,1.63,.4],[-212.25,4.66,830.75,5.986,.55,.48,.45],[-148.75,1.57,830.75,2.635,1,1.76,.18],[-142.25,1.7,830.75,6.161,.875,1.67,.07],[-168.25,1.66,831.75,4.957,1.35,1.78,.8],[-267.75,4.41,839.75,3.752,.925,1.45,.2],[-230.25,4.87,840.25,5.341,.575,.87,.52],[-260.25,4.55,840.75,1.833,.35,.43,.11],[-172.75,2.1,840.75,5.184,1.075,1.91,.89],[-145.25,2.71,841.75,1.518,.35,.47,.83],[-260.25,4.28,845.25,3.159,.7,1,.34],[-183.25,4.14,847.25,1.431,.35,.53,.78],[-255.25,4.24,852.25,1.658,.6,.41,.02],[-250.75,4.43,852.75,4.241,.625,.76,.54],[-167.75,3.45,852.75,5.166,.8,.87,.94],[-145.25,2.99,852.75,4.782,.45,.71,.85],[-273.75,3.74,855.75,5.253,.55,.68,.08],[-124.25,3.35,857.25,4.904,1.15,1.04,.87],[-276.75,.64,857.25,4.084,.35,.49,.23],[-177.75,4.22,860.75,2.129,.477,1.27,.62],[-122.25,3.64,864.75,1.937,1.05,1.13,.43],[-293.75,.23,867.75,4.276,.6,.52,.34],[-249.75,4.14,867.25,2.81,.475,.82,.27],[-269.25,1.75,867.75,4.974,.9,.76,.75],[-292.75,.18,869.75,5.411,.35,.36,.64],[-302.25,.08,876.75,2.356,.525,.55,.42],[-92.25,2.19,871.75,1.396,1.35,1.27,.91],[-113.75,4.12,873.25,2.775,1.025,1.15,.16],[-134.75,5.08,873.75,4.119,1,1.08,.51],[-262.75,1.3,875.75,4.573,.45,1.05,.83],[-144.75,4.63,878.75,.192,.775,1.23,.36],[-241.75,4.09,880.25,4.712,.875,1.06,.86],[-299.75,2.13,881.75,5.184,.65,1.17,.67],[-238.25,4.13,883.25,1.204,.925,1.02,.31],[-98.25,4.27,883.75,1.71,.825,1.21,.69],[-166.75,3.95,886.75,3.229,1,1.04,.02],[-254.75,3.31,888.75,.192,.825,.56,.42],[-220.25,4.11,898.25,2.827,.875,1.06,.96],[-85.75,2.24,899.25,.506,1.275,1.57,.34],[-223.75,4.28,901.25,1.833,.825,1,.15],[-74.75,2.4,903.25,1.361,1.575,1.43,.71],[-65.75,2.02,904.75,.384,.925,1.4,.89],[-306.75,4.2,905.25,2.094,.825,1.42,.85],[-235.75,4.36,908.25,3.7,.95,.81,.05],[-90.75,3.29,910.75,1.204,1.475,1.38,.74],[-160.75,3.92,911.25,1.187,.35,.52,.26],[-272.75,3.16,911.75,3.56,.875,.74,.2],[-95.25,2.98,914.75,6.248,.9,1.29,.45],[-305.75,4.36,916.75,6.039,.575,.78,.76],[-72.75,2.26,916.75,.157,.825,1.23,.92],[-310.75,4.78,919.25,4.084,1.025,1.59,.69],[-149.25,4,919.25,3.491,1.175,1.48,.1],[-142.25,3.66,924.75,2.635,1.55,1.5,.87],[-210.75,4.43,925.75,3.56,.55,.52,.65],[-310.75,3.97,933.75,2.094,.9,1.18,.67],[-306.75,3.93,935.75,4.852,.5,.75,.23],[-301.75,3.77,949.75,5.428,.9,.7,.83],[-293.25,3.7,951.75,4.346,.95,.94,.77],[-310.25,5.21,954.75,2.321,1.325,1.68,.81],[-297.25,4.34,956.75,3.665,1.275,1.36,.13],[-297.75,4.89,961.25,4.73,1.025,1.49,.99],[-288.75,4.01,965.75,4.643,1.5,1.92,.99],[-307.75,5.04,975.75,3.613,.875,1.35,.45],[-277.25,3.62,975.75,1.274,.95,.88,.38],[-288.75,3.74,983.75,3.7,.7,1.25,.93],[-272.25,5.68,986.25,.803,.875,.74,.02],[-267.25,4.79,990.25,4.695,.575,.92,.88],[-280.75,5.27,992.25,4.276,1.35,1.51,.28],[-321.75,4.08,870.25,2.443,1.625,.84,.97],[-331.25,4.32,874.75,4.922,.8,1.46,.07],[-393.25,3.84,878.75,3.979,1.725,1.09,.56],[-339.75,4.58,881.75,2.391,.825,1.66,.6],[-441.75,3.63,900.75,3.107,1.8,1.18,.14],[-402.75,3.5,850.25,2.95,1.008,.723,.59],[-418.25,2.76,859.75,3.665,1.245,.965,.55],[-411.96,3.18,871.6,4.294,1.365,1.085,.29],[-413.75,3.2,876.75,4.852,1.353,1.035,.6],[-421.25,2.75,877.75,1.1,1.427,1.129,.23],[-318.75,4.29,889.75,3.56,.993,1.205,.58],[-323.25,4.33,890.25,1.274,1.335,1.064,.33],[-327.75,4.2,891.25,5.428,1.305,.974,.23],[-441.59,2.05,896.22,1.85,1.212,1.108,.39],[-323.75,4.24,896.25,2.793,1.31,.975,.61],[-328.25,4.24,897.25,.646,1.415,1.006,.5],[-336.25,4.35,898.75,3.054,1.268,1.07,.89],[-331.75,4.3,899.25,5.637,1.34,1.064,.41],[-317.75,4.25,899.75,.785,.94,1.234,.08],[-390.75,3.7,901.75,5.864,1.067,.864,.75],[-322.25,4.67,906.25,.279,1.173,1.462,.48],[-354.75,3.85,907.25,1.85,1.02,1.151,.32],[-360.75,3.96,910.25,5.777,1.225,1.015,.63],[-322.75,4.9,910.25,1.204,1.087,1.105,.2],[-396.75,3.98,912.75,5.882,1.133,.958,.26],[-324.25,5.18,919.75,3.211,1.167,1.467,.68],[-400.75,4.07,922.75,.401,1.3,1.094,.99],[-341.75,4.95,925.25,1.658,.835,.593,.03],[-330.25,4.74,927.25,2.182,1.022,1.342,.23],[-327.25,5.12,929.25,4.398,1.165,1.262,.03],[-328.75,5.36,933.75,4.922,1.305,1.022,.14],[-332.25,5.16,939.75,4.817,1.12,1.042,.15],[-351.75,4.41,941.25,.995,.782,1.095,.91],[-324.75,5.37,946.75,4.66,1.272,1.286,.71],[-321.75,5.4,947.25,.157,1.115,1.307,.11],[-384.87,3.54,882.26,3.264,.78,.9,.76],[-389.76,3.19,863.78,1.414,.99,.94,.79],[-390.75,.18,598.25,2.496,.85,.73,.45],[-361.75,-.73,598.75,5.498,1.35,1.27,.39],[-390.75,3.99,606.75,6.248,.9,.84,.78],[-363.25,1.13,608.75,3.351,1.35,1.85,.01],[-355.25,.08,615.25,3.368,1.3,1.53,.8],[-379.25,5.37,617.75,3.054,.95,1.35,.45],[-302.75,1.03,617.75,.628,1.05,1.93,.96],[-296.75,1.31,626.75,.262,1.075,1.91,.94],[-332.75,2.18,634.75,2.007,1.16,2.41,.07],[-324.75,2.93,641.75,2.129,1.19,1.419,0],[-406.25,6.7,650.75,1.588,.725,.56,.21],[-331.75,3.31,650.75,1.012,1.175,1.64,.21],[-338.25,3.49,651.75,4.084,.825,1.78,.6],[-357.75,6.6,665.75,3.962,1.125,1.34,.78],[-302.75,1.77,668.25,3.054,.8,2,.82],[-286.25,-.08,669.25,5.986,.825,1.89,.49],[-298.28,1.66,686.21,4.503,1.225,1.79,.21],[-403.25,6.82,687.75,1.553,1.175,1.96,.62],[-273.25,-.94,689.25,.105,.65,.35,.76],[-285.25,.78,689.75,.052,1.025,1.97,.87],[-412.75,6.83,694.25,4.765,.9,1.78,.26],[-370.16,7.01,705.92,2.88,.95,1.06,.28],[-357.94,7.07,708.25,3.91,.65,.41,.65],[-350.55,7.26,710.64,2.321,.85,.77,.5],[-271.75,.22,710.25,.873,.925,1.61,.65],[-395.75,6.56,712.25,2.793,1.45,1.83,.98],[-346.25,7.24,712.25,5.131,.65,.99,.19],[-465.75,5.99,716.25,1.78,1.75,1.58,.46],[-426.75,6.58,717.25,5.515,.775,1.12,.05],[-512.75,7.34,728.25,4.8,.8,1.39,.42],[-477.25,7.51,729.75,3.997,.75,1.3,.52],[-385.25,6.21,729.75,1.798,.95,1.35,.68],[-507.25,7.26,742.25,3.944,1.725,1.68,.4],[-459.25,3.31,744.25,2.513,.9,.97,.03],[-446.25,5.49,744.75,1.623,.625,.89,.94],[-482.25,7.67,748.25,1.204,1.375,1.36,.84],[-443.25,5.59,748.25,5.236,.65,.91,.15],[-457.75,3.06,750.25,6.213,.9,.92,.8],[-424.25,5.19,750.25,.646,1.275,1.17,.98],[-439.7,3.59,755.81,1.065,1.175,1.38,.32],[-514.75,6.75,756.25,3.857,1.25,1.22,.6],[-454.25,3.51,756.75,2.391,.85,1.13,.22],[-518.75,6.63,765.75,3.194,1.225,1.46,.2],[-463.25,2.99,773.25,2.356,1.35,1.53,.98],[-513.25,7.23,785.25,.716,.85,1.4,.69],[-341.75,5.13,794.25,.489,.55,.78,.08],[-347.75,4.61,794.75,3.665,.35,.55,.71],[-438.75,2.81,796.75,.977,1.175,1.22,.85],[-457.25,5.56,800.75,3.526,1.425,1.49,.04],[-486.25,7.86,803.25,5.899,.775,1,.92],[-434.25,2.37,804.25,3.665,.85,1.27,.29],[-449.75,3.21,805.25,4.416,1.025,1.56,.91],[-361.25,6.82,810.75,1.117,.375,.6,.95],[-456.25,6.21,814.25,5.253,1.725,1.56,.49],[-471.25,6.95,817.25,6.196,.7,1.26,.04],[-483.25,6.98,819.75,5.672,1.275,1.21,.71],[-429.25,2.4,821.25,5.131,.5,.7,.71],[-436.75,2.86,831.25,4.049,.775,.68,.82],[-397.25,3.77,835.75,1.623,.5,.57,.75],[-404.75,3.51,839.25,4.887,.525,.33,.07],[-502.75,6.87,842.75,3.107,.65,.81,.36],[-446.25,5.38,846.25,3.351,.725,1.27,.79],[-420.75,2.48,847.75,5.027,.775,.39,.38],[-374.75,3.97,857.25,1.326,.7,1.21,.56],[-338.25,5.11,858.75,2.67,1.2,1.6,.41],[-377.75,3.88,860.25,.593,1.05,1.34,.13],[-381.75,3.57,879.25,4.067,.63,.94,.34],[-360.25,5.12,880.25,3.421,1.375,1.23,.78],[-453.25,3.54,904.75,4.363,.9,1.79,.59],[-452.25,3.37,912.25,.838,1,1.06,.4],[-464.48,6.43,871.6,1.012,1.08,1.348,.53],[-527.25,4.78,402.25,2.548,.925,1.98,.05],[-527.75,4.94,418.75,4.206,1.4,2.02,.2],[-516.75,4.32,420.75,3.944,.7,.32,.02],[-329.25,3.91,497.25,5.463,.45,.46,.96],[-295.75,3.66,513.75,1.292,.6,.57,.67],[-306.25,3.63,514.25,.541,.775,.55,.92],[-294.25,3.46,518.25,5.428,.775,.91,.04],[-239.25,2.74,522.75,.524,.875,.58,.62],[-233.25,3.25,523.25,3.91,1.1,1.09,.27],[-210.75,2.31,523.75,3.665,.475,.67,.32],[-477.25,10.62,527.75,1.1,.85,1.26,.08],[-196.25,2.28,530.75,1.03,.55,.93,.14],[-284.25,3.32,531.25,3.822,.85,1.03,.12],[-274.25,3.17,532.25,3.246,1.025,1.27,.91],[-169.75,.07,532.25,3.246,1.575,1.7,.47],[-474.25,10.52,532.75,4.276,1.25,1.34,.7],[-467.75,9.22,535.75,6.144,.825,1.45,.41],[-164.25,-.7,543.25,3.194,.7,.56,.62],[-406.25,4.55,545.75,1.326,.75,.85,.39],[-478.25,10.11,546.25,2.426,.975,1.78,.4],[-457.75,10.47,550.25,2.723,1.35,1.25,.91],[-287.75,3.45,551.75,1.728,1.05,.95,.12],[-189.75,2.44,554.75,5.376,.9,1.65,.61],[-293.75,3.76,556.25,6.109,1.125,1.42,.84],[-244.75,2.8,556.75,1.344,1.4,1.6,.81],[-305.75,3.05,561.75,1.239,.4,.46,.33],[-145.75,.6,562.25,0,.725,.67,.75],[-478.75,8.58,562.75,4.084,1.075,1.13,.55],[-419.25,5.37,563.25,3.159,.875,1.38,.42],[-313.75,1.21,565.25,2.042,.7,.92,.28],[-305.25,1.96,567.25,3.142,.625,.52,.22],[-139.25,1.29,567.75,5.149,.8,1,.14],[-308.25,.25,572.25,3.002,.7,.58,.33],[-164.25,-.28,572.25,5.515,.9,.79,.58],[-142.25,-.36,572.75,5.009,.95,.81,.26],[-136.75,-.27,577.75,3.176,.925,.57,.77],[-371.75,2.31,578.75,4.276,.875,.67,.38],[-402.25,4.83,579.75,1.641,.525,.36,.73],[-269.75,2.17,580.25,1.082,1,1.23,.47],[-383.75,1.28,581.25,3.752,.775,.8,.05],[-130.75,1.13,582.25,1.484,.55,.82,.51],[-86.25,1.48,583.25,.716,.6,.74,.24],[-403.75,4.59,583.75,1.257,.525,.38,.7],[-262.25,2.27,585.75,.489,.875,1.16,.62],[-180.25,1.29,586.25,1.012,.6,.63,.4],[-187.75,-.83,587.25,3.543,.85,.4,.03],[-398.75,1.25,588.25,3.508,.975,.57,.69],[-403.75,2.7,588.75,6.056,.55,.45,.07],[-60.75,.81,592.25,4.625,.65,.56,.88],[-405.75,1.87,593.25,5.812,.825,.52,.8],[-400.75,.29,593.25,3.107,.425,.38,.56],[-184.75,-.58,594.75,1.1,.875,.77,.35],[-67.25,-.63,598.25,2.88,.975,.6,.64],[-253.25,1.12,602.25,3.962,1,1.08,.91],[-84.75,.18,603.25,1.187,.47,.68,.86],[-130.75,-.93,604.75,1.868,.45,.72,.69],[-408.75,5.22,609.75,2.531,.4,.43,.08],[-127.75,-.5,609.75,4.974,.7,.76,.31],[-305.25,1.15,610.75,3.491,1.125,1.85,.16],[-204.75,-1.07,610.75,1.309,.6,.38,.7],[-400.75,5.03,611.25,4.049,.725,1.09,.5],[-101.75,-.45,612.25,.942,.79,.62,.55],[-406.75,5.57,613.25,.419,.675,.48,.54],[-238.25,-.93,617.75,4.119,.525,.61,.44],[-230.25,.25,619.25,2.601,.525,.71,.87],[-405.25,6.68,628.25,1.431,.45,.36,.78],[-405.25,6.78,643.25,3.264,.8,.49,.9],[-259.75,-1.08,730.25,.733,1.25,1.28,.16],[-459.23,5.63,732.98,5.847,.75,.66,.49],[-190.75,-.7,740.25,3.334,.675,.64,.77],[-451.06,5.2,742.59,4.852,.95,.62,.47],[-461.25,4.7,768.15,2.793,.375,.52,.88],[-460.25,2.75,769.25,1.92,.625,.53,.14],[-531.25,8.04,772.25,1.745,1.25,1.21,.59],[-334.75,5.59,799.25,5.76,.825,1.05,.71],[88.25,2.95,805.25,3.927,1.25,1.28,.35],[-433.75,2.82,812.25,.035,.9,.75,.86],[-269.75,2.79,821.25,3.473,.75,1.27,.61],[46.75,1.99,852.25,1.693,1.45,1.57,.05],[-302.25,.1,852.25,1.361,.525,.54,.69],[36.25,2.13,861.25,4.974,1.225,1.6,.62],[14.75,2.1,879.75,5.114,1.525,1.5,.54],[-512.25,6.6,888.25,1.03,.35,.35,.71],[-21.25,2.2,907.75,.227,1.075,1.6,.16],[-28.25,3.11,914.75,4.8,.95,1.31,.82],[-45.25,2.47,923.25,4.398,.85,1.55,.37],[-430.75,3.43,931.75,5.69,.575,.37,.91],[-62.25,2.89,935.75,5.201,1.2,1.22,.03],[-527.25,6.89,942.25,5.69,1.15,1.16,.25],[-531.25,8.15,944.25,.977,1.45,1.4,.79],[-81.25,2.26,944.25,3.718,.975,1.49,.08],[-528.75,7.3,952.75,3.386,1.15,1.35,.01],[-109.75,2.32,957.25,4.73,1.625,1.47,.22],[-248.75,3.33,982.75,6.196,.825,.4,.73],[-242.75,4.75,1003.25,2.967,1.65,1.64,.86],[-426.75,5.73,1005.75,4.677,.7,.32,.23],[-285.25,4.01,1006.25,5.986,1.75,1.67,.74],[-438.25,5.95,1008.75,5.637,1.05,1.53,.41],[-331.75,4.68,1009.75,.716,1.55,1.68,.74],[-431.75,6.07,1010.25,3.316,1.55,1.44,.71],[-397.25,6.16,1011.25,3.421,1.225,1.35,.91]],oak:[[-18.75,1.6,692.25,.471,.738,1,.9],[-41.25,.79,697.25,2.339,.625,.825,.35],[127.75,1.63,704.25,1.606,.613,.383,.32],[-18.75,1.6,692.25,.471,.738,1,.9],[-41.25,.79,697.25,2.339,.625,.825,.35],[-80.25,1.08,736.75,5.533,.5,.35,.88],[-92.75,1.97,756.25,4.555,.762,.567,.83],[-91.01,1.95,761.17,.663,.588,.708,.89],[41.75,1.94,784.75,4.102,.662,.758,.76],[34.25,1.97,796.75,3.595,.713,1.033,.42],[-139.25,-.12,807.25,.803,.5,.425,.87],[44.25,2.4,807.25,5.847,1.075,.867,.82],[-130.75,2.05,822.25,3.578,.662,.308,.38],[-117.75,2.17,845.25,4.869,.925,1.067,.47],[-110.75,2.4,859.75,.384,.95,1.175,.71],[-100.75,1.98,864.25,.855,1,1.308,.46],[-62.25,2.05,916.25,5.69,.525,.725,.67],[-189.25,-.79,722.25,5.079,.725,.617,.96],[-233.75,-1.16,727.75,1.484,.9,.35,.02],[-214.75,-.8,727.75,5.48,.912,.908,.3],[-217.75,-1.04,736.25,.105,.35,.333,.38],[-226.75,-.72,744.75,4.032,.925,1.192,.94],[-190.25,-.77,757.75,2.513,.938,1.183,.95],[-215.75,.21,767.25,4.102,.775,.883,.39],[-225.75,3.88,776.25,1.361,.512,.667,.34],[-298.75,2.8,783.25,1.641,.35,.792,.39],[-230.75,3.98,783.75,.873,.35,.758,.64],[-263.25,1.66,785.25,2.583,.8,1.158,.62],[-178.25,1.86,792.25,.384,.863,.933,.44],[-207.75,4.44,807.75,1.588,.35,.917,.52],[-276.25,2.59,819.75,5.794,.825,1.183,.32],[-298.25,4.15,828.25,2.688,.975,1.125,.11],[-312.25,3.83,834.75,3.334,1.225,1.042,.37],[-287.75,2.83,834.75,4.014,.738,1,.79],[-135.25,2.44,837.75,5.742,.675,.825,.25],[-280.75,3.62,840.75,3.299,.6,.767,.7],[-277.25,3.9,843.25,5.934,.8,.6,.01],[-177.75,3.1,849.75,5.149,.79,1.317,.6],[-136.25,3.03,852.75,3.368,.625,.9,.62],[-317.25,3.33,853.75,6.266,.787,.917,.83],[-171.75,4.03,864.75,.279,.653,.817,.22],[-126.75,3.77,866.75,.087,.725,.975,.6],[-265.25,3.07,867.25,.698,.713,.658,.62],[-152.75,4.36,869.75,5.76,.6,.808,.88],[-244.75,4.04,870.75,.262,.35,.658,.99],[-251.75,4.11,874.25,3.805,.5,.608,.69],[-89.25,1.98,878.25,4.939,1.137,.917,.95],[-154.25,4.29,879.25,1.484,.562,.725,.36],[-84.75,2,881.75,2.129,.562,.833,.29],[-255.75,4.09,882.25,4.014,.7,.625,.88],[-304.75,3.34,890.75,5.149,.875,.733,.38],[-290.25,.95,891.25,.576,.65,.867,.42],[-160.25,3.97,892.75,2.251,.6,.875,.55],[-287.75,1.19,895.75,3.264,.415,.692,.53],[-299.75,2.73,906.75,.035,.512,.658,.53],[-153.25,4.6,906.75,3.91,.35,.825,.66],[-84.25,3.69,911.25,4.869,.8,.908,.76],[-310.75,4.41,942.25,4.625,.65,.933,0],[-312.25,6.24,971.75,0,1.087,1.158,.97],[-283.75,3.98,975.75,4.032,.5,.683,.49],[-266.25,3.93,979.25,1.972,.625,.6,.61],[-278.25,4.02,984.25,3.246,.75,.775,.96],[-303.25,4.4,984.25,2.286,1.163,1.267,.17],[-295.75,4.58,990.75,1.99,.525,.358,.59],[-376.25,1.45,600.75,.192,1.2,1.192,.04],[-353.25,3.29,630.75,3.979,1.137,1.467,.56],[-394.34,5.15,633.81,.157,1.137,1.2,.97],[-370.75,5.58,635.25,5.829,1.637,.992,.64],[-351.25,4.71,641.25,.209,1.512,1.175,.95],[-376.25,5.46,641.75,.593,1.163,1.008,.29],[-359.45,4.88,650.05,1.606,1.538,1.375,1],[-393.75,6.36,653.25,.367,.825,.883,.29],[-355.25,4.96,660.75,3.84,.725,1.05,.29],[-400.75,6.52,662.25,1.484,.85,.442,.5],[-278.75,-.61,666.25,2.88,.562,.392,.31],[-392.25,6.56,670.75,.646,1.387,1.567,.22],[-399.75,6.77,697.25,3.124,1.212,1.142,.86],[-408.25,6.67,708.75,4.311,1.038,1.225,.62],[-498.25,7.41,715.75,.663,.925,1.283,.89],[-488.25,7.12,724.25,5.288,1.2,.958,.74],[-410.28,6.42,725.31,.489,.738,.608,.94],[-500.75,7.06,727.25,4.887,1.113,1.283,.16],[-465.75,5.56,733.75,2.862,.588,.767,.26],[-390.25,6.14,736.25,1.012,1.163,1.092,.7],[-487.25,6.69,744.25,5.096,.8,.975,.98],[-437.25,5.46,749.25,1.693,1.038,.683,.94],[-511.25,7.18,750.75,3.595,1.025,1.258,.72],[-465.75,2.72,752.75,3.508,.5,.692,.47],[-447.51,3.88,757.94,4.66,.55,.567,.75],[-482.75,7.2,756.75,5.236,.863,.817,.79],[-503.25,6.58,762.75,1.99,.7,.558,.03],[-422.21,3.48,763.33,1.937,1.1,1.267,.63],[-474.25,7.65,771.75,2.478,.8,.7,.3],[-502.75,7.14,779.25,3.107,.613,.867,.93],[-510.75,7.42,781.25,.559,.838,1.075,.47],[-471.75,7.27,785.25,3.403,.65,.683,.88],[-456.75,4.18,785.75,1.414,1.075,1.292,.3],[-338.25,5.39,796.25,2.967,.52,.767,.26],[-478.75,6.78,799.75,2.88,.825,.308,.6],[-403.25,3.44,800.75,.559,.7,.717,.63],[-357.75,7.05,807.75,2.112,.42,.32,.76],[-505.25,7.3,809.25,1.833,1.075,1.167,.29],[-468.25,7.58,814.25,5.463,.738,1.025,.47],[-366.75,6.56,814.25,5.463,.6,.642,.78],[-383.25,3.85,815.75,3.264,.86,.66,.78],[-444.25,3.76,820.75,3.159,.65,.958,.3],[-376.75,4.46,825.25,3.316,.713,.567,.28],[-449.75,6.18,825.75,1.658,.85,.883,.54],[-503.25,7.1,830.25,.803,.9,1.158,.55],[-440.75,4.42,833.25,2.478,.537,.642,.36],[-421.75,3.13,834.25,.489,1.375,1.175,.92],[-438.75,3.99,836.25,4.451,1.137,.608,.69],[-485.75,7.08,837.25,1.833,.787,1.167,.63],[-475.25,6.9,838.25,2.129,.762,.833,.8],[-459.25,7.28,842.25,1.414,1.05,1.192,.92],[-363.35,5.23,847.88,4.712,.625,.9,.22],[-515.75,6.9,860.75,4.8,.537,.617,.53],[-347.25,5.5,863.25,5.411,.675,.625,.88],[-371.75,3.74,868.75,.07,.662,.842,.97],[-376.25,3.74,870.25,4.363,.537,.683,0],[-380.75,3.67,873.75,2.967,.71,.88,.58],[-361.25,4.8,888.25,5.253,1.1,.533,.22],[-454.25,3.22,897.25,1.588,.7,.675,.78],[-462.08,6.53,866.4,.768,.574,.626,.1],[-487.25,.89,441.25,.75,.637,.333,.82],[-307.75,3.49,517.75,.314,.963,.625,.75],[-243.25,2.61,530.75,.733,.675,.742,.81],[-190.25,2.22,530.75,4.276,.65,.583,.65],[-487.75,9.37,535.25,4.555,.812,1.067,.24],[-260.25,2.87,539.75,.489,.787,.7,.5],[-186.75,2.39,541.25,3.002,1.062,1.417,.16],[-440.75,6.62,548.25,.401,.988,1.208,.14],[-412.25,7.89,552.75,2.496,.613,.875,.8],[-278.75,3.09,557.75,2.094,.55,.808,.53],[-215.75,2.67,558.25,4.922,.938,1.15,.03],[-414.75,6.29,560.75,1.466,.762,.967,.12],[-237.25,2.78,565.75,1.798,.525,.342,.92],[-284.25,2.74,567.25,1.937,1.1,.775,0],[-169.25,1.34,569.75,2.077,.975,.633,.14],[-96.75,2.09,571.75,4.189,.56,.4,.19],[-94.25,1.55,575.25,.297,.6,.44,.03],[-259.25,2.42,575.75,5.428,.575,.85,.13],[-483.25,7.42,577.25,2.217,.7,.6,.15],[-170.25,.96,583.25,5.533,.662,.608,.09],[-377.25,.12,584.25,5.62,.625,.367,.76],[-165.25,-.35,589.25,3.735,.625,.592,.5],[-132.75,.46,593.25,3.665,.61,.53,.03],[-271.25,-.35,594.25,4.416,.738,.7,.19],[-264.75,.69,595.25,1.955,.9,.758,.35],[-170.25,-.52,600.75,4.451,.7,.85,.9],[-397.25,1.19,602.75,4.677,.625,.5,.8],[-403.75,3.2,607.25,.576,.512,.492,.15],[-253.25,-1.03,608.25,5.742,.65,.808,.56],[-246.75,-.61,611.75,4.014,.838,.533,.41],[-416.25,6.38,612.25,5.847,.55,.283,.12],[-477.25,6.81,619.75,5.219,.863,.983,.33],[-394.35,5.15,633.81,.175,1.137,1.2,.82],[176.75,.54,697.75,1.065,.55,.65,.37],[161.75,1.54,698.75,5.812,.938,.992,.37],[-531.75,6.46,702.25,3.944,.963,1.2,1],[-475.76,6.55,707.85,3.403,1.075,1.3,.69],[-467.75,6.3,707.89,5.341,.75,.683,.34],[186.25,-.61,707.25,2.74,.65,.758,.12],[170.25,2.03,708.75,.803,1.075,1.05,.5],[-457.95,6.2,714.38,4.381,.95,1.133,.07],[-195.75,-1.09,719.25,.681,.887,.8,.25],[-293.75,-.61,724.75,5.829,.5,.658,.09],[-448.75,6.28,725.75,2.321,.812,.742,.84],[102.75,1.64,753.75,2.775,.838,1.058,.11],[-281.25,2.17,780.75,4.084,.662,.742,.85],[89.25,1.44,783.25,4.224,.825,.875,.06],[-531.75,7.86,801.75,5.829,1.325,1.342,.31],[64.75,2.62,836.25,.401,1.538,1.2,.19],[26.75,2.22,870.75,2.653,.938,1.108,.09],[2.75,2.12,890.75,1.885,.725,1.05,.54],[-4.25,2.37,896.75,6.161,1.2,1.308,.92],[-400.75,4.29,934.25,3.822,.525,.675,.15],[-95.25,2.8,952.75,4.957,1.363,1.067,.88],[-529.25,8.37,963.25,.541,.625,.833,.51],[-128.25,2.55,966.25,3.665,.95,1.183,.78],[-145.75,2.29,971.25,1.972,.912,1.008,1],[-504.25,7.89,998.75,4.66,1.163,1.083,.05],[-259.25,3.48,1002.25,.017,.9,1.2,.18],[-486.75,7.14,1007.75,4.224,.838,1.158,.67],[-474.75,6.84,1010.25,5.184,.875,1.192,.38],[-386.75,5.68,1010.25,2.531,1.25,1.292,.53],[-460.25,7.2,1017.25,2.531,.988,.95,.2]],queen:[[159.75,1.43,693.75,3.246,.724,1.1,.49],[33.5,1.71,636.2,5.812,.894,1.136,.19],[34.9,1.67,634.9,6.196,.95,1.218,.89],[-95.75,2.12,756.25,2.932,.624,.691,.58],[34.25,2.11,792.75,2.409,.727,1.109,.32],[-178.75,-1.08,736.25,2.356,.595,.573,.69],[-185.25,-.91,740.25,.017,.622,.682,.91],[-236.25,-.87,758.75,3.054,.733,1.136,.64],[-236.25,-.54,763.25,4.381,.74,1.164,.88],[-163.75,-.63,797.75,3.578,.551,.391,.85],[-284.25,1.92,833.25,5.463,.733,1.136,.01],[-276.75,2.19,834.75,3.683,.708,1.009,.06],[-314.75,2.7,848.75,6.126,.747,1.191,.33],[-279.75,1.33,858.25,2.758,.611,.636,.25],[-206.75,4.16,855.25,3.665,.718,1.073,.31],[-201.6,4.1,860.1,1.606,.736,1.145,.31],[-273.75,1.76,860.75,.454,.571,.473,.45],[-209.75,4.03,867.25,5.603,.724,1.1,.34],[-256.25,4.11,870.75,.332,.631,.718,.35],[-198.75,4.06,872.75,.611,.736,1.145,.12],[-184.3,3.89,886.7,0,.733,1.136,.01],[-98.25,4.18,890.25,3.63,.711,1.045,.48],[-213.25,3.96,893.25,5.131,.638,.745,.85],[-94.25,3.25,893.25,.401,.664,.855,.31],[-278.75,.78,895.25,1.71,.629,.709,.16],[-311.25,5.58,979.75,2.915,.76,1.245,.92],[-352.75,4.73,889.25,3.875,.6,.87,.88],[-375.75,3.94,893.75,5.323,.64,.81,.83],[-357.75,4.64,893.75,2.496,.59,.81,.36],[-405.25,4.27,938.25,2.566,.633,.727,.87],[-383.25,5.38,622.25,3.875,.745,1.182,.68],[-393.75,6.26,649.75,1.396,.698,.991,.33],[-369.75,6.17,663.75,3.107,.716,1.064,.21],[-390.93,6.76,699.28,4.032,.718,1.073,.38],[-475.25,7.76,734.75,1.431,.729,1.118,.39],[-477.25,7.34,782.25,.977,.682,.927,.93],[-484.25,7.38,795.25,.908,.722,1.091,.23],[-516.75,6.84,836.25,.052,.635,.736,.05],[-349.11,5.49,861.45,3.875,.64,.755,.35],[-507.25,6.71,876.25,1.885,.611,.636,.17],[-328.25,4.05,493.75,5.969,.575,.491,.75],[-312.25,3.61,514.25,3.787,.635,.736,.41],[-316.75,3.51,517.25,5.341,.626,.7,.85],[-243.25,2.56,537.75,2.81,.722,1.091,.73],[-150.75,.18,540.75,3.473,.629,.709,.09],[-411.75,7.82,548.25,3.56,.696,.982,.94],[-479.25,8.79,556.25,0,.727,1.109,.4],[-279.25,2.98,561.75,3.019,.662,.845,.25],[-148.75,-.78,563.75,5.096,.613,.645,.9],[-261.75,2.57,569.25,2.147,.702,1.009,.47],[-313.75,.21,571.25,.262,.653,.809,.92],[-145.75,-1.05,571.25,2.67,.629,.709,.22],[-178.25,2.36,573.25,4.52,.731,1.127,.33],[-406.25,5.21,580.25,3.648,.58,.509,.86],[-516.25,6.42,583.25,5.725,.687,.945,.99],[-406.75,2.02,601.25,3.979,.604,.609,.25],[-383.43,6.9,695.41,1.117,.78,1.173,.02],[-25.75,-.65,697.25,4.451,.751,1.209,.01],[-513.25,6.12,709.93,4.206,.647,.782,.17],[-449.58,5.71,732.13,.873,.644,.773,.91],[-312.25,3.35,862.25,5.201,.58,.509,.92],[-291.75,.14,866.75,5.061,.658,.827,.56],[-70.75,1.54,925.25,3.77,.573,.482,.75],[-451.75,3.44,937.75,2.391,.573,.482,.77]],sabal:[[-93.75,1.69,745.75,.89,.634,.73,.2],[-91.75,1.94,754.25,4.503,.626,.7,.04],[67.25,1.92,796.75,2.601,.639,.75,.23],[-190.25,-.81,727.75,6.178,.906,1.07,.72],[-269.25,1.66,772.25,1.763,1.101,1.29,.54],[-184.75,2.17,779.25,5.585,.786,1.35,.99],[-224.75,4.04,781.25,3.386,.695,.98,.46],[-179.75,3.22,795.75,.611,.747,1.19,.27],[-166.75,-.83,802.25,3.299,.553,.4,.83],[-219.25,4.65,806.25,1.204,.597,.58,.46],[-178.25,1.44,811.75,6.178,.749,1.2,.79],[-286.75,2.64,814.75,4.904,.887,1.28,.05],[-307.25,4.91,822.25,2.321,.863,1.35,.7],[-311.75,4.45,828.75,1.815,.756,1.23,.1],[-293.25,2.63,831.25,0,.781,1.33,.69],[-314.25,3.42,840.75,4.032,1.148,1.3,.51],[-282.75,2.78,845.25,3.56,.612,.64,.43],[-309.25,.99,845.25,1.78,.859,1.18,.51],[-310.75,.13,847.25,1.571,.678,.91,.93],[-153.75,3.38,860.25,2.409,.624,.69,.52],[-277.75,.35,859.25,4.136,.673,.89,.03],[-130.25,3.84,863.75,3.595,.744,1.18,.15],[-240.25,4.25,868.25,1.955,.69,.96,.69],[-255.75,4.07,873.25,1.344,.641,.76,.41],[-303.25,2.25,878.75,2.409,.639,.75,.21],[-124.25,4.28,874.75,3.822,1.148,1.3,.68],[-180.25,4.08,877.25,5.672,.72,1.08,.26],[-150.75,4.34,880.75,3.822,.673,.89,.4],[-88.75,2.48,884.75,.855,.715,1.06,.11],[-233.25,4.21,888.25,5.393,.602,.6,.44],[-288.25,.91,893.25,2.251,.661,.84,.47],[-293.75,.65,895.75,.017,.683,.93,.02],[-98.25,2.35,909.25,2.985,.754,1.22,.69],[-298.25,4.03,978.75,3.368,1.133,1.38,.42],[-271.75,4.31,980.25,5.585,.639,.75,.75],[-345.75,5.25,882.75,5.725,.66,.83,.36],[-380.75,3.97,889.75,1.431,.71,.81,.97],[-361.75,4.5,894.75,.628,.6,.88,.63],[-368.75,4.52,895.75,3.421,.69,.81,.64],[-388.75,2.53,603.25,6.213,.712,1.05,.33],[-394.75,5.04,612.75,.349,.965,1.26,.42],[-361.75,5.96,661.25,.471,1.093,1.39,.54],[-352.12,7.18,709.77,1.222,.663,.85,.16],[-420.75,6.53,718.75,1.815,.984,1.32,.97],[-483.25,7.65,727.25,1.693,.769,1.28,.32],[-504.25,6.83,731.75,5.445,.95,1.35,.77],[-387.75,6.38,732.25,1.187,.788,1.36,.48],[-335.25,5.35,737.25,5.934,.744,1.18,.32],[-486.75,6.91,738.25,.332,1.109,1.31,.71],[-461.75,3.56,738.75,5.498,.742,1.17,.64],[-489.75,6.54,756.75,2.74,.732,1.13,.53],[-477.25,6.88,763.75,.192,.683,.93,.85],[-474.75,7.62,776.25,1.414,.813,1.02,.16],[-513.75,7.3,776.75,3.508,.764,1.26,.98],[-417.25,3.52,776.75,4.712,.693,.97,.52],[-405.25,3.48,797.25,4.712,.678,.91,.17],[-489.75,7.76,797.75,3.142,.68,.92,.78],[-435.25,3.22,798.75,1.501,.769,1.28,.03],[-397.75,3.52,804.25,4.573,.775,1.02,.73],[-372.75,5.73,806.25,6.126,.46,.49,.07],[-464.76,7.91,810.75,4.608,.778,1.32,1],[-381.75,4.15,810.75,2.583,.788,1.36,.54],[-350.25,7,811.25,.925,.775,1.02,.36],[-371.75,6.27,815.25,3.054,.48,.48,.29],[-513.75,7.1,816.25,4.363,.861,1.34,.82],[-364.25,4.93,822.75,3.054,.693,.97,.99],[-440.25,3.73,828.25,1.257,.683,.93,.36],[-515.75,7.07,828.75,1.728,.729,1.12,.75],[-459.25,7.85,829.25,2.426,1.144,1.29,.36],[-416.75,3.11,837.25,4.084,.796,1.39,.5],[-512.25,6.89,838.25,3.299,.653,.81,.98],[-439.75,4,847.75,1.03,.839,1.11,.09],[-350.75,5.53,866.75,4.555,.764,1.26,.21],[-516.25,6.8,872.25,1.658,.619,.67,.31],[-373.75,4.14,879.25,2.112,.815,1.17,.35],[-468.25,4.27,418.25,3.578,.705,1.02,.79],[-484.25,3.93,419.25,5.655,.698,.99,.04],[-480.25,3.96,419.25,3.491,.712,1.05,.04],[-488.75,3.18,433.25,3.944,.771,1.29,.5],[-399.75,2.65,460.25,4.328,.685,.94,.81],[-358.75,.35,497.25,2.583,.792,1.24,.79],[-299.75,3.46,518.25,2.129,.661,.84,.9],[-310.75,3.5,518.75,1.641,.646,.78,.77],[-420.25,3.12,534.75,5.882,.658,.83,.85],[-152.25,-.38,537.75,1.78,.641,.76,.14],[-388.75,4.37,540.75,5.899,.759,1.24,.17],[-151.25,-.47,543.75,4.102,.644,.77,.53],[-147.25,.73,545.25,.419,.653,.81,.95],[-517.25,5.59,548.25,4.084,.734,1.14,.63],[-301.75,3.31,559.75,2.81,.644,.77,.79],[-475.75,8.86,560.75,3.054,.751,1.21,.26],[-283.25,2.77,563.75,1.449,.698,.99,.79],[-165.25,.47,564.75,2.758,.712,1.05,.77],[-170.25,1.34,572.75,2.426,.653,.81,.21],[-364.25,.81,582.25,5.463,.649,.79,.98],[-380.75,-.71,586.25,.646,.563,.44,.67],[-271.75,1.15,589.25,2.67,.715,1.06,.44],[-51.25,.53,590.75,3.037,.715,1.06,.61],[-73.75,.93,595.75,4.904,.634,.73,.07],[-263.25,0,598.25,3.648,.69,.96,.3],[-83.75,.83,598.25,.244,.58,.65,.23],[-411.25,5.6,601.75,6.266,.568,.46,0],[-516.75,6.14,608.25,4.869,.776,1.31,.48],[-125.25,-.47,611.25,.489,.59,.71,.61],[-116.75,-.11,612.25,5.393,.6,.72,.27],[-100.25,-.52,612.75,1.902,.57,.61,.81],[-98.25,-.59,613.25,3.124,.57,.61,.45],[-401.25,5.91,616.25,2.827,.729,1.12,.5],[-378.75,6.93,687.75,.855,.766,1.27,.04],[166.25,2.09,695.75,1.065,1.001,1.24,.93],[-516.06,5.95,705.24,.838,.663,.85,.65],[164.25,1.58,706.25,3.107,.747,1.19,.31],[182.75,.32,707.25,.838,.688,.95,.49],[-236.25,-1.09,719.25,3.892,.595,.57,.8],[-312.25,2.88,752.75,4.136,.79,.78,.87],[58.75,1.6,825.25,.175,.685,.94,.66],[-518.25,6.74,886.75,4.73,.688,.95,.78],[-451.25,3.3,895.25,2.618,.663,.85,.48],[-140.25,2.39,970.25,4.643,.791,1.37,.86],[-477.75,6.88,997.25,5.986,.673,.89,.56]],washingtonia:[[6.75,2,742.25,3.962,.815,.806,.79],[-96.75,2.05,858.25,1.239,.673,.889,.82],[-52.75,1.99,911.25,3.072,.991,.861,.44],[-259.75,-1.01,737.75,2.95,.94,.828,.22],[-250.25,-.91,738.25,1.955,1.201,.8,.49],[-180.75,-.81,756.75,1.065,.832,.994,.82],[-243.25,-.12,766.25,1.484,1.011,.917,.44],[-162.75,-.84,768.75,1.798,.707,1.028,.64],[-274.25,1.91,782.75,2.182,.67,.878,.67],[-299.25,2.73,791.75,3.892,.745,.833,.34],[-282.25,2.4,793.75,1.117,.686,.911,.67],[-303.75,3.4,797.25,3.089,.66,.806,.47],[-273.25,2.5,800.75,1.78,.673,.889,.36],[-269.75,2.53,802.25,4.119,.681,.922,.4],[-278.25,2.54,804.25,.105,.669,.872,.56],[-293.75,1.81,806.75,5.027,.938,.822,.59],[-271.75,2.51,811.25,5.707,.661,.839,.37],[-305.25,4.57,825.75,4.451,.695,.789,.16],[-154.25,1.04,827.75,5.061,.666,.861,.22],[-232.25,4.33,828.25,.698,.658,.828,.73],[-245.75,4.6,828.75,6.109,.67,.878,.71],[-160.75,3.05,835.25,3.77,1.003,.894,.4],[-317.75,3.67,843.25,2.88,.646,.778,.57],[-228.75,4.07,851.75,3.281,.736,.8,.81],[-175.25,4.05,873.25,.908,.848,.911,.93],[-187.25,4,878,2.112,.872,.861,.71],[-73.75,2.11,898.25,.419,1.022,.839,.09],[-80.75,2.14,900.75,3.648,.673,.889,.51],[-93.75,3.39,901.25,3.054,.925,.9,.88],[-312.75,4.58,909.25,.035,1.192,.961,.44],[-309.25,4.71,923.25,6.074,.677,.906,.92],[-301.75,4.57,957.25,1.379,.647,.783,.89],[-306.25,6.14,964.25,1.012,.778,.95,.42],[-305.25,4.86,971.25,3.63,.652,.806,.1],[-297.75,3.85,974.75,2.443,.93,.8,.69],[-315.75,5.21,975.75,5.568,.699,.806,.44],[-305.25,4.95,989.75,2.845,.662,.844,.17],[-410.25,2.97,845.75,3.84,.956,1.122,.72],[-394.75,3.26,851.75,1.431,.889,1.044,.02],[-336.75,4.51,876.25,2.391,.737,.95,.34],[-322.75,5.02,923.75,5.201,.666,.861,.9],[-364.25,3.5,617.75,1.222,.837,1.011,.72],[-291.75,-.56,618.75,.593,1.085,.8,.5],[-298.25,.75,619.25,3.508,.71,1.039,.75],[-342.25,.13,626.25,.628,.856,1.078,.6],[-296.25,1.61,639.25,4.241,.723,.961,.74],[-303.3,2.12,647.06,2.74,.609,1.033,.11],[-298.89,1.77,646.94,5.096,1.252,1.006,.69],[-282.75,.08,652.25,2.845,.931,1.044,.46],[-319.75,2.63,654.25,2.269,1.04,.783,.19],[-342.25,3.42,655.25,2.95,1.088,1.011,.55],[-374.75,5.9,655.75,1.902,.685,.939,.26],[-329.75,2.86,655.75,3.578,.69,.961,.09],[-366.75,6.86,669.25,.14,.772,1.083,.98],[-387.75,6.51,675.75,3.002,.701,1.006,.98],[-274.89,-.65,681.03,3.054,.838,1.017,.67],[-277.25,-.24,687.25,3.63,.892,1.056,.2],[-273.91,-.71,692.46,.698,.927,.906,.92],[-441.75,6.55,699.25,.122,1.003,.894,.83],[-275.06,.36,701.31,2.705,.752,.856,.08],[-405.75,6.67,705.25,3.997,.656,.822,.54],[-485.75,6.86,708.25,2.409,.712,1.05,.23],[-493.75,6.84,709.25,.157,1.234,.872,.49],[-472.75,7.05,713.75,.017,.685,.939,.51],[-506.75,7.07,719.25,4.224,.669,.872,.46],[-296.71,.57,718.46,2.356,1.133,.917,.72],[-477.75,8.08,741.25,.855,.648,.789,.3],[-513.75,7.33,742.25,1.187,.684,.933,.51],[-403.75,6.24,745.75,2.81,1.121,.794,.16],[-507.25,7.14,754.25,.384,.751,1.006,.69],[-515.75,7,762.25,2.618,.669,.872,.49],[-424.75,3.25,773.75,.227,.737,.95,.06],[-488.25,6.92,778.25,1.833,.662,.844,.56],[-423.76,3.45,779.04,1.868,.735,.794,.09],[-458.25,3.04,780.25,3.857,.667,.867,.66],[-428.75,3.28,783.25,.419,.718,.878,.66],[-505.25,7.4,785.75,2.531,.681,.889,.84],[-460.25,5.04,787.25,2.862,.756,.872,.08],[-454.75,3.93,792.75,4.538,1.173,1.017,.72],[-505.25,8.39,793.25,.297,.704,.983,.9],[-492.75,7.94,802.25,3.438,.673,.889,.76],[-465.75,7.62,804.25,.803,.685,.939,.61],[-456.25,5.55,805.25,1.641,.677,.906,.02],[-481.75,7.14,806.25,2.583,.663,.85,.13],[-460.25,7.67,809.75,2.478,.663,.85,.25],[-453.25,6.28,817.25,2.74,.695,.978,.57],[-389.75,3.86,817.25,.192,.977,.822,.31],[-478.25,7,819.25,3.107,1.087,.806,.33],[-388.75,3.91,820.75,1.763,.658,.828,.02],[-462.75,7.23,822.25,.122,.908,.85,.8],[-395.25,3.94,827.75,.332,.786,.839,.06],[-446.75,6.18,834.25,5.812,.728,1.078,.13],[-325.25,4.67,834.75,2.583,.835,1.006,.6],[-493.75,6.92,838.75,5.707,.738,.956,.03],[-452.75,7.36,840.75,4.485,.684,.933,.4],[-317.75,3.67,843.25,2.88,.646,.778,.57],[-450.25,6.09,849.25,2.077,.697,.989,.61],[-339.75,5.42,863.75,3.334,1.144,.944,.66],[-352.75,5.19,883.25,2.094,.769,.778,.24],[-370.25,4.49,891.25,1.274,1.272,.956,.28],[-446.75,2.37,898.75,6.091,.654,.811,.83],[-468.15,6.13,897.06,.297,.748,.844,.9],[-469.42,6.59,895.68,5.48,.761,.888,.22],[-472.7,6.99,893.86,3.159,.753,.859,.5],[-473.18,7.03,891.07,2.077,.743,.824,.67],[-476.03,6.96,889.56,.087,.755,.869,.59],[-520.25,5.18,379.25,5.585,.983,1.072,1],[-523.25,4.98,385.75,5.288,.949,1.1,.52],[-525.25,4.51,393.75,3.997,.871,1.128,.22],[-527.75,4.6,410.25,.454,1.262,1.128,.87],[-493.25,3.66,433.25,.087,.692,.778,.11],[-527.75,5.26,451.25,.855,.7,1,.12],[-268.25,2.99,527.25,5.009,1.046,.8,.05],[-180.75,2.32,527.25,2.094,.817,.944,.83],[-471.25,9.4,539.75,.576,.866,.972,.88],[-443.25,5.88,542.75,3.386,1.092,.817,.75],[-176.75,2.51,544.25,3.019,1.092,.917,.5],[-181.75,2.48,544.75,.454,1.05,.911,.88],[-425.75,8.44,547.25,5.149,.715,1.061,.14],[-188.25,2.5,549.25,4.555,.938,.939,.23],[-463.75,9.71,551.75,5.515,.938,.822,.81],[-207.75,2.31,554.25,1.78,1.107,1.061,.94],[-289.75,3.24,558.75,2.723,.666,.828,.54],[-296.75,1.95,570.75,2.496,1.189,.861,.57],[-50.25,1.41,579.25,.157,.876,.872,.2],[-92.25,2.02,594.75,.89,1.003,.789,.88],[-94.25,1.47,599.25,1.134,.659,.833,.62],[-468.75,6.63,620.75,.314,.849,.789,.99],[164.25,1.67,722.25,1.571,.652,.806,.7],[-477.56,8.14,744.23,6.144,.983,.839,.68],[-201.75,-.68,749.75,.192,.742,1.172,.11],[73.75,1.93,823.75,1.571,.904,.839,.52],[-203.25,1.9,825.25,2.932,.647,.783,.7],[-531.25,7.72,829.25,3.683,1.112,.967,.23],[-85.75,2.04,845.75,3.473,.674,.894,.66],[53.75,2.23,847.25,3.997,.68,.917,.94],[-20.75,1.84,890.25,1.588,.677,.906,.73],[-10.75,2.3,900.75,3.822,1.182,.939,.13],[-46.25,1.96,906.75,5.253,.675,.9,.09],[-29.25,1.7,909.25,2.618,.926,.789,.56],[-35.75,2.45,917.75,1.623,.655,.783,.01],[-531.75,8.11,933.75,4.363,.737,.95,.54],[-87.75,2.2,947.25,1.1,.667,.867,.01],[-134.25,2.51,968.75,1.169,.662,.844,.96],[-151.25,2.25,972.75,5.725,.772,.789,.28],[-174.75,2.56,982.75,2.251,.686,.944,.35],[-196.25,3.31,990.75,5.568,.665,.856,.39],[-280.25,4.68,1007.75,2.862,.686,.944,.91],[-313.75,4.86,1010.25,4.328,.696,.983,.41],[-427.75,6.27,1011.25,5.777,.652,.806,.99],[-374.25,5.79,1011.75,3.456,.651,.8,.34],[-436.25,6.73,1012.75,1.623,.671,.85,.01],[-422.25,7.07,1013.25,3.054,1.131,.817,.67]]},_d={broadleaf:[21,90],washingtonia:[30,100],sabal:[30,100],oak:[21,90]},vd=[28,90],yd=class e{root=new S;kinds=[];at=new R(1e9,0,0);far=!0;beds=new Map;pools=[];bedDirty=!1;setBeds(e,t){t?this.beds.set(e,t):this.beds.delete(e),this.bedDirty=!0}flowering(e,t){for(let e of this.pools)e.count=0;for(let n=0;n<3;n++)for(let r of this.beds.values())for(let i=0;i<r.length;i+=8){let a=r[i],o=r[i+2],s=(e-a)**2+(t-o)**2;if(s>1024||(s<=144?0:s<=484?1:2)!==n)continue;let c=this.pools[r[i+3]];if(c.count>=c.instanceMatrix.count)continue;let l=r[i+4],u=r[i+5],d=r[i+6],f=r[i+7],p=Math.cos(d)*l,m=Math.sin(d)*l;bd.set(p,0,m,a,0,u,0,r[i+1],-m,0,p,o,0,0,0,1),c.setMatrixAt(c.count,bd.multiply(c.userData.own)),c.setColorAt(c.count++,xd.setRGB(f*.84,f,f*.71))}for(let e of this.pools)e.visible=e.count>0,e.count&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0,e.computeBoundingSphere())}setForest=()=>{};constructor(){this.root.name=`trees`}static async load(t,n,r,i,a){let o=async e=>{let n=await fetch(sn(e));if(!n.ok)throw Error(`${e}: ${n.status}`);let r=await t.parseAsync(await n.arrayBuffer(),``);return a(),r.scene},[s,c,l,u]=await Promise.all([o(`/assets/trees/plants.glb`),o(`/assets/trees/kit.glb`),o(`/assets/generated/foliage-kit/foliage-kit-mid.glb`),fetch(sn(`/assets/trees/instances.json`)).then(e=>{if(!e.ok)throw Error(`trees: ${e.status}`);return e.json()})]),d=null;l.traverse(e=>{let t=e.material;d??=t?.map??null});let f=new e,p=new Map;for(let e of[s,c])e.updateMatrixWorld(!0),e.traverse(e=>{let t=e;t.isMesh&&p.set(t.name,{g:t.geometry,m:t.matrixWorld.clone()})});let m=null;s.traverse(e=>{m??=e.material?.map??null});let h={photo:Cd(m,`photo`,n,r),kit:Cd(d,`kit`,n,r)},g=new Pt,_=new R(0,1,0),v=new R,y=new R,b=([e,t,n,r,i,a,o])=>{let s=o%2;return{m:new Yt().compose(y.set(e,t,n),g.setFromAxisAngle(_,r),v.set(i,a,i)),x:e,z:n,tint:new G(.9+.18*s,.95+.1*(1-s),.88+.14*s),level:-1}},x=new Map,S=new Map,C=(e,t)=>e>Ys[0]&&e<Ys[2]&&t>Ys[1]&&t<Ys[3],w={};for(let[e,t]of Object.entries(u.zones[`surround-s`]?.species??{}))w[e]=t.filter(([e,,t])=>t<692&&(e>-320&&e<-269&&t>453&&t<501||e>222&&e<300&&t>615||e>166&&e<183&&t>648||e>164&&e<172&&t>617&&t<636));u.zones[`ioa-poe`]={species:gd,ground:{},extra:{species:w,ground:{}}};for(let e of[`ioa-poe`,`front-lot`,`hollywood`,`production`,`citywalk`,`nyc`,`lagoon`,`sf`,`diagon`,`expo`,`dreamworks`,`springfield`]){let t=u.zones[e];if(t)for(let n of t.extra?[t,t.extra]:[t]){for(let[t,a]of Object.entries(n.species))for(let n of a){if(e!==`ioa-poe`&&!C(n[0],n[2]))continue;(x.get(t)??x.set(t,[]).get(t)).push(b(n));let a=t===`oak`?5.8:t===`broadleaf`?4.4:2.5,o=Math.min(4.2,4*n[5]/r.y);i(n[0],n[2],.22,a*n[4],-r.x*o,-r.z*o)}for(let[e,t]of Object.entries(n.ground))for(let[n,r,i,a,o,s=0,c=0]of t)if(C(n,i)&&a){let t=b([n,r,i,o??Math.abs(n*7+i*13)%90*Math.PI/180,a,1,.5]),l=e===`planter`||e===`grass`&&a>=.95&&Math.hypot(s,c)<.12?`${e}+`:e;(s||c)&&t.m.premultiply(bd.set(1,0,0,0,s,1,c,-s*n-c*i,0,0,1,0,0,0,0,1)),t.tint.set(1,1,1),(S.get(l)??S.set(l,[]).get(l)).push(t)}}}let T=(e,t,n,r)=>{let i=p.get(e);if(!i)return null;let a=new $e(i.g,h[n].seen,Math.max(1,t));return a.name=e,a.count=0,a.userData.own=i.m,a.castShadow=r,a.receiveShadow=!0,a.customDepthMaterial=h[n].cast,a.setColorAt(0,new G(1,1,1)),a.frustumCulled=!0,f.root.add(a),a};for(let[e,t]of x){let n=_d[e],r=n?`photo`:`kit`;f.kinds.push({trees:t,meshes:[0,1,2].map(n=>T(`${r}-${e}-lod${n}`,t.length,r,!0)),edges:n??vd})}let E={trees:[],edges:[0,41],meshes:[null,1,2].map(e=>e===null?null:T(`photo-broadleaf-lod`+e,350,`photo`,!1))};f.kinds.push(E),f.setForest=e=>{E.trees=e?.map(b)??[];for(let e of E.meshes)e&&(e.count=0,e.visible=!1);f.bedDirty=!0};for(let[e,t]of S){let n=e.replace(`+`,``),r=`kit-ground-${n}`,i=p.get(r);e!==n&&i&&p.set(`${r}+`,{g:hd(i.g,(n===`planter`?.49:.012)-i.m.elements[13],n===`planter`),m:i.m});let a=T(r,t.length,`kit`,!1),o=e===n?a:T(`${r}+`,t.length,`kit`,!1);a&&f.kinds.push({trees:t,meshes:[o,a,null],edges:e===n?[1e9,1e9]:[70,1e9]})}let D=new Map,O=new G,k=fd().find(e=>e.name===`dreamworks-sign-plants`).rows;for(let[e,,t]of k)i(e,t,.2,0,0,0);for(let[e,t,n,r,a,o,s,c,l,u,d]of[...md(),...k]){if(!C(e,n))continue;let f=b([e,t,n,r,a,o,s]),p=s<.6?0:s<.75?1:2;f.tint.multiply(O.setRGB(...Sd[p])),l&&f.tint.multiply(O.setRGB(l,u??1,Math.min(d??1,2)));let m=c??`shrub`;(D.get(m)??D.set(m,[]).get(m)).push(f),m===`cone`&&i(e,n,.3,0,0,0)}for(let[e,t]of D){let n=T(`photo-${e}-lod0`,t.length,`photo`,e!==`grass`),r=e.startsWith(`cone`)||e.startsWith(`spiral`);f.kinds.push({trees:t,meshes:[n,r?n:null,null],edges:r?[200,400]:e===`grass`?[32,32]:[70,70]})}for(let[e,t]of[[`shrub-lod0`,224],[`fern-lod1`,194],[`grass-lod0`,170],[`croton-lod1`,128]]){let n=T(`photo-`+e,t,`photo`,!1);n.visible=!1,f.pools.push(n)}return f}update(e,t,n=!1){if(!(!n&&!this.bedDirty&&Math.hypot(e-this.at.x,t-this.at.z)<2.5)){(this.bedDirty||this.beds.size)&&this.flowering(e,t),this.bedDirty=!1,this.at.set(e,0,t);for(let r of this.kinds){let i=!1;for(let n of r.trees){let a=Math.sqrt((n.x-e)**2+(n.z-t)**2),o=(e,t)=>n.level>=0&&n.level<=t?e*1.12:e,s=a>(r.edges[0]>=1e8?65:145)?3:a<o(r.edges[0],0)?0:a<o(r.edges[1],1)?1:2;s!==n.level&&(n.level=s,i=!0)}if(i||n){for(let e of r.meshes)e&&(e.count=0);for(let e of r.trees){let t=r.meshes[e.level];t&&(this.far||e.level!==2)&&(t.setMatrixAt(t.count,bd.multiplyMatrices(e.m,t.userData.own)),t.setColorAt(t.count++,e.tint))}for(let e of r.meshes)e&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0,e.visible=e.count>0,e.count&&e.computeBoundingSphere())}}}}},bd=new Yt,xd=new G,Sd=[[1,1,1],[.6,.68,.6],[2,1.75,.35]];function Cd(e,t,n,r){e.anisotropy=4;let i=t===`photo`?``:`attribute vec2 uv1;`,a=t===`photo`?`float kind = floor(color.a * 8.0 + 0.5); vTile = kind > 0.5 && kind < 3.5 ? (kind < 1.5 ? vec4(1024.0, 1408.0, 256.0, 640.0) : vec4(1280.0, 1408.0, 256.0, 640.0)) / 2048.0 : vec4(0.0); vLeaf = kind < 0.5 || kind > 5.5 ? 1.0 : 0.0; vSpot = uv; vAo = color.r;`:`vec2 cell = floor(uv1 * 65535.0 + 0.5); float rep = step(9.5, cell.x), shaft = step(9.5, cell.y); vTile = vec4((cell - 10.0 * vec2(rep, shaft)) / 4.0, 0.25, 0.25); vLeaf = shaft * 0.5 + (rep > 0.5 ? 0.0 : 1.0); vSpot = uv * 32.0; vAo = color.r; vRep = rep;`,o=`
varying vec2 vSpot; varying vec4 vTile; varying float vLeaf; varying float vAo; varying float vRep;`,s=t===`photo`?`vec2 k = vTile.z > 0.0 ? vTile.zw : vec2(1.0); vec4 leafTex = textureGrad(map, vTile.z > 0.0 ? vTile.xy + (fract(vSpot) * 0.98 + 0.01) * vTile.zw : vSpot, dFdx(vSpot) * k, dFdy(vSpot) * k); if (vTile.z > 0.0) leafTex.a = 1.0;`:`vec2 inner = vRep > 0.5 ? fract(vSpot) * 0.98 + 0.01 : clamp(vSpot, 0.004, 0.996); vec2 gx = dFdx(vSpot) * 0.25, gy = dFdy(vSpot) * 0.25; vec4 leafTex = textureGrad(map, vTile.xy + inner * 0.25, gx, gy); leafTex.a *= 1.0 + 0.14 * clamp(log2(min(length(gx), length(gy)) * 1024.0), 0.0, 3.0);`,c=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${i}${o}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\nvRep = 0.0; { ${a} }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>${o}`)},l=new gt({map:e,side:2,alphaTest:.42,alphaToCoverage:!0,vertexColors:!0});l.name=`quest-${t}-leaves`,l.onBeforeCompile=e=>{ks(e,n),c(e),e.vertexShader=e.vertexShader.replace(`#include <color_vertex>`,`vColor = vec4(1.0);
#ifdef USE_INSTANCING_COLOR
vColor.rgb = instanceColor.rgb;
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`${s}
        float shade = ${t===`photo`?`mix(vAo * 0.88 + 0.12, vAo * 0.38 + 0.62, vLeaf)`:`(vAo * 0.7 + 0.3) * mix(1.0, 0.6, vLeaf)`};
        diffuseColor = vec4(leafTex.rgb * vColor.rgb * shade${t===`kit`?` * (vLeaf > 0.4 && vLeaf < 0.6 ? vec3(0.42, 0.62, 0.3) : vec3(1.0))`:``}, leafTex.a);`).replace(`#include <color_fragment>`,``).replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;`).replace(`#include <opaque_fragment>`,`
        #if NUM_DIR_LIGHTS > 0
        float back = clamp(-dot(normal, directionalLights[0].direction), 0.0, 1.0);
        outgoingLight += diffuseColor.rgb * vec3(1.35, 1.2, 0.6) * directionalLights[0].color * (0.04 + 0.16 * back) * vLeaf * 0.318;
        #endif
        #include <opaque_fragment>`)},l.customProgramCacheKey=()=>`quest-leaves-${t}`;let u=new m({depthPacking:Ze,map:e,alphaTest:.4,side:2});return u.onBeforeCompile=e=>{c(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 color;`),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`${s} diffuseColor.a = leafTex.a;`)},u.customProgramCacheKey=()=>`quest-leaves-cast-${t}`,{seen:l,cast:u}}var wd=[0,20,40,80],$={x:246,z:374.8,yaw:-.37},Td=new URLSearchParams(location.search),Ed=e=>document.getElementById(e),Dd=Ed(`enter`),Od=Ed(`say`),kd=Ed(`bar`),Ad=Ed(`results`);ut.setURLModifier(sn);var jd=performance.now(),Md=0,Nd=`Loading`,Pd=Vl*2+90+16+1+1+3+5,Fd=e=>{Md++,e&&(Nd=e),kd.style.width=`${Math.min(100,100*Md/Pd)}%`,Od.textContent=`${Nd}  ·  ${Math.min(99,Math.round(100*Md/Pd))}%`},Id=()=>new Promise(e=>setTimeout(e));async function Ld(){let e=new Ea({antialias:!0,powerPreference:`high-performance`});e.setPixelRatio(1),e.toneMapping=7,e.setClearColor(0),Ed(`view`).append(e.domElement);let t=e.xr;t.enabled=!0,t.setReferenceSpaceType(`local-floor`),t.setFoveation(1);let n=new ee,r=new o(70,1,.08,1e3);n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!0;let i=new rs().setWorkerLimit(3).detectSupport(e);us.useWorkers(2);let a=new Na().setKTX2Loader(i).setMeshoptDecoder(us),[s,c,l]=await Promise.all([wu(i,()=>Fd(`Sky`)),Ds.load(i,()=>Fd(`Surfaces`)),ac.load(()=>Fd(`Ground`))]);e.toneMappingExposure=s.exposure;let u=c.material(s.haze),[d,f]=await Promise.all([Zl(a,c,u,s.haze,l.solid,()=>Fd(`Buildings`)),yd.load(a,s.haze,s.toSun,l.post.bind(l),()=>Fd(`Trees`))]),p=new du({trees:f,renderer:e,scene:n,camera:r,loader:a,place:d,ground:l,surfaces:c,surface:u,haze:s.haze,draw:()=>be()});n.add(tl(),d.root,f.root,s.dome,s.sun,s.sun.target,s.sky);let m=await l.settle([$.x,$.z]);Fd(`Ground`);let h={value:0},g=[...await l.land3d(c,u),...Eu(l.lakes(),s.haze,h)];for(let e of g)e.geometry.computeBoundingBox();n.add(...g);let _=new R(1e9,0,0),v=e=>{if(!(_.distanceToSquared(e)<4)){_.copy(e);for(let t of g)if(t.name===`land`){let n=t.geometry.boundingBox,r=e.z<-150&&n.min.x<65&&n.min.z<0&&n.max.z>-180,i=(e.z>395||e.x>310&&e.z>335)&&n.max.z>=325;t.visible=n.distanceToPoint(e)<(r||i?222:e.z>130&&e.x>145?105:130)}}};v(new R($.x,3,$.z)),Fd(`Ground`),i.dispose();let y=null,b=Object.values([()=>cn(()=>import(`./guests-DDlIptHv.js`),__vite__mapDeps([15,1,16,17,5,18]))])[0];if(b)try{y=await(await b()).loadGuests(e,{asset:sn,ground:l.height,walkable:l.walkable,camera:r,spaces:()=>l.spaces}),n.add(y.object)}catch(e){console.error(`guests`,e),Rd(`The guests did not load; the place works without them.`)}let x=null,S=null,C=null;if(y)try{let[e,t]=await Promise.all([cn(()=>import(`./grab-BOuQWlEk.js`),__vite__mapDeps([19,16,1,17,5])),cn(()=>import(`./grab-night-B_eo-Zu4.js`),__vite__mapDeps([20,21]))]);x=new e.Grab(y,{floor:l.height,walkable:l.walkable,open:l.clear,top:l.top,nowhere:l.nowhere}),S=new t.DayNoise,C=t.nightOf,await S.load(),x.noise=S;let[r,i]=await Promise.all([cn(()=>import(`./faces-vhqUw8oS.js`),[]),cn(()=>import(`./blood-CLMJ7hez.js`),__vite__mapDeps([22,1]))]),a=new r.Faces(l);await a.fill(d.root,Id),x.blood=new i.Blood(a,l.clear),n.add(x.blood.mesh)}catch(e){console.error(`grab`,e)}Fd(`Guests`);let w=new Du,T=[.8,1,1.2],E=null,D=null,O=1,k=y?20:0,A=new gs,j=async e=>{if(D?.updateTargetFrameRate&&(!D.supportedFrameRates||Array.from(D.supportedFrameRates).includes(e)))try{await D.updateTargetFrameRate(e),M(e)}catch{}},te=[],ne=``,re=()=>[...E?[`Halloween`,`monsters ${E.play.count}`]:[],`guests ${y?k:`none`}`,`trees ${N[1].options[N[1].at]}`,`Hollywood ${N[2].options[N[2].at]}`,`goal ${w.target}`,`sharpness ${je}`].join(`, `),ie=()=>{let e=w.report();e.seconds>3&&te.push({...e,setting:ne,preceding:w.beforeLongestWait()})},M=(e=w.target)=>{D&&(ie(),w.begin(e),ne=re())},N=[{label:`Guests`,options:y?wd.map(String):[`none`],at:+!!y,change:e=>{y&&(k=wd[e],y.setCount(k),M())}},{label:`Trees`,options:[`off`,`on`],at:1,change:e=>{f.root.visible=e===1,M()}},{label:`Hollywood`,options:[`off`,`on`],at:1,change:e=>{d.parts.hollywood.visible=e===1,M()}},{label:`Frames a second`,options:[`72`,`90`],at:0,change:e=>void j(e?90:72)},{label:`Sharpness`,note:`next visit`,options:[`0.8`,`1.0`,`1.2`],at:1,change:e=>{O=T[e],ce()}},{label:`Music`,options:[`off`,`on`],at:1,change:e=>{e||A.pause(),le.textContent=e?`Music on`:`Music off`,le.setAttribute(`aria-pressed`,String(e===1))}}];N.splice(5,0,{label:`Dark edges`,options:[`off`,`on`],at:1,change:e=>{I.vignetteOn=e===1}});let P={label:`Seated`,note:`standing height`,options:[`off`,`on`],at:0,change:e=>de(e===1)};N.push(P);let ae={label:`Always run`,note:`hold grip to walk`,options:[`off`,`on`],at:0,change:e=>{I.alwaysRun=e===1;try{localStorage.setItem(`quest-run`,String(e))}catch{}}};N.push(ae);let oe={label:`Halloween`,options:[`off`,`on`],at:0,change:e=>at(e===1)};N.push(oe),N.push({label:`Reset location`,options:[`Safe spot`],at:0,change:()=>{L.busy||Ge&&!He?.whole||L.begin(()=>{let e=`No open path yet. Try again.`;I.recover()?F.notice===e&&(F.notice=``):F.notice=e,F.draw()})}});let F=new $c(N),I=new Lc(e,r,n,{height:l.height,walkable:l.walkable,level:l.level},F),se=Ed(`sharp`);function ce(){[...se.querySelectorAll(`button`)].forEach((e,t)=>e.setAttribute(`aria-pressed`,String(T[t]===O)))}T.forEach((e,t)=>{let n=document.createElement(`button`);n.textContent=[`0.8 fast`,`1.0`,`1.2 sharp`][t],n.onclick=()=>{O=e,N[4].at=t,F.draw(),ce()},se.append(n)}),ce();let le=Ed(`mute`);le.onclick=()=>{V.at=1-V.at,V.change(V.at),F.draw()};let ue=Ed(`seat`);function de(e){I.sit(e),P.at=+!!e,F.draw(),ue.setAttribute(`aria-pressed`,String(e)),ue.textContent=`Seated ${e?`on`:`off`}`;try{localStorage.setItem(`quest-seated`,e?`1`:`0`)}catch{}}ue.onclick=()=>de(!I.seated);try{localStorage.getItem(`quest-seated`)===`1`&&de(!0),localStorage.getItem(`quest-run`)===`1`&&(ae.at=1,I.alwaysRun=!0,F.draw())}catch{}let fe=el(),L=new oc,pe=new sc;n.add(fe,L.mesh);let me=()=>{let e=$.yaw+.5;fe.position.set($.x-Math.sin(e)*2.5,l.height($.x,$.z)+1.81,$.z-Math.cos(e)*2.5),fe.rotation.y=e,fe.visible=!E,E&&(E.sign.position.copy(fe.position),E.sign.rotation.copy(fe.rotation),E.sign.visible=!0)};me(),r.position.set(0,1.65,0),I.rig.position.set($.x,l.height($.x,$.z),$.z),I.rig.rotation.y=$.yaw,f.update($.x,$.z,!0),y?.setCount(wd[wd.length-1]),y?.update(0,new R($.x,3,$.z),new R($.x,1.3,$.z)),n.updateMatrixWorld(!0),d.near(new R($.x,3,$.z),!0),Tu(e,s,new R(212,2,252),165,4096),await Id();let he=new al(n),ge=p.all.get(`citywalk`);await e.compileAsync(n,r),Fd(`Getting ready`),await Id();let _e=[],ve=[];n.traverse(e=>{e.frustumCulled&&=(_e.push(e),!1),e.visible||=(ve.push(e),!0)}),e.setSize(256,256,!1),pe.draw(e,r,.5,0),e.render(n,r);let ye={draws:e.info.render.calls,triangles:e.info.render.triangles};for(let e of _e)e.frustumCulled=!0;for(let e of ve)e.visible=!1;y?.setCount(k),n.background=new G(0),Fd(`Getting ready`);let be=()=>{if(t.isPresenting)return;let i=innerWidth,a=innerHeight;r.aspect=i/a,r.fov=60,r.updateProjectionMatrix(),e.setSize(i,a),e.render(n,r)};be(),addEventListener(`resize`,be);let xe=performance.now()-jd,Se=0,Ce=()=>{let e=``;if(E&&E.play.count>10){let t=E.play.count>15?15:10;E.play.setCount(t);let n=E.rows.find(e=>e.label===`Monsters`);n&&(n.at=n.options.indexOf(String(t))),e=`monsters down to `+t}else y&&k>20?(Qe(20),e=`guests down to 20`):f.far?(f.far=!1,f.update(I.head.x,I.head.z,!0),e=`far trees off`):O>.8&&(O=.8,N[4].at=0,ce(),e=`sharpness 0.8 at the next Enter VR`);e&&(we.push(e),F.notice=`Auto-adjusted  ·  ${e}`,F.draw(),M())},we=[],Te=0,Ee=0,z=0,De={draws:0,triangles:0},Oe=(i,a)=>{if(!a)return;let o=performance.now(),s=Math.min(.05,Math.max(0,(i-Ee)/1e3));if(Ee=i,z+=s,Te++,Ve.dark)pe.draw(e,r,We,s),Ve.tick();else{if(w.frame(o,D?.visibilityState===`hidden`,I.head,De),I.update(s),V.at&&(!E||E.sounds.on)&&D?.visibilityState===`visible`?A.tick(s,I.head.x,I.head.z,!!E):A.pause(),h.value=z,d.spin(z),he.tick(s,I.head,ge.state===`here`,r),d.near(I.head),v(I.head),f.update(I.head.x,I.head.z),E?.before(k),x&&(I.readHand(),x.update(s,I.hand,k,I.head,I.feet),I.busy=x.holding>=0,E||S.ears(I.head.x,I.head.y,I.head.z,r.matrixWorld.elements)),y?.update(s,I.head,I.feet),x?.blood?.update(s,y?.unseen),E?.update(s),e.render(n,r),De.draws=e.info.render.calls,De.triangles=e.info.render.triangles,Je>0&&(Je-=s)<=0&&E&&(E.sign.visible=!1),(fe.visible||E?.sign.visible&&Je<=0)&&(I.moved>.4||I.jumps>0)&&(fe.visible=!1,E&&(E.sign.visible=!1)),Se=t.isPresenting&&w.settled&&w.now<45&&D?.visibilityState===`visible`?Se+s:0,Se>5&&(Se=0,Ce()),Te%36==0&&F.object.visible){let e=Number.isFinite(w.worst)?w.worst:0;F.numbers(w.now,e,w.target,Math.round(xe/1e3),De.draws,De.triangles)}L.update(s),p.tick(I.head,z),Ve.tick(),w.scriptMs(performance.now()-o)}},ke={"front-lot":`Front gate`,hollywood:`Hollywood`,production:`Minion Land`,nyc:`New York`,sf:`San Francisco`,lagoon:`Central Park and lagoon`,diagon:`London and Diagon Alley`,expo:`World Expo`,springfield:`Springfield`,dreamworks:`DreamWorks`,citywalk:`CityWalk`,"ioa-poe":`Port of Entry`,"ioa-marvel":`Marvel Super Hero Island`,"ioa-toon":`Toon Lagoon`,"ioa-skull":`Skull Island`,"ioa-jurassic":`Jurassic Park`,"ioa-hogsmeade":`Hogsmeade`,"ioa-lost-continent":`Lost Continent`,"ioa-seuss":`Seuss Landing`},B=[],Ae=()=>{L.busy&&L.finish(),ie(),Ve.dark=!1,Je=0,Ge&&!E&&(Ge=!1,oe.at=0),$e();for(let e of te){let t=e.preceding,n=t&&ke[l.districtAt(t.x,t.z)],r=t?` · ${n??`Park`} <span class="coords">(x ${Math.round(t.x)}, z ${Math.round(t.z)})</span>`:``,i=t?`<br>Preceding frame · ${t.scriptMs.toFixed(1)} ms script · ${t.draws} draws · ${(t.triangles/1e6).toFixed(2)} M triangles for both eyes`:``,a=e.latePct>0&&e.latePct<.1?`&lt;0.1`:e.latePct.toFixed(1);B.push(`<div class="run">
        <div class="scores"><span><b>${e.average.toFixed(1)}</b> fps</span>
          <span>Worst second <b>${e.worst||`?`}</b></span><span><b>${a}%</b> late</span></div>
        <small>${Math.round(e.seconds)} seconds with ${e.setting}<br>
        Script ${e.scriptMs.toFixed(1)} ms avg. · longest wait ${Math.round(e.longestMs)} ms${r}${i}</small></div>`)}te=[],Ad.innerHTML=`<h2>Your visit in numbers</h2>${B.join(``)}<p><small>These results stay on this page. A photo of them helps. Loaded in ${(xe/1e3).toFixed(1)} seconds${we.length?`; turned down by itself: ${we.join(`, `)}`:``}.</small></p>`,Ad.hidden=!1,D=null,e.setAnimationLoop(null),A.pause(),x?.clear(),I.busy=!1,S?.end(),E?.left(),U(),Ie(),Dd.disabled=!1,Dd.textContent=E?`Enter Halloween again`:`Enter VR again`,setTimeout(be,100)},je=1,Me=async()=>{Dd.disabled=Ve.entering=!0,Ed(`note`).hidden=!0,V.at&&(!E||E.sounds.on)&&A.resume($.x,$.z);try{je=O,t.setFramebufferScaleFactor(O);let n=await navigator.xr.requestSession(`immersive-vr`,{requiredFeatures:[`local-floor`],optionalFeatures:[`layers`]});D=n;let r=()=>{n.visibilityState!==`visible`&&A.pause(),n.visibilityState===`hidden`&&w.suspend()};n.addEventListener(`visibilitychange`,r),n.addEventListener(`end`,()=>{n.removeEventListener(`visibilitychange`,r),Ae()},{once:!0}),I.begin($.x,$.z,$.yaw),I.moved=I.jumps=0,Se=0,me(),x?.clear(),E||S?.begin(),E?.enter(),Ee=performance.now(),w.begin(72),te=[],ne=re(),e.setAnimationLoop(Oe),await t.setSession(n),await j(N[3].at&&!E?90:72)}catch(e){console.error(e),A.pause(),Dd.disabled=!1,Rd(`VR did not start: ${e instanceof Error?e.message:String(e)}`)}Ve.entering=!1},V=N[6];Dd.onclick=()=>void Me();let Ne=Ed(`when`),H=()=>{try{return localStorage.getItem(`quest-night`)===`1`}catch{return!1}},U=()=>{Ne.setAttribute(`aria-pressed`,String(H())),Ne.textContent=`Halloween by ${H()?`night`:`day`}`};U(),Ne.onclick=()=>{if(E)E.light(!H()),be();else try{localStorage.setItem(`quest-night`,H()?`0`:`1`)}catch{}U()};let Pe=Ed(`trex`),Fe=()=>{try{return localStorage.getItem(`quest-trex`)!==`0`}catch{return!0}},Ie=()=>{Pe.setAttribute(`aria-pressed`,String(Fe())),Pe.textContent=`T. rex ${Fe()?`on`:`off`}`};Ie(),Pe.onclick=()=>Le(!Fe());let Le=e=>{try{localStorage.setItem(`quest-trex`,e?`1`:`0`)}catch{}Ie();let t=E,n=t?.rows.find(e=>e.label===`T. rex`);n&&n.at!==+!!e&&(n.at=+!!e,F.draw()),t&&(t.play.rex?t.play.rex.choose(e):e&&!t.whole&&(We=0,Ge=!0,t.larger(e=>{We=e}).then(()=>{Xe(),t.play.rex?.choose(Fe())})))},Re=Ed(`halloween`),ze=Ed(`trigger`),Be=ze.innerHTML,Ve=new Rc(()=>t.isPresenting),He=null,Ue=null,We=0,Ge=!1,Ke=!1,qe=k,Je=0;Ve.asked=()=>Ge,Ve.needDark=()=>{D&&Ge&&!L.busy&&L.begin(()=>{D&&Ge&&(pe.begin(),Ve.dark=!0,Ye=performance.now())})};let Ye=0,Xe=()=>{Ve.dark&&(Ve.dark=!1,Ze=performance.now()-Ye,Ee=performance.now(),M())},Ze=0,Qe=e=>{if(!y)return;k=e,y.setCount(e),N[0].at=wd.indexOf(e);let t=E?.rows.find(e=>e.label===`Guests`);t&&(t.at=wd.indexOf(e))},$e=()=>{let e=Math.round(We*20)*5;if(Ge&&!He?.whole){let t=`getting ready ${Math.min(99,e)}%`;t!==oe.says&&(oe.says=t,oe.part=We,F.draw())}else oe.says&&(delete oe.says,delete oe.part,F.draw());Re.disabled&&!He?.whole&&(kd.style.width=`${Math.min(100,100*We)}%`,Od.textContent=`Halloween … ${Math.min(99,Math.round(100*We))}%`)},et=()=>{F.notice.startsWith(`Auto-adjusted  ·  monsters down to`)&&(F.notice=``),M()},tt=()=>Ue??=(async()=>{let{loadHalloween:t}=await cn(async()=>{let{loadHalloween:e}=await import(`./mode-CUTBc2Xu.js`);return{loadHalloween:e}},__vite__mapDeps([23,24,1,2,25,21,5,16,17,18]));return await Ve.rest(),He=await t({renderer:e,scene:n,camera:r,day:s,place:d.root,trees:f.root,lands:p,guests:y,ground:l,mover:I,start:$,rows:N,pace:Ve,populationChanged:et,big:e=>Le(e),count:e=>{Qe(e),M()},woods:e=>{f.far=e,f.update(I.head.x,I.head.z,!0)},trees2:e=>{e?f.update($.x,$.z,!0):f.update(I.head.x,I.head.z,!0)}},e=>{We=e*(Ke?.7:1),$e()})})().catch(e=>{throw Ue=null,We=0,e}),nt=async()=>{Fe()&&!He?.whole&&(cn(()=>import(`./files-B70Rrf5U.js`).then(e=>e.rexAhead()),__vite__mapDeps([25,1,21])).catch(()=>{}),cn(()=>import(`./trex-D9G99__A.js`),__vite__mapDeps([26,24,1,2,25,21])).catch(()=>{})),Ke=!0,await(await tt()).larger(e=>{We=.7+.3*e,$e()})},rt=e=>{let t=r.matrixWorld.elements,n=Math.atan2(t[8],t[10])+.42;e.position.set(I.head.x-Math.sin(n)*1.9,I.head.y-.12,I.head.z-Math.cos(n)*1.9),e.rotation.y=n,e.visible=!0,Je=9},it=e=>{if(e!==!!E){if(x?.clear(),I.busy=!1,x&&(x.night=null,x.noise=S),e){qe=k,E=He,Qe(80),E.set(!0);let e=x&&E.play&&C?.(E.play,e=>x.shot(e));x&&e&&(x.night=e.night,x.noise=e.noise)}else E.set(!1),E=null,Qe(qe),f.update(I.head.x,I.head.z,!0);document.documentElement.toggleAttribute(`data-haunted`,e),oe.at=+!!e,Od.textContent=e?`Halloween is ready.`:`Ready to explore`,ze.innerHTML=e?`<b>Right trigger</b> shoots. <b>B</b> changes weapons. Use <b>Encounter</b> and <b>Summon</b> on the wrist. Hold the trigger for Stay Puft’s Proton Pack. Push the <b>right stick forward</b> and release to jump.`:Be,F.show(E?E.rows:N),Re.textContent=e?`Leave Halloween`:`Halloween`,Dd.textContent=e?`Enter Halloween`:`Enter VR`,D&&(fe.visible=!1,E?(rt(E.sign),S?.end(),E.enter()):S?.begin(),j(N[3].at&&!E?90:72),M())}},at=e=>{Ge=e,L.busy?(oe.at=+!!E,Ge=!!E,$e()):He?.whole||!e?($e(),e!==!!E&&L.begin(()=>it(e))):($e(),nt().then(()=>{$e(),Ge&&!E&&D&&Ve.dark?(it(!0),Xe()):Ge&&!E&&D&&!L.busy?L.begin(()=>it(!0)):!E&&!L.busy&&(Ge=!1,oe.at=0,F.draw()),Ge||Xe()},e=>{console.error(e),Xe(),Ge=!1,oe.at=0,oe.says=`did not load`,delete oe.part,F.draw()}))};Re.onclick=async()=>{if(Re.disabled=Dd.disabled=!0,Ge=!1,delete oe.says,delete oe.part,E){it(!1),me(),be(),Od.textContent=`Ready to explore`,Re.disabled=Dd.disabled=!1;return}let e=kd.parentElement;e.hidden=!1,Ed(`note`).hidden=!0,$e(),Ve.hurry=!0;try{await nt(),it(!0),y?.update(0,new R($.x,3,$.z),new R($.x,1.3,$.z)),me(),be(),Od.textContent=`Halloween is ready.`}catch(e){console.error(e),E&&it(!1),Od.textContent=`Halloween did not load.`,Rd(e instanceof Error?e.message:String(e))}Ve.hurry=!1,e.hidden=!0,Re.disabled=!1,Dd.disabled=!ct};let ot=()=>{let e=navigator.connection;return!!e&&(!!e.saveData||!!e.metered||e.type===`cellular`||/2g|3g/.test(e.effectiveType??``))},st=()=>{let e=0,t=0,n=e=>console.warn(`Halloween is not ready`,e),r=setInterval(()=>{Ue?clearInterval(r):ot()||(!D&&!Ve.entering?++t>1&&tt().then($e,n):(e=p.calm?e+1:0,e===8&&cn(()=>import(`./files-B70Rrf5U.js`).then(e=>e.filesAhead()),__vite__mapDeps([25,1,21])).catch(n)))},1e3)};kd.parentElement.hidden=!0;let ct=await Promise.race([navigator.xr?.isSessionSupported(`immersive-vr`).catch(()=>!1)??!1,new Promise(e=>setTimeout(e,5e3,!1))]);Od.textContent=ct?`Ready to explore`:`To enter VR, open this page on your Quest.`,Dd.disabled=!ct,Dd.textContent=ct?`Enter VR`:`No headset found`,Re.hidden=Ne.hidden=Pe.hidden=!ct,document.querySelector(`.settings`).inert=!ct,document.querySelector(`.settings`).hidden=!ct,ct||(document.documentElement.dataset.flat=`1`),Object.assign(window,{__quest:{music:A,renderer:e,scene:n,camera:r,mover:I,panel:F,switches:N,stats:w,ground:l,place:d,nearGround:v,trees:f,guests:y,grab:x,all:ye,floor:m,loadMs:xe,seen:De,START:$,lands:p,pace:Ve,fade:L,get night(){return E},get made(){return He},get part(){return We},get darkMs(){return Ze}}}),document.documentElement.dataset.ready=`1`,p.begin(new R($.x,3,$.z)),ct&&!Td.has(`day`)&&st()}function Rd(e){let t=Ed(`note`);t.textContent=e,t.hidden=!1}Td.has(`flat`)?location.replace(`./?flat`):Ld().catch(e=>{console.error(e),Od.textContent=`This did not load.`,Rd(e instanceof Error?e.message:String(e)),Dd.textContent=`Not ready`,document.documentElement.dataset.ready=`failed`});export{Bs as a,us as c,ja as d,Da as f,X as i,rs as l,q as m,el as n,ws as o,ka as p,Bc as r,ks as s,Tu as t,Na as u};