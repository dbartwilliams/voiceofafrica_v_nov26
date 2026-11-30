import React from "react";

const LegalDownloads = () => {
  return (
    <div className="max-w-3xl mx-auto p-6 mt-20">

<p class="mb-8 lg:mb-10 font-light  text-gray-500 text-center lg:text-3xl uppercase">
    VOA legal Documents page.
  </p>
      {/* <h1 className="text-2xl font-semibold mb-6 border-b border-gray-700">
        Legal Documents
      </h1> */}

      {/* Documents list */}
      <ul className="space-y-4">
        <li>
          <a
            href="/privacypolicy.pdf"
            download
            className="text-[#5eeccc] hover:text-[#1be415] border-b border-gray-600 pb-2"
          >
            Download Privacy Policy
          </a>
        </li>

        <li>
          <a
            href="/TermsAndConditions.pdf"
            download
            className="text-[#5eeccc] hover:text-[#1be415] border-b border-gray-600 pb-2"
          >
            Download Terms & Conditions
          </a>
        </li>
        <li>
          <a
            href="/VOAContributors.pdf"
            download
            className="text-[#5eeccc] hover:text-[#1be415] border-b border-gray-600 pb-2"
          >
            VOA Subscribers note
          </a>
        </li>
      </ul>

    </div>
  );
};

export default LegalDownloads;




