import React, { useEffect, useState } from 'react';
import {
  CloudRain,
  Cpu,
  Droplets,
  Leaf,
  RefreshCw,
  Sprout,
  Sun,
  Zap,
} from 'lucide-react';
import { useTranslation } from '../../i18n/TranslationContext';
import { BadgeId } from '../../types/scitech';
import { CircularGauge } from '../common/CircularGauge';

interface Module3EcoHouseProps {
  onAwardAction: (actionId: string, xp: number, label: string) => void;
  onUnlockBadge: (badgeId: BadgeId, title: string, bonusXp?: number) => void;
  isReadingMode?: boolean;
}

const HOME_DEVICES = [
  { id: 'router', name: 'Router IoT & Sensores', minKw: 0.4 },
  { id: 'led', name: 'Iluminación LED', minKw: 0.9 },
  { id: 'fridge', name: 'Refrigerador Inverter', minKw: 1.8 },
  { id: 'pc', name: 'Estación de Estudio', minKw: 2.6 },
  { id: 'pump', name: 'Bomba Filtro Hídrico', minKw: 3.4 },
  { id: 'climate', name: 'Climatización Eco', minKw: 4.3 },
];

export const Module3EcoHouse: React.FC<Module3EcoHouseProps> = ({
  onAwardAction,
  onUnlockBadge,
  isReadingMode = false,
}) => {
  const { t } = useTranslation();
  const [solarPct, setSolarPct] = useState(65);
  const [rainMm, setRainMm] = useState(55);
  const [gardenShare, setGardenShare] = useState(55);
  const [cleaningShare, setCleaningShare] = useState(40);

  const irradianceWm2 = Math.round(solarPct * 10);
  const solarKw = Number((solarPct * 0.052).toFixed(2));
  const dailyKwh = Number((solarKw * 4.8).toFixed(1));
  const co2SavedKgMonth = Math.round(dailyKwh * 30 * 0.42);
  const activeDevices = HOME_DEVICES.filter((d) => solarKw >= d.minKw);

  const roofAreaM2 = 90;
  const runoffCoeff = 0.88;
  const collectedLiters = Math.round(rainMm * roofAreaM2 * runoffCoeff * 0.1);
  const tankCapacity = 450;
  const tankLevelPct = Math.min(100, Math.round((collectedLiters / tankCapacity) * 100));

  const totalAllocatedPct = Math.min(100, gardenShare + cleaningShare);
  const overflowOrUnusedPct = Math.max(0, 100 - totalAllocatedPct);
  const demandOverlapPenalty = Math.max(0, gardenShare + cleaningShare - 100);
  const effectiveUsagePct = Math.max(0, totalAllocatedPct - Math.round(demandOverlapPenalty * 0.4));

  const gardenLiters = Math.round(
    (collectedLiters * Math.min(gardenShare, 100)) / Math.max(100, gardenShare + cleaningShare)
  );
  const cleaningLiters = Math.round(
    (collectedLiters * Math.min(cleaningShare, 100)) / Math.max(100, gardenShare + cleaningShare)
  );

  const waterEfficiency =
    rainMm === 0
      ? 0
      : Math.max(
          15,
          Math.min(
            100,
            Math.round(
              effectiveUsagePct * 0.82 +
                (rainMm >= 25 ? 18 : rainMm * 0.7) -
                demandOverlapPenalty * 0.5
            )
          )
        );

  useEffect(() => {
    if (activeDevices.length >= 4 && waterEfficiency >= 85) {
      onAwardAction(
        'm3_eco_optimized',
        50,
        'Casa Eco-Friendly optimizada con energía limpia y eficiencia hídrica'
      );
      onUnlockBadge('eco_engineer', 'Ingeniero Eco-Sostenible', 50);
    }
  }, [activeDevices.length, waterEfficiency, onAwardAction, onUnlockBadge]);

  const handleGardenChange = (val: number) => {
    setGardenShare(val);
    if (val + cleaningShare > 100) {
      setCleaningShare(100 - val);
    }
  };

  const handleCleaningChange = (val: number) => {
    setCleaningShare(val);
    if (val + gardenShare > 100) {
      setGardenShare(100 - val);
    }
  };

  const handleOptimalPreset = () => {
    setSolarPct(88);
    setRainMm(75);
    setGardenShare(55);
    setCleaningShare(45);
  };

  const cardSurface = isReadingMode
    ? 'border-amber-200/80 bg-[#FFFDF8] dark:border-stone-800 dark:bg-stone-900'
    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900';

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {t('Módulo 3 · Instrumento Tecnológico IoT')}
          </p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl text-balance">
            {t('Simulador “Casa Eco-Friendly”')}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleOptimalPreset}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            <RefreshCw className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>{t('Auto-ajustar óptimo')}</span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section
          aria-label={t('Representación visual interactiva de la Casa Eco-Friendly')}
          className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900 p-4 text-white shadow-sm dark:bg-slate-950 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <div>
              <h2 className="font-display text-base font-bold text-white">
                {t('Esquema en Tiempo Real: Energía Solar y Ciclo Hídrico')}
              </h2>
              <p className="text-xs text-slate-400">
                {t('Radiación solar, canales de techo, tanque filtrado y consumo doméstico')}
              </p>
            </div>
            <span className="font-mono text-xs font-semibold tabular-nums text-emerald-400">
              {activeDevices.length}/6 {t('activos')} · {waterEfficiency}% {t('eficiencia')}
            </span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
            <svg
              viewBox="0 0 640 370"
              className="block h-auto w-full"
              role="img"
              aria-label={t('Diagrama animado de casa ecológica con paneles solares, canales de lluvia, tanque filtrador, riego y limpieza')}
            >
              <defs>
                <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={solarPct > 55 ? '#0C4A6E' : '#0F172A'} />
                  <stop offset="100%" stopColor="#0F172A" />
                </linearGradient>
                <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06B6D4" />
                  <stop offset="100%" stopColor="#0284C7" />
                </linearGradient>
              </defs>

              <rect x="0" y="0" width="640" height="315" fill="url(#skyGrad)" />

              <g opacity={Math.max(0.18, solarPct / 100)}>
                <circle cx="540" cy="68" r={22 + solarPct * 0.14} fill="#F59E0B" opacity={0.22} />
                <circle cx="540" cy="68" r="22" fill="#F59E0B" />
                {solarPct > 20 && (
                  <g stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="5 6" opacity={solarPct / 100}>
                    <line x1="510" y1="84" x2="365" y2="128" />
                    <line x1="522" y1="96" x2="405" y2="144" />
                  </g>
                )}
              </g>

              <g opacity={rainMm > 0 ? 1 : 0.25}>
                <path
                  d="M95 66 C95 50 112 42 128 48 C138 34 166 36 174 52 C190 50 202 64 196 76 C192 84 182 86 172 86 L108 86 C98 86 95 76 95 66 Z"
                  fill={rainMm > 50 ? '#64748B' : '#94A3B8'}
                />
                {rainMm > 0 &&
                  [108, 126, 144, 162, 180].map((rx, i) => (
                    <line
                      key={rx}
                      x1={rx}
                      y1={92 + (i % 2) * 10}
                      x2={rx - 6}
                      y2={114 + (i % 2) * 10}
                      stroke="#38BDF8"
                      strokeWidth={rainMm > 70 ? '2.5' : '1.8'}
                      strokeLinecap="round"
                      opacity={Math.min(1, 0.35 + rainMm / 120)}
                    />
                  ))}
              </g>

              <rect x="0" y="310" width="640" height="60" fill="#1E293B" />
              <rect x="0" y="310" width="170" height="10" fill={gardenLiters > 20 ? '#10B981' : '#475569'} />

              <rect x="175" y="160" width="290" height="150" rx="6" fill="#1E293B" stroke="#334155" strokeWidth="2" />
              <line x1="320" y1="160" x2="320" y2="310" stroke="#334155" strokeWidth="2" />
              <line x1="175" y1="235" x2="465" y2="235" stroke="#334155" strokeWidth="2" />

              <polygon points="155,165 320,86 485,165" fill="#0F172A" stroke="#475569" strokeWidth="3" />

              <polygon
                points="335,102 452,158 430,164 316,110"
                fill={solarPct > 15 ? '#0891B2' : '#334155'}
                stroke="#22D3EE"
                strokeWidth="2"
              />
              <line x1="364" y1="116" x2="345" y2="125" stroke="#67E8F9" strokeWidth="1.2" opacity="0.6" />
              <line x1="395" y1="131" x2="376" y2="140" stroke="#67E8F9" strokeWidth="1.2" opacity="0.6" />

              <path d="M154 166 L166 166 L166 176 L154 176 Z" fill="#06B6D4" />
              <path
                d="M160 176 L160 218 L136 218"
                fill="none"
                stroke={rainMm > 0 ? '#22D3EE' : '#475569'}
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <rect x="82" y="210" width="58" height="100" rx="8" fill="#0F172A" stroke="#475569" strokeWidth="2" />
              <rect x="85" y="216" width="52" height="12" rx="3" fill="#F59E0B" opacity="0.7" />
              <text x="111" y="225" textAnchor="middle" fill="#0F172A" fontSize="8" fontWeight="bold">
                {t('FILTRO').slice(0, 8)}
              </text>
              {tankLevelPct > 0 && (
                <rect
                  x="85"
                  y={307 - (tankLevelPct / 100) * 74}
                  width="52"
                  height={(tankLevelPct / 100) * 74}
                  rx="4"
                  fill="url(#waterGrad)"
                  opacity="0.88"
                />
              )}
              <text x="111" y="202" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="600">
                {t('Tanque')} {tankLevelPct}%
              </text>

              <path
                d="M82 292 L35 292 L35 308"
                fill="none"
                stroke={gardenLiters > 0 ? '#10B981' : '#475569'}
                strokeWidth="4"
                strokeLinecap="round"
              />
              {[25, 52, 78].map((px) => (
                <g key={px}>
                  <line x1={px} y1="310" x2={px} y2={gardenLiters > 10 ? 286 : 298} stroke="#10B981" strokeWidth="3" />
                  <circle cx={px - 5} cy={gardenLiters > 10 ? 290 : 300} r="5" fill={gardenLiters > 10 ? '#34D399' : '#64748B'} />
                  <circle cx={px + 5} cy={gardenLiters > 10 ? 286 : 298} r="5" fill={gardenLiters > 10 ? '#10B981' : '#64748B'} />
                </g>
              ))}
              <text x="52" y="336" textAnchor="middle" fill="#A7F3D0" fontSize="10">
                {t('Riego')} ({gardenLiters} L)
              </text>

              <path
                d="M140 288 L195 288"
                fill="none"
                stroke={cleaningLiters > 0 ? '#38BDF8' : '#475569'}
                strokeWidth="4"
                strokeLinecap="round"
              />
              <text x="245" y="294" textAnchor="middle" fill="#BAE6FD" fontSize="10">
                {t('Limpieza')} ({cleaningLiters} L)
              </text>

              {HOME_DEVICES.map((device, idx) => {
                const isOn = solarKw >= device.minKw;
                const col = idx % 2;
                const row = Math.floor(idx / 2);
                const x = col === 0 ? 192 : 336;
                const y = row === 0 ? 174 : row === 1 ? 210 : 248;
                return (
                  <g key={device.id}>
                    <rect
                      x={x}
                      y={y}
                      width="116"
                      height="24"
                      rx="6"
                      fill={isOn ? '#064E3B' : '#0F172A'}
                      stroke={isOn ? '#10B981' : '#334155'}
                      strokeWidth="1.5"
                    />
                    <circle cx={x + 12} cy={y + 12} r="4" fill={isOn ? '#34D399' : '#475569'} />
                    <text
                      x={x + 22}
                      y={y + 15}
                      fill={isOn ? '#ECFDF5' : '#64748B'}
                      fontSize="9.5"
                      fontWeight="600"
                    >
                      {t(device.name).slice(0, 17)}
                    </text>
                  </g>
                );
              })}

              <rect x="498" y="220" width="96" height="90" rx="10" fill="#0F172A" stroke="#334155" strokeWidth="2" />
              <text x="546" y="242" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="600">
                {t('Inversor Solar')}
              </text>
              <text x="546" y="272" textAnchor="middle" fill="#FBBF24" fontSize="18" fontWeight="bold" fontFamily="monospace">
                {solarKw.toFixed(1)} kW
              </text>
              <text x="546" y="294" textAnchor="middle" fill="#34D399" fontSize="10">
                -{co2SavedKgMonth} kg CO₂
              </text>
            </svg>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl bg-slate-800/80 p-3">
              <p className="text-[11px] text-slate-400">{t('Radiación')}</p>
              <p className="mt-0.5 font-mono text-base font-bold tabular-nums text-amber-400">
                {irradianceWm2} W/m²
              </p>
            </div>
            <div className="rounded-xl bg-slate-800/80 p-3">
              <p className="text-[11px] text-slate-400">{t('Energía diaria')}</p>
              <p className="mt-0.5 font-mono text-base font-bold tabular-nums text-cyan-400">
                {dailyKwh} kWh
              </p>
            </div>
            <div className="rounded-xl bg-slate-800/80 p-3">
              <p className="text-[11px] text-slate-400">{t('Agua captada')}</p>
              <p className="mt-0.5 font-mono text-base font-bold tabular-nums text-sky-400">
                {collectedLiters} L
              </p>
            </div>
            <div className="rounded-xl bg-slate-800/80 p-3">
              <p className="text-[11px] text-slate-400">{t('CO₂ evitado')}</p>
              <p className="mt-0.5 font-mono text-base font-bold tabular-nums text-emerald-400">
                {co2SavedKgMonth} kg/{t('mes')}
              </p>
            </div>
          </div>
        </section>

        <section
          aria-label={t('Panel de control IoT de energía y agua')}
          className="lg:col-span-5 space-y-5"
        >
          <div className={`rounded-2xl border p-5 shadow-sm ${cardSurface}`}>
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                <Sun className="h-5 w-5 text-amber-500" aria-hidden="true" />
                <span>{t('Control de Radiación Solar')}</span>
              </h2>
              <span className="font-mono text-sm font-bold tabular-nums text-amber-600 dark:text-amber-400">
                {solarPct}% ({solarKw.toFixed(2)} kW)
              </span>
            </div>

            <label htmlFor="solar-slider" className="mt-3 block text-xs text-slate-600 dark:text-slate-300">
              {t('Ajusta la captación fotovoltaica del techo')} ({irradianceWm2} W/m²):
            </label>
            <input
              id="solar-slider"
              type="range"
              min={0}
              max={100}
              value={solarPct}
              onChange={(e) => setSolarPct(Number(e.target.value))}
              className="scitech-range mt-2.5 w-full bg-gradient-to-r from-slate-200 via-amber-300 to-amber-500 dark:from-slate-700"
            />

            <div className="mt-4 grid grid-cols-2 gap-2">
              {HOME_DEVICES.map((d) => {
                const on = solarKw >= d.minKw;
                return (
                  <div
                    key={d.id}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium ${
                      on
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-200'
                        : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400'
                    }`}
                  >
                    <Zap
                      className={`h-3.5 w-3.5 shrink-0 ${on ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{t(d.name)}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={`rounded-2xl border p-5 shadow-sm ${cardSurface}`}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  <CloudRain className="h-5 w-5 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                  <span>{t('Control de Lluvia y Canales')}</span>
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t('Captación pluvial filtrada y reparto doméstico')}
                </p>
              </div>
              <CircularGauge
                value={waterEfficiency}
                size={76}
                strokeWidth={7}
                label="Eficiencia"
                colorClass={
                  waterEfficiency >= 85
                    ? 'text-emerald-600'
                    : waterEfficiency >= 55
                    ? 'text-cyan-600'
                    : 'text-amber-500'
                }
                statusText={
                  waterEfficiency >= 85 ? '● ÓPTIMA' : waterEfficiency >= 55 ? '▲ MEDIA' : '● BAJA'
                }
              />
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <label htmlFor="rain-slider" className="flex items-center gap-1.5">
                    <Droplets className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                    <span>{t('Intensidad de Lluvia en Canales')}</span>
                  </label>
                  <span className="font-mono tabular-nums text-cyan-700 dark:text-cyan-400">{rainMm} mm/h</span>
                </div>
                <input
                  id="rain-slider"
                  type="range"
                  min={0}
                  max={120}
                  value={rainMm}
                  onChange={(e) => setRainMm(Number(e.target.value))}
                  className="scitech-range mt-2 w-full bg-gradient-to-r from-slate-200 to-cyan-500 dark:from-slate-700"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <label htmlFor="garden-slider" className="flex items-center gap-1.5">
                    <Sprout className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{t('Riego de Plantas')}</span>
                  </label>
                  <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                    {gardenShare}% ({gardenLiters} L)
                  </span>
                </div>
                <input
                  id="garden-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={gardenShare}
                  onChange={(e) => handleGardenChange(Number(e.target.value))}
                  className="scitech-range mt-2 w-full bg-gradient-to-r from-slate-200 to-emerald-500 dark:from-slate-700"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <label htmlFor="cleaning-slider" className="flex items-center gap-1.5">
                    <Cpu className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
                    <span>{t('Limpieza del Hogar')}</span>
                  </label>
                  <span className="font-mono tabular-nums text-sky-700 dark:text-sky-400">
                    {cleaningShare}% ({cleaningLiters} L)
                  </span>
                </div>
                <input
                  id="cleaning-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={cleaningShare}
                  onChange={(e) => handleCleaningChange(Number(e.target.value))}
                  className="scitech-range mt-2 w-full bg-gradient-to-r from-slate-200 to-sky-500 dark:from-slate-700"
                />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
              <span className="flex items-center gap-1.5 font-medium">
                <Leaf className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>{t('Agua aprovechada vs. excedente')}</span>
              </span>
              <span className="font-mono font-bold tabular-nums">
                {totalAllocatedPct}% {t('uso')} · {overflowOrUnusedPct}% {t('reserva')}
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
