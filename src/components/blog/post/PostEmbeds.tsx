import { useState } from 'react';
import { Link } from 'react-router-dom';
import { materialsData } from '@/data/materialsData';

/** Vídeo do YouTube: miniatura real e o player só carrega no clique. */
export const PostVideo = ({ id, title, channel }: { id: string; title: string; channel?: string }) => {
  const [on, setOn] = useState(false);
  return (
    <figure className="post-video">
      <div className="post-video-frame">
        {on ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setOn(true)} aria-label={`Assistir: ${title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />
            <span className="post-video-play" aria-hidden>
              <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption>
        Vídeo no canal {channel ?? 'RevHackers TV'}: {title}
      </figcaption>
    </figure>
  );
};

/** Card de material rico, com os dados de materialsData. */
export const PostMaterial = ({ slug }: { slug: string }) => {
  const m = materialsData.find((x) => x.slug === slug);
  if (!m) return null;
  return (
    <Link to={`/materiais/${m.slug}`} className="post-material">
      <span className="post-material-type">
        {m.type} gratuito
      </span>
      <span className="post-material-title">{m.title}</span>
      <span className="post-material-cta">Baixar material</span>
    </Link>
  );
};
