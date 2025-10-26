import React from "react";

const FAQs = () => {
  const [openIndex, setOpenIndex] = React.useState(null);

  const faqs = [
    {
      question: "How does the AI Resume Builder work?",
      answer:
        "Our AI analyzes your career details, job preferences, and skills to automatically generate a professional, ATS-friendly resume tailored to your target role — in just a few seconds.",
    },
    {
      question: "Can I edit or customize the generated resume?",
      answer:
        "Absolutely! You can edit every section — from summary to experience and skills. The AI suggestions are just a starting point; you have full control to personalize your resume.",
    },
    {
      question: "Is my personal data safe?",
      answer:
        "Yes. Your data is completely secure and never shared with any third parties. All information is processed safely within our system and can be deleted anytime you wish.",
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 px-4 md:px-0 mt-30">
        <img
          className="max-w-sm w-full rounded-xl h-auto"
          src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=830&auto=format&fit=crop"
          alt="AI Resume Builder illustration"
        />
        <div>
          <p className="text-indigo-600 text-sm font-medium">FAQ's</p>
          <h1 className="text-3xl font-semibold">
            Have questions about the AI Resume Builder?
          </h1>
          <p className="text-sm text-slate-500 mt-2 pb-4">
            Everything you need to know about building your professional resume
            with smart AI tools — fast, secure, and effective.
          </p>

          {faqs.map((faq, index) => (
            <div
              className="border-b border-slate-200 py-4 cursor-pointer"
              key={index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-medium">{faq.question}</h3>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`${
                    openIndex === index ? "rotate-180" : ""
                  } transition-all duration-500 ease-in-out`}
                >
                  <path
                    d="m4.5 7.2 3.793 3.793a1 1 0 0 0 1.414 0L13.5 7.2"
                    stroke="#1D293D"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p
                className={`text-sm text-slate-500 transition-all duration-500 ease-in-out max-w-md ${
                  openIndex === index
                    ? "opacity-100 max-h-[300px] translate-y-0 pt-4"
                    : "opacity-0 max-h-0 -translate-y-2"
                }`}
              >
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default FAQs;
