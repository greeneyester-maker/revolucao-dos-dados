import { useCallback, useEffect, useRef, useState } from "react";
import { Headphones, Mic, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

const SPEEDS = [1, 1.25, 1.5, 2] as const;

type Faixa = "resumo" | "podcast";

interface ChapterAudioEntry {
  /** Sintese rapida do capitulo (< 2 min). */
  resumo: string;
  /** Conversa com exemplos e metaforas extras; ausente enquanto o arquivo nao existe. */
  podcast?: string;
}

/**
 * Player do audio do capitulo (resumo + podcast).
 * Arquivos em public/audios; caminhos via import.meta.env.BASE_URL (GitHub Pages).
 * Sem arquivo (ou falha de carregamento): aviso discreto no lugar dos controles.
 */

const BASE = import.meta.env.BASE_URL; // reservado: caminhos dos áudios quando existirem (public/audios)
void BASE;

// Livro 2: áudios ainda não produzidos. Sem entrada, a pílula do capítulo fica
// desabilitada sozinha ("Áudio resumo em breve") — basta preencher quando existir.
export const CHAPTER_AUDIO: Record<string, ChapterAudioEntry> = {
  // Capa: boas-vindas em áudio. Uma faixa só, sem podcast.
  capa: {
    resumo: `${BASE}audios/capa_boas_vindas.m4a`,
  },
  prefacio: {
    resumo: `${BASE}audios/resumo_revolucao_dados_cap00_prefacio.m4a`,
    podcast: `${BASE}audios/podcast_revolucao_dados_cap00_prefacio.m4a`,
  },
  "capitulo-1": {
    resumo: `${BASE}audios/resumo_revolucao_dados_cap01.m4a`,
    podcast: `${BASE}audios/podcast_revolucao_dados_cap01.m4a`,
  },
  "capitulo-2": {
    resumo: `${BASE}audios/resumo_revolucao_dados_cap02.m4a`,
    podcast: `${BASE}audios/podcast_revolucao_dados_cap02.m4a`,
  },
  "capitulo-3": {
    resumo: `${BASE}audios/resumo_revolucao_dados_cap03.m4a`,
    podcast: `${BASE}audios/podcast_revolucao_dados_cap03.m4a`,
  },
  "capitulo-4": {
    resumo: `${BASE}audios/resumo_revolucao_dados_cap04.m4a`,
    podcast: `${BASE}audios/podcast_revolucao_dados_cap04.m4a`,
  },
  "capitulo-5": {
    resumo: `${BASE}audios/resumo_revolucao_dados_cap05.m4a`,
    podcast: `${BASE}audios/podcast_revolucao_dados_cap05.m4a`,
  },
  "capitulo-6": {
    resumo: `${BASE}audios/resumo_revolucao_dados_cap06.m4a`,
    podcast: `${BASE}audios/podcast_revolucao_dados_cap06.m4a`,
  },
  "capitulo-7": {
    resumo: `${BASE}audios/resumo_revolucao_dados_cap07.m4a`,
    podcast: `${BASE}audios/podcast_revolucao_dados_cap07.m4a`,
  },
  "capitulo-8": {
    resumo: `${BASE}audios/resumo_revolucao_dados_cap08.m4a`,
    podcast: `${BASE}audios/podcast_revolucao_dados_cap08.m4a`,
  },
  "capitulo-9": {
    resumo: `${BASE}audios/resumo_revolucao_dados_cap09.m4a`,
    podcast: `${BASE}audios/podcast_revolucao_dados_cap09.m4a`,
  },
  "capitulo-10": {
    resumo: `${BASE}audios/resumo_revolucao_dados_cap10.m4a`,
    podcast: `${BASE}audios/podcast_revolucao_dados_cap10.m4a`,
  },
  "capitulo-11": {
    resumo: `${BASE}audios/resumo_revolucao_dados_cap11.m4a`,
    podcast: `${BASE}audios/podcast_revolucao_dados_cap11.m4a`,
  },
  // Capítulo Final (Aprenda Mais): palavras finais em áudio. Uma faixa só.
  "aprenda-mais": {
    resumo: `${BASE}audios/encerramento.m4a`,
  },
};

/** Legenda de apoio exibida abaixo do seletor de faixas. */
const SUBTITULO: Record<Faixa, string> = {
  resumo: "Síntese rápida do capítulo (< 2 min)",
  podcast: "Conversa com exemplos e metáforas extras",
};

/** Player ativo no momento: ao montar um novo, o anterior e pausado (sem sons sobrepostos). */
let activeAudio: HTMLAudioElement | null = null;

function pauseActiveAudio(): void {
  if (activeAudio && !activeAudio.paused) {
    activeAudio.pause();
  }
}

function fmt(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

const PILL_BASE =
  "flex min-h-9 items-center justify-center gap-1.5 rounded-md px-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

interface ChapterAudioPlayerProps {
  chapterId: string;
  /** Legenda customizada; usada nos blocos de uma faixa só (capa e encerramento). */
  subtitulo?: string;
}

export function ChapterAudioPlayer({ chapterId, subtitulo }: ChapterAudioPlayerProps) {
  const entry = CHAPTER_AUDIO[chapterId];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const primeira = useRef(true);
  const [faixa, setFaixa] = useState<Faixa>("resumo");
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState<number>(1);
  // falha agora é POR FAIXA: o podcast indisponível não derruba o resumo.
  const [falhaEm, setFalhaEm] = useState<Faixa | null>(null);
  const faixaRef = useRef<Faixa>("resumo");
  faixaRef.current = faixa;

  const isPodcast = faixa === "podcast";
  const src = isPodcast ? entry?.podcast : entry?.resumo;
  const podcastEmBreve = !entry?.podcast;

  // Pausa ao desmontar (troca de capitulo / saida da pagina) e libera o registro.
  useEffect(() => {
    const el = audioRef.current;
    return () => {
      if (el) el.pause();
      if (activeAudio === el) activeAudio = null;
    };
  }, []);

  // Troca de faixa: pausa o audio atual, zera tempo/duracao e adota a nova
  // fonte (a src do <audio> ja foi atualizada pelo React). Nunca dispara autoplay.
  useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    const el = audioRef.current;
    setPlaying(false);
    setCurrent(0);
    setDuration(0);
    setFalhaEm(null);
    if (!el) return;
    el.pause();
    try {
      el.currentTime = 0;
    } catch {
      /* alguns navegadores nao aceitam currentTime antes dos metadados */
    }
    el.load();
  }, [faixa]);

  const fail = useCallback(() => {
    const el = audioRef.current;
    if (el) el.pause();
    setPlaying(false);
    // marca a falha na faixa atual — não nas outras — e volta para uma que funcione.
    const queFalhou = faixaRef.current;
    setFalhaEm(queFalhou);
    if (queFalhou === "podcast" && entry?.resumo) {
      setFaixa("resumo");
    } else if (queFalhou === "resumo" && entry?.podcast) {
      setFaixa("podcast");
    }
  }, [entry?.resumo, entry?.podcast]);

  const toggle = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      pauseActiveAudio();
      activeAudio = el;
      el.play()
        .then(() => setPlaying(true))
        .catch(() => fail());
    } else {
      el.pause();
      setPlaying(false);
    }
  }, [fail]);

  const cycleSpeed = useCallback(() => {
    const el = audioRef.current;
    const next = SPEEDS[(SPEEDS.indexOf(speed as (typeof SPEEDS)[number]) + 1) % SPEEDS.length];
    setSpeed(next);
    if (el) el.playbackRate = next;
  }, [speed]);

  const seek = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = audioRef.current;
      if (!el || !duration) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const pct = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      el.currentTime = pct * duration;
      setCurrent(el.currentTime);
    },
    [duration],
  );

  const podcastIndisponivel = !entry?.podcast || falhaEm === "podcast";
  const resumoIndisponivel = !entry?.resumo || falhaEm === "resumo";
  // Capa e encerramento têm uma faixa só: o seletor perde o sentido e sai.
  const faixaUnica = !entry?.podcast;

  // só esconde o player quando NENHUMA das duas faixas está disponível.
  if (!entry || (resumoIndisponivel && podcastIndisponivel)) {
    return (
      <div className="mt-6 flex items-center gap-2.5 rounded-lg border border-dashed border-border bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
        <Headphones className="h-4 w-4 shrink-0" />
        <span>{isPodcast ? "Podcast em breve" : "Áudio resumo em breve"}</span>
      </div>
    );
  }

  const pct = duration > 0 ? Math.min(100, (current / duration) * 100) : 0;
  const labelFaixa = isPodcast ? "podcast" : "áudio resumo";

  return (
    <section className="mt-6 rounded-lg border border-border bg-card/60 px-4 py-3">
      {!faixaUnica && (
        <div className="grid grid-cols-2 gap-1.5" role="group" aria-label="Formato do áudio">
          <button
            type="button"
            onClick={() => setFaixa("resumo")}
            aria-pressed={!isPodcast}
            disabled={resumoIndisponivel}
            title={resumoIndisponivel ? "Áudio resumo em breve" : "Ouvir o resumo do capítulo"}
            className={cn(
              PILL_BASE,
              resumoIndisponivel &&
                "cursor-not-allowed border border-dashed border-border text-muted-foreground/50 opacity-60",
              !resumoIndisponivel &&
                (isPodcast
                  ? "border border-border bg-transparent text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  : "bg-primary text-primary-foreground"),
            )}
          >
            <Headphones className="h-3.5 w-3.5" />
            Resumo
          </button>
          <button
            type="button"
            onClick={() => setFaixa("podcast")}
            aria-pressed={isPodcast}
            disabled={podcastIndisponivel}
            title={podcastIndisponivel ? "Podcast deste capítulo em breve" : "Ouvir o podcast do capítulo"}
            className={cn(
              PILL_BASE,
              podcastIndisponivel &&
                "cursor-not-allowed border border-dashed border-border text-muted-foreground/50 opacity-60",
              !podcastIndisponivel &&
                (isPodcast
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-transparent text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                ),
            )}
          >
            <Mic className="h-3.5 w-3.5" />
            Podcast
          </button>
        </div>
      )}
      <p
        className={cn(
          "text-[11px] leading-snug text-muted-foreground",
          faixaUnica ? "mb-3" : "mt-2",
        )}
      >
        {subtitulo ?? SUBTITULO[faixa]}
      </p>
      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? `Pausar ${labelFaixa}` : `Ouvir ${labelFaixa}`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-px" />}
        </button>
        <div className="min-w-0 flex-1">
          <div
            role="presentation"
            onClick={seek}
            className="group h-1.5 w-full cursor-pointer rounded-full bg-accent"
            aria-label="Progresso do áudio"
          >
            <div className="relative h-full rounded-full bg-primary" style={{ width: `${pct}%` }}>
              <span className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-primary opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          </div>
          <div className="mt-1 flex items-center justify-between text-[11px] tabular-nums text-muted-foreground">
            <span>{fmt(current)}</span>
            <span>{fmt(duration)}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={cycleSpeed}
          className="inline-flex h-7 min-w-11 items-center justify-center rounded-md border border-border px-2 text-[11px] font-bold text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          aria-label={`Velocidade de reprodução: ${speed}x. Clique para alternar`}
          title="Velocidade de reprodução"
        >
          {speed}x
        </button>
      </div>
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onError={fail}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration || 0);
          setFalhaEm(null);
        }}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
    </section>
  );
}