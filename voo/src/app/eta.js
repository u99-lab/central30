import { range } from '../sim/flightplan.js';
import { NM, KT, clamp, fmtTime } from '../core/geo.js';

// Metros e segundos simulados. A velocidade na subida não representa o cruzeiro.
export function remaining(plan, ac, distance, gs, cruise = false) {
  const d = Math.max(0, distance);
  const extra = ac.big ? 420 + plan.ft / ac.perf.cruiseFt * 420 : 300;
  const planned = plan.dist / Math.max(1, plan.time - extra);
  const speed = cruise && gs > 0 ? clamp(gs, planned * .7, planned * 1.3) : planned;
  const approach = ac.perf.vref * KT;
  const near = Math.min(d, (ac.big ? 10 : 4) * NM);
  const finalSpeed = gs > 0 && d <= near ? clamp(gs, approach * .7, approach * 1.6) : approach;
  const base = (d - near) / speed + near / finalSpeed;
  const allowance = Math.max(0, extra - near * (1 / approach - 1 / planned));
  return base + allowance * clamp((d - near) / Math.max(1, plan.dist - near), 0, 1);
}

function limit(ac, fuel) {
  // Algumas missões usam explicitamente parte da reserva.
  const available = Math.min(fuel || 0, ac.fuelMax);
  return Math.max(range(ac, 0), available / ac.perf.burn * ac.perf.cruiseTas * NM);
}

export function preview(q, ac, cfg) {
  if (cfg.start === 'final') return (cfg.finalNm || (ac.big ? 8 : 3)) * NM / (ac.perf.vref * KT);
  if (q.short && q.dist > limit(ac, cfg.fuel)) return null;
  if (cfg.start === 'ar') {
    const flown = cfg.from != null ? cfg.from * q.dist : Math.min(q.dist * .3, ac.big ? 220e3 : 26e3);
    return remaining(q, ac, q.dist - flown);
  }
  return q.time + (cfg.start === 'porta' ? 900 : 0);
}

export function duration(seconds) {
  if (seconds == null || !Number.isFinite(seconds)) return '—';
  return seconds > 0 && seconds < 60 ? '< 1 min' : fmtTime(60 * Math.round(seconds / 60));
}

export function liveTime(s) {
  const d = s.toGo();
  if (s.plan.short && d > limit(s.a.ac, s.cfg?.fuel)) return 'Fora de alcance';
  return duration(remaining(s.plan, s.a.ac, d, s.a.f.gs, s.phase === 'cruzeiro'));
}
