import type { System } from './hub';

export interface Layers {
  skin: boolean;
  skeleton: boolean;
  organs: boolean;
  nerves: boolean;
  muscles: boolean;
}

export const DEFAULT_LAYERS: Readonly<Layers> = { skin: true, skeleton: true, organs: false, nerves: false, muscles: false };

export const LAYER_OF: Readonly<Record<System, keyof Layers>> = {
  skin: 'skin',
  skeleton: 'skeleton',
  organ: 'organs',
  nerve: 'nerves',
  muscle: 'muscles',
};
