import { useAppStore } from "../stores/app.store"
import { useDemoStore } from "../demo/demoSession"

const useImages = (): string[] => {
  const { activeImageIds, activeConfiguration } = useAppStore()
  const demoActive = useDemoStore((state) => state.demoActive)
  if(!activeImageIds || !activeConfiguration) return []

  const imageSrc = activeImageIds.map(id => {
    const { storageKey } = id
    return demoActive ? storageKey : `assets/${storageKey}`
  })

  return imageSrc
  
}

export default useImages