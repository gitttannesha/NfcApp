import RNFS from 'react-native-fs';
import { unzip } from 'react-native-zip-archive';

const videosDir = `${RNFS.DocumentDirectoryPath}/videos`;

export const ensureVideosUnzipped = async () => {
  const zipPath = 'asset:/videos.zip';

  const exists = await RNFS.exists(videosDir);
  if (exists) {
    return videosDir;
  }

  try {
    const extractedPath = await unzip(zipPath, videosDir);
    console.log('Videos extracted to:', extractedPath);
    return extractedPath;
  } catch (err) {
    console.error("Unzip error:", err);
    return null;
  }
};

export const getVideoPath = (fileName) => {
  return `${RNFS.DocumentDirectoryPath}/videos/${fileName}`;
};
