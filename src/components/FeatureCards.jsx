import graduate from "../assets/Smiling Graduate with Diploma 1.png";

import studentImage from "../assets/Frame 109.png";
import applicationImage from "../assets/Frame 110.png";
import complianceImage from "../assets/Frame 112.png";
import resultsImage from "../assets/Frame 111.png";

function FeatureCards() {
  const stats = [
    { number: "10,000+", label: "Students Managed" },
    { number: "50+", label: "Agencies Trust Us" },
    { number: "500+", label: "University Partners" },
    { number: "20+", label: "Countries Covered" },
  ];

  const features = [
    {
      image: studentImage,
      title: "Student Management",
      description: "Keep every student journey organized in one place.",
    },
    {
      image: applicationImage,
      title: "Application Tracking",
      description: "Track applications, documents and admission status easily.",
    },
    {
      image: complianceImage,
      title: "Stay Compliant",
      description: "Manage deadlines and maintain complete records.",
    },
    {
      image: resultsImage,
      title: "Improve Results",
      description: "Save time, work efficiently and place more students.",
    },
  ];

  return (
    <section
      id="features"
      className="relative z-20 -mt-5 rounded-t-[30px] bg-white px-5 pb-16 pt-8 sm:px-8 lg:px-[7%]"
    >
      <div className="mx-auto max-w-[1150px]">

        {/* Statistics */}
        <div className="grid grid-cols-2 divide-x divide-gray-200 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center py-3 text-center"
            >
              <h2 className="text-xl font-extrabold text-[#222222] sm:text-2xl">
                {stat.number}
              </h2>

              <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-16">

          {/* Left Content */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#D9A51A]">
              Why Choose Our Platform
            </p>

            <h2 className="mt-2 text-2xl font-extrabold leading-tight text-[#222222] sm:text-3xl lg:text-[38px]">
              Everything Your
              <br />
              <span className="text-[#2045C9]">
                Study Abroad Agency Needs
              </span>
            </h2>

            <p className="mt-3 max-w-[440px] text-xs leading-6 text-gray-500 sm:text-sm">
              Manage students, applications, universities and your team in one
              simple, powerful platform.
            </p>

            {/* Feature Cards */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="min-h-[125px] rounded-xl bg-[#F7F6F4] p-3 transition duration-300 hover:-translate-y-1 hover:shadow-md sm:p-4"
                >
                  <img
                    src={feature.image}
                    alt=""
                    className="mb-3 h-9 w-9 object-contain sm:h-10 sm:w-10"
                  />

                  <h3 className="text-[11px] font-bold text-[#252525] sm:text-xs">
                    {feature.title}
                  </h3>

                  <p className="mt-1 text-[9px] leading-4 text-gray-500 sm:text-[10px]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Graduate Image */}
          <div className="relative flex min-h-[350px] items-end justify-center md:min-h-[420px]">
            <div className="absolute bottom-[8%] left-1/2 h-[260px] w-[260px] -translate-x-1/2 rounded-full bg-[#FFB900] sm:h-[330px] sm:w-[330px]" />

            <img
              src={graduate}
              alt="Graduate holding a diploma"
              className="relative z-10 max-h-[420px] w-full max-w-[400px] object-contain object-bottom"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default FeatureCards;