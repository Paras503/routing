import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const InstructorPage = () => {
  const navigate = useNavigate();
  const { courseId } = useParams();

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <button 
        onClick={() => navigate(`/course/${courseId}`)}
        className="mb-4 bg-gray-500 text-white px-4 py-2 rounded"
      >
        ← Back to Course
      </button>
      
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-4xl font-bold mb-6">Meet Your Instructor</h1>
        
        <div className="flex items-start gap-6 mb-6">
          <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
            DD
          </div>
          <div>
            <h2 className="text-2xl font-bold">Divyendu Das</h2>
            <p className="text-gray-600 mb-2">Senior Developer </p>
            <p className="text-gray-700">
              5+ years of experience in the industry. Passionate about teaching and helping students succeed.
            </p>
          </div>
        </div>
        
        <h3 className="text-2xl font-bold mb-3">Credentials:</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Master's Degree in Computer Science</li>
          <li>500+ students taught</li>
          <li>4.8/5 average rating</li>
          <li>Industry certifications</li>
        </ul>
      </div>
    </div>
  );
};

export default InstructorPage;