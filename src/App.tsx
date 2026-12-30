/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { DocumentPreviewModal } from './components/DocumentPreviewModal';
import { PricingSection } from './components/PricingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';
import type { ProjectItem } from './data/deawContent';

export default function App() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [documentProject, setDocumentProject] = useState<ProjectItem | null>(null);
  const [selectedPackage, setSelectedPackage] = useState('');
  const [prefilledNote, setPrefilledNote] = useState('');
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${window.location.pathname || '/'}`;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;

    const absoluteOgImage = `${origin}/og-image.png`;
    const ogImage = document.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    if (ogImage && ogImage.getAttribute('content')?.startsWith('/')) {
      ogImage.content = absoluteOgImage;
    }
    const twitterImage = document.querySelector<HTMLMetaElement>('meta[name="twitter:image"]');
    if (twitterImage && twitterImage.getAttribute('content')?.startsWith('/')) {
      twitterImage.content = absoluteOgImage;
    }
  }, []);

  function scrollToContact(pkg?: string, note?: string) {
    if (pkg) setSelectedPackage(pkg);
    if (note !== undefined) setPrefilledNote(note);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleDiscussProject(project: ProjectItem) {
    setActiveProject(null);
    scrollToContact(
      project.packageMatch,
      `I'd like to discuss a project similar to the ${project.title}.`,
    );
  }

  function handleRequestAccess(project: ProjectItem) {
    setActiveProject(null);
    scrollToContact(
      '1 Hour Demo',
      `I'd like to request a 1-hour demo pass (up to 5 bookings) for ${project.title}.`,
    );
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header onStartProject={() => scrollToContact()} />

      <main>
        <Hero onStartProject={() => scrollToContact()} />
        <AboutSection />
        <ServicesSection onSelectService={(pkg) => scrollToContact(pkg)} />
        <ProjectsSection
          onOpenProject={(project) => setActiveProject(project)}
          onViewDocument={(project) => setDocumentProject(project)}
          onRequestAccess={handleRequestAccess}
        />
        <PricingSection onSelectTier={(tier) => scrollToContact(tier)} />
        <ContactSection
          selectedPackage={selectedPackage}
          prefilledNote={prefilledNote}
          onOpenChat={() => setChatOpen(true)}
        />
      </main>

      <Footer />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onDiscussSimilar={handleDiscussProject}
        onViewDocument={(project) => setDocumentProject(project)}
        onRequestAccess={handleRequestAccess}
      />

      <DocumentPreviewModal
        open={Boolean(documentProject?.liveUrl)}
        title={documentProject?.title || ''}
        pdfUrl={documentProject?.liveUrl || ''}
        previewImageUrl={documentProject?.previewImage}
        onClose={() => setDocumentProject(null)}
      />

      <ChatWidget open={chatOpen} onToggle={setChatOpen} />
    </div>
  );
}
