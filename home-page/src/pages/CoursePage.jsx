import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const CoursePage = () => {
  const navigate = useNavigate();
  const { courseId } = useParams();

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <button 
        onClick={() => navigate('/')}
        className="mb-4 bg-gray-500 text-white px-4 py-2 rounded"
      >
        ← Back to Home
      </button>
      
      <h1 className="text-4xl font-bold mb-8">Course Details - ID: {courseId}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div 
          onClick={() => navigate(`/course/${courseId}/overview`)}
          className="bg-white p-6 rounded-lg shadow-md cursor-pointer hover:shadow-xl transition"
        >
          <h2 className="text-2xl font-bold mb-2">Overview</h2>
          <p className="text-gray-600">Course introduction and details</p>
        </div>
        
        <div 
          onClick={() => navigate(`/course/${courseId}/curriculum`)}
          className="bg-white p-6 rounded-lg shadow-md cursor-pointer hover:shadow-xl transition"
        >
          <h2 className="text-2xl font-bold mb-2">Curriculum</h2>
          <p className="text-gray-600">Course modules and lessons</p>
        </div>
        
        <div 
          onClick={() => navigate(`/course/${courseId}/instructor`)}
          className="bg-white p-6 rounded-lg shadow-md cursor-pointer hover:shadow-xl transition"
        >
          <h2 className="text-2xl font-bold mb-2">Instructor</h2>
          <p className="text-gray-600">About your instructor</p>
        </div>
        
        <div 
          onClick={() => navigate(`/course/${courseId}/reviews`)}
          className="bg-white p-6 rounded-lg shadow-md cursor-pointer hover:shadow-xl transition"
        >
          <h2 className="text-2xl font-bold mb-2">Reviews</h2>
          <p className="text-gray-600">Student feedback and ratings</p>
        </div>
      </div>
    </div>
  );
};

export default CoursePage;