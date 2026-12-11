import {
  Award,
  Brain,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crown,
  Flame,
  Gauge,
  Grid3X3,
  Lock,
  Map as MapIcon,
  Puzzle,
  Shield,
  Sparkles,
  Star,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { BrainSparkData } from '../types/brainspark';
import { evaluateAchievements, type AchievementIconId } from '../utils/achievements';

interface AchievementsViewProps {
  data: BrainSparkData;
}

const ACHIEVEMENTS_PER_PAGE = 5;

function AchievementIcon({ icon, className }: { icon: AchievementIconId; className?: string }) {
  switch (icon) {
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'target':
      return <Target className={className} />;
    case 'zap':
      return <Zap className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'shield':
      return <Shield className={className} />;
    case 'map':
      return <MapIcon className={className} />;
    case 'star':
      return <Star className={className} />;
    case 'brain':
      return <Brain className={className} />;
    case 'puzzle':
      return <Puzzle className={className} />;
    case 'grid':
      return <Grid3X3 className={className} />;
    case 'gauge':
      return <Gauge className={className} />;
    case 'crown':
      return <Crown className={className} />;
    case 'trophy':
      return <Trophy className={className} />;
  }
}

export function AchievementsView({ data }: AchievementsViewProps) {
  const achievements = evaluateAchievements(data);
  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalPct = Math.round((unlockedCount / Math.max(1, achievements.length)) * 100);

  const [page, setPage] = useState<number>(1);
  const totalPages = Math.max(1, Math.ceil(achievements.length / ACHIEVEMENTS_PER_PAGE));

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const startIdx = (page - 1) * ACHIEVEMENTS_PER_PAGE;
  const paginatedAchievements = achievements.slice(startIdx, startIdx + ACHIEVEMENTS_PER_PAGE);

  return (
    <div className="mx-auto w-full max-w-4xl min-w-0 space-y-6 px-4 py-6 lg:px-6 lg:py-8">
      <div>
        <h1 className="font-pixel text-xl font-extrabold text-slate-100 text-balance sm:text-2xl">
          Conquistas & Troféus
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">
          Complete metas de consistência, precisão e exploração para desbloquear medalhas 16-bit.
        </p>
      </div>

      {/* Resumo Geral de Conquistas */}
      <section className="pixel-panel p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3.5">
            <div className="pixel-brand-badge flex h-12 w-12 shrink-0 items-center justify-center">
              <Trophy className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <p className="font-pixel text-xs font-bold text-amber-400">Progresso Geral</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-100 font-mono-tabular">
                {unlockedCount} / {achievements.length} desbloqueadas
              </p>
            </div>
          </div>
          <span className="font-pixel text-sm font-bold text-amber-400 font-mono-tabular shrink-0">
            {totalPct}%
          </span>
        </div>

        <div className="pixel-inset mt-4 h-4 w-full overflow-hidden p-0.5">
          <div
            className="pixel-gauge-fill h-full bg-amber-500 transition-[width] duration-300"
            style={{ width: `${totalPct}%` }}
          />
        </div>
      </section>

      {/* Lista Paginada de Conquistas (máx. 5 por página) */}
      <div className="grid grid-cols-1 gap-4">
        {paginatedAchievements.map((item) => {
          const pct = Math.min(100, Math.round((item.current / Math.max(1, item.target)) * 100));
          return (
            <article
              key={item.id}
              className={`pixel-panel flex min-w-0 flex-col gap-3 p-5 transition-opacity ${
                item.unlocked ? '' : 'opacity-90'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 ${
                    item.unlocked
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-400'
                      : 'pixel-chip-idle'
                  }`}
                >
                  <AchievementIcon icon={item.icon} className="h-6 w-6" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-pixel text-sm font-bold text-slate-100">
                      {item.title}
                    </h2>
                    <span
                      title={item.unlocked ? 'Conquista liberada' : 'Conquista bloqueada'}
                      aria-label={item.unlocked ? 'Conquista liberada' : 'Conquista bloqueada'}
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 ${
                        item.unlocked
                          ? 'border-emerald-400 bg-emerald-500/20 text-emerald-400'
                          : 'pixel-chip-idle'
                      }`}
                    >
                      {item.unlocked ? (
                        <Check className="h-4 w-4 stroke-[3]" />
                      ) : (
                        <Lock className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-400">{item.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="pixel-inset h-3 flex-1 overflow-hidden p-[1px]">
                  <div
                    className={`pixel-gauge-fill h-full transition-[width] duration-300 ${
                      item.unlocked ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="shrink-0 text-xs font-bold text-slate-300 font-mono-tabular">
                  {item.current} / {item.target} {item.unitLabel}
                </span>
              </div>
            </article>
          );
        })}
      </div>

      {/* Paginação (máximo 5 troféus por página) */}
      {totalPages > 1 && (
        <div className="pixel-panel flex items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Página anterior"
            className="pixel-btn-secondary flex min-h-[44px] min-w-[44px] items-center justify-center disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <span className="text-xs font-semibold text-slate-400 font-mono-tabular">
            Página {page} de {totalPages}
          </span>

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            aria-label="Próxima página"
            className="pixel-btn-secondary flex min-h-[44px] min-w-[44px] items-center justify-center disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
