'use client';

import { ChooseLocation } from '@/entities/cinema';
import { useStartingSessions } from '@/entities/movie';
import { dateLabel, nowInSaoPaulo } from '@/shared/lib/date';
import { useAppStore } from '@/shared/store';
import { Button, FilmLoader, LinkButton, TextLink } from '@/shared/ui';

/**
 * Sessions starting in the next 60 minutes in the user's city. Without a
 * city it asks for one; with none starting it says so and points to the
 * rest of today's program, keeping the city.
 */
export function NowDialog() {
  const closeDialog = useAppStore((s) => s.closeDialog);
  const openDialog = useAppStore((s) => s.openDialog);
  const city = useAppStore((s) => (s.location.uf && s.location.city) || '');
  const sessions = useStartingSessions();
  const now = nowInSaoPaulo();

  let body;
  if (!city) {
    body = (
      <ChooseLocation>
        Escolha sua cidade para ver as sessões que começam na próxima hora.
      </ChooseLocation>
    );
  } else if (sessions.isPending) {
    body = <FilmLoader label="Buscando sessões da próxima hora…" compact />;
  } else if (sessions.isError) {
    body = (
      <div className="border border-line rounded-app p-5 bg-surface">
        <p className="m-0 mb-4 text-muted">
          Não foi possível carregar as sessões agora.
        </p>
        <Button onClick={() => void sessions.refetch()}>
          Tentar novamente
        </Button>
      </div>
    );
  } else if (!sessions.data.length) {
    body = (
      <div className="border border-line rounded-app p-5 bg-surface">
        <p className="m-0 mb-4 text-muted">
          Nenhuma sessão começa na próxima hora em {city}.
        </p>
        <LinkButton primary href="/filmes" onClick={() => closeDialog()}>
          Ver todos os horários de hoje
        </LinkButton>
      </div>
    );
  } else {
    body = (
      // minmax(0,1fr): long titles truncate instead of widening the column
      <ul className="m-0 p-0 list-none grid grid-cols-[minmax(0,1fr)] gap-2">
        {sessions.data.map((session) => (
          <li key={session.id}>
            <button
              type="button"
              // Opens the same purchase confirmation as the movie page
              onClick={() => openDialog('session', { sessionId: session.id })}
              className="w-full flex items-center gap-4 text-left p-3.5 rounded-2xl border border-line bg-surface2 hover:border-lime/40 transition-colors"
            >
              <strong className="text-lime text-xl tabular-nums shrink-0 w-[62px]">
                {session.time}
              </strong>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold truncate">
                  {session.title || 'Filme'}
                </span>
                <small className="block text-muted text-xs mt-0.5 truncate">
                  {[session.cinema, session.room, session.tech, session.lang]
                    .filter(Boolean)
                    .join(' · ')}
                </small>
              </span>
            </button>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div>
      <p className="text-[11px] tracking-[0.17em] uppercase font-extrabold text-lime mb-2">
        Nos próximos 60 minutos
      </p>
      <h2 className="text-[34px] leading-[1.08] tracking-tight m-0 mb-3 pr-10">
        Começando agora
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-5">
        {dateLabel(now.date)} · {now.hour}:{now.minute}
        {city && (
          <>
            {' '}
            · {city} ·{' '}
            <TextLink onClick={() => openDialog('location')}>
              Trocar cidade
            </TextLink>
          </>
        )}
      </p>
      {body}
    </div>
  );
}
