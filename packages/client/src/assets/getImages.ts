import { getToken } from "../api/authAdapter"
import type { Configuration } from "../api/types"
import { useAppStore } from "../stores/app.store"

export async function getImages (configurationId: Configuration["id"]): Promise<Blob[]> {
  try {
    const token = getToken()
    if(!token) throw new Error("Missing access token")

    // Get image hashes from DB
    const imageAssetMetadata = useAppStore.getState().imageAssetMetadata
    if(!imageAssetMetadata) throw new Error("Image Asset Metadata Not Found")
    const images = imageAssetMetadata.get(configurationId) ?? []

    // Get images from R2 bucket, return data
    return await Promise.all(images.map(async (image) => {
      const response = await fetch(`${import.meta.env.VITE_ASSETS_URL}/${image.storageKey}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      if(!response.ok) throw new Error("Failed to load image")
      return response.blob()
    }))
  } catch (error) {
    console.log("ERROR in getImages")
    throw error
  }
}
