import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const CurriculumPage = () => {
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
        <h1 className="text-4xl font-bold mb-6">Course Curriculum</h1>
        
        <div className="space-y-4">
          <div className="border-l-4 border-blue-500 pl-4">
            <h3 className="text-xl font-bold">Module 1: Introduction</h3>
            <p className="text-gray-600">Getting started with the basics</p>
          </div>
          
          <div className="border-l-4 border-blue-500 pl-4">
            <h3 className="text-xl font-bold">Module 2: Intermediate</h3>
            <p className="text-gray-600">Building on fundamental knowledge</p>
          </div>
          
          <div className="border-l-4 border-blue-500 pl-4">
            <h3 className="text-xl font-bold">Module 3: Advanced</h3>
            <p className="text-gray-600">Complex topics and techniques</p>
          </div>
          
          <div className="border-l-4 border-blue-500 pl-4">
            <h3 className="text-xl font-bold">Module 4: Projects</h3>
            <p className="text-gray-600">Real-world applications</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurriculumPage;