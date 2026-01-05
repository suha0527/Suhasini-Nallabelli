export type ImageSize = '1K' | '2K' | '4K';

export interface GeneratedImageData {
  imageUrl: string;
  imageText?: string;
}

export enum APIKeyStatus {
  UNKNOWN,
  CHECKING,
  SELECTED,
  NOT_SELECTED,
  ERROR,
}
