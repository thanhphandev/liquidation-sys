import { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import Image from 'next/image'

interface ProductGalleryProps {
  media: string[]
}

const ProductGallery: React.FC<ProductGalleryProps> = ({ media }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovering, setIsHovering] = useState(false)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const thumbnailsRef = useRef<HTMLDivElement | null>(null)
  
  const isVideo = (src: string) =>
    src.endsWith('.mp4') || src.endsWith('.webm') || src.endsWith('.mov') ||
    src.startsWith('data:video/') || src.includes('youtube.com') ||
    src.includes('youtu.be') || src.includes('vimeo.com')

  const currentMedia = media[currentIndex]
  const currentIsVideo = isVideo(currentMedia)

  useEffect(() => {
    if (currentIsVideo && videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }, [currentIndex, currentIsVideo])

  // Scroll the active thumbnail into view when thumbnail changes
  useEffect(() => {
    if (thumbnailsRef.current) {
      const container = thumbnailsRef.current;
      const activeThumb = container.children[currentIndex] as HTMLElement;
      
      if (activeThumb) {
        const containerWidth = container.offsetWidth;
        const thumbLeft = activeThumb.offsetLeft;
        const thumbWidth = activeThumb.offsetWidth;
        
        // Calculate the center position for the active thumbnail
        const scrollPosition = thumbLeft - (containerWidth / 2) + (thumbWidth / 2);
        
        container.scrollTo({
          left: scrollPosition,
          behavior: 'smooth'
        });
      }
    }
  }, [currentIndex]);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? media.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === media.length - 1 ? 0 : prev + 1))
  }

  return (
    <div className="relative w-full">
      <div 
        className="relative overflow-hidden rounded-lg bg-white"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {currentIsVideo ? (
          <div className="aspect-square w-full relative">
            <video
              ref={videoRef}
              src={currentMedia}
              className="w-full h-full object-contain"
              controls
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
        ) : (
          <div className="aspect-square w-full relative">
            <Image
              src={currentMedia}
              alt="Product"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-contain"
              priority
            />
          </div>
        )}
        
        {media.length > 1 && (
          <>
            <button
              className={`absolute left-2 top-1/2 -translate-y-1/2 p-2 md:p-3 bg-white/90 rounded-full shadow-lg transition-opacity duration-300 z-10 ${
                isHovering ? 'opacity-100' : 'opacity-0'
              }`}
              onClick={handlePrevious}
              aria-label="Previous"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 md:p-3 bg-white/90 rounded-full shadow-lg transition-opacity duration-300 z-10 ${
                isHovering ? 'opacity-100' : 'opacity-0'
              }`}
              onClick={handleNext}
              aria-label="Next"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>
      
      {media.length > 1 && (
        <div 
          ref={thumbnailsRef}
          className="mt-4 flex space-x-2 w-full overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-300 hide-scrollbar"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {media.map((src, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`flex-shrink-0 w-15 h-15 md:w-20 md:h-20 rounded-md overflow-hidden border-1 transition-all ${
                index === currentIndex ? 'border-primary scale-105' : 'border-transparent'
              }`}
            >
              {isVideo(src) ? (
                <div className="relative w-full h-full bg-black flex items-center justify-center">
                  <Play className="text-white" size={20} />
                </div>
              ) : (
                <div className="relative w-full h-full">
                  <Image
                    src={src}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 64px, 80px"
                    className="object-cover"
                  />
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductGallery