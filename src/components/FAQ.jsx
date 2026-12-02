import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import illustration from "../assets/Group 1092.png";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const questions = [
    {
      question: "What is StudyAbroad?",
      answer:
        "StudyAbroad is a platform designed to help study abroad agencies manage students, applications, universities and daily operations in one organized workspace.",
    },
    {
      question: "Who can use this platform?",
      answer:
        "Study abroad agencies, education consultants, agency managers and their team members can use the platform.",
    },
    {
      question: "Can I manage multiple student applications?",
      answer:
        "Yes. You can organize student information, track multiple applications and monitor admission progress from one place.",
    },
    {
      question: "Can my team access the platform?",
      answer:
        "Yes. Your team can work together to manage student records, applications and agency activities.",
    },
    {
      question: "How can I get started?",
      answer:
        "You can contact our team to book a free demo and learn how the platform can support your agency.",
    },
  ];

  const toggleQuestion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-[#FCFBF9] px-5 py-16 sm:px-8 sm:py-20 lg:px-[7%]">
      <div className="mx-auto max-w-[1150px]">

        {/* Section Heading */}
        <div className="text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#D9A51A]">
            Frequently Asked Questions
          </p>

          <h2 className="mt-2 text-3xl font-extrabold text-[#222222] sm:text-4xl">
            Got Questions?
            <span className="text-[#2045C9]"> We've Got Answers.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-[500px] text-xs leading-6 text-gray-500 sm:text-sm">
            Find answers to common questions about our study abroad agency
            management platform.
          </p>
        </div>

        {/* FAQ Content */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* Illustration */}
          <div className="flex items-center justify-center">
            <img
              src={illustration}
              alt="Frequently asked questions illustration"
              className="max-h-[360px] w-full max-w-[400px] object-contain"
            />
          </div>

          {/* Questions */}
          <div className="w-full">
            {questions.map((item, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={index}
                  className="border-b border-gray-200"
                >
                  <button
                    type="button"
                    onClick={() => toggleQuestion(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-xs font-bold text-[#222222] sm:text-sm">
                      {item.question}
                    </span>

                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FFCB22] text-black">
                      {isOpen ? (
                        <Minus size={15} />
                      ) : (
                        <Plus size={15} />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="max-w-[550px] pb-5 pr-8 text-[11px] leading-6 text-gray-500 sm:text-xs">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

export default FAQ;