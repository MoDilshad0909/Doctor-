export default function Schema() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalBusiness",
        "@id": "https://www.smilesnbraces.in/#organization",
        "name": "Smiles N' Braces Dental Clinic",
        "url": "https://www.smilesnbraces.in",
        "telephone": "+917880711533",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Aliganj",
          "addressLocality": "Lucknow",
          "addressRegion": "Uttar Pradesh",
          "addressCountry": "IN"
        },
        "image": "https://www.smilesnbraces.in/clinic-image.jpg"
      },
      {
        "@type": "Dentist",
        "@id": "https://www.smilesnbraces.in/#dentist",
        "name": "Dr. Shitij Srivastava",
        "medicalSpecialty": "Orthodontic",
        "affiliation": {
          "@id": "https://www.smilesnbraces.in/#organization"
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How much do braces cost?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The cost of braces varies depending on the type of braces and the complexity of your case. Please book a consultation for an accurate estimate."
            }
          },
          {
            "@type": "Question",
            "name": "How long does braces treatment take?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Braces treatment usually takes between 12 to 24 months, depending on the individual case and treatment plan."
            }
          },
          {
            "@type": "Question",
            "name": "Is root canal painful?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "With modern anesthesia and techniques, a root canal is virtually painless and feels similar to getting a standard filling."
            }
          },
          {
            "@type": "Question",
            "name": "How often should I visit the dentist?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We recommend visiting the dentist every 6 months for a routine check-up and professional cleaning."
            }
          },
          {
            "@type": "Question",
            "name": "How much is teeth whitening?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The cost of professional teeth whitening varies. Contact our clinic in Aliganj, Lucknow for our latest offers and pricing."
            }
          }
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
