export const base = import.meta.env.BASE_URL;
export const androidRelease = import.meta.env.MODE === 'release';
export const screenImage = (name: string) =>
  `${base}images/${androidRelease ? `android/${name}.webp` : `${name}.png`}`;
export const screenSize = androidRelease ? { width: 540, height: 1200 } : { width: 375, height: 812 };
export const androidVersion = '0.1.2';
export const androidApkName = `Multition-${androidVersion}-android.apk`;
const mobileRepository = 'https://github.com/Multition/multition-mobile';
export const links = {
  android: `${mobileRepository}/releases/download/v${androidVersion}/${androidApkName}`,
  release: `${mobileRepository}/releases/tag/v${androidVersion}`,
  feedback: `${mobileRepository}/issues/new`,
  figma: 'https://www.figma.com/design/ENZdffcHP6mCAMzyCR0hgQ/Multition-Figma-Prototype?node-id=41751-4',
  prototype: 'https://www.figma.com/proto/ENZdffcHP6mCAMzyCR0hgQ/Multition-Figma-Prototype?node-id=41754-2&starting-point-node-id=41754%3A2',
  github: 'https://github.com/Multition',
  behance: 'https://www.behance.net/gallery/258713943/Multition-Mobile-UIUX-case-study',
};

export const copyrightYear = new Date().getFullYear();
