import type { CollectionConfig } from 'payload'

export const CampusPlacementInfo: CollectionConfig = {
  slug: 'campusPlacementInfo',
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'collegeName',
          label: 'College Name',
          type: 'text',
        },
        {
          name: 'accreditation',
          label: 'Accreditation',
          type: 'text',
        },
        {
          name: 'affiliatingUniversity',
          label: 'Affiliating University',
          type: 'text',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'programList',
          label: 'List of programs',
          type: 'relationship',
          relationTo: 'jobQualifications',
          hasMany: true,
        },
        {
          name: 'yearOfEstablishment',
          label: 'Year of Establishment',
          type: 'number',
        },
        {
          name: 'accreditationsAndRankings',
          label: 'Accreditations & Rankings',
          type: 'text',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'industryTieUps',
          label: 'Industry Tie-Ups or MoUs',
          type: 'text',
        },
        {
          name: 'infrastructure',
          label: 'Infrastructure (Labs, Hostels, Auditorium, etc.)',
          type: 'text',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'interviewHalls',
          label: 'Interview Halls & GD Rooms',
          type: 'checkbox',
        },
        {
          name: 'auditorium',
          label: 'Auditorium for Pre-Placement Talks (PPT)',
          type: 'checkbox',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'techSupport',
          label: 'Wi-Fi, Projectors, and Other Tech Support',
          type: 'checkbox',
        },
        {
          name: 'recruiterSupport',
          label: 'Accommodation/Travel Assistance for Recruiters',
          type: 'checkbox',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'totalEligibleStudents',
          label: 'Total No. of Students Eligible for Placement',
          type: 'number',
        },
        {
          name: 'averageAcademicPerformance',
          label: 'Average Academic Performance (CGPA/Percentage)',
          type: 'text',
        },
      ],
    },
    {
      name: 'branchWiseStudentCount',
      label: 'Branch-Wise Student Count',
      type: 'textarea',
    },
  ],
}
