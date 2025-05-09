// This script preloads the favicon to ensure it's loaded correctly
(function() {
  const preloadFavicon = async () => {
    try {
      const faviconUrl = '/lovable-uploads/e40e5a4c-cc0f-46ee-9e87-0c3e7802726f.png';
      const response = await fetch(faviconUrl);
      if (response.ok) {
        const blob = await response.blob();
        const faviconLink = document.querySelector('link[rel="icon"]') || 
                           document.createElement('link');
        faviconLink.type = 'image/png';
        faviconLink.rel = 'icon';
        faviconLink.href = URL.createObjectURL(blob);
        document.head.appendChild(faviconLink);
        console.log('Favicon loaded successfully');
      } else {
        console.error('Could not load favicon');
      }
    } catch (error) {
      console.error('Error loading favicon:', error);
    }
  };
  
  window.addEventListener('load', preloadFavicon);
})();
