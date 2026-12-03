import { dracoConfig } from '@/api/draco/dracoConfig';
import { IconMesh } from '@/components/3DComponents/3DIcons/IconMesh';
import { IconsTypes } from '@/components/3DComponents/Contact/ContactTypes';
import { useCursor } from '@react-three/drei';
import { useLoader } from '@react-three/fiber';
import { useMemo } from 'react';
import { Box3, Vector3 } from 'three';
import { GLTFLoader } from 'three-stdlib';

/**
 * Creates a 3D icon component.
 * - Hover effect and click event to open a link
 * - A tooltip is displayed on hover
 * @param model - Model path to be used
 * @param hovered - Whether the icon is hovered
 * @param scale - **@default=100** - Scale of the icon
 */
export function Icons({ model, hovered, scale = 100 }: IconsTypes) {
  const { nodes } = useLoader(GLTFLoader, model, (loader) => {
    const dracoLoader = dracoConfig();

    loader.setDRACOLoader(dracoLoader);
  });

  useCursor(hovered || false);

  /**
   * Calculates the normalized scale for the icon based on its bounding box and the provided scale.
   * @returns The normalized scale for the icon.
   */
  const normalizedScale = useMemo(() => {
    if (!nodes.Scene) return scale;

    nodes.Scene.updateWorldMatrix(true, true);
    const box = new Box3().setFromObject(nodes.Scene);
    const size = new Vector3();
    box.getSize(size);

    const maxDim = Math.max(size.x, size.y, size.z);

    if (!Number.isFinite(maxDim) || maxDim <= 0) return scale;

    // Toutes vos icônes standard (Github, React, Linkedin...) ont maxDim ≈ 0.677.
    // Pour Github : (0.677 / 0.677) * 50 = 50 (taille d'origine identique)
    // Pour Portraiticon (14.526) : (0.677 / 14.526) * 50 ≈ 2.33 (ramenée exactement à la taille des autres !)
    const REFERENCE_MAX_DIM = 0.677;
    return (REFERENCE_MAX_DIM / maxDim) * scale;
  }, [nodes.Scene, scale, model]);

  return (
    <>
      {nodes.Scene?.children.map((node) => {
        return (
          <IconMesh
            key={node.uuid}
            data={node}
            iconColor={'#000000'}
            curveSegments={32}
            hovered={hovered}
            scale={normalizedScale}
          />
        );
      })}
    </>
  );
}

/**
 * Allow to preload the icon models
 * @param modelPaths - Array of model paths to preload
 */
// export function preloadIcons(modelPaths: string[]) {
//     const paths = Array.isArray(modelPaths) ? modelPaths : [modelPaths];
//     paths.forEach((path) => {
//         useGLTF.preload(path);
//     });
// }
