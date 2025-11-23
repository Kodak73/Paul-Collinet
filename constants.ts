import { MediaType, Project } from './types';

export const SAMPLE_VIDEO_URL = "https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_25fps.mp4";
export const SHOWREEL_URL = "https://videos.pexels.com/video-files/5820464/5820464-uhd_2560_1440_24fps.mp4";

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Urban Reflection",
    type: MediaType.PHOTO,
    thumbnailUrl: "https://picsum.photos/id/48/800/800",
    mediaUrls: [
      "https://picsum.photos/id/48/1200/800",
      "https://picsum.photos/id/49/1200/800",
      "https://picsum.photos/id/50/1200/800"
    ]
  },
  {
    id: 2,
    title: "Neon Nights",
    type: MediaType.VIDEO,
    thumbnailUrl: "https://picsum.photos/id/76/800/800",
    mediaUrls: [SAMPLE_VIDEO_URL]
  },
  {
    id: 3,
    title: "Natural State",
    type: MediaType.PHOTO,
    thumbnailUrl: "https://picsum.photos/id/65/800/800",
    mediaUrls: [
      "https://picsum.photos/id/65/1200/800",
      "https://picsum.photos/id/66/1200/800"
    ]
  },
  {
    id: 4,
    title: "Abstract Forms",
    type: MediaType.PHOTO,
    thumbnailUrl: "https://picsum.photos/id/28/800/800",
    mediaUrls: [
      "https://picsum.photos/id/28/1200/800",
      "https://picsum.photos/id/29/1200/800"
    ]
  },
  {
    id: 5,
    title: "Kinetic Motion",
    type: MediaType.VIDEO,
    thumbnailUrl: "https://picsum.photos/id/180/800/800",
    mediaUrls: ["https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4"]
  },
  {
    id: 6,
    title: "Architecture",
    type: MediaType.PHOTO,
    thumbnailUrl: "https://picsum.photos/id/201/800/800",
    mediaUrls: [
      "https://picsum.photos/id/201/1200/800",
      "https://picsum.photos/id/202/1200/800"
    ]
  },
  {
    id: 7,
    title: "Deep Blue",
    type: MediaType.VIDEO,
    thumbnailUrl: "https://picsum.photos/id/413/800/800",
    mediaUrls: ["https://videos.pexels.com/video-files/856973/856973-hd_1920_1080_25fps.mp4"]
  },
  {
    id: 8,
    title: "Portraits",
    type: MediaType.PHOTO,
    thumbnailUrl: "https://picsum.photos/id/338/800/800",
    mediaUrls: [
      "https://picsum.photos/id/338/1200/800",
      "https://picsum.photos/id/339/1200/800"
    ]
  }
];