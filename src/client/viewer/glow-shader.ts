import * as THREE from 'three';
import { createPackedSpots, MAX_SPOTS, type PackedSpots } from './hot-spots';
import type { HuePalette } from './palette';

/** One viewer's spot uniforms. Every glowing material in that viewer holds these same objects, so one write per frame reaches all of them. */
export interface GlowUniforms {
  uSpotCount: THREE.IUniform<number>;
  uSpotPosRadius: THREE.IUniform<Float32Array>;
  uSpotParams: THREE.IUniform<Float32Array>;
  uHueBase: THREE.IUniform<THREE.Color[]>;
  uHueCore: THREE.IUniform<THREE.Color[]>;
  /** How far a hot spot pulls a translucent surface toward opaque, so the glow is not diluted by the surface's opacity. */
  uGlowLift: THREE.IUniform<number>;
}

const HUE_ORDER = ['ache', 'sharp', 'source'] as const;

export function createGlowUniforms(hues: HuePalette): GlowUniforms {
  const packed = createPackedSpots();
  const uniforms: GlowUniforms = {
    uSpotCount: { value: 0 },
    uSpotPosRadius: { value: packed.posRadius },
    uSpotParams: { value: packed.params },
    uHueBase: { value: HUE_ORDER.map(() => new THREE.Color()) },
    uHueCore: { value: HUE_ORDER.map(() => new THREE.Color()) },
    uGlowLift: { value: 0.88 },
  };
  setGlowHues(uniforms, hues);
  return uniforms;
}

export function setGlowHues(uniforms: GlowUniforms, hues: HuePalette): void {
  HUE_ORDER.forEach((hue, i) => {
    uniforms.uHueBase.value[i]!.set(hues[hue].base);
    uniforms.uHueCore.value[i]!.set(hues[hue].core);
  });
}

export function writeSpots(uniforms: GlowUniforms, packed: PackedSpots): void {
  uniforms.uSpotCount.value = packed.count;
  uniforms.uSpotPosRadius.value.set(packed.posRadius);
  uniforms.uSpotParams.value.set(packed.params);
}

export interface GlowOptions {
  /** Extra opacity at grazing angles; gives translucent skin a frosted silhouette. */
  rim: number;
}

const VERTEX_DECLARATIONS = /* glsl */ `
varying vec3 vGlowWorld;`;

const VERTEX_BODY = /* glsl */ `
vGlowWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`;

const FRAGMENT_DECLARATIONS = /* glsl */ `
#define GLOW_SPOTS ${MAX_SPOTS}
uniform int uSpotCount;
uniform vec4 uSpotPosRadius[GLOW_SPOTS];
uniform vec4 uSpotParams[GLOW_SPOTS];
uniform vec3 uHueBase[3];
uniform vec3 uHueCore[3];
uniform float uGlowLift;
varying vec3 vGlowWorld;`;

// Glow is a tint toward a saturated hue plus a little emission, not pure additive light: on a white page additive light
// only pushes a pale surface toward white and loses contrast, while the tint keeps the 3:1 the palette is chosen for.
const fragmentBody = ({ rim }: GlowOptions) => /* glsl */ `
{
  float glowSum = 0.0;
  vec3 glowColor = vec3(0.0);
  for (int i = 0; i < GLOW_SPOTS; i++) {
    if (i >= uSpotCount) break;
    vec4 at = uSpotPosRadius[i];
    vec4 p = uSpotParams[i];
    float d = distance(vGlowWorld, at.xyz);
    float r = max(at.w, 0.001);
    float k;
    if (p.z < 0.5) {
      float u = d / r;
      k = u < 1.6 ? exp(-2.4 * u * u) : 0.0;
    } else {
      float band = (d - r) / clamp(r * 0.1, 0.004, 0.01);
      k = exp(-band * band);
    }
    k *= p.x;
    int hue = int(p.y + 0.5);
    glowColor += mix(uHueBase[hue], uHueCore[hue], smoothstep(0.6, 1.0, k)) * k;
    glowSum += k;
  }
  float glow = clamp(glowSum, 0.0, 1.0);
  if (glowSum > 0.0) glowColor /= glowSum;
  diffuseColor.rgb = mix(diffuseColor.rgb, glowColor, glow * 0.9);
  diffuseColor.a = mix(diffuseColor.a, 1.0, glow * uGlowLift);
  totalEmissiveRadiance += glowColor * glow * 0.35;
  float facing = abs(dot(normal, normalize(vViewPosition)));
  diffuseColor.a = min(1.0, diffuseColor.a + ${rim.toFixed(3)} * pow(1.0 - facing, 3.0));
}`;

/** Injects the hot-spot glow into a standard material. Materials with the same options share one compiled program. */
export function addGlow(material: THREE.MeshStandardMaterial, uniforms: GlowUniforms, options: GlowOptions): void {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>${VERTEX_DECLARATIONS}`)
      .replace('#include <project_vertex>', `#include <project_vertex>${VERTEX_BODY}`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>${FRAGMENT_DECLARATIONS}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>${fragmentBody(options)}`);
  };
  material.customProgramCacheKey = () => `glow:${options.rim}`;
}
