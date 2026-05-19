export type BlockType = 'element' | 'style' | 'script';

export interface StyleOverrides {
  color?: string;
  backgroundColor?: string;
  fontFamily?: string;
  fontSize?: string;
  padding?: string;
  borderRadius?: string;
  boxShadow?: string;
  border?: string;
}

export interface StyleConfig {
  preset: string;
  overrides: StyleOverrides;
}

export interface Block {
  id: string;
  type: BlockType;
  source: string;
  styleConfig?: StyleConfig;
}

let nextId = 1;

export function createBlock(type: BlockType, source: string): Block {
  return { id: `block-${nextId++}`, type, source };
}

export function createEmptyBlock(): Block {
  return createBlock('element', '');
}
