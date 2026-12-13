import { useMemo } from "react"
import { useAppStore } from "../stores/app.store"
import { useDemoStore } from "../demo/demoSession"

const useImages = (): string[] => {
  const { activeImageIds, activeConfiguration, activeColorSelection } = useAppStore()
  const demoActive = useDemoStore((state) => state.demoActive)

  return useMemo(() => {
    if (!activeImageIds || !activeConfiguration) return []

    const images = activeColorSelection
      ? activeImageIds.filter((image) => {
          if (!image.finishes) return true
          return (
            image.finishes.body === activeColorSelection.body.name &&
            image.finishes.entry === activeColorSelection.entry.name &&
            image.finishes.handle === activeColorSelection.handle.name
          )
        })
      : activeImageIds

    return images.map((image) => (demoActive ? image.storageKey : `${import.meta.env.VITE_ASSETS_URL}/${image.storageKey}`))
  }, [activeImageIds, activeConfiguration, activeColorSelection, demoActive])
}

export default useImages
