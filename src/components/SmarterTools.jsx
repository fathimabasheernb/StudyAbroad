import yellowArrow from "../assets/arrow 1.png";
import airplane from "../assets/pngg r 1.png";

import feature1 from "../assets/Frame 109.png";
import feature2 from "../assets/Frame 110.png";
import feature3 from "../assets/Frame 112(3).png";
import feature4 from "../assets/Frame 112(1).png";

import dashboardImage from "../assets/The Simulated Hardware Frame.png";

function SmarterTools() {
  const leftItems = [
    {
      icon: feature1,
      title: "Manage Students",
      text: "Keep student records organized.",
    },
    {
      icon: feature2,
      title: "Track Applications",
      text: "Monitor application progress.",
    },
  ];

  const rightItems = [
    {
      icon: feature3,
      title: "Partner Universities",
      text: "Manage university relationships.",
    },
    {
      icon: feature4,
      title: "Get Actionable Insights",
      text: "Make better decisions with reports.",
    },
  ];

  const FeatureItem = ({ item }) => {
    return (
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center">
          <img
            src={item.icon}
            alt=""
            className="h-10 w-10 object-contain"
          />
        </div>

        <div>
          <h3 className="text-xs font-bold text-[#222222] sm:text-sm">
            {item.title}
          </h3>

          <p className="mt-1 max-w-[190px] text-[10px] leading-5 text-gray-500 sm:text-xs">
            {item.text}
          </p>
        </div>
      </div>
    );
  };

  return (
    <section className="bg-[#FCFBF9] px-5 py-16 sm:px-8 sm:py-20 lg:px-[7%]">
      <div className="mx-auto w-full max-w-[1150px]">

        {/* Heading */}
        <div className="text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#D9A51A]">
            BUILT FOR GROWTH
          </p>

          <h2 className="mt-2 text-2xl font-extrabold leading-tight text-[#222222] sm:text-3xl lg:text-[36px]">
            Smarter Tools for
            <br />
            <span className="text-[#2045C9]">
              Better Agency Management
            </span>
          </h2>
        </div>

        {/* Main Content */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.8fr_1.7fr_0.8fr] lg:gap-8">

          {/* Left Features */}
          <div className="flex flex-col gap-8 sm:flex-row sm:justify-center lg:flex-col lg:gap-12">
            {leftItems.map((item, index) => (
              <FeatureItem key={index} item={item} />
            ))}
          </div>

          {/* Dashboard Image */}
          <div className="relative mx-auto w-full max-w-[700px]">

            {/* Yellow Decorative Arrow */}
            <img
              src={yellowArrow}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-10 z-0 w-28 object-contain sm:-right-12 sm:-top-14 sm:w-40 lg:-right-16 lg:-top-16 lg:w-48"
            />

            {/* Dashboard */}
            <img
              src={dashboardImage}
              alt="StudyAbroad platform dashboard"
              className="relative z-10 block h-auto w-full object-contain"
            />

            {/* Airplane Overlay - Bottom Left */}
              <img
                src={airplane}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 left-0 z-20 h-[163px] w-[227px] object-contain"
              />

          </div>

          {/* Right Features */}
          <div className="flex flex-col gap-8 sm:flex-row sm:justify-center lg:flex-col lg:gap-12">
            {rightItems.map((item, index) => (
              <FeatureItem key={index} item={item} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default SmarterTools;