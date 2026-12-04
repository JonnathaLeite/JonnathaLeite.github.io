import { asset } from '@/lib/seo';

export function VideoEmbed({ src, title }: { src: string; title: string }) {
  const isFile = /\.(mp4|webm)$/i.test(src);
  return (
    <div className="border-line bg-surface-2 aspect-video overflow-hidden rounded-xl border">
      {isFile ? (
        <video
          src={src.startsWith('http') ? src : asset(src)}
          controls
          preload="metadata"
          className="size-full"
        >
          <track kind="captions" />
        </video>
      ) : (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          className="size-full"
        />
      )}
    </div>
  );
}
