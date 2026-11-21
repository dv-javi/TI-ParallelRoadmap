import { useInfiniteQuery } from '@tanstack/react-query'
import { BookOpenCheck, Flame, Medal, RefreshCw, Trophy, Users, Zap } from 'lucide-react'
import { insforge } from '@/lib/insforge'
import { useAuth } from '@/lib/auth'
import { levelFromXP } from '@/lib/stats'
import { Progress } from '@/components/ui/progress'
import { useLocale } from '@/lib/locale'

type Player = {
  rank_position: number
  display_name: string
  total_xp: number
  completed_lessons: number
  total_lessons: number
  current_streak: number
  total_players: number
  community_xp: number
  community_completed_lessons: number
}

export function Leaderboard() {
  const { t } = useLocale()
  const { user } = useAuth()
  const board = useInfiniteQuery({
    queryKey: ['public-leaderboard'],
    enabled: !!user,
    staleTime: 60_000,
    initialPageParam: 0,
    queryFn: async ({ pageParam }) => {
      const { data, error } = await insforge.database.rpc('get_public_leaderboard', { p_limit: 100, p_offset: pageParam })
      if (error) throw new Error(error.message)
      return (data ?? []) as Player[]
    },
    getNextPageParam: (lastPage, pages) => lastPage.length === 100 ? pages.length * 100 : undefined,
  })
  const players = board.data?.pages.flat() ?? []

  return (
    <div className="mx-auto max-w-6xl space-y-8 text-white">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <p className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[.2em] text-neutral-500"><Trophy size={14} /> {t("Arena de aprendizaje")}</p>
          <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">{t("Clasificación")}</h1>
          <p className="mt-2 max-w-xl text-sm text-neutral-400">{t("Cada lección suma experiencia. Sigue avanzando y escala posiciones.")}</p>
        </div>
        <button type="button" onClick={() => void board.refetch()} disabled={board.isFetching} className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-neutral-400 transition hover:bg-white/5 hover:text-white disabled:opacity-50"><RefreshCw size={15} className={board.isFetching ? 'animate-spin' : ''} /> {t("Actualizar")}</button>
      </header>

       {board.isLoading ? <div className="rounded-3xl border border-white/10 p-8 text-sm text-neutral-400">{t("Cargando clasificación…")}</div>
        : board.isError ? <section role="alert" className="rounded-3xl border border-white/10 p-8"><h2 className="font-medium">{t("No se pudo cargar la clasificación")}</h2><p className="mt-2 text-sm text-neutral-400">{board.error.message}</p><button type="button" onClick={() => void board.refetch()} className="mt-4 text-sm text-white underline underline-offset-4">{t("Intentar de nuevo")}</button></section>
          : players.length === 0 ? <section className="rounded-3xl border border-white/10 p-8 text-center"><Trophy size={24} className="mx-auto text-neutral-500" /><h2 className="mt-4 text-xl font-medium">{t("Aún no hay puntuaciones")}</h2><p className="mt-2 text-sm text-neutral-400">{t("Completa una lección para inaugurar la clasificación.")}</p></section>
            : <>
              <section aria-label="Resumen de la comunidad" className="grid gap-4 sm:grid-cols-3">
                <Summary icon={Users} label="Aprendices registrados" value={Number(players[0]?.total_players ?? 0).toLocaleString()} />
                <Summary icon={Zap} label="XP acumulada" value={Number(players[0]?.community_xp ?? 0).toLocaleString()} />
                <Summary icon={BookOpenCheck} label="Lecciones completadas" value={Number(players[0]?.community_completed_lessons ?? 0).toLocaleString()} />
              </section>

              <section aria-label="Top aprendices" className="grid gap-3 md:grid-cols-3">
                {players.slice(0, 3).map((player) => <article key={player.rank_position} className={`relative overflow-hidden rounded-3xl border p-6 ${player.rank_position === 1 ? 'border-white/25 bg-white/[.07] md:-translate-y-2' : 'border-white/10 bg-white/[.025]'}`}>
                  <div className="flex items-center justify-between"><span className="font-mono text-xs tracking-widest text-neutral-500">{t("RANK")}{' '}{String(player.rank_position).padStart(2, '0')}</span><Medal size={18} className={player.rank_position === 1 ? 'text-white' : 'text-neutral-500'} /></div>
                  <h2 className="mt-6 truncate text-xl font-medium">{player.display_name || 'Aprendiz'}</h2>
                  <p className="mt-1 text-sm text-neutral-500">{t("Nivel")}{' '}{levelFromXP(Number(player.total_xp)).level}</p>
                  <div className="mt-6 flex items-center justify-between"><span className="flex items-center gap-2 text-sm text-neutral-400"><Zap size={15} /> {t("XP")}</span><strong className="text-2xl font-light tabular-nums">{Number(player.total_xp).toLocaleString()}</strong></div>
                </article>)}
              </section>

              <section className="overflow-hidden rounded-3xl border border-white/10 bg-white/[.02]">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/10 px-5 py-5 sm:px-7"><div><h2 className="text-lg font-medium">{t("Todos los aprendices")}</h2><p className="mt-1 text-xs text-neutral-500">{t("Ordenados por XP total · mostrando")}{' '}{players.length} {t("de")}{' '}{Number(players[0]?.total_players ?? 0)}</p></div><span className="text-xs text-neutral-500">{t("Cada página muestra hasta 100")}</span></div>
                <ol className="divide-y divide-white/[.07]">
                  {players.map((player) => {
                    const level = levelFromXP(Number(player.total_xp))
                    const completion = player.total_lessons ? Math.round(Number(player.completed_lessons) / Number(player.total_lessons) * 100) : 0
                    return <li key={player.rank_position} className="grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-3 px-5 py-4 transition-colors hover:bg-white/[.025] sm:grid-cols-[3rem_minmax(12rem,1.5fr)_minmax(8rem,1fr)_minmax(5rem,.6fr)_minmax(5rem,.6fr)_minmax(5rem,.5fr)] sm:gap-5 sm:px-7">
                      <span className={`font-mono text-sm tabular-nums ${player.rank_position <= 3 ? 'text-white' : 'text-neutral-500'}`}>#{player.rank_position}</span>
                      <div className="min-w-0"><p className="truncate text-sm font-medium">{player.display_name || 'Aprendiz'}</p><p className="mt-1 text-xs text-neutral-500">{t("Nivel")}{' '}{level.level} · {level.xpIntoLevel}/{level.xpForNextLevel} {t("XP al siguiente")}</p></div>
                      <div className="hidden sm:block"><div className="mb-2 flex justify-between text-xs text-neutral-500"><span>{t("Progreso")}</span><span>{completion}%</span></div><Progress value={completion} className="h-1.5" /></div>
                      <span className="hidden items-center justify-end gap-1.5 text-sm tabular-nums text-neutral-300 sm:flex"><BookOpenCheck size={14} className="text-neutral-500" />{player.completed_lessons}/{player.total_lessons}</span>
                      <span className="hidden items-center justify-end gap-1.5 text-sm tabular-nums text-neutral-300 sm:flex"><Flame size={14} className="text-neutral-500" />{player.current_streak}d</span>
                      <span className="flex items-center justify-end gap-1.5 text-sm font-medium tabular-nums"><Zap size={14} className="text-neutral-400" />{Number(player.total_xp).toLocaleString()}<span className="hidden text-xs font-normal text-neutral-500 sm:inline">{t("XP")}</span></span>
                      {Number(player.current_streak) > 0 && <span className="col-start-2 flex items-center gap-1 text-xs text-neutral-500 sm:hidden"><Flame size={12} />{player.current_streak} {t("días ·")}{' '}{completion}{t("% completado")}</span>}
                    </li>
                  })}
                </ol>
                {board.hasNextPage && <div className="border-t border-white/10 p-4 text-center"><button type="button" onClick={() => void board.fetchNextPage()} disabled={board.isFetchingNextPage} className="rounded-full px-4 py-2 text-sm text-neutral-300 transition hover:bg-white/5 hover:text-white disabled:opacity-50">{board.isFetchingNextPage ? 'Cargando…' : 'Cargar más aprendices'}</button></div>}
              </section>
              <p className="text-xs leading-5 text-neutral-500">{t("La clasificación solo muestra el nombre público y métricas de aprendizaje. No incluye correos ni identificadores de cuenta.")}</p>
            </>}
    </div>
  )
}

function Summary({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string }) {
  return <div className="rounded-2xl border border-white/10 bg-white/[.025] p-5"><p className="flex items-center gap-2 text-xs text-neutral-500"><Icon size={14} />{label}</p><p className="mt-3 text-2xl font-light tabular-nums">{value}</p></div>
}
