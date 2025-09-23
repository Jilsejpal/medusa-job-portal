import { ProfileType } from '@/lib/type'
import { CampusPlacementInfo } from '@/payload-types'
import React from 'react'

type Props = {
  profile: ProfileType
}

const StudentStatistics = ({ profile }: Props) => {
  return (
    <div className="flex flex-col gap-4 shadow-sm border-gray-100 border border-gray2/20 rounded-2xl bg-gray3 hover:shadow-lg transition-all duration-300 p-4">
      {/* <GraduationCap /> */}
      <h3 className="text-xl font-bold flex items-center gap-2">Student Information</h3>
      <div className="flex flex-col gap-4 p-6 ">
        <div className="text-center hover:bg-primary/70 rounded-2xl">
          <h3 className="text-2xl font-bold">
            {(profile?.campusPlacementInfo as CampusPlacementInfo).totalEligibleStudents}
          </h3>
          <p className="text-muted-foreground text-xl">Total Eligible Students</p>
        </div>
        <div className="flex flex-col gap-2">
          <h4 className="font-semibold">Branch-wise Distribution</h4>
          <div className="space-y-2 text-sm">
            {(profile.campusPlacementInfo as CampusPlacementInfo)?.branchWiseStudentCount
              ?.split('\n')
              .map((branch, index) => (
                <div key={index} className="flex justify-between">
                  <span className="text-gray-600">{branch.split(':')[0]}</span>
                  <span className="font-medium">{branch.split(':')[1]?.trim()}</span>
                </div>
              ))}
          </div>
          {profile &&
            (profile?.campusPlacementInfo as CampusPlacementInfo).averageAcademicPerformance && (
              <div className="flex justify-between">
                <h4>Average Academic Performance (CGPA/Percentage)</h4>
                <span className="font-semibold hover:text-primary">
                  {(profile?.campusPlacementInfo as CampusPlacementInfo).averageAcademicPerformance}
                </span>
              </div>
            )}
        </div>
      </div>
    </div>
  )
}

export default StudentStatistics
