// Campo topografico fluido (seção Serviços). Linhas iso de ruido domain-warped
// que fluem; acendem azul perto do servico ativo e ficam mais densas a direita
// (assimetria). Tom-sobre-tom em neutro quente: sentido, nao gritado, e a coluna
// de texto (esquerda) fica calma o suficiente pra ler.

export const kineticVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const kineticFragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uActive;
  uniform float uCount;
  uniform vec2 uPointer;
  uniform float uAspect;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 5; i++) {
      v += amp * noise(p);
      p *= 2.0;
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = vec2(uv.x * uAspect, uv.y);

    float t = uTime * 0.05;
    vec2 q = vec2(fbm(p * 1.5 + t), fbm(p * 1.5 + vec2(5.2, 1.3) - t));
    float n = fbm(p * 2.1 + q * 1.7 + t);

    // ondulacao sutil seguindo o cursor
    float d = distance(vec2(uv.x * uAspect, uv.y),
                       vec2(uPointer.x * uAspect, uPointer.y));
    n += 0.05 * sin(d * 20.0 - uTime * 1.4) * smoothstep(0.55, 0.0, d);

    // linhas iso finas
    float bands = n * 7.0;
    float line = abs(fract(bands) - 0.5);
    float iso = smoothstep(0.055, 0.0, line);

    // banda do servico ativo acende
    float activeY = 1.0 - (uActive + 0.5) / uCount;
    float focus = smoothstep(0.3, 0.0, abs(uv.y - activeY));

    // densidade cresce pra direita (coluna de texto a esquerda fica calma)
    float dens = mix(0.28, 1.0, smoothstep(0.05, 0.92, uv.x));

    vec3 bg = vec3(0.980, 0.972, 0.957);
    vec3 warm = vec3(0.901, 0.886, 0.858);
    vec3 blue = vec3(0.0, 0.439, 0.953);
    vec3 lineCol = mix(warm, blue, focus * 0.85);

    float a = iso * dens * (0.45 + 0.55 * focus);
    vec3 col = mix(bg, lineCol, a);
    gl_FragColor = vec4(col, 1.0);
  }
`;
