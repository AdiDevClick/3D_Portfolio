import { ContactIconsHandle } from '@/components/3DComponents/Contact/ContactIconsContainer';
import { ReducerType } from '@/hooks/reducers/carouselTypes';
import { FloatProps } from '@react-three/drei';
import { JSX, Ref } from 'react';
import { Group } from 'three';

export type ContactIconsContainerProps = {
  ref: Ref<Group>;
  modalRef: Ref<ContactIconsHandle>;
  scalar: ReducerType['generalScaleX'];
  isMobile?: ReducerType['isMobile'];
  /** @defaultValue true */
  tooltips?: boolean;
  width?: number;
} & Omit<JSX.IntrinsicElements['group'], 'ref'>;

export interface Model extends FloatProps {
  model: string;
  name: string;
  rotation?: [number, number, number];
  modelPosition: {
    mobile: [number, number, number];
    default: [number, number, number];
  };
  link?: string;
}

export interface FloatIconProps
  extends
    Omit<Model, 'modelPosition'>,
    Omit<JSX.IntrinsicElements['group'], 'ref' | keyof FloatProps> {}

export interface IconsTypes {
  model: Model['model'];
  hovered?: boolean;
  scale?: number;
}

export interface ContactIconsContainerProviderTypes extends Omit<
  ContactIconsContainerProps,
  'ref'
> {
  floatOptions: FloatProps;
  models: Model[];
}
