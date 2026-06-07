import { Platform } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';

export async function downloadImage(imageUrl, filename) {
  const { dirs } = ReactNativeBlobUtil.fs;
  const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, '_');

  const response = await ReactNativeBlobUtil.config({
    fileCache: true,
    appendExt: 'jpg',
  }).fetch('GET', imageUrl);

  const tempPath = response.path();

  if (Platform.OS === 'android') {
    const destPath = `${dirs.DownloadDir}/${safeName}.jpg`;
    await ReactNativeBlobUtil.fs.cp(tempPath, destPath);
    await ReactNativeBlobUtil.fs.unlink(tempPath);
    return { path: destPath, message: 'Saved to Downloads' };
  }

  const destPath = `${dirs.DocumentDir}/${safeName}.jpg`;
  await ReactNativeBlobUtil.fs.cp(tempPath, destPath);
  await ReactNativeBlobUtil.fs.unlink(tempPath);
  return { path: destPath, message: 'Saved to Files' };
}
