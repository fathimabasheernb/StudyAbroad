import businessIcon1 from "../assets/Business Growth Icon Set 1.png";
import businessIcon2 from "../assets/Business Growth Icon Set 2.png";
import businessIcon3 from "../assets/Business Growth Icon Set 2(1).png";
import businessIcon4 from "../assets/Business Growth Icon Set 2(2).png";
import arrowImage from "../assets/sdfw 1.png";

function StepsSection() {
  const steps = [
    {
      image: businessIcon1,
      title: "Set Up Your Agency",
      description:
        "Create your agency profile and configure your workspace.",
    },
    {
      image: businessIcon2,
      title: "Add Students",
      description:
        "Add student details and organize their information.",
    },
    {
      image: businessIcon3,
      title: "Manage Applications",
      description:
        "Track applications, documents and admission progress.",
    },
    {
      image: businessIcon4,
      title: "Get Results",
      description:
        "Monitor progress and achieve better outcomes.",
    },
  ];

  return (
    <section
      id="steps"
      className="relative rounded-t-[30px] bg-[#222222] px-5 pb-0 pt-14 text-white sm:px-8 sm:pt-16 lg:px-[7%]"
    >
      <div className="relative z-10 mx-auto max-w-[1150px]">

        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#FFCB22]">
              Simple Process
            </p>

            <h2 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">
              Get Started in
              <br />
              4 Simple Steps
            </h2>
          </div>

          <div className="max-w-[340px]">
            <p className="text-xs leading-6 text-white/60 sm:text-sm">
              Start managing your study abroad agency with a simple and
              organized workflow.
            </p>

            <a
              href="#contact"
              className="mt-4 inline-flex items-center rounded-full bg-[#2045E8] px-5 py-2.5 text-xs font-bold text-white transition duration-300 hover:bg-blue-600"
            >
              Get Started ↗
            </a>
          </div>

        </div>

        {/* Steps Cards */}
        <div className="relative mt-10">

          {/* Dotted Decorative Path */}
          <div className="pointer-events-none absolute left-[8%] top-1/2 hidden h-[180px] w-[84%] -translate-y-1/2 rounded-full border border-dashed border-white/25 lg:block" />

          <div className="relative grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative z-10 flex min-h-[220px] flex-col items-center justify-start rounded-[10px] bg-[#FFB91E] px-5 py-5 text-center text-[#222222] shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl ${
                  index % 2 !== 0 ? "lg:mt-10" : ""
                }`}
              >

                {/* Illustration */}
                <div className="flex h-[75px] w-full items-center justify-center">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="h-[70px] w-[70px] object-contain"
                  />
                </div>

                {/* Card Content */}
                <div className="mt-3">
                  <h3 className="text-xs font-extrabold sm:text-sm">
                    {step.title}
                  </h3>

                  <p className="mx-auto mt-2 max-w-[190px] text-[10px] leading-4 text-black/65 sm:text-[11px]">
                    {step.description}
                  </p>
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>

      {/* Decorative Arrow */}
      <img
        src={arrowImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 left-[5%] z-20 w-[110px] object-contain sm:w-[140px] lg:left-[5%] lg:w-[155px]"
      />

    </section>
  );
}

export default StepsSection;