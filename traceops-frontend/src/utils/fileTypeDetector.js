/**
 * Detects the type of uploaded file based on MIME type and extension.
 * @param {File} file - The file object from input
 * @returns {'audio' | 'video' | 'pdf' | 'image'} The detected file type
 */
export function detectFileType(file) {
  if (!file) return 'unknown';

  const mimeType = (file.type || '').toLowerCase();
  const extension = (file.name || '').split('.').pop()?.toLowerCase();

  // Audio formats
  const audioMimes = ['audio/', 'audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/x-wav', 'audio/m4a', 'audio/x-m4a'];
  const audioExt = ['mp3', 'wav', 'm4a', 'ogg', 'flac', 'aac'];
  if (audioMimes.some(m => mimeType.includes(m)) || audioExt.includes(extension)) {
    return 'audio';
  }

  // Video formats
  const videoMimes = ['video/', 'video/mp4', 'video/x-msvideo', 'video/quicktime', 'video/webm'];
  const videoExt = ['mp4', 'avi', 'mov', 'webm', 'mkv', 'wmv'];
  if (videoMimes.some(m => mimeType.includes(m)) || videoExt.includes(extension)) {
    return 'video';
  }

  // PDF
  if (mimeType === 'application/pdf' || extension === 'pdf') {
    return 'pdf';
  }

  // Image formats
  const imageMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/bmp'];
  const imageExt = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp'];
  if (imageMimes.includes(mimeType) || imageExt.includes(extension)) {
    return 'image';
  }

  return 'unknown';
}

/**
 * Get human-readable file type label
 */
export function getFileTypeLabel(fileType) {
  const labels = {
    audio: 'Audio File',
    video: 'Video File',
    pdf: 'PDF Document',
    image: 'Image File',
  };
  return labels[fileType] || 'Unknown File';
}
