import { useState, useRef, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight, Play, X, Maximize } from 'lucide-react'
import Image from 'next/image'

interface ProductGalleryProps {
  media: string[]
}

const ProductGallery: React.FC<ProductGalleryProps> = ({ media }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovering, setIsHovering] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const lightboxVideoRef = useRef<HTMLVideoElement | null>(null)
  const thumbnailsRef = useRef<HTMLDivElement | null>(null)
  
  const isVideo = (src: string) =>
    src.endsWith('.mp4') || src.endsWith('.webm') || src.endsWith('.mov') ||
    src.startsWith('data:video/') || src.includes('youtube.com') ||
    src.includes('youtu.be') || src.includes('vimeo.com')

  const currentMedia = media[currentIndex]
  const currentIsVideo = isVideo(currentMedia)

  useEffect(() => {
    if (currentIsVideo) {
      if (videoRef.current) {
        videoRef.current.play().catch(() => {})
      }
      if (lightboxVideoRef.current && lightboxOpen) {
        lightboxVideoRef.current.play().catch(() => {})
      }
    }
  }, [currentIndex, currentIsVideo, lightboxOpen])

  const handlePrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? media.length - 1 : prev - 1))
  },[media])

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === media.length - 1 ? 0 : prev + 1))
  },[media])
  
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

  // Handle escape key to close lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false)
      } else if (e.key === 'ArrowLeft' && lightboxOpen) {
        handlePrevious()
      } else if (e.key === 'ArrowRight' && lightboxOpen) {
        handleNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    
    // Prevent scrolling when lightbox is open
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [lightboxOpen, handleNext, handlePrevious])


  const openLightbox = () => {
    setLightboxOpen(true)
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
  }

  return (
    <div className="relative w-full">
      {/* Main Gallery */}
      <div
        className="relative overflow-hidden rounded-lg bg-white"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div className="aspect-square w-full relative">
          {currentIsVideo ? (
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
          ) : (
            <button
              type="button"
              onClick={openLightbox}
              aria-label="Xem ảnh phóng to"
              className="relative w-full h-full block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
            >
              <Image
                src={currentMedia}
                alt="Product"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-contain"
                priority
              />
              <span
                aria-hidden="true"
                className={`absolute right-4 bottom-4 p-2 bg-white/85 rounded-full shadow-md transition-opacity z-10 ${
                  isHovering ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <Maximize size={18} />
              </span>
            </button>
          )}
        </div>
        
        {media.length > 1 && (
          <>
            <button
              className={`absolute left-2 top-1/2 -translate-y-1/2 p-2 md:p-3 bg-white/90 rounded-full shadow-lg transition-opacity duration-300 z-10 ${
                isHovering ? 'opacity-100' : 'opacity-0'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                handlePrevious();
              }}
              aria-label="Previous"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 md:p-3 bg-white/90 rounded-full shadow-lg transition-opacity duration-300 z-10 ${
                isHovering ? 'opacity-100' : 'opacity-0'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>
      
      {/* Thumbnails */}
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
              className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-md overflow-hidden border-2 transition-[transform,border-color] ${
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
      
      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center">
          <div className="absolute top-4 right-4 z-50">
            <button 
              onClick={closeLightbox}
              className="p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition"
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="relative w-full h-full max-w-6xl max-h-screen flex items-center justify-center px-4 py-16">
            {currentIsVideo ? (
              <video
                ref={lightboxVideoRef}
                src={currentMedia}
                className="max-w-full max-h-full object-contain"
                controls
                autoPlay
                loop
                muted
                playsInline
              />
            ) : (
              <div className="relative w-full h-full">
                <Image
                  src={currentMedia}
                  alt="Product"
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </div>
            )}
          </div>
          
          {media.length > 1 && (
            <>
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 rounded-full text-white hover:bg-black/70 transition"
                onClick={handlePrevious}
                aria-label="Previous"
              >
                <ChevronLeft size={28} />
              </button>
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 rounded-full text-white hover:bg-black/70 transition"
                onClick={handleNext}
                aria-label="Next"
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}
          
          {/* Lightbox thumbnails */}
          {media.length > 1 && (
            <div className="absolute bottom-6 left-0 right-0">
              <div className="flex justify-center space-x-2 px-4 max-w-screen-lg mx-auto overflow-x-auto py-2">
                {media.map((src, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 transition-[transform,border-color,opacity] ${
                      index === currentIndex ? 'border-white scale-105' : 'border-transparent opacity-70'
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
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default ProductGallery
