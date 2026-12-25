// Pontos visuais de cada tipo (metros, eixos do avião: frente, direita, baixo): escapes, câmaras exteriores e equipamento de placa.
const A320 = { eng: [2.2, 5.75, 1.78], ex: -3.2, fire: -1.6, span: 17.5, S: 1, lift: 1.5, asa: [2.35, 1.35, 5.5, -1.15, -.16], motor: [-9.6, .1, -8.6, -2.55, -.18], trem: [-1.2, -2.35, -7.5, 0, -.08], porta: [11.95, 3.95, 0], sv: { truck: [4, 13.5], belt: [6.6, 6.4], dolly: [9.5, 12], gpu: [17.4, 2.4], stairs: [11.95, 5.55], tug: 17.74, cones: 1, h: 1 } };
export const VIS = {
  c172: { eng: [1.6, 0, .4], ex: 1.5, fire: 1.6, span: 5.25, S: .27, lift: .5, asa: [1.05, .75, 2.6, -.55, .02], motor: [-1.5, .9, -3.6, -2.5, -.18], trem: [-1.6, -.95, -2.6, .5, -.03] },
  a320: A320,
  a321: { ...A320, S: 1.12, porta: [16.2, 3.95, 0], sv: { ...A320.sv, belt: [9.6, 6.4], dolly: [12.5, 12], gpu: [21.7, 2.4], stairs: [16.2, 5.55], tug: 21.97 } },
  a330: { eng: [4.6, 9.37, 2.25], ex: -3.1, fire: -.8, span: 31.4, S: 1.72, lift: 2, asa: [3.4, 2.1, 7.6, -1.12, -.15], motor: [-15.4, .6, -14.2, -2.55, -.14], trem: [-2.0, -3.05, -11.6, 0, -.05], porta: [24.05, 4.8, 1.28], sv: { truck: [2, 15.5], belt: [14.4, 7.3], dolly: [18.4, 13.5], gpu: [28.6, 3], stairs: [24.05, 6.4], tug: 29.6, cones: 1.75, h: 1.37 } },
  atr72: { eng: [2.95, 4.05, -1.3], ex: .3, exY: .75, fire: .6, span: 13.5, S: .76, lift: .9, asa: [1.62, .55, 7.4, -.62, .1], motor: [-8.4, 2.3, -7.6, -2.42, -.12], trem: [-.95, -1.28, -6.2, 0, -.06], sv: { truck: [-2.5, 9.6], belt: [7.95, -5.6], dolly: [12, -11], gpu: [15.4, 2.6], tug: 16.4, cones: .72, h: .62 } }
};
