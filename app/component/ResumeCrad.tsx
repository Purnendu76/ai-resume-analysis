import React from 'react'
import { Link } from 'react-router'
import ScoreCircle from './ScoreCircle'


export const ResumeCrad = ({ resume: { id, companyName, jobTitle, feedback } }: { resume: Resume }) => {
    return (
        <Link to={`/resume/${id}`} className='resume-card animate-in fade-in duration-1000'>

            <div className='flex flex-col gap-2'>
                <h2 className='!text-black font-bold break-words'>

                    {companyName}
                </h2>
                <h3 className='text-lg breake-words text-grey-500'>
                    {jobTitle}
                </h3> 
                <div className="flex-shrink-0">
                    <ScoreCircle score={feedback.overallScore }/>
                </div>
            </div>
        </Link>
    )
}
