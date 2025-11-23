export enum MediaType {
  PHOTO = 'PHOTO',
  VIDEO = 'VIDEO'
}

export interface Project {
  id: number;
  title: string;
  type: MediaType;
  thumbnailUrl: string;
  mediaUrls: string[]; // For photos, array of images. For video, single video URL.
  description?: string;
}