// Dados das aeronaves (SI). Eixos do corpo: x frente, y direita, z baixo; origem a 25% da corda média, no eixo da fuselagem.
// Fontes: valores publicados nos manuais/fichas de tipo; coeficientes aerodinâmicos estimados e afinados por ensaio em voo simulado.
import { KT, FT, D2R } from '../core/geo.js';
export const AIRCRAFT = {
  c172: {
    id: 'c172', nome: 'Cessna 172S Skyhawk', curto: 'C172', cat: 'Ligeiro monomotor', icao: 'C172',
    len: 8.28, span: 11.0, height: 2.72, S: 16.17, mac: 1.49,
    oew: 767, mtow: 1157, mlw: 1157, mzfw: 1157, fuelMax: 144, fuelDens: 0.72, paxMax: 3, paxKg: 77, cargoMax: 54, crew: 77,
    I: [1285, 1825, 2667], Iref: 1050, cgEmpty: 0.02,
    stations: { crew: 0.05, pax: [[-0.02, 1], [-0.95, 2]], cargo: [[-1.6, 1]], fuel: -0.25 },
    wing: { a: 4.75, cl0: 0.33, aStall: 14.6 * D2R, tip: -1.6 * D2R, dihedral: 0.092, z: -0.95, sweepX: 0, taper: 0.75, K: 0.058, cd0: 0.0305, cm0: -0.045, ail: 0.34, ailStrips: [0, 0, 0.55, 1], flapStrips: [1, 1, 0.1, 0], mcrit: 0.9, spDrag: 0, spLift: 0 },
    htail: { S: 3.1, x: -4.65, z: -0.15, a: 3.9, it: -1.7 * D2R, tau: 0.27, trim: 0.13 },
    vtail: { S: 1.75, x: -4.75, z: -0.95, a: 2.6, tau: 0.17 },
    fus: { cm: 0.42, cn: 0.055, side: 0.35 },
    flaps: [{ n: '0°', dcl: 0, da: 0, cd: 0, cm: 0, vfe: 999 }, { n: '10°', dcl: 0.22, da: -0.005, cd: 0.008, cm: -0.02, vfe: 110 * KT }, { n: '20°', dcl: 0.42, da: -0.015, cd: 0.02, cm: -0.035, vfe: 85 * KT }, { n: '30°', dcl: 0.55, da: -0.022, cd: 0.036, cm: -0.045, vfe: 85 * KT }], flapRate: 1 / 3,
    eng: [{ type: 'piston', x: 1.9, y: 0, z: 0, P: 134200, D: 1.93, rpmMax: 2700 }],
    gear: [
      { n: 'Roda do nariz', x: 1.25, y: 0, z: 1.36, k: 21000, c: 1900, max: 0.24, R: 0.19, steer: 1, brake: 0, m: 5 },
      { n: 'Roda esquerda', x: -0.42, y: -1.27, z: 1.36, k: 40000, c: 3300, max: 0.26, R: 0.21, steer: 0, brake: 1, m: 8 },
      { n: 'Roda direita', x: -0.42, y: 1.27, z: 1.36, k: 40000, c: 3300, max: 0.26, R: 0.21, steer: 0, brake: 2, m: 8 }],
    fixedGear: true, gearCd: 0, tyrePsi: 38, brakeMax: 2500, steerMax: 28 * D2R, steerV: 25,
    points: [{ n: 'asa', x: -0.1, y: -5.5, z: -1.1 }, { n: 'asa', x: -0.1, y: 5.5, z: -1.1 }, { n: 'cauda', x: -4.9, y: 0, z: 0.22 }, { n: 'nariz', x: 2.1, y: 0, z: 0.45 }, { n: 'motor', x: 1.95, y: 0, z: 0.98 }, { n: 'fuselagem', x: -0.5, y: 0, z: 0.62 }, { n: 'cauda', x: -5.6, y: 0, z: -1.45 }],
    ld: [0.9, 1.9, 2.9, 4.2], // m/s: suave, normal, dura, perigosa; acima = colapso
    lim: { vne: 163 * KT, vno: 129 * KT, mmo: 0.5, nz: [-1.52, 3.8], nzFlap: [0, 3], ceil: 14000 * FT, vs0: 40 * KT, xw: 15 * KT, icing: false },
    perf: { vr: 55, vref: 62, v2: 70, climb: 76, cruise: 110, desc: 105, cruiseTas: 118, cruiseFt: 6500, maxFt: 12500, toDist: 500, ldDist: 420, minRwy: 500, minWid: 8, unpaved: true, burn: 28, climbBurn: 4, climbFpm: 550, apprFlap: 3, mcruise: 0 },
    flexK: 0.05, flexW: 14, fam: 'c172', big: false, R: 6, rev: false, fbw: false, retr: false, spoilers: false, apName: 'KAP 140', autoland: false, athr: false, press: false,
    eye: [0.28, -0.29, -0.62], freq: 3.5
  },
  a320: {
    id: 'a320', nome: 'Airbus A320neo', curto: 'A320neo', cat: 'Médio curso, dois turbofans', icao: 'A20N',
    len: 37.57, span: 35.8, height: 11.76, S: 122.6, mac: 4.19,
    oew: 44300, mtow: 79000, mlw: 67400, mzfw: 64300, fuelMax: 19050, fuelDens: 0.803, paxMax: 180, paxKg: 84, cargoMax: 9400, crew: 500,
    I: [1.25e6, 3.1e6, 4.2e6], Iref: 64000, cgEmpty: 0.05,
    stations: { crew: 13, pax: [[7.5, 60], [-0.5, 60], [-9, 60]], cargo: [[6.5, 0.42], [-7.5, 0.58]], fuel: -0.35 },
    wing: { a: 5.25, cl0: 0.27, aStall: 14.2 * D2R, tip: -2.2 * D2R, dihedral: 0.09, z: 0.9, sweepX: 0.27, taper: 0.3, K: 0.0365, cd0: 0.0182, cm0: -0.06, ail: 0.2, ailStrips: [0, 0, 0.25, 1], flapStrips: [1.12, 1.12, 1.1, 0.55], mcrit: 0.775, spDrag: 0.045, spLift: 0.55 },
    htail: { S: 31, x: -17.6, z: -1.0, a: 4.1, it: -0.6 * D2R, tau: 0.3, trim: 0.21 },
    vtail: { S: 21.5, x: -16.6, z: -4.3, a: 3.0, tau: 0.27 },
    fus: { cm: 0.75, cn: 0.09, side: 0.7 },
    flaps: [{ n: '0', dcl: 0, da: 0, cd: 0, cm: 0, vfe: 999 }, { n: '1+F', dcl: 0.38, da: 0.075, cd: 0.013, cm: -0.05, vfe: 215 * KT }, { n: '2', dcl: 0.62, da: 0.085, cd: 0.022, cm: -0.08, vfe: 200 * KT }, { n: '3', dcl: 0.8, da: 0.085, cd: 0.035, cm: -0.1, vfe: 185 * KT }, { n: 'FULL', dcl: 1.0, da: 0.075, cd: 0.06, cm: -0.12, vfe: 177 * KT }], flapRate: 1 / 8,
    eng: [{ type: 'fan', x: 2.2, y: -5.75, z: 1.75, T: 120600, n1Idle: 19.5, n1Max: 90, bpr: 11 }, { type: 'fan', x: 2.2, y: 5.75, z: 1.75, T: 120600, n1Idle: 19.5, n1Max: 90, bpr: 11 }],
    gear: [
      { n: 'Trem do nariz', x: 11.24, y: 0, z: 4.0, k: 330000, c: 60000, max: 0.4, R: 0.38, steer: 1, brake: 0, m: 90 },
      { n: 'Trem esquerdo', x: -1.45, y: -3.795, z: 4.05, k: 1150000, c: 210000, max: 0.47, R: 0.57, steer: 0, brake: 1, m: 520 },
      { n: 'Trem direito', x: -1.45, y: 3.795, z: 4.05, k: 1150000, c: 210000, max: 0.47, R: 0.57, steer: 0, brake: 2, m: 520 }],
    fixedGear: false, gearCd: 0.019, gearTime: 11, tyrePsi: 200, brakeMax: 155000, steerMax: 75 * D2R, steerV: 40,
    points: [{ n: 'asa', x: -4.2, y: -17.8, z: -0.6 }, { n: 'asa', x: -4.2, y: 17.8, z: -0.6 }, { n: 'motor', x: 2.6, y: -5.75, z: 3.1 }, { n: 'motor', x: 2.6, y: 5.75, z: 3.1 }, { n: 'cauda', x: -15.6, y: 0, z: 0.85 }, { n: 'nariz', x: 15.8, y: 0, z: 0.9 }, { n: 'fuselagem', x: 5, y: 0, z: 2.1 }, { n: 'fuselagem', x: -6, y: 0, z: 2.1 }, { n: 'cauda', x: -19, y: 0, z: -7.6 }],
    ld: [1.0, 2.2, 3.05, 4.6],
    lim: { vne: 350 * KT, vno: 350 * KT, mmo: 0.82, nz: [-1, 2.5], nzFlap: [0, 2], ceil: 39800 * FT, vs0: 106 * KT, xw: 38 * KT, icing: true, vle: 280 * KT, vlo: 250 * KT },
    perf: { vr: 140, vref: 134, v2: 145, climb: 290, cruise: 290, desc: 280, cruiseTas: 450, cruiseFt: 36000, maxFt: 39000, toDist: 1950, ldDist: 1500, minRwy: 1500, minWid: 28, unpaved: false, burn: 2150, climbBurn: 1500, climbFpm: 2000, apprFlap: 4, mcruise: 0.78, fuel0: 2600, sp: { s: 205, f: 180, v: [212, 195, 180, 172], ga: 170, gaF: 2, turb: 265, rot: 9.2, rev: 36, d: 1 } },
    flexK: 1.15, flexW: 9, fam: 'a320', big: true, R: 19, rev: true, fbw: true, retr: true, spoilers: true, apName: 'FMGC', autoland: true, athr: true, press: true,
    eye: [13.86, -0.53, -1.0], freq: 1
  },
  a321: {
    id: 'a321', nome: 'Airbus A321neo', curto: 'A321neo', cat: 'Médio curso, dois turbofans, fuselagem longa', icao: 'A21N',
    len: 44.51, span: 35.8, height: 11.76, S: 128, mac: 4.19,
    oew: 50100, mtow: 97000, mlw: 79200, mzfw: 75600, fuelMax: 18890, fuelDens: 0.803, paxMax: 220, paxKg: 84, cargoMax: 13500, crew: 600,
    I: [1.45e6, 4.75e6, 5.9e6], Iref: 73000, cgEmpty: 0.02,
    stations: { crew: 17, pax: [[10.5, 74], [0, 73], [-10.8, 73]], cargo: [[8.5, 0.46], [-9, 0.54]], fuel: -0.35 },
    wing: { a: 5.25, cl0: 0.29, aStall: 14.2 * D2R, tip: -2.2 * D2R, dihedral: 0.09, z: 0.9, sweepX: 0.27, taper: 0.3, K: 0.0365, cd0: 0.0187, cm0: -0.06, ail: 0.2, ailStrips: [0, 0, 0.25, 1], flapStrips: [1.12, 1.12, 1.1, 0.55], mcrit: 0.775, spDrag: 0.045, spLift: 0.55 },
    htail: { S: 31, x: -20.2, z: -1.0, a: 4.1, it: -0.6 * D2R, tau: 0.3, trim: 0.21 },
    vtail: { S: 21.5, x: -19.2, z: -4.3, a: 3.0, tau: 0.27 },
    fus: { cm: 0.9, cn: 0.105, side: 0.8 },
    flaps: [{ n: '0', dcl: 0, da: 0, cd: 0, cm: 0, vfe: 999 }, { n: '1+F', dcl: 0.42, da: 0.075, cd: 0.014, cm: -0.05, vfe: 225 * KT }, { n: '2', dcl: 0.7, da: 0.085, cd: 0.024, cm: -0.08, vfe: 215 * KT }, { n: '3', dcl: 0.92, da: 0.085, cd: 0.038, cm: -0.1, vfe: 195 * KT }, { n: 'FULL', dcl: 1.16, da: 0.075, cd: 0.064, cm: -0.12, vfe: 186 * KT }], flapRate: 1 / 8,
    eng: [{ type: 'fan', x: 2.2, y: -5.75, z: 1.75, T: 143050, n1Idle: 19.5, n1Max: 92, bpr: 11 }, { type: 'fan', x: 2.2, y: 5.75, z: 1.75, T: 143050, n1Idle: 19.5, n1Max: 92, bpr: 11 }],
    gear: [
      { n: 'Trem do nariz', x: 15.45, y: 0, z: 4.0, k: 340000, c: 66000, max: 0.4, R: 0.38, steer: 1, brake: 0, m: 95 },
      { n: 'Trem esquerdo', x: -1.45, y: -3.795, z: 4.05, k: 1380000, c: 255000, max: 0.47, R: 0.62, steer: 0, brake: 1, m: 580 },
      { n: 'Trem direito', x: -1.45, y: 3.795, z: 4.05, k: 1380000, c: 255000, max: 0.47, R: 0.62, steer: 0, brake: 2, m: 580 }],
    fixedGear: false, gearCd: 0.018, gearTime: 11, tyrePsi: 218, brakeMax: 185000, steerMax: 75 * D2R, steerV: 40,
    points: [{ n: 'asa', x: -4.2, y: -17.8, z: -0.6 }, { n: 'asa', x: -4.2, y: 17.8, z: -0.6 }, { n: 'motor', x: 2.6, y: -5.75, z: 3.1 }, { n: 'motor', x: 2.6, y: 5.75, z: 3.1 }, { n: 'cauda', x: -18.27, y: 0, z: 0.85 }, { n: 'nariz', x: 20.07, y: 0, z: 0.9 }, { n: 'fuselagem', x: 6, y: 0, z: 2.1 }, { n: 'fuselagem', x: -8, y: 0, z: 2.1 }, { n: 'cauda', x: -21.6, y: 0, z: -7.6 }],
    ld: [1.0, 2.2, 3.05, 4.6],
    lim: { vne: 350 * KT, vno: 350 * KT, mmo: 0.82, nz: [-1, 2.5], nzFlap: [0, 2], ceil: 39800 * FT, vs0: 115 * KT, xw: 35 * KT, icing: true, vle: 280 * KT, vlo: 250 * KT },
    perf: { vr: 150, vref: 142, v2: 155, climb: 300, cruise: 290, desc: 285, cruiseTas: 450, cruiseFt: 34000, maxFt: 39000, toDist: 2150, ldDist: 1650, minRwy: 1700, minWid: 28, unpaved: false, burn: 2550, climbBurn: 1850, climbFpm: 2000, apprFlap: 4, mcruise: 0.78, fuel0: 3000, sp: { s: 215, f: 185, v: [222, 208, 192, 182], ga: 178, gaF: 2, turb: 270, rot: 7.4, rev: 36, d: 1 } },
    flexK: 1.2, flexW: 9, fam: 'a320', big: true, R: 19, rev: true, fbw: true, retr: true, spoilers: true, apName: 'FMGC', autoland: true, athr: true, press: true,
    dNose: 4.27, dTail: 2.67, eye: [18.13, -0.53, -1.0], freq: 1
  },
  a330: {
    id: 'a330', nome: 'Airbus A330-900neo', curto: 'A330neo', cat: 'Longo curso, fuselagem larga', icao: 'A339',
    len: 63.66, span: 64, height: 16.79, S: 465, mac: 7.26,
    oew: 135000, mtow: 251000, mlw: 191000, mzfw: 181000, fuelMax: 111270, fuelDens: 0.8, paxMax: 300, paxKg: 95, cargoMax: 33000, crew: 1100,
    I: [1.125e7, 2.49e7, 3.55e7], Iref: 180000, cgEmpty: 0.1,
    stations: { crew: 26, pax: [[16.5, 60], [2, 120], [-15.5, 120]], cargo: [[12, 0.52], [-13, 0.48]], fuel: -0.3 },
    wing: { a: 4.75, cl0: 0.2, aStall: 14 * D2R, tip: -2.4 * D2R, dihedral: 0.09, z: 1.3, sweepX: 0.32, taper: 0.24, K: 0.0405, cd0: 0.0112, cm0: -0.045, ail: 0.17, ailStrips: [0, 0, 0.35, 1], flapStrips: [1.12, 1.12, 1.1, 0.5], mcrit: 0.815, spDrag: 0.034, spLift: 0.45 },
    htail: { S: 73, x: -28.6, z: -1.3, a: 4.1, it: -0.6 * D2R, tau: 0.3, trim: 0.21 },
    vtail: { S: 47, x: -27.2, z: -6.2, a: 3.0, tau: 0.3 },
    fus: { cm: 0.5, cn: 0.035, side: 0.4 },
    flaps: [{ n: '0', dcl: 0, da: 0, cd: 0, cm: 0, vfe: 999 }, { n: '1+F', dcl: 0.18, da: 0.07, cd: 0.009, cm: -0.04, vfe: 215 * KT }, { n: '2', dcl: 0.3, da: 0.08, cd: 0.016, cm: -0.06, vfe: 196 * KT }, { n: '3', dcl: 0.41, da: 0.08, cd: 0.026, cm: -0.08, vfe: 186 * KT }, { n: 'FULL', dcl: 0.54, da: 0.07, cd: 0.042, cm: -0.1, vfe: 180 * KT }], flapRate: 1 / 10,
    eng: [{ type: 'fan', x: 4.6, y: -9.37, z: 2.25, T: 324000, k: 0.95, n1Idle: 20, n1Max: 96, bpr: 10 }, { type: 'fan', x: 4.6, y: 9.37, z: 2.25, T: 324000, k: 0.95, n1Idle: 20, n1Max: 96, bpr: 10 }],
    gear: [
      { n: 'Trem do nariz', x: 22.98, y: 0, z: 5.2, k: 800000, c: 160000, max: 0.5, R: 0.52, steer: 1, brake: 0, m: 260 },
      { n: 'Trem esquerdo', x: -2.4, y: -5.34, z: 5.25, k: 2900000, c: 580000, max: 0.55, R: 0.7, steer: 0, brake: 1, m: 1900 },
      { n: 'Trem direito', x: -2.4, y: 5.34, z: 5.25, k: 2900000, c: 580000, max: 0.55, R: 0.7, steer: 0, brake: 2, m: 1900 }],
    fixedGear: false, gearCd: 0.013, gearTime: 13, tyrePsi: 210, brakeMax: 470000, steerMax: 72 * D2R, steerV: 40,
    points: [{ n: 'asa', x: -10.4, y: -31.8, z: -1.6 }, { n: 'asa', x: -10.4, y: 31.8, z: -1.6 }, { n: 'motor', x: 5, y: -9.37, z: 4.15 }, { n: 'motor', x: 5, y: 9.37, z: 4.15 }, { n: 'cauda', x: -24.5, y: 0, z: 1.15 }, { n: 'nariz', x: 29.1, y: 0, z: 1.2 }, { n: 'fuselagem', x: 9, y: 0, z: 2.9 }, { n: 'fuselagem', x: -10, y: 0, z: 2.9 }, { n: 'cauda', x: -30.6, y: 0, z: -11.4 }],
    ld: [1.0, 2.2, 3.05, 4.6],
    lim: { vne: 330 * KT, vno: 330 * KT, mmo: 0.86, nz: [-1, 2.5], nzFlap: [0, 2], ceil: 41450 * FT, vs0: 108 * KT, xw: 38 * KT, icing: true, vle: 250 * KT, vlo: 250 * KT },
    perf: { vr: 145, vref: 137, v2: 152, climb: 300, cruise: 290, desc: 290, cruiseTas: 472, cruiseFt: 38000, maxFt: 41000, toDist: 2700, ldDist: 1850, minRwy: 2300, minWid: 40, unpaved: false, burn: 5500, climbBurn: 4300, climbFpm: 1700, apprFlap: 4, mcruise: 0.82, fuel0: 6000, sp: { s: 210, f: 180, v: [213, 192, 182, 174], ga: 172, gaF: 2, turb: 260, rot: 8.2, rev: 36, d: 1.05 } },
    kY: 0.4, kR: 3.6, flexK: 2.6, flexW: 5.5, fam: 'a330', big: true, R: 33, rev: true, fbw: true, retr: true, spoilers: true, apName: 'FMGEC', autoland: true, athr: true, press: true,
    eye: [26.75, -0.53, -1.32], freq: 0.7
  },
  atr72: {
    id: 'atr72', nome: 'ATR 72-600', curto: 'ATR 72', cat: 'Regional, dois turbo-hélices', icao: 'AT76',
    len: 27.17, span: 27.05, height: 7.65, S: 61, mac: 2.303,
    oew: 13500, mtow: 23000, mlw: 22350, mzfw: 21000, fuelMax: 5000, fuelDens: 0.79, paxMax: 72, paxKg: 84, cargoMax: 1700, crew: 340,
    I: [2.06e5, 4.68e5, 6.57e5], Iref: 18500, cgEmpty: 0.05,
    stations: { crew: 9.6, pax: [[5.2, 24], [0, 24], [-5.2, 24]], cargo: [[7.8, 0.6], [-8.6, 0.4]], fuel: -0.1 },
    wing: { a: 5.3, cl0: 0.32, aStall: 14.5 * D2R, tip: -2 * D2R, dihedral: 0.075, z: -1.5, sweepX: 0.03, taper: 0.6, K: 0.031, cd0: 0.0232, cm0: -0.06, ail: 0.26, ailStrips: [0, 0, 0.2, 1], flapStrips: [1.12, 1.12, 1.0, 0.1], mcrit: 0.62, spDrag: 0, spLift: 0 },
    htail: { S: 11.7, x: -13.3, z: -5.5, a: 4.3, it: -1.2 * D2R, tau: 0.34, trim: 0.2 },
    vtail: { S: 14.8, x: -12.4, z: -3.0, a: 2.9, tau: 0.32 },
    fus: { cm: 0.8, cn: 0.07, side: 0.6 },
    flaps: [{ n: '0', dcl: 0, da: 0, cd: 0, cm: 0, vfe: 999 }, { n: '15', dcl: 0.62, da: 0.012, cd: 0.014, cm: -0.07, vfe: 185 * KT }, { n: '30', dcl: 1.16, da: 0.008, cd: 0.055, cm: -0.13, vfe: 150 * KT }], flapRate: 1 / 9,
    eng: [{ type: 'prop', x: 2.95, y: -4.05, z: -1.3, P: 1846000, D: 3.93, rpm: 1200, flat: 1.22, sfc: 7.9e-8 }, { type: 'prop', x: 2.95, y: 4.05, z: -1.3, P: 1846000, D: 3.93, rpm: 1200, flat: 1.22, sfc: 7.9e-8 }],
    gear: [
      { n: 'Trem do nariz', x: 9.92, y: 0, z: 2.12, k: 130000, c: 20000, max: 0.32, R: 0.24, steer: 1, brake: 0, m: 32 },
      { n: 'Trem esquerdo', x: -0.85, y: -2.05, z: 2.15, k: 460000, c: 78000, max: 0.36, R: 0.43, steer: 0, brake: 1, m: 170 },
      { n: 'Trem direito', x: -0.85, y: 2.05, z: 2.15, k: 460000, c: 78000, max: 0.36, R: 0.43, steer: 0, brake: 2, m: 170 }],
    fixedGear: false, gearCd: 0.017, gearTime: 9, tyrePsi: 116, brakeMax: 48000, steerMax: 60 * D2R, steerV: 32,
    points: [{ n: 'asa', x: -0.6, y: -13.4, z: -1.75 }, { n: 'asa', x: -0.6, y: 13.4, z: -1.75 }, { n: 'motor', x: 2.95, y: -4.05, z: 0.66 }, { n: 'motor', x: 2.95, y: 4.05, z: 0.66 }, { n: 'cauda', x: -9.4, y: 0, z: 0.72 }, { n: 'nariz', x: 11.6, y: 0, z: 0.55 }, { n: 'fuselagem', x: 3.5, y: 0, z: 1.42 }, { n: 'fuselagem', x: -4, y: 0, z: 1.42 }, { n: 'cauda', x: -14.4, y: 0, z: -5.45 }],
    ld: [1.0, 2.0, 2.9, 4.4],
    lim: { vne: 250 * KT, vno: 250 * KT, mmo: 0.55, nz: [-1, 2.5], nzFlap: [0, 2], ceil: 25000 * FT, vs0: 86 * KT, xw: 35 * KT, icing: true, vle: 185 * KT, vlo: 170 * KT },
    perf: { vr: 108, vref: 110, v2: 114, climb: 170, cruise: 210, desc: 230, cruiseTas: 270, cruiseFt: 21000, maxFt: 25000, toDist: 1315, ldDist: 1070, minRwy: 1200, minWid: 28, unpaved: false, burn: 720, climbBurn: 300, climbFpm: 1300, apprFlap: 2, mcruise: 0, fuel0: 900, sp: { s: 160, f: 135, v: [176, 170, 160, 143], ga: 118, gaF: 1, turb: 185, rot: 8, rev: 25, d: 0.72, ct: 0.95 } },
    flexK: 0.45, flexW: 10, fam: 'atr', big: true, R: 14.5, rev: true, fbw: false, yd: true, retr: true, spoilers: false, apName: 'AFCS', autoland: false, athr: false, press: true,
    eye: [9.9, -0.46, -0.72], freq: 1.6
  }
};
/** Um aeródromo/pista serve para este avião? Devolve null se sim, ou o motivo. rwy = linha da base de dados. */
export function rwyProblem(ac, r) {
  const p = ac.perf;
  if (r[4] === 1 && !p.unpaved) return 'pista não pavimentada';
  const min = Math.round(p.minRwy * (1 + Math.max(0, Math.min(r[9] || 0, r[10] || 0)) * (ac.big ? 2.6e-4 : 0)) / 10) * 10; if (r[2] < min) return `pista curta (${r[2]} m; mínimo ${min} m)`; // com altitude o ar é menos denso: mais pista
  if (r[3] < p.minWid) return `pista estreita (${r[3]} m; mínimo ${p.minWid} m)`;
  return null;
}
export function airportProblem(ac, a) { let m = 'sem pistas utilizáveis'; for (const r of a[10]) { const x = rwyProblem(ac, r); if (!x) return null; if (!m.startsWith('pista curta')) m = x; } return m; }
