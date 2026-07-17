import { useState } from "react";

function FAQ() {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: "How do I apply?",
            answer: "Register → Login → Apply"
        },
        {
            question: "Is registration free?",
            answer: "Yes, registration on InternHub is completely free for students."
        },
        {
            question: "How can I find internships?",
            answer: "You can search and browse available internships from the Internships page."
        },
        {
            question: "Can companies post internships?",
            answer: "Yes, companies can register and post internship opportunities on InternHub."
        }
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="faq-section">

            <h2>Frequently Asked Questions</h2>

            <div className="faq-container">

                {faqs.map((faq, index) => (

                    <div className="faq-item" key={index}>

                        <div
                            className={`faq-question ${
                                openIndex === index ? "active" : ""
                            }`}
                            onClick={() => toggleFAQ(index)}
                        >

                            <span>{faq.question}</span>

                            <span className="faq-arrow">
                                {openIndex === index ? "⌃" : "⌄"}
                            </span>

                        </div>

                        {openIndex === index && (

                            <div className="faq-answer">
                                {faq.answer}
                            </div>

                        )}

                    </div>

                ))}

            </div>

        </section>
    );
}

export default FAQ;