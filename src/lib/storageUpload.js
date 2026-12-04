import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { auth, firebaseConfig, storage } from './firebase';

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const UPLOAD_STALL_TIMEOUT_MS = 20000; // 20s without progress before aborting

function sanitizeFilename(name = 'image') {
  const cleaned = name
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return cleaned || 'asset';
}

export function validateImageFile(file) {
  if (!file) {
    return 'No file selected.';
  }
  if (!file.type || !file.type.startsWith('image/')) {
    return 'Please choose a valid image file (PNG, JPG, WebP, or SVG).';
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return 'Image size must be 5 MB or smaller.';
  }
  return '';
}

function mapStorageError(err) {
  const code = err?.code || '';
  const serverMsg = (err?.serverResponse || err?.message || '').toLowerCase();

  if (code === 'storage/unauthorized' || code === 'storage/permission-denied') {
    return 'Firebase Storage upload denied (storage/unauthorized). Publish storage.rules in Firebase Console → Storage → Rules so active admins in admins/{uid} can upload images.';
  }
  if (
    code === 'storage/bucket-not-found' ||
    code === 'storage/project-not-found' ||
    serverMsg.includes('404') ||
    serverMsg.includes('not found')
  ) {
    return `Firebase Storage bucket (${firebaseConfig.storageBucket}) was not found or is not enabled yet. Open Firebase Console → Build → Storage → Get Started to provision Storage, then publish storage.rules.`;
  }
  if (code === 'storage/retry-limit-exceeded') {
    return `Upload failed after retrying (${firebaseConfig.storageBucket}). Check that Firebase Storage is enabled in Firebase Console, CORS allows this origin, and your internet connection is active.`;
  }
  if (code === 'storage/canceled') {
    return 'Image upload was canceled or timed out before completing.';
  }
  return err?.message || 'Image upload failed. Please try again.';
}

/**
 * Uploads an image file to Firebase Storage using uploadBytesResumable,
 * emits numeric progress (0-100), enforces a stall timeout, and returns
 * a validated download URL + storagePath.
 */
export async function uploadImageToStorage(file, folder = 'uploads', onProgress) {
  const validationError = validateImageFile(file);
  if (validationError) {
    throw new Error(validationError);
  }
  if (!storage) {
    throw new Error('Firebase Storage is not initialized. Check your Firebase configuration.');
  }

  if (auth?.currentUser) {
    try {
      await auth.currentUser.getIdToken(true);
    } catch {
      // Proceed with active token if refresh fails transiently
    }
  }

  const uniqueToken = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const storagePath = `${folder}/${uniqueToken}-${sanitizeFilename(file.name)}`;
  const fileRef = ref(storage, storagePath);

  return new Promise((resolve, reject) => {
    const uploadTask = uploadBytesResumable(fileRef, file, {
      contentType: file.type,
      cacheControl: 'public,max-age=31536000',
    });

    let settled = false;
    let stallTimer = null;

    const clearWatchdog = () => {
      if (stallTimer) {
        clearTimeout(stallTimer);
        stallTimer = null;
      }
    };

    const resetWatchdog = () => {
      clearWatchdog();
      stallTimer = setTimeout(() => {
        if (settled) return;
        settled = true;
        try {
          uploadTask.cancel();
        } catch {
          // ignore cancel errors
        }
        reject(
          new Error(
            `Upload timed out connecting to Firebase Storage (${firebaseConfig.storageBucket}). Ensure Firebase Storage is enabled in Firebase Console (Build → Storage → Get Started) and storage.rules is published.`,
          ),
        );
      }, UPLOAD_STALL_TIMEOUT_MS);
    };

    resetWatchdog();
    if (typeof onProgress === 'function') {
      onProgress(0);
    }

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        if (settled) return;
        resetWatchdog();
        const total = snapshot.totalBytes || file.size || 1;
        const pct = Math.min(99, Math.round((snapshot.bytesTransferred / total) * 100));
        if (typeof onProgress === 'function') {
          onProgress(pct);
        }
      },
      (error) => {
        if (settled) return;
        settled = true;
        clearWatchdog();
        reject(new Error(mapStorageError(error)));
      },
      async () => {
        if (settled) return;
        clearWatchdog();
        try {
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          if (!url || typeof url !== 'string' || !url.startsWith('http')) {
            throw new Error('Firebase Storage returned an invalid download URL.');
          }
          if (typeof onProgress === 'function') {
            onProgress(100);
          }
          settled = true;
          resolve({ url, storagePath });
        } catch (err) {
          settled = true;
          reject(new Error(mapStorageError(err)));
        }
      },
    );
  });
}

/**
 * Best-effort cleanup for previously uploaded Firebase Storage files.
 */
export async function deleteStorageAsset(storagePathOrUrl) {
  if (!storage || !storagePathOrUrl) return;
  try {
    const targetRef = ref(storage, storagePathOrUrl);
    await deleteObject(targetRef);
  } catch (err) {
    // Ignore missing object or external URLs without blocking document edits
    if (err?.code && err.code !== 'storage/object-not-found') {
      console.warn('Storage cleanup skipped:', err.code);
    }
  }
}
