import { IconsContainerProvider } from '@/api/contexts/IconsContainerProvider';
import { FloatIcon } from '@/components/3DComponents/3DIcons/FloatIcon';
import {
  ContactIconsContainerProps,
  Model,
} from '@/components/3DComponents/Contact/ContactTypes';
import { GridLayout } from '@/components/3DComponents/Grid/GridLayout';
import { HtmlContainer } from '@/components/3DComponents/Html/HtmlContainer';
import { QRCodeDetails } from '@/data/QRCode-details';
import {
  ProjectContainer,
  ProjectContainerClickEventTypes,
} from '@/pages/Projects/ProjectContainer';
import { ProjectCardData } from '@/pages/Projects/ProjectContent';
import contactIcons from '@data/contact-icons.json';
import { Center } from '@react-three/drei';
import { createPortal, ThreeEvent, useThree } from '@react-three/fiber';
import { useImperativeHandle, useRef, useState } from 'react';
import { Group } from 'three';

type StateTypes = {
  isQrOpen: boolean;
  qrCardData: ProjectCardData;
};

export type ContactIconsHandle = {
  isQrOpen: boolean;
  closeQrModal: () => void;
};

const floatOptions = {
  autoInvalidate: true,
  speed: 1,
  rotationIntensity: 0.5,
  floatIntensity: 0.5,
  floatingRange: [-0.1, 0.1] as [number, number],
};

const firstCvLink = QRCodeDetails.links[0]?.link ?? '';

const QRCodeGenerator = (cvUrl: string) => {
  return `https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=${encodeURIComponent(
    cvUrl,
  )}`;
};

/**
 * @component ContactIconsContainer
 * @description
 * - Contains the 3D icons for contact information
 * - Use the list contactIcons list .JSON above the component to add more icons
 *
 * @param ref - Ref to be passed to the component in order to manipulate it
 * @param modalRef - Ref to be passed to the component in order to manipulate the modal state
 * @param scalar - Scale factor for the icons
 * @param isMobile - Whether the icons should be displayed in mobile mode
 * @param tooltips **@default=true** - Whether to show tooltips on hover
 * @param width - The width of the container
 */
export function ContactIconsContainer({
  ref,
  modalRef,
  scalar,
  isMobile = false,
  tooltips = true,
  ...props
}: ContactIconsContainerProps) {
  const [state, setState] = useState<StateTypes>({
    isQrOpen: false,
    qrCardData: {
      ...QRCodeDetails,
      qrCodeImage: QRCodeGenerator(firstCvLink),
    },
  });

  const { camera } = useThree();
  const iconRefs = useRef<(Group | null)[]>([]);

  const width = props.width || 1; // Default width if not provided
  const models = contactIcons as Model[];
  const iconsContainerValue = {
    floatOptions,
    models,
    scalar,
    isMobile,
    width,
    tooltips,
  };

  const gridOptions = {
    columnsNumber: 3,
    forceColumnsNumber: true,
    rowOffset: isMobile ? 1 : 2,
    marginX: 1.5,
    marginY: isMobile ? 1.5 : 1.5,
    windowMargin: 3.5,
    dynamicHeightContent: true,
  };

  const onQrCodeIconClickHandler = (
    e: ThreeEvent<MouseEvent>,
    iconName: string,
  ) => {
    e.stopPropagation();
    if (iconName === 'QR Code' && !state.isQrOpen) {
      setState((prev) => ({ ...prev, isQrOpen: true }));
    }
  };

  const modifyDataViewAfterSelection = (details: any) => {
    const { link, description } = details;
    setState((prev) => ({
      ...prev,
      qrCardData: {
        ...prev.qrCardData,
        qrCodeImage: QRCodeGenerator(link),
        description,
      },
    }));
  };

  const onQrCloseHandler = (e: ProjectContainerClickEventTypes) => {
    e.stopPropagation();
    e.preventDefault();
    setState((prev) => ({ ...prev, isQrOpen: false }));
  };

  // Expose l'état actuel et une méthode de fermeture au parent
  useImperativeHandle(
    modalRef,
    () => ({
      isQrOpen: state.isQrOpen,
      closeQrModal: () => setState((prev) => ({ ...prev, isQrOpen: false })),
    }),
    [state.isQrOpen],
  );

  return (
    <Center ref={ref} {...props}>
      <IconsContainerProvider value={iconsContainerValue}>
        {models.map(({ name, model, modelPosition, ...rest }, index) => (
          <GridLayout
            key={`${name}-contact-grid`}
            width={width}
            name={`${name}-contact-grid`}
            length={models.length}
            index={index}
            scalar={scalar}
            options={gridOptions}
          >
            {/* <FloatIcons /> */}
            <FloatIcon
              ref={(el) => {
                iconRefs.current[index] = el;
              }}
              name={name}
              model={`${import.meta.env.BASE_URL}assets/models/${
                isMobile ? `mobile/${model}` : `optimized/${model}`
              }`}
              onClick={(e) => {
                onQrCodeIconClickHandler(e, name);
              }}
              position={
                (isMobile ? modelPosition.mobile : modelPosition.default) as [
                  number,
                  number,
                  number,
                ]
              }
              {...rest}
            />
          </GridLayout>
        ))}
      </IconsContainerProvider>
      {state.isQrOpen &&
        createPortal(
          <group
            name="qr-modal-center"
            position={[0, 0, isMobile ? scalar * -2.7 : scalar * -3]}
          >
            <HtmlContainer
              portal={{ current: document.body }}
              className="html-container html-container--modal"
              isMobile={isMobile}
              dynamicContent={true}
              forceMeasure={true}
              scale={0.5 * scalar}
            >
              <ProjectContainer
                onClick={onQrCloseHandler}
                onClickQRCodesSelection={modifyDataViewAfterSelection}
                card={state.qrCardData}
                isModal={true}
              />
            </HtmlContainer>
          </group>,
          camera,
        )}
    </Center>
  );
}
