'use client';

import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { allMovies, type Movie } from '@/entities/movie';
import { MONTH_NAMES, nowInSaoPaulo, validDate } from '@/shared/lib/date';
import { setUrlParam } from '@/shared/lib/route';
import { useAppStore } from '@/shared/store';
import { Icon } from '@/shared/ui';
import { MovieCard } from './MovieCard';

const WEEKDAYS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const WEEKDAY_NAMES = [
  'Domingo',
  'Segunda',
  'Terça',
  'Quarta',
  'Quinta',
  'Sexta',
  'Sábado',
];

/** "2026-12" moved by `step` months. */
function shiftMonth(month: string, step: number): string {
  const date = new Date(`${month}-01T12:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + step);
  return date.toISOString().slice(0, 7);
}

/** "2026-12" → "Dezembro de 2026". */
const monthTitle = (month: string) =>
  `${MONTH_NAMES[Number(month.slice(5)) - 1]} de ${month.slice(0, 4)}`;

/** "2026-12-03" → "Quinta, 3 de dezembro". */
function dayTitle(date: string): string {
  const d = new Date(`${date}T12:00:00Z`);
  return `${WEEKDAY_NAMES[d.getUTCDay()]}, ${d.getUTCDate()} de ${MONTH_NAMES[
    d.getUTCMonth()
  ].toLowerCase()}`;
}

const dayAnchor = (date: string) => `dia-${date}`;

/**
 * Release calendar: one month at a time (`?mes=2026-12` in the URL, the
 * current month by default), a grid marking the days with releases and,
 * below, each day's movies. Browsing is limited to the months that have
 * releases, plus the current one.
 */
export function CalendarApp() {
  const content = useAppStore((s) => s.content);
  const today = nowInSaoPaulo().date;
  const thisMonth = today.slice(0, 7);

  // Only movies the catalog gives a release date: without one, `releaseDate`
  // is just the first session (today for most of them), not a release
  const movies = useMemo(
    () =>
      allMovies(content).filter(
        (m) => validDate(m.releaseDate) && validDate(m.originalRelease)
      ),
    [content]
  );
  const [firstMonth, lastMonth] = useMemo(() => {
    const months = movies.map((m) => m.releaseDate.slice(0, 7));
    return [
      [thisMonth, ...months].sort()[0],
      [thisMonth, ...months].sort().at(-1)!,
    ];
  }, [movies, thisMonth]);

  const searchParams = useSearchParams();
  const picked = searchParams.get('mes') ?? '';
  const month =
    /^\d{4}-\d{2}$/.test(picked) && picked >= firstMonth && picked <= lastMonth
      ? picked
      : thisMonth;
  const goTo = (value: string) => setUrlParam('mes', value, thisMonth);

  // The month's releases by day, titles in alphabetical order
  const byDay = useMemo(() => {
    const days = new Map<string, Movie[]>();
    for (const m of movies) {
      if (!m.releaseDate.startsWith(month)) continue;
      days.set(m.releaseDate, [...(days.get(m.releaseDate) ?? []), m]);
    }
    for (const list of days.values())
      list.sort((a, b) => a.t.localeCompare(b.t, 'pt-BR'));
    return days;
  }, [movies, month]);
  const releaseDays = [...byDay.keys()].sort();

  const first = new Date(`${month}-01T12:00:00Z`);
  const leading = first.getUTCDay();
  const daysInMonth = new Date(
    Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)
  ).getUTCDate();
  const cells = [
    ...Array.from({ length: leading }, () => ''),
    ...Array.from(
      { length: daysInMonth },
      (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`
    ),
  ];

  const scrollToDay = (date: string) =>
    document
      .getElementById(dayAnchor(date))
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const navButton =
    'w-11 h-11 rounded-full border border-line grid place-items-center hover:border-lime/50 hover:text-lime transition-colors disabled:opacity-30 disabled:pointer-events-none';

  return (
    <div className="page pt-[120px] max-sm:pt-[101px] pb-13 min-h-[65vh]">
      <div className="w-[min(1220px,calc(100%-56px))] max-sm:w-[calc(100%-32px)] mx-auto">
        <header className="mb-6">
          <p className="text-[11px] tracking-[0.17em] uppercase font-extrabold text-lime mb-2">
            Estreias nos cinemas
          </p>
          <h1 className="text-[48px] max-sm:text-[38px] -tracking-[0.05em] leading-[1.05] m-0">
            Calendário de filmes
          </h1>
        </header>

        <section
          aria-label="Calendário do mês"
          className="border border-line rounded-app bg-surface p-6 max-sm:p-3.5"
        >
          <div className="flex items-center justify-between gap-3 mb-5 max-sm:mb-4">
            <button
              type="button"
              className={navButton}
              aria-label="Mês anterior"
              disabled={month <= firstMonth}
              onClick={() => goTo(shiftMonth(month, -1))}
            >
              <Icon name="arrow" className="w-4 h-4 rotate-180" />
            </button>
            <div className="text-center">
              <h2 className="text-[26px] max-sm:text-xl tracking-tight m-0">
                {monthTitle(month)}
              </h2>
              <p className="text-[13px] text-muted m-0 mt-0.5">
                {releaseDays.length
                  ? `${[...byDay.values()].flat().length} estreias em ${releaseDays.length} ${releaseDays.length === 1 ? 'dia' : 'dias'}`
                  : 'Nenhuma estreia neste mês'}
                {month !== thisMonth && (
                  <>
                    {' · '}
                    <button
                      type="button"
                      className="text-lime hover:underline"
                      onClick={() => goTo(thisMonth)}
                    >
                      Voltar para hoje
                    </button>
                  </>
                )}
              </p>
            </div>
            <button
              type="button"
              className={navButton}
              aria-label="Próximo mês"
              disabled={month >= lastMonth}
              onClick={() => goTo(shiftMonth(month, 1))}
            >
              <Icon name="arrow" className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1.5 max-sm:gap-1">
            {WEEKDAYS.map((weekday) => (
              <div
                key={weekday}
                className="text-center text-[11px] uppercase tracking-[0.12em] font-bold text-faint pb-1"
              >
                {weekday}
              </div>
            ))}
            {cells.map((date, index) => {
              if (!date) return <div key={`blank-${index}`} />;
              const releases = byDay.get(date) ?? [];
              const isToday = date === today;
              const dayNumber = Number(date.slice(8));
              const base = `min-h-[92px] max-sm:min-h-[48px] rounded-xl p-2 max-sm:p-1 text-left flex flex-col ${
                isToday ? 'ring-2 ring-lime' : ''
              }`;
              if (!releases.length)
                return (
                  <div
                    key={date}
                    className={`${base} border border-line/50 text-faint`}
                  >
                    <span className="text-sm max-sm:text-xs max-sm:text-center">
                      {dayNumber}
                    </span>
                  </div>
                );
              return (
                <button
                  key={date}
                  type="button"
                  onClick={() => scrollToDay(date)}
                  aria-label={`${dayTitle(date)}: ${releases.length} ${releases.length === 1 ? 'estreia' : 'estreias'}`}
                  className={`${base} border border-lime/35 bg-lime-soft hover:border-lime transition-colors`}
                >
                  <span className="text-sm font-bold text-lime max-sm:text-xs max-sm:text-center">
                    {dayNumber}
                  </span>
                  {/* Titles on wide screens, a count on phones */}
                  <span className="mt-1 grid gap-0.5 min-w-0 max-sm:hidden">
                    {releases.slice(0, 2).map((m) => (
                      <span
                        key={m.id}
                        className="text-[11px] leading-tight truncate text-[#dce3dc]"
                      >
                        {m.t}
                      </span>
                    ))}
                    {releases.length > 2 && (
                      <span className="text-[11px] text-muted">
                        +{releases.length - 2}{' '}
                        {releases.length - 2 === 1 ? 'filme' : 'filmes'}
                      </span>
                    )}
                  </span>
                  <span className="hidden max-sm:block mt-auto text-center text-[10px] font-bold text-lime">
                    {releases.length}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {releaseDays.map((date) => (
          <section
            key={date}
            id={dayAnchor(date)}
            className="pt-10 scroll-mt-[96px]"
          >
            <h2 className="text-[26px] max-sm:text-[22px] tracking-tight m-0 mb-4">
              {dayTitle(date)}
              {date === today && (
                <span className="ml-2 align-middle text-[11px] uppercase tracking-[0.12em] font-extrabold text-lime">
                  Hoje
                </span>
              )}
            </h2>
            <div className="grid grid-cols-6 max-lg:grid-cols-5 max-md:grid-cols-4 max-sm:grid-cols-2 gap-x-4 gap-y-6">
              {byDay.get(date)!.map((m) => (
                <MovieCard key={m.id} m={m} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
