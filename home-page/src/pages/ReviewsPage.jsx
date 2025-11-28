import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const ReviewsPage = () => {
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
        <h1 className="text-4xl font-bold mb-6">Student Reviews</h1>
        
        <div className="mb-8 text-center">
          <div className="text-5xl font-bold text-blue-600 mb-2">4.8/5</div>
          <p className="text-gray-600">Based on 1,234 reviews</p>
        </div>
        
        <div className="space-y-4">
          <div className="border-b pb-4">
            <div className="flex justify-between mb-2">
              <h3 className="font-bold">paras</h3>
              <span className="text-yellow-500">★★★★★</span>
            </div>
            <p className="text-gray-700">Excellent course! Very clear explanations and great projects.</p>
          </div>
          
          <div className="border-b pb-4">
            <div className="flex justify-between mb-2">
              <h3 className="font-bold">pardeep</h3>
              <span className="text-yellow-500">★★★★★</span>
            </div>
            <p className="text-gray-700">Best investment in my education. Highly recommended!</p>
          </div>
          
          <div className="border-b pb-4">
            <div className="flex justify-between mb-2">
              <h3 className="font-bold">bikas</h3>
              <span className="text-yellow-500">★★★★☆</span>
            </div>
            <p className="text-gray-700">Great content, well structured. Could use more examples.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewsPage;