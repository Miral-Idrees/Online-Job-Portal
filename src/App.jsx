
import Navbar from "./components/Navbar"
import Header from "./components/Header"
import SearchBar from "./components/SearchBar"
import JobCard from "./components/JobCard"
import { useEffect, useState } from "react"
import { collection, query, orderBy, where, getDocs } from "firebase/firestore";
import { db, auth } from "./firebase.config"
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Auth from './Auth'; 
import MyJobs from "./components/MyJobs";

function App() {
  const [jobs, setjobs] = useState([]);
  const [customSearch, setCustomSearch] = useState(false);
  const [appliedJobs, setAppliedJobs] = useState([]);

  // 1. History fetch karne ka function (Manual Sorting Logic)
  const fetchAppliedJobs = async () => {
    const user = auth.currentUser;
    if (user) {
      try {
        // Sirf userId match kar rahe hain (Taake index ki zaroorat na pare)
        const q = query(
          collection(db, "applications"), 
          where("userId", "==", user.uid)
        );
        
        const querySnapshot = await getDocs(q);
        const apps = [];
        querySnapshot.forEach((doc) => {
          apps.push({ ...doc.data(), id: doc.id });
        });

        // Manual Sorting: JavaScript ke zariye naye applications ko top par lana
        const sortedApps = apps.sort((a, b) => {
            const dateA = a.appliedAt?.seconds || 0;
            const dateB = b.appliedAt?.seconds || 0;
            return dateB - dateA; // Newest entry first
        });

        setAppliedJobs(sortedApps);
      } catch (error) {
        console.error("Error fetching history:", error);
      }
    }
  };

  // 2. Initial Jobs load karne ke liye
  const fetchJobs = async () => {
    setCustomSearch(false)
    const tempJobs = []
    const jobsRef = collection(db, "jobs");
    const q = query(jobsRef, orderBy("postedOn", "desc"));
    const req = await getDocs(q);
    req.forEach((job) => {
      tempJobs.push({ ...job.data(), id: job.id })
    });
    setjobs(tempJobs);
  }

  // 3. Search logic
  const fetchJobsCustom = async (jobCriteria) => {
    setCustomSearch(true)
    const tempJobs = []
    const jobsRef = collection(db, "jobs");
    let q = query(jobsRef, orderBy("postedOn", "desc"));

    if (jobCriteria.type) q = query(q, where("type", "==", jobCriteria.type));
    if (jobCriteria.title) q = query(q, where("title", "==", jobCriteria.title));
    if (jobCriteria.experience) q = query(q, where("experience", "==", jobCriteria.experience));
    if (jobCriteria.location) q = query(q, where("location", "==", jobCriteria.location));

    try {
      const req = await getDocs(q);
      req.forEach((job) => {
        tempJobs.push({ ...job.data(), id: job.id })
      });
      setjobs(tempJobs);
    } catch (error) {
      console.error("Search error:", error);
    }
  }

  useEffect(() => {
    fetchJobs();
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        fetchAppliedJobs();
      } else {
        setAppliedJobs([]);
      }
    });
    return () => unsubscribe();
  }, [])

  return (
    <Router>
      <Routes>
        {/* Auth Page */}
        <Route path="/" element={<Auth />} />
        
        {/* My Jobs Page */}
        <Route path="/my-jobs" element={
  <div style={{background: "linear-gradient(to right, rgb(15, 23, 42), rgb(88, 28, 135), rgb(15, 23, 42))"}} className="min-h-screen text-white">
    <Navbar />
    <MyJobs appliedJobs={appliedJobs} />
  </div>
} />
        
        {/* Main Home Page */}
          
        <div style={{background: "linear-gradient(to right, rgb(15, 23, 42), rgb(88, 28, 135), rgb(15, 23, 42))"}} className="min-h-screen text-white"></div><Route path="/home" element={
          <div className="min-h-screen pb-10 text-white">
            <Navbar />
            <Header />
            <SearchBar fetchJobsCustom={fetchJobsCustom} />
            
            {customSearch && (
              <div className="flex justify-center mb-5"> 
                <button onClick={fetchJobs} className="bg-blue-600 px-10 py-2 rounded-md text-white font-bold hover:bg-blue-700">
                    Clear Filters
                </button>
              </div>
            )}

            <div className="flex flex-col gap-4">
              {jobs.length > 0 ? (
                  jobs.map((job) => (
                    <JobCard key={job.id} {...job} refreshHistory={fetchAppliedJobs} />
                  ))
              ) : (
                  <p className="text-center text-gray-400 mt-10">No jobs found matching your criteria.</p>
              )}
            </div>
          </div>
        } />
      </Routes>
    </Router>
  )
}

export default App;