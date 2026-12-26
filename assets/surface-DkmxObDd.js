import{Kn as e,b as t,kt as n,mt as r,pt as i,xr as a,zn as o}from"./three.core-C8XJ6eKg.js";import{t as s}from"./asset-route-BvRvbV4r.js";var c={walk:{src:`polyhaven/concrete_pavement`,tint:`#a29b8f`},asphalt:{src:`polyhaven/asphalt_02`,tint:`#56575a`},concrete:{src:`polyhaven/concrete_floor_worn_001`,tint:`#a8a49c`},"brick-red":{src:`polyhaven/red_brick_03`},"brick-light":{src:`polyhaven/brick_wall_02`},"brick-pavers":{src:`polyhaven/stenciled_brick_floor`,tint:`#a5675b`},stucco:{src:`polyhaven/beige_wall_001`,tint:`#d6cbb8`},"stucco-smooth":{src:`polyhaven/white_plaster_02`,tint:`#dcd6cb`,contrast:.35},limestone:{src:`polyhaven/sandstone_blocks_08`,tint:`#cfc6b4`},"roof-membrane":{src:`polyhaven/bitumen`,tint:`#8c8a86`,paint:!0,contrast:.5},"paint-metal":{src:`polyhaven/green_metal_rust`,tint:`#2c3a2f`,paint:!0,contrast:.3},"metal-siding":{src:`polyhaven/box_profile_metal_sheet`,tint:`#c9c2b2`,paint:!0},turf:{src:`ambientcg/Grass001`},"wood-planks":{src:`polyhaven/weathered_brown_planks`,tint:`#7a6550`},"roof-clay":{src:`polyhaven/clay_roof_tiles_02`,tint:`#a65a3a`},"walk-stamped":{src:`polyhaven/stone_tiles_02`,tint:`#a39c90`,contrast:.5}},l={"brick-taupe":`brick-light`,"brick-brown":`brick-red`,brownstone:`limestone`,"stucco-sand":`stucco`,"roof-shingle":`roof-membrane`,"wood-siding":`wood-planks`,sidewalk:`walk`,"plaza-checker":`walk`,"bigfire-rock":`limestone`,"plaster-aged":`stucco`},u={"brick-taupe":`#ada291`,brownstone:`#6e5446`,"stucco-sand":`#d4cab8`,"roof-shingle":`#5f5d59`,"wood-siding":`#e4dfd2`,sidewalk:`#9e9b93`,"plaza-checker":`#9a6e60`,"bigfire-rock":`#d8d4c8`},d=Object.keys(c),f=512;async function p(e,t,n){let r=await fetch(s(e),{headers:{Range:`bytes=${t}-${n}`}});if(!r.ok)throw Error(`${e}: ${r.status}`);let i=new Uint8Array(await r.arrayBuffer());return r.status===206?i:i.subarray(t,n+1)}async function m(e,t){let n=e.split(`/`).pop();for(let r of[`lo`,`mid`]){let i=`/assets/${e}/${n}-${r}.glb`,a=await p(i,0,8191),o=new DataView(a.buffer,a.byteOffset).getUint32(12,!0),s=JSON.parse(new TextDecoder().decode(o+20<=a.length?a.subarray(20,20+o):await p(i,20,19+o))),c=s.materials[0],l=s.textures[c.pbrMetallicRoughness.baseColorTexture.index],u=s.bufferViews[s.images[l.extensions?.KHR_texture_basisu?.source??l.source].bufferView],d=28+o+(u.byteOffset??0);if(new DataView((await p(i,d,d+31)).slice().buffer).getUint32(20,!0)<f)continue;let m=(await p(i,d,d+u.byteLength-1)).slice().buffer;return{map:await new Promise((e,n)=>t.parse(m,e,n)),tile:c.extras.tileSizeM,mean:c.extras.meanColor}}throw Error(`${e}: no ${f} px copy`)}var h=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],g=class s{array;uniforms;finishes=new Map;constructor(e,t){this.array=e,this.uniforms={uPhotos:{value:e},uRatio:{value:t}}}static async load(n,l){let u=await Promise.all(d.map(e=>m(c[e].src,n).then(e=>(l(),e)))),p=u[0].map,g=[],_=u.map(({map:e})=>e.mipmaps.findIndex(e=>e.width<=f)),v=Math.min(...u.map(({map:e},t)=>e.mipmaps.length-_[t]));for(let e=0;e<v;e++){let t=u.map(({map:t},n)=>t.mipmaps[_[n]+e]),n=t[0].data.byteLength,r=new Uint8Array(n*t.length);t.forEach((e,t)=>{if(e.data.byteLength!==n||u[t].map.format!==p.format)throw Error(`${d[t]}: its photo does not fit the array`);r.set(e.data,t*n)}),g.push({data:r,width:t[0].width,height:t[0].height})}let y=new t(g,f,f,d.length,p.format,p.type);y.colorSpace=e,y.wrapS=y.wrapT=o,y.magFilter=i,y.minFilter=r,y.anisotropy=4,y.needsUpdate=!0;let b=u.map(({mean:e},t)=>{let n=c[d[t]],r=n.contrast??1;return n.paint?new a(1/h(e),0,0,-r):new a(1/e[0],1/e[1],1/e[2],r)}),x=new s(y,b);d.forEach((e,t)=>x.finishes.set(e,{layer:t,tile:u[t].tile,tint:c[e].tint??null,mean:u[t].mean}));for(let e of u)e.map.dispose();return x}finish(e){let t=this.finishes.get(e);if(t)return t;let n=this.finishes.get(l[e]??``);return n?{...n,tint:u[e]??n.tint}:null}material(e){let t=new n({vertexColors:!0});return t.name=`quest-surface`,t.onBeforeCompile=t=>{Object.assign(t.uniforms,this.uniforms,e),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 uvl;
varying vec2 vPlace;
flat varying float vLayer;
varying vec3 vAt;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vPlace = uvl.xy; vLayer = uvl.z; vAt = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\nuniform mediump sampler2DArray uPhotos;\nuniform vec4 uRatio[${d.length}];\nvarying vec2 vPlace;\nflat varying float vLayer;\nvarying vec3 vAt;\n${_}`).replace(`#include <color_fragment>`,`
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
          #include <opaque_fragment>`)},t.customProgramCacheKey=()=>`quest-surface`,t}},_=`
uniform vec3 uHaze; uniform vec3 uHazeSun; uniform vec3 uSun; uniform float uHazeM;
vec3 haze(vec3 c, vec3 at) {
  vec3 d = at - cameraPosition; float far = length(d);
  return mix(c, mix(uHaze, uHazeSun, pow(max(dot(d / max(far, 0.001), uSun), 0.0), 2.0)), 1.0 - exp(-far / uHazeM));
}
`;function v(e,t){Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vAt;`).replace(`#include <project_vertex>`,`#include <project_vertex>
      #ifdef USE_INSTANCING
      vAt = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
      #else
      vAt = (modelMatrix * vec4(transformed, 1.0)).xyz;
      #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vAt;\n${_}`).replace(`#include <opaque_fragment>`,`outgoingLight = haze(outgoingLight, vAt);
#include <opaque_fragment>`)}export{p as n,v as r,g as t};