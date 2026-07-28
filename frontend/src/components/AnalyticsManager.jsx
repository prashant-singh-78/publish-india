import React, { useEffect } from 'react';

const AnalyticsManager = ({ googleAnalyticsId, clarityId }) => {
  useEffect(() => {
    // 1. Initialize Google Analytics if ID is provided
    if (googleAnalyticsId) {
      const script = document.createElement('script');
      script.src = `https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`;
      script.async = true;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      function gtag() { window.dataLayer.push(arguments); }
      gtag('js', new Date());
      gtag('config', googleAnalyticsId);
    }

    // 2. Initialize Microsoft Clarity if ID is provided
    if (clarityId) {
      (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", clarityId);
    }
  }, [googleAnalyticsId, clarityId]);

  return null; // This component does not render anything
};

export default AnalyticsManager;
