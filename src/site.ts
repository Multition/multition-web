export const base = import.meta.env.BASE_URL;
export const image = (name: string) => `${base}images/${name}`;
export const links = {
  figma: 'https://www.figma.com/design/ENZdffcHP6mCAMzyCR0hgQ/Multition-Figma-Prototype?node-id=41765-2',
  prototype: 'https://www.figma.com/proto/ENZdffcHP6mCAMzyCR0hgQ/Multition-Figma-Prototype?node-id=41755-417&starting-point-node-id=41755%3A417',
  github: 'https://github.com/Multition',
  behance: 'https://www.behance.net/gallery/258713943/Multition-Mobile-UIUX-case-study',
};

export const copyrightYear = new Date().getFullYear();
