import React from 'react';

const Services = () => {
  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold text-center text-blue-600 mb-12">
          Our Services
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-gray-50 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Web Development</h2>
            <p className="text-gray-700">
              We create responsive and modern web applications using the latest technologies.
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Mobile App Development</h2>
            <p className="text-gray-700">
              Develop cross-platform mobile applications for iOS and Android devices.
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Software Consulting</h2>
            <p className="text-gray-700">
              Provide expert advice on software architecture and development strategies.
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">UI/UX Design</h2>
            <p className="text-gray-700">
              Design intuitive and user-friendly interfaces for better user experience.
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">API Development</h2>
            <p className="text-gray-700">
              Build robust and scalable APIs for seamless data integration.
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Maintenance & Support</h2>
            <p className="text-gray-700">
              Offer ongoing maintenance and support services for your software solutions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
