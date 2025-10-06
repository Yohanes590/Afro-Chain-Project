"use client";
import { GraduationCap, Shield, BarChart, CheckCircle, Users } from "lucide-react";
import Image from "next/image";

export default function LandingPage() {
  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Navbar */}
      <header className="fixed w-full bg-white shadow z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold text-blue-600">EduChain</h1>
          <nav className="hidden md:flex gap-8 font-medium">
            <a href="#home" className="hover:text-blue-600">Home</a>
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#features" className="hover:text-blue-600">Features</a>
            <a href="#how" className="hover:text-blue-600">How It Works</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </nav>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center">
        <h2 className="text-5xl font-bold mb-6">Revolutionizing Education with Web3</h2>
        <p className="max-w-2xl mx-auto text-lg mb-8">
          EduChain empowers schools, students, and employers with blockchain-based certification, 
          verification, and learning management.
        </p>
        <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg shadow hover:bg-gray-200 transition">
          Explore Platform
        </button>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Image src="/education.jpg" alt="Education" width={600} height={400} className="rounded-xl shadow-lg" />
          <div>
            <h3 className="text-3xl font-bold mb-4">Why EduChain?</h3>
            <p className="text-lg text-gray-600 mb-6">
              Traditional certifications are slow, prone to fraud, and hard to verify. EduChain solves this by using 
              Hedera-powered NFTs to provide instant, secure, and verifiable digital certificates for students worldwide.
            </p>
            <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-gray-100">
        <h3 className="text-3xl font-bold text-center mb-12">Key Features</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { icon: <GraduationCap className="w-10 h-10 text-blue-600" />, title: "NFT Certificates", desc: "Issue tamper-proof certificates stored securely on Hedera." },
            { icon: <Shield className="w-10 h-10 text-blue-600" />, title: "Fraud Prevention", desc: "Every credential is blockchain-verified, ensuring authenticity." },
            { icon: <BarChart className="w-10 h-10 text-blue-600" />, title: "Analytics", desc: "Track issuance, verification, and student success with real-time dashboards." },
          ].map((f, i) => (
            <div key={i} className="bg-white shadow-lg rounded-xl p-6 text-center hover:scale-105 transition">
              <div className="flex justify-center mb-4">{f.icon}</div>
              <h4 className="text-xl font-semibold mb-2">{f.title}</h4>
              <p className="text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="py-20 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12">How EduChain Works</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: "1", title: "Schools Issue", desc: "Institutions mint certificates as NFTs tied to student wallets." },
            { step: "2", title: "Students Own", desc: "Students receive certificates directly in their digital wallets." },
            { step: "3", title: "Employers Verify", desc: "Employers verify instantly via blockchain with no intermediaries." },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition">
              <div className="text-blue-600 text-3xl font-bold mb-4">{s.step}</div>
              <h4 className="text-xl font-semibold mb-2">{s.title}</h4>
              <p className="text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-blue-600 text-white text-center">
        <h3 className="text-3xl font-bold mb-6">Get In Touch</h3>
        <p className="max-w-2xl mx-auto mb-8">
          Join EduChain’s mission to transform education with blockchain. Whether you’re a school, student, or employer,
          we’d love to hear from you.
        </p>
        <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg shadow hover:bg-gray-200 transition">
          Contact Us
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-xl font-bold text-white mb-4">EduChain</h4>
            <p>Empowering education with blockchain technology.</p>
          </div>
          <div>
            <h5 className="text-lg font-semibold text-white mb-3">Quick Links</h5>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#about" className="hover:text-white">About</a></li>
              <li><a href="#features" className="hover:text-white">Features</a></li>
              <li><a href="#how" className="hover:text-white">How It Works</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-lg font-semibold text-white mb-3">Resources</h5>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Docs</a></li>
              <li><a href="#" className="hover:text-white">Whitepaper</a></li>
              <li><a href="#" className="hover:text-white">API</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-lg font-semibold text-white mb-3">Follow Us</h5>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white">Twitter</a>
              <a href="#" className="hover:text-white">LinkedIn</a>
              <a href="#" className="hover:text-white">GitHub</a>
            </div>
          </div>
        </div>
        <div className="text-center mt-10 text-gray-500 text-sm">
          © {new Date().getFullYear()} EduChain. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
