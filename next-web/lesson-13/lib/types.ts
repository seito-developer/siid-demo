import type { MicroCMSImage, MicroCMSListContent } from "microcms-js-sdk";

export type Category = { name: string } & MicroCMSListContent;
export type Tag = { name: string } & MicroCMSListContent;
export type Author = {
  name: string;
  profile?: string;
  avatar?: MicroCMSImage;
} & MicroCMSListContent;

export type Post = {
  title: string;
  description?: string;
  content: string;
  eyecatch?: MicroCMSImage;
  category?: Category;
  tags?: Tag[];
  author?: Author;
} & MicroCMSListContent;
