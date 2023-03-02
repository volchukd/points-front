import montenegro from "../mockData/images/allImage.jpg";

export interface MediaCardData {
  id: string,
  title: string,
  imageUrl: string,
  tags: string[],
  text: string,
  author: string,
  date: string,
  hasImage: boolean,
}
