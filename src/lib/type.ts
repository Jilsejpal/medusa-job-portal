import {
  Blog,
  Category,
  EntityType,
  Experience,
  IndustySpecialization,
  JobCategory,
  JobLocation,
  JobPost,
  JobQualification,
  JobSeekerInfo,
  JobTitle,
  Media,
  Profile,
  SalaryRange,
  Skill,
  Testimonial,
  User,
} from '@/payload-types'

export type JobSeekerInfoType = Omit<
  JobSeekerInfo,
  | 'prefferedJobCategory'
  | 'jobSalaryRange'
  | 'jobQualifications'
  | 'lastCurrentJobTitle'
  | 'lastCurrentJobCategory'
> & {
  prefferedJobCategory: JobCategory
  jobSalaryRange: SalaryRange
  jobQualifications: JobQualification[]
  lastCurrentJobTitle: JobTitle
  lastCurrentJobCategory: JobCategory
}

export type ProfileType = Omit<Profile, 'profileImage' | 'jobSeekerInfo'> & {
  email: User
  profileImage: Media
  cv: Media
  jobSeekerInfo: JobSeekerInfoType
  industySpecialization: IndustySpecialization[]
}
export type keyClientsType = {
  value?: string | null
  id?: string | null
}
export type JobPostType = Omit<
  JobPost,
  | 'profile'
  | 'category'
  | 'skills'
  | 'experiences'
  | 'keyClients'
  | 'jobsTitle'
  | 'joblocation'
  | 'jobSalaryRange'
  | 'entityType'
> & {
  category: JobCategory
  profile: ProfileType
  skills: Skill[]
  experiences: Experience[]
  keyClients?: keyClientsType[]
  jobsTitle: JobTitle
  joblocation: JobLocation[]
  jobSalaryRange: SalaryRange
  entityType?: EntityType
}

export type TestimonialType = Omit<Testimonial, 'image'> & {
  image: Media
}

export type BlogType = Blog & {
  category: Category
  blogImage: Media
}
export type BlogHeroType = Blog['hero'] & {
  image: Media
}

export type EntityTypeProps = EntityType & {
  slug: string
}

export type ExperienceType = Experience & {
  jobsTitle: JobTitle
  jobSalaryRange: SalaryRange
}
