export type ISODateString = string;

export interface MediaFiles {
  id: number,
  content: string,
  dateCreate: ISODateString,
  fileType: string,
  isUse: boolean,
  path: string
}