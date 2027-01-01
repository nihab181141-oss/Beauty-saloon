import { useState } from 'react';
import {
  type BlogPost,
  type PricingPlan,
  type SalonService,
  type TeamMember,
} from './data/salonData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TeamSection } from './components/TeamSection';
import { PricingSection } from './components/PricingSection';
import { BlogsSection } from './components/BlogsSection';
import { FooterSection } from './components/FooterSection';
import {
  AllBlogsModal,
  BlogModal,
  BookingModal,
  ServiceDetailModal,
  TeamModal,
} from './components/Modals';

export default function App() {
  const [bookingPreset, setBookingPreset] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<SalonService | null>(null);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [showAllBlogs, setShowAllBlogs] = useState(false);

  const openBooking = (preset = '') => {
    setSelectedService(null);
    setSelectedMember(null);
    setBookingPreset(preset || 'Full Salon Consultation');
  };

  const handleSelectPlan = (plan: PricingPlan) => {
    openBooking(`${plan.name} ($${plan.price})`);
  };

  return (
    <div className="min-h-screen bg-[#F6F1EE] text-[#1D2129] flex flex-col">
      <Header onOpenBooking={openBooking} />

      <main className="flex-1">
        <HeroSection onOpenBooking={openBooking} />
        <ServicesSection
          onSelectService={setSelectedService}
          onOpenBooking={openBooking}
        />
        <AboutSection onOpenBooking={openBooking} />
        <TestimonialsSection />
        <TeamSection onSelectMember={setSelectedMember} />
        <PricingSection onSelectPlan={handleSelectPlan} />
        <BlogsSection
          onSelectBlog={setSelectedBlog}
          onViewAllBlogs={() => setShowAllBlogs(true)}
        />
      </main>

      <FooterSection />

      {bookingPreset !== null && (
        <BookingModal
          initialSelection={bookingPreset}
          onClose={() => setBookingPreset(null)}
        />
      )}

      {selectedService && (
        <ServiceDetailModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onBookService={(title) => openBooking(title)}
        />
      )}

      {selectedMember && (
        <TeamModal
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
          onBookWithStylist={(label) => openBooking(label)}
        />
      )}

      {selectedBlog && (
        <BlogModal
          post={selectedBlog}
          onClose={() => setSelectedBlog(null)}
        />
      )}

      {showAllBlogs && (
        <AllBlogsModal
          onClose={() => setShowAllBlogs(false)}
          onSelectPost={(post) => {
            setShowAllBlogs(false);
            setSelectedBlog(post);
          }}
        />
      )}
    </div>
  );
}
