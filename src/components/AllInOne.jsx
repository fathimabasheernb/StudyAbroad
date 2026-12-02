import {
  UsersRound,
  FileCheck,
  Building2,
  UserRoundCheck,
  ChartNoAxesColumnIncreasing,
  Handshake,
} from "lucide-react";

import image1 from "../assets/Frame 109.png";
import image2 from "../assets/Frame 110.png";
import image3 from "../assets/Frame 110(1).png";
import image4 from "../assets/Frame 112(1).png";
import image5 from "../assets/Frame 112.png";
import image6 from "../assets/Frame 112(2).png";

function AllInOne() {
  const items = [
    {
      icon: image1,
      title: "Student Management",
      text: "Organize student information and academic records.",
    },
    {
      icon: image2,
      title: "Application Tracking",
      text: "Monitor applications and admission progress.",
    },
    {
      icon: image3,
      title: "University Management",
      text: "Manage university partnerships and information.",
    },
    {
      icon: image4,
      title: "Team Coordination",
      text: "Manage your team and daily activities.",
    },
    {
      icon: image5,
      title: "Reports & Insights",
      text: "Understand performance with useful reports.",
    },
    {
      icon: image6,
      title: "Partners & Updates",
      text: "Stay connected with your agency partners.",
    },
  ];

  return (
    <section className="bg-[#FCFBF9] px-5 py-14 sm:px-8 sm:py-16 lg:px-[7%]">
      <div className="mx-auto w-full max-w-[1150px]">

        {/* Section Heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#D9A51A]">
              Everything in One Place
            </p>

            <h2 className="mt-2 text-2xl font-extrabold leading-tight text-[#222222] sm:text-3xl lg:text-[36px]">
              All-in-One Solution for
              <br />
              <span className="text-[#2045C9]">
                Study Abroad Agencies
              </span>
            </h2>
          </div>

          <a
            href="#contact"
            className="w-fit shrink-0 rounded-full bg-[#FFCB22] px-5 py-2.5 text-[11px] font-bold text-black transition duration-300 hover:-translate-y-1 hover:bg-[#F2B500]"
          >
            Explore All Features ↗
          </a>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 border-l border-t border-dashed border-gray-300 sm:grid-cols-2 lg:grid-cols-3">

          {items.map((item, index) => (
            <div
              key={index}
              className="group flex min-h-[100px] items-center gap-4 border-b border-r border-dashed border-gray-300 px-4 py-5 transition duration-300 hover:bg-white sm:px-5 lg:px-6"
            >

              {/* Feature Image */}
              <div className="flex h-11 w-11 shrink-0 items-center justify-center">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="h-10 w-10 object-contain transition duration-300 group-hover:scale-110"
                />
              </div>

              {/* Feature Content */}
              <div className="min-w-0">
                <h3 className="text-xs font-bold text-[#222222] sm:text-[13px]">
                  {item.title}
                </h3>

                <p className="mt-1.5 max-w-[220px] text-[10px] leading-5 text-gray-500 sm:text-[11px]">
                  {item.text}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default AllInOne;