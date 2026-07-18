import React from 'react';
import { Link } from 'react-router-dom';

function MyJobs({ appliedJobs }) {
  return (
    <div className="min-h-screen bg-white p-5 md:p-10">
      <h1 className="text-3xl font-bold mb-10 text-black text-center">My Applied Jobs</h1>
      
      <div className="max-w-4xl mx-auto">
        {appliedJobs && appliedJobs.length > 0 ? (
          <div className="grid gap-4">
            {appliedJobs.map((job) => (
              <div key={job.id} className="flex justify-between items-center p-6 bg-zinc-100 rounded-md border border-gray-300 shadow-sm">
                <div>
                  <h2 className="text-xl font-bold text-black">{job.jobTitle}</h2>
                  <p className="text-gray-700">{job.company}</p>
                </div>
                <div className="text-right">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                    Applied
                  </span>
                  <p className="text-xs text-gray-500 mt-2">
                    {job.appliedAt?.toDate().toLocaleDateString() || "Recent"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center mt-20 text-center">
            <div className="text-6xl mb-4">📂</div>
            <h2 className="text-2xl font-bold text-gray-800">No applications yet!</h2>
            <p className="text-gray-500 mb-8">You haven't applied to any jobs so far.</p>
            <Link 
              to="/home" 
              className="bg-purple-600 text-white px-10 py-3 rounded-full font-bold hover:bg-purple-700 transition-all"
            >
              Browse Jobs
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyJobs;