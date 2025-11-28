import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();
  
  const courses = [
    { id: 1, title: 'Web Development', desc: 'Learn HTML, CSS, JavaScript' },
    { id: 2, title: 'Data Science', desc: 'Master Python and Analytics' },
    { id: 3, title: 'Mobile Apps', desc: 'Build iOS and Android Apps' },
    { id: 4, title: 'Digital Marketing', desc: 'SEO, Social Media & Ads' }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-8">Online Courses</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {courses.map(course => (
          <div 
            key={course.id}
            onClick={() => navigate(`/course/${course.id}`)}
            className="bg-white p-6 rounded-lg shadow-md cursor-pointer hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-bold mb-2">{course.title}</h2>
            <p className="text-gray-600 mb-4">{course.desc}</p>
            <button className="bg-blue-500 text-white px-4 py-2 rounded">
              View Course
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;