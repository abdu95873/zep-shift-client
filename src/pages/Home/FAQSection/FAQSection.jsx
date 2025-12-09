import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const faqs = [
  {
    question: "How does this posture corrector work?",
    answer:
      "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day. Here’s how it typically functions: A posture corrector works by providing support and gentle alignment to your shoulders.",
  },
  {
    question: "Is it suitable for all ages and body types?",
    answer:
      "Yes, the posture corrector is designed to fit a wide range of body sizes comfortably.",
  },
  {
    question: "Does it really help with back pain and posture improvement?",
    answer:
      "Regular use can help train your muscles and improve posture over time.",
  },
  {
    question: "Does it have smart features like vibration alerts?",
    answer:
      "Some models do include smart vibration alerts to remind you to sit upright.",
  },
  {
    question: "How will I be notified when the product is back in stock?",
    answer:
      "You can subscribe with your email to get instant back-in-stock notifications.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="py-20 ">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-4xl font-bold text-[#03373D]">
          Frequently Asked Question (FAQ)
        </h2>
        <p className="text-gray-600 mt-4 px-4">
          Enhance posture, mobility, and well-being effortlessly with Posture
          Pro. Achieve proper alignment, reduce pain, and strengthen your body
          with ease!
        </p>
      </div>

      {/* FAQ Box */}
      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;

          return (
            <div
              key={i}
              className={`rounded-xl border transition-all ${isOpen
                ? "bg-[#E9F7F5] border-[#6AB0A4]"
                : "bg-white border-gray-200"
                }`}
            >
              <button
                className="w-full flex justify-between items-center px-6 py-5 text-left"
                onClick={() => setOpenIndex(isOpen ? null : i)}
              >
                <span className="font-medium text-[#03373D]">
                  {faq.question}
                </span>

                <FiChevronDown
                  className={`text-xl transition-transform ${isOpen ? "rotate-180 text-[#03373D]" : "text-gray-500"
                    }`}
                />
              </button>

              {/* Answer */}
              <div
                className={`px-6 pb-5 transition-all text-gray-600 leading-relaxed overflow-hidden ${isOpen ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"
                  }`}
              >
                {faq.answer}
              </div>
            </div>
          );
        })}
      </div>

      {/* Button */}
      <div className="text-center mt-10 flex justify-center items-center ">
        <button className="bg-[#8EC634] text-white px-8 py-3 rounded-xl font-semibold inline-flex items-center gap-3 hover:bg-[#7ab42d] transition">
          See More FAQ’s
        </button>
        <button className="w-12 h-12 text-3xl text-[#8EC634] rounded-full bg-black hover:bg-gray-800 transition">
          ↗
        </button>
      </div>

    </div>
  );
};

export default FAQSection;
