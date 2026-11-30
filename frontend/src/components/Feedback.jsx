// Contact.jsx or Contact.js
import React, { useState } from 'react';

const Feedback = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    publishNr: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // In production, send this to your backend or form handler (e.g., Nodemailer, Formspree)
    console.log('Send this to contributors@voiceofafrica.co.uk:', formData);

    // Reset form or show thank you
    alert("Message sent! We’ll be in touch.");
    setFormData({ name: '', email: '', message: '', publishNr: ''});
  };

  return (

    <div className="mx-auto max-w-3xl backdrop-blur-lg bg-linear-to-br from-gray-900/20 to-gray-800/20 rounded-md shadow-xl p-6 
    sm:p-8 md:p-12 relative mt-20">

    <div class=" mt-5">
    <div className="py-8 lg:py-8 px-4 mx-auto border border-gray-700 rounded">
    <p class="mb-8 lg:mb-4 font-light  text-gray-500 text-center">
      Send your feedback directly to the writer. This is not a traditional cimment form.</p>
      <form 
          onSubmit={handleSubmit}
          class="space-y-3">
      
      <input 
        type="text" 
        name="name"
        value={formData.name}
        onChange={handleChange}
        class="shadow-sm bg-gray-700 border border-gray-800 text-gray-900 text-[16px] rounded  block w-full p-2.5  
        placeholder-gray-400" 
        placeholder="Your name" required
      />
      
      <input 
        type="email" 
        name="email"
        value={formData.email}
        onChange={handleChange}
        class="shadow-sm bg-gray-700 border border-gray-800 text-gray-900 text-[16px] rounded  block w-full p-2.5  
        placeholder-gray-400 " 
        placeholder="Your email" required
      />

      <input 
        type="text" 
        name="publishNr"
        value={formData.publishNr}
        onChange={handleChange}
        class="shadow-sm bg-gray-700 border border-gray-800 text-gray-900 text-[16px] rounded  block w-full p-2.5  outline-0
        placeholder-gray-400 " 
        placeholder="Blog Publish Nr" required
      />
      
      <div class="sm:col-span-2">
        <textarea 
          id="message" rows="6" 
          name="message"
          value={formData.message}
          onChange={handleChange}
          class="block p-2.5 w-full text-sm text-gray-900 rounded resize-none 
         bg-gray-700 placeholder-gray-400" 
        placeholder="Leave a feedback for the writer..."/>
    </div>

      <button 
        type="submit" 
        className="py-2 px-3 text-sm text-center rounded sm:w-fit buttoncol">
          Send feedback
      </button>
      </form>
    </div>
</div>

  </div>

  );
};

export default Feedback;