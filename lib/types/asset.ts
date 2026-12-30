export enum AssetType {
  Image = "image",
}

export type Asset = {
  uuid: string;
  type: AssetType;
  media: {
    file_name: string;
    mime_type: string;
    url: string;
    thumbnail_100: string;
    thumbnail_200: string;
    /** 1200 x 630, or the original until it has been generated. Only requested for blogs. */
    share_image?: string;
  };
};
