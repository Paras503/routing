import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const OverviewPage = () => {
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
        <h1 className="text-4xl font-bold mb-6">Course Overview</h1>
        <p className="text-gray-700 mb-4">
          This comprehensive course will teach you everything you need to know to become proficient in this field.
        </p>
        <h2 className="text-2xl font-bold mb-3">What You'll Learn:</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Fundamental concepts and principles</li>
          <li>Hands-on practical projects</li>
          <li>Industry best practices</li>
          <li>Real-world applications</li>
        </ul>
      </div>
    </div>
  );
};

export default OverviewPage;