import { TagsTypes } from '@/components/HTML/HTMLtypes';

/**
 * Affiche un Tag contenant un texte ainsi qu'un logo
 * @param logo - Url du logo
 * @param onClick - Event handler for the click event
 */
export function Tags({ children, logo, onClick }: TagsTypes) {
  return (
    <li className="tag" onClick={onClick}>
      <img src={logo} alt={children?.toString()} />
      {children}
    </li>
  );
}
