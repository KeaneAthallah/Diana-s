"use client";

import React, { useState } from "react";
import { Users, Heart, Target, BookOpen, Phone } from "lucide-react";
import Image from "next/image";

// Types
interface ButtonItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

// Main Content Component
const MainContent: React.FC = () => {
  const buttonItems: ButtonItem[] = [
    {
      id: "family-planning",
      title: "Program Keluarga Berencana",
      description:
        "Layanan konseling dan edukasi untuk perencanaan keluarga yang bertanggung jawab",
      icon: <Users className="w-12 h-12" />,
      color: "from-blue-500 to-blue-600",
    },
    {
      id: "reproductive-health",
      title: "Kesehatan Reproduksi",
      description:
        "Informasi dan layanan kesehatan reproduksi untuk keluarga Indonesia",
      icon: <Heart className="w-12 h-12" />,
      color: "from-green-500 to-green-600",
    },
    {
      id: "population-development",
      title: "Pembangunan Keluarga",
      description:
        "Program pemberdayaan dan pengembangan kualitas keluarga Indonesia",
      icon: <Target className="w-12 h-12" />,
      color: "from-teal-500 to-teal-600",
    },
    {
      id: "education",
      title: "Edukasi & Penyuluhan",
      description: "Materi edukatif dan program penyuluhan untuk masyarakat",
      icon: <BookOpen className="w-12 h-12" />,
      color: "from-indigo-500 to-indigo-600",
    },
    {
      id: "consultation",
      title: "Konsultasi Online",
      description: "Layanan konsultasi online dengan tenaga ahli berpengalaman",
      icon: <Phone className="w-12 h-12" />,
      color: "from-purple-500 to-purple-600",
    },
  ];

  const [activeButton, setActiveButton] = useState<string>("");

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex flex-col items-center justify-start">
      {/* Logo and Title Section */}
      <div className="w-full flex items-center justify-center py-12 px-6">
        <div className="text-center bg-white rounded-3xl p-8 shadow-xl border-2 border-gray-100 max-w-4xl w-full">
          <section>
            <div className="px-4 sm:px-6 lg:px-8">
              <div className="flex justify-center mb-8">
                <Image src="./logo.svg" width={100} height={100} alt="" />
              </div>

              <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
                BKKBN
              </h1>
              <h2 className="text-xl md:text-2xl text-gray-600 mb-8 font-medium">
                Badan Kependudukan dan Keluarga Berencana Nasional
              </h2>
              <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
                Pilih layanan yang Anda butuhkan
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* Main Buttons Section */}
      <section className="py-8 w-full">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {buttonItems.map((item) => (
              <div
                key={item.id}
                className="cursor-pointer transform transition-all duration-200 hover:scale-105"
                onClick={() =>
                  setActiveButton(activeButton === item.id ? "" : item.id)
                }
              >
                <div className="bg-white rounded-3xl p-8 shadow-xl h-full border-2 border-gray-100 hover:border-blue-300 hover:shadow-2xl">
                  <div
                    className={`w-20 h-20 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center text-white mb-6 mx-auto`}
                  >
                    {item.icon}
                  </div>

                  <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed text-center text-lg mb-6">
                    {item.description}
                  </p>

                  <div className="text-center">
                    <div
                      className={`inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r ${item.color} text-white font-bold rounded-2xl text-lg shadow-lg hover:shadow-xl transition-all duration-200`}
                    >
                      <span>PILIH LAYANAN INI</span>
                    </div>
                  </div>

                  {activeButton === item.id && (
                    <div className="mt-8 p-6 bg-blue-50 rounded-2xl border-2 border-blue-200">
                      <div className="text-center">
                        <h4 className="text-xl font-bold text-blue-800 mb-4">
                          Informasi Layanan
                        </h4>
                        <p className="text-blue-700 text-lg leading-relaxed mb-6">
                          Layanan ini tersedia di seluruh Indonesia dengan
                          dukungan tenaga profesional yang berpengalaman. Anda
                          akan mendapat pelayanan terbaik untuk kebutuhan
                          keluarga.
                        </p>
                        <div className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl text-lg shadow-lg hover:bg-blue-700 transition-colors cursor-pointer">
                          LANJUTKAN
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simple Contact Info */}
      <section className="py-12 bg-white mt-12 w-full">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            Butuh Bantuan?
          </h3>
          <div className="space-y-4 text-lg text-gray-700">
            <p>
              <span className="font-semibold">Telepon:</span> (021) 8009091
            </p>
            <p>
              <span className="font-semibold">Email:</span> info@bkkbn.go.id
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

// Simplified Layout Component
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <div className="min-h-screen">{children}</div>;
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
