import React, { useReducer, useRef, useState } from 'react';
import { gsap, Power0 } from 'gsap';
import '@/styles/App.css';
import { baseUrl } from '@/utils/functions';
import { Anchor } from './Anchor.tsx';

const arrayCards = [
  {
    title: 'Vampire',
    repo: 'https://github.com/20essentials/project-000-752',
    localImage: '/assets/n752.avif',
    id: '001'
  },
  {
    title: 'Espera',
    repo: 'https://github.com/20essentials/project-000-741',
    localImage: '/assets/n741.avif',
    id: '002'
  },
  {
    title: 'Amarrame',
    repo: 'https://github.com/20essentials/project-000-729',
    localImage: '/assets/n729.avif',
    id: '003'
  },
  {
    title: 'Isometric',
    repo: 'https://github.com/20essentials/project-000-696',
    localImage: '/assets/n696.avif',
    id: '004'
  },
  {
    title: 'Bes',
    repo: 'https://github.com/20essentials/project-000-735',
    localImage: '/assets/n735.avif',
    id: '005'
  },
  {
    title: 'Preloader',
    repo: 'https://github.com/20essentials/project-000-705',
    localImage: '/assets/n705.avif',
    id: '006'
  },
  {
    title: 'Super Sprite',
    repo: 'https://github.com/20essentials/project-000-746',
    localImage: '/assets/n746.avif',
    id: '007'
  },
  {
    title: 'Background Ac',
    repo: 'https://github.com/20essentials/project-000-711',
    localImage: '/assets/n711.avif',
    id: '008'
  },
  {
    title: 'Psico',
    repo: 'https://github.com/20essentials/project-000-759',
    localImage: '/assets/n759.avif',
    id: '009'
  },
  {
    title: 'Tormenta',
    repo: 'https://github.com/20essentials/project-000-765',
    localImage: '/assets/n765.avif',
    id: '010'
  },
  {
    title: 'Glowing',
    repo: 'https://github.com/20essentials/project-000-716',
    localImage: '/assets/n716.avif',
    id: '011'
  },
  {
    title: 'Fill Text Effect',
    repo: 'https://github.com/20essentials/project-000-722',
    localImage: '/assets/n722.avif',
    id: '012'
  },
  {
    title: 'Rating',
    repo: 'https://github.com/20essentials/project-000-776',
    localImage: '/assets/n776.avif',
    id: '013'
  },
  {
    title: 'ClipBoardPractice',
    repo: 'https://github.com/20essentials/project-000-782',
    localImage: '/assets/n782.avif',
    id: '014'
  },
  {
    title: 'Slander',
    repo: 'https://github.com/20essentials/project-000-790',
    localImage: '/assets/n790.avif',
    id: '015'
  },
  {
    title: 'Space',
    repo: 'https://github.com/20essentials/project-000-797',
    localImage: '/assets/n797.avif',
    id: '016'
  },
  {
    title: 'Video Mask',
    repo: 'https://github.com/20essentials/project-000-822',
    localImage: '/assets/n822.avif',
    id: '017'
  },
  {
    title: 'Transpir',
    repo: 'https://github.com/20essentials/project-000-840',
    localImage: '/assets/n840.avif',
    id: '018'
  },
  {
    title: 'Slider Vertical',
    repo: 'https://github.com/20essentials/project-000-862',
    localImage: '/assets/n862.avif',
    id: '019'
  },
  {
    title: 'Ginter',
    repo: 'https://github.com/20essentials/project-000-870',
    localImage: '/assets/n870.avif',
    id: '020'
  }
]

interface Cursor {
  x: number;
  y: number;
  opacity: number;
}

interface State {
  photoIndex: number;
  cursor: Cursor;
}

type Action =
  | { type: 'INCREMENT_PHOTO' }
  | { type: 'UPDATE_CURSOR'; x: number; y: number; opacity: number };

const INITIAL_STATE: State = {
  photoIndex: 0,
  cursor: { x: 0, y: 0, opacity: 0 }
};

const PhotoTransitionerReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'INCREMENT_PHOTO':
      return { ...state, photoIndex: (state.photoIndex + 1) % arrayCards.length };
    case 'UPDATE_CURSOR':
      return {
        ...state,
        cursor: { x: action.x, y: action.y, opacity: action.opacity }
      };
    default:
      return state;
  }
};

interface PhotoTransitionerProps {
  photos: typeof arrayCards;
  setCurrentRepo: (repo: string) => void;
}

export const PhotoTransitioner: React.FC<PhotoTransitionerProps> = ({
  photos,
  setCurrentRepo
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const photosContainerRef = useRef<HTMLDivElement>(null);
  const opacityTimerRef = useRef<number | null>(null);
  const playingRef = useRef(false);
  const [state, dispatch] = useReducer(PhotoTransitionerReducer, INITIAL_STATE);

  const hideCursor = () => {
    if (containerRef.current)
      containerRef.current.style.setProperty('--opacity', '0');
  };

  const initiateCursorTimeout = () => {
    if (opacityTimerRef.current) clearTimeout(opacityTimerRef.current);
    opacityTimerRef.current = window.setTimeout(hideCursor, 500);
  };

  const updateCursor = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    let clientX = 0,
      clientY = 0;

    if ('touches' in e && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else if ('clientX' in e) {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const { top, left, width, height } =
      containerRef.current.getBoundingClientRect();
    const x = ((clientX - left) / width) * 100;
    const y = ((clientY - top) / height) * 100;

    if (containerRef.current) {
      containerRef.current.style.setProperty('--cursorX', x.toString());
      containerRef.current.style.setProperty('--cursorY', y.toString());
      containerRef.current.style.setProperty('--opacity', '1');
    }

    dispatch({ type: 'UPDATE_CURSOR', x, y, opacity: 1 });
    initiateCursorTimeout();
  };

  const showNext = (e: React.MouseEvent) => {
    if (playingRef.current || !photosContainerRef.current) return;
    const children = photosContainerRef.current.children;
    const nextIndex = (state.photoIndex + 1) % photos.length;
    console.log(nextIndex);
    setCurrentRepo(arrayCards[nextIndex].repo);

    const tl = gsap.timeline({
      onStart: () => {
        playingRef.current = true;
        if (containerRef.current)
          containerRef.current.style.setProperty('--opacity', '1');
        initiateCursorTimeout();
      },
      onComplete: () => {
        playingRef.current = false;
        dispatch({ type: 'INCREMENT_PHOTO' });
      }
    });

    tl.set(children[nextIndex], { zIndex: state.photoIndex + 1 })
      .to(children[nextIndex], {
        '--radius': 150,
        duration: 0.75,
        ease: Power0.easeNone
      })
      .set(children[state.photoIndex], { '--radius': 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={updateCursor}
      onTouchMove={updateCursor}
      onMouseOut={hideCursor}
      className='photo-transitioner'
      style={
        {
          '--cursorX': state.cursor.x,
          '--cursorY': state.cursor.y,
          '--opacity': state.cursor.opacity
        } as React.CSSProperties
      }
    >
      <div ref={photosContainerRef} className='photo-transitioner__photos'>
        {arrayCards.map((photo, index) => (
          <img
            key={index}
            src={baseUrl(photo.localImage)}
            alt={photo.title}
            className={`photo-transitioner__photo ${
              index === state.photoIndex
                ? 'photo-transitioner__photo--active'
                : ''
            }`}
          />
        ))}
      </div>
      <button className='photo-transitioner__cursor' onClick={showNext} />
    </div>
  );
};

export const App: React.FC = () => {
  const [currentRepo, setCurrentRepo] = useState(arrayCards[0].repo);

  return (
    <aside className='am-the-container-cards'>
      <div className='app-container'>
        <PhotoTransitioner photos={arrayCards} setCurrentRepo={setCurrentRepo} />
        <h1>Click a Photo</h1>
      </div>
      <Anchor currentRepo={currentRepo} />
    </aside>
  );
};
