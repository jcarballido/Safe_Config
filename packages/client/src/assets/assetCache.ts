import { getToken } from "../api/authAdapter"
import type { AssetMetadata } from "../api/types"
import { useAppStore } from "../stores/app.store"
import { isDemoActive } from "../demo/demoSession"

export type InMemoryAsset = {
  blob: Blob | null,
  url: string
}

export const assetCache = new Map<AssetMetadata["id"], InMemoryAsset>()

export async function getAsset (assetId: AssetMetadata["id"]): Promise<InMemoryAsset>{
  try {
    const assetMetadata = useAppStore.getState().assetMetadata
    if(!assetMetadata) throw new Error("Asset Metadata Missing")
    const metadata = assetMetadata.get(assetId)
    if(!metadata) throw new Error("This asset does not exist.")

    const inMemoryAsset = assetCache.get(assetId)
    if (inMemoryAsset) {
      console.log("RETURNING IN MEM ASSET")
      return inMemoryAsset
    }

    if (isDemoActive()) {
      // Demo assets are bundled by Vite at build time. The storage key holds
      // the final URL so no request is made to the asset worker.
      const asset = { blob: null, url: metadata.storageKey }
      assetCache.set(assetId, asset)
      return asset
    }

    const token = getToken()
    if(!token) throw new Error("Missing access token")
    const storageKey = metadata.storageKey.replace("products/","")
    if(!storageKey) throw new Error("This asset does not exist.")
    const response= await fetch(`${import.meta.env.VITE_ASSETS_URL}/${storageKey}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }})
    if (!response.ok) throw new Error("Failed to load asset.")
    const blob = await response.blob()
    const asset =  {
      blob,
      url: URL.createObjectURL(blob)
    }
    assetCache.set(assetId, asset)
    console.log("RETURNING ASSET")
    return asset
  } catch (error) {
    console.log("ERROR in getAsset")
    throw error
  }
}
