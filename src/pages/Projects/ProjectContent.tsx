import { Tags } from '@/components/HTML/tags/Tags';
import { TagsContainer } from '@/components/HTML/tags/TagsContainer';
import { ElementType } from '@/hooks/reducers/carouselTypes';
import { ThreeEvent } from '@react-three/fiber';
import { MouseEvent, useId } from 'react';

export type ProjectCardData = Pick<
  ElementType,
  'title' | 'description' | 'content' | 'stack' | 'links'
> & {
  qrCodeImage?: string;
};

export type CardType = {
  card: ProjectCardData;
  clickEvent: (
    e: PointerEvent & ThreeEvent<MouseEvent> & MouseEvent<HTMLDivElement>,
  ) => void;
  onClickQRCodesSelection?: (
    e: PointerEvent & ThreeEvent<MouseEvent> & MouseEvent<HTMLDivElement>,
  ) => void;
};

/**
 * Project content component.
 * @param card - Card data.
 * @param clickEvent - Event handler for the click event.
 * @param onClickQRCodesSelection - Event handler for the QR codes selection.
 */
export function ProjectContent({
  card,
  clickEvent,
  onClickQRCodesSelection,
}: CardType) {
  Array.isArray(card.stack) ? card.stack : [card.stack];

  const handleTagClickForQRCodes = (
    e: PointerEvent & ThreeEvent<MouseEvent> & MouseEvent<HTMLDivElement>,
    details: Pick<ProjectCardData, 'links'>,
  ) => {
    e.stopPropagation();
    e.preventDefault();
    onClickQRCodesSelection?.(details);
  };

  return (
    <>
      <span onClick={clickEvent} className="card__close"></span>
      <h2 className="card__title">{card.title}</h2>
      <TagsContainer>
        {card.links.map((element) => {
          const id = useId();
          const logo = import.meta.env.BASE_URL + element.logo;

          if (card.qrCodeImage)
            return (
              <Tags
                onClick={(e) => handleTagClickForQRCodes(e, element)}
                key={id}
                logo={logo}
              >
                {element.name}
              </Tags>
            );

          return (
            <a
              key={id}
              href={element.link}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Tags logo={logo}>{element.name}</Tags>
            </a>
          );
        })}
      </TagsContainer>
      <p className="card__description">{card.description}</p>
      {card.qrCodeImage && (
        <img
          src={card.qrCodeImage}
          alt="QR code"
          style={{
            maxWidth: '260px',
            display: 'block',
            margin: '0.5rem auto 1rem auto',
            borderRadius: '12px',
            background: '#fff',
            padding: '0.5rem',
          }}
        />
      )}
      <ul className="card__content">
        {card.content.map((text, index) => (
          <li className="content__item" key={index}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 1C12 1 12 8 10 10C8 12 1 12 1 12C1 12 8 12 10 14C12 16 12 23 12 23C12 23 12 16 14 14C16 12 23 12 23 12C23 12 16 12 14 10C12 8 12 1 12 1Z"></path>
            </svg>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <TagsContainer>
        {Object.entries(card.stack).map(([text, logoUrl]) => {
          const id = useId();
          return (
            <Tags
              key={id}
              logo={(import.meta.env.BASE_URL + logoUrl) as string}
            >
              {text}
            </Tags>
          );
        })}
      </TagsContainer>
    </>
  );
}
