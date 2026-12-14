export const base = import.meta.env.BASE_URL;
export const image = (name: string) => `${base}images/${name}`;
export const links = {
  figma: 'https://www.figma.com/design/ENZdffcHP6mCAMzyCR0hgQ/Multition-Figma-Prototype?node-id=41751-4',
  prototype: 'https://www.figma.com/proto/ENZdffcHP6mCAMzyCR0hgQ/Multition-Figma-Prototype?node-id=41754-2&starting-point-node-id=41754%3A2',
  github: 'https://github.com/Multition',
  behance: 'https://www.behance.net/gallery/258713943/Multition-Mobile-UIUX-case-study',
};

export const copyrightYear = new Date().getFullYear();
