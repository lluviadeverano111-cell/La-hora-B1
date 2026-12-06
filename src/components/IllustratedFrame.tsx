import { useState } from 'react';
import { Clock } from 'lucide-react';

interface IllustratedFrameProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClass?: string;
}

export function IllustratedFrame({
  src,
  alt,
  caption,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: IllustratedFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`overflow-hidden rounded-2xl border border-[#EADBF0] bg-[#FBF4FA] ${className}`}>
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#FCE7F3] via-[#F3E8FF] to-[#FEF9C3] p-6 text-center text-[#4C1D95]">
            <Clock className="h-8 w-8 opacity-70" />
            <span className="text-sm font-medium">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="border-t border-[#F0E4F5] bg-white px-4 py-2.5 font-display text-sm italic text-[#5B3E78]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
