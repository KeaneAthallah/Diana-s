"use client";

import React, { useState } from "react";
import { Menu, X, Users, Heart, Target, BookOpen, Phone } from "lucide-react";
import Image from "next/image";

// Types
interface NavItem {
  label: string;
  href: string;
}

interface ButtonItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

// Navbar Component
const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { label: "Beranda", href: "#home" },
    { label: "Program", href: "#programs" },
    { label: "Layanan", href: "#services" },
    { label: "Tentang", href: "#about" },
    { label: "Kontak", href: "#contact" },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <Image src="./logo.svg" width={50} height={50} alt="" />
              <span className="ml-3 text-xl font-bold text-gray-800">
                BKKBN
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

// Header Component
const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 via-blue-700 to-green-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Badan Kependudukan dan
            <br />
            <span className="text-green-200">Keluarga Berencana Nasional</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Mewujudkan keluarga berkualitas untuk mendukung pembangunan yang
            berkelanjutan
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200 shadow-lg">
              Pelajari Lebih Lanjut
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200">
              Hubungi Kami
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

// Main Content Component
const MainContent: React.FC = () => {
  const buttonItems: ButtonItem[] = [
    {
      id: "family-planning",
      title: "Program Keluarga Berencana",
      description:
        "Layanan konseling dan edukasi untuk perencanaan keluarga yang bertanggung jawab",
      icon: <Users className="w-8 h-8" />,
      color: "from-blue-500 to-blue-600",
    },
    {
      id: "reproductive-health",
      title: "Kesehatan Reproduksi",
      description:
        "Informasi dan layanan kesehatan reproduksi untuk keluarga Indonesia",
      icon: <Heart className="w-8 h-8" />,
      color: "from-green-500 to-green-600",
    },
    {
      id: "population-development",
      title: "Pembangunan Keluarga",
      description:
        "Program pemberdayaan dan pengembangan kualitas keluarga Indonesia",
      icon: <Target className="w-8 h-8" />,
      color: "from-teal-500 to-teal-600",
    },
    {
      id: "education",
      title: "Edukasi & Penyuluhan",
      description: "Materi edukatif dan program penyuluhan untuk masyarakat",
      icon: <BookOpen className="w-8 h-8" />,
      color: "from-indigo-500 to-indigo-600",
    },
    {
      id: "consultation",
      title: "Konsultasi Online",
      description: "Layanan konsultasi online dengan tenaga ahli berpengalaman",
      icon: <Phone className="w-8 h-8" />,
      color: "from-purple-500 to-purple-600",
    },
  ];

  const [activeButton, setActiveButton] = useState<string>("");

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
            Layanan & Program Unggulan
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            Temukan berbagai layanan dan program terbaik dari BKKBN untuk
            mendukung keluarga Indonesia yang berkualitas dan sejahtera
          </p>
        </div>
      </section>

      {/* Main Buttons Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {buttonItems.map((item) => (
              <div
                key={item.id}
                className={`group cursor-pointer transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  activeButton === item.id ? "scale-105" : ""
                }`}
                onClick={() =>
                  setActiveButton(activeButton === item.id ? "" : item.id)
                }
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg h-full border border-gray-100 hover:border-blue-200">
                  <div
                    className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    {item.icon}
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <div className="flex items-center text-blue-600 font-semibold group-hover:text-blue-700">
                    <span className="mr-2">Pelajari Selengkapnya</span>
                    <span className="transform group-hover:translate-x-1 transition-transform duration-200">
                      →
                    </span>
                  </div>

                  {activeButton === item.id && (
                    <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600">
                      <p className="text-sm text-blue-800">
                        Layanan ini tersedia di seluruh Indonesia dengan
                        dukungan tenaga profesional yang berpengalaman. Klik
                        untuk informasi lebih detail dan cara mengakses layanan.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pencapaian BKKBN
            </h2>
            <p className="text-xl text-blue-100">
              Data dan statistik layanan kami di seluruh Indonesia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "270+", label: "Juta Penduduk Terlayani" },
              { number: "34", label: "Provinsi di Indonesia" },
              { number: "500+", label: "Kantor Layanan" },
              { number: "25+", label: "Tahun Pengalaman" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2 text-green-200">
                  {stat.number}
                </div>
                <div className="text-lg text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

// Footer Component
const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <Image src="./logo.svg" width={50} height={50} alt="" />
              <span className="ml-3 text-2xl font-bold">BKKBN</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Badan Kependudukan dan Keluarga Berencana Nasional berkomitmen
              untuk mewujudkan keluarga berkualitas guna mendukung tercapainya
              pembangunan yang berkelanjutan.
            </p>
            <div className="flex space-x-4">
              {["Facebook", "Twitter", "Instagram", "YouTube"].map((social) => (
                <div
                  key={social}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 cursor-pointer transition-colors duration-200"
                >
                  <span className="text-xs">{social.charAt(0)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Tautan Cepat</h3>
            <ul className="space-y-2">
              {[
                "Program KB",
                "Kesehatan Reproduksi",
                "Pembangunan Keluarga",
                "Penyuluhan",
                "Konsultasi",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontak</h3>
            <div className="space-y-2 text-gray-400">
              <p>Jl. Permata No. 1</p>
              <p>Halim Perdanakusuma</p>
              <p>Jakarta Timur 13650</p>
              <p className="pt-2">
                <span className="block">Tel: (021) 8009091</span>
                <span className="block">Email: info@bkkbn.go.id</span>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Badan Kependudukan dan Keluarga Berencana Nasional. Seluruh
            hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
};

// Layout Component
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Header />
      <div className="flex-grow">{children}</div>
      <Footer />
    </div>
  );
};

// Main Page Component
const Page: React.FC = () => {
  return (
    <Layout>
      <MainContent />
    </Layout>
  );
};

export default Page;
