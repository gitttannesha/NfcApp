import { unzip } from 'react-native-zip-archive';
import RNFS from 'react-native-fs';

const targetPath = `${RNFS.DocumentDirectoryPath}/videos`;

export async function ensureVideosUnzipped() {
  const manifestPath = `${targetPath}/manifest.json`;

  const exists = await RNFS.exists(manifestPath);
  if (exists) {
    const text = await RNFS.readFile(manifestPath, 'utf8');
    return JSON.parse(text);
  }

  // Copy videos.zip from assets → app storage
  const destZip = `${RNFS.DocumentDirectoryPath}/videos.zip`;
  await RNFS.copyFileAssets('videos.zip', destZip);

  // Unzip
  await unzip(destZip, targetPath);
  await RNFS.unlink(destZip);

  const text = await RNFS.readFile(manifestPath, 'utf8');
  return JSON.parse(text);
}

export function getVideoPath(filename) {
  return `${targetPath}/${filename}`;
}
