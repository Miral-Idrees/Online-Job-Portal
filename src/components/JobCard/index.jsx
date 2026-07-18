import React, { useState } from 'react';
import dayjs from 'dayjs';
import { db, auth } from "../../firebase.config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

function JobCard(props) {
    const [isApplying, setIsApplying] = useState(false);
    const date1 = dayjs(Date.now());
    
    const postedDate = props.postedOn?.toDate ? props.postedOn.toDate() : props.postedOn;
    const diffInDays = date1.diff(dayjs(postedDate), 'day');

    const handleApply = async () => {
        const user = auth.currentUser;
        if (!user) {
            alert("Please login first!");
            return;
        }

        setIsApplying(true);
        try {
            await addDoc(collection(db, "applications"), {
                userId: user.uid,
                jobId: props.id,
                jobTitle: props.title,
                company: props.company,
                appliedAt: serverTimestamp(),
            });

            if (props.refreshHistory) {
                await props.refreshHistory();
            }

            alert("Applied Successfully!");
            window.open(props.job_link, "_blank", "noopener,noreferrer");
        } catch (error) {
            console.error("Apply Error:", error);
            alert("Application failed.");
        }
        setIsApplying(false);
    };

    return (
        <div className='mx-5 md:mx-40 mb-4'>
            <div className='flex flex-col md:flex-row justify-between items-center px-6 py-4 bg-zinc-100 rounded-md border border-black shadow-lg hover:border-blue-500 hover:scale-[1.01] transition-all'>
                <div className='flex flex-col items-start gap-2'>
                    <h1 className='text-lg font-bold text-black'>{props.title} - {props.company}</h1>
                    <p className='text-black font-medium'>{props.type} • {props.experience} • {props.location}</p>
                    <div className='flex flex-wrap items-center gap-2 mt-1'>
                        {props.skills && props.skills.map((skill, i) => (
                            <p key={i} className='text-gray-700 py-1 px-2 rounded-md border border-zinc-400 text-sm font-semibold'>{skill}</p>
                        ))}
                    </div>
                </div>
                <div className='flex items-center gap-4 mt-4 md:mt-0'>
                    <p className='text-gray-500 font-medium'>
                        Posted {diffInDays > 0 ? `${diffInDays} days ago` : "Today"}
                    </p>
                    <button 
                        disabled={isApplying}
                        onClick={handleApply}
                        className={`px-10 py-2 rounded-md font-bold transition-all ${
                            isApplying 
                            ? 'bg-gray-400 text-white cursor-not-allowed' 
                            : 'text-blue-600 border border-blue-600 hover:bg-blue-600 hover:text-white'
                        }`}
                    >
                        {isApplying ? "Wait..." : "Apply"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default JobCard;