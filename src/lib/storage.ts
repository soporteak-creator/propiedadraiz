import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "./firebase";

export async function uploadPropertyPhoto(file: File): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9.]/g, "-");
  const path = `properties/${Date.now()}-${safeName}`;
  const fileRef = ref(storage, path);
  await uploadBytes(fileRef, file);
  return getDownloadURL(fileRef);
}
