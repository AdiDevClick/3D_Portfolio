import { onScrollHandler } from '@/components/3DComponents/Carousel/Functions';
import {
  ProjectCardData,
  ProjectContent,
} from '@/pages/Projects/ProjectContent';
import '@css/Card.scss';
import { ThreeEvent } from '@react-three/fiber';
import { MouseEvent, TouchEvent, useEffect, useRef } from 'react';

export type ProjectContainerClickEventTypes = PointerEvent &
  ThreeEvent<MouseEvent> &
  MouseEvent<HTMLDivElement>;

type ProjectContainerTypes = {
  onClick: (e: ProjectContainerClickEventTypes) => void;
  onClickQRCodesSelection?: (e: ProjectContainerClickEventTypes) => void;
  card: ProjectCardData;
  isModal?: boolean;
};

let startY = 0;
let startCameraY = 0;
/**
 * Contains the project content/informations.
 * @param onClick - Clic function from the card.
 * @param card - Card data.
 * @param isModal - Whether the card is in a modal.
 * @param props - Additional props.
 */
export function ProjectContainer({
  onClick,
  card,
  isModal = false,
  ...props
}: ProjectContainerTypes) {
  // const { camera } = useThree();
  const containerRef = useRef<HTMLDivElement>(null);
  // const [origin, setOrigin] = useState({
  //     x: 0,
  //     y: 0,
  // });
  // const [lastTranslate, setLastTranslate] = useState({
  //     x: 0,
  //     y: 0,
  // });
  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.targetTouches[0]) {
      e.stopPropagation();

      const eventPoint = e.targetTouches[0];
      startY = eventPoint.clientY;
      // setOrigin({ x: eventPoint.screenX, y: eventPoint.screenY });
    }
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (!e.targetTouches[0]) return;
    const card = e.currentTarget.parentNode?.querySelector('.card');
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;

    const currentY = e.targetTouches[0].clientY;
    const isMovingUp = currentY < startY;
    const isMovingDown = currentY > startY;

    const isAtTop = scrollTop <= 0;
    const isAtBottom = scrollTop >= scrollHeight - clientHeight;

    if ((isMovingUp && isAtBottom) || (isMovingDown && isAtTop)) {
      (card as HTMLElement).style.touchAction = 'none';
    } else {
      (card as HTMLElement).style.touchAction = 'auto';
    }
  };

  useEffect(() => {
    const handleOutsideClick = (e: globalThis.PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        onClick(e as unknown as ProjectContainerClickEventTypes);
      }
    };

    // Un léger délai (setTimeout 0) évite que le clic d'ouverture sur l'icône 3D
    // ne referme immédiatement la modale au même instant
    const timerId = setTimeout(() => {
      document.addEventListener('pointerdown', handleOutsideClick);
    }, 0);

    return () => {
      clearTimeout(timerId);
      document.removeEventListener('pointerdown', handleOutsideClick);
    };
  }, [isModal]);

  return (
    <div
      ref={containerRef}
      className={`card ${isModal ? 'card--modal' : ''}`.trim()}
      // onClick={onClick}
      onWheel={onScrollHandler}
      onTouchMove={handleTouchMove}
      onTouchStart={handleTouchStart}
      {...props}
    >
      <ProjectContent clickEvent={onClick} card={card} {...props} />
    </div>
  );
}

// function handleTouchStart(
//     e: PointerEvent & ThreeEvent<MouseEvent> & MouseEvent<HTMLDivElement>
// ) {
//     // Prevent default touch behavior to avoid scrolling
//     e.preventDefault();
// }

// function handleTouchMove(
//     e: PointerEvent & ThreeEvent<MouseEvent> & MouseEvent<HTMLDivElement>
// ) {
//     // Prevent default touch behavior to avoid scrolling
//     e.preventDefault();
// }
