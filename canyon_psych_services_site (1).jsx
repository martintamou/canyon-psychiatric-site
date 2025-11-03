import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function CanyonPsychiatricServices() {
  const [formVisible, setFormVisible] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 text-gray-800">
      {/* Header */}
      <header className="bg-blue-900 text-white p-6 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide">Canyon Psychiatric Services PLLC</h1>
          <nav className="space-x-6 hidden md:flex">
            <a href="#home" className="hover:text-blue-300">Home</a>
            <a href="#about" className="hover:text-blue-300">About</a>
            <a href="#services" className="hover:text-blue-300">Services</a>
            <a href="#contact" className="hover:text-blue-300">Contact</a>
            <a href="#forms" className="hover:text-blue-300">Forms</a>
            <a href="#resources" className="hover:text-blue-300">Resources</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="text-center py-20 bg-gradient-to-r from-blue-800 to-blue-600 text-white">
        <motion.h2 
          className="text-4xl font-semibold mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Compassionate Psychiatric Care You Can Trust
        </motion.h2>
        <p className="text-lg max-w-2xl mx-auto mb-8">
          We provide evidence-based mental health treatment for individuals seeking clarity, healing, and stability.
        </p>
        <div className="flex justify-center space-x-4">
          <a href="https://calendly.com/" target="_blank" rel="noopener noreferrer">
            <Button className="bg-white text-blue-800 hover:bg-blue-200">Book an Appointment</Button>
          </a>
          <a href="https://buy.stripe.com/" target="_blank" rel="noopener noreferrer">
            <Button className="bg-yellow-400 text-blue-900 hover:bg-yellow-500">Make a Payment</Button>
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6 max-w-5xl mx-auto">
        <h3 className="text-3xl font-bold mb-6 text-blue-900">About Us</h3>
        <p className="text-lg leading-relaxed">
          Canyon Psychiatric Services PLLC offers comprehensive psychiatric evaluations, medication management, and mental health support tailored to each patient’s unique needs. Our mission is to empower individuals through compassionate and personalized care. We also offer telehealth appointments through HIPAA-compliant platforms like Doxy.me for convenience and confidentiality.
        </p>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-blue-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold mb-8 text-blue-900 text-center">Our Services</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {['Psychiatric Evaluation', 'Medication Management', 'Telehealth Appointments'].map(service => (
              <Card key={service} className="rounded-2xl shadow-md">
                <CardContent className="p-6">
                  <h4 className="text-xl font-semibold mb-3 text-blue-800">{service}</h4>
                  <p className="text-gray-700">We provide professional {service.toLowerCase()} to support your mental health goals.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6 max-w-5xl mx-auto">
        <h3 className="text-3xl font-bold mb-6 text-blue-900">Contact & Location</h3>
        <p className="text-lg mb-4">Reach out to schedule an appointment or ask any questions.</p>
        <p>Email: <a href="mailto:info@canyonpsychiatric.com" className="text-blue-700 hover:underline">info@canyonpsychiatric.com</a></p>
        <p>Phone: <a href="tel:+15201234567" className="text-blue-700 hover:underline">(520) 123-4567</a></p>
        <p>Location: Tucson, Arizona</p>
        <p className="mt-4">You can also schedule an appointment online via <a href="https://calendly.com/" target="_blank" className="text-blue-700 hover:underline">Calendly</a> or join your telehealth session via <a href="https://doxy.me/" target="_blank" className="text-blue-700 hover:underline">Doxy.me</a>.</p>
      </section>

      {/* Forms Section */}
      <section id="forms" className="bg-blue-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold mb-6 text-blue-900">Patient Forms</h3>
          <p className="text-lg mb-4">Complete or download the forms below before your first appointment.</p>
          <ul className="list-disc pl-6 text-blue-700">
            <li><a href="#" className="hover:underline">New Patient Intake Form</a></li>
            <li><a href="#" className="hover:underline">Telehealth Consent Form</a></li>
            <li><a href="#" className="hover:underline">Payment Authorization Form</a></li>
          </ul>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-16 px-6 max-w-5xl mx-auto">
        <h3 className="text-3xl font-bold mb-6 text-blue-900">Helpful Mental Health Resources</h3>
        <ul className="list-disc pl-6 text-blue-700 space-y-2">
          <li><a href="https://www.nami.org" target="_blank" className="hover:underline">National Alliance on Mental Illness (NAMI)</a></li>
          <li><a href="https://www.samhsa.gov" target="_blank" className="hover:underline">Substance Abuse and Mental Health Services Administration (SAMHSA)</a></li>
          <li><a href="https://988lifeline.org" target="_blank" className="hover:underline">988 Suicide & Crisis Lifeline</a></li>
        </ul>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white text-center py-6 mt-10">
        <p>&copy; {new Date().getFullYear()} Canyon Psychiatric Services PLLC. All rights reserved.</p>
        <p className="text-sm text-blue-200">Website hosted on Vercel | Domain registration available via Google Domains</p>
      </footer>
    </div>
  );
}
