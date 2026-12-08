export type ModalConfig = {
  title: string;
  description?: string;
  /** anything react can render, shown between description and buttons */
  content?: any;
  options?: string[];
};
