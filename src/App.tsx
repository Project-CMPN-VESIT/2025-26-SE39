import React, { Suspense, lazy } from 'react';

// Lazy load the ContactSection component
const ContactSection = lazy(() => import('./ContactSection'));

function App() {
  return (
    <div>
      {/* Other sections like a hero or about section */}
      <header>Hero Section</header>
      <main>
        <Suspense fallback={<div className="text-center py-10 text-neutral-600">Loading...</div>}>
          <ContactSection />
        </Suspense>
      </main>
    </div>
  );
}

export default App;